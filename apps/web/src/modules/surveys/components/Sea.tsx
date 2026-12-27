'use client'
/* eslint-disable @next/next/no-img-element */
import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { HarborSea, HarborSky, harborView, useDaypart, useHarborDrift } from '@/modules/site/components/HarborView'
import type { Daypart } from '@/modules/site/daypart'
import s from './sea.module.css'

/** The class that sets everything inside it for the water: cream words, glass faces, cream when chosen. */
export const underwater = s.under
/** The sea's blues, for a patch of it outside a scene (the counter's preview). */
export const seaTones = s.tones

/** The drawings in the water (public/brand/dive), each in two widths: [small, large], and the large one's height. */
const ART = {
  whaleshark: [800, 1600, 677],
  ray: [520, 1000, 408],
  school: [700, 1300, 514],
  turtle: [520, 960, 655],
  jelly: [240, 420, 710],
  angelfish: [400, 720, 580],
  kelp: [220, 420, 1034],
  'reef-right': [480, 860, 1152],
  'reef-left': [480, 860, 1211],
  seabed: [1600, 2600, 731],
} as const

/** One of them. `sizes`: how wide it stands on a phone and on a wide screen, in vw. */
function Art({ name, sizes: [phone, wide], className, lazy }: { name: keyof typeof ART; sizes: readonly [number, number]; className?: string; lazy?: boolean }) {
  const [small, large, height] = ART[name]
  const at = (w: number) => `/brand/dive/${name}-${w}.webp`
  return (
    <img
      className={className}
      src={at(small)}
      srcSet={`${at(small)} ${small}w, ${at(large)} ${large}w`}
      sizes={`(min-width: 760px) and (min-aspect-ratio: 1/1) ${wide}vw, ${phone}vw`}
      alt=""
      width={large}
      height={height}
      loading={lazy ? 'lazy' : undefined}
      decoding="async"
    />
  )
}

/** What lives on the way down. `at`: the depth where it is in the middle of the screen (0 the surface, 1 the
 *  bottom); `rate`: how fast it passes as the camera goes (far things slower, near things faster); `swim`:
 *  how far it swims ahead meanwhile, in screens. Their size and place across are in sea.module.css. */
const LIFE = [
  { k: 'shark', name: 'whaleshark', sizes: [104, 56], at: 0.57, rate: 0.5, swim: 0.9 },
  { k: 'ray', name: 'ray', sizes: [58, 24], at: 0.78, rate: 0.7, swim: 1.1 },
  { k: 'school', name: 'school', sizes: [74, 38], at: 0.22, rate: 0.95, swim: 1.6 },
  { k: 'turtle', name: 'turtle', sizes: [46, 19], at: 0.45, rate: 0.9, swim: 0.8 },
  { k: 'jelly', name: 'jelly', sizes: [26, 9], at: 0.68, rate: 0.85, swim: 0.1 },
  { k: 'angels', name: 'angelfish', sizes: [40, 15], at: 0.33, rate: 1, swim: 0.7 },
  { k: 'reefStart', name: 'reef-right', sizes: [56, 23], at: 0.62, rate: 2, swim: 0 },
  { k: 'reefEnd', name: 'reef-left', sizes: [56, 23], at: 0.85, rate: 2, swim: 0 },
] as const

/** Puts the camera at a depth, from wherever the page is (SurveyRunner). */
const Dive = createContext<(depth: number) => void>(() => {})
export function useDive(depth: number) {
  const go = useContext(Dive)
  useEffect(() => go(depth), [go, depth])
  useEffect(() => () => go(0), [go])
}

/**
 * The sea of `/surveys` and every survey on it: one place, held by the section's layout, so going from the
 * list to a survey never draws the harbour again. The camera (`useDive`) goes down from Bushehr's harbour
 * to the sea floor; everything passes it by a transform, nearer things faster.
 */
export function SeaScene({ initialPart, children }: { initialPart: Daypart; children: ReactNode }) {
  const [depth, dive] = useState(0)
  const part = useDaypart(initialPart)
  const ref = useRef<HTMLDivElement>(null)
  useHarborDrift(ref)
  return (
    <Dive value={dive}>
      <div ref={ref} className={`${harborView} ${s.scene}`} data-clear-corner data-daypart={part} data-deep={depth > 0 || undefined} style={{ '--depth': depth } as CSSProperties}>
        <div className={s.world} aria-hidden="true">
          <Water depth={depth} />
          <Sealife depth={depth} />
          <Harbour />
        </div>
        {children}
      </div>
    </Dive>
  )
}

