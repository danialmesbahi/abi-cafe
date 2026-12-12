import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { getPayloadClient } from '@/lib/payload'
import { keysOf } from '@/modules/identity/keys'
import { offKeys } from '@/modules/engine/state'
import { KeyBoard, type PersonVM } from '@/modules/counter/components/KeyBoard'
import { Shell } from '@/modules/counter/components/Shell'
import { StaffTaskShiftsTrigger } from '@/modules/counter/components/StaffTaskShifts'
import { RoomHead } from '@/modules/counter/rooms/RoomHead'
import { onThisSite, requireStaff } from '@/modules/counter/session'
import { isTaskShift } from '@/modules/team/limits'

export const metadata: Metadata = { title: 'کارکنان و دسترسی‌ها' }
export const dynamic = 'force-dynamic'

export default async function KeysPage() {
  const staff = await requireStaff('staff')
  const payload = await getPayloadClient()
  const res = await payload.find({ collection: 'users', limit: 500, depth: 0, sort: 'createdAt', user: staff, overrideAccess: false, pagination: false })
  // everyone's face, in one read (served only to staff)
  const photoIds = res.docs.map((u) => (typeof u.photo === 'object' ? u.photo?.id : u.photo)).filter((id): id is number => typeof id === 'number')
  const photos = photoIds.length
    ? await payload.find({ collection: 'staff-photos', where: { id: { in: photoIds } }, limit: photoIds.length, depth: 0, user: staff, overrideAccess: false, pagination: false })
    : { docs: [] }
  const faceOf = new Map(photos.docs.map((d) => [d.id, onThisSite(d.sizes?.face?.url ?? d.url)]))
  const people: PersonVM[] = res.docs.map((u) => ({
    id: u.id,
    name: u.name,
    username: u.username ?? null,
    title: u.title ?? null,
    shifts: Array.isArray(u.taskShifts) ? u.taskShifts.filter(isTaskShift) : [],
    tagInk: u.tagInk ?? 'sky',
    keys: [...keysOf({ ...u, active: true })],
    active: u.active !== false,
    mustChangePassword: Boolean(u.mustChangePassword),
    isMe: u.id === staff.id,
    photo: faceOf.get(typeof u.photo === 'object' ? (u.photo?.id ?? -1) : (u.photo ?? -1)) ?? null,
  }))
  const h = await headers()
  const origin = `${h.get('x-forwarded-proto') ?? 'http'}://${h.get('host')}`
  const workingPeople = people.filter((p) => p.active)
  const onBoard = workingPeople.length

  return (
    <Shell staff={staff}>
      <RoomHead keyName="staff" title="کارکنان و دسترسی‌ها" line={`${onBoard.toLocaleString('fa-IR')} نفر در کافه. روی هر کس بزن تا دسترسی‌ها و شیفتش را ببینی و عوض کنی.`}>
        <StaffTaskShiftsTrigger people={workingPeople} />
      </RoomHead>
      <KeyBoard people={people} loginUrl={`${origin}/counter/login`} hidden={[...offKeys()]} />
    </Shell>
  )
}
