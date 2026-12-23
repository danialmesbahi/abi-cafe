import { describe, expect, it } from 'vitest'
import { aggregateSurvey, responsesToCsv } from '@/modules/surveys/results'
import { askFacts, askMinutes } from '@/modules/surveys/askTime'
import { toQuestionShapes, type StoredQuestion } from '@/modules/surveys/shape'
import { cafeJsonLd } from '@/lib/jsonld'
import { lexicalToPlainText } from '@/modules/content/lexical-text'
import { parseEmbed } from '@/modules/content/components/Embed'
import type { SiteSetting } from '@/payload-types'

const stored: StoredQuestion[] = [
  { id: 'a', blockType: 'single', prompt: 'چطور آشنا شدی؟', options: [{ value: 'ig', label: 'اینستاگرام' }, { value: 'fr', label: 'دوستان' }] },
  { id: 'b', blockType: 'rating', prompt: 'امتیاز', max: 5 },
  { id: 'c', blockType: 'text', prompt: 'پیشنهاد' },
  { id: 'd', blockType: 'mood', prompt: 'حال' },
]
const rows = [
  { id: 1, createdAt: new Date().toISOString(), answers: { a: 'ig', b: 5, c: 'موسیقی زنده', d: 'calm' }, source: 'qr:t1' },
  { id: 2, createdAt: new Date().toISOString(), answers: { a: 'ig', b: 4 }, source: 'web' },
  { id: 3, createdAt: new Date(Date.now() - 30 * 864e5).toISOString(), answers: { a: 'fr', b: 3, c: '=HYPERLINK("x")' }, source: 'web' },
]

describe('how long a survey says it takes', () => {
  const q = (type: string, required = false) => ({ type, required })
  it('never promises less than a minute, and grows with written answers', () => {
    expect(askMinutes([q('mood', true)])).toBe(1)
    expect(askMinutes([q('text', true), q('text', true), q('text', true), q('voice', true)])).toBe(2)
  })
  it('counts an optional written answer as mostly passed over', () => {
    expect(askMinutes(Array(4).fill(q('text')))).toBeLessThan(askMinutes(Array(4).fill(q('text', true))))
  })
  it('says it in one line, in Persian digits', () => {
    expect(askFacts([q('mood', true), q('rating', true), q('single')])).toBe('۳ پرسش • حدود ۱ دقیقه')
  })
})

describe('survey aggregation', () => {
  const r = aggregateSurvey(toQuestionShapes(stored), stored, rows)
  it('counts totals, recency and sources', () => {
    expect(r.total).toBe(3)
    expect(r.last7Days).toBe(2)
    expect(r.bySource).toEqual([
      { source: 'web', count: 2 },
      { source: 'qr:t1', count: 1 },
    ])
  })
  it('aggregates choices with labels', () => {
    const q = r.questions.find((x) => x.id === 'a')!
    expect('counts' in q && q.counts).toEqual([
      { value: 'ig', label: 'اینستاگرام', count: 2 },
      { value: 'fr', label: 'دوستان', count: 1 },
    ])
  })
  it('averages ratings with a full distribution', () => {
    const q = r.questions.find((x) => x.id === 'b')!
    expect('average' in q && q.average).toBe(4)
    expect('distribution' in q && q.distribution.map((d) => d.count)).toEqual([0, 0, 1, 1, 1])
  })
  it('mood questions default to the six moods', () => {
    const q = r.questions.find((x) => x.id === 'd')!
    expect('counts' in q && q.counts.length).toBe(6)
  })
  it('CSV neutralises spreadsheet formula injection', () => {
    const csv = responsesToCsv(stored, rows)
    expect(csv).toContain(`'=HYPERLINK`)
    expect(csv.split('\r\n')).toHaveLength(4)
  })
})

describe('structured data honesty', () => {
  it('omits facts that were never entered', () => {
    const ld = cafeJsonLd({ id: 1, name: 'کافه آبی', city: 'بوشهر', instagram: 'abicafeart' } as SiteSetting)
    expect(ld['@type']).toBe('CafeOrCoffeeShop')
    expect(ld.telephone).toBeUndefined()
    expect(ld.geo).toBeUndefined()
    expect(ld.openingHoursSpecification).toBeUndefined()
    expect(ld.address.addressLocality).toBe('بوشهر')
    expect(ld.sameAs).toEqual(['https://www.instagram.com/abicafeart/'])
  })
})

describe('content helpers', () => {
  it('flattens lexical to plain text including pull quotes', () => {
    const text = lexicalToPlainText({
      root: { children: [{ type: 'paragraph', children: [{ text: 'سلام' }] }, { type: 'block', fields: { quote: 'نقل‌قول' } }] },
    })
    expect(text).toContain('سلام')
    expect(text).toContain('نقل‌قول')
  })
  it('parses privacy-friendly embeds', () => {
    expect(parseEmbed('https://www.youtube.com/watch?v=dQw4w9WgXcQ')).toMatchObject({ kind: 'youtube', src: expect.stringContaining('youtube-nocookie.com/embed/dQw4w9WgXcQ') })
    expect(parseEmbed('https://www.aparat.com/v/abc123')).toMatchObject({ kind: 'aparat' })
    expect(parseEmbed('https://evil.example/x')).toBeNull()
  })
})
