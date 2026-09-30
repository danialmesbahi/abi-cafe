import { toFaDigits } from '@/lib/persian'
import { INGREDIENTS, type Ingredient } from '../constants'
import styles from './menu.module.css'

const ING = Object.fromEntries(INGREDIENTS.map((i) => [i.value, i])) as Record<Ingredient, (typeof INGREDIENTS)[number]>

/**
 * «در فنجان»: the drink drawn as a glass filling layer by layer, bottom to top, with the
 * share of each part beside it. Pure SVG + CSS (the pour is a staggered transform).
 */
export function CupDiagram({ layers }: { layers: { ingredient: Ingredient; share: number }[] }) {
  if (!layers.length) return null
  const total = layers.reduce((a, l) => a + l.share, 0) || 1
  const TOP = 18
  const BOTTOM = 150
  const fillH = (BOTTOM - TOP) * 0.94
  let y = BOTTOM
  const rects = layers.map((l, i) => {
    const h = (l.share / total) * fillH
    y -= h
    return { ...l, y, h, i }
  })
  // tapered tumbler: 30..90 at the bottom, 20..100 at the rim
  const clip = `M22 ${TOP} L98 ${TOP} L90 ${BOTTOM} Q60 ${BOTTOM + 8} 30 ${BOTTOM} Z`

  return (
    <div className={styles.cup}>
      <svg viewBox="0 0 120 168" className={styles.cupSvg} aria-hidden="true">
        <defs>
          <clipPath id="cup-clip">
            <path d={clip} />
          </clipPath>
          <pattern id="ice" width="22" height="22" patternUnits="userSpaceOnUse">
            <rect width="22" height="22" fill="#e4f2fb" />
            <rect x="3" y="3" width="11" height="11" rx="2.5" fill="#fff" stroke="#9fc4e3" strokeWidth="1.2" transform="rotate(12 8 8)" />
          </pattern>
        </defs>
        <g clipPath="url(#cup-clip)">
          {rects.map((r) => (
            <rect
              key={`${r.ingredient}-${r.i}`}
              className={styles.pour}
              style={{ '--d': `${r.i * 260}ms` } as React.CSSProperties}
              x="0"
              y={r.y}
              width="120"
              height={r.h + 0.6}
              fill={r.ingredient === 'ice' ? 'url(#ice)' : ING[r.ingredient]?.color ?? '#ccc'}
            />
          ))}
        </g>
        <path d={clip} fill="none" stroke="#1b2563" strokeWidth="3" strokeLinejoin="round" />
        <path d={`M28 ${TOP + 10} L32 ${BOTTOM - 14}`} stroke="#fff" strokeOpacity=".6" strokeWidth="4" strokeLinecap="round" />
      </svg>
      <ol className={styles.cupLegend}>
        {[...rects].reverse().map((r) => (
          <li key={`${r.ingredient}-${r.i}`}>
            <span className={styles.swatchDot} style={{ background: ING[r.ingredient]?.color }} aria-hidden="true" />
            <span>{ING[r.ingredient]?.label ?? r.ingredient}</span>
            <span className={`num ${styles.share}`}>{toFaDigits(Math.round((r.share / total) * 100))}٪</span>
          </li>
        ))}
      </ol>
    </div>
  )
}

const Bean = ({ on }: { on: boolean }) => (
  <svg viewBox="0 0 16 20" width="14" height="18" aria-hidden="true" className={on ? styles.on : styles.off}>
    <ellipse cx="8" cy="10" rx="6.5" ry="8.5" fill="currentColor" />
    <path d="M8 2.5c-3 3-3 12 0 15" stroke="var(--paper)" strokeWidth="1.4" fill="none" />
  </svg>
)
const Cube = ({ on }: { on: boolean }) => (
  <svg viewBox="0 0 18 18" width="15" height="15" aria-hidden="true" className={on ? styles.on : styles.off}>
    <rect x="2" y="2" width="14" height="14" rx="3" fill="currentColor" />
  </svg>
)

/** Strength as coffee beans, sweetness as sugar cubes (0–10 → 0–5 icons). */
export function TasteMeter({ strength, sweetness }: { strength: number | null; sweetness: number | null }) {
  if (strength === null && sweetness === null) return null
  const beans = Math.round((strength ?? 0) / 2)
  const cubes = Math.round((sweetness ?? 0) / 2)
  return (
    <dl className={styles.taste}>
      {strength !== null && (
        <div aria-label={`قدرت: ${toFaDigits(beans)} از ${toFaDigits(5)}`}>
          <dt>قدرت</dt>
          <dd className={styles.beans}>
            {Array.from({ length: 5 }, (_, i) => (
              <Bean key={i} on={i < beans} />
            ))}
          </dd>
        </div>
      )}
      {sweetness !== null && (
        <div aria-label={`شیرینی: ${toFaDigits(cubes)} از ${toFaDigits(5)}`}>
          <dt>شیرینی</dt>
          <dd className={styles.cubes}>
            {Array.from({ length: 5 }, (_, i) => (
              <Cube key={i} on={i < cubes} />
            ))}
          </dd>
        </div>
      )}
    </dl>
  )
}

/** Three wisps of steam over a hot drink. */
export function Steam() {
  return (
    <svg className={styles.steam} viewBox="0 0 80 60" aria-hidden="true">
      {[18, 40, 62].map((x, i) => (
        <path key={x} d={`M${x} 58 C ${x - 10} 44, ${x + 10} 34, ${x} 20 S ${x - 6} 6, ${x} 0`} style={{ '--i': i } as React.CSSProperties} />
      ))}
    </svg>
  )
}
