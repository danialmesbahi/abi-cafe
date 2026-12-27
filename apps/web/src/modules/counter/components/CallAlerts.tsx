'use client'

import { useEffect, useRef, useState, useTransition } from 'react'
import { toFaDigits } from '@/lib/persian'
import { acceptCallAction } from '@/modules/counter/rooms/tables/actions'
import { CALL_REASON, type StaffCall, type StaffCalls } from '@/modules/tables/limits'
import { Button } from '@/ui/Button'
import styles from './callalerts.module.css'

/** Spoken clips, made ahead of time (scripts/call-voices.mjs). A clip that is missing is simply skipped. */
const CLIPS = '/brand/calls/v1'
/** the quiet between rounds: a normal call waits, a very urgent one barely stops */
const AGAIN_MS = 6000
const URGENT_AGAIN_MS = 150
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))

class Voice {
  ctx: AudioContext | null = null
  cache = new Map<string, Promise<AudioBuffer | null>>()
  live: AudioScheduledSourceNode[] = []

  get ready() {
    return this.ctx?.state === 'running'
  }
  async unlock() {
    const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    this.ctx ??= new Ctx()
    if (this.ctx.state !== 'running') await this.ctx.resume().catch(() => undefined)
    return this.ready
  }
  clip(name: string) {
    let c = this.cache.get(name)
    if (!c) {
      c = fetch(`${CLIPS}/${name}.mp3`)
        .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error('missing'))))
        .then((b) => this.ctx!.decodeAudioData(b))
        .catch(() => null)
      this.cache.set(name, c)
    }
    return c
  }
  /** Two soft notes, drawn by the browser: heard even when no spoken clip could be loaded. */
  private chime(at: number) {
    const ctx = this.ctx!
    ;[784, 1046].forEach((hz, i) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      const start = at + i * 0.17
      osc.frequency.value = hz
      gain.gain.setValueAtTime(0.0001, start)
      gain.gain.exponentialRampToValueAtTime(0.5, start + 0.02)
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.5)
      osc.connect(gain).connect(ctx.destination)
      osc.start(start)
      osc.stop(start + 0.55)
      this.live.push(osc)
    })
    return at + 0.6
  }
  /** The siren of a very urgent call: quick, high, two alternating notes that cannot be mistaken for the chime. */
  private alarm(at: number) {
    const ctx = this.ctx!
    const beep = 0.17
    for (let i = 0; i < 8; i++) {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      const start = at + i * beep
      osc.type = 'square'
      osc.frequency.value = i % 2 ? 740 : 1100
      gain.gain.setValueAtTime(0.0001, start)
      gain.gain.exponentialRampToValueAtTime(0.32, start + 0.012)
      gain.gain.setValueAtTime(0.32, start + beep - 0.03)
      gain.gain.exponentialRampToValueAtTime(0.0001, start + beep - 0.004)
      osc.connect(gain).connect(ctx.destination)
      osc.start(start)
      osc.stop(start + beep)
      this.live.push(osc)
    }
    return at + 8 * beep + 0.08
  }
  stop() {
    for (const n of this.live) {
      try {
        n.stop()
      } catch {
        // already ended
      }
    }
    this.live = []
  }
  /** Say a call; answers with how long it takes (ms). */
  async say(call: StaffCall) {
    if (!this.ready) return 1000
    const ctx = this.ctx!
    const [table, line] = await Promise.all([this.clip(call.no ? `table-${call.no}` : 'table-any'), this.clip(`reason-${call.reason}`)])
    const from = ctx.currentTime
    let at = call.reason === 'urgent' ? this.alarm(from + 0.03) : this.chime(from + 0.03)
    for (const buffer of [table, line]) {
      if (!buffer) continue
      const src = ctx.createBufferSource()
      src.buffer = buffer
      src.connect(ctx.destination)
      src.start(at)
      this.live.push(src)
      at += buffer.duration + 0.05
    }
    return Math.ceil((at - from) * 1000)
  }
}

const ago = (at: number, now: number) => {
  const m = Math.floor((now - at) / 60_000)
  return m < 1 ? 'همین الان' : `${toFaDigits(m)} دقیقه پیش`
}

/**
 * The bell behind the counter, on every page for whoever answers that reason: which table, why,
 * a spoken line that repeats until someone takes it, and «دارم میام» which ends it for everyone.
 */
