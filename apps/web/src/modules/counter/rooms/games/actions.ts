'use server'

import { randomBytes } from 'crypto'
import { revalidatePath } from 'next/cache'
import { PASS_BATCH_MAX } from '@abi/contracts/games'
import { getPayloadClient } from '@/lib/payload'
import { PASS_MS, hashCode, makeCode, sealCode } from '@/modules/games/passes'
import { actor, logRoom, say, type Done } from '../server'
import { ticketOf, type Ticket } from './data'
import { joinBase } from './tickets'

/** Make passes for a table: one per person, each with its own code. */
export async function issuePassesAction(count: number, batch?: string): Promise<Done<{ tickets: Ticket[] }>> {
  try {
    const me = await actor('games')
    const n = Math.round(Number(count))
    if (!Number.isFinite(n) || n < 1 || n > PASS_BATCH_MAX) return { ok: false, error: `بین ۱ تا ${PASS_BATCH_MAX.toLocaleString('fa-IR')} بلیت.` }
    const payload = await getPayloadClient()
    const table = batch && /^[\w-]{4,24}$/.test(batch) ? batch : randomBytes(5).toString('base64url')
    const firstSeat = batch
      ? ((await payload.find({ collection: 'game-passes', where: { batch: { equals: table } }, sort: '-seat', limit: 1, user: me, overrideAccess: false })).docs[0]?.seat ?? 0) + 1
      : 1
    const base = await joinBase()
    const tickets: Ticket[] = []
    for (let i = 0; i < n; i++) {
      // a fresh code; on the rare clash with a live one, draw again
      for (let attempt = 0; ; attempt++) {
        const code = makeCode()
        try {
          const doc = await payload.create({
            collection: 'game-passes',
            data: {
              codeHash: hashCode(code),
              codeSealed: sealCode(code),
              batch: table,
              seat: firstSeat + i,
              issuedBy: me.id,
              status: 'new',
              expiresAt: new Date(Date.now() + PASS_MS).toISOString(),
            },
            user: me,
            overrideAccess: false,
            depth: 1,
            populate: { users: { name: true, username: true } },
          })
          tickets.push(await ticketOf(doc as never, base))
          break
        } catch (e) {
          if (attempt >= 3) throw e
        }
      }
    }
    await logRoom('games', `${n.toLocaleString('fa-IR')} بلیت بازی`, me)
    revalidatePath('/counter/games')
    return { ok: true, tickets }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

/** Take a pass back (a lost phone, a guest who left). `back` undoes it. */
export async function revokePassAction(id: number, back?: 'new' | 'active'): Promise<Done> {
  try {
    const me = await actor('games')
    const payload = await getPayloadClient()
    await payload.update({ collection: 'game-passes', id, data: { status: back ?? 'revoked' }, user: me, overrideAccess: false })
    revalidatePath('/counter/games')
    return { ok: true }
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}

/** A guest changed phones: the old pass is revoked and a new one joins the same table. */
export async function replacePassAction(id: number): Promise<Done<{ tickets: Ticket[] }>> {
  try {
    const me = await actor('games')
    const payload = await getPayloadClient()
    const old = await payload.update({ collection: 'game-passes', id, data: { status: 'revoked', codeSealed: null }, user: me, overrideAccess: false })
    return issuePassesAction(1, old.batch ?? undefined)
  } catch (e) {
    return { ok: false, error: say(e) }
  }
}
