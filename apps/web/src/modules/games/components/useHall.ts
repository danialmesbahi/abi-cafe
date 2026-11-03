'use client'

import type { Client, Room } from '@colyseus/sdk'
import { useCallback, useEffect, useRef, useState } from 'react'
import type { GameName, HallGuest } from '@abi/contracts/games'

/**
 * The phone's line to the game server: the hall (who is in the café, invites) and, once both
 * say yes, a table. The ticket comes fresh from the site before every connect; a dropped line
 * (Wi-Fi blip, a locked phone) is picked up again by the SDK, and a lost one is redialled here.
 */

export type Line = 'connecting' | 'online' | 'offline' | 'replaced' | 'expired'
export interface Invite {
  id: string
  from: string
  game: GameName
  ms: number
  at: number
}
export interface Outgoing {
  id: string
  to: string
  game: GameName
  ms: number
  at: number
}
export interface Table {
  game: GameName
  label: string
  room: Room
}
export type Closed = { id: string; reason: 'expired' | 'cancelled' | 'declined' | 'gone' | 'busy'; who: string }

/** The game server: its own address on the real site; next to the page on a local run. */
export function gamesUrl(configured: string | null): string {
  if (configured) return configured
  const secure = location.protocol === 'https:'
  return `${secure ? 'wss' : 'ws'}://${location.hostname}:2567`
}

const toList = (state: { guests?: Record<string, HallGuest> } | undefined) => Object.values(state?.guests ?? {})

export function useHall(url: string, dial: number) {
  const [line, setLine] = useState<Line>('connecting')
  const [guests, setGuests] = useState<HallGuest[]>([])
  const [incoming, setIncoming] = useState<Invite[]>([])
  const [outgoing, setOutgoing] = useState<Outgoing | null>(null)
  const [closed, setClosed] = useState<Closed | null>(null)
  const [table, setTable] = useState<Table | null>(null)
  const hall = useRef<Room | null>(null)
  const client = useRef<Client | null>(null)
  const guestsRef = useRef<HallGuest[]>([])
  guestsRef.current = guests

  useEffect(() => {
    let dead = false
    let timer: ReturnType<typeof setTimeout> | undefined
    let attempt = 0

    const again = () => {
      if (dead) return
      setLine('connecting')
      timer = setTimeout(connect, Math.min(8000, 600 * 2 ** attempt++))
    }

    async function connect() {
      if (dead) return
      try {
        const res = await fetch('/api/public/games/ticket', { cache: 'no-store' })
        if (res.status === 401) return setLine('expired')
        if (!res.ok) throw new Error('ticket')
        const { ticket } = (await res.json()) as { ticket: string }
        const { Client } = await import('@colyseus/sdk')
        client.current ??= new Client(url)
        client.current.auth.token = ticket
        const room = await client.current.joinOrCreate('hall')
        if (dead) return void room.leave()
        attempt = 0
        hall.current = room
        setLine('online')
        room.onStateChange((s) => setGuests(toList((s as { toJSON(): { guests?: Record<string, HallGuest> } }).toJSON())))
        room.onMessage('invite', (m: Omit<Invite, 'at'>) => setIncoming((l) => [...l.filter((x) => x.from !== m.from), { ...m, at: Date.now() }]))
        room.onMessage('invite:sent', (m: Omit<Outgoing, 'at'>) => setOutgoing({ ...m, at: Date.now() }))
        room.onMessage('invite:failed', (m: { to: string; reason: 'busy' }) => setClosed({ id: '', reason: m.reason, who: m.to }))
        room.onMessage('invite:closed', (m: { id: string; reason: Closed['reason'] }) => {
          setIncoming((l) => l.filter((x) => x.id !== m.id))
          setOutgoing((o) => {
            if (o?.id === m.id && m.reason !== 'cancelled') setClosed({ id: m.id, reason: m.reason, who: o.to })
            return o?.id === m.id ? null : o
          })
        })
        room.onMessage('table', async (m: { game: GameName; label: string; seat: Parameters<Client['consumeSeatReservation']>[0] }) => {
          setOutgoing(null)
          setIncoming([])
          try {
            const t = await client.current!.consumeSeatReservation(m.seat)
            if (!dead) setTable({ game: m.game, label: m.label, room: t })
          } catch {
            setClosed({ id: '', reason: 'gone', who: '' })
          }
        })
        room.onDrop(() => setLine('connecting'))
        room.onReconnect(() => setLine('online'))
        room.onLeave((code: number) => {
          if (hall.current === room) hall.current = null
          setGuests([])
          if (dead) return
          if (code === 4001) return setLine('replaced')
          again()
        })
      } catch {
        again()
      }
    }

    void connect()
    return () => {
      dead = true
      clearTimeout(timer)
      void hall.current?.leave()
      hall.current = null
    }
  }, [url, dial])

  // an invite fades when its time is up, even if the server's word is late
  useEffect(() => {
    if (!incoming.length && !outgoing) return
    const t = setInterval(() => {
      const now = Date.now()
      setIncoming((l) => (l.some((x) => now - x.at > x.ms) ? l.filter((x) => now - x.at <= x.ms) : l))
      setOutgoing((o) => (o && now - o.at > o.ms + 2000 ? null : o))
    }, 1000)
    return () => clearInterval(t)
  }, [incoming.length, outgoing])

  const invite = useCallback((to: string, game: GameName) => hall.current?.send('invite', { to, game }), [])
  const cancel = useCallback(() => {
    setOutgoing((o) => {
      if (o) hall.current?.send('invite:cancel', { id: o.id })
      return null
    })
  }, [])
  const answer = useCallback((id: string, accept: boolean) => {
    hall.current?.send('invite:answer', { id, accept })
    setIncoming((l) => l.filter((x) => x.id !== id))
  }, [])
  const leaveTable = useCallback(() => {
    setTable((t) => {
      void t?.room.leave()
      return null
    })
  }, [])

  return { line, guests, incoming, outgoing, closed, clearClosed: () => setClosed(null), table, invite, cancel, answer, leaveTable }
}
