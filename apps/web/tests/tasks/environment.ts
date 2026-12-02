import { existsSync } from 'node:fs'
import path from 'node:path'

/** Refuse direct invocation against any configured site or ordinary database. */
export function requireTestCluster() {
  const dir = process.env.ABI_TASK_QA_DIR ?? ''
  const url = new URL(process.env.DATABASE_URL || 'about:blank')
  if (path.dirname(dir) !== path.resolve('.next') || !/^tasks-qa\.[a-zA-Z0-9]+$/.test(path.basename(dir))
    || !existsSync(path.join(dir, 'db/postmaster.pid')) || url.protocol !== 'postgresql:'
    || url.searchParams.get('host') !== dir || url.username !== 'task_qa' || url.pathname !== '/postgres') {
    throw new Error('Run bash apps/web/tests/tasks/run.sh from the checkout to create a disposable test database.')
  }
}
