'use client'

import { useState, type ReactNode } from 'react'
import { faNum } from '@/lib/persian'
import { slugify } from '@/lib/slugify'
import { checkup, SEO_DESC_MAX, SEO_TITLE_MAX, SLUG_MAX, type Checkable } from '@/modules/content/checkup'
import { Button } from '@/ui/Button'
import { Chip, ChipRow } from '@/ui/Chip'
import { CloseKey } from '@/ui/CloseKey'
import { Field, FieldLabel, Input, Textarea } from '@/ui/Field'
import { Icon } from '@/ui/Icon'
import { Toggle } from '@/ui/Toggle'
import type { Desk, Sheet } from './data'
import s from './details.module.css'

export type Extras = Pick<Sheet, 'slug' | 'points' | 'sources' | 'seoTitle' | 'seoDescription' | 'pinned' | 'notesOpen'> & { tags: (number | string)[] }
export const extrasOf = (x: Sheet | null): Extras => ({
  slug: x?.slug ?? '',
  points: x?.points ?? [],
  sources: x?.sources ?? [],
  seoTitle: x?.seoTitle ?? '',
  seoDescription: x?.seoDescription ?? '',
  pinned: x?.pinned ?? false,
  notesOpen: x?.notesOpen ?? true,
  tags: x?.tags ?? [],
})

function Part({ title, open, children }: { title: string; open?: boolean; children: ReactNode }) {
  return (
    <details className={s.part} open={open}>
      <summary>
        {title}
        <Icon name="chevronDown" size={18} stroke={2.4} />
      </summary>
      <div>{children}</div>
    </details>
  )
}

