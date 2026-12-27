import type { Metadata } from 'next'
import { HallHead } from '@/modules/content/components/JournalHall'
import { MyShelf } from '@/modules/content/components/MyShelf'
import hall from '@/modules/content/components/hall.module.css'
import { getShelf } from '@/modules/content/guests'
import { currentMember } from '@/modules/members/server'
import { membersEnabled } from '@/modules/members/sms'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'قفسه من در مجله',
  alternates: { canonical: '/journal/mine' },
  // a guest's own page, not one to find in search
  robots: { index: false, follow: false },
}

/** «قفسه من»: what this guest kept, wrote and said in the journal. */
export default async function MinePage() {
  const me = membersEnabled() ? await currentMember() : null
  const trail = [{ name: 'کافه آبی', path: '/' }, { name: 'مجله', path: '/journal' }, { name: 'قفسه من', path: '/journal/mine' }]
  return (
    <div className={hall.hall}>
      <HallHead trail={trail} title="قفسه من" lede="نوشته‌هایی که نگه داشتی، نوشته‌های خودت و یادداشت‌هایت در دفتر یادبود." />
      <MyShelf shelf={me ? await getShelf(me.id) : null} />
    </div>
  )
}
