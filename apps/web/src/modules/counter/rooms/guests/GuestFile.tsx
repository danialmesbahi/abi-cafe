'use client'

import { useRouter } from 'next/navigation'
import { useEffect, useState, useTransition } from 'react'
import { JALALI_MONTHS, toJalali } from '@/lib/jalali'
import { faMoney, faNum, formatWeekday, toFaDigits, tomanSum } from '@/lib/persian'
import type { EventKind, GuestEvent, GuestFile as File } from '@/modules/members/book'
import { CardFront } from '@/modules/members/components/CardFront'
import { onDay, relDay } from '@/modules/members/components/memberDates'
import { NOTE_MAX } from '@/modules/members/crm'
import { RANKS, memberNoLabel } from '@/modules/members/ranks'
import { Button } from '@/ui/Button'
import { Card, cardClass } from '@/ui/Card'
import { CloseKey } from '@/ui/CloseKey'
import { Empty } from '@/ui/Empty'
import { Field, Textarea } from '@/ui/Field'
import { Icon, type IconName } from '@/ui/Icon'
import { Kpi } from '@/ui/Kpi'
import { Rhythm } from '@/ui/Rhythm'
import { Segment, Segmented } from '@/ui/Segmented'
import { Sheet, SheetActions } from '@/ui/Sheet'
import { DeskSide, SideDesk } from '@/ui/SideDesk'
import { useToast } from '@/ui/Toast'
import kit from '../rooms.module.css'
import { addNoteAction, blockGuestAction, dropPhotoAction, removeNoteAction } from './actions'
import { StateMark } from './marks'
import { TagEditor, TillLine } from './SideEditors'
import styles from './guests.module.css'

const WEEKDAYS = ['شنبه‌ها', 'یکشنبه‌ها', 'دوشنبه‌ها', 'سه‌شنبه‌ها', 'چهارشنبه‌ها', 'پنجشنبه‌ها', 'جمعه‌ها']
const clock = new Intl.DateTimeFormat('fa-IR', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone: 'Asia/Tehran' })
const ICON: Record<EventKind, IconName> = { bill: 'stamp', gift: 'star', fix: 'pen', voice: 'mic', game: 'gamepad', survey: 'chat', call: 'hand', rank: 'trophy', note: 'note', handed: 'check', joined: 'card' }
const VIEWS = [
  { key: 'all', label: 'همه', kinds: null },
  { key: 'bills', label: 'خریدها', kinds: ['bill', 'gift', 'fix'] },
  { key: 'site', label: 'سایت', kinds: ['voice', 'game', 'survey', 'call', 'rank', 'handed', 'joined'] },
  { key: 'notes', label: 'یادداشت‌ها', kinds: ['note'] },
] as const satisfies readonly { key: string; label: string; kinds: readonly EventKind[] | null }[]
type View = (typeof VIEWS)[number]['key']
const STEP = 40

type Asking = { kind: 'block' | 'photo' } | { kind: 'note'; id: number }

/**
 * One guest's file: on the side who they are (their card, the till's line, the labels) and what
 * can be done; beside it how they come and buy, where their league stands, and everything that
 * happened, newest first, with the café's own notes among it.
 */
