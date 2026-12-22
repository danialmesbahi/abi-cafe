'use client'

import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect, useRef, useState, useTransition } from 'react'
import { toFaDigits } from '@/lib/persian'
import type { Entry } from '@/modules/shifts/attendance/contract'
import type { AttendanceQueue as QueueState } from '@/modules/shifts/attendance/recordState'
import { Icon } from '@/ui/Icon'
import { Empty } from '@/ui/Empty'
import { Button } from '@/ui/Button'
import { Dropdown } from '@/ui/Dropdown'
import { Card } from '@/ui/Card'
import { AttendanceEntry } from './AttendanceEntry'
import { AttendanceForms, type Editor } from './AttendanceForms'
import { AttendanceSections } from './AttendanceSections'
import { attendanceMonthHref, attendanceReceiptHref, type AttendanceLinkOptions, type AttendanceWindow, type QueueScope } from './attendanceRoute'
import { dayLabel, type Clock, type Queue } from './attendanceView'
import s from './attendanceMonth.module.css'

type Person = { id: number; name: string }

export function AttendanceQueue({ today, clock, person, people, month, queue, page, state, scope }: {
  today: string
  clock: Clock
  person: Person
  people: Person[]
  month: AttendanceWindow
  queue: Queue
  page: number
  state: QueueState
  scope: QueueScope
}) {
  const router = useRouter()
  const currentQuery = useSearchParams()
  const [editor, setEditor] = useState<Editor | null>(null)
  const [notice, setNotice] = useState<{ message: string; href?: string }>()
  const [refreshing, startRefresh] = useTransition()
  const heading = useRef<HTMLHeadingElement>(null)
  const restoreFocus = useRef(false)
  const scoped = scope === 'report'
  const canReview = clock.canManage && !clock.readOnly && state === 'review' && !refreshing
  const queueName = clock.canManage ? 'بررسی نوبت‌های حضور' : 'پیگیری نوبت‌های من'
  const range = month.start === month.through ? dayLabel(month.through) : '۱ تا ' + dayLabel(month.through)
  const scopes = [
    { k: 'all', label: (clock.canManage ? 'همه همکاران' : 'نوبت‌های من') + ' • همه ماه‌ها' },
    { k: 'report', label: person.name + ' • ' + range },
  ]

  function href(options: AttendanceLinkOptions = {}) {
    return attendanceMonthHref(currentQuery, month, clock.canManage, {
      tab: 'queue', member: person.id, scope, state, ...options,
    })
  }
  function personName(id: number) {
    return people.find(person => person.id === id)?.name ?? 'همکار'
  }
  function review(row: Entry) {
    setEditor({ kind: 'review', row, name: personName(row.personId) })
  }
  function receiptHref(row: Entry) {
    return attendanceReceiptHref(currentQuery, row, today, { manager: clock.canManage, report: scoped ? month : undefined })
  }
  useEffect(() => {
    if (!refreshing && restoreFocus.current) {
      heading.current?.focus({ preventScroll: true })
      restoreFocus.current = false
    }
  }, [refreshing])

  const empty = scoped
    ? state === 'active' ? 'در این بازه نوبت در حال کاری پیدا نشد.' : 'در این بازه نوبتی برای بررسی نیست.'
    : state === 'review' ? 'نوبتی برای بررسی وجود ندارد.'
    : 'نوبت در حال کاری ثبت نشده است.'

  return <div className={s.room}>
    <AttendanceSections section="queue" manager={clock.canManage} reportLabel={scoped ? 'بازگشت به گزارش' : undefined}
      href={tab => href({ tab, page })} />
    {clock.readOnly && <p className={s.notice} role="status">کارکرد در حالت مشاهده است.</p>}

    <Card as="section" className={s.breakdown} aria-labelledby="work-queue" aria-busy={refreshing}>
      <div className={s.panelHead}>
        <h2 id="work-queue" ref={heading} tabIndex={-1}>{queueName}</h2>
      </div>
      {notice && <div className={s.queueNotice}>
        <p className={s.notice} role="status">{notice.message}</p>
        {notice.href && <Button surface="staff" tile href={notice.href}>دیدن رسید در کارکرد روز</Button>}
      </div>}
      <nav className={s.sections} aria-label="وضعیت نوبت حضور">
        <Link href={href({ state: 'review' })} scroll={false} aria-current={state === 'review' ? 'page' : undefined}>نیازمند بررسی</Link>
        <Link href={href({ state: 'active' })} scroll={false} aria-current={state === 'active' ? 'page' : undefined}>در حال کار</Link>
      </nav>
      <div className={s.queueScope} role="group" aria-label="محدوده نوبت‌ها">
        <Dropdown label="محدوده نوبت‌ها" value={scope} options={scopes}
          onChange={value => router.push(href({ scope: value === 'report' ? 'report' : 'all' }), { scroll: false })} />
      </div>
      <div aria-live="polite">
        {queue.total > 0 ? <p className={s.queueCount}>{toFaDigits(queue.total)} نوبت</p> : <Empty surface="staff" line className={s.empty}>{empty}</Empty>}
      </div>
      <div className={s.queueList}>
        {queue.entries.map(row => <AttendanceEntry key={row.id} row={row} asOf={queue.asOf}
          name={clock.canManage && !scoped ? personName(row.personId) : undefined}
          receiptHref={receiptHref(row)}
          review={canReview ? review : undefined} />)}
      </div>
      {(page > 1 || queue.nextPage) && <nav className={s.actions} aria-label="صفحه‌های نوبت‌ها">
        {page > 1 && <Button surface="staff" tile href={href({ page: page - 1 })}>صفحه قبل</Button>}
        <span className={s.muted}>صفحه {toFaDigits(page)} از {toFaDigits(queue.lastPage)}</span>
        {queue.nextPage && <Button surface="staff" tile href={href({ page: queue.nextPage })}>
          صفحه بعد <Icon name="chevronLeft" size={18} stroke={2.2} />
        </Button>}
      </nav>}
    </Card>

    {editor && <AttendanceForms editor={editor} today={today} close={() => setEditor(null)} saved={(message, receipt) => {
      setNotice({ message, href: receipt ? receiptHref(receipt) : undefined })
      setEditor(null)
      restoreFocus.current = true
      startRefresh(() => router.refresh())
    }} />}
  </div>
}
