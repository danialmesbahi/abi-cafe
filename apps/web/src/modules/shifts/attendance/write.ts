import 'server-only'
import { sql } from '@payloadcms/db-postgres'
import type { Where } from 'payload'
import { rateLimit } from '@/lib/security'
import { tehranDate } from '@/lib/tehran'
import type { Staff } from '@/modules/counter/session'
import { checkedId, checkRevision, inSchedule } from '../store'
import { validDay } from '../time'
import type { ClockInput, EntryStatus, FenceInput, PlanInput, ReviewInput, Times } from './contract'
import { checkedFence, locate } from './location'
import { entryView, getSite, lastEntry, managerChange, matchExpected, planView } from './records'
import { MAX_APPROVED_ATTENDANCE_MS, overdue } from './recordState'

/** A punch is the person's own tap, proven only by the phone's reading inside the café's fence. */
export async function stamp(staff: Staff, input: ClockInput) {
  if (!rateLimit('shift-clock:' + staff.id, 8, 60_000).ok)
    throw Error('چند بار پشت هم تلاش شده است. یک دقیقه بعد دوباره امتحان کن.')
  return inSchedule(staff, false, { personId: staff.id }, async store => {
    const { payload, options } = store
    const previous = await lastEntry(store)
    matchExpected(previous, input.expected)
    const now = new Date()
    const at = now.toISOString()
    const verdict = locate((await getSite(store))?.fence ?? null, input.position)
    if (verdict !== 'inside') {
      const messages = {
        outside: 'بیرون محدوده کافه هستی. ساعت ثبت نشد.',
        uncertain: 'دقت مکان کافی نیست. نزدیک ورودی کافه دوباره تلاش کن.',
        unavailable: 'موقعیت گوشی در دسترس نیست. دسترسی مکان را فعال کن.',
        unconfigured: 'ابتدا مدیر باید محدوده محل کافه را تنظیم کند.',
      }
      throw Error(messages[verdict])
    }
    const open = previous?.status === 'open' ? previous : undefined
    if (input.kind === 'out') {
      if (!open) throw Error('ورود بازی برای ثبت خروج وجود ندارد.')
      if (at <= open.start) throw Error('ساعت خروج باید بعد از ورود باشد.')
      const verified = !overdue(open, now.valueOf()) && open.arrival === 'inside'
      return entryView(await payload.update({ ...options, collection: 'attendance-entries', id: open.id,
        data: { end: at, departure: verdict, status: verified ? 'approved' : 'pending', revision: open.revision + 1 } }))
    }
    if (input.kind === 'restart') {
      if (!open) throw Error('برای اعلام خروج فراموش‌شده باید یک نوبت باز داشته باشی.')
      await payload.update({ ...options, collection: 'attendance-entries', id: open.id,
        data: { status: 'pending', revision: open.revision + 1 } })
    } else if (input.kind !== 'in' || open) throw Error('ابتدا خروج نوبت باز را ثبت کن.')
    return entryView(await payload.create({ ...options, collection: 'attendance-entries',
      data: { revision: 1, person: staff.id, start: at, status: 'open', arrival: verdict } }))
  })
}

