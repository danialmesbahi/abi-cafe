'use client'

/* eslint-disable @next/next/no-img-element */
import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'
import { faNum } from '@/lib/persian'
import { Sheet } from '@/ui/Sheet'
import { KeyChip } from '../components/KeyArt'
import cs from '../components/counter.module.css'
import { personProfileAction } from './actions'
import { PhotoZoom } from './PhotoZoom'
import type { PersonPeek, PersonProfile } from './profile'
import styles from './people.module.css'

/* One profile sheet for the whole counter, mounted once in the frame: any name or face of a
   colleague (a task card, the ranking, «برای تو», the staff board, a shift report) opens it
   through `openPerson`, so no room keeps its own copy. */
let opener: ((p: PersonPeek) => void) | null = null
export const openPerson = (p: PersonPeek) => opener?.(p)

/**
 * A colleague's name or face that opens their profile. A button, so it is never placed inside
 * another one: where a whole row is a key of its own, the face stands beside it.
 */
export function PersonButton({
  person,
  label,
  className,
  children,
}: {
  person: PersonPeek
  /** for a face alone (no words inside): what a screen reader says */
  label?: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      className={[styles.who, className].filter(Boolean).join(' ')}
      aria-haspopup="dialog"
      aria-label={label}
      title={label ?? `پروفایل ${person.name}`}
      onClick={(e) => {
        e.stopPropagation()
        openPerson(person)
      }}
    >
      {children}
    </button>
  )
}

/** A face: the photo, or the initial on the tag's colour. */
function Face({ name, ink, photo, size }: { name: string; ink?: string; photo?: string | null; size: number }) {
  return photo ? (
    <img className={styles.face} src={photo} alt="" width={size} height={size} style={{ width: size, height: size }} />
  ) : (
    <span className={styles.face} style={{ width: size, height: size, background: ink, fontSize: size * 0.42 }} aria-hidden="true">
      {name.trim().charAt(0)}
    </span>
  )
}

/**
 * The profile: a night sheet (a drawer on a phone, a card on a laptop) with the person's tag at
 * the top: their face large on a ring of their tag's colour, their name and title. Tapping the
 * photo opens it over everything, to look closer (pinch or double tap). Under it, for whoever sees
 * the ranking, their task points; for the key keeper, the sections they open and the way to the
 * staff board. What the page already knew shows at once; the rest waits in the skeleton.
 */
export function PersonHost() {
  const [peek, setPeek] = useState<PersonPeek | null>(null)
  const [person, setPerson] = useState<PersonProfile | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [zoom, setZoom] = useState(false)
  const asked = useRef(0)

  const load = useCallback(async (p: PersonPeek) => {
    const n = ++asked.current
    setError(null)
    const res = await personProfileAction(p.id).catch(() => ({ ok: false as const, error: 'پروفایل باز نشد. دوباره امتحان کن.' }))
    if (n !== asked.current) return
    if (res.ok) setPerson(res.person)
    else setError(res.error)
  }, [])

  useEffect(() => {
    opener = (p) => {
      setPeek(p)
      setPerson(null)
      setZoom(false)
      void load(p)
    }
    return () => {
      opener = null
    }
  }, [load])

  const close = () => {
    asked.current++
    setPeek(null)
    setPerson(null)
    setZoom(false)
  }

  const name = person?.name ?? peek?.name ?? ''
  const title = person ? person.title : (peek?.title ?? '').trim()
  const ink = person?.ink ?? peek?.ink
  const photo = person?.photo ?? peek?.photo ?? null
  const large = person?.photoLarge ?? null
  const canZoom = Boolean(person ? person.photoLarge : peek?.photo)

  return (
    <>
      <Sheet open={Boolean(peek)} onClose={close} title={person?.isMe ? 'پروفایل من' : 'پروفایل همکار'} tone="night" className={styles.sheet}>
        {peek && (
          <div className={styles.profile} aria-busy={!person && !error} data-person-profile="">
            <div className={styles.tag} style={{ '--tag': ink } as React.CSSProperties}>
              {canZoom ? (
                <button type="button" className={styles.bigFace} onClick={() => setZoom(true)} aria-haspopup="dialog" aria-label={`دیدن عکس ${name} در اندازه بزرگ`}>
                  <Face name={name} ink={ink} photo={photo} size={112} />
                  <span className={styles.lens} aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                      <circle cx="10.5" cy="10.5" r="6" />
                      <path d="m15 15 5 5M10.5 8v5M8 10.5h5" />
                    </svg>
                  </span>
                </button>
              ) : (
                <span className={styles.bigFace}>
                  <Face name={name} ink={ink} photo={photo} size={112} />
                </span>
              )}
              <h3 className={styles.name}>
                <bdi>{name}</bdi>
              </h3>
              <p className={styles.title}>{title || 'همکار کافه آبی'}</p>
              {person?.isMe && <span className={styles.badge}>خودت</span>}
              {person && !person.active && <span className={styles.badge} data-tone="away">دیگر در کافه نیست</span>}
            </div>

            {error ? (
              <div className={styles.box}>
                <p className={styles.note} role="alert">
                  {error}
                </p>
                <button type="button" className={cs.cBtn} onClick={() => void load(peek)}>
                  دوباره
                </button>
              </div>
            ) : !person ? (
              <div className={styles.box}>
                <span className="skel-line" style={{ inlineSize: '40%' }} />
                <span className="skel-block" style={{ blockSize: 64 }} />
              </div>
            ) : (
              <>
                {person.score && (
                  <section className={styles.box} aria-labelledby="person-score">
                    <h4 id="person-score" className={styles.group}>
                      کارها
                    </h4>
                    <div className={styles.cells}>
                      <p className={styles.cell}>
                        <b>{faNum(person.score.monthPoints)}</b>
                        <small>امتیاز این ماه</small>
                      </p>
                      <p className={styles.cell}>
                        <b>{faNum(person.score.monthCompleted)}</b>
                        <small>کار این ماه</small>
                      </p>
                      <p className={styles.cell}>
                        <b>{faNum(person.score.totalPoints)}</b>
                        <small>همه امتیازها</small>
                      </p>
                    </div>
                  </section>
                )}

                {person.rooms && (
                  <section className={styles.box} aria-labelledby="person-rooms">
                    <h4 id="person-rooms" className={styles.group}>
                      بخش‌هایی که باز می‌کند
                      <small>{person.rooms.length ? `${faNum(person.rooms.length)} بخش` : 'هیچ بخشی'}</small>
                    </h4>
                    {person.rooms.length > 0 && (
                      <ul className={styles.rooms}>
                        {person.rooms.map((r) => (
                          <li key={r.key}>
                            <KeyChip name={r.key} className={styles.roomMark} />
                            {r.title}
                          </li>
                        ))}
                      </ul>
                    )}
                    <Link href="/counter/keys" className={cs.cBtn} onClick={close}>
                      تغییر دسترسی‌ها در «کارکنان»
                    </Link>
                  </section>
                )}

                {person.isMe && (
                  <Link href="/counter/me" className={cs.cBtn} onClick={close}>
                    رفتن به صفحه «من»
                  </Link>
                )}
              </>
            )}
          </div>
        )}
      </Sheet>
      <PhotoZoom open={zoom} onClose={() => setZoom(false)} src={large ?? photo} placeholder={photo} name={name} />
    </>
  )
}
