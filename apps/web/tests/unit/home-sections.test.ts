import { describe, expect, it } from 'vitest'
import { HOME_SECTIONS, homeOrder } from '@/modules/site/sections'

describe('homepage section order', () => {
  it('falls back to the default order', () => {
    expect(homeOrder(null)).toEqual([...HOME_SECTIONS])
    expect(homeOrder([])).toEqual([...HOME_SECTIONS])
  })
  it('keeps a full chosen order as it is', () => {
    const chosen = ['phone', 'today', 'instagram', 'journal', 'wall', 'visit', 'music']
    expect(homeOrder(chosen)).toEqual(chosen)
  })
  it('drops unknown and repeated names', () => {
    expect(homeOrder(['music', 'hero', 'music', 42, 'today', 'wall', 'phone', 'instagram', 'journal', 'visit'])).toEqual([
      'music',
      'today',
      'wall',
      'phone',
      'instagram',
      'journal',
      'visit',
    ])
  })
  it('puts a missing section back after the one it follows by default', () => {
    // an order saved before «instagram» and «journal» existed: they return right after «phone»
    expect(homeOrder(['music', 'today', 'phone', 'wall', 'visit'])).toEqual(['music', 'today', 'phone', 'instagram', 'journal', 'wall', 'visit'])
    // «today» has nothing before it by default, so it goes on top
    expect(homeOrder(['visit', 'music', 'wall', 'phone', 'journal'])).toEqual(['today', 'visit', 'music', 'wall', 'phone', 'instagram', 'journal'])
  })
})
