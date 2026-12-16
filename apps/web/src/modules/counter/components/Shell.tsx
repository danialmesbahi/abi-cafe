import { cookies } from 'next/headers'
import { waitingVoices } from '../doors'
import { roomsOf } from '../roomList'
import { PersonHost } from '../people/PersonSheet'
import { photoOf, type Staff } from '../session'
import { FrameGate } from './FrameGate'
import { TAG_FACE } from './KeyArt'
import { nowInTehran, SLIM_COOKIE } from './now'
import { SideRail, TopBar } from './Rail'

/**
 * The frame of «پشت پیشخوان», drawn once by the layout and kept while you move between pages:
 * only the page inside changes, so moving feels like an app, and `loading.tsx` shows the page's
 * outline at once. Phones and tablets: a slim top bar and one floating «بخش‌ها» key at the thumb.
 * Laptops and monitors (≥1024px): a side panel with every section, folding to its marks.
 */
export async function Frame({ staff, children }: { staff: Staff; children: React.ReactNode }) {
  const rooms = roomsOf(staff).filter((r) => !r.soon)
  const [voices, jar, photo] = await Promise.all([waitingVoices(staff), cookies(), photoOf(staff)])
  const slim = jar.get(SLIM_COOKIE)?.value === '1'
  const me = { name: staff.name, title: staff.title, ink: TAG_FACE[staff.tagInk ?? 'sky'] ?? TAG_FACE.sky!, photo }
  return (
    <FrameGate
      signedIn
      slim={slim}
      badges={voices ? { voices } : {}}
      chrome={
        <>
          <TopBar rooms={rooms} me={me} />
          <SideRail rooms={rooms} me={me} now={nowInTehran()} slim={slim} />
        </>
      }
    >
      {children}
      {/* every colleague's profile (and their photo, large) opens here, from any room */}
      <PersonHost />
    </FrameGate>
  )
}

/** Pages still wrap themselves in `<Shell>`; the frame now lives in the layout, so this only passes the page through. */
export function Shell({ children }: { staff?: Staff; here?: string; children: React.ReactNode }) {
  return <>{children}</>
}
