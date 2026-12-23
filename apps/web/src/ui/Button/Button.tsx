import Link from 'next/link'
import type { AllHTMLAttributes, ComponentProps, CSSProperties, ReactNode, Ref } from 'react'

/** the site's keys */
export type SiteVariant = 'navy' | 'blue' | 'clay' | 'cream' | 'ghost' | 'ghostLight' | 'text'
/** the staff space's pills (and, with `tile`, its night tiles: plain, quiet, dashed, danger, red, brass, cream) */
export type StaffVariant = 'navy' | 'cream' | 'ghost' | 'danger' | 'red' | 'brass' | 'quiet' | 'dashed' | 'text' | 'textDanger'

type Look =
  | { surface?: 'site'; variant?: SiteVariant; size?: 'small' | 'big'; round?: boolean }
  | { surface: 'staff'; variant?: StaffVariant; tile?: boolean; size?: 'small'; round?: boolean }

type Own = {
  /** a link that looks like a key: a Next link, or a plain <a> when `external` (or http, mailto, tel) */
  href?: string
  external?: boolean
  /** a key face on something that is not a button (a file input's <label>, a decorative face) */
  as?: 'span' | 'label'
  prefetch?: boolean
  scroll?: boolean
  replace?: boolean
  /** a Next link's own hook before it moves (e.g. to keep a sheet's place) */
  onNavigate?: ComponentProps<typeof Link>['onNavigate']
  className?: string
  style?: CSSProperties
  ref?: Ref<HTMLElement>
  children?: ReactNode
}

export type ButtonProps = Look & Own & Omit<AllHTMLAttributes<HTMLElement>, keyof Own | 'size' | 'as'>

const SITE: Record<SiteVariant, string | null> = {
  navy: null,
  blue: 'btn--blue',
  clay: 'btn--clay',
  cream: 'btn--cream',
  ghost: 'btn--ghost',
  ghostLight: 'btn--ghost-light',
  text: 'btn--text',
}

/** The class list of a key, for the rare place that must put it on another element itself. */
export function buttonClass(look: Look, className?: string) {
  const v = look.variant ?? 'navy'
  const tile = look.surface === 'staff' && look.tile
  const parts =
    look.surface === 'staff'
      ? ['pill', tile && 'pill--tile', (!tile || look.variant) && `pill--${v === 'textDanger' ? 'text pill--text-danger' : v}`, tile && look.size && 'pill--tile-small', tile && look.round && 'pill--tile-square']
      : ['btn', SITE[v as SiteVariant], look.size && `btn--${look.size}`, look.round && 'btn--round']
  return [...parts, className].filter(Boolean).join(' ')
}

/**
 * Every key on the site. One component for both surfaces: the site's key (lifts, sinks, leans;
 * styles in ./button.css) and the staff space's flat pill (`surface="staff"`; `tile` for the night
 * wall's 12px tile: plain, or `quiet` (words only), `dashed` (add one more), `danger`, `red`,
 * `brass`, `cream`; `size="small"` and `round` (a square icon tile) on a tile). The site's `text`
 * key and the staff's `text`/`textDanger` pill are a link in words that is still a 44px tap target
 * (on the staff space, in the surface's --pill-ink / --pill-danger). A context only
 * places it or recolours it through its custom properties (--btn-bg, --btn-size...).
 * A key with only an icon is `round` and has an `aria-label`.
 */
export function Button(props: ButtonProps) {
  const { surface, variant, size, round, tile, href, external, as, prefetch, scroll, replace, onNavigate, className, ref, children, ...rest } =
    props as ButtonProps & { surface?: 'site' | 'staff'; size?: 'small' | 'big'; round?: boolean; tile?: boolean }
  const cls = buttonClass({ surface, variant, size, round, tile } as Look, className)
  if (href !== undefined) {
    if (external || /^(https?:|mailto:|tel:|blob:|data:)/.test(href)) {
      return (
        <a href={href} className={cls} ref={ref as Ref<HTMLAnchorElement>} {...rest}>
          {children}
        </a>
      )
    }
    return (
      <Link
        href={href}
        className={cls}
        prefetch={prefetch}
        scroll={scroll}
        replace={replace}
        onNavigate={onNavigate}
        ref={ref as Ref<HTMLAnchorElement>}
        {...(rest as object)}
      >
        {children}
      </Link>
    )
  }
  if (as) {
    const Tag = as
    return (
      <Tag className={cls} ref={ref as Ref<never>} {...rest}>
        {children}
      </Tag>
    )
  }
  return (
    <button
      className={cls}
      ref={ref as Ref<HTMLButtonElement>}
      {...(rest as AllHTMLAttributes<HTMLButtonElement>)}
      type={(rest.type as 'button' | 'submit' | 'reset' | undefined) ?? 'button'}
    >
      {children}
    </button>
  )
}
