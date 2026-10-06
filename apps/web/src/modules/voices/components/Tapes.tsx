'use client'

import Link from 'next/link'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { MOOD_TAPE } from '../constants'
import type { PublicVoice } from '../queries'
import { lineUp } from '../tapes'
import { Browse, START, type Finding } from './Browse'
import { seekVoice, setVoiceSteps, toggleVoice, usePlayer } from './player'
import { Stage } from './Stage'
import { PhotoView } from './PhotoView'
import { NowPlaying, Recorder, titleOf, type Shared } from './TapeDeck'
import styles from './listen.module.css'

const HEARD = 'abi.voices.heard'
const playable = (v: PublicVoice) => ({ id: v.id, url: v.url, title: titleOf(v), displayName: v.displayName, tint: MOOD_TAPE[v.mood] })

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    // fall through to the old way
  }
  try {
    const t = document.createElement('textarea')
    t.value = text
    t.setAttribute('readonly', '')
    t.style.cssText = 'position:fixed;inset-block-start:-100px;opacity:0'
    document.body.append(t)
    t.select()
    const ok = document.execCommand('copy')
    t.remove()
    return ok
  } catch {
    return false
  }
}

function readHeard(): Set<string> {
  try {
    return new Set(JSON.parse(localStorage.getItem(HEARD) ?? '[]') as string[])
  } catch {
    return new Set()
  }
}

/**
 * «کاست‌های آبی»: the voices page, three things and nothing else:
 *   • listen (like Reels): the recorder plays tapes one after another, the ones this device has
 *     not heard first; the keys (or a swipe across the recorder) skip; when one ends the next goes in.
 *   • find (like Explore): search, pick a theme (or the café's choices), order by new or most
 *     heard, press a tape in the list: it plays at once and the recorder carries on down that list.
 *   • record your own tape (/voices/record).
 * On a phone the recorder comes first and, scrolled away, the site's corner key (the mini player)
 * keeps what is playing at hand; on a wide screen the recorder stays beside the list. A tape's link (/voices#v-12) puts
 * it in the recorder, waiting for a press.
 */
