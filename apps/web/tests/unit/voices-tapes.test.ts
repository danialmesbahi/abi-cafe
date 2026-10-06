import { describe, expect, it } from 'vitest'
import { anyHeard, inSection, lineUp, matches, sectionsOf, type TapeLike } from '@/modules/voices/tapes'

const tape = (id: string, over: Partial<TapeLike> = {}): TapeLike => ({
  id,
  displayName: `name-${id}`,
  theme: 'memory',
  mood: 'joy',
  featured: false,
  createdAt: `2026-10-0${id}T10:00:00Z`,
  plays: 0,
  ...over,
})

describe('voices: the line-up and the parts', () => {
  const tapes = [tape('1'), tape('2', { featured: true, theme: 'letter' }), tape('3', { plays: 4 }), tape('4', { theme: 'feedback', plays: 9 })]

  it('offers only the parts that have tapes, warm themes before critiques', () => {
    expect(sectionsOf(tapes)).toEqual(['all', 'chosen', 'memory', 'letter', 'feedback'])
    expect(sectionsOf([tape('1')])).toEqual(['all', 'memory'])
  })

  it('narrows to a part and orders by new or most heard', () => {
    expect(inSection(tapes, 'all', 'new').map((t) => t.id)).toEqual(['4', '3', '2', '1'])
    expect(inSection(tapes, 'all', 'loved').map((t) => t.id)).toEqual(['4', '3', '2', '1'])
    expect(inSection(tapes, 'chosen', 'new').map((t) => t.id)).toEqual(['2'])
    expect(inSection(tapes, 'memory', 'new').map((t) => t.id)).toEqual(['3', '1'])
    expect(inSection([tape('1', { plays: 5 }), tape('2')], 'all', 'loved').map((t) => t.id)).toEqual(['1', '2'])
    expect(anyHeard(tapes)).toBe(true)
    expect(anyHeard([tape('1')])).toBe(false)
  })

  it('never plays the same name twice in a row', () => {
    const same = [tape('1', { displayName: 'a' }), tape('2', { displayName: 'a' }), tape('3', { displayName: 'b' })]
    const order = lineUp(same, new Set(), Date.parse('2026-10-05T12:00:00Z'), () => 0)
    for (let i = 1; i < order.length; i++) if (order[i]!.displayName === order[i - 1]!.displayName) expect(order.slice(i).every((t) => t.displayName === order[i]!.displayName)).toBe(true)
  })

  it('searches Persian text whatever the keyboard', () => {
    expect(matches({ displayName: 'علی', title: 'یک روز', caption: '' }, 'يك')).toBe(true)
    expect(matches({ displayName: 'علی', title: 'یک روز' }, 'دریا')).toBe(false)
  })
})
