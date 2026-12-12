import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { cafeJsonLd, websiteJsonLd } from '@/lib/jsonld'
import { INDEXNOW_KEY } from '@/lib/indexnow'
import { clip, shareCard } from '@/lib/seo'
import { itemsInText, mentions } from '@/modules/content/mentions'
import { menuHighlights } from '@/modules/menu/highlights'
import type { MenuCategoryVM, MenuItemVM } from '@/modules/menu/queries'
import type { SiteSetting } from '@/payload-types'

const item = (title: string, extra: Partial<MenuItemVM> = {}) => ({ slug: title, title, tags: [], ...extra }) as unknown as MenuItemVM
const cat = (title: string, items: MenuItemVM[], meal: MenuCategoryVM['meal'] = 'always') => ({ title, items, meal }) as unknown as MenuCategoryVM

describe('menu and journal mentions', () => {
  it('finds a menu name as a whole Persian word only', () => {
    expect(mentions('امروز یک لته خوردیم.', 'لته')).toBe(true)
    expect(mentions('لته‌ات سرد شد', 'لته')).toBe(true) // after a ZWNJ the word has ended
    expect(mentions('فلته', 'لته')).toBe(false)
    expect(mentions('چای کرک، طعم جنوب', 'چای کرک')).toBe(true)
  })

  it('lists the longer name, not its shorter part twice', () => {
    const items = [item('لته'), item('آیس لته'), item('موکا')]
    expect(itemsInText('یک آیس لته برای ظهر', items).map((i) => i.title)).toEqual(['آیس لته'])
    expect(itemsInText('موکا یا لته؟', items).map((i) => i.title).sort()).toEqual(['لته', 'موکا'])
  })
})

describe('search wording comes from the menu itself', () => {
  it('names coffee, the Bushehri drink and the meals that exist', () => {
    const cats = [cat('بار گرم بر پایه قهوه', [item('اسپرسو')]), cat('بار گرم', [item('چای کرک', { tags: ['local'] })]), cat('صبحانه آبی', [item('املت')], 'breakfast'), cat('شام', [], 'dinner')]
    expect(menuHighlights(cats)).toEqual(['قهوه', 'چای کرک', 'صبحانه'])
  })
  it('says nothing it cannot back', () => {
    expect(menuHighlights([cat('شربت', [item('لیموناد')])])).toEqual([])
  })
})

describe('seo helpers', () => {
  it('clips at a word', () => {
    expect(clip('کوتاه')).toBe('کوتاه')
    const long = 'کافه آبی '.repeat(40)
    const c = clip(long, 50)
    expect(c.length).toBeLessThanOrEqual(50)
    expect(c.endsWith('…')).toBe(true)
    expect(c).not.toMatch(/\s…$/)
  })
  it('share cards live under /card', () => {
    expect(shareCard('/menu', 'منو').url).toBe('/card/menu.png')
    expect(shareCard('/journal/x', 'x').url).toBe('/card/journal/x.png')
  })
  it('price range and a raster logo on the café', () => {
    const ld = cafeJsonLd({ id: 1, name: 'کافه آبی' } as SiteSetting, { priceRange: '۵۰٬۰۰۰ تا ۹۰٬۰۰۰ تومان' })
    expect(ld.priceRange).toContain('تومان')
    expect(ld.logo.url).toMatch(/\.png$/)
    expect(cafeJsonLd({ id: 1, name: 'کافه آبی' } as SiteSetting).priceRange).toBeUndefined()
  })
  it('keeps the café apart from the «کافه آبی» in Shiraz', () => {
    const site = { id: 1, name: 'کافه آبی', latinName: 'Cafe Abi' } as SiteSetting
    const ld = cafeJsonLd(site)
    expect(ld.alternateName).toContain('کافه آبی بوشهر')
    expect(ld.alternateName).toContain('کافه ابی بوشهر') // typed without the hat
    expect(new Set(ld.alternateName).size).toBe(ld.alternateName.length)
    expect(ld.disambiguatingDescription).toContain('شیراز')
    expect(websiteJsonLd(site).alternateName).toContain('Cafe Abi Bushehr')
    // the site name answers every way people type it: no hat, and Latin
    const web = websiteJsonLd(site).alternateName
    for (const n of ['کافه ابی', 'Abi Cafe', 'abicafe']) expect(web).toContain(n)
    expect(new Set(web).size).toBe(web.length)
  })
  it('serves the IndexNow key at /<key>.txt', () => {
    expect(INDEXNOW_KEY).toMatch(/^[a-f0-9]{32}$/)
    expect(readFileSync(join(__dirname, '../../public', `${INDEXNOW_KEY}.txt`), 'utf8')).toBe(INDEXNOW_KEY)
  })
})

describe('share-card Persian', async () => {
  const { shapeFa, visualWord } = await import('@/app/card/shape')
  const cp = (s: string) => [...s].map((c) => c.codePointAt(0)!.toString(16))
  it('joins letters into their shapes', () => {
    // ب initial, ا final; «را»: ر isolated, ا isolated (ر never joins forward)
    expect(cp(shapeFa('با'))).toEqual(['fe91', 'fe8e'])
    expect(cp(shapeFa('را'))).toEqual(['fead', 'fe8d'])
    expect(cp(shapeFa('لا'))).toEqual(['fefb'])
  })
  it('the non-joiner keeps «قهوه‌ات» apart', () => {
    expect(cp(shapeFa('هات'))).toEqual(['feeb', 'fe8e', 'fe95'])
    expect(cp(shapeFa('ه‌ات'))).toEqual(['fee9', 'fe8d', 'fe95'])
  })
  it('writes a word as seen, numbers kept in order, nothing left for the renderer to reorder', () => {
    expect(cp(visualWord('با'))).toEqual(['fe8e', 'fe91'])
    const v = visualWord('(۱۴۰۵)')
    expect(v.startsWith('(')).toBe(true)
    expect(/[؀-ۿ]/.test(visualWord('روبوستا؟ ۱۴۰۵،'))).toBe(false)
  })
})