export function Tapes({ voices }: { voices: PublicVoice[] }) {
  const p = usePlayer()
  const [heard, setHeard] = useState<ReadonlySet<string>>(() => new Set())
  const [list, setList] = useState<string[]>(() => voices.map((v) => v.id))
  const [at, setAt] = useState(0)
  const [finding, setFinding] = useState<Finding>(START)
  const [shared, setShared] = useState<Shared>(null)
  const [photo, setPhoto] = useState<PublicVoice | null>(null)
  const [bumped, setBumped] = useState<Record<string, number>>({})
  const ended = useRef<string | null>(null)

  const byId = useMemo(() => new Map(voices.map((v) => [v.id, v])), [voices])

  // the recorder's first order is made on the guest's own device: what it has not heard first
  // (what it has heard stays on the device; there are no accounts)
  useEffect(() => {
    const h = readHeard()
    setHeard(h)
    const order = lineUp(voices, h)
    const m = /^#v-(\d+)$/.exec(location.hash)
    const ids = order.map((v) => v.id)
    setList(ids)
    setAt(m && ids.includes(m[1]!) ? ids.indexOf(m[1]!) : 0)
  }, [voices])

  const current = byId.get(list[at] ?? '') ?? null
  const active = Boolean(current && p.kind === 'voice' && p.id === current.id)

  const remember = (id: string) => {
    try {
      const h = readHeard()
      h.add(id)
      localStorage.setItem(HEARD, JSON.stringify([...h].slice(-500)))
      setHeard(h)
    } catch {
      // a private window: nothing is remembered, nothing breaks
    }
  }
  const play = useCallback((v: PublicVoice) => {
    ended.current = null
    toggleVoice(playable(v))
    remember(v.id)
    setBumped((b) => ({ ...b, [v.id]: (b[v.id] ?? 0) + 1 }))
    history.replaceState(null, '', `#v-${v.id}`)
    setShared(null)
  }, [])

  const step = (dir: 1 | -1) => {
    if (!list.length) return
    const next = (at + dir + list.length) % list.length
    setAt(next)
    const v = byId.get(list[next]!)
    if (v) play(v)
  }
  const toggle = () => {
    if (!current) return
    if (active) toggleVoice(playable(current))
    else play(current)
  }
  // a tape pressed in the list plays where it is, and the recorder carries on down that list;
  // the tape already on pauses (or goes on)
  const fromList = (v: PublicVoice, from: PublicVoice[]) => {
    const ids = from.map((x) => x.id)
    setList(ids.includes(v.id) ? ids : [v.id, ...ids])
    setAt(ids.includes(v.id) ? ids.indexOf(v.id) : 0)
    if (p.kind === 'voice' && p.id === v.id) toggleVoice(playable(v))
    else play(v)
  }
  // send a tape: the phone's share sheet where there is one; else copy its link; and where the
  // page may not touch the clipboard either (an http address), show the link to copy by hand
  const share = async () => {
    if (!current) return
    const url = `${location.origin}/voices#v-${current.id}`
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({ title: titleOf(current), text: 'یک نوار از صداهای کافه آبی', url })
        return
      } catch (e) {
        if ((e as DOMException).name === 'AbortError') return // the guest closed the sheet
      }
    }
    setShared((await copyText(url)) ? 'copied' : 'manual')
  }
  useEffect(() => {
    if (shared !== 'copied') return
    const t = setTimeout(() => setShared(null), 4000)
    return () => clearTimeout(t)
  }, [shared])
  // while this page is open, the corner key (and the lock screen) can go along this line of tapes
  const stepRef = useRef(step)
  stepRef.current = step
  useEffect(() => {
    setVoiceSteps((dir) => stepRef.current(dir))
    return () => setVoiceSteps(null)
  }, [])

  // one tape ends: the next one goes in and plays
  useEffect(() => {
    if (!current || p.kind !== 'voice' || p.id !== current.id || p.playing || p.progress < 1) return
    if (ended.current === current.id) return
    ended.current = current.id
    if (list.length > 1) step(1)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [p.kind, p.id, p.playing, p.progress])

  return (
    <div className={styles.page}>
      <header className={styles.top}>
        <div className={styles.topWords}>
          <h1 className={styles.h1}>صداهای آبی</h1>
          <p className={styles.lede}>صدای مهمان‌های آبی: خاطره، نامه، قصه، یک حس.</p>
        </div>
        <Link href="/voices/record" className={`btn btn--clay ${styles.recKey}`}>
          <span className={styles.recDot} aria-hidden="true" />
          نوار خودت را پر کن
        </Link>
      </header>

      <div className={styles.layout}>
        <section className={styles.player} id="tapes-player" aria-label="ضبط صوت" style={current ? ({ '--mood': MOOD_TAPE[current.mood] } as React.CSSProperties) : undefined}>
          <Stage lit={active && p.playing} tint={current ? MOOD_TAPE[current.mood] : undefined}>
            <Recorder voice={current} playing={active && p.playing} progress={active ? p.progress : 0} onStep={step} />
          </Stage>
          {current ? (
            <NowPlaying
              voice={current}
              playing={active && p.playing}
              loading={active && p.loading}
              progress={active ? p.progress : 0}
              error={active ? p.error : null}
              count={list.length}
              shared={shared}
              onToggle={toggle}
              onStep={step}
              onSeek={(f) => current && active && seekVoice(current.id, f)}
              onShare={share}
              onPhoto={() => setPhoto(current)}
              plays={current.plays + (bumped[current.id] ?? 0)}
              onPerson={(name) => {
                setFinding({ q: name, section: 'all', sort: 'new' })
                document.getElementById('shelf')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }}
            />
          ) : (
            <p className={styles.empty}>هنوز نواری در ضبط صوت نیست. شاید اولین نوار مال تو باشد.</p>
          )}
        </section>

        {voices.length > 0 && (
          <Browse
            all={voices}
            heard={heard}
            bumped={bumped}
            onPhoto={setPhoto}
            finding={finding}
            setFinding={setFinding}
            currentId={current?.id ?? null}
            playing={active && p.playing}
            onPlay={fromList}
          />
        )}
      </div>

      {photo && (
        <PhotoView
          voice={photo}
          playing={active && p.playing && current?.id === photo.id}
          onPlay={() => (current?.id === photo.id ? toggle() : fromList(photo, [photo, ...voices.filter((v) => v.id !== photo.id)]))}
          onClose={() => setPhoto(null)}
        />
      )}
    </div>
  )
}
