'use client'

import { useRouter } from 'next/navigation'
import { useState, useTransition } from 'react'
import { faNum } from '@/lib/persian'
import { Button } from '@/ui/Button'
import { Card } from '@/ui/Card'
import { Empty } from '@/ui/Empty'
import { Face } from '@/ui/Face'
import { Field, FieldLabel, Input, Textarea } from '@/ui/Field'
import { Press } from '@/ui/Press'
import { Sheet, SheetActions } from '@/ui/Sheet'
import { useToast } from '@/ui/Toast'
import type { DeskImage } from '../menu/data'
import { PicturePicker } from '../Picture'
import { deleteShelfAction, saveShelfAction, type ShelfKind } from './actions'
import type { AuthorRow, Shelves as Data, ShelfRow } from './data'
import s from './book.module.css'

const KINDS: Record<ShelfKind, { title: string; one: string; empty: string }> = {
  sections: { title: 'بخش‌ها', one: 'بخش', empty: 'هنوز بخشی نیست.' },
  authors: { title: 'نویسنده‌ها', one: 'نویسنده', empty: 'هنوز نویسنده‌ای نیست.' },
  tags: { title: 'برچسب‌ها', one: 'برچسب', empty: 'هنوز برچسبی نیست.' },
}
type Row = ShelfRow & Partial<Omit<AuthorRow, keyof ShelfRow>> & { description?: string }

function Form({ kind, row, onDone, fail }: { kind: ShelfKind; row: Row | null; onDone: (words: string) => void; fail: (w: string) => void }) {
  const [title, setTitle] = useState(row?.title ?? '')
  const [description, setDescription] = useState(row?.description ?? '')
  const [role, setRole] = useState(row?.role ?? '')
  const [bio, setBio] = useState(row?.bio ?? '')
  const [avatar, setAvatar] = useState<DeskImage | null>(row?.avatar ?? null)
  const [links, setLinks] = useState(row?.links ?? [])
  const [sure, setSure] = useState(false)
  const [busy, start] = useTransition()
  const one = KINDS[kind].one
  const save = () =>
    start(async () => {
      const r = await saveShelfAction(kind, row?.id ?? null, { title, description, role, bio, avatar: avatar?.id ?? null, links })
      if (r.ok) onDone(row ? 'نگه داشته شد.' : `${one} تازه ساخته شد.`)
      else fail(r.error)
    })
  return (
    <form className={s.form} onSubmit={(e) => (e.preventDefault(), save())}>
      {kind === 'authors' && <PicturePicker image={avatar} onChange={setAvatar} alt={title || 'نویسنده'} hint="چهره یا نشان نویسنده" />}
      <Field surface="staff" label={kind === 'authors' ? 'نام' : 'اسم'}>
        {(wire) => <Input surface="staff" {...wire} value={title} maxLength={60} onChange={(e) => setTitle(e.target.value)} />}
      </Field>
      {kind === 'sections' && (
        <Field surface="staff" label="یک جمله درباره‌اش" hint="بالای صفحه همین بخش و در نتیجه‌های گوگل می‌آید." count={[description.length, 160]}>
          {(wire) => <Textarea surface="staff" {...wire} rows={2} value={description} maxLength={300} onChange={(e) => setDescription(e.target.value)} />}
        </Field>
      )}
      {kind === 'authors' && (
        <>
          <Field surface="staff" label="کارش" hint="مثلاً عکاس، باریستا، هنرمند مهمان">
            {(wire) => <Input surface="staff" {...wire} value={role} maxLength={80} onChange={(e) => setRole(e.target.value)} />}
          </Field>
          <Field surface="staff" label="معرفی کوتاه" hint="گوگل از همین می‌فهمد چرا حرفش معتبر است." count={[bio.length, 600]}>
            {(wire) => <Textarea surface="staff" {...wire} rows={4} value={bio} maxLength={600} onChange={(e) => setBio(e.target.value)} />}
          </Field>
          <Field surface="staff">
            <FieldLabel surface="staff">صفحه‌های خودش</FieldLabel>
            {links.map((l, n) => {
              const change = (p: Partial<typeof l>) => setLinks(links.map((x, k) => (k === n ? { ...x, ...p } : x)))
              return (
                <span key={n} className={s.link}>
                  <Input surface="staff" value={l.label} placeholder="اینستاگرام" aria-label={`نام پیوند ${faNum(n + 1)}`} onChange={(e) => change({ label: e.target.value })} />
                  <Input surface="staff" dir="ltr" value={l.url} placeholder="https://" aria-label={`نشانی پیوند ${faNum(n + 1)}`} onChange={(e) => change({ url: e.target.value })} />
                </span>
              )
            })}
            {links.length < 5 && (
              <Button surface="staff" variant="ghost" onClick={() => setLinks([...links, { label: '', url: '' }])}>
                یک پیوند
              </Button>
            )}
          </Field>
        </>
      )}
      <SheetActions>
        <Button surface="staff" variant="navy" type="submit" disabled={busy || !title.trim()}>
          نگه دار
        </Button>
        {row && row.stories === 0 && (
          <Button
            surface="staff"
            variant="textDanger"
            disabled={busy}
            onClick={() =>
              sure
                ? start(async () => {
                    const r = await deleteShelfAction(kind, row.id)
                    if (r.ok) onDone('برداشته شد.')
                    else fail(r.error)
                  })
                : setSure(true)
            }
          >
            {sure ? 'بله، برش دار' : `برداشتن ${one}`}
          </Button>
        )}
      </SheetActions>
    </form>
  )
}

/** «بخش‌ها و نام‌ها»: the card index beside the desk: sections, writers and tags, each card a form. */
export function Shelves({ data }: { data: Data }) {
  const router = useRouter()
  const [open, setOpen] = useState<{ kind: ShelfKind; row: Row | null } | null>(null)
  const { say, fail, view } = useToast()
  return (
    <div className={s.drawers}>
      {(Object.keys(KINDS) as ShelfKind[]).map((kind) => (
        <Card key={kind} as="section" className={s.drawer} aria-labelledby={`drawer-${kind}`}>
          <header>
            <h2 id={`drawer-${kind}`}>{KINDS[kind].title}</h2>
            <Button surface="staff" tile size="small" onClick={() => setOpen({ kind, row: null })}>
              + {KINDS[kind].one}
            </Button>
          </header>
          {data[kind].length ? (
            <ul>
              {(data[kind] as Row[]).map((r) => (
                <li key={r.id}>
                  <Press className={s.row} onClick={() => setOpen({ kind, row: r })}>
                    {kind === 'authors' && <Face name={r.title} photo={r.avatar?.thumb} ink="var(--abi-300)" size={36} />}
                    <span>
                      <b>{r.title}</b>
                      {(r.role || r.description) && <small>{r.role || r.description}</small>}
                    </span>
                    <i>{faNum(r.stories)} نوشته</i>
                  </Press>
                </li>
              ))}
            </ul>
          ) : (
            <Empty surface="staff" line>
              {KINDS[kind].empty}
            </Empty>
          )}
        </Card>
      ))}
      <Sheet open={open !== null} onClose={() => setOpen(null)} tone="paper" title={open?.row ? open.row.title : open ? `${KINDS[open.kind].one} تازه` : ''}>
        {open && (
          <Form
            key={`${open.kind}-${open.row?.id ?? 'new'}`}
            kind={open.kind}
            row={open.row}
            fail={fail}
            onDone={(words) => {
              setOpen(null)
              say(words)
              router.refresh()
            }}
          />
        )}
      </Sheet>
      {view}
    </div>
  )
}
