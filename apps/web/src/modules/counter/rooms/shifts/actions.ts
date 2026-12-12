'use server'

import { acceptPlan, changeNeed, type CoverageNeedChange, type CoverageReview } from '@/modules/shifts/planWrites'
import type { ShiftPeriod, Span } from '@/modules/shifts/contract'
import { revalidatePath } from 'next/cache'
import type { AbsenceInput, Revision, SeriesCommand, SeriesSelectionMode, SeriesUndo, SeriesVersion, ShiftInput, ShiftResult } from '@/modules/shifts/contract'
import { createTeamShifts, undoTeamShifts, type CreatedShift, deleteAbsence, deleteShift, restoreShift, saveAbsence, saveShift } from '@/modules/shifts/write'
import { shiftBoard } from '@/modules/shifts/store'
import { tehranMinute } from '@/modules/shifts/time'
import { applySeriesChange, previewSeries, previewSeriesChange, saveSeries, undoSeriesChange } from '@/modules/shifts/series'
import type { RepeatAssignment, RepeatInput } from '@/modules/shifts/recurrence'
import type { AbsenceRepeatInput, AbsenceRepeatRow, AbsenceSeriesCommand, AbsenceSeriesPreview } from '@/modules/shifts/absenceSeriesContract'
import { applyAbsenceSeries, previewAbsenceRepeat, previewAbsenceSeries, saveAbsenceRepeat, undoAbsenceRepeat, undoAbsenceSeries } from '@/modules/shifts/absenceSeries'
import { absenceRequests, type AbsenceQueue } from '@/modules/shifts/requests'
import { readOwnShiftOverlap, readRequestReview } from '@/modules/shifts/requestReview'
import { readOwnAgenda } from '@/modules/shifts/agenda'
import { actor, say } from '../server'

function refreshSchedule() {
  revalidatePath('/counter/shifts')
  revalidatePath('/counter/tasks')
}

async function change(run: () => Promise<ShiftResult>): Promise<ShiftResult> {
  try {
    const result = await run()
    if (result.ok) refreshSchedule()
    return result
  } catch (error) {
    return { ok: false, error: say(error) }
  }
}
export async function saveShiftAction(input: ShiftInput) {
  return change(async () => saveShift(await actor('shifts', 'staff'), input))
}
export async function deleteShiftAction(ref: Revision) {
  return change(async () => deleteShift(await actor('shifts', 'staff'), ref))
}
export async function restoreShiftAction(ref: Revision) {
  return change(async () => restoreShift(await actor('shifts', 'staff'), ref))
}
export async function saveAbsenceAction(input: AbsenceInput) {
  return change(async () => saveAbsence(await actor(), input))
}
export async function deleteAbsenceAction(ref: Revision) {
  return change(async () => deleteAbsence(await actor(), ref))
}

export async function previewAbsenceRepeatAction(input: AbsenceRepeatInput) {
  try {
    return { ok: true as const, rows: await previewAbsenceRepeat(await actor(), input) }
  } catch (error) { return { ok: false as const, error: say(error) } }
}

export async function saveAbsenceRepeatAction(input: AbsenceRepeatInput, selection: AbsenceRepeatRow[]) {
  try {
    const result = await saveAbsenceRepeat(await actor(), input, selection)
    if (result.kind === 'saved') refreshSchedule()
    return { ok: true as const, result }
  } catch (error) { return { ok: false as const, error: say(error) } }
}

export async function undoAbsenceRepeatAction(refs: Revision[]) {
  return change(async () => {
    await undoAbsenceRepeat(await actor(), refs)
    return { ok: true, id: refs[0].id }
  })
}

export async function previewAbsenceSeriesAction(command: AbsenceSeriesCommand) {
  try {
    return { ok: true as const, data: await previewAbsenceSeries(await actor(), command) }
  } catch (error) { return { ok: false as const, error: say(error) } }
}

export async function applyAbsenceSeriesAction(command: AbsenceSeriesCommand, expected: AbsenceSeriesPreview) {
  try {
    const result = await applyAbsenceSeries(await actor(), command, expected)
    if (result.kind === 'saved') refreshSchedule()
    return { ok: true as const, result }
  } catch (error) { return { ok: false as const, error: say(error) } }
}

