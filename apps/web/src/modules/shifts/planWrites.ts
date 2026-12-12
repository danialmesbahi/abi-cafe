import 'server-only'
import { sql } from '@payloadcms/db-postgres'
import type { Staff } from '@/modules/counter/session'
import { coveragePlan, coverageRoleKey, sameCoverageRule, type Assignment, type CoverageBand, type Need } from './coverage'
import { boardFromStore, checkedId, inSchedule } from './store'
import { periodDays, tehranMinute, shiftSegments, validMinute } from './time'
import type { ShiftPeriod } from './contract'
import type { CreatedShift } from './write'

type CoverageNeedFields = Omit<Need, 'id'>
export type CoverageNeedChange = CoverageNeedFields | { original: Need; fields: CoverageNeedFields } | { original: Need; remove: true }
export type CoverageReview = { proposals: Assignment[]; bands: CoverageBand[]; selected?: number[]; startAtConfirmation?: true }

export function changeNeed(staff: Staff, need: CoverageNeedChange) {
  return inSchedule(staff, true, { personId: staff.id }, async ({ payload, tx, options }) => {
    // Keep the same person-before-coverage lock order as accepting a plan.
    await tx.execute(sql`LOCK TABLE shift_coverage IN SHARE ROW EXCLUSIVE MODE`)
    if (!need || typeof need !== 'object') throw Error('نیاز نیروی این بازه را دوباره بررسی کن.')
    let original: Need | undefined
    if ('original' in need) {
      original = need.original
      const stale = 'این نیاز از زمان نمایش تغییر کرده است. فهرست تازه را بررسی کن.'
      if (!original) throw Error(stale)
      const id = checkedId(original.id)
      const current = (await payload.find({ ...options, collection: 'shift-coverage', where: { id: { equals: id } }, limit: 1 })).docs[0]
      if (!current || current.role !== original.role || current.from !== original.from ||
          current.until !== original.until || current.weekdays !== original.weekdays || current.count !== original.count)
        throw Error(stale)
      if ('remove' in need) {
        if (need.remove !== true) throw Error('برداشتن نیاز را دوباره تأیید کن.')
        await payload.delete({ ...options, collection: 'shift-coverage', id })
        return
      }
    }
    const fields = 'fields' in need ? need.fields : need
    const role = typeof fields?.role === 'string' ? fields.role.trim() : ''
    const time = /^(?:[01]\d|2[0-3]):[0-5]\d$/
    if (!coverageRoleKey(role) || role.length > 60 || typeof fields.from !== 'string' || typeof fields.until !== 'string' ||
        !time.test(fields.from) || !time.test(fields.until) || fields.from === fields.until ||
        !Number.isInteger(fields.weekdays) || fields.weekdays < 1 || fields.weekdays > 127 ||
        !Number.isInteger(fields.count) || fields.count < 1 || fields.count > 99) throw Error('نقش، روزها، تعداد و ساعت بازه را بررسی کن.')
    const { from, until, weekdays, count } = fields
    const signature = JSON.stringify([role, from, until, weekdays])
    const data = { role, from, until, count, weekdays, signature }
    // A count edit leaves the identity of a legacy duplicate intact. Adding or
    // moving a rule never overwrites an existing rule with the same meaning.
    if (!original || original.role !== role || !sameCoverageRule(original, data)) {
      const { docs } = await payload.find({ ...options, collection: 'shift-coverage', pagination: false,
        where: { and: [{ from: { equals: from } }, { until: { equals: until } }, { weekdays: { equals: weekdays } }] } })
      if (docs.some(row => row.id !== original?.id && sameCoverageRule(row, data)))
        throw Error('نیاز دیگری با همین عنوان کاری، روزها و ساعت ثبت شده است. نیاز ثبت‌شده را ویرایش کن.')
    }
    if (original) await payload.update({ ...options, collection: 'shift-coverage', id: original.id, data })
    else await payload.create({ ...options, collection: 'shift-coverage', data })
  })
}

export function acceptPlan(staff: Staff, day: string, period: ShiftPeriod, since: string, expected: CoverageReview) {
  periodDays(day, period)
  if (!validMinute(since) || !Array.isArray(expected?.proposals) || !expected.proposals.length ||
      expected.proposals.length > 2000 || !Array.isArray(expected.bands)) throw Error('پیشنهاد را تازه کن.')
  const { selected } = expected
  if (selected !== undefined && (!Array.isArray(selected) || !selected.length || selected.length > expected.proposals.length ||
      new Set(selected).size !== selected.length ||
      selected.some(index => !Number.isInteger(index) || index < 0 || index >= expected.proposals.length))) {
    throw Error('شیفت‌های انتخاب‌شده را دوباره بررسی کن.')
  }
  const selectedIndices = selected && new Set(selected)
  // Acquire the full roster in the same order as per-person calendar writes.
  return inSchedule(staff, true, { personId: staff.id, roster: true }, async store => {
    await store.tx.execute(sql`LOCK TABLE shift_coverage IN SHARE MODE`)
    const board = await boardFromStore(store, day, period)
    const now = tehranMinute(new Date())
    if (since > now) throw Error('زمان پیشنهاد معتبر نیست.')
    const { proposals, bands } = coveragePlan(board, since)
    const sameProposals = proposals.length === expected.proposals.length && proposals.every((proposal, index) => {
      const reviewed = expected.proposals[index]
      return reviewed && proposal.personId === reviewed.personId && proposal.role === reviewed.role &&
        proposal.start === reviewed.start && proposal.end === reviewed.end
    })
    const sameBands = bands.length === expected.bands.length && bands.every((band, index) => {
      const reviewed = expected.bands[index]
      return reviewed && band.role === reviewed.role && band.start === reviewed.start && band.end === reviewed.end &&
        band.required === reviewed.required && band.scheduled === reviewed.scheduled &&
        band.suggested === reviewed.suggested && band.missing === reviewed.missing &&
        Array.isArray(reviewed.unavailable) && band.unavailable.length === reviewed.unavailable.length &&
        band.unavailable.every((personId, i) => personId === reviewed.unavailable[i])
    })
    if (!sameProposals || !sameBands)
      throw Error('نیروی لازم، برنامه یا دسترسی همکاران تغییر کرده است.')

    const chosen = selectedIndices ? proposals.filter((_, index) => selectedIndices.has(index)) : proposals
    // Only the proposals explicitly reviewed as starting at confirmation can
    // move their start forward. Do not drop expired work or change who does it.
    const accepted = chosen.map(proposal => {
      if (proposal.start >= now) return proposal
      if (expected.startAtConfirmation === true && proposal.start === since && proposal.end > now)
        return { ...proposal, start: now }
      throw Error('زمان یکی از پیشنهادها گذشته است.')
    })
    const saved: CreatedShift[] = []
    for (const p of accepted) {
      const segments = shiftSegments([p])
      const shift = await store.payload.create({ ...store.options, collection: 'staff-shifts',
        data: { person: p.personId, revision: 1, start: p.start, end: p.end, segments, cancelled: false } })
      saved.push({ id: shift.id, personId: p.personId, revision: shift.revision })
    }
    return saved
  })
}