export function GuestFile({ file, tags, canStamp }: { file: File; tags: string[]; canStamp: boolean }) {
  const router = useRouter()
  const toast = useToast()
  const [, start] = useTransition()
  const [busy, setBusy] = useState(false)
  const [view, setView] = useState<View>('all')
  const [shown, setShown] = useState(STEP)
  const [note, setNote] = useState('')
  const [noteError, setNoteError] = useState<string>()
  const [asking, setAsking] = useState<Asking | null>(null)
  const [blocked, setBlocked] = useState(file.blocked)
  useEffect(() => setBlocked(file.blocked), [file.blocked])
  const refresh = () => start(() => router.refresh())

  async function keepNote(e: React.FormEvent) {
    e.preventDefault()
    if (busy) return
    setBusy(true)
    const r = await addNoteAction(file.id, note)
    setBusy(false)
    if (!r.ok) return setNoteError(r.error)
    setNote('')
    setNoteError(undefined)
    toast.say('یادداشت نوشته شد.')
    refresh()
  }

  async function setBlock(next: boolean) {
    setBlocked(next)
    const r = await blockGuestAction(file.id, next)
    if (!r.ok) {
      setBlocked(!next)
      return toast.fail(r.error)
    }
    toast.say(next ? `کارت ${file.name} بسته شد.` : `کارت ${file.name} دوباره باز است.`, next ? () => void setBlock(false) : undefined)
    refresh()
  }

  async function yes() {
    if (!asking || busy) return
    setBusy(true)
    if (asking.kind === 'block') await setBlock(true)
    else {
      const r = asking.kind === 'note' ? await removeNoteAction(asking.id) : await dropPhotoAction(file.id)
      if (r.ok) toast.say(asking.kind === 'photo' ? 'عکس برداشته شد.' : 'یادداشت پاک شد.')
      else toast.fail(r.error)
      refresh()
    }
    setBusy(false)
    setAsking(null)
  }

  const kinds = VIEWS.find((v) => v.key === view)!.kinds as readonly EventKind[] | null
  const events = kinds ? file.events.filter((e) => kinds.includes(e.kind)) : file.events
  const months = byMonth(events.slice(0, shown))

  return (
    <SideDesk className={styles.file}>
      <DeskSide as="aside" className={styles.side} aria-label="کارت و مشخصات مهمان">
        <div className={styles.cardHold} data-blocked={blocked || undefined}>
          <CardFront
            tier={file.tier}
            name={file.name}
            no={file.no}
            seat={file.seat}
            seats={file.seats}
            sizes="(max-width: 1023px) 92vw, 340px"
            face={
              // eslint-disable-next-line @next/next/no-img-element
              <img src={file.face} alt="" width={96} height={96} />
            }
          />
          {blocked && <span className={styles.shutStamp}>بسته شده</span>}
        </div>
        {canStamp && !blocked && (
          <Button surface="staff" tile variant="cream" className={styles.stampKey} href={`/counter/points?guest=${file.id}`}>
            <Icon name="stamp" size={20} /> مهر فاکتور این مهمان
          </Button>
        )}
        <Card as="section" className={`${kit.night} ${styles.box}`} aria-label="برای کافه">
          <TillLine id={file.id} line={file.line} say={toast.say} fail={toast.fail} onSaved={refresh} />
          <TagEditor id={file.id} tags={file.tags} known={tags} fail={toast.fail} onSaved={refresh} />
        </Card>
        <Card as="section" className={`${styles.box} ${styles.about}`} aria-label="مشخصات">
          <dl className={styles.facts}>
            <div>
              <dt>موبایل</dt>
              <dd dir="ltr">{toFaDigits(file.phone)}</dd>
            </div>
            <div>
              <dt>کارت از</dt>
              <dd>{relDay(file.joined, file.today)}</dd>
            </div>
            <div>
              <dt>آخرین سر زدن به سایت</dt>
              <dd>{file.seen ? relDay(file.seen, file.today) : '—'}</dd>
            </div>
            <div>
              <dt>پیامک خبری</dt>
              <dd>{file.optIn ? 'می‌خواهد' : 'نمی‌خواهد'}</dd>
            </div>
          </dl>
          <div className={styles.quiet}>
            {file.hasPhoto && (
              <Button surface="staff" variant="text" onClick={() => setAsking({ kind: 'photo' })}>
                برداشتن عکس
              </Button>
            )}
            {blocked ? (
              <Button surface="staff" variant="text" onClick={() => void setBlock(false)}>
                باز کردن کارت
              </Button>
            ) : (
              <Button surface="staff" variant="textDanger" onClick={() => setAsking({ kind: 'block' })}>
                بستن کارت
              </Button>
            )}
          </div>
        </Card>
      </DeskSide>

      <div className={styles.main}>
        <div className={styles.kpis}>
          <Kpi label="آخرین بار" value={file.last ? relDay(file.last, file.today) : 'هنوز نه'} hint={file.gap != null ? `معمولا هر ${faNum(file.gap)} روز` : undefined}>
            <StateMark state={blocked ? 'blocked' : file.state} />
          </Kpi>
          <Kpi label="بارها" value={faNum(file.visits)} hint={file.first ? `از ${onDay(file.first)}` : 'هنوز فاکتوری مهر نشده'} />
          <Kpi label="خرید" {...tomanSum(file.spend)} hint={`${faNum(file.bills)} فاکتور`} />
          <Kpi label="میانگین فاکتور" value={file.bills ? faMoney(Math.round(file.spend / file.bills)) : '—'} unit={file.bills ? 'تومان' : undefined} />
        </div>

        <Card as="section" className={styles.beatBox} aria-labelledby="beat-h">
          <header>
            <h2 id="beat-h">ضرب آمدن</h2>
            <p>{habit(file)}</p>
          </header>
          <Rhythm look="wide" weeks={file.weeks.map((w) => w.visits)} />
          <p className={styles.axis} aria-hidden="true">
            <span>{onDay(file.weeks[0]!.start)}</span>
            <span>این هفته</span>
          </p>
        </Card>

        <Card as="section" className={styles.leagueBox} aria-labelledby="league-h">
          <header>
            <h2 id="league-h">لیگ {RANKS[file.tier]!.name}</h2>
            <p>
              {faNum(file.held)} صدف در {faNum(file.windowDays)} روز • {faNum(file.total)} از اول
            </p>
          </header>
          {file.next && (
            <div className={styles.toNext}>
              <span className={styles.rail}>
                <i style={{ inlineSize: `${Math.round(Math.min(1, file.next.fraction) * 100)}%` }} />
              </span>
              <p>{file.next.left > 0 ? `${faNum(file.next.left)} صدف تا ${file.next.rank}` : `صدف ${file.next.rank} رسیده`}</p>
            </div>
          )}
          {file.keep.kind === 'come' && <p className={styles.warn}>اگر تا {onDay(file.keep.by)} نیاید، یک لیگ پایین می‌رود.</p>}
          {file.missing.length > 0 && (
            <p>
              هنوز مانده: {file.missing.join('، ')}
            </p>
          )}
          {file.gifts.map((g) => (
            <p key={g.rank} className={styles.gift}>
              <Icon name="star" size={14} filled /> هدیه {g.rank} را نگرفته: {g.gift}
            </p>
          ))}
        </Card>

        <section className={styles.story} aria-labelledby="story-h">
          <header className={styles.storyHead}>
            <h2 id="story-h">تاریخچه</h2>
            <Segmented label="کدام خط‌ها">
              {VIEWS.map((v) => (
                <Segment key={v.key} on={view === v.key} onClick={() => (setView(v.key), setShown(STEP))}>
                  {v.label}
                </Segment>
              ))}
            </Segmented>
          </header>

          <form className={`${kit.night} ${cardClass('night', styles.noteForm)}`} onSubmit={keepNote} noValidate>
            <Field surface="staff" label="یادداشت تازه" hint="فقط همکارهایی که کلید دفتر مهمان‌ها را دارند می‌بینند." error={noteError} count={[note.length, NOTE_MAX]}>
              {(wire) => <Textarea surface="staff" {...wire} rows={2} maxLength={NOTE_MAX} value={note} onChange={(e) => (setNote(e.target.value), setNoteError(undefined))} />}
            </Field>
            {note.trim() && (
              <Button surface="staff" tile variant="cream" type="submit" disabled={busy}>
                {busy ? 'در حال نوشتن…' : 'نوشتن یادداشت'}
              </Button>
            )}
          </form>

          {months.length ? (
            months.map((m) => (
              <div key={m.label} className={styles.month}>
                <h3>{m.label}</h3>
                <Card as="ol" className={styles.events}>
                  {m.events.map((e) => (
                    <Line key={e.id} e={e} today={file.today} onRemove={(id) => setAsking({ kind: 'note', id })} />
                  ))}
                </Card>
              </div>
            ))
          ) : (
            <Empty surface="staff" line>
              {view === 'notes' ? 'هنوز یادداشتی برای این مهمان نیست.' : 'هنوز چیزی این‌جا نیست.'}
            </Empty>
          )}
          {events.length > shown && (
            <Button surface="staff" tile variant="quiet" onClick={() => setShown((n) => n + STEP)}>
              قدیمی‌ترها
            </Button>
          )}
        </section>
      </div>

      <Sheet open={asking !== null} onClose={() => setAsking(null)} title={asking?.kind === 'block' ? `بستن کارت ${file.name}` : asking?.kind === 'photo' ? 'برداشتن عکس' : 'پاک کردن یادداشت'} tone="night">
        <p className={styles.ask}>
          {asking?.kind === 'block'
            ? 'از همه گوشی‌هایش بیرون می‌رود و تا باز نشود، نه مهر می‌خورد و نه با همین شماره کارت تازه می‌گیرد. صدف‌هایش سر جایش می‌ماند.'
            : asking?.kind === 'photo'
              ? 'عکس برای همیشه پاک می‌شود و مهمان به شخصیت کارتش برمی‌گردد. خودش می‌تواند عکس تازه بگذارد.'
              : 'این یادداشت برای همیشه پاک می‌شود.'}
        </p>
        <SheetActions>
          <Button surface="staff" tile variant="danger" disabled={busy} onClick={() => void yes()}>
            {asking?.kind === 'block' ? 'بستن کارت' : asking?.kind === 'photo' ? 'برداشتن عکس' : 'پاک کردن'}
          </Button>
          <Button surface="staff" tile variant="quiet" onClick={() => setAsking(null)}>
            نه
          </Button>
        </SheetActions>
      </Sheet>
      {toast.view}
    </SideDesk>
  )
}

