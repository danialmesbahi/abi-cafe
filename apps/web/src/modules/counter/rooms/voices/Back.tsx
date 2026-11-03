'use client'

import { useState, useTransition } from 'react'
import { formatDuration } from '@/lib/persian'
import { MOOD_LABELS, MOOD_ORDER, MOOD_TAPE, THEME_LABELS } from '@/modules/voices/constants'
import { PenIcon } from '../../components/NameEditor'
import counter from '../../components/counter.module.css'
import { faNum, Sheet } from '../kit'
import kit from '../rooms.module.css'
import { eraseVoiceAction } from './actions'
import type { BoothVoice } from './data'
import { ago, day, fullDay, hour, nameOf, SOURCE_WORD, STATUS_WORD } from './words'
import styles from './booth.module.css'

export type Tab = 'stats' | 'about' | 'words'
/** What the sender wrote about their voice, which staff may put right. */
export type Details = { title: string; name: string; theme: string; mood: string }
const TABS: { id: Tab; label: string }[] = [
  { id: 'stats', label: 'آمار' },
  { id: 'about', label: 'جزئیات' },
  { id: 'words', label: 'نوشته‌ها' },
]

/**
 * The rest of the open voice, under its transport on the deck's top tape: three tabs (the
 * numbers, the details, the words), one at a time. The tab chosen stays chosen from one voice to
 * the next.
 */
