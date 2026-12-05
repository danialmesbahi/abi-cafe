import 'server-only'
import { redirect } from 'next/navigation'
import { requireStaff } from '@/modules/counter/session'
import { counterModeNow } from '@/modules/engine/state'
import { shiftBoard } from '@/modules/shifts/store'
import type { ShiftPeriod } from '@/modules/shifts/contract'

export async function requireShiftRoom() {
  const staff = await requireStaff()
  const mode = counterModeNow('shifts')
  if (mode === 'off') redirect('/counter')
  if (mode === 'maintenance') redirect('/counter/closed?room=shifts')
  return staff
}

export async function getShiftBoard(day?: string, period: ShiftPeriod = 'week') {
  return shiftBoard(await requireShiftRoom(), day, period)
}
