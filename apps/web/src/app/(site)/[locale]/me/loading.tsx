import { Skel } from '@/ui/Skeleton'
import h from '@/modules/members/components/home.module.css'
import s from '@/modules/members/components/profile.module.css'

/** The card page's outline while it is read: the same one page it opens as (the card, then what comes under it). */
export default function Loading() {
  return (
    <div className={`wrap ${h.page}`}>
      <div className={h.side}>
        <Skel kind="block" className={s.passWait} />
      </div>
      <div className={h.main}>
        <Skel kind="block" className={s.waiting} />
      </div>
    </div>
  )
}
