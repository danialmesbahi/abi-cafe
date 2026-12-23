'use client'

import { useEffect, useId, useState } from 'react'
import { searchKey } from '@/lib/persian'
import { TAGS_MAX, TAG_LEN, TILL_LINE_MAX, cleanTags } from '@/modules/members/crm'
import { Button } from '@/ui/Button'
import { Chip, ChipRow } from '@/ui/Chip'
import { Field, FieldHint, FieldLabel, Input } from '@/ui/Field'
import { Icon } from '@/ui/Icon'
import { saveLineAction, saveTagsAction } from './actions'
import styles from './guests.module.css'

/** «خط صندوق»: written here, read at the till beside the guest's name. */
export function TillLine({ id, line, say, fail, onSaved }: { id: number; line: string; say: (t: string) => void; fail: (t: string) => void; onSaved: () => void }) {
  const [text, setText] = useState(line)
  const [busy, setBusy] = useState(false)
  useEffect(() => setText(line), [line])
  const changed = text.trim() !== line
  async function save(e: React.FormEvent) {
    e.preventDefault()
    if (busy || !changed) return
    setBusy(true)
    const r = await saveLineAction(id, text)
    setBusy(false)
    if (!r.ok) return fail(r.error)
    setText(r.line)
    say(r.line ? 'خط صندوق ذخیره شد.' : 'خط صندوق پاک شد.')
    onSaved()
  }
  return (
    <form onSubmit={save} noValidate className={styles.editor}>
      <Field surface="staff" label="خط صندوق" hint="صندوق موقع مهر زدن کنار اسمش می‌بیند." count={[text.length, TILL_LINE_MAX]}>
        {(wire) => <Input surface="staff" {...wire} maxLength={TILL_LINE_MAX} value={text} onChange={(e) => setText(e.target.value)} />}
      </Field>
      {changed && (
        <Button surface="staff" tile size="small" type="submit" disabled={busy}>
          ذخیره
        </Button>
      )}
    </form>
  )
}

/** The café's labels for this guest: tap one to take it off, type a new one, or pick one already in use. */
export function TagEditor({ id, tags, known, fail, onSaved }: { id: number; tags: string[]; known: string[]; fail: (t: string) => void; onSaved: () => void }) {
  const [mine, setMine] = useState(tags)
  const [typed, setTyped] = useState('')
  const field = useId()
  useEffect(() => setMine(tags), [tags])
  const has = (t: string) => mine.some((x) => searchKey(x) === searchKey(t))
  const full = mine.length >= TAGS_MAX

  async function keep(next: string[]) {
    const was = mine
    setMine(next)
    const r = await saveTagsAction(id, next)
    if (!r.ok) {
      setMine(was)
      return fail(r.error)
    }
    setMine(r.tags)
    onSaved()
  }
  function add(raw: string) {
    const next = cleanTags([...mine, raw])
    setTyped('')
    if (next.length > mine.length) void keep(next)
  }
  const key = searchKey(typed)
  const offers = known.filter((t) => !has(t) && (!key || searchKey(t).includes(key))).slice(0, 6)

  return (
    <div className={styles.editor} role="group" aria-label="برچسب‌ها">
      <Field surface="staff">
        <FieldLabel as="label" surface="staff" htmlFor={field}>
          برچسب‌ها
        </FieldLabel>
        {mine.length > 0 && (
          <ChipRow wrap label="برچسب‌های این مهمان">
            {mine.map((t) => (
              <Chip key={t} surface="staff" className={styles.tagChip} onClick={() => void keep(mine.filter((x) => x !== t))} aria-label={`برداشتن برچسب ${t}`}>
                {t} <Icon name="close" size={14} />
              </Chip>
            ))}
          </ChipRow>
        )}
        {!full && (
          <form
            className={styles.tagForm}
            onSubmit={(e) => {
              e.preventDefault()
              if (typed.trim()) add(typed)
            }}
          >
            <Input surface="staff" id={field} maxLength={TAG_LEN} placeholder="برچسب تازه" value={typed} onChange={(e) => setTyped(e.target.value)} enterKeyHint="done" />
            {typed.trim() && (
              <Button surface="staff" tile type="submit">
                افزودن
              </Button>
            )}
          </form>
        )}
        {full && <FieldHint surface="staff">بیشتر از این برچسب نمی‌گیرد؛ یکی را بردار.</FieldHint>}
      </Field>
      {!full && offers.length > 0 && (
        <ChipRow wrap label="برچسب‌های دیگر کافه">
          {offers.map((t) => (
            <Chip key={t} surface="staff" className={styles.offer} onClick={() => add(t)} aria-label={`افزودن برچسب ${t}`}>
              <Icon name="plus" size={14} /> {t}
            </Chip>
          ))}
        </ChipRow>
      )}
    </div>
  )
}
