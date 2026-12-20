'use client'

import { MANUAL_POINTS_MAX, POINTS_NOTE_MAX, parseToman } from '@abi/contracts/members'
import { useEffect, useRef, useState } from 'react'
import { RANKS, memberNoLabel } from '@/modules/members/ranks'
import { faNum, toFaDigits } from '@/lib/persian'
import { Button } from '@/ui/Button'
import { Field, FieldHint, FieldLabel, Input } from '@/ui/Field'
import { Sheet } from '@/ui/Sheet'
import kit from '../rooms.module.css'
import { findManualCardAction, manualPointsAction, undoManualAction, type FoundCard } from './actions'
import type { ManualLine } from './data'
import styles from './points.module.css'

const when = new Intl.DateTimeFormat('fa-IR', { month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone: 'Asia/Tehran' })

type Kind = 'gift' | 'correction'

/**
 * «هدیه و اصلاح دستی»: the manager's own ledger book, beside the till's stamp. A card is found by its
 * code or its membership number (the guest need not be there), then gets a gift (always more) or a
 * correction (more or less) with one line the guest reads in their history. Nothing is erased: a line
 * is taken back by a new line against it, on any day. Only with «تنظیمات کافه».
 */
export function ManualSheet({
  open,
  onClose,
  initial,
  onCard,
  lines,
  onDone,
  say,
  fail,
}: {
  open: boolean
  onClose: () => void
  /** the card already on the desk, if any */
  initial: FoundCard | null
  /** the card as it stands after a line, for the desk behind the sheet */
  onCard: (card: FoundCard) => void
  lines: ManualLine[]
  onDone: () => void
  say: (text: string, undo?: () => void) => void
  fail: (text: string) => void
}) {
  const [query, setQuery] = useState('')
  const [card, setCard] = useState<FoundCard | null>(initial)
  const [kind, setKind] = useState<Kind>('gift')
  const [less, setLess] = useState(false)
  const [amount, setAmount] = useState('')
  const [note, setNote] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [undone, setUndone] = useState<Set<number>>(new Set())
  const findRef = useRef<HTMLInputElement>(null)
  const amountRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!open) return
    setCard(initial)
    setError(null)
  }, [open, initial])

  const n = parseToman(amount) ?? 0
  const signed = kind === 'correction' && less ? -n : n
  const after = card ? card.held + signed : 0
  const tooMuch = n > MANUAL_POINTS_MAX
  const belowZero = card ? after < 0 : false
  const ready = Boolean(card && n > 0 && !tooMuch && !belowZero && note.trim())

  async function find(e: React.FormEvent) {
    e.preventDefault()
    if (busy || !query.trim()) return
    setBusy(true)
    setError(null)
    const r = await findManualCardAction(query)
    setBusy(false)
    if (!r.ok) {
      setError(r.error)
      findRef.current?.focus()
      return
    }
    setCard(r.card)
    setQuery('')
    requestAnimationFrame(() => amountRef.current?.focus())
  }

  async function give(e: React.FormEvent) {
    e.preventDefault()
    if (!card || busy || !ready) return
    setBusy(true)
    setError(null)
    const r = await manualPointsAction(card.grant, kind, signed, note)
    setBusy(false)
    if (!r.ok) return setError(r.error)
    const id = r.id
    const what = kind === 'gift' ? `${faNum(n)} صدف هدیه برای ${card.name}` : `${faNum(n)} صدف ${less ? 'از کارت' : 'برای'} ${card.name} ${less ? 'کم شد' : 'اضافه شد'}`
    say(`${what}${r.tier ? `؛ کارتش شد «${r.tier}»` : ''}`, () => void undo(id))
    setCard(r.card)
    onCard(r.card)
    setAmount('')
    setNote('')
    onDone()
  }

  async function undo(id: number) {
    setUndone((s) => new Set(s).add(id))
    const r = await undoManualAction(id)
    if (!r.ok) {
      setUndone((s) => {
        const next = new Set(s)
        next.delete(id)
        return next
      })
      return fail(r.error)
    }
    say('خط دستی برگشت خورد.')
    onDone()
  }

  return (
    <Sheet open={open} onClose={onClose} title="هدیه و اصلاح دستی" tone="night">
      <div className={`${kit.night} ${styles.rules}`}>
        <FieldHint as="p" surface="staff">هر خط در دفتر صدف می‌ماند و مهمان آن را با نوشته‌اش در تاریخچه کارتش می‌بیند. اشتباه شد؟ «برگردون» یک خط برگشت می‌زند، حتی برای روزهای قبل.</FieldHint>

        {!card ? (
          <form className={styles.manualFind} onSubmit={find} noValidate>
            <Field surface="staff">
              <FieldLabel as="label" surface="staff" htmlFor="manual-find">
                کد کارت یا شماره عضویت
              </FieldLabel>
              <Input surface="staff"
                id="manual-find"
                ref={findRef}
                
                inputMode="numeric"
                autoComplete="off"
                dir="ltr"
                placeholder="۰۰۷"
                value={toFaDigits(query)}
                onChange={(e) => {
                  setQuery(e.target.value)
                  setError(null)
                }}
                aria-describedby="manual-error manual-find-hint"
              />
              <FieldHint surface="staff" id="manual-find-hint">
                مهمان لازم نیست سر صندوق باشد؛ شماره عضویت هم کافی است.
              </FieldHint>
            </Field>
            <Button surface="staff" variant="cream" type="submit" disabled={busy || !query.trim()}>
              {busy ? 'در حال پیدا کردن…' : 'پیدا کن'}
            </Button>
          </form>
        ) : (
          <form className={styles.manualForm} onSubmit={give} noValidate>
            <div className={styles.manualWho}>
              <span className={styles.face}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={card.face} alt={`چهره ${card.name}`} width={56} height={56} />
              </span>
              <div>
                <b>{card.name}</b>
                <span>
                  {RANKS[card.tier]?.name}
                  {card.no != null && <> • عضو {toFaDigits(memberNoLabel(card.no))}</>} • {faNum(card.held)} صدف در بازه
                </span>
              </div>
              <button type="button" className={styles.slipUndo} onClick={() => setCard(null)} disabled={busy}>
                کارت دیگر
              </button>
            </div>

            <div className={kit.chips} role="group" aria-label="نوع خط">
              <button type="button" className={kit.chip} aria-pressed={kind === 'gift'} onClick={() => setKind('gift')}>
                هدیه
              </button>
              <button type="button" className={kit.chip} aria-pressed={kind === 'correction'} onClick={() => setKind('correction')}>
                اصلاح
              </button>
            </div>
            {kind === 'correction' && (
              <div className={kit.chips} role="group" aria-label="جهت اصلاح">
                <button type="button" className={kit.chip} aria-pressed={!less} onClick={() => setLess(false)}>
                  اضافه کن
                </button>
                <button type="button" className={kit.chip} aria-pressed={less} onClick={() => setLess(true)}>
                  کم کن
                </button>
              </div>
            )}

            <Field surface="staff">
              <FieldLabel as="label" surface="staff" htmlFor="manual-points">
                چند صدف
              </FieldLabel>
              <Input surface="staff"
                id="manual-points"
                ref={amountRef}
                className={styles.manualPoints}
                inputMode="numeric"
                autoComplete="off"
                dir="ltr"
                value={toFaDigits(amount)}
                onChange={(e) => {
                  const v = parseToman(e.target.value)
                  setAmount(v === null ? '' : String(v))
                  setError(null)
                }}
                aria-describedby="manual-after"
              />
              <FieldHint surface="staff" id="manual-after" aria-live="polite">
                {tooMuch
                  ? `هر خط دستی حداکثر ${faNum(MANUAL_POINTS_MAX)} صدف است.`
                  : belowZero
                    ? `این کارت در بازه فقط ${faNum(card.held)} صدف دارد.`
                    : n
                      ? `بعد از این: ${faNum(after)} صدف در بازه`
                      : `از ۱ تا ${faNum(MANUAL_POINTS_MAX)}`}
              </FieldHint>
            </Field>

            <Field surface="staff">
              <FieldLabel as="label" surface="staff" htmlFor="manual-note">
                نوشته برای مهمان
              </FieldLabel>
              <Input surface="staff"
                id="manual-note"
                
                maxLength={POINTS_NOTE_MAX}
                placeholder={kind === 'gift' ? 'مثلاً: تولدت مبارک' : 'مثلاً: مهر دیروز جا مانده بود'}
                value={note}
                onChange={(e) => {
                  setNote(e.target.value)
                  setError(null)
                }}
                aria-describedby="manual-note-hint"
              />
              <FieldHint surface="staff" id="manual-note-hint">
                در تاریخچه کارت مهمان دیده می‌شود • {faNum(note.length)} از {faNum(POINTS_NOTE_MAX)}
              </FieldHint>
            </Field>

            <p id="manual-error" className={styles.error} role="alert">
              {error}
            </p>
            <Button surface="staff" variant="cream" type="submit" disabled={busy || !ready}>
              {busy ? 'در حال ثبت…' : kind === 'gift' ? 'هدیه را ثبت کن' : 'اصلاح را ثبت کن'}
            </Button>
          </form>
        )}
        {!card && (
          <p id="manual-error" className={styles.error} role="alert">
            {error}
          </p>
        )}

        <h3 className={styles.rulesHead}>آخرین خط‌های دستی</h3>
        {lines.length ? (
          <ol className={styles.manualBook}>
            {lines.map((l) => {
              const gone = l.undone || undone.has(l.id)
              return (
                <li key={l.id} data-undone={gone || undefined}>
                  <span className={styles.manualText}>
                    <b>
                      {l.name}
                      {l.no != null && <small> • عضو {toFaDigits(memberNoLabel(l.no))}</small>}
                    </b>
                    <span>«{l.note || (l.reason === 'gift' ? 'هدیه' : 'اصلاح')}»</span>
                    <small>
                      {l.reason === 'gift' ? 'هدیه' : 'اصلاح'}
                      {l.by && <> • {l.by}</>} • {when.format(new Date(l.at))}
                    </small>
                  </span>
                  <b className={styles.manualSum} dir="ltr">
                    {gone ? 'برگشت' : `${l.points > 0 ? '+' : '−'}${faNum(Math.abs(l.points))}`}
                  </b>
                  {!gone && (
                    <button type="button" className={styles.slipUndo} onClick={() => void undo(l.id)} aria-label={`برگرداندن خط دستی ${l.name}`}>
                      برگردون
                    </button>
                  )}
                </li>
              )
            })}
          </ol>
        ) : (
          <FieldHint as="p" surface="staff">هنوز هدیه یا اصلاح دستی ثبت نشده.</FieldHint>
        )}
      </div>
    </Sheet>
  )
}
