'use client'

/* eslint-disable @next/next/no-img-element */
import type { Room } from '@colyseus/sdk'
import { useEffect, useState } from 'react'
import { avatarSrc } from '@abi/contracts/games'
import { MarkO, MarkX } from './glyphs'
import styles from './dooz.module.css'

interface Player {
  id: string
  name: string
  avatar: string
  mark: 'x' | 'o'
  score: number
  here: boolean
  again: boolean
  gone: boolean
}
interface DoozState {
  players: Record<string, Player>
  board: ('x' | 'o' | '')[]
  turn: string
  winner: string
  line: number[]
  round: number
  draws: number
}

/* where the winning stroke runs, in the board's 0–300 space */
const centre = (i: number) => [50 + (i % 3) * 100, 50 + Math.floor(i / 3) * 100] as const

/**
 * A table of دوز: a cream board with the café's painted frame, navy crosses and red rings.
 * Your move lands at once (the server still referees it); the round's winner gets a brush
 * stroke through their three, and «یک دست دیگر» needs both players.
 */
export function DoozTable({ room, me, onLeave }: { room: Room; me: string; onLeave: () => void }) {
  const [s, setS] = useState<DoozState | null>(null)
  const [pending, setPending] = useState<number | null>(null)

  useEffect(() => {
    const changed = (state: unknown) => {
      setS((state as { toJSON(): DoozState }).toJSON())
      setPending(null)
    }
    const left = () => onLeave()
    room.onStateChange(changed)
    room.onLeave(left)
    if (room.state) changed(room.state)
    return () => {
      room.onStateChange.remove(changed)
      room.onLeave.remove(left)
    }
  }, [room, onLeave])

  if (!s || !s.players) return <div className={styles.table} aria-busy="true" />

  const mine = s.players[me]
  const them = Object.values(s.players).find((p) => p.id !== me)
  if (!mine || !them) return null
  const myTurn = !s.winner && s.turn === me
  const board = s.board.map((c, i) => (i === pending && !c ? mine.mark : c))

  const status = s.winner
    ? s.winner === 'draw'
      ? 'مساوی شد'
      : s.winner === me
        ? them.gone
          ? `${them.name} رفت؛ این دست مال تو`
          : 'بردی!'
        : `${them.name} برد`
    : !them.here
      ? `${them.name} قطع شد؛ کمی منتظرش می‌مانیم…`
      : myTurn
        ? 'نوبت تو'
        : `نوبت ${them.name}`

  function play(i: number) {
    if (!myTurn || board[i] || pending !== null) return
    setPending(i)
    room.send('play', { cell: i })
    if (navigator.vibrate) navigator.vibrate(8)
  }

  const [a, b] = s.line.length === 3 ? [centre(s.line[0]!), centre(s.line[2]!)] : [null, null]

  return (
    <div className={styles.table}>
      <header className={styles.players}>
        <Tag p={mine} you active={myTurn} />
        <p className={styles.score} aria-label={`امتیاز: تو ${mine.score}، ${them.name} ${them.score}`}>
          <b>{mine.score.toLocaleString('fa-IR')}</b>
          <span>:</span>
          <b>{them.score.toLocaleString('fa-IR')}</b>
        </p>
        <Tag p={them} active={!s.winner && s.turn === them.id} />
      </header>

      <p className={styles.status} data-tone={s.winner ? (s.winner === me ? 'win' : s.winner === 'draw' ? 'draw' : 'lose') : myTurn ? 'turn' : 'wait'} aria-live="polite">
        {status}
      </p>

      <div className={`signboard ${styles.board}`} data-mine={myTurn || undefined}>
        <div className={styles.grid} role="grid" aria-label="صفحه‌ی دوز">
          {board.map((c, i) => (
            <button
              key={`${s.round}-${i}`}
              type="button"
              role="gridcell"
              className={styles.cell}
              data-win={s.line.includes(i) || undefined}
              onClick={() => play(i)}
              disabled={!myTurn || !!c}
              aria-label={`خانه‌ی ${(i + 1).toLocaleString('fa-IR')}${c ? (c === 'x' ? '، ضربدر' : '، دایره') : ''}`}
            >
              {c && <span className={styles.mark}>{c === 'x' ? <MarkX /> : <MarkO />}</span>}
            </button>
          ))}
        </div>
        {a && b && (
          <svg className={styles.stroke} viewBox="0 0 300 300" aria-hidden="true">
            <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} />
          </svg>
        )}
      </div>

      <footer className={styles.keys}>
        {s.winner && !them.gone && (
          <button type="button" className="btn btn--big" onClick={() => room.send('again')} disabled={mine.again}>
            {mine.again ? `منتظر ${them.name}…` : them.again ? `${them.name} یک دست دیگر می‌خواهد` : 'یک دست دیگر'}
          </button>
        )}
        <button type="button" className="btn btn--ghost" onClick={() => void room.leave()}>
          برگشت به جمع
        </button>
      </footer>
      {s.draws > 0 && <p className={styles.draws}>{s.draws.toLocaleString('fa-IR')} دست مساوی</p>}
    </div>
  )
}

function Tag({ p, you, active }: { p: Player; you?: boolean; active?: boolean }) {
  return (
    <div className={styles.tag} data-active={active || undefined} data-away={!p.here || undefined}>
      <span className={styles.tagFace}>
        <img src={avatarSrc(p.avatar)} alt="" width={60} height={60} />
        <span className={styles.tagMark}>{p.mark === 'x' ? <MarkX /> : <MarkO />}</span>
      </span>
      <span className={styles.tagName}>{you ? 'تو' : p.name}</span>
    </div>
  )
}
