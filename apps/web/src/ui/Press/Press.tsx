import type { ButtonHTMLAttributes, Ref } from 'react'
import s from './press.module.css'

/**
 * The one bare press target: everything you press that is not a key (`Button`) or a choice
 * (`Chip`, `Segmented`, `Swatches`…). A menu card, a row of a list, a record sleeve, a cassette, a
 * day on a calendar, a tool of a toolbar: the object draws itself with its own class, Press gives
 * it the button underneath (a real `<button>`, `type="button"` unless said, keyboard and screen
 * reader for free) and the one reset: no frame, the words' own font and colour, a hand, no grey
 * flash on a phone. In @layer ui, so the object's class always wins.
 */
export function Press({ type = 'button', className, ref, ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & { ref?: Ref<HTMLButtonElement> }) {
  return <button ref={ref} type={type} className={className ? `${s.press} ${className}` : s.press} {...rest} />
}
