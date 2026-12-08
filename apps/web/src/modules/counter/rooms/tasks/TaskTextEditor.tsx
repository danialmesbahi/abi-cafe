'use client'

import { useId, useState, useTransition, type FormEvent } from 'react'
import { NOTE_DETAIL_MAX, NOTE_TEXT_MAX } from '@/modules/team/limits'
import { Sheet } from '../kit'
import kit from '../rooms.module.css'
import { editNoteTextAction } from './actions'

type Wording = { text: string; detail: string }
type EditorProps = {
  note: Wording & { id: number }
  onClose: () => void
  onSaved: (wording: Wording) => void
}

export function TaskTextEditor({ open, note, onClose, onSaved }: EditorProps & { open: boolean }) {
  if (!open) return null
  return <OpenEditor key={note.id} note={note} onClose={onClose} onSaved={onSaved} />
}

function OpenEditor({ note, onClose, onSaved }: EditorProps) {
  const [text, setText] = useState(note.text)
  const [detail, setDetail] = useState(note.detail)
  const [error, setError] = useState('')
  const [pending, start] = useTransition()
  const formId = useId()
  const canSave = Boolean(text.trim()) && (text !== note.text || detail !== note.detail)

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!canSave || pending) return
    setError('')
    start(async () => {
      try {
        const result = await editNoteTextAction(note.id, { text, detail })
        if (!result.ok) return setError(result.error)
        onSaved({ text: result.text, detail: result.detail })
      } catch {
        setError('ارتباط برقرار نشد. دوباره ذخیره کن.')
      }
    })
  }

  return (
    <Sheet
      open
      title="ویرایش متن"
      tone="night"
      onClose={() => { if (!pending) onClose() }}
      footer={<button className={kit.btnCream} type="submit" form={formId} disabled={!canSave || pending}>
        {pending ? 'در حال ذخیره…' : 'ذخیره متن'}
      </button>}
    >
      <form id={formId} className={`${kit.night} ${kit.field}`} onSubmit={submit} aria-busy={pending}>
        <label className={kit.field}>
          <span className={kit.label}>عنوان</span>
          <input className={kit.input} value={text} onChange={(event) => setText(event.target.value)} maxLength={NOTE_TEXT_MAX} required />
        </label>
        <label className={kit.field}>
          <span className={kit.label}>توضیح</span>
          <textarea className={kit.textarea} value={detail} onChange={(event) => setDetail(event.target.value)} maxLength={NOTE_DETAIL_MAX} />
        </label>
        {error && <p role="alert">{error}</p>}
      </form>
    </Sheet>
  )
}
