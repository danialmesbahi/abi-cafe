import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { onePosition } from '@/modules/counter/rooms/shifts/position'

/**
 * The user's rule: a guest is never asked for their location, on any page, under any condition.
 * One file reads it (rooms/shifts/position.ts), only the staff space uses that file, and even
 * there it refuses to work outside /counter.
 */
const SRC = path.resolve(__dirname, '../../src')
const DOOR = 'modules/counter/rooms/shifts/position.ts'
const files = readdirSync(SRC, { recursive: true, withFileTypes: true })
  .filter((f) => f.isFile())
  .map((f) => path.relative(SRC, path.join(f.parentPath, f.name)).split(path.sep).join('/'))
  .filter((f) => /\.(ts|tsx|js|jsx|mjs)$/.test(f))
const read = (f: string) => readFileSync(path.join(SRC, f), 'utf8')

describe('location is asked for in the staff space only', () => {
  it('one file touches the browser location API', () => {
    expect(files.filter((f) => /navigator\s*\??\.\s*geolocation|getCurrentPosition|watchPosition/.test(read(f)))).toEqual([DOOR])
  })

  it('only counter rooms import that file', () => {
    const users = files.filter((f) => /from ['"][^'"]*(rooms\/shifts|\.)\/position['"]/.test(read(f)))
    expect(users.length).toBeGreaterThan(0)
    expect(users.filter((f) => !/^(modules\/counter|app\/\(counter\))\//.test(f))).toEqual([])
  })

  it('no embedded frame is handed the location', () => {
    expect(files.filter((f) => /allow=[^>]*geolocation/.test(read(f)))).toEqual([])
  })
})

describe('onePosition', () => {
  afterEach(() => vi.unstubAllGlobals())
  const phone = (pathname: string) => {
    const getCurrentPosition = vi.fn((ok: PositionCallback) => ok({ coords: { latitude: 1, longitude: 2, accuracy: 3 } } as GeolocationPosition))
    vi.stubGlobal('window', { isSecureContext: true, location: { pathname }, setTimeout, clearTimeout })
    vi.stubGlobal('navigator', { geolocation: { getCurrentPosition } })
    return getCurrentPosition
  }

  it('never reaches the browser on a guest page', async () => {
    for (const p of ['/', '/menu', '/m/12', '/me', '/voices', '/counterfeit', '/en/counter']) {
      const asked = phone(p)
      expect(await onePosition()).toEqual({ ok: false, error: 'unsupported' })
      expect(asked).not.toHaveBeenCalled()
    }
  })

  it('works in the staff space', async () => {
    const asked = phone('/counter/attendance')
    expect(await onePosition()).toEqual({ ok: true, sample: { latitude: 1, longitude: 2, accuracy: 3 } })
    expect(asked).toHaveBeenCalledOnce()
  })
})
