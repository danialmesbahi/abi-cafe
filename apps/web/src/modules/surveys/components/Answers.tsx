'use client'

import type { CSSProperties } from 'react'
import { MOODS, type AnswerValue } from '@abi/contracts/constants'
import { toFaDigits } from '@/lib/persian'
import { VoiceRecorder } from '@/modules/voices/components/VoiceRecorder'
import { MOOD_LABELS } from '@/modules/voices/constants'
import { Chip, ChipRow } from '@/ui/Chip'
import { FieldCount, Slider, Textarea } from '@/ui/Field'
import { Notice } from '@/ui/Notice'
import { OptionRow, OptionRows } from '@/ui/OptionRows'
import { Swatch, Swatches } from '@/ui/Swatches'
import type { PublicQuestion } from '../queries'
import { MoodWave } from './MoodWave'
import { onPaper } from './water'
import s from './answers.module.css'

/**
 * One question's answers, each kind with its own thing to touch: a feeling is a line of sea, a
 * rating is a row of bubbles that grow, a scale is a float you pull along its rope, a choice is a
 * row to press, words go in a field and a voice on the red phone. The survey, the home page's first
 * question and the counter's preview all show this one component, inside `underwater`.
 * `labelledBy` is the question's own heading (`q-<id>` unless said).
 * `onChange(v, true)` says the answer is whole, so the survey may move on by itself.
 */
export function Answers({ q, value, onChange, surveySlug, labelledBy: by = `q-${q.id}` }: { q: PublicQuestion; value: AnswerValue | undefined; onChange: (v: AnswerValue, whole?: boolean) => void; surveySlug: string; labelledBy?: string }) {
  switch (q.type) {
    case 'mood': {
      const options = q.options.length ? q.options : MOODS.map((m) => ({ value: m, label: MOOD_LABELS[m] }))
      return (
        <ChipRow grid radio moves aria-labelledby={by} className={`${onPaper} ${s.moods}`}>
          {options.map((o) => (
            <Chip key={o.value} kind="radio" on={value === o.value} onClick={() => onChange(o.value, true)}>
              <MoodWave mood={o.value} />
              <span>{o.label}</span>
            </Chip>
          ))}
        </ChipRow>
      )
    }
    case 'single':
      return (
        <OptionRows moves aria-labelledby={by} className={`${onPaper} ${s.rows}`} data-many={q.options.length > 6 || undefined}>
          {q.options.map((o) => (
            <OptionRow key={o.value} on={value === o.value} name={o.label} onChoose={() => onChange(o.value, true)} />
          ))}
        </OptionRows>
      )
    case 'multiple': {
      const picked = Array.isArray(value) ? value : []
      return (
        <OptionRows several aria-labelledby={by} className={`${onPaper} ${s.rows}`} data-many={q.options.length > 6 || undefined}>
          {q.options.map((o) => {
            const on = picked.includes(o.value)
            return <OptionRow key={o.value} box on={on} name={o.label} onChoose={() => onChange(on ? picked.filter((x) => x !== o.value) : [...picked, o.value])} />
          })}
        </OptionRows>
      )
    }
    case 'rating':
      return <Bubbles max={q.max ?? 5} by={by} value={typeof value === 'number' ? value : null} onChange={(n) => onChange(n, true)} />
    case 'scale':
      return <Rope q={q} by={by} value={typeof value === 'number' ? value : null} onChange={(n) => onChange(n)} />
    case 'text': {
      const words = typeof value === 'string' ? value : ''
      const room = q.maxLength ?? 600
      return (
        <div className={s.text}>
          <Textarea aria-labelledby={by} className={`${onPaper} ${s.textarea}`} maxLength={room} rows={5} value={words} placeholder={q.placeholder} onChange={(e) => onChange(e.target.value)} />
          <FieldCount className={s.counter}>
            {toFaDigits(words.length)} از {toFaDigits(room)}
          </FieldCount>
        </div>
      )
    }
    case 'voice':
      return typeof value === 'string' && value ? (
        <Notice>صدایت ثبت شد و کنار پاسخ‌ها می‌رود.</Notice>
      ) : (
        <VoiceRecorder embedded surveySlug={surveySlug} onSubmitted={(id) => onChange(id)} />
      )
    default:
      return null
  }
}

/** A rating: bubbles from small to large; the ones up to the guest's own fill with light. */
function Bubbles({ max, by, value, onChange }: { max: number; by: string; value: number | null; onChange: (n: number) => void }) {
  const cols = max <= 5 ? max : Math.ceil(max / 2)
  return (
    <div className={s.rating}>
      <Swatches moves labelledBy={by} className={s.bubbles} style={{ '--cols': cols } as CSSProperties}>
        {Array.from({ length: max }, (_, k) => k + 1).map((n) => (
          <Swatch key={n} bare on={value === n} label={`${toFaDigits(n)} از ${toFaDigits(max)}`} className={s.bubble} data-lit={(value !== null && n <= value) || undefined} style={{ '--grow': ((n - 1) / (max - 1)) * (max > 5 ? 0.5 : 1) } as CSSProperties} onClick={() => onChange(n)}>
            <i>{toFaDigits(n)}</i>
          </Swatch>
        ))}
      </Swatches>
      <p className={s.ends} aria-hidden="true">
        <span>خوب نبود</span>
        <span>عالی بود</span>
      </p>
    </div>
  )
}

/** A scale: a rope with its marks and a float to pull along it; the number shows large above. */
function Rope({ q, by, value, onChange }: { q: PublicQuestion; by: string; value: number | null; onChange: (n: number) => void }) {
  const min = q.min ?? 0
  const max = q.max ?? 10
  const rest = Math.round((min + max) / 2)
  const at = value ?? rest
  const ends = [q.minLabel, q.maxLabel].some(Boolean)
  return (
    <div className={s.scale} data-set={value !== null || undefined} style={{ '--at': (at - min) / (max - min) } as CSSProperties}>
      <output className={`display ${s.number}`} aria-hidden="true">
        {value === null ? <small>روی خط بکش یا بزن</small> : <b key={value}>{toFaDigits(value)}</b>}
      </output>
      <div className={s.rope}>
        <span className={s.marks} aria-hidden="true">
          {Array.from({ length: max - min + 1 }, (_, k) => (
            <i key={k} data-lit={(value !== null && min + k <= value) || undefined} />
          ))}
        </span>
        <Slider
          className={s.float}
          min={min}
          max={max}
          step={1}
          value={at}
          aria-labelledby={by}
          aria-valuetext={value === null ? 'هنوز انتخاب نشده' : `${toFaDigits(value)} از ${toFaDigits(max)}`}
          onChange={(e) => onChange(Number(e.target.value))}
          // the float rests in the middle: a tap or Enter right there is an answer too
          onPointerUp={(e) => onChange(Number(e.currentTarget.value))}
          onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), onChange(at))}
        />
      </div>
      <p className={s.ends}>
        <span>{ends ? q.minLabel : toFaDigits(min)}</span>
        <span>{ends ? q.maxLabel : toFaDigits(max)}</span>
      </p>
    </div>
  )
}