function validInstant(v: unknown): v is string {
  if (typeof v !== 'string' || !/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z$/.test(v)) return false
  const t = new Date(v)
  return Number.isFinite(t.valueOf()) && t.toISOString() === v
}
export async function review(staff: Staff, input: ReviewInput) {
  checkRevision(input)
  const reason = typeof input.reason === 'string' ? input.reason.trim() : ''
  if (!reason || reason.length > 500) throw Error('دلیل تصمیم را در ۱ تا ۵۰۰ نویسه بنویس.')
  return managerChange(staff, checkedId(input.personId), async ({ payload, options }) => {
    const row = entryView(await payload.findByID({ ...options, collection: 'attendance-entries', id: input.id }))
    matchExpected(row, input)
    if (row.personId !== input.personId) throw Error('عضو این نوبت تغییر کرده است.')
    const before = { start: row.start, end: row.end, status: row.status }
    const at = new Date().toISOString()
    let after: Times & { status: EntryStatus }
    if (input.decision === 'void') {
      if (input.start !== undefined || input.end !== undefined) throw Error('ابطال نوبت ساعت تازه نمی‌گیرد.')
      after = { ...before, status: 'void' }
    } else {
      if (input.decision !== 'approve') throw Error('تصمیم بررسی معتبر نیست.')
      const start = input.start === undefined ? row.start : input.start
      const end = input.end === undefined ? row.end : input.end
      if (!validInstant(start) || !validInstant(end) || start >= end || end > at)
        throw Error('ورود و خروج معتبر و سپری‌شده را وارد کن.')
      if (Date.parse(end) - Date.parse(start) > MAX_APPROVED_ATTENDANCE_MS)
        throw Error('یک نوبت تأییدشده حداکثر ۲۴ ساعت است. ساعت خروج را بررسی کن.')
      const conflict: Where = { and: [
        { person: { equals: row.personId } }, { id: { not_equals: row.id } },
        { status: { not_equals: 'void' } }, { start: { less_than: end } },
        { or: [{ end: { greater_than: start } }, { status: { equals: 'open' } },
          { and: [{ end: { exists: false } }, { start: { greater_than_equal: start } }] }] },
      ] }
      if ((await payload.find({ ...options, collection: 'attendance-entries', where: conflict, limit: 1 })).docs.length)
        throw Error('این ساعت با نوبت دیگری از همین عضو تداخل دارد.')
      after = { start, end, status: 'approved' }
    }
    const history = [...row.history, { byId: options.user.id, byName: options.user.name, at, reason, before, after }]
    return entryView(await payload.update({ ...options, collection: 'attendance-entries', id: row.id,
      data: { ...after, history, revision: row.revision + 1 } }))
  }, true)
}

export async function setPlan(staff: Staff, input: PlanInput) {
  return managerChange(staff, checkedId(input.personId), async ({ payload, options }) => {
    if (!validDay(input.effective) || input.effective < tehranDate())
      throw Error('روز اثر موظفی باید امروز تهران یا پس از آن باشد.')
    if (!Number.isInteger(input.dailyMinutes) || input.dailyMinutes < 0 || input.dailyMinutes > 1440 ||
        !Array.isArray(input.weekdays) || input.weekdays.length > 7 ||
        input.weekdays.some(d => !Number.isInteger(d) || d < 0 || d > 6))
      throw Error('روزهای هفته و دقیقه موظفی را بررسی کن.')
    const weekMask = input.weekdays.reduce((mask, d) => mask | (1 << d), 0)
    const data = { person: input.personId, effective: input.effective, dailyMinutes: input.dailyMinutes, weekMask }
    const existing = (await payload.find({ ...options, collection: 'attendance-plans', limit: 1,
      where: { and: [{ person: { equals: input.personId } }, { effective: { equals: input.effective } }] } })).docs[0]
    matchExpected(existing, input.expected)
    const saved = existing
      ? await payload.update({ ...options, collection: 'attendance-plans', id: existing.id, data: { ...data, revision: existing.revision + 1 } })
      : await payload.create({ ...options, collection: 'attendance-plans', data: { ...data, revision: 1 } })
    return planView(saved)
  }, input.dailyMinutes === 0)
}

export async function setFence(staff: Staff, input: FenceInput) {
  return managerChange(staff, staff.id, async store => {
    const { payload, options, tx } = store
    // The first two managers can both be configuring the single café before a site row exists.
    await tx.execute(sql`SELECT pg_advisory_xact_lock(18427, 1)`)
    const existing = await getSite(store)
    matchExpected(existing, input.expected)
    const fence = checkedFence(input.fence)
    const row = existing
      ? await payload.update({ ...options, collection: 'attendance-sites', id: existing.id, data: { fence, revision: existing.revision + 1 } })
      : await payload.create({ ...options, collection: 'attendance-sites', data: { code: 'cafe', fence, revision: 1 } })
    return { id: row.id, revision: row.revision, fence }
  })
}
