import type { Field } from 'payload'
import { describe, expect, it } from 'vitest'
import { guardFields } from '@/lib/fields/keyAccess'
import { grantedKeys, holds, KEY_NAMES, keysOf, LEGACY_ROLE_KEYS, PRESETS, presetOf } from '@/modules/identity/keys'

describe('«تابلوی کلیدها»: who holds which keys', () => {
  it('explicit keys win; unknown values are ignored', () => {
    expect([...keysOf({ keys: ['today', 'prices', 'nonsense'] })]).toEqual(['today', 'prices'])
  })

  it('a person taken off the board holds nothing, whatever is on their ring', () => {
    expect(keysOf({ keys: ['staff', 'menu'], active: false }).size).toBe(0)
    expect(holds({ keys: ['staff'], active: false }, 'staff')).toBe(false)
  })

  it('v1 accounts keep working through the role mapping until their ring is first edited', () => {
    expect([...grantedKeys({ roles: ['admin'] })]).toEqual(KEY_NAMES)
    expect([...keysOf({ roles: ['moderator'] })]).toEqual(['voices', 'surveys'])
    expect(keysOf({ roles: ['editor'] }).has('staff')).toBe(false)
    expect([...keysOf({ keys: ['today'], roles: ['admin'] })]).toEqual(['today']) // explicit keys replace roles
  })

  it('holds() is "any of"', () => {
    const barista = { keys: ['today'] }
    expect(holds(barista, 'menu', 'today')).toBe(true)
    expect(holds(barista, 'prices')).toBe(false)
    expect(holds(null, 'today')).toBe(false)
  })

  it('presets are starting points that can be recognised again', () => {
    expect(presetOf(['today'])).toBe('barista')
    expect(presetOf(['prices', 'today', 'games', 'points'])).toBe('cashier')
    expect(presetOf(['today', 'music'])).toBeNull()
    expect(PRESETS.find((p) => p.preset === 'owner')!.keys).toEqual(KEY_NAMES)
  })

  it('the SQL migration and LEGACY_ROLE_KEYS stay in step', () => {
    expect(LEGACY_ROLE_KEYS.admin).toEqual(KEY_NAMES)
    expect(LEGACY_ROLE_KEYS.editor).not.toContain('staff')
  })
})

describe('guardFields: each key opens only its own fields', () => {
  const fields = guardFields(
    [
      { type: 'tabs', tabs: [{ label: 'a', fields: [{ name: 'title', type: 'text' }, { name: 'price', type: 'number' }] }] },
      { name: 'variants', type: 'array', fields: [{ name: 'label', type: 'text' }, { name: 'price', type: 'number' }] },
      { name: 'status', type: 'select', options: ['a'] },
    ] as Field[],
    (name) => (name === 'price' ? ['prices'] : name === 'status' ? ['menu', 'today'] : undefined),
    ['menu'],
  )
  const tabs = fields[0] as Extract<Field, { type: 'tabs' }>
  const [title, price] = tabs.tabs[0]!.fields as { access: { update: (a: unknown) => boolean } }[]
  const variants = fields[1] as unknown as { access: { update: (a: unknown) => boolean }; fields: { access: { update: (a: unknown) => boolean } }[] }
  const status = fields[2] as unknown as { access: { update: (a: unknown) => boolean } }
  const as = (keys: string[]) => ({ req: { user: { keys } } })

  it('a cashier may change prices but not names', () => {
    expect(price!.access.update(as(['prices']))).toBe(true)
    expect(title!.access.update(as(['prices']))).toBe(false)
  })
  it('arrays open for anyone holding a key to one of their fields; each field still checks its own', () => {
    expect(variants.access.update(as(['prices']))).toBe(true)
    expect(variants.fields[0]!.access.update(as(['prices']))).toBe(false) // label
    expect(variants.fields[1]!.access.update(as(['prices']))).toBe(true) // price
  })
  it('«امروز» opens availability only', () => {
    expect(status.access.update(as(['today']))).toBe(true)
    expect(title!.access.update(as(['today']))).toBe(false)
  })
})
