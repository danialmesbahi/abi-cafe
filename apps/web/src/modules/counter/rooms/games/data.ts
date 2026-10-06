import 'server-only'
import { getPayloadClient } from '@/lib/payload'
import { unsealCode } from '@/modules/games/passes'
import type { Staff } from '../../session'
import { joinBase, joinUrl, qrSvg } from './tickets'

export type TicketState = 'new' | 'active' | 'over' | 'revoked'

export interface Ticket {
  id: number
  batch: string
  seat: number
  state: TicketState
  /** the code and its QR, only while nobody has used the ticket */
  code: string | null
  qr: string | null
  name: string
  avatar: string
  issuedAt: string
  activatedAt: string | null
  expiresAt: string
  by: string
}

type PassDoc = {
  id: number
  batch?: string | null
  seat?: number | null
  status?: string | null
  codeSealed?: string | null
  guestName?: string | null
  avatar?: string | null
  createdAt: string
  activatedAt?: string | null
  expiresAt: string
  issuedBy?: { name?: string | null; username?: string | null } | number | null
}

export async function ticketOf(p: PassDoc, base: string): Promise<Ticket> {
  const expired = new Date(p.expiresAt).getTime() <= Date.now()
  const state: TicketState = p.status === 'revoked' ? 'revoked' : expired ? 'over' : p.status === 'active' ? 'active' : 'new'
  const code = state === 'new' ? unsealCode(p.codeSealed) : null
  const by = p.issuedBy && typeof p.issuedBy === 'object' ? (p.issuedBy.name || p.issuedBy.username || '') : ''
  return {
    id: p.id,
    batch: p.batch ?? String(p.id),
    seat: p.seat ?? 1,
    state,
    code,
    qr: code ? await qrSvg(joinUrl(base, code)) : null,
    name: p.guestName ?? '',
    avatar: p.avatar ?? '',
    issuedAt: p.createdAt,
    activatedAt: p.activatedAt ?? null,
    expiresAt: p.expiresAt,
    by,
  }
}

/** The tickets of the last day (made in it, or still running). Newest table first. */
export async function getTickets(staff: Staff): Promise<Ticket[]> {
  const payload = await getPayloadClient()
  const dayAgo = new Date(Date.now() - 864e5).toISOString()
  const res = await payload.find({
    collection: 'game-passes',
    where: { or: [{ createdAt: { greater_than: dayAgo } }, { expiresAt: { greater_than: new Date().toISOString() } }] },
    sort: '-createdAt',
    limit: 400,
    depth: 1,
    populate: { users: { name: true, username: true } },
    pagination: false,
    user: staff,
    overrideAccess: false,
  })
  const base = await joinBase()
  return Promise.all(res.docs.map((d) => ticketOf(d as unknown as PassDoc, base)))
}