/** Everything around the words of a story: its tags, its short answers, its sources, how a search result shows it, and what it still needs to be found. */
export function StoryDetails({ facts, put, about, desk }: { facts: Extras; put: (p: Partial<Extras>) => void; about: Omit<Checkable, 'slug' | 'seoTitle' | 'seoDescription' | 'tags' | 'points' | 'sources'>; desk: Desk }) {
  const [word, setWord] = useState('')
  const slug = facts.slug || slugify(about.title)
  const checks = checkup({ ...about, slug, seoTitle: facts.seoTitle, seoDescription: facts.seoDescription, tags: facts.tags.length, points: facts.points, sources: facts.sources.filter((x) => x.title.trim() || x.url.trim()).length })
  const todo = checks.filter((c) => !c.ok)
  const nameOf = (t: number | string) => (typeof t === 'string' ? t : (desk.tags.find((x) => x.id === t)?.title ?? ''))
  const addTag = (t: number | string) => {
    const text = typeof t === 'string' ? t.trim() : ''
    const tag = text ? (desk.tags.find((x) => x.title === text)?.id ?? text) : t
    if (tag && !facts.tags.includes(tag)) put({ tags: [...facts.tags, tag] })
    setWord('')
  }
  const near = desk.tags.filter((t) => !facts.tags.includes(t.id) && (!word.trim() || t.title.includes(word.trim()))).slice(0, 8)

  return (
    <>
      <section className={s.ready} aria-label="آماده برای پیدا شدن">
        <p className={s.score}>
          <b>
            {faNum(checks.length - todo.length)} از {faNum(checks.length)}
          </b>
          آماده برای پیدا شدن در گوگل و هوش مصنوعی
        </p>
        <span className={s.gauge} aria-hidden="true">
          {checks.map((c) => (
            <i key={c.id} data-ok={c.ok || undefined} />
          ))}
        </span>
        {todo.length > 0 ? (
          <ul>
            {todo.slice(0, 4).map((c) => (
              <li key={c.id}>{c.words}</li>
            ))}
          </ul>
        ) : (
          <p>چیزی کم ندارد.</p>
        )}
      </section>

      <Part title="در یک نگاه و منبع‌ها" open>
        <Field surface="staff" label="در یک نگاه" hint="هر خط یک جمله کامل، تا پنج جمله. بالای نوشته می‌آید و دستیارهای هوش مصنوعی همین‌ها را نقل می‌کنند.">
          {(wire) => <Textarea surface="staff" {...wire} rows={5} value={facts.points.join('\n')} onChange={(e) => put({ points: e.target.value.split('\n').slice(0, 5) })} />}
        </Field>
        <Field surface="staff">
          <FieldLabel surface="staff">منبع‌ها</FieldLabel>
          {facts.sources.map((x, n) => {
            const change = (p: Partial<typeof x>) => put({ sources: facts.sources.map((y, k) => (k === n ? { ...y, ...p } : y)) })
            return (
              <span key={n} className={s.source}>
                <Input surface="staff" value={x.title} maxLength={160} placeholder="نام منبع" aria-label={`نام منبع ${faNum(n + 1)}`} onChange={(e) => change({ title: e.target.value })} />
                <CloseKey variant="bare" small label={`برداشتن منبع ${faNum(n + 1)}`} onClick={() => put({ sources: facts.sources.filter((_, k) => k !== n) })} />
                <Input surface="staff" dir="ltr" inputMode="url" value={x.url} maxLength={500} placeholder="https://" aria-label={`نشانی منبع ${faNum(n + 1)}`} onChange={(e) => change({ url: e.target.value })} />
              </span>
            )
          })}
          {facts.sources.length < 12 && (
            <Button surface="staff" variant="ghost" onClick={() => put({ sources: [...facts.sources, { title: '', url: '' }] })}>
              یک منبع دیگر
            </Button>
          )}
        </Field>
      </Part>

      <Part title="برچسب‌ها" open>
        {facts.tags.length > 0 && (
          <ChipRow wrap label="برچسب‌های این نوشته">
            {facts.tags.map((t) => (
              <Chip surface="staff" on key={t} aria-label={`برداشتن برچسب ${nameOf(t)}`} onClick={() => put({ tags: facts.tags.filter((x) => x !== t) })}>
                {nameOf(t)}
              </Chip>
            ))}
          </ChipRow>
        )}
        <Field surface="staff" label="برچسب تازه" hint="بنویس و «اضافه کن» را بزن؛ سه تا کافی است.">
          {(wire) => (
            <span className={s.add}>
              <Input
                surface="staff"
                {...wire}
                value={word}
                maxLength={40}
                onChange={(e) => setWord(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key !== 'Enter') return
                  e.preventDefault()
                  addTag(word)
                }}
              />
              <Button surface="staff" variant="navy" disabled={!word.trim()} onClick={() => addTag(word)}>
                اضافه کن
              </Button>
            </span>
          )}
        </Field>
        {near.length > 0 && (
          <ChipRow wrap label="برچسب‌های آماده">
            {near.map((t) => (
              <Chip surface="staff" key={t.id} onClick={() => addTag(t.id)}>
                {t.title}
              </Chip>
            ))}
          </ChipRow>
        )}
      </Part>

      <Part title="در نتیجه‌های گوگل">
        <div className={s.result} aria-label="پیش‌نمایش در گوگل">
          <small dir="ltr">abicafe.com › journal › {slug.slice(0, 40)}</small>
          <b>{facts.seoTitle || about.title || 'عنوان نوشته'}</b>
          <p>{facts.seoDescription || about.excerpt || 'چکیده نوشته اینجا می‌آید.'}</p>
        </div>
        <Field surface="staff" label="عنوان برای گوگل" hint="خالی بماند، خود عنوان می‌رود." count={[facts.seoTitle.length, SEO_TITLE_MAX]}>
          {(wire) => <Input surface="staff" {...wire} value={facts.seoTitle} maxLength={100} onChange={(e) => put({ seoTitle: e.target.value })} />}
        </Field>
        <Field surface="staff" label="توضیح برای گوگل" hint="خالی بماند، چکیده می‌رود." count={[facts.seoDescription.length, SEO_DESC_MAX]}>
          {(wire) => <Textarea surface="staff" {...wire} rows={3} value={facts.seoDescription} maxLength={320} onChange={(e) => put({ seoDescription: e.target.value })} />}
        </Field>
        <Field surface="staff" label="نشانی" hint="کوتاه، با خط تیره. بعد از انتشار عوضش نکن؛ پیوندهای قبلی می‌شکنند." count={[facts.slug.length, SLUG_MAX]}>
          {(wire) => <Input surface="staff" dir="auto" {...wire} value={facts.slug} placeholder={slug} maxLength={80} onChange={(e) => put({ slug: e.target.value })} onBlur={() => put({ slug: slugify(facts.slug) })} />}
        </Field>
      </Part>

      <Toggle tone="paper" on={facts.pinned} onChange={(pinned) => put({ pinned })} label="قاب بزرگ مجله" hint="بالای مجله، بزرگ‌تر از بقیه" />
      <Toggle tone="paper" on={facts.notesOpen} onChange={(notesOpen) => put({ notesOpen })} label="دفتر یادبود باز است" hint={facts.notesOpen ? 'مهمان‌ها می‌توانند یادداشت بگذارند' : 'یادداشت تازه نمی‌گیرد'} />
    </>
  )
}
