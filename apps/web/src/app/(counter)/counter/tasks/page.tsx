import type { Metadata } from 'next'
import { tehranDate } from '@/lib/tehran'
import { Shell } from '@/modules/counter/components/Shell'
import { StaffTaskShifts } from '@/modules/counter/components/StaffTaskShifts'
import { RoomHead } from '@/modules/counter/rooms/RoomHead'
import { TasksRoom } from '@/modules/counter/rooms/tasks/TasksRoom'
import { requireStaff } from '@/modules/counter/session'
import { getTasksBoard } from '@/modules/team/notes'
import { validDay } from '@/modules/shifts/time'

export const metadata: Metadata = { title: 'کارها و یادداشت‌ها' }
export const dynamic = 'force-dynamic'

export default async function TasksPage({ searchParams }: { searchParams: Promise<{ day?: string }> }) {
  const staff = await requireStaff('tasks')
  const { day } = await searchParams
  const today = tehranDate()
  const board = await getTasksBoard(staff, validDay(day) && day <= today ? day : today)
  return (
    <Shell staff={staff} here="tasks">
      <RoomHead
        keyName="tasks"
        title="کارها و یادداشت‌ها"
        line="کارها را بفرست و وضعیت انجامشان را پیگیری کن."
      />
      <TasksRoom
        board={board}
        meId={staff.id}
        shiftManager={board.canManageShifts === true ? <StaffTaskShifts people={board.people} /> : undefined}
      />
    </Shell>
  )
}
