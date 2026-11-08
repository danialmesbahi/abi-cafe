import { Skel } from '@/ui/Skeleton'
import s from '@/modules/members/components/profile.module.css'

/** The profile's outline while it is read: the same side panel and tabs the page starts with. */
export default function Loading() {
  return (
    <div className={`wrap ${s.page}`}>
      <aside className={s.side}>
        <Skel kind="block" className={s.identityWait} />
        <div className={s.passSpot} data-here="">
          <Skel kind="block" className={s.passWait} />
        </div>
      </aside>
      <div className={s.main}>
        <Skel kind="block" className={s.tabsWait} />
        <Skel kind="block" className={s.waiting} />
      </div>
    </div>
  )
}
