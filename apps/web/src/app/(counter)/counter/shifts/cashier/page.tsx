import { requireStaff } from '@/modules/counter/session'
import { requireShiftRoom } from '@/modules/counter/rooms/shifts/data'
import { RoomHead } from '@/modules/counter/rooms/RoomHead'
import { CashierDisplay } from '@/modules/counter/rooms/shifts/CashierDisplay'
export const dynamic = 'force-dynamic'

export default async function CashierPage() {
  await requireStaff('clock-code')
  await requireShiftRoom()
  return <>
    <RoomHead keyName="clock-code" title="کد حضور صندوق" line="برای ثبت ورود یا خروج، کد را در حساب خودت وارد کن." />
    <CashierDisplay />
  </>
}
