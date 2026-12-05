'use server'

import { acceptPlan, changeNeed } from '@/modules/shifts/planWrites'
import type { Assignment, Need } from '@/modules/shifts/coverage'
import type { ShiftPeriod } from '@/modules/shifts/contract'
import { revalidatePath } from 'next/cache'
import type { AbsenceInput, Revision, ShiftInput, ShiftResult } from '@/modules/shifts/contract'
import { deleteAbsence, deleteShift, saveAbsence, saveShift } from '@/modules/shifts/write'
import { actor, say } from '../server'

async function change(run: () => Promise<ShiftResult>): Promise<ShiftResult> {
  try {
    const result = await run()
    if (result.ok) revalidatePath('/counter/shifts')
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
export async function saveAbsenceAction(input: AbsenceInput) {
  return change(async () => saveAbsence(await actor(), input))
}
export async function deleteAbsenceAction(ref: Revision) {
  return change(async () => deleteAbsence(await actor(), ref))
}

export async function coverageNeedAction(need: Omit<Need, 'id'> | number) {
  return change(async () => {
    await changeNeed(await actor('shifts', 'staff'), need)
    return { ok: true, id: 0 }
  })
}
export async function acceptCoverageAction(day: string, period: ShiftPeriod, since: string, proposals: Assignment[]) {
  return change(async () => {
    await acceptPlan(await actor('shifts', 'staff'), day, period, since, proposals)
    return { ok: true, id: 0 }
  })
}
