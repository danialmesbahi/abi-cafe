import { describe, expect, it } from 'vitest'
import { parseTaskDeadline, taskDeadlineCutoff, taskDeadlineLabel, taskDeadlineState, validateNewTaskDeadline } from '@/modules/team/deadline'
import { tehranDate } from '@/lib/tehran'

describe('task deadline input', () => {
  it('keeps legacy, cleared and null fields without deadlines', () => {
    for (const value of [undefined, null, {}, { dueDay: null, dueTime: null }, { dueDay: '', dueTime: '' }]) {
      expect(parseTaskDeadline('once', value)).toEqual({ dueDay: null, dueTime: null })
      expect(taskDeadlineCutoff('once', value)).toBeNull()
      expect(taskDeadlineCutoff('daily', value, { day: '2026-12-08' })).toBeNull()
    }
    expect(taskDeadlineState(null, Date.parse('2026-12-08T00:00:00.000Z'))).toBe('none')
  })

  it('validates date-only, date-and-clock and daily clock', () => {
    expect(parseTaskDeadline('once', { dueDay: '2026-12-08' })).toEqual({ dueDay: '2026-12-08', dueTime: null })
    expect(parseTaskDeadline('once', { dueDay: '2026-12-08', dueTime: '00:00' })).toEqual({ dueDay: '2026-12-08', dueTime: '00:00' })
    expect(parseTaskDeadline('daily', { dueTime: '23:59' })).toEqual({ dueDay: null, dueTime: '23:59' })
    expect(taskDeadlineCutoff('daily', { dueTime: '23:59' }, { day: '2026-02-30' })).toBeNull()
  })

  it('rejects malformed dates, times and repeat combinations', () => {
    for (const value of [
      42, [], { dueTime: '08:30' }, { dueDay: '2026-02-29' }, { dueDay: '2026-12-8' },
      { dueDay: '0000-01-01' }, { dueDay: '9999-12-31' },
      { dueDay: '2026-12-08', dueTime: '24:00' }, { dueDay: '2026-12-08', dueTime: '8:30' },
      { dueDay: '2026-12-08', dueTime: 830 }, { dueDay: '2021-03-22', dueTime: '00:30' },
    ]) expect(parseTaskDeadline('once', value)).toBeNull()
    expect(parseTaskDeadline('daily', { dueDay: '2026-12-08', dueTime: '08:30' })).toBeNull()
    expect(parseTaskDeadline('daily', { dueTime: '00:60' })).toBeNull()
    expect(parseTaskDeadline('weekly', { dueTime: '08:30' })).toBeNull()
    expect(taskDeadlineCutoff('daily', { dueTime: '08:30' }, { day: '0099-01-01' })).toBeNull()
  })

  it('keeps creation validation for notes and elapsed one-off deadlines', () => {
    const now = Date.parse('2026-12-08T05:00:00.000Z')
    const dueDay = '2026-12-08'
    expect(validateNewTaskDeadline('task', 'once', { dueDay, dueTime: '08:30' }, now)).toMatchObject({ ok: false })
    expect(validateNewTaskDeadline('task', 'once', { dueDay, dueTime: '08:31' }, now)).toMatchObject({ ok: true })
    expect(validateNewTaskDeadline('task', 'daily', { dueTime: '08:00' }, now)).toMatchObject({ ok: true })
    expect(validateNewTaskDeadline('note', 'once', { dueDay }, now)).toMatchObject({ ok: false })
    expect(validateNewTaskDeadline('note', 'once', {}, now)).toEqual({ ok: true, fields: { dueDay: null, dueTime: null } })
  })

  it('renders Persian dates and times including the initial daily deferral', () => {
    const dueDay = '2026-12-08'
    expect(taskDeadlineLabel('once', { dueDay })).toBe('تا پایان ۱۷ آذر ۱۴۰۵')
    expect(taskDeadlineLabel('once', { dueDay, dueTime: '15:30' })).toBe('تا ۱۷ آذر ۱۴۰۵، ساعت ۱۵:۳۰')
    expect(taskDeadlineLabel('daily', { dueTime: '08:30' })).toBe('هر روز تا ساعت ۰۸:۳۰')
    expect(taskDeadlineLabel('daily', { dueTime: '08:30' }, null)).toBe('از نوبت بعد، تا ساعت ۰۸:۳۰')
    expect(taskDeadlineLabel('once', {})).toBeNull()
  })
})

describe('Tehran cutoff and task status', () => {
  it('becomes overdue at the opening cutoff and classifies saved completions at the same boundary', () => {
    const cutoff = taskDeadlineCutoff('daily', { dueTime: '08:30' }, { day: '2026-12-08' })!
    expect(cutoff).toBe(Date.parse('2026-12-08T05:00:00.000Z'))
    expect(taskDeadlineState(cutoff, cutoff - 1)).toBe('upcoming')
    expect(taskDeadlineState(cutoff, cutoff)).toBe('overdue')
    expect(taskDeadlineState(cutoff, cutoff + 1, '2026-12-08T04:59:59.999Z')).toBe('on-time')
    expect(taskDeadlineState(cutoff, cutoff + 1, '2026-12-08T08:30:00.000+03:30')).toBe('late')
    expect(taskDeadlineState(cutoff, cutoff + 1, '2026-12-08T08:30:00')).toBe('overdue')
  })

  it('uses the selected local minute for handoff and the next midnight for a date-only task', () => {
    const day = '2026-12-08'
    expect(taskDeadlineCutoff('once', { dueDay: day, dueTime: '15:30' })).toBe(Date.parse('2026-12-08T12:00:00.000Z'))
    const cutoff = taskDeadlineCutoff('once', { dueDay: day })!
    expect(cutoff).toBe(Date.parse('2026-12-08T20:30:00.000Z'))
    expect(tehranDate(new Date(cutoff - 1))).toBe(day)
    expect(tehranDate(new Date(cutoff))).toBe('2026-12-09')
    expect(taskDeadlineState(cutoff, cutoff, '2026-12-08T20:29:59.999Z')).toBe('on-time')
    expect(taskDeadlineState(cutoff, cutoff, '2026-12-08T20:30:00.000Z')).toBe('late')
  })

  it('uses the next valid Tehran instant when a historical midnight was skipped', () => {
    const cutoff = taskDeadlineCutoff('once', { dueDay: '2021-03-21' })!
    expect(cutoff).toBe(Date.parse('2021-03-21T20:30:00.000Z'))
    expect(tehranDate(new Date(cutoff - 1))).toBe('2021-03-21')
    expect(tehranDate(new Date(cutoff))).toBe('2021-03-22')
  })

  it('skips the elapsed first cutoff for a daily assignment and restores the deadline the next day', () => {
    const value = { dueTime: '08:30' }
    const day = '2026-12-08'
    const before = { day, createdAt: '2026-12-08T04:59:59.999Z' }
    const expiresAt = '2026-12-08T05:00:00.000Z'
    expect(taskDeadlineCutoff('daily', value, before)).toBe(Date.parse(expiresAt))
    expect(taskDeadlineCutoff('daily', value, { day, createdAt: expiresAt })).toBeNull()
    const createdAt = '2026-12-08T05:20:00.000Z'
    expect(taskDeadlineCutoff('daily', value, { day, createdAt })).toBeNull()
    expect(taskDeadlineCutoff('daily', value, { day: '2026-12-09', createdAt })).toBe(Date.parse('2026-12-09T05:00:00.000Z'))
    expect(taskDeadlineCutoff('once', { dueDay: day, ...value }, { createdAt })).toBe(Date.parse(expiresAt))
  })
})
