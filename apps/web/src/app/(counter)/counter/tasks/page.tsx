import type { Metadata } from 'next'
import { Shell } from '@/modules/counter/components/Shell'
import { StaffTaskShifts } from '@/modules/counter/components/StaffTaskShifts'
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
      <RoomHead
        keyName="tasks"
        title="کارها و یادداشت‌ها"
        line="کار فردی یا رقابتی با امتیاز، یا یک یادداشت برای همه یا بخشی از تیم؛ اینجا برنده و رتبه‌بندی ماه را ببین."
      />
      <TasksRoom
        board={board}
        meId={staff.id}
        shiftManager={board.canManageShifts === true ? <StaffTaskShifts people={board.people} /> : undefined}
      />
    </Shell>
  )
}
