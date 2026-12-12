import { execFileSync } from 'node:child_process'

/** These tests run destructive migration round-trips, including when invoked directly. */
export function requireShiftTestDatabase() {
  const id = process.env.ABI_SHIFT_TEST_CONTAINER ?? ''
  if (!/^[0-9a-f]{64}$/.test(id)) throw Error('Run bash apps/web/tests/shifts/run.sh.')
  const url = new URL(process.env.DATABASE_URL ?? '')
  const port = execFileSync('docker', ['port', id, '5432/tcp'], { encoding: 'utf8' }).trim()
  if (url.protocol !== 'postgresql:' || url.host !== port || url.hostname !== '127.0.0.1' ||
      url.username !== 'shift_test' || url.pathname !== '/shift_test' || url.search)
    throw Error('The shift tests require their own local disposable database.')
  const label = execFileSync('docker', ['inspect', '--format', '{{index .Config.Labels "abi.test"}}', id], { encoding: 'utf8' }).trim()
  if (label !== 'staff-shifts') throw Error('Expected the disposable shift test container.')
}
