import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { Shell } from '@/modules/counter/components/Shell'
import { NotesRoom } from '@/modules/counter/rooms/notes/NotesRoom'
import { RoomHead } from '@/modules/counter/rooms/RoomHead'
import { requireStaff } from '@/modules/counter/session'
import { counterModeNow } from '@/modules/engine/state'
import { holds } from '@/modules/identity/keys'
import { peerNoteDesk } from '@/modules/team/peerNotes'

export const metadata: Metadata = { title: 'یادداشت برای همکار' }
export const dynamic = 'force-dynamic'

/**
 * «یادداشت برای همکار»: every member's room for a note to a colleague (never a task). Whoever holds «کارها»
 * writes notes in «کارها و یادداشت‌ها» instead; while that section is not fully on in «موتورخانه», this room is shut.
 */
export default async function NotesPage() {
  const staff = await requireStaff()
  if (holds(staff, 'tasks')) redirect('/counter/tasks')
  const desk = await peerNoteDesk(staff)
  if (!desk) redirect(counterModeNow('tasks') === 'off' ? '/counter' : '/counter/closed?room=tasks')
  return (
    <Shell staff={staff} here="notes">
      <RoomHead keyName="notes" title="یادداشت برای همکار" line="یادداشت می‌نشیند در «برای تو» روی صفحه خانه همکارت." />
      <NotesRoom desk={desk} serverNow={Date.now()} />
    </Shell>
  )
}
