'use server'

import { getPayloadClient } from '@/lib/payload'
import { holds } from '@/modules/identity/keys'
import { counterModeNow } from '@/modules/engine/state'
import { getStaffTaskScore } from '@/modules/team/notes'
import { TAG_FACE } from '../components/KeyArt'
import { roomsOf } from '../roomList'
import { actor, say, type Done } from '../rooms/server'
import { photosOf } from '../session'
import type { PersonProfile } from './profile'

/**
 * A colleague's profile, for any signed-in member: their face, name and tag. The users
 * collection lets a member read only their own row, so this reads one row on the server and
 * hands over only what a colleague may see (never the username, the keys or the account's state),
 * plus the task points for whoever sees the ranking and the sections for the key keeper.
 */
export async function personProfileAction(id: number): Promise<Done<{ person: PersonProfile }>> {
  // outside the try: a signed-out member is sent to the door (a redirect is thrown, not an error)
  const me = await actor()
  try {
    if (!Number.isSafeInteger(id) || id <= 0) return { ok: false, error: 'این همکار پیدا نشد.' }
    const payload = await getPayloadClient()
    const u = await payload
      .findByID({ collection: 'users', id, depth: 0, overrideAccess: true, select: { name: true, title: true, tagInk: true, photo: true, active: true, keys: true, roles: true } })
      .catch(() => null)
    if (!u) return { ok: false, error: 'این همکار پیدا نشد.' }
    const active = u.active !== false
    const isMe = u.id === me.id
    const keeper = holds(me, 'staff')
    const showScore = isMe || (holds(me, 'tasks') && counterModeNow('tasks') !== 'off')
    const [photo, score] = await Promise.all([photosOf(u), showScore ? getStaffTaskScore({ id: u.id }) : null])
    return {
      ok: true,
      person: {
        id: u.id,
        name: u.name,
        title: u.title?.trim() ?? '',
        ink: TAG_FACE[u.tagInk ?? 'sky'] ?? TAG_FACE.sky!,
        photo: photo.face,
        photoLarge: photo.full,
        active,
        isMe,
        score: score && { monthPoints: score.monthPoints, monthCompleted: score.monthCompleted, totalPoints: score.totalPoints },
        rooms:
          keeper && active
            ? roomsOf(u)
                .filter((r) => !r.soon)
                .map((r) => ({ key: r.key, title: r.short }))
            : null,
      },
    }
  } catch (e) {
    return { ok: false, error: say(e, 'پروفایل باز نشد. دوباره امتحان کن.') }
  }
}
