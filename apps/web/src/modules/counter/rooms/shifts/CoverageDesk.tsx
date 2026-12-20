'use client'

import { useId, useLayoutEffect, useMemo, useRef, useState, useTransition } from 'react'
import { createPortal } from 'react-dom'
import { useRouter } from 'next/navigation'
import { toFaDigits, toLatinDigits } from '@/lib/persian'
import { coveragePlan, coverageRoleKey, sameCoverageRule, selectedCoverage, type Assignment, type CoverageBand, type Need } from '@/modules/shifts/coverage'
import type { CreatedShift } from '@/modules/shifts/write'
import { Checkbox, Input } from '@/ui/Field'
import { Empty } from '@/ui/Empty'
import c from '../../components/counter.module.css'
import { Dropdown } from '../menu/Dropdown'
import { ShiftSheet } from './ShiftSheet'
import { ClockField } from './ClockField'
import { acceptCoverageAction, coverageNeedAction, readCoverageAction, undoTeamShiftsAction } from './actions'
import { weekdays } from './attendanceView'
import { CoverageResults } from './CoverageResults'
import needStyles from './coverageNeeds.module.css'
import s from './planningDesk.module.css'

type Response = Awaited<ReturnType<typeof readCoverageAction>>
type Message = { text: string; error: boolean }

function proposalKey({ personId, role, start, end }: Assignment) {
  return JSON.stringify([personId, coverageRoleKey(role), start, end])
}

