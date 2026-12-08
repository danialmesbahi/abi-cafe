'use server'

import { revalidatePath } from 'next/cache'
import { inSchedule } from '@/modules/shifts/store'
import { holds } from '@/modules/identity/keys'
import { cashierCode, InvalidCashierCode } from '@/modules/shifts/attendance/cashierCode'
import { counterModeNow } from '@/modules/engine/state'
import type { AttendanceResult, ClockInput, FenceInput, MonthInput, PlanInput, ReviewInput } from '@/modules/shifts/attendance/contract'
import { clockState, monthlyReport, outstanding, planHistory } from '@/modules/shifts/attendance/read'
import { review, setFence, setPlan, stamp } from '@/modules/shifts/attendance/write'
import { actor, say } from '../server'

async function respond<T>(run: () => Promise<T>, changed = false): Promise<AttendanceResult<T>> {
  try {
    const data = await run()
    if (changed) {
      revalidatePath('/counter/shifts')
      revalidatePath('/counter/me')
    }
    return { ok: true, data }
  } catch (error) {
    if (error instanceof InvalidCashierCode) return { ok: false, error: say(error), issue: 'cashier-code' }
    return { ok: false, error: say(error) }
  }
}
export async function readClockAction() {
  return respond(async () => clockState(await actor()))
}
export async function stampAttendanceAction(input: ClockInput) {
  return respond(async () => stamp(await actor(), input), true)
}
export async function reviewAttendanceAction(input: ReviewInput) {
  return respond(async () => review(await actor('staff'), input), true)
}
export async function saveDutyPlanAction(input: PlanInput) {
  return respond(async () => setPlan(await actor('staff'), input), true)
}
export async function saveAttendanceFenceAction(input: FenceInput) {
  return respond(async () => setFence(await actor('staff'), input), true)
}
export async function readAttendanceMonthAction(input: MonthInput) {
  return respond(async () => monthlyReport(await actor(), input))
}
export async function readAttendanceQueueAction(page = 1) {
  return respond(async () => outstanding(await actor(), page))
}
export async function readDutyPlansAction(personId: number) {
  return respond(async () => planHistory(await actor(), personId))
}

export async function readCashierCodeAction() {
  return respond(async () => {
    const cashier = await actor('clock-code')
    if (counterModeNow('shifts') !== 'on') throw Error('ثبت حضور فعلاً بسته است.')
    return inSchedule(cashier, false, null, async ({ options }) => {
      if (!holds(options.user, 'clock-code')) throw Error('نمایش کد در دسترسی تو نیست.')
      const issuedAt = Date.now()
      return { ...cashierCode(issuedAt), issuedAt }
    })
  })
}
