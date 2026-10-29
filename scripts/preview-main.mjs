#!/usr/bin/env node
/**
 * The main site on :3000: a production build of the latest pushed `dev`.
 *
 *   npm run preview:main              rebuild + restart if origin/dev moved (no-op otherwise)
 *   npm run preview:main -- --force   rebuild + restart anyway
 *
 * It never touches the shared working tree. It keeps its own git worktree (detached, no branch)
 * outside the repo, builds there into the slot that is not live (.next-a / .next-b), and only then
 * swaps the server, so :3000 keeps serving the old build while the new one compiles.
 * Beside it, the game server («بازی‌های آبی», apps/games) runs on :2567 from the same worktree.
 *
 * Layout (ABI_PREVIEW_DIR overrides the root):
 *   <root>/site/        the worktree at origin/dev
 *   <root>/state.json   live commit, slot, lockfile hash
 *   <root>/server.log   output of the running `next start`
 *   <root>/games.log    output of the running game server
 *   <root>/lock/        held while a refresh runs; a second caller waits for it
 */
import { spawn, spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const BRANCH = 'dev'
const force = process.argv.includes('--force')
const isWin = process.platform === 'win32'

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
/** A key from the main checkout's apps/web/.env (each developer's own), without printing the file. */
function localEnv(key) {
  try {
    const m = fs.readFileSync(path.join(repo, 'apps', 'web', '.env'), 'utf8').match(new RegExp(`^${key}=(.*)$`, 'm'))
    return m?.[1].trim() || undefined
  } catch {
    return undefined
  }
}
// 3000 unless this machine has another project there: ABI_MAIN_PORT in apps/web/.env moves it.
const PORT = Number(process.env.ABI_MAIN_PORT || localEnv('ABI_MAIN_PORT') || 3000)
const GAMES_PORT = 2567
const root =
  process.env.ABI_PREVIEW_DIR ??
  (isWin
    ? path.join(process.env.LOCALAPPDATA ?? os.homedir(), 'abi-cafe-preview')
    : path.join(os.homedir(), '.cache', 'abi-cafe-preview'))
const site = path.join(root, 'site')
const web = path.join(site, 'apps', 'web')
const stateFile = path.join(root, 'state.json')
const logFile = path.join(root, 'server.log')
const gamesLog = path.join(root, 'games.log')
const lockDir = path.join(root, 'lock')

const log = (msg) => console.log(`[preview:main] ${msg}`)
const die = (msg) => {
  console.error(`[preview:main] ${msg}`)
  process.exit(1)
}

function run(cmd, args, opts = {}) {
  const r = spawnSync(cmd, args, { stdio: 'inherit', shell: isWin && cmd === 'npm', ...opts })
  if (r.status !== 0) die(`failed: ${cmd} ${args.join(' ')}`)
}
function out(cmd, args, opts = {}) {
  const r = spawnSync(cmd, args, { encoding: 'utf8', ...opts })
  if (r.status !== 0) die(`failed: ${cmd} ${args.join(' ')}\n${r.stderr}`)
  return r.stdout.trim()
}
// The repo's graphify hooks are for the shared checkout, not this build copy.
const git = (args) => ['-c', `core.hooksPath=${path.join(root, 'no-hooks')}`, ...args]

const readState = () => {
  try {
    return JSON.parse(fs.readFileSync(stateFile, 'utf8'))
  } catch {
    return {}
  }
}
const alive = (pid) => {
  try {
    process.kill(pid, 0)
    return true
  } catch {
    return false
  }
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

async function responds() {
  try {
    const res = await fetch(`http://127.0.0.1:${PORT}/`, { signal: AbortSignal.timeout(5000) })
    // Another project's server on the port answers too; only the café's own page counts.
    return res.ok && (await res.text()).includes('کافه آبی')
  } catch {
    return false
  }
}

/** PIDs listening on the port on every interface or loopback, whoever started them. Listeners on
 *  one specific address are someone else's: tailscaled serves :2567 on the Tailscale IP. */
function listeners(port = PORT) {
  if (isWin) {
    const txt = spawnSync('netstat', ['-ano', '-p', 'TCP'], { encoding: 'utf8' }).stdout ?? ''
    const v6 = spawnSync('netstat', ['-ano', '-p', 'TCPv6'], { encoding: 'utf8' }).stdout ?? ''
    const ours = new Set(['0.0.0.0', '127.0.0.1', '[::]', '[::1]'].map((a) => `${a}:${port}`))
    const pids = new Set()
    for (const line of (txt + v6).split(/\r?\n/)) {
      const m = line.trim().split(/\s+/)
      if (m[3] === 'LISTENING' && ours.has(m[1])) pids.add(Number(m[4]))
    }
    return [...pids].filter(Boolean)
  }
  const r = spawnSync('lsof', ['-ti', `tcp:${port}`, '-sTCP:LISTEN'], { encoding: 'utf8' })
  return (r.stdout ?? '').split(/\s+/).filter(Boolean).map(Number)
}

/** Where a process runs from (macOS/Linux), so a server this script did not start is left alone. */
function cwdOf(pid) {
  const r = spawnSync('lsof', ['-a', '-p', String(pid), '-d', 'cwd', '-Fn'], { encoding: 'utf8' })
  return (r.stdout ?? '').split('\n').find((l) => l.startsWith('n'))?.slice(1)
}

async function stopServer(port = PORT) {
  for (const pid of listeners(port)) {
    const cwd = isWin ? undefined : cwdOf(pid)
    if (cwd && !cwd.startsWith(root) && !cwd.startsWith(repo))
      die(`:${port} belongs to another project (${cwd}); set ABI_MAIN_PORT in apps/web/.env to a free port`)
    log(`stopping the old server on :${port} (pid ${pid})`)
    if (isWin) spawnSync('taskkill', ['/PID', String(pid), '/T', '/F'], { stdio: 'ignore' })
    else process.kill(pid, 'SIGTERM')
  }
  for (let i = 0; i < 40 && listeners(port).length; i++) await sleep(250)
  if (listeners(port).length) die(`port ${port} is still taken`)
}

async function gamesUp() {
  try {
    const res = await fetch(`http://127.0.0.1:${GAMES_PORT}/health`, { signal: AbortSignal.timeout(3000) })
    return res.ok
  } catch {
    return false
  }
}

/** (Re)start the game server from the worktree; it reads apps/web/.env there itself. */
async function startGames() {
  if (!fs.existsSync(path.join(site, 'apps', 'games', 'src', 'index.ts'))) return
  await stopServer(GAMES_PORT)
  const fd = fs.openSync(gamesLog, 'a')
  fs.writeSync(fd, `\n---- ${new Date().toISOString()}\n`)
  const child = spawn(process.execPath, ['--import', 'tsx', 'apps/games/src/index.ts'], {
    cwd: site,
    env: { ...process.env, NODE_ENV: 'production', GAMES_PORT: String(GAMES_PORT), NODE_OPTIONS: '--no-deprecation' },
    detached: true,
    windowsHide: true,
    stdio: ['ignore', fd, fd],
  })
  child.unref()
  for (let i = 0; i < 30 && !(await gamesUp()); i++) await sleep(500)
  if (await gamesUp()) log(`game server on :${GAMES_PORT}`)
  else log(`the game server did not come up; see ${gamesLog} (the site still works without it)`)
}

async function acquireLock() {
  fs.mkdirSync(root, { recursive: true })
  for (let waited = 0; ; waited += 5) {
    try {
      fs.mkdirSync(lockDir)
      fs.writeFileSync(path.join(lockDir, 'pid'), String(process.pid))
      return
    } catch {
      let owner = 0
      try {
        owner = Number(fs.readFileSync(path.join(lockDir, 'pid'), 'utf8').trim())
      } catch {
        await sleep(1000) // the owner may be between mkdir and writing its pid
      }
      if (owner ? !alive(owner) : waited >= 10) {
        fs.rmSync(lockDir, { recursive: true, force: true })
        continue
      }
      if (waited === 0) log(`another refresh is running (pid ${owner}); waiting for it`)
      if (waited > 30 * 60) die('gave up waiting for the other refresh')
      await sleep(5000)
    }
  }
}
const releaseLock = () => fs.rmSync(lockDir, { recursive: true, force: true })

function lanUrls() {
  const urls = []
  for (const [name, addrs] of Object.entries(os.networkInterfaces())) {
    for (const a of addrs ?? []) {
      if (a.family !== 'IPv4' || a.internal || a.address.startsWith('169.254.')) continue
      urls.push(`http://${a.address}:${PORT}   (${name})`)
    }
  }
  return urls
}

async function main() {
  await acquireLock()
  process.on('exit', releaseLock)

  log(`fetching origin/${BRANCH}`)
  run('git', git(['fetch', 'origin', BRANCH]), { cwd: repo })
  const sha = out('git', ['rev-parse', `origin/${BRANCH}`], { cwd: repo })
  const subject = out('git', ['log', '-1', '--format=%s', sha], { cwd: repo })
  const state = readState()

  if (!force && state.sha === sha && (await responds())) {
    log(`already serving ${sha.slice(0, 7)} «${subject}»`)
    if (!(await gamesUp())) await startGames()
    printUrls()
    return
  }

  // 1. The worktree, at exactly origin/dev.
  if (!fs.existsSync(path.join(site, '.git'))) {
    run('git', ['worktree', 'prune'], { cwd: repo })
    log(`creating the build worktree in ${site}`)
    run('git', git(['worktree', 'add', '--detach', site, sha]), { cwd: repo })
  } else {
    run('git', git(['checkout', '--detach', '--force', sha]), { cwd: site })
    run('git', ['clean', '-fdq', '-e', '.next-a', '-e', '.next-b'], { cwd: site })
  }
  // Same local secrets and database as the shared checkout; the file is copied, never printed.
  const env = path.join(repo, 'apps', 'web', '.env')
  if (!fs.existsSync(env)) die('apps/web/.env is missing in the main checkout')
  fs.copyFileSync(env, path.join(web, '.env'))

  // 2. Dependencies, only when the lockfile changed (npm ci replaces node_modules, so the old
  //    server has to stop first).
  const lockHash = createHash('sha1').update(fs.readFileSync(path.join(site, 'package-lock.json'))).digest('hex')
  if (lockHash !== state.lockHash || !fs.existsSync(path.join(site, 'node_modules'))) {
    await stopServer()
    await stopServer(GAMES_PORT)
    log('installing dependencies (npm ci)')
    run('npm', ['ci', '--no-audit', '--no-fund'], { cwd: site })
  }

  // 3. Build into the slot that is not live.
  const slot = state.slot === '.next-a' ? '.next-b' : '.next-a'
  const nextBin = [path.join(site, 'node_modules', 'next', 'dist', 'bin', 'next'), path.join(web, 'node_modules', 'next', 'dist', 'bin', 'next')].find((p) => fs.existsSync(p))
  if (!nextBin) die('next is not installed in the worktree')
  const baseEnv = { ...process.env, ABI_DIST_DIR: slot, PORT: String(PORT) }
  delete baseEnv.NEXT_PUBLIC_SITE_URL // apps/web/.env decides, not whichever shell runs this
  log(`building ${sha.slice(0, 7)} «${subject}» into ${slot} (the live site keeps running)`)
  run(process.execPath, [nextBin, 'build'], {
    cwd: web,
    env: { ...baseEnv, NODE_ENV: 'production', NODE_OPTIONS: '--no-deprecation --max-old-space-size=8000' },
  })

  // 4. Swap the server.
  await stopServer()
  const fd = fs.openSync(logFile, 'a')
  fs.writeSync(fd, `\n---- ${new Date().toISOString()} ${sha} ${slot}\n`)
  const child = spawn(process.execPath, [nextBin, 'start', '-p', String(PORT)], {
    cwd: web,
    env: { ...baseEnv, NODE_ENV: 'production', SKIP_DB_MIGRATIONS: 'true', NODE_OPTIONS: '--no-deprecation' },
    detached: true,
    windowsHide: true,
    stdio: ['ignore', fd, fd],
  })
  child.unref()

  for (let i = 0; i < 120 && !(await responds()); i++) await sleep(1000)
  if (!(await responds())) die(`the server did not come up; see ${logFile}`)
  fs.writeFileSync(stateFile, JSON.stringify({ sha, slot, lockHash, pid: child.pid, at: new Date().toISOString() }, null, 2))
  log(`serving ${sha.slice(0, 7)} «${subject}»`)
  await startGames()
  printUrls()
}

function printUrls() {
  log(`this PC:  http://localhost:${PORT}`)
  for (const u of lanUrls()) log(`phone:    ${u}`)
}

main().catch((err) => die(err?.stack ?? String(err)))
