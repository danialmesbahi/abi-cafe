import type { AllHTMLAttributes, ReactNode } from 'react'

/** A short message in a tinted box (styles in ./notice.css); `tone="error"` for what went wrong. */
export function Notice({
  as: Tag = 'p',
  tone,
  className,
  ...rest
}: { as?: 'p' | 'div'; tone?: 'error'; className?: string; children?: ReactNode } & Omit<AllHTMLAttributes<HTMLElement>, 'as' | 'className'>) {
  return <Tag className={['notice', tone === 'error' && 'notice--error', className].filter(Boolean).join(' ')} {...(rest as object)} />
}
