import { afterEach, describe, expect, it } from 'vitest'
import { cleanModes, DEFAULT_MODES, sectionOfPath } from '@/modules/engine/sections'
import { setSnapshot, snapshot } from '@/modules/engine/state'
import { base32, totpAt } from '@/modules/engine/totp'
import { roomsOf } from '@/modules/counter/roomList'
import { holds, keysOf } from '@/modules/identity/keys'

describe('«موتورخانه»: the second code', () => {
  // RFC 6238 appendix B: the ASCII secret "12345678901234567890" (SHA-1), last six digits
  const secret = base32('GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ')
  it('matches the RFC test vectors', () => {
    expect(totpAt(secret, Math.floor(59 / 30))).toBe('287082')
    expect(totpAt(secret, Math.floor(1111111109 / 30))).toBe('081804')
    expect(totpAt(secret, Math.floor(20000000000 / 30))).toBe('353130')
  })
  it('refuses a secret that is not base32', () => {
    expect(() => base32('not-base32!')).toThrow()
  })
})

describe('«موتورخانه»: sections and modes', () => {
  it('finds the section of a site path', () => {
    expect(sectionOfPath('/journal')).toBe('journal')
    expect(sectionOfPath('/journal/some-story')).toBe('journal')
    expect(sectionOfPath('/m/table-4')).toBe('menu')
    expect(sectionOfPath('/me')).toBe('members')
    expect(sectionOfPath('/s/taste')).toBe('surveys')
    expect(sectionOfPath('/')).toBeNull()
    expect(sectionOfPath('/privacy')).toBeNull()
  })
  it('keeps only known sections and modes each side allows', () => {
    const m = cleanModes({ guest: { journal: 'off', menu: 'readonly', voices: 'readonly', nope: 'off', today: 'off' }, counter: { journal: 'maintenance', members: 'off', voices: 'readonly' } })
    expect(m.guest).toEqual({ journal: 'off', voices: 'readonly' })
    expect(m.counter).toEqual({ journal: 'maintenance' })
  })
  it('starts with the journal off on both sides', () => {
    expect(DEFAULT_MODES.guest.journal).toBe('off')
    expect(DEFAULT_MODES.counter.journal).toBe('off')
  })
})

describe('«موتورخانه»: keys of switched-off rooms', () => {
  const before = snapshot()
  afterEach(() => setSnapshot(before?.modes ?? DEFAULT_MODES))
  const manager = { keys: ['journal', 'menu', 'staff'], active: true }
  it('nobody holds a key while its room is off', () => {
    setSnapshot({ guest: {}, counter: { journal: 'off' } })
    expect(keysOf(manager).has('journal')).toBe(false)
    expect(holds(manager, 'journal')).toBe(false)
    expect(holds(manager, 'menu')).toBe(true)
  })
  it('opens the shift timetable for an active member without granting the planning key', () => {
    const member = { active: true, keys: [] }
    for (const mode of ['on', 'readonly', 'maintenance', 'off'] as const) {
      setSnapshot(cleanModes({counter:{shifts:mode}}))
      expect(roomsOf(member).some(r => r.key === 'shifts')).toBe(mode !== 'off')
      expect(holds(member, 'shifts')).toBe(false)
    }
    expect(roomsOf(null)).toEqual([])
    expect(roomsOf({active:false})).toEqual([])
  })
  it('opens «یادداشت برای همکار» for every member without «کارها», only while tasks are fully on', () => {
    const member = { active: true, keys: [] }
    const lead = { active: true, keys: ['tasks'] }
    for (const mode of ['on', 'maintenance', 'off'] as const) {
      setSnapshot(cleanModes({counter:{tasks:mode}}))
      expect(roomsOf(member).some(r => r.key === 'notes')).toBe(mode === 'on')
      expect(roomsOf(lead).some(r => r.key === 'notes')).toBe(false)
    }
    expect(roomsOf({active:false, keys: []}).some(r => r.key === 'notes')).toBe(false)
  })
  it('the key comes back when the room is on again', () => {
    setSnapshot({ guest: {}, counter: {} })
    expect(holds(manager, 'journal')).toBe(true)
  })
})
