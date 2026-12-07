import 'server-only'
import { sql } from '@payloadcms/db-postgres'
import type { Staff } from '@/modules/counter/session'
import type { Span } from './contract'
import { inSchedule, inWindow, checkedId, shiftView, absenceView, type ScheduleStore } from './store'
import { overlaps } from './time'
import { REPEAT_LIMIT, shiftOccurrences, type Occurrence, type RepeatInput, type RepeatPreview } from './recurrence'
import type { CreatedShift } from './write'

function prepare(input: RepeatInput) {
  if (!Array.isArray(input?.people) || !input.people.length || input.people.length > REPEAT_LIMIT)
    throw Error('همکارهای شیفت تکرارشونده را انتخاب کن.')
  const ids = [...new Set(input.people.map(checkedId))]
  if (ids.length !== input.people.length) throw Error('هر همکار را یک بار انتخاب کن.')
  const occurrences = shiftOccurrences(input.segments, input.recurrence)
  return { ids, occurrences }
}

function envelope(parts: Span[]) {
  return { start: parts[0].start, end: parts[parts.length - 1].end }
}

async function inspect(store: ScheduleStore, people: number[], occurrences: Occurrence[]): Promise<RepeatPreview> {
  const { payload, options, tx } = store
  const active = await tx.execute(sql`SELECT id FROM users
    WHERE active IS NOT FALSE AND id IN (${sql.join(people.map(id => sql`${id}`), sql`, `)})`)
  if (active.rows.length !== people.length) throw Error('یکی از همکارهای انتخاب‌شده در دسترس نیست.')

  const window = { start: occurrences[0].segments[0].start, end: envelope(occurrences[occurrences.length - 1].segments).end }
  const where = [{ person: { in: people } }, inWindow(window)]
  const [shifts, absences] = await Promise.all([
    payload.find({ ...options, collection: 'staff-shifts', where: { and: where }, pagination: false }),
    payload.find({ ...options, collection: 'staff-absences', where: { and: [...where, { rejected: { equals: false } }] }, pagination: false }),
  ])
  const scheduled = shifts.docs.map(shiftView)
  const away = absences.docs.map(absenceView)
  return occurrences.map(({ day, segments }) => {
    const crosses = (span: Span) => segments.some(part => overlaps(part, span))
    const issues: RepeatPreview[number]['issues'] = []
    for (const personId of people) {
      if (scheduled.some(row => row.personId === personId && row.segments.some(crosses))) issues.push({ personId, kind: 'shift' })
      if (away.some(row => row.personId === personId && crosses(row))) issues.push({ personId, kind: 'absence' })
    }
    return { day, issues }
  })
}

export async function previewSeries(staff: Staff, input: RepeatInput) {
  const { ids, occurrences } = prepare(input)
  if (ids.length * occurrences.length > REPEAT_LIMIT) throw Error('برای پیش‌نمایش، بازه یا تعداد همکارها را کمتر کن. سقف ۲۰۰ شیفت است.')
  return inSchedule(staff, true, null, store => inspect(store, ids, occurrences))
}

export async function saveSeries(staff: Staff, input: RepeatInput, days: string[]) {
  const { ids, occurrences } = prepare(input)
  if (!Array.isArray(days) || !days.length || days.length * ids.length > REPEAT_LIMIT)
    throw Error('روزهای ثبت را بررسی کن. سقف ۲۰۰ شیفت است.')
  const chosen = new Set(days)
  const selected = occurrences.filter(item => chosen.has(item.day))
  if (selected.length !== days.length) throw Error('روزهای انتخابی با الگوی تکرار هم‌خوان نیستند.')
  return inSchedule(staff, true, { personId: ids[0], additionalPeople: ids.slice(1) }, async store => {
    const preview = await inspect(store, ids, selected)
    if (preview.some(row => row.issues.length)) return { kind: 'conflict' as const, preview }
    const saved: CreatedShift[] = []
    for (const { segments } of selected) {
      for (const person of ids) {
        const row = await store.payload.create({ ...store.options, collection: 'staff-shifts',
          data: { ...envelope(segments), person, revision: 1, segments } })
        saved.push({ id: row.id, revision: 1, personId: person })
      }
    }
    return { kind: 'saved' as const, saved, first: selected[0].day }
  })
}
