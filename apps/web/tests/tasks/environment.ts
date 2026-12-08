import { execFileSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import path from 'node:path'

/** Refuse direct invocation against any configured site or ordinary database. */
export function requireTestCluster() {
  const dir = process.env.ABI_TASK_QA_DIR ?? ''
  const id = process.env.ABI_TASK_QA_CONTAINER ?? ''
  const url = new URL(process.env.DATABASE_URL || 'about:blank')
  const message = 'Run bash apps/web/tests/tasks/run.sh from the checkout to create a disposable test database.'
  if (path.dirname(dir) !== path.resolve('.next') || !/^tasks-qa\.[a-zA-Z0-9]+$/.test(path.basename(dir)) ||
      url.protocol !== 'postgresql:' || url.username !== 'task_qa' || url.pathname !== '/postgres') throw new Error(message)

  if (!id) {
    if (existsSync(path.join(dir, 'db/postmaster.pid')) && url.searchParams.get('host') === dir) return
    throw new Error(message)
  }
  if (!/^[0-9a-f]{64}$/.test(id) || url.hostname !== '127.0.0.1' || url.search) throw new Error(message)
  const port = execFileSync('docker', ['port', id, '5432/tcp'], { encoding: 'utf8' }).trim()
  const label = execFileSync('docker', ['inspect', '--format', '{{index .Config.Labels "abi.test"}}', id], { encoding: 'utf8' }).trim()
  if (url.host !== port || label !== 'staff-tasks') throw new Error(message)
}
