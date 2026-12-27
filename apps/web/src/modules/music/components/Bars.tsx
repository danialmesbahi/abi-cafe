/** Three bars that dance while a record plays (still when it is paused). */
export function Bars({ on, className }: { on: boolean; className?: string }) {
  return (
    <span className={className} data-on={on || undefined} aria-hidden="true">
      <i />
      <i />
      <i />
    </span>
  )
}