/** What the beat says, in a sentence, when there is enough of it to say something. */
function habit(f: File): string {
  if (!f.visits) return 'هنوز فاکتوری روی این کارت مهر نشده.'
  const when = [f.weekday !== null && `بیشتر ${WEEKDAYS[f.weekday]}`, f.hour !== null && `حدود ساعت ${toFaDigits(f.hour)} تا ${toFaDigits((f.hour + 2) % 24)}`].filter(Boolean).join('، ')
  if (f.state === 'fading' && f.gap !== null && f.since !== null) return `معمولا هر ${faNum(f.gap)} روز می‌آمد؛ حالا ${faNum(f.since)} روز است نیامده.`
  if (when) return `${when} می‌آید.`
  return f.gap !== null ? `معمولا هر ${faNum(f.gap)} روز می‌آید.` : 'با چند بار آمدن دیگر، عادتش این‌جا پیدا می‌شود.'
}

function byMonth(events: GuestEvent[]) {
  const out: { label: string; events: GuestEvent[] }[] = []
  for (const e of events) {
    const j = toJalali(e.day)
    const label = `${JALALI_MONTHS[j.jm - 1]} ${toFaDigits(j.jy)}`
    const last = out.at(-1)
    if (last?.label === label) last.events.push(e)
    else out.push({ label, events: [e] })
  }
  return out
}

