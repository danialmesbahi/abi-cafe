import Link from 'next/link'
import type { AllHTMLAttributes, CSSProperties, ReactNode, Ref } from 'react'

/** the site's keys */
export type SiteVariant = 'navy' | 'blue' | 'clay' | 'cream' | 'ghost' | 'ghostLight'
/** the staff space's pills */
export type StaffVariant = 'navy' | 'cream' | 'ghost' | 'danger'

type Look =
  | { surface?: 'site'; variant?: SiteVariant; size?: 'small' | 'big'; round?: boolean }
  | { surface: 'staff'; variant?: StaffVariant; size?: never; round?: never }

type Own = {
  /** a link that looks like a key: a Next link, or a plain <a> when `external` (or http, mailto, tel) */
  href?: string
  external?: boolean
  /** a key face on something that is not a button (a file input's <label>, a decorative face) */
  as?: 'span' | 'label'
  prefetch?: boolean
  scroll?: boolean
  replace?: boolean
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
}

/** The class list of a key, for the rare place that must put it on another element itself. */
export function buttonClass(look: Look, className?: string) {
  const v = look.variant ?? 'navy'
  const parts =
    look.surface === 'staff'
      ? ['pill', `pill--${v}`]
      : ['btn', SITE[v as SiteVariant], look.size && `btn--${look.size}`, look.round && 'btn--round']
  return [...parts, className].filter(Boolean).join(' ')
}

/**
 * Every key on the site. One component for both surfaces: the site's key (lifts, sinks, leans;
 * styles in ./button.css) and the staff space's flat pill (`surface="staff"`). A context only
 * places it or recolours it through its custom properties (--btn-bg, --btn-size...).
 * A key with only an icon is `round` and has an `aria-label`.
 */
export function Button(props: ButtonProps) {
  const { surface, variant, size, round, href, external, as, prefetch, scroll, replace, className, ref, children, ...rest } =
    props as ButtonProps & { surface?: 'site' | 'staff'; size?: 'small' | 'big'; round?: boolean }
  const cls = buttonClass({ surface, variant, size, round } as Look, className)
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