/** The same harbour and the water under it as one still picture with words in it (the home page). */
export function SeaPicture({ initialPart, children }: { initialPart: Daypart; children: ReactNode }) {
  const part = useDaypart(initialPart)
  const ref = useRef<HTMLDivElement>(null)
  useHarborDrift(ref)
  return (
    <div ref={ref} className={`${harborView} ${s.scene} ${s.picture}`} data-clear-corner data-daypart={part} style={{ '--depth': 0 } as CSSProperties}>
      <div className={s.world} aria-hidden="true">
        <Water still />
        <Art name="school" sizes={[58, 26]} className={`${s.life} ${s.pSchool}`} lazy />
        <Art name="turtle" sizes={[28, 14]} className={`${s.life} ${s.pTurtle}`} lazy />
        <Art name="reef-right" sizes={[40, 15]} className={`${s.pReef} ${s.pReefStart}`} lazy />
        <Art name="reef-left" sizes={[40, 15]} className={`${s.pReef} ${s.pReefEnd}`} lazy />
        <Harbour />
      </div>
      {children}
    </div>
  )
}

/**
 * The water alone. `depth` runs from 0 (just under the surface) to 1 (the deep): one tall column slides up
 * behind the page, so only a transform moves. The light that falls through the surface stays near the top
 * of the column and is left behind on the way down; the specks in the water pass at their own pace.
 */
export function Water({ depth = 0, still }: { depth?: number; still?: boolean }) {
  return (
    <div className={s.water} data-still={still || undefined} style={{ '--depth': depth } as CSSProperties} aria-hidden="true">
      <div className={s.column}>
        <i className={s.light} />
        <i className={`${s.light} ${s.light2}`} />
      </div>
      <i className={s.specks} />
    </div>
  )
}

/** Fish, turtle, whale shark, reef and sea floor: fetched once the page is quiet, more than half the way ahead of the
 *  camera, and resting while out of sight. */
function Sealife({ depth }: { depth: number }) {
  const [awake, setAwake] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setAwake(true), 1200)
    return () => clearTimeout(t)
  }, [])
  if (!awake && !depth) return null
  return (
    <div className={s.sealife}>
      {LIFE.filter((l) => l.at < depth + 0.6).map((l) => (
        <span key={l.k} className={`${s.pass} ${s[l.k]}`} data-far={Math.abs(l.at - depth) * l.rate > 0.3 || undefined} style={{ '--at': l.at, '--rate': l.rate, '--swim': l.swim } as CSSProperties}>
          <Art name={l.name} sizes={l.sizes} className={s.life} />
        </span>
      ))}
      <i className={s.veil} />
      {depth > 0.4 && (
        <span className={`${s.pass} ${s.floor}`} style={{ '--at': 1, '--rate': 0.8, '--swim': 0 } as CSSProperties}>
          <Art name="seabed" sizes={[215, 100]} />
          <Art name="kelp" sizes={[24, 11]} className={`${s.kelp} ${s.kelpStart}`} />
          <Art name="kelp" sizes={[22, 8]} className={`${s.kelp} ${s.kelpEnd}`} />
        </span>
      )}
    </div>
  )
}

/** The surface: the hero's own sky and Gulf, and the water's edge in front with the café's lenj riding on it. */
function Harbour() {
  return (
    <div className={s.surface}>
      <div className={s.air}>
        <div className={s.distance}>
          <HarborSky />
          <HarborSea />
        </div>
      </div>
      <div className={s.edge}>
        <Swell className={s.swellFar} />
        <Swell className={s.swellBack} />
        <span className={s.lenj}>
          <img src="/brand/hero/dhow.webp" alt="" width={900} height={700} decoding="async" />
        </span>
        <Swell className={s.swell} />
      </div>
    </div>
  )
}

/** One wave: its water, the ink along its crest and the foam on it, all cut from the same line. */
function Swell({ className }: { className: string }) {
  return (
    <i className={`${s.wave} ${className}`}>
      <b />
      <b />
      <b />
    </i>
  )
}

/** A breath of bubbles: a dozen that rise once (give it a new `key` to breathe again). */
export function Bubbles() {
  return (
    <span className={s.bubbles} aria-hidden="true">
      {Array.from({ length: 12 }, (_, n) => (
        <i key={n} />
      ))}
    </span>
  )
}

/**
 * What stands at the surface: the page's words in the sky, and just under the water whatever the guest starts
 * from. It is part of the picture, so it goes up with the harbour when the guest dives (`away`) and comes
 * back down with it. Long words get more sky: the horizon moves down for them, never through them.
 */
export function Shore({ sky, children, away }: { sky: ReactNode; children: ReactNode; away?: boolean }) {
  const copy = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const el = copy.current
    const scene = el?.closest<HTMLElement>('[data-daypart]')
    if (!el || !scene) return
    const fit = () => scene.style.setProperty('--words', `${el.offsetHeight}px`)
    fit()
    const watch = new ResizeObserver(fit)
    watch.observe(el)
    return () => watch.disconnect()
  }, [])
  return (
    <div className={s.shore} data-away={away || undefined} inert={away}>
      <div className={s.sky}>
        <div ref={copy} className={s.copy}>{sky}</div>
      </div>
      <div className={`${s.below} ${s.under}`}>{children}</div>
    </div>
  )
}