export function CoverageDesk({ day, readOnly, reviewing, inspect }: {
  day: string
  readOnly: boolean
  reviewing: boolean
  inspect: (band: CoverageBand, returnToPlan: () => void) => void
}) {
  const router = useRouter()
  const formId = useId()
  const roleHintId = formId + '-role'
  const countHintId = formId + '-count'
  const readErrorId = formId + '-read-error'
  const receiptId = formId + '-receipt'
  const [open, setOpen] = useState(false)
  const [tab, setTab] = useState<'needs' | 'plan'>('plan')
  const [message, setMessage] = useState<Message | null>(null)
  const [saved, setSaved] = useState<CreatedShift[] | null>(null)
  const undoButton = useRef<HTMLButtonElement>(null)
  const focusUndo = useRef(false)
  const readId = useRef(0)
  const [reading, setReading] = useState(false)
  const [response, setResponse] = useState<Response | null>(null)
  const [selectedKeys, setSelectedKeys] = useState<Set<string> | null>(null)
  const [busy, transition] = useTransition()
  const [roleChoice, setRoleChoice] = useState('')
  const [otherRole, setOtherRole] = useState('')
  const [count, setCount] = useState('1')
  const [from, setFrom] = useState('')
  const [until, setUntil] = useState('')
  const [mask, setMask] = useState(127)
  const [remove, setRemove] = useState<number | null>(null)
  const [needEditor, setNeedEditor] = useState<Need | 'add' | 'list' | null>(null)
  const needFormTitle = useRef<HTMLLegendElement>(null)
  const needListTitle = useRef<HTMLHeadingElement>(null)
  const focusAfterChange = useRef<'form' | 'list' | null>(null)
  const planTitle = useRef<HTMLHeadingElement>(null)
  const returnCard = useRef<HTMLElement>(null)
  const [returnBand, setReturnBand] = useState<CoverageBand | null>(null)
  const retryRead = useRef<HTMLButtonElement>(null)
  const focusAfterPlanRead = useRef(false)
  const snapshot = response?.ok ? response.data : null
  const board = snapshot?.board
  const needs = board?.needs ?? []
  const original = typeof needEditor === 'object' ? needEditor : null
  const latest = original ? needs.find(need => need.id === original.id) : undefined
  const stale = !!original && (!latest || original.role !== latest.role || original.count !== latest.count ||
    original.from !== latest.from || original.until !== latest.until || original.weekdays !== latest.weekdays)
  const formOpen = !readOnly && (!!original || needEditor === 'add' || (needEditor === null && needs.length === 0))
  const roleCounts = new Map<string, number>()
  const roleLabels = new Map<string, string>()
  if (original) roleLabels.set(coverageRoleKey(original.role), original.role)
  for (const person of board?.people ?? []) {
    const title = person.title?.trim()
    const key = coverageRoleKey(title)
    if (title && key) {
      roleCounts.set(key, (roleCounts.get(key) ?? 0) + 1)
      if (!roleLabels.has(key)) roleLabels.set(key, title)
    }
  }
  for (const need of needs) {
    const key = coverageRoleKey(need.role)
    if (!roleLabels.has(key)) roleLabels.set(key, need.role)
  }
  const roles = [...roleLabels]
  const customRole = !roles.length || roleChoice === 'other'
  const role = customRole ? otherRole.trim() : roleLabels.get(roleChoice.slice('title:'.length)) ?? ''
  const roleKey = coverageRoleKey(role)
  const roleCount = roleCounts.get(roleKey) ?? 0
  const rule = { role, from, until, weekdays: mask }
  const matchingNeed = roleKey ? needs.find(need => need.id !== original?.id && sameCoverageRule(need, rule)) : undefined
  const duplicate = !!matchingNeed && (!original || original.role !== role || !sameCoverageRule(original, rule))
  const plan = useMemo(() => snapshot ? coveragePlan(snapshot.board, snapshot.since) : null, [snapshot])
  const proposals = plan?.proposals ?? []
  const keys = proposals.map(proposalKey)
  const chosen = selectedKeys ?? new Set(keys)
  const selected = keys.flatMap((key, index) => chosen.has(key) ? [index] : [])
  const selectionComplete = selected.length === proposals.length
  const bands = !plan || selectionComplete ? plan?.bands ?? []
    : selectedCoverage(plan.bands, selected.map(index => proposals[index]))
  const startsAtConfirmation = !!snapshot && day === snapshot.since.slice(0, 10) &&
    !!plan?.proposals.some(proposal => proposal.start === snapshot.since)
  const disabled = readOnly || busy || reading
  const sameHour = !!from && from === until
  const invalidCount = !/^\d{1,2}$/.test(count) || Number(count) < 1
  const invalid = !mask || !roleKey || !from || !until || sameHour || invalidCount || duplicate

  useLayoutEffect(() => {
    if (tab !== 'needs' || !focusAfterChange.current) return
    const heading = focusAfterChange.current === 'form' ? needFormTitle.current : needListTitle.current
    if (heading) {
      focusAfterChange.current = null
      heading.focus()
    }
  }, [tab, formOpen, needEditor, response])

  useLayoutEffect(() => {
    if (!open || tab !== 'plan' || reading || busy || !focusAfterPlanRead.current) return
    const card = returnCard.current
    const focusTarget = response?.ok ? card ?? planTitle.current : retryRead.current
    if (focusTarget) {
      focusAfterPlanRead.current = false
      if (focusTarget === card) {
        focusTarget.focus({ preventScroll: true })
        focusTarget.scrollIntoView({ block: 'nearest', behavior: 'instant' })
      } else focusTarget.focus()
      if (response?.ok) setReturnBand(null)
    }
  }, [open, tab, reading, busy, response])

  useLayoutEffect(() => {
    if (!open || disabled || !focusUndo.current || !undoButton.current) return
    focusUndo.current = false
    undoButton.current.focus()
  }, [open, disabled, saved])

  function fillNeed(need?: Need) {
    setRoleChoice(need ? 'title:' + coverageRoleKey(need.role) : '')
    setOtherRole('')
    setCount(need ? String(need.count) : '1')
    setFrom(need?.from ?? '')
    setUntil(need?.until ?? '')
    setMask(need?.weekdays ?? 127)
  }

  function showNeed(need?: Need) {
    focusAfterChange.current = 'form'
    fillNeed(need)
    setNeedEditor(need ?? 'add')
    setRemove(null)
    setMessage(null)
  }

  function clearNeed(mode: 'list' | null = null) {
    setNeedEditor(mode)
    fillNeed()
  }

  function cancelNeed() {
    focusAfterChange.current = 'list'
    clearNeed(needs.length ? null : 'list')
    setMessage(null)
  }

  async function load() {
    const id = ++readId.current
    setReading(true)
    try {
      const result = await readCoverageAction(day)
      if (id === readId.current) setResponse(result)
      return id === readId.current ? result : null
    } catch {
      const error = { ok: false as const, error: 'دریافت چیدمان ممکن نشد. دوباره تلاش کن.' }
      if (id === readId.current) setResponse(error)
      return id === readId.current ? error : null
    } finally {
      if (id === readId.current) setReading(false)
    }
  }

  async function refreshPlan(failure?: string, anchor: CoverageBand | null = null) {
    if (plan) setSelectedKeys(new Set(selected.map(index => keys[index])))
    setMessage(null)
    setReturnBand(anchor)
    focusAfterPlanRead.current = true
    const result = await load()
    if (!result) return
    if (failure) {
      setMessage({ text: failure + (result.ok ? ' پیشنهادها به‌روز شدند. دوباره بررسی کن.' : ''), error: true })
    } else if (result.ok) setMessage({ text: 'پیشنهادها به‌روز شدند.', error: false })
  }

  function change<T>(
    action: () => Promise<({ ok: true } & T) | { ok: false; error: string }>,
    notice: string | null,
    onSaved?: (result: T) => void,
  ) {
    if (disabled) return
    setMessage(null)
    transition(async () => {
      try {
        const result = await action()
        if (!result.ok && tab === 'plan') {
          await refreshPlan(result.error)
          return
        }
        if (result.ok) router.refresh()
        else setMessage({ text: result.error, error: true })
        await load()
        if (result.ok) {
          if (notice) setMessage({ text: notice, error: false })
          onSaved?.(result)
        }
      } catch {
        const failure = 'پاسخ نرسید. برنامه را بررسی کن.'
        if (tab === 'plan') await refreshPlan(failure)
        else {
          setMessage({ text: failure, error: true })
          await load()
        }
      }
    })
  }

  function start() {
    setTab('plan')
    setResponse(null)
    setSelectedKeys(null)
    setMessage(null)
    setRemove(null)
    focusAfterChange.current = null
    focusAfterPlanRead.current = false
    setReturnBand(null)
    clearNeed()
    setOpen(true)
    void load().then(result => {
      if (result?.ok && !result.data.board.needs?.length && !readOnly) setTab('needs')
    })
  }

  function toggleProposal(index: number) {
    const key = keys[index]
    const updated = new Set(chosen)
    if (updated.has(key)) updated.delete(key)
    else updated.add(key)
    setSelectedKeys(updated)
  }

  const mainAction = snapshot && !readOnly && (tab === 'needs'
    ? formOpen && <div className={needStyles.footer} data-another-role={!original || undefined}>
      <button className={c.cBtn + ' ' + s.primary} form={formId} type="submit" data-tone="cream" data-solid disabled={invalid || disabled || stale}>
        {original ? 'ذخیره تغییرات نیاز' : 'ذخیره نیاز این بازه'}
      </button>
      {!original && <button className={c.cBtn} form={formId} type="submit" value="another-role" disabled={invalid || disabled}>
        ذخیره و افزودن نقش دیگر
      </button>}
      {(needs.length > 0 || original) && <button className={c.cBtn} type="button" disabled={disabled} onClick={cancelNeed}>لغو</button>}
    </div>
    : plan && plan.proposals.length > 0 && <button type="button" className={c.cBtn + ' ' + s.primary} data-solid data-tone="cream" disabled={disabled || !selected.length}
      onClick={() => {
        setSelectedKeys(new Set(selected.map(index => keys[index])))
        change(() => acceptCoverageAction(day, 'day', snapshot.since, {
          proposals: plan.proposals, bands: plan.bands, selected, ...(startsAtConfirmation ? { startAtConfirmation: true } : {}),
        }), null, result => {
          setSaved(result.saved)
          focusUndo.current = true
        })
      }}>
      {selected.length ? 'ثبت ' + toFaDigits(selected.length) + ' بازه پیشنهادی در تقویم' : 'شیفتی برای ثبت انتخاب نشده'}
    </button>)

  const receipt = tab === 'plan' && !readOnly && saved
  const footer = receipt ? <div className={s.coverageFooter}>
    {mainAction}
    <div className={s.coverageReceipt}>
      <p id={receiptId} role="status">{toFaDigits(receipt.length)} شیفت پیشنهادی در تقویم ثبت شد.</p>
      <button ref={undoButton} type="button" className={c.cBtn} disabled={disabled} aria-describedby={receiptId}
        onClick={() => change(() => undoTeamShiftsAction(receipt), 'شیفت‌های این ثبت از تقویم برداشته شدند.', () => {
          setSaved(null)
          focusAfterPlanRead.current = true
        })}>برگرداندن این ثبت</button>
    </div>
  </div> : mainAction

  return <>
    {!reviewing && <button type="button" className={c.cBtn} onClick={start}>پیشنهاد چیدمان</button>}
    {open && createPortal(<ShiftSheet open onClose={() => {
      if (busy) return
      readId.current++
      setOpen(false)
    }} title="پیشنهاد چیدمان" tone="night" footer={footer}
      bar={<div className={s.tabs} role="group" aria-label="بخش‌های چیدمان">
        <button type="button" disabled={reading || busy} aria-pressed={tab === 'plan'} onClick={() => setTab('plan')}>پیشنهادها</button>
        <button type="button" disabled={reading || busy} aria-pressed={tab === 'needs'} onClick={() => setTab('needs')}>نیروی لازم</button>
      </div>}>
      <div className={s.desk}>
        {message && <p className={s.message} role={message.error ? 'alert' : 'status'}>{message.text}</p>}
        {!snapshot && reading && <p role="status" className={s.empty}>در حال دریافت برنامه…</p>}
        {response && !response.ok && <div className={s.empty}>
          <p role="alert" id={readErrorId}>{response.error}</p>
          <button ref={retryRead} type="button" className={c.cBtn} disabled={reading} aria-describedby={readErrorId}
            onClick={() => void (tab === 'plan' ? refreshPlan(undefined, returnBand) : load())}>دریافت دوباره</button>
        </div>}
        {snapshot && tab === 'needs' && (formOpen
          ? <form key={original ? JSON.stringify(original) : 'add'} id={formId}
            className={s.card + ' ' + s.needForm} onSubmit={event => {
            event.preventDefault()
            if (invalid || disabled || stale) return
            const fields = { ...rule, count: Number(count) }
            const anotherRole = !original && (event.nativeEvent as SubmitEvent).submitter?.getAttribute('value') === 'another-role'
            change(() => coverageNeedAction(original ? { original, fields } : fields),
              anotherRole ? 'نیاز ثبت شد. ساعت و روزها برای نقش بعدی حفظ شدند.'
                : original ? 'تغییرات نیروی لازم ثبت شد.' : 'نیروی لازم ثبت شد.', () => {
                if (anotherRole) {
                  setNeedEditor('add')
                  setRoleChoice('')
                  setOtherRole('')
                  setCount('1')
                  focusAfterChange.current = 'form'
                } else {
                  clearNeed()
                  setTab('plan')
                }
              })
          }}>
            <fieldset disabled={disabled}>
              <legend ref={needFormTitle} tabIndex={-1}>{original ? 'ویرایش نیاز' : 'نیروی لازم در هر بازه'}</legend>
              {stale && <div className={s.decision}>
                <p role="status">{latest ? 'نسخه تازه این نیاز آماده بررسی است.' : 'این نیاز از برنامه برداشته شده است.'}</p>
                {latest && <button className={c.cBtn} type="button" onClick={() => showNeed(latest)}>بارگذاری نسخه تازه</button>}
              </div>}
              <div className={s.needFields}>
                <div className={s.roleFields}>
                  {roles.length > 0 && <div className={s.roleSelect}>
                    <span className={s.roleCaption}>عنوان کاری</span>
                    <Dropdown label="عنوان کاری" value={roleChoice} onChange={setRoleChoice}
                      all="انتخاب کن" describedBy={roleHintId}
                      options={[...roles.map(([key, title]) => ({ k: 'title:' + key, label: title })),
                        { k: 'other', label: 'عنوان دیگری وارد کن' }]} />
                  </div>}
                  {customRole && <label>{roles.length ? 'نام عنوان دیگر' : 'عنوان کاری'}
                    <Input bare value={otherRole} onChange={event => setOtherRole(event.target.value)}
                      maxLength={60} placeholder="مثلاً باریستا" aria-describedby={roleHintId} required />
                  </label>}
                </div>
                <label>تعداد نفرات<Input bare name="count" inputMode="numeric" value={toFaDigits(count)}
                  aria-invalid={invalidCount} aria-describedby={invalidCount ? countHintId : undefined}
                  onChange={event => setCount(toLatinDigits(event.target.value).replace(/[^0-9]/g, '').slice(0, 3))} required />
                  {invalidCount && <small id={countHintId} className={s.needWarning}>۱ تا ۹۹ نفر وارد کن.</small>}
                </label>
                <p id={roleHintId} className={role && !roleCount ? s.needWarning : s.muted}>
                  {!role ? 'پیشنهادها بر اساس عنوان کاری همکارها در اتاق کارکنان ساخته می‌شوند.' : roleCount
                    ? 'همکارهای دارای این عنوان در فهرست کارکنان • ' + toFaDigits(roleCount) + ' نفر'
                    : 'همکاری با این عنوان ثبت نشده است. این نیاز در چیدمان به‌صورت کمبود نیرو دیده می‌شود.'}
                </p>
              </div>
              <div className={s.timeFields}>
                <ClockField label="از ساعت" placeholder="۰۸:۰۰" value={from} onChange={setFrom} />
                <ClockField label="تا ساعت" placeholder="۱۴:۰۰" value={until} onChange={setUntil} />
              </div>
              <p className={s.muted}>{sameHour ? 'ساعت آغاز و پایان باید متفاوت باشند.'
                : from && until && until < from ? 'پایان این بازه در روز بعد است.'
                : 'مثلاً ۸ برای ۰۸:۰۰ یا ۸۳۰ برای ۰۸:۳۰'}</p>
              <fieldset className={s.weekdays}>
                <legend>تکرار در روزهای هفته</legend>
                <div>{weekdays.map((name, index) => <label key={name}>
                  <Checkbox checked={Boolean(mask & (1 << index))} onChange={() => setMask(mask ^ (1 << index))} />
                  <span>{name}</span>
                </label>)}</div>
                {!mask && <p className={s.needWarning}>حداقل یک روز را انتخاب کن.</p>}
              </fieldset>
              {matchingNeed && <div className={s.decision}>
                <p role="status">{duplicate ? 'برای همین عنوان کاری، روزها و ساعت از قبل یک نیاز ثبت شده است.'
                  : 'یک نیاز دیگر هم برای این بازه ثبت شده است. چیدمان تعداد بالاتر را حساب می‌کند.'}</p>
                {duplicate && !original && <button className={c.cBtn} type="button" onClick={() => showNeed(matchingNeed)}>
                  ویرایش نیاز ثبت‌شده
                </button>}
              </div>}
            </fieldset>
          </form>
          : <section className={s.list} aria-label="نیازهای ثبت‌شده">
            <div className={s.head}>
              <h3 ref={needListTitle} tabIndex={-1}>نیازهای ثبت‌شده</h3>
              {!readOnly && <button type="button" className={c.cBtn} data-tone="cream" data-solid
                disabled={disabled} onClick={() => showNeed()}>افزودن نیاز</button>}
            </div>
            {!needs.length && <Empty surface="staff" line className={s.empty}>نیازی ثبت نشده است.</Empty>}
            {needs.map(need => <article key={need.id} className={s.card}>
              <div className={s.head}>
                <strong id={formId + '-need-' + need.id}><bdi>{need.role}</bdi> • {toFaDigits(need.count)} نفر</strong>
                {!readOnly && remove !== need.id && <div className={s.actions}>
                  <button type="button" className={c.cBtn} disabled={disabled} aria-describedby={formId + '-need-' + need.id}
                    onClick={() => showNeed(need)}>ویرایش</button>
                  <button type="button" className={c.cBtn} disabled={disabled} aria-describedby={formId + '-need-' + need.id}
                    onClick={() => setRemove(need.id)}>برداشتن</button>
                </div>}
              </div>
              <p className={s.when}>{toFaDigits(need.from)} تا {toFaDigits(need.until)}{need.until < need.from && ' روز بعد'}</p>
              <p className={s.muted}>{need.weekdays === 127 ? 'هر روز' : weekdays.filter((_, index) => need.weekdays & (1 << index)).join('، ')}</p>
              {!roleCounts.has(coverageRoleKey(need.role)) && <p className={s.needWarning}>همکاری با این عنوان ثبت نشده است.</p>}
              {remove === need.id && <div className={s.decision}>
                <p>این نیاز از روزهای تکرار برداشته می‌شود.</p>
                <div className={s.actions}>
                  <button type="button" className={c.cBtn} disabled={disabled} onClick={() => {
                    change(() => coverageNeedAction({ original: need, remove: true }), 'نیاز برداشته شد.')
                    setRemove(null)
                  }}>تأیید برداشتن</button>
                  <button type="button" className={c.cBtn} onClick={() => setRemove(null)}>لغو</button>
                </div>
              </div>}
            </article>)}
          </section>
        )}
        {snapshot && plan && tab === 'plan' && <CoverageResults day={day} since={snapshot.since}
          board={snapshot.board} plan={plan} bands={bands} selected={selected} readOnly={readOnly} startsAtConfirmation={startsAtConfirmation}
          summaryRef={planTitle} returnBand={returnBand} returnCardRef={returnCard} updating={reading} working={reading || busy}
          toggleProposal={toggleProposal} toggleAll={() => setSelectedKeys(new Set(selectionComplete ? [] : keys))}
          editNeeds={() => setTab('needs')} refresh={() => void refreshPlan()}
          inspect={band => {
            setOpen(false)
            inspect(band, () => {
              setOpen(true)
              void refreshPlan(undefined, band)
            })
          }} />}
      </div>
    </ShiftSheet>, document.body)}
  </>
}