export async function undoAbsenceSeriesAction(undo: string) {
  try {
    const count = await undoAbsenceSeries(await actor(), undo)
    refreshSchedule()
    return { ok: true as const, count }
  } catch (error) { return { ok: false as const, error: say(error) } }
}

export async function coverageNeedAction(need: CoverageNeedChange) {
  return change(async () => {
    await changeNeed(await actor('shifts', 'staff'), need)
    return { ok: true, id: 0 }
  })
}
export async function acceptCoverageAction(day: string, period: ShiftPeriod, since: string, expected: CoverageReview) {
  try {
    const saved = await acceptPlan(await actor('shifts', 'staff'), day, period, since, expected)
    refreshSchedule()
    return { ok: true as const, saved }
  } catch (error) { return { ok: false as const, error: say(error) } }
}

export async function createTeamShiftsAction(ids: number[], segments: ShiftInput['segments']) {
  try {
    const saved = await createTeamShifts(await actor('shifts','staff'), ids, segments)
    refreshSchedule()
    return { ok: true as const, saved }
  } catch (err) { return { ok: false as const, error: say(err) } }
}

export async function undoTeamShiftsAction(rows: CreatedShift[]) {
  return change(async () => {
    await undoTeamShifts(await actor('shifts','staff'), rows)
    return { ok:true, id:rows[0].id }
  })
}

export async function readAbsenceRequestsAction(queue: AbsenceQueue, page: number, mine: boolean) {
  try {
    return { ok: true as const, data: await absenceRequests(await actor(), queue, page, mine) }
  } catch (error) {
    return { ok: false as const, error: say(error) }
  }
}

export async function readOwnShiftOverlapAction(span: Span) {
  try {
    return { ok: true as const, overlaps: await readOwnShiftOverlap(await actor(), span) }
  } catch (error) {
    return { ok: false as const, error: say(error) }
  }
}

export async function readOwnAgendaAction() {
  try {
    return { ok: true as const, data: await readOwnAgenda(await actor()) }
  } catch (error) {
    return { ok: false as const, error: say(error) }
  }
}

export async function readRequestReviewAction(requestId: number, shiftId: number | null) {
  try {
    const data = await readRequestReview(await actor(), requestId, shiftId)
    return data ? { ok: true as const, data } : {
      ok: false as const, error: 'این مورد تغییر کرده است. فهرست درخواست‌ها به‌روز شد.',
    }
  } catch (error) {
    return { ok: false as const, error: say(error) }
  }
}

export async function readCoverageAction(day: string) {
  try {
    const board = await shiftBoard(await actor('shifts', 'staff'), day, 'day')
    return { ok: true as const, data: { board, since: tehranMinute(new Date()) } }
  } catch (error) {
    return { ok: false as const, error: say(error) }
  }
}

export async function previewSeriesAction(input: RepeatInput) {
  try {
    return { ok: true as const, preview: await previewSeries(await actor('shifts', 'staff'), input) }
  } catch (error) {
    return { ok: false as const, error: say(error) }
  }
}

export async function saveSeriesAction(input: RepeatInput, assignments: RepeatAssignment[]) {
  try {
    const result = await saveSeries(await actor('shifts', 'staff'), input, assignments)
    if (result.kind === 'saved') refreshSchedule()
    return { ok: true as const, result }
  } catch (error) {
    return { ok: false as const, error: say(error) }
  }
}

export async function previewSeriesChangeAction(command: SeriesCommand, selectedIds?: number[]) {
  try {
    return { ok: true as const, preview: await previewSeriesChange(await actor('shifts', 'staff'), command, selectedIds) }
  } catch (error) {
    return { ok: false as const, error: say(error) }
  }
}

export async function applySeriesChangeAction(command: SeriesCommand, expected: SeriesVersion[], mode?: SeriesSelectionMode) {
  try {
    const result = await applySeriesChange(await actor('shifts', 'staff'), command, expected, mode)
    if (result.kind === 'saved') refreshSchedule()
    return { ok: true as const, result }
  } catch (error) {
    return { ok: false as const, error: say(error) }
  }
}

export async function undoSeriesChangeAction(undo: SeriesUndo) {
  try {
    const count = await undoSeriesChange(await actor('shifts', 'staff'), undo)
    refreshSchedule()
    return { ok: true as const, count }
  } catch (error) {
    return { ok: false as const, error: say(error) }
  }
}
