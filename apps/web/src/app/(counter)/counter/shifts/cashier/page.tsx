import { redirect } from 'next/navigation'

/** The cashier's attendance code is gone; old bookmarks of its display land on «ورود و خروج». */
export default function RetiredCashierDisplay(): never {
  redirect('/counter/attendance')
}
