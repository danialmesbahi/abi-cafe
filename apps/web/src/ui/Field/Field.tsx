import { useId, type AllHTMLAttributes, InputHTMLAttributes, ReactNode, Ref, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react'
import { CloseKey } from '@/ui/CloseKey'
import { Icon } from '@/ui/Icon'
import { Checkbox } from './Controls'

/*
 * Every field on the site, for both surfaces (styles in ./field.css). Most fields say it all in
 * props, and Field draws the label, the count, the hint or the error, and wires them to the control:
 *
 *   <Field surface="staff" label="عنوان" count={[title.length, 120]} error={err}>
 *     {(wire) => <Input surface="staff" {...wire} value={title} onChange={…} />}
 *   </Field>
 *
 * A field with something else under its name (chips, a dropdown) builds it from the parts:
 *
 *   <Field surface="staff">
 *     <FieldLabel surface="staff">نوع</FieldLabel>
 *     …
 *   </Field>
 *
 * The frame (Field) and its words (FieldLabel, FieldHint, FieldCount) take the frame's surface; a
 * control (Input, Textarea, Select) says its own, because it may stand alone (a search box).
 */

export type Surface = 'site' | 'staff'

type Box = { className?: string; children?: ReactNode; ref?: Ref<HTMLElement> } & Omit<AllHTMLAttributes<HTMLElement>, 'className' | 'children' | 'as'>

const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ')

type Wire = { id: string; 'aria-invalid'?: true; 'aria-describedby'?: string }

/**
 * One field. With `label` it is whole: the name (with `count` once 70% of the room is used), the
 * control, then the error or the hint. A function child receives the ids and states to spread on
 * its control. Without `label` it is only the frame, for the parts below.
 * `as="label"` makes the whole frame the label (a tap anywhere focuses the control).
 */
export function Field({
  as: Tag = 'div',
  surface = 'site',
  className,
  label,
  hint,
  error,
  count,
  id,
  children,
  ...rest
}: Omit<Box, 'children' | 'label'> & {
  as?: 'div' | 'label' | 'fieldset' | 'span'
  surface?: Surface
  label?: ReactNode
  hint?: ReactNode
  error?: string
  /** [used, room] */
  count?: [number, number]
  id?: string
  children?: ReactNode | ((wire: Wire) => ReactNode)
}) {
  const own = useId()
  const cls = cx(surface === 'staff' ? 'staff-field' : 'field', className)
  if (label === undefined) {
    return (
      <Tag className={cls} {...(rest as object)}>
        {typeof children === 'function' ? children({ id: id ?? own }) : children}
      </Tag>
    )
  }
  const fid = id ?? own
  const note = `${fid}-note`
  const wire: Wire = { id: fid, ...(error ? { 'aria-invalid': true as const } : {}), ...(error || hint ? { 'aria-describedby': note } : {}) }
  const staff = surface === 'staff'
  return (
    <Tag className={cls} data-bad={error ? '' : undefined} {...(rest as object)}>
      <span className="field-head">
        <FieldLabel surface={surface} {...(Tag === 'label' ? {} : { as: 'label' as const, htmlFor: fid })}>
          {label}
        </FieldLabel>
        {count && count[0] > count[1] * 0.7 && (
          <FieldCount surface={surface}>
            {count[0].toLocaleString('fa-IR')} از {count[1].toLocaleString('fa-IR')}
          </FieldCount>
        )}
      </span>
      {typeof children === 'function' ? children(wire) : children}
      {error ? (
        <small id={note} className={staff ? 'staff-error' : 'field-error'} role="alert">
          {error}
        </small>
      ) : (
        hint && (
          <FieldHint surface={surface} id={note}>
            {hint}
          </FieldHint>
        )
      )}
    </Tag>
  )
}

/** The field's name, above its control. */
export function FieldLabel({ as: Tag = 'span', surface = 'site', className, ...rest }: Box & { as?: 'span' | 'label' | 'legend' | 'p' | 'h3'; surface?: Surface }) {
  return <Tag className={cx(surface === 'staff' ? 'staff-label' : 'label', className)} {...(rest as object)} />
}

/** A line under the control that says what to write, or why. */
export function FieldHint({ as: Tag = 'span', surface = 'site', className, ...rest }: Box & { as?: 'span' | 'p'; surface?: Surface }) {
  return <Tag className={cx(surface === 'staff' ? 'staff-hint' : 'field-hint', className)} {...(rest as object)} />
}

/** «۱۲ / ۷۰»: how much of the field's room is used. */
export function FieldCount({ as: Tag = 'span', surface = 'site', className, ...rest }: Box & { as?: 'span' | 'p'; surface?: Surface }) {
  return <Tag className={cx(surface === 'staff' ? 'staff-count' : 'field-count', className)} {...(rest as object)} />
}

/** How a control looks: the site's or the staff's field, or `bare` for one its room draws itself
 * (a line on the signboard, a ledger's cell, a caption under a photo): the same control, no frame. */
type Look = { surface?: Surface; bare?: boolean }
const look = (surface: Surface, bare: boolean | undefined, site: string, staff: string) => (bare ? null : surface === 'staff' ? staff : site)

/** A one-line text field. */
export function Input({ surface = 'site', bare, className, ref, ...rest }: InputHTMLAttributes<HTMLInputElement> & Look & { ref?: Ref<HTMLInputElement> }) {
  return <input ref={ref} className={cx(look(surface, bare, 'input', 'staff-input'), className) || undefined} {...rest} />
}

export function Textarea({ surface = 'site', bare, className, ref, ...rest }: TextareaHTMLAttributes<HTMLTextAreaElement> & Look & { ref?: Ref<HTMLTextAreaElement> }) {
  return <textarea ref={ref} className={cx(look(surface, bare, 'input', 'staff-textarea'), className) || undefined} {...rest} />
}

export function Select({ surface = 'site', bare, className, ref, ...rest }: SelectHTMLAttributes<HTMLSelectElement> & Look & { ref?: Ref<HTMLSelectElement> }) {
  return <select ref={ref} className={cx(look(surface, bare, 'input', 'staff-select'), className) || undefined} {...rest} />
}

/**
 * A search box: the glass, the field itself (borderless, 16px so a phone never zooms) and, at its
 * end, its own clear key while there is something to clear (`onClear`) or else, with `slash`, the
 * «/» that says a keyboard can jump here. The site's is a white pill with its navy rim on a navy
 * base; the staff's is cut into the night panel.
 */
export function SearchField({
  as: Tag = 'div',
  surface = 'site',
  className,
  onClear,
  clearLabel = 'پاک کردن جستجو',
  slash,
  children,
  ...rest
}: Box & { as?: 'div' | 'label'; surface?: Surface; onClear?: () => void; clearLabel?: string; slash?: boolean }) {
  const staff = surface === 'staff'
  return (
    <Tag className={cx(staff ? 'staff-search' : 'searchfield', className)} {...(rest as object)}>
      {children}
      {onClear ? (
        <CloseKey variant="bare" small={!staff} label={clearLabel} className={staff ? 'staff-search-clear' : 'searchfield-clear'} onClick={onClear} />
      ) : (
        slash && (
          <kbd className="search-slash" aria-hidden="true">
            /
          </kbd>
        )
      )}
    </Tag>
  )
}

/** A checkbox with its words beside it, on one tappable line. */
export function Check({
  className,
  children,
  hint,
  surface = 'site',
  ...rest
}: Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & { ref?: Ref<HTMLInputElement>; indeterminate?: boolean; hint?: ReactNode; surface?: 'site' | 'staff'; children: ReactNode }) {
  if (surface === 'staff')
    return (
      // the counter's form row: a box that is ticked and kept with «ذخیره» (what acts at once is a Toggle)
      <label className={cx('check check--staff', className)}>
        <Checkbox {...rest} className="check-input" />
        <span className="check-box" aria-hidden="true">
          <Icon name="check" size={18} stroke={3} />
        </span>
        <span className="check-text">
          {children}
          {hint && <small>{hint}</small>}
        </span>
      </label>
    )
  return (
    <label className={cx('check', className)}>
      <Checkbox {...rest} />
      <span>
        {children}
        {hint && <small className="check-hint">{hint}</small>}
      </span>
    </label>
  )
}