export function CallAlerts() {
  const [board, setBoard] = useState<StaffCalls | null>(null)
  const [sound, setSound] = useState(false)
  const [now, setNow] = useState(0)
  const [gone, setGone] = useState<Set<number>>(new Set())
  const [note, setNote] = useState('')
  const [, start] = useTransition()
  const voice = useRef<Voice | null>(null)
  const showing = useRef<number[]>([])

  // the long ask: answered the moment a call moves, renewed for as long as this page lives
  useEffect(() => {
    let alive = true
    let v = 0
    let onDuty = false
    let ctrl: AbortController | null = null
    const loop = async () => {
      let pause = 800
      while (alive) {
        ctrl = new AbortController()
        const dog = setTimeout(() => ctrl?.abort(), 30_000)
        try {
          const heard = document.visibilityState === 'visible' ? showing.current.join(',') : ''
          // only someone on duty holds a long ask open; everyone else looks in now and then, in case they are given a reason
          const res = await fetch(`/api/counter/calls?v=${v}&heard=${heard}${onDuty ? '&hold=1' : ''}`, { cache: 'no-store', signal: ctrl.signal })
          if (res.status === 401) return
          if (res.ok) {
            const next = (await res.json()) as StaffCalls
            v = next.v
            pause = 800
            showing.current = next.calls.map((c) => c.id)
            setBoard(next)
            setNow(Date.now())
            onDuty = next.duty.length > 0
            if (!onDuty) await new Promise((r) => setTimeout(r, 20_000))
            continue
          }
        } catch {
          if (!alive) return
        } finally {
          clearTimeout(dog)
        }
        await new Promise((r) => setTimeout(r, (pause = Math.min(pause * 2, 6000))))
      }
    }
    void loop()
    return () => {
      alive = false
      ctrl?.abort()
    }
  }, [])

  const duty = (board?.duty.length ?? 0) > 0
  const calls = (board?.calls ?? []).filter((c) => !gone.has(c.id))

  // browsers let a page make sound only after a touch: the first one anywhere turns the bell on
  // (on the click, not the touch: the notice under the finger must not move away mid-tap)
  useEffect(() => {
    if (!duty || sound) return
    const on = () => {
      voice.current ??= new Voice()
      void voice.current.unlock().then(setSound)
    }
    window.addEventListener('click', on)
    window.addEventListener('keydown', on)
    return () => {
      window.removeEventListener('click', on)
      window.removeEventListener('keydown', on)
    }
  }, [duty, sound])

  // an on-duty screen stays lit
  useEffect(() => {
    if (!duty || !('wakeLock' in navigator)) return
    let lock: WakeLockSentinel | null = null
    const take = () => {
      if (document.visibilityState === 'visible') navigator.wakeLock.request('screen').then((l) => (lock = l), () => undefined)
    }
    take()
    document.addEventListener('visibilitychange', take)
    return () => {
      document.removeEventListener('visibilitychange', take)
      void lock?.release()
    }
  }, [duty])

  // say each call, again and again, until someone takes it
  const key = calls.map((c) => c.id).join(',')
  useEffect(() => {
    const v = voice.current
    if (!sound || !v || !key) return
    let on = true
    void (async () => {
      while (on) {
        setNow(Date.now())
        for (const c of calls) {
          if (!on) return
          await sleep((await v.say(c)) + 300)
        }
        await sleep(calls.some((c) => c.reason === 'urgent') ? URGENT_AGAIN_MS : AGAIN_MS)
      }
    })()
    return () => {
      on = false
      v.stop()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sound, key])

  const accept = (id: number) => {
    setGone((g) => new Set(g).add(id))
    start(async () => {
      const done = await acceptCallAction(id)
      setNote(done.ok ? '' : done.error)
      if (!done.ok)
        setGone((g) => {
          const back = new Set(g)
          back.delete(id)
          return back
        })
    })
  }

  if (!duty) return null
  return (
    <div className={styles.stack}>
      {!sound && (
        <Button
          variant="cream" className={styles.unlock}
          onClick={() => {
            voice.current ??= new Voice()
            void voice.current.unlock().then(setSound)
          }}
        >
          برای روشن شدن زنگ میزها، اینجا را بزن
        </Button>
      )}
      {note && (
        <p className={styles.note} role="status">
          {note}
        </p>
      )}
      <div role="alert" className={styles.calls}>
        {calls.slice(0, 3).map((c) => (
          <div key={c.id} className={styles.call} data-call data-urgent={c.reason === 'urgent' || undefined}>
            <div>
              <b className={styles.table}>{c.table}</b>
              <span>{CALL_REASON[c.reason].line}</span>
              {c.guest && <span className={styles.guest}>{c.guest}</span>}
              <small className="num">{ago(c.at, now || Date.now())}</small>
            </div>
            <Button variant="cream" onClick={() => accept(c.id)}>
              دارم میام
            </Button>
          </div>
        ))}
        {calls.length > 3 && <p className={`num ${styles.note}`}>{toFaDigits(calls.length - 3)} میز دیگر در صف</p>}
      </div>
    </div>
  )
}
