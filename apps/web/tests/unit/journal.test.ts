import { describe, expect, it } from 'vitest'
import { slugify } from '@/lib/slugify'
import { checkup, type Checkable } from '@/modules/content/checkup'
import type { Block } from '@/modules/content/deskBlocks'
import { textToBlocks } from '@/modules/content/guestText'
import { listLd } from '@/modules/content/ld'
import { headingsOf } from '@/modules/content/lexical-text'
import type { Post } from '@/payload-types'

const h2 = (text: string) => ({ type: 'heading', tag: 'h2', children: [{ type: 'text', text }] })

describe('a story’s headings', () => {
  it('get readable addresses, and two of one name stay apart', () => {
    const { list, idOf } = headingsOf({ root: { children: [h2('آب و قهوه'), { type: 'paragraph' }, h2('آب و قهوه'), h2('  '), { type: 'heading', tag: 'h3', children: [{ text: 'ریز' }] }] } })
    expect(list).toEqual([{ id: 'آب-و-قهوه', text: 'آب و قهوه' }, { id: 'آب-و-قهوه-2', text: 'آب و قهوه' }])
    expect([...idOf.values()]).toEqual(['آب-و-قهوه', 'آب-و-قهوه-2'])
  })
  it('are none in an empty story', () => expect(headingsOf(null).list).toEqual([]))
})

it('an address keeps the half-space as a dash', () => expect(slugify('نوشته\u200cای از بوشهر')).toBe('نوشته-ای-از-بوشهر'))

describe('a guest’s plain text', () => {
  it('becomes headings, quotes, lists and paragraphs', () => {
    const kinds = textToBlocks('سلام\nدوباره\n\n## تیتر\n> نقل\n- یک\n- دو\n\nپایان').map((b) => b.kind)
    expect(kinds).toEqual(['p', 'h2', 'quote', 'ul', 'p'])
  })
  it('never makes a link or markup of what a guest types', () => {
    const [p] = textToBlocks('<a href="https://x.y">x</a> https://x.y')
    expect(p).toMatchObject({ kind: 'p', runs: [{ text: '<a href="https://x.y">x</a> https://x.y' }] })
  })
})

describe('«آماده برای پیدا شدن»', () => {
  const p = (text: string, href?: string): Block => ({ key: text.slice(0, 5) + Math.random(), kind: 'p', runs: [{ text, href }] })
  const head = (text: string): Block => ({ key: text, kind: 'h2', runs: [{ text }] })
  const bare: Checkable = { title: '', excerpt: '', slug: '', seoTitle: '', seoDescription: '', hasCover: false, hasAuthor: false, tags: 0, points: [], sources: 0, blocks: [] }
  const failing = (c: Checkable) => checkup(c).filter((x) => !x.ok).map((x) => x.id)
  it('asks for everything on an empty page', () => expect(failing(bare)).toEqual(expect.arrayContaining(['title', 'desc', 'lead', 'points', 'length', 'links', 'sources', 'cover', 'byline', 'tags'])))
  it('asks for nothing more of a full story', () => {
    const full: Checkable = {
      ...bare,
      title: 'اسپرسو را چطور بخواهیم؟',
      excerpt: 'در منوی آبی اسپرسو سه نسخه دارد و فرقشان در نسبت دو دانه قهوه است: عربیکا و روبوستا.',
      slug: 'espresso',
      hasCover: true,
      hasAuthor: true,
      tags: 1,
      points: ['یک جمله', 'جمله دوم'],
      sources: 1,
      blocks: [p('جواب کوتاه همین است.'), head('یک'), p('واژه '.repeat(300), '/menu'), head('دو')],
    }
    expect(failing(full)).toEqual([])
    expect(failing({ ...full, seoTitle: 'عنوان '.repeat(20) })).toEqual(['title'])
    expect(failing({ ...full, blocks: [p('واژه '.repeat(320))] })).toEqual(['lead', 'heads', 'links'])
  })
})

it('a list page credits a guest by name and gives nothing else of the card', () => {
  const post = { id: 1, title: 'قصه', slug: 'a', publishedAt: '2026-12-01T00:00:00Z', updatedAt: '2026-12-01T00:00:00Z', member: { id: 4, name: 'سارا', phoneKey: 'secret' } } as unknown as Post
  const ld = JSON.stringify(listLd({ type: 'Blog', name: 'مجله', path: '/journal', posts: [post] }))
  expect(ld).toContain('"name":"سارا"')
  expect(ld).not.toContain('secret')
})
