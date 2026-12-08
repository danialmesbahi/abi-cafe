import 'server-only'
import { redirect } from 'next/navigation'
import { requireStaff } from '@/modules/counter/session'
import { counterModeNow } from '@/modules/engine/state'
import { shiftBoard } from '@/modules/shifts/store'

export async function requireShiftRoom() {
  const staff = await requireStaff()
  const mode = counterModeNow('shifts')
  if (mode === 'off') redirect('/counter')
  if (mode === 'maintenance') redirect('/counter/closed?room=shifts')
  return staff
}

export async function getShiftBoard(day: string) {
  // Keep adjacent days available to the calendar while it displays the selected day.
  return shiftBoard(await requireShiftRoom(), day, 'week')
}