function Line({ e, today, onRemove }: { e: GuestEvent; today: string; onRemove: (noteId: number) => void }) {
  const when = [relDay(e.day, today), formatWeekday(`${e.day}T12:00:00+03:30`), e.kind !== 'rank' && clock.format(new Date(e.at)), e.by]
  return (
    <li className={styles.event} data-kind={e.kind}>
      <span className={styles.eventIcon} aria-hidden="true">
        <Icon name={ICON[e.kind]} size={18} />
      </span>
      <div className={styles.eventText}>
        <p>
          {e.title}
          {e.note && <span> • {e.note}</span>}
        </p>
        <small>
          {when.filter(Boolean).join(' • ')}
        </small>
      </div>
      {(e.amount !== undefined || e.points !== undefined) && (
        <div className={styles.eventSum}>
          {e.amount !== undefined && <b>{faMoney(e.amount)} تومان</b>}
          {e.points !== undefined && (
            <small data-less={e.points < 0 || undefined}>
              {e.points < 0 ? '−' : '+'}
              {faNum(Math.abs(e.points))} صدف
            </small>
          )}
        </div>
      )}
      {e.noteId !== undefined && <CloseKey variant="bare" label="پاک کردن یادداشت" onClick={() => onRemove(e.noteId!)} />}
    </li>
  )
}
