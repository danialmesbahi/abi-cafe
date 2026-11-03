import type { Metadata } from 'next'
import { Shell } from '@/modules/counter/components/Shell'
import { RoomHead } from '@/modules/counter/rooms/RoomHead'
import { TasksRoom } from '@/modules/counter/rooms/tasks/TasksRoom'
import { requireStaff } from '@/modules/counter/session'
import { getTasksBoard } from '@/modules/team/notes'

export const metadata: Metadata = { title: 'کارها و یادداشت‌ها' }
export const dynamic = 'force-dynamic'

export default async function TasksPage() {
  const staff = await requireStaff('tasks')
  const board = await getTasksBoard(staff)
  return (
    <Shell staff={staff} here="tasks">
      <RoomHead keyName="tasks" title="کارها و یادداشت‌ها" line="یک خط برای همه یا برای یک نفر؛ روی صفحه‌ی خانه‌اش می‌آید و اینجا می‌بینی دیده یا انجام داده." />
      <TasksRoom board={board} meId={staff.id} />
    </Shell>
  )
}