export function Back({
  v,
  canErase,
  tab,
  onTab,
  onRequeue,
  onWords,
  onPhotoShown,
  onDetails,
  onErased,
  onError,
}: {
  v: BoothVoice
  canErase: boolean
  tab: Tab
  onTab: (t: Tab) => void
  onRequeue: () => void
  onWords: (v: BoothVoice, caption: string, notes: string) => void
  onPhotoShown: (v: BoothVoice, shown: boolean) => void
  onDetails: (v: BoothVoice, d: Details) => void
  onErased: () => void
  onError: (t: string) => void
}) {
  const [caption, setCaption] = useState(v.caption)
  const [notes, setNotes] = useState(v.notes)
  const dirty = caption !== v.caption || notes !== v.notes
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState<Details>({ title: v.title, name: v.name, theme: v.theme, mood: v.mood })
  const set = (k: keyof Details, x: string) => setDraft((d) => ({ ...d, [k]: x }))
  const edited = draft.title !== v.title || draft.name !== v.name || draft.theme !== v.theme || draft.mood !== v.mood
  const edit = () => (setDraft({ title: v.title, name: v.name, theme: v.theme, mood: v.mood }), setEditing(true))
  const s = v.stats
  const onWall = v.status === 'approved' || v.status === 'featured'
  const tabId = (t: Tab) => `voice-${v.id}-${t}`
  return (
    <>
      <div className={styles.tabs} role="tablist" aria-label="بیشتر درباره این صدا">
        {TABS.map((t) => (
          <button key={t.id} type="button" role="tab" id={`${tabId(t.id)}-tab`} aria-controls={tabId(t.id)} aria-selected={tab === t.id} className={styles.tab} onClick={() => onTab(t.id)}>
            {t.label}
            {t.id === 'stats' && s.plays > 0 && <span className={styles.tabCount}>{faNum(s.plays)}</span>}
            {t.id === 'words' && (v.caption || v.notes) && <span className={styles.tabDot} aria-hidden="true" />}
          </button>
        ))}
      </div>

      <div className={styles.panel} role="tabpanel" id={tabId(tab)} aria-labelledby={`${tabId(tab)}-tab`}>
        {tab === 'stats' &&
          (s.plays || s.seen ? (
            <>
              <div className={styles.tiles}>
                <div className={styles.tile}>
                  <b className="num">{faNum(s.plays)}</b>
                  <span className={styles.tileWord}>بار پخش شد</span>
                  <span className={styles.tileSub}>{s.listeners ? `${faNum(s.listeners)} شنونده جدا` : 'بدون شنونده'}</span>
                </div>
                <div className={styles.tile}>
                  <b className="num">{faNum(s.seen)}</b>
                  <span className={styles.tileWord}>بار دیده شد</span>
                  <span className={styles.tileSub}>جلوی چشم مهمان در صفحه صداها</span>
                </div>
                <div className={styles.tile}>
                  <b className="num">{s.reachAvg == null ? '—' : `${faNum(s.reachAvg)}٪`}</b>
                  <span className={styles.tileWord}>تا کجا شنیدند</span>
                  <span className={styles.meter} aria-hidden="true">
                    <span style={{ inlineSize: `${s.reachAvg ?? 0}%` }} />
                  </span>
                  <span className={styles.tileSub}>{s.reaches ? `${faNum(s.finished)} از ${faNum(s.reaches)} نفر تا آخر` : 'هنوز اندازه‌ای نیست'}</span>
                </div>
              </div>
              <div className={styles.trend}>
                <Bars days={s.days} />
                <p className={styles.trendText} suppressHydrationWarning>
                  <b>آخرین پخش</b> {s.lastPlayed ? ago(s.lastPlayed) : 'هنوز نه'}
                  <br />
                  <b>۱۴ روز اخیر</b> {faNum(s.days.reduce((a, b) => a + b, 0))} پخش
                </p>
              </div>
              <p className={styles.statsNote}>«دیده شد» و «تا کجا» از ۲۴ مهر شمرده می‌شوند و پخش‌ها از قبل‌تر.</p>
            </>
          ) : (
            <p className={styles.empty}>{onWall ? 'هنوز کسی این نوار را روی سایت پخش نکرده.' : 'آمار از وقتی جمع می‌شود که نوار روی دیوار صداها برود.'}</p>
          ))}

        {tab === 'about' && (
          <div className={styles.aboutPanel}>
            {/* the tape's whole record; what the sender wrote is put right in place (a misspelt name, a rude word, the wrong feeling) */}
            <section className={styles.record} aria-labelledby={`${tabId('about')}-head`}>
              <header className={styles.recordHead}>
                <h4 id={`${tabId('about')}-head`}>شناسنامه نوار</h4>
                {!editing && (
                  <button type="button" className={counter.cBtn} onClick={edit}>
                    <PenIcon />
                    ویرایش
                  </button>
                )}
              </header>

              {editing ? (
                <form className={styles.editForm} onSubmit={(e) => (e.preventDefault(), edited && (onDetails(v, draft), setEditing(false)))}>
                  <label className={styles.editRow}>
                    <span className={styles.editLabel}>عنوان روی برچسب</span>
                    <input className={styles.editInput} value={draft.title} maxLength={80} onChange={(e) => set('title', e.target.value)} placeholder="بی‌عنوان" enterKeyHint="next" />
                  </label>
                  <label className={styles.editRow}>
                    <span className={styles.editLabel}>نام فرستنده</span>
                    <input className={styles.editInput} value={draft.name} maxLength={40} onChange={(e) => set('name', e.target.value)} placeholder="بی‌نام" enterKeyHint="done" />
                  </label>
                  <div className={styles.editRow} role="radiogroup" aria-label="موضوع">
                    <span className={styles.editLabel} aria-hidden="true">
                      موضوع
                    </span>
                    <div className={styles.chips}>
                      {(Object.keys(THEME_LABELS) as (keyof typeof THEME_LABELS)[]).map((k) => (
                        <button key={k} type="button" role="radio" aria-checked={draft.theme === k} className={styles.chip} onClick={() => set('theme', k)}>
                          {THEME_LABELS[k]}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className={styles.editRow} role="radiogroup" aria-label="حس">
                    <span className={styles.editLabel} aria-hidden="true">
                      حس <small>رنگ نوار را هم عوض می‌کند</small>
                    </span>
                    <div className={styles.chips}>
                      {MOOD_ORDER.map((m) => (
                        <button key={m} type="button" role="radio" aria-checked={draft.mood === m} className={styles.chip} style={{ '--tape': MOOD_TAPE[m] } as React.CSSProperties} onClick={() => set('mood', m)}>
                          <span className={styles.chipInk} aria-hidden="true" />
                          {MOOD_LABELS[m]}
                        </button>
                      ))}
                    </div>
                  </div>
                  {/* the counter's save bar: where the changes stand, then the one cream key */}
                  <div className={styles.editKeys}>
                    <span className={styles.editState} aria-live="polite">
                      {edited ? 'تغییرها هنوز ثبت نشده‌اند.' : 'هنوز چیزی عوض نشده.'}
                    </span>
                    <button type="button" className={counter.cBtn} onClick={() => setEditing(false)}>
                      بی‌خیال
                    </button>
                    <button type="submit" className={counter.cBtn} data-tone="cream" data-solid="" disabled={!edited}>
                      ثبت
                    </button>
                  </div>
                </form>
              ) : (
                <dl className={styles.recordRows}>
                  <div>
                    <dt>عنوان</dt>
                    <dd>{v.title || <span className={styles.muted}>بی‌عنوان</span>}</dd>
                  </div>
                  <div>
                    <dt>فرستنده</dt>
                    <dd>{v.name || <span className={styles.muted}>بی‌نام</span>}</dd>
                  </div>
                  <div>
                    <dt>موضوع</dt>
                    <dd>{THEME_LABELS[v.theme as keyof typeof THEME_LABELS] ?? v.theme}</dd>
                  </div>
                  <div>
                    <dt>حس</dt>
                    <dd>
                      <span className={styles.swatch} aria-hidden="true" />
                      {MOOD_LABELS[v.mood as keyof typeof MOOD_LABELS] ?? v.mood}
                    </dd>
                  </div>
                </dl>
              )}

              <dl className={styles.recordRows}>
                <div>
                  <dt>رسید</dt>
                  <dd suppressHydrationWarning>
                    {fullDay(new Date(v.at))}، ساعت {hour.format(new Date(v.at))}
                  </dd>
                </div>
                <div>
                  <dt>مدت</dt>
                  <dd>
                    <span className="num">{formatDuration(v.durationMs)}</span>
                    <span className={styles.factSub}>{SOURCE_WORD[v.source] ?? 'ضبط روی سایت'}</span>
                  </dd>
                </div>
                <div>
                  <dt>انتشار</dt>
                  <dd>{v.consent ? 'فرستنده اجازه داده' : <span className={styles.muted}>اجازه نداده؛ فقط برای کافه</span>}</dd>
                </div>
                <div>
                  <dt>وضعیت</dt>
                  <dd>
                    <span className={styles.state} data-s={v.status}>
                      {STATUS_WORD[v.status]}
                    </span>
                    {v.decidedAt && v.status !== 'pending' && (
                      <span className={styles.factSub} suppressHydrationWarning>
                        {day.format(new Date(v.decidedAt))}
                        {v.decidedBy && `، با ${v.decidedBy}`}
                      </span>
                    )}
                  </dd>
                </div>
                {(onWall || s.plays > 0) && (
                  <div>
                    <dt>روی سایت</dt>
                    <dd>
                      {faNum(s.plays)} بار شنیده، {faNum(s.seen)} بار دیده
                    </dd>
                  </div>
                )}
              </dl>
            </section>

            {/* the guest's photo: shown on the site or kept for us, never lost */}
            {v.photo && (
              <button type="button" role="switch" aria-checked={v.photoShown} className={styles.photoSwitch} onClick={() => onPhotoShown(v, !v.photoShown)}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={v.photo} alt="" loading="lazy" />
                <strong>نمایش عکس روی سایت</strong>
                <small>{v.photoShown ? 'روی برچسب نوار و دیوار صداها چاپ می‌شود.' : 'فقط ما می‌بینیم؛ روی سایت نمی‌آید.'}</small>
                <span className={styles.knob} aria-hidden="true" />
              </button>
            )}

            <div className={styles.recordKeys}>
              {v.status !== 'pending' && (
                <button type="button" className={counter.cBtn} onClick={onRequeue}>
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M9 14 4 9l5-5" />
                    <path d="M4 9h10a6 6 0 0 1 0 12h-3" />
                  </svg>
                  برگرداندن به صف
                </button>
              )}
              <a className={counter.cBtn} href={v.url} download>
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
                </svg>
                دانلود فایل
              </a>
              {onWall && (
                <a className={counter.cBtn} href={`/voices#v-${v.id}`} target="_blank" rel="noopener">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M14 5h5v5M19 5l-8 8M18 14v5H5V6h5" />
                  </svg>
                  دیدن در سایت
                </a>
              )}
            </div>
            {canErase && <EraseButton v={v} onErased={onErased} onError={onError} />}
          </div>
        )}

        {tab === 'words' && (
          <div className={styles.words}>
            <label className={styles.field}>
              <span className={styles.fieldHead}>
                <span className={styles.fieldLabel}>جمله آبی زیر این نوار</span>
                <span className={styles.fieldTag}>عمومی</span>
              </span>
              <span className={styles.fieldHint}>در صفحه صداهای سایت، زیر ضبط صوت با «آبی نوشته:» دیده می‌شود.</span>
              <span className={styles.fieldCount} aria-hidden="true">
                {faNum(caption.length)} از {faNum(240)}
              </span>
              <input className={styles.input} value={caption} maxLength={240} onChange={(e) => setCaption(e.target.value)} placeholder="مثلاً: صدایی از یک عصر بارانی" />
            </label>
            <label className={styles.field}>
              <span className={styles.fieldHead}>
                <span className={styles.fieldLabel}>یادداشت داخلی</span>
                <span className={styles.fieldTag} data-private>
                  فقط کارکنان
                </span>
              </span>
              <textarea className={styles.input} value={notes} rows={2} maxLength={2000} onChange={(e) => setNotes(e.target.value)} placeholder="برای همکارها: چرا این تصمیم، یا چه کاری مانده" />
            </label>
            <div className={styles.editKeys}>
              <span className={styles.editState} aria-live="polite">
                {dirty ? 'نوشته‌ها هنوز ذخیره نشده‌اند.' : 'همه نوشته‌ها ذخیره شده‌اند.'}
              </span>
              {dirty && (
                <button type="button" className={counter.cBtn} onClick={() => (setCaption(v.caption), setNotes(v.notes))}>
                  بی‌خیال
                </button>
              )}
              <button type="button" className={counter.cBtn} data-tone="cream" data-solid="" disabled={!dirty} onClick={() => onWords(v, caption, notes)}>
                ذخیره
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  )
}

/** Plays on each of the last 14 days, as a row of small bars (today last, at the end of the line). */
function Bars({ days }: { days: number[] }) {
  const top = Math.max(1, ...days)
  return (
    <div className={styles.bars} aria-label={`پخش در ۱۴ روز گذشته: ${faNum(days.reduce((a, b) => a + b, 0))} بار`} role="img">
      {days.map((d, i) => (
        <span key={i} style={{ blockSize: `${Math.max(8, (d / top) * 100)}%` }} data-zero={d === 0 || undefined} data-today={i === days.length - 1 || undefined} />
      ))}
    </div>
  )
}

/** Erasing for good: a red key at the foot, and a sheet that asks before anything is gone. */
function EraseButton({ v, onErased, onError }: { v: BoothVoice; onErased: () => void; onError: (t: string) => void }) {
  const [asking, setAsking] = useState(false)
  const [busy, start] = useTransition()
  return (
    <div className={styles.erase}>
      <div>
        <p className={styles.eraseTitle}>پاک کردن برای همیشه</p>
        <p className={styles.eraseHint}>فایل صدا و عکسش پاک می‌شوند و برنمی‌گردند. برای برداشتن از سایت، «فقط ما» یا «رد» کافی است.</p>
      </div>
      <button type="button" className={styles.actDanger} onClick={() => setAsking(true)}>
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" />
        </svg>
        پاک کردن
      </button>
      <Sheet open={asking} onClose={() => setAsking(false)} title="این صدا برای همیشه پاک شود؟" tone="night">
        <p className={styles.askLine}>
          «{nameOf(v)}» {v.name && `از ${v.name}`} با فایل صدا {v.photo && 'و عکسش '}پاک می‌شود. این کار برنمی‌گردد.
        </p>
        <div className={kit.sheetActions}>
          <button
            type="button"
            className={styles.actDangerSolid}
            disabled={busy}
            onClick={() =>
              start(async () => {
                const r = await eraseVoiceAction(v.id)
                if (!r.ok) return setAsking(false), onError(r.error)
                setAsking(false)
                onErased()
              })
            }
          >
            {busy ? 'در حال پاک کردن…' : 'بله، پاک شود'}
          </button>
          <button type="button" className={styles.act} onClick={() => setAsking(false)}>
            نه، بماند
          </button>
        </div>
      </Sheet>
    </div>
  )
}
