'use client'

/* eslint-disable @next/next/no-img-element */
import { useEffect, useMemo, useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { normalizeFa } from '@/lib/persian'
import { Emblem } from '@/ui/Emblem'
import { DIET_TAGS, EMBLEMS, INGREDIENTS, INKS, MEALS, type Emblem as EmblemKey, type Ingredient } from '@/modules/menu/constants'
import type { MenuItemVM } from '@/modules/menu/queries'
import { ItemCard } from '@/modules/menu/components/ItemCard'
import { seasonAutoLabel, seasonPhase, toSeasonVM } from '@/modules/menu/season'
import { tehranDate } from '@/lib/tehran'
import { CupDiagram, Steam, TasteMeter } from '@/modules/menu/components/CupArt'
import menuStyles from '@/modules/menu/components/menu.module.css'
import { PicturePicker } from '../Picture'
import { SeasonPicker } from './SeasonPicker'
import { Shelves } from './Shelves'
import { Sheet, faMoney, faNum, useToast } from '../kit'
import kit from '../rooms.module.css'
import { deleteCategoryAction, deleteItemAction, reorderCategoriesAction, reorderItemsAction, saveCategoryAction, saveItemAction } from './actions'
import type { Desk, DeskCategory, DeskItem, DeskShelf } from './data'
import styles from './menudesk.module.css'

/** the site's own category inks (menu/constants.ts), so the room shows what guests will see */
const INK_HEX: Record<string, string> = Object.fromEntries(INKS.map((i) => [i.value, i.hex]))
const ING = Object.fromEntries(INGREDIENTS.map((i) => [i.value, i])) as Record<string, (typeof INGREDIENTS)[number]>
const STATUS = [
  { v: 'available', label: 'روی منو', hint: 'مهمان‌ها می‌بینند و سفارش می‌دهند' },
  { v: 'soldOut', label: 'فعلاً تمام', hint: 'دیده می‌شود ولی «تمام شد» می‌خورد، تا وقتی برگردانی' },
  { v: 'hidden', label: 'پنهان', hint: 'از منو برداشته می‌شود؛ اینجا می‌ماند' },
] as const

const blank = (category: number): DeskItem => ({
  id: 0,
  slug: '',
  title: '',
  latinName: '',
  description: '',
  category,
  price: null,
  priceNote: '',
  variants: [],
  choices: [],
  ingredients: [],
  image: null,
  strength: null,
  sweetness: null,
  layers: [],
  status: 'available',
  isSpecial: false,
  isRecommended: false,
  isNew: true,
  specialNote: '',
  tags: [],
  sortOrder: 9999,
  seasonal: false,
  seasonStart: '',
  seasonEnd: '',
  seasonLabel: '',
  seasonNote: '',
})

/** The guest's own view of an item, built from whatever is on the desk right now. */
function toVM(d: DeskItem, shelves: DeskShelf[], today: string): MenuItemVM {
  return {
    id: String(d.id),
    slug: d.slug || 'preview',
    title: d.title || 'نام آیتم',
    latinName: d.latinName || undefined,
    description: d.description || undefined,
    price: d.price,
    priceNote: d.priceNote || undefined,
    variants: d.variants.map((v) => ({ label: v.label, price: v.price })),
    choices: shelves
      .filter((s) => d.choices.includes(s.id))
      .map((s) => ({ name: s.name, options: s.options.map((o) => ({ label: o.label, extra: o.extra, out: o.outOn === today })) })),
    ingredients: d.ingredients,
    tags: d.tags as MenuItemVM['tags'],
    status: d.status === 'soldOut' ? 'soldOut' : 'available',
    isSpecial: d.isSpecial,
    isRecommended: d.isRecommended,
    isNew: d.isNew,
    specialNote: d.specialNote || undefined,
    image: d.image ? { src: d.image.src, thumb: d.image.thumb, alt: d.image.alt, width: d.image.width, height: d.image.height } : undefined,
    categorySlug: String(d.category),
    strength: d.strength,
    sweetness: d.sweetness,
    layers: d.layers as MenuItemVM['layers'],
    temp: d.tags.includes('cold') ? 'cold' : d.tags.includes('hot') ? 'hot' : null,
    season: d.seasonal && d.seasonStart && d.seasonEnd ? toSeasonVM(d) : undefined,
  }
}

/**
 * «میز کار منو»: the categories are the café's stamps along the top; the items are the cards
 * guests see, laid out on the desk in their order. Open one and you edit it with the guest's
 * view beside you: the card, the drink on its stage, the cup filling layer by layer.
 */
export function MenuDesk({ desk }: { desk: Desk }) {
  const router = useRouter()
  const [cats, setCats] = useState(desk.categories)
  const [items, setItems] = useState(desk.items)
  const [shelves, setShelves] = useState(desk.shelves)
  const [shelving, setShelving] = useState(false)
  const [catId, setCatId] = useState<number | null>(desk.categories[0]?.id ?? null)
  const [editing, setEditing] = useState<DeskItem | null>(null)
  const today = tehranDate()
  const [catEditing, setCatEditing] = useState<DeskCategory | 'new' | null>(null)
  const [arranging, setArranging] = useState(false)
  const [q, setQ] = useState('')
  const [, start] = useTransition()
  const toast = useToast()
  // after a save the server's copy (real ids for new variants, slugs) replaces the desk's
  useEffect(() => {
    setItems(desk.items)
    setCats(desk.categories)
    setShelves(desk.shelves)
  }, [desk])

  const cat = cats.find((c) => c.id === catId) ?? null
  const needle = normalizeFa(q)
  const inCat = useMemo(
    () => items.filter((i) => (needle ? normalizeFa(`${i.title} ${i.latinName}`).includes(needle) : i.category === catId)).sort((a, b) => a.sortOrder - b.sortOrder),
    [items, catId, needle],
  )
  const emblemOf = (id: number) => (cats.find((c) => c.id === id)?.emblem ?? 'cup') as EmblemKey

  function moveItem(id: number, dir: -1 | 1) {
    const list = [...inCat]
    const i = list.findIndex((x) => x.id === id)
    const j = i + dir
    if (j < 0 || j >= list.length) return
    ;[list[i], list[j]] = [list[j]!, list[i]!]
    const order = new Map(list.map((x, n) => [x.id, (n + 1) * 10]))
    setItems((all) => all.map((x) => (order.has(x.id) ? { ...x, sortOrder: order.get(x.id)! } : x)))
    start(async () => {
      const r = await reorderItemsAction(list.map((x) => x.id))
      if (!r.ok) toast.fail(r.error)
    })
  }
  function moveCat(id: number, dir: -1 | 1) {
    const list = [...cats]
    const i = list.findIndex((x) => x.id === id)
    const j = i + dir
    if (j < 0 || j >= list.length) return
    ;[list[i], list[j]] = [list[j]!, list[i]!]
    setCats(list)
    start(async () => {
      const r = await reorderCategoriesAction(list.map((x) => x.id))
      if (!r.ok) toast.fail(r.error)
    })
  }

  return (
    <>
      {/* the stamps: one per category */}
      <div className={styles.railWrap}>
        <ul className={styles.rail} aria-label="دسته‌ها">
          {cats.map((c, n) => {
            const count = items.filter((i) => i.category === c.id).length
            return (
              <li key={c.id}>
                <button
                  type="button"
                  aria-pressed={c.id === catId && !needle}
                  className={styles.stamp}
                  data-hidden={!c.visible || undefined}
                  style={{ '--ink': INK_HEX[c.ink] ?? INK_HEX.clay, '--tilt': `${[-3, 2, -1.5, 3, -2.5][n % 5]}deg` } as React.CSSProperties}
                  onClick={() => (setCatId(c.id), setQ(''))}
                >
                  <span className={styles.stampArt}>
                    <Emblem name={c.emblem as EmblemKey} size={46} />
                  </span>
                  <span className={styles.stampName}>{c.title}</span>
                  <span className={styles.stampCount}>
                    {c.visible ? `${c.meal && c.meal !== 'always' ? `${MEALS.find((m) => m.value === c.meal)?.label} • ` : ''}${faNum(count)} آیتم` : 'پنهان'}
                  </span>
                </button>
                {arranging && c.id === catId && (
                  <span className={styles.catMove}>
                    <button type="button" onClick={() => moveCat(c.id, -1)} aria-label="دسته یک خانه جلوتر">
                      →
                    </button>
                    <button type="button" onClick={() => moveCat(c.id, 1)} aria-label="دسته یک خانه عقب‌تر">
                      ←
                    </button>
                  </span>
                )}
              </li>
            )
          })}
          <li>
            <button type="button" className={`${styles.stamp} ${styles.newStamp}`} onClick={() => setCatEditing('new')}>
              <span className={styles.stampArt} aria-hidden="true">
                +
              </span>
              <span className={styles.stampName}>دسته‌ی تازه</span>
            </button>
          </li>
        </ul>
      </div>

      <div className={styles.bar}>
        <label className={styles.search}>
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <circle cx="11" cy="11" r="6.5" />
            <path d="m16 16 4.5 4.5" />
          </svg>
          <span className="sr-only">جستجو در همه‌ی منو</span>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="جستجو در همه‌ی منو" />
        </label>
        <button type="button" className={styles.arrange} aria-pressed={arranging} onClick={() => setArranging((a) => !a)}>
          {arranging ? 'چیدمان تمام شد' : 'چیدن ترتیب'}
        </button>
        <button type="button" className={styles.arrange} aria-haspopup="dialog" onClick={() => setShelving(true)}>
          قفسه انتخاب‌ها
        </button>
      </div>

      {cat && !needle && (
        <div className={styles.catHead} style={{ '--ink': INK_HEX[cat.ink] } as React.CSSProperties}>
          <div>
            <h2 className={styles.catTitle}>{cat.title}</h2>
            {cat.intro && <p className={styles.catIntro}>{cat.intro}</p>}
            {!cat.visible && <p className={styles.catHidden}>این دسته الان روی منوی مهمان‌ها نیست.</p>}
          </div>
          <button type="button" className={kit.btnCream} onClick={() => setCatEditing(cat)}>
            ویرایش دسته
          </button>
        </div>
      )}

      <ul className={styles.cards}>
        {inCat.map((i, n) => (
          <li key={i.id} className={styles.cardLi}>
            <button type="button" className={styles.card} onClick={() => setEditing(i)} data-status={i.status}>
              <span className={styles.cardArt}>{i.image ? <img src={i.image.thumb} alt="" loading="lazy" /> : <Emblem name={emblemOf(i.category)} size={56} />}</span>
              <span className={styles.cardName}>{i.title}</span>
              <span className={styles.cardPrice}>{i.price === null ? (i.variants.length ? `${faNum(i.variants.length)} نسخه` : 'بی‌قیمت') : `${faMoney(i.price)} تومان`}</span>
              <span className={styles.badges}>
                {i.status === 'hidden' && <em data-k="hidden">پنهان</em>}
                {i.status === 'soldOut' && <em data-k="out">فعلاً تمام</em>}
                {i.isSpecial && <em data-k="special">ویژه</em>}
                {i.isRecommended && <em data-k="pick">پیشنهاد باریستا</em>}
                {i.isNew && <em data-k="new">تازه</em>}
                {i.seasonal && i.seasonStart && i.seasonEnd && (
                  <em data-k="season" data-phase={seasonPhase(i, today)}>
                    {(i.seasonLabel || seasonAutoLabel(i.seasonStart, i.seasonEnd)).replace(/^فقط /, '')}
                    {seasonPhase(i, today) === 'soon' ? '، به‌زودی' : seasonPhase(i, today) === 'over' ? '، تمام شد' : ''}
                  </em>
                )}
              </span>
            </button>
            {arranging && !needle && (
              <span className={styles.move}>
                <button type="button" onClick={() => moveItem(i.id, -1)} disabled={n === 0} aria-label={`«${i.title}» یک خانه بالاتر`}>
                  ↑
                </button>
                <button type="button" onClick={() => moveItem(i.id, 1)} disabled={n === inCat.length - 1} aria-label={`«${i.title}» یک خانه پایین‌تر`}>
                  ↓
                </button>
              </span>
            )}
          </li>
        ))}
        {cat && !needle && (
          <li className={styles.cardLi}>
            <button type="button" className={`${styles.card} ${styles.newCard}`} onClick={() => setEditing(blank(cat.id))}>
              <span className={styles.plus} aria-hidden="true">
                +
              </span>
              <span className={styles.cardName}>آیتم تازه در «{cat.title}»</span>
            </button>
          </li>
        )}
      </ul>
      {needle && !inCat.length && <p className={kit.empty}>چیزی با این نام روی منو نیست.</p>}

      <ItemEditor
        item={editing}
        categories={cats}
        shelves={shelves}
        onShelves={() => setShelving(true)}
        canPrices={desk.canPrices}
        showPrices={desk.showPrices}
        onClose={() => setEditing(null)}
        onSaved={(saved, isNew) => {
          setItems((all) => (isNew ? [...all, saved] : all.map((x) => (x.id === saved.id ? saved : x))))
          if (saved.category !== catId && !needle) setCatId(saved.category)
          setEditing(null)
          toast.say(isNew ? `«${saved.title}» به منو اضافه شد.` : `«${saved.title}» ذخیره شد؛ منوی مهمان‌ها همین حالا عوض شد.`)
          router.refresh()
        }}
        onDeleted={(id, title) => {
          setItems((all) => all.filter((x) => x.id !== id))
          setEditing(null)
          toast.say(`«${title}» از منو حذف شد.`)
        }}
        onError={toast.fail}
      />
      <Shelves
        open={shelving}
        shelves={shelves}
        canPrices={desk.canPrices}
        onClose={() => setShelving(false)}
        onChange={(next) => {
          setShelves(next)
          // a shelf taken away leaves every drink that had it
          setItems((all) => all.map((i) => ({ ...i, choices: i.choices.filter((id) => next.some((s) => s.id === id)) })))
          router.refresh()
        }}
        onSay={toast.say}
        onError={toast.fail}
      />
      <CategoryEditor
        category={catEditing}
        count={catEditing && catEditing !== 'new' ? items.filter((i) => i.category === catEditing.id).length : 0}
        onClose={() => setCatEditing(null)}
        onSaved={(c, isNew) => {
          // a meal's hours are shared: the other categories of the same meal take them too
          setCats((all) =>
            (isNew ? [...all, c] : all.map((x) => (x.id === c.id ? c : x))).map((x) => (c.meal !== 'always' && x.meal === c.meal && x.id !== c.id ? { ...x, servedFrom: c.servedFrom, servedTo: c.servedTo } : x)),
          )
          setCatId(c.id)
          setCatEditing(null)
          toast.say(isNew ? `دسته‌ی «${c.title}» ساخته شد.` : `دسته‌ی «${c.title}» ذخیره شد.`)
        }}
        onDeleted={(id, title) => {
          setCats((all) => all.filter((x) => x.id !== id))
          setCatId((cur) => (cur === id ? (cats.find((x) => x.id !== id)?.id ?? null) : cur))
          setCatEditing(null)
          toast.say(`دسته‌ی «${title}» حذف شد.`)
        }}
        onError={toast.fail}
      />
      {toast.view}
    </>
  )
}

/* ------------------------------------------------------------------ the item, with the guest's view beside it */

type Tab = 'words' | 'price' | 'picture' | 'taste' | 'show' | 'season'
const TABS: { id: Tab; label: string }[] = [
  { id: 'words', label: 'نام و توضیح' },
  { id: 'price', label: 'قیمت و نسخه' },
  { id: 'picture', label: 'تصویر' },
  { id: 'taste', label: 'طعم و فنجان' },
  { id: 'show', label: 'روی منو' },
  { id: 'season', label: 'فصلی' },
]

function ItemEditor({
  item,
  categories,
  shelves,
  onShelves,
  canPrices,
  showPrices,
  onClose,
  onSaved,
  onDeleted,
  onError,
}: {
  item: DeskItem | null
  categories: DeskCategory[]
  shelves: DeskShelf[]
  onShelves: () => void
  canPrices: boolean
  showPrices: boolean
  onClose: () => void
  onSaved: (i: DeskItem, isNew: boolean) => void
  onDeleted: (id: number, title: string) => void
  onError: (t: string) => void
}) {
  const [d, setD] = useState<DeskItem | null>(item)
  const [tab, setTab] = useState<Tab>('words')
  const [peek, setPeek] = useState(false)
  const [sure, setSure] = useState(false)
  const [busy, start] = useTransition()
  const [last, setLast] = useState<DeskItem | null>(null)
  if (item !== last) {
    setLast(item)
    setD(item)
    setTab('words')
    setPeek(false)
    setSure(false)
  }
  const isNew = Boolean(item && item.id === 0)
  const set = <K extends keyof DeskItem>(k: K, v: DeskItem[K]) => setD((x) => (x ? { ...x, [k]: v } : x))
  const priceLocked = !canPrices && !isNew
  const category = categories.find((c) => c.id === d?.category)

  function save() {
    if (!d) return
    start(async () => {
      const r = await saveItemAction(isNew ? null : d.id, {
        title: d.title,
        latinName: d.latinName,
        description: d.description,
        category: d.category,
        price: d.price,
        priceNote: d.priceNote,
        variants: d.variants.map((v) => ({ id: v.id, label: v.label, price: v.price })),
        choices: d.choices.filter((id) => shelves.some((s) => s.id === id)),
        ingredients: d.ingredients,
        image: d.image?.id ?? null,
        strength: d.strength,
        sweetness: d.sweetness,
        layers: d.layers as { ingredient: Ingredient; share: number }[],
        status: d.status,
        isSpecial: d.isSpecial,
        isRecommended: d.isRecommended,
        isNew: d.isNew,
        specialNote: d.specialNote,
        tags: d.tags as never,
        seasonal: d.seasonal,
        seasonStart: d.seasonStart,
        seasonEnd: d.seasonEnd,
        seasonLabel: d.seasonLabel,
        seasonNote: d.seasonNote,
      })
      if (!r.ok) return onError(r.error)
      onSaved({ ...d, id: r.id }, isNew)
    })
  }
  function remove() {
    if (!d) return
    start(async () => {
      const r = await deleteItemAction(d.id)
      if (!r.ok) return onError(r.error)
      onDeleted(d.id, d.title)
    })
  }

  const vm = d ? toVM(d, shelves, tehranDate()) : null
  const preview = vm && category && (
    <div className={styles.preview} data-peek={peek || undefined}>
      <p className={styles.previewLabel}>مهمان این را می‌بیند</p>
      <ul className={menuStyles.grid} style={{ gridTemplateColumns: 'minmax(0, 220px)', justifyContent: 'center', padding: 0 }}>
        <ItemCard item={vm} emblem={category.emblem as EmblemKey} showPrices={showPrices} onOpen={() => undefined} onAdd={() => undefined} />
      </ul>
      <div className={styles.miniStage}>
        <div className={menuStyles.stage} data-temp={vm.temp ?? undefined} style={{ borderRadius: 22 }}>
          <div className={menuStyles.stageArt}>
            {vm.temp === 'hot' && <Steam />}
            {vm.image ? <img src={vm.image.src} alt="" className={menuStyles.stageImg} /> : <span className={menuStyles.stageEmblem}>{<Emblem name={category.emblem as EmblemKey} size={110} />}</span>}
          </div>
          {vm.isSpecial && <span className={`rubber ${menuStyles.stageRubber}`}>ویژه امروز</span>}
        </div>
        <div className={styles.miniText}>
          <h3 className={styles.miniTitle}>{vm.title}</h3>
          {vm.latinName && <p className={styles.miniLatin}>{vm.latinName}</p>}
          {vm.specialNote && (vm.isSpecial || vm.isRecommended) && <p className={styles.miniNote}>«{vm.specialNote}»</p>}
          {vm.description && <p className={styles.miniDesc}>{vm.description}</p>}
          <TasteMeter strength={vm.strength} sweetness={vm.sweetness} />
          {vm.layers.length > 0 && <CupDiagram layers={vm.layers} />}
        </div>
      </div>
    </div>
  )

  return (
    <Sheet open={Boolean(item)} onClose={onClose} title={isNew ? 'آیتم تازه' : d?.title || 'آیتم'} wide>
      {d && (
        <div className={styles.editor}>
          <div className={styles.form}>
            <div className={styles.tabs} role="tablist" aria-label="بخش‌ها">
              {TABS.map((t) => (
                <button key={t.id} type="button" role="tab" aria-selected={tab === t.id} className={styles.tab} onClick={() => setTab(t.id)}>
                  {t.label}
                </button>
              ))}
            </div>

            {tab === 'words' && (
              <div className={styles.pane}>
                <label className={kit.field}>
                  <span className={kit.label}>نام</span>
                  <input className={kit.input} value={d.title} maxLength={80} onChange={(e) => set('title', e.target.value)} placeholder="مثلاً لته زعفرانی" autoFocus={isNew} />
                </label>
                <label className={kit.field}>
                  <span className={kit.label}>نام لاتین (اختیاری)</span>
                  <input className={kit.input} dir="ltr" value={d.latinName} maxLength={80} onChange={(e) => set('latinName', e.target.value)} placeholder="Saffron Latte" />
                </label>
                <label className={kit.field}>
                  <span className={kit.label}>توضیح</span>
                  <textarea className={kit.textarea} value={d.description} maxLength={400} onChange={(e) => set('description', e.target.value)} placeholder="چند کلمه که مهمان را وسوسه کند." />
                  <span className={kit.counter}>{faNum(d.description.length)} / ۴۰۰</span>
                </label>
                <label className={kit.field}>
                  <span className={kit.label}>دسته</span>
                  <select className={kit.select} value={d.category} onChange={(e) => set('category', Number(e.target.value))}>
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.title}
                      </option>
                    ))}
                  </select>
                </label>
                <div className={kit.field}>
                  <span className={kit.label}>ترکیبات</span>
                  <Words values={d.ingredients} onChange={(v) => set('ingredients', v)} placeholder="مثلاً شیر، زعفران، اسپرسو" />
                </div>
                <div className={kit.field}>
                  <span className={kit.label}>برچسب‌ها</span>
                  <div className={styles.tagRow}>
                    {DIET_TAGS.map((t) => {
                      const on = d.tags.includes(t.value)
                      return (
                        <button key={t.value} type="button" className={styles.tagChip} aria-pressed={on} onClick={() => set('tags', on ? d.tags.filter((x) => x !== t.value) : [...d.tags, t.value])}>
                          {t.label}
                        </button>
                      )
                    })}
                  </div>
                </div>
              </div>
            )}

            {tab === 'price' && (
              <div className={styles.pane}>
                {priceLocked && <p className={styles.lock}>قیمت‌ها با کلید «قیمت‌ها» عوض می‌شوند؛ اینجا فقط دیده می‌شوند.</p>}
                <div className={styles.row2}>
                  <label className={kit.field}>
                    <span className={kit.label}>قیمت (تومان)</span>
                    <MoneyInput value={d.price} onChange={(v) => set('price', v)} disabled={priceLocked} />
                  </label>
                  <label className={kit.field}>
                    <span className={kit.label}>یادداشت قیمت</span>
                    <input className={kit.input} value={d.priceNote} maxLength={60} onChange={(e) => set('priceNote', e.target.value)} placeholder="مثلاً هر برش" />
                  </label>
                </div>
                <div className={kit.field}>
                  <span className={kit.label}>نسخه‌ها (مثل کلاسیک / سودا؛ هر کدام با قیمت خودش)</span>
                  <ul className={styles.variantList}>
                    {d.variants.map((v, n) => (
                      <li key={v.id}>
                        <input className={kit.input} value={v.label} maxLength={40} aria-label="نام نسخه" onChange={(e) => set('variants', d.variants.map((x, k) => (k === n ? { ...x, label: e.target.value } : x)))} placeholder="نام نسخه" />
                        <MoneyInput value={v.price} placeholder="مثل پایه" onChange={(p) => set('variants', d.variants.map((x, k) => (k === n ? { ...x, price: p } : x)))} disabled={priceLocked} />
                        <button type="button" className={styles.x} onClick={() => set('variants', d.variants.filter((_, k) => k !== n))} aria-label={`حذف نسخه‌ی ${v.label}`}>
                          ×
                        </button>
                      </li>
                    ))}
                  </ul>
                  {d.variants.length < 8 && (
                    <button type="button" className={kit.btnGhost} onClick={() => set('variants', [...d.variants, { id: `new-${Date.now()}`, label: '', price: null }])}>
                      + نسخه
                    </button>
                  )}
                </div>
                <div className={kit.field}>
                  <span className={kit.label}>انتخاب‌ها از قفسه (مهمان کنار دکمه‌ی + انتخاب می‌کند)</span>
                  <div className={styles.tagRow}>
                    {shelves.map((s) => {
                      const on = d.choices.includes(s.id)
                      return (
                        <button key={s.id} type="button" className={styles.tagChip} aria-pressed={on} onClick={() => set('choices', on ? d.choices.filter((x) => x !== s.id) : [...d.choices, s.id])}>
                          {s.name}
                        </button>
                      )
                    })}
                    <button type="button" className={kit.btnGhost} onClick={onShelves}>
                      {shelves.length ? 'چیدن قفسه' : '+ ساختن قفسه'}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {tab === 'picture' && (
              <div className={styles.pane}>
                <PicturePicker image={d.image} onChange={(img) => set('image', img)} alt={d.title} hint="بهترین نتیجه: نقاشی یا عکس تکی نوشیدنی روی پس‌زمینه‌ی شفاف (PNG یا WebP)." />
              </div>
            )}

            {tab === 'taste' && (
              <div className={styles.pane}>
                <Slider label="قدرت" low="ملایم" high="پرقدرت" value={d.strength} onChange={(v) => set('strength', v)} />
                <Slider label="شیرینی" low="تلخ" high="شیرین" value={d.sweetness} onChange={(v) => set('sweetness', v)} />
                <p className={kit.hint}>این دو عدد جای این نوشیدنی را روی «نقشه‌ی طعم» منو مشخص می‌کنند.</p>
                <LayerDesigner layers={d.layers} onChange={(v) => set('layers', v)} />
              </div>
            )}

            {tab === 'season' && <SeasonPicker d={d} onChange={(patch) => setD((x) => (x ? { ...x, ...patch } : x))} />}

            {tab === 'show' && (
              <div className={styles.pane}>
                <div className={styles.status} role="radiogroup" aria-label="وضعیت">
                  {STATUS.map((s) => (
                    <button key={s.v} type="button" role="radio" aria-checked={d.status === s.v} className={styles.statusBtn} data-k={s.v} onClick={() => set('status', s.v)}>
                      <strong>{s.label}</strong>
                      <small>{s.hint}</small>
                    </button>
                  ))}
                </div>
                <Toggle on={d.isSpecial} onChange={(v) => set('isSpecial', v)} label="ویژه" hint="با مهر «ویژه» روی کارت؛ از تخته‌ی امروز هم سنجاق می‌شود" />
                <Toggle on={d.isRecommended} onChange={(v) => set('isRecommended', v)} label="پیشنهاد باریستا" hint="در «پیشنهاد این ساعت» و صفحه‌ی اول بالاتر می‌آید" />
                <Toggle on={d.isNew} onChange={(v) => set('isNew', v)} label="تازه" hint="برچسب «تازه» روی کارت" />
                {(d.isSpecial || d.isRecommended) && (
                  <label className={kit.field}>
                    <span className={kit.label}>یک جمله‌ی کوتاه زیر نامش</span>
                    <input className={kit.input} value={d.specialNote} maxLength={90} onChange={(e) => set('specialNote', e.target.value)} placeholder="مثلاً با دانه‌ی تازه‌ی اتیوپی" />
                  </label>
                )}
              </div>
            )}
          </div>

          <div className={styles.previewCol}>{preview}</div>

          <div className={`${kit.sheetActions} ${styles.actions}`}>
            <button type="button" className={`${kit.btnGhost} ${styles.peekBtn}`} onClick={() => setPeek((p) => !p)} aria-pressed={peek}>
              {peek ? 'برگشت به ویرایش' : 'مهمان چه می‌بیند؟'}
            </button>
            {!isNew &&
              (sure ? (
                <button type="button" className={kit.btnDanger} onClick={remove} disabled={busy}>
                  بله، حذف شود
                </button>
              ) : (
                <button type="button" className={kit.btnDanger} onClick={() => setSure(true)}>
                  حذف
                </button>
              ))}
            <button type="button" className={kit.btn} onClick={save} disabled={busy || !d.title.trim()}>
              {busy ? 'در حال ذخیره…' : isNew ? 'به منو اضافه کن' : 'ذخیره'}
            </button>
          </div>
        </div>
      )}
    </Sheet>
  )
}

/* ------------------------------------------------------------------ small inputs */

function MoneyInput({ value, onChange, disabled, placeholder = 'بی‌قیمت' }: { value: number | null; onChange: (v: number | null) => void; disabled?: boolean; placeholder?: string }) {
  return (
    <input
      className={`${kit.input} ${styles.money}`}
      inputMode="numeric"
      dir="ltr"
      disabled={disabled}
      value={value === null ? '' : faMoney(value)}
      placeholder={placeholder}
      aria-label="قیمت به تومان"
      onChange={(e) => {
        const digits = e.target.value.replace(/[۰-۹]/g, (c) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(c))).replace(/\D/g, '')
        onChange(digits ? Math.min(100_000_000, Number(digits)) : null)
      }}
    />
  )
}

function Words({ values, onChange, placeholder }: { values: string[]; onChange: (v: string[]) => void; placeholder: string }) {
  const [text, setText] = useState('')
  const add = () => {
    const parts = text
      .split(/[،,]/)
      .map((s) => s.trim())
      .filter(Boolean)
    if (parts.length) onChange([...values, ...parts.filter((p) => !values.includes(p))].slice(0, 12))
    setText('')
  }
  return (
    <div className={styles.words}>
      {values.map((w) => (
        <span key={w} className={styles.word}>
          {w}
          <button type="button" onClick={() => onChange(values.filter((x) => x !== w))} aria-label={`حذف ${w}`}>
            ×
          </button>
        </span>
      ))}
      <input
        className={styles.wordInput}
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ',' || e.key === '،') (e.preventDefault(), add())
        }}
        onBlur={add}
        placeholder={values.length ? 'یکی دیگر…' : placeholder}
        aria-label="ترکیب تازه"
      />
    </div>
  )
}

function Slider({ label, low, high, value, onChange }: { label: string; low: string; high: string; value: number | null; onChange: (v: number | null) => void }) {
  return (
    <div className={kit.field}>
      <span className={kit.label}>
        {label}: <b>{value === null ? 'نامشخص' : faNum(value)}</b>
        {value !== null && (
          <button type="button" className={styles.unset} onClick={() => onChange(null)}>
            پاک
          </button>
        )}
      </span>
      <div className={styles.slider}>
        <small>{low}</small>
        <input type="range" min={0} max={10} step={1} value={value ?? 5} data-unset={value === null || undefined} onChange={(e) => onChange(Number(e.target.value))} aria-label={label} />
        <small>{high}</small>
      </div>
    </div>
  )
}

function Toggle({ on, onChange, label, hint }: { on: boolean; onChange: (v: boolean) => void; label: string; hint: string }) {
  return (
    <button type="button" role="switch" aria-checked={on} className={kit.switch} onClick={() => onChange(!on)}>
      <span>
        {label}
        <small>{hint}</small>
      </span>
      <span className={kit.lever} aria-hidden="true" />
    </button>
  )
}

/** Build the cup bottom to top: pour a layer, make it bigger or smaller, the glass refills. */
function LayerDesigner({ layers, onChange }: { layers: { ingredient: string; share: number }[]; onChange: (v: { ingredient: string; share: number }[]) => void }) {
  const total = layers.reduce((a, l) => a + l.share, 0) || 1
  const bump = (n: number, by: number) => onChange(layers.map((l, k) => (k === n ? { ...l, share: Math.max(5, Math.min(100, l.share + by)) } : l)))
  return (
    <div className={kit.field}>
      <span className={kit.label}>در فنجان (از پایین به بالا)</span>
      <div className={styles.layers}>
        <ol className={styles.layerList}>
          {[...layers.entries()].reverse().map(([n, l]) => (
            <li key={n}>
              <span className={styles.layerDot} style={{ background: ING[l.ingredient]?.color }} aria-hidden="true" />
              <span className={styles.layerName}>{ING[l.ingredient]?.label}</span>
              <span className={styles.layerPct}>{faNum(Math.round((l.share / total) * 100))}٪</span>
              <button type="button" onClick={() => bump(n, -5)} aria-label={`${ING[l.ingredient]?.label} کمتر`}>
                −
              </button>
              <button type="button" onClick={() => bump(n, 5)} aria-label={`${ING[l.ingredient]?.label} بیشتر`}>
                +
              </button>
              <button type="button" onClick={() => onChange(layers.filter((_, k) => k !== n))} aria-label={`برداشتن ${ING[l.ingredient]?.label}`}>
                ×
              </button>
            </li>
          ))}
          {!layers.length && <li className={styles.layerEmpty}>فنجان خالی است. از رنگ‌های زیر بریز.</li>}
        </ol>
      </div>
      {layers.length < 6 && (
        <div className={styles.palette} role="group" aria-label="ریختن لایه">
          {INGREDIENTS.map((i) => (
            <button key={i.value} type="button" className={styles.paint} onClick={() => onChange([...layers, { ingredient: i.value, share: 20 }])}>
              <span style={{ background: i.color }} aria-hidden="true" />
              {i.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

/* ------------------------------------------------------------------ a category: a stamp of its own */

function CategoryEditor({
  category,
  count,
  onClose,
  onSaved,
  onDeleted,
  onError,
}: {
  category: DeskCategory | 'new' | null
  count: number
  onClose: () => void
  onSaved: (c: DeskCategory, isNew: boolean) => void
  onDeleted: (id: number, title: string) => void
  onError: (t: string) => void
}) {
  const fresh: DeskCategory = { id: 0, title: '', intro: '', emblem: 'cup', ink: 'clay', visible: true, order: 999, notes: [], meal: 'always', servedFrom: '', servedTo: '' }
  const [d, setD] = useState<DeskCategory>(fresh)
  const [last, setLast] = useState<DeskCategory | 'new' | null>(null)
  const [busy, start] = useTransition()
  if (category !== last) {
    setLast(category)
    setD(category === 'new' ? fresh : (category ?? fresh))
  }
  const isNew = category === 'new'
  const set = <K extends keyof DeskCategory>(k: K, v: DeskCategory[K]) => setD((x) => ({ ...x, [k]: v }))
  return (
    <Sheet open={Boolean(category)} onClose={onClose} title={isNew ? 'دسته‌ی تازه' : `دسته‌ی «${d.title}»`}>
      <div className={styles.catPreview} style={{ '--ink': INK_HEX[d.ink] } as React.CSSProperties}>
        <span className={styles.stampArt}>
          <Emblem name={d.emblem as EmblemKey} size={54} />
        </span>
        <strong>{d.title || 'نام دسته'}</strong>
      </div>
      <label className={kit.field}>
        <span className={kit.label}>نام</span>
        <input className={kit.input} value={d.title} maxLength={60} onChange={(e) => set('title', e.target.value)} autoFocus={isNew} />
      </label>
      <label className={kit.field}>
        <span className={kit.label}>یک خط معرفی (اختیاری)</span>
        <input className={kit.input} value={d.intro} maxLength={160} onChange={(e) => set('intro', e.target.value)} />
      </label>
      <div className={kit.field}>
        <span className={kit.label}>نقش تمبر</span>
        <div className={styles.emblems} role="radiogroup" aria-label="نقش تمبر">
          {EMBLEMS.map((e) => (
            <button key={e.value} type="button" role="radio" aria-checked={d.emblem === e.value} className={styles.emblemBtn} onClick={() => set('emblem', e.value)} title={e.label}>
              <Emblem name={e.value} size={40} />
              <span className="sr-only">{e.label}</span>
            </button>
          ))}
        </div>
      </div>
      <div className={kit.field}>
        <span className={kit.label}>رنگ جوهر</span>
        <div className={styles.inks} role="radiogroup" aria-label="رنگ جوهر">
          {INKS.map((i) => (
            <button key={i.value} type="button" role="radio" aria-checked={d.ink === i.value} className={styles.inkBtn} style={{ background: INK_HEX[i.value] }} onClick={() => set('ink', i.value)} title={i.label}>
              <span className="sr-only">{i.label}</span>
            </button>
          ))}
        </div>
      </div>
      <Toggle on={d.visible} onChange={(v) => set('visible', v)} label="روی منوی مهمان‌ها" hint="خاموش: دسته و آیتم‌هایش از منو برداشته می‌شوند" />
      <label className={kit.field}>
        <span className={kit.label}>کی سرو می‌شود؟</span>
        <select className={kit.select} value={d.meal} onChange={(e) => set('meal', e.target.value)}>
          {MEALS.map((m) => (
            <option key={m.value} value={m.value}>
              {m.label}
            </option>
          ))}
        </select>
        <span className={kit.hint}>
          {d.meal === 'always' ? 'همیشه روی منو، از صبح تا شب.' : `فقط در ساعت‌های زیر، بالای منو و با کارت خودش. ساعت برای همه‌ی دسته‌های ${MEALS.find((m) => m.value === d.meal)?.label} یکی است.`}
        </span>
      </label>
      {d.meal !== 'always' && (
        <>
          <label className={kit.field}>
            <span className={kit.label}>از ساعت</span>
            <input className={kit.input} type="time" value={d.servedFrom} onChange={(e) => set('servedFrom', e.target.value)} />
          </label>
          <label className={kit.field}>
            <span className={kit.label}>تا ساعت</span>
            <input className={kit.input} type="time" value={d.servedTo} onChange={(e) => set('servedTo', e.target.value)} />
          </label>
        </>
      )}
      <div className={kit.field}>
        <span className={kit.label}>کادرهای توضیح (مثل «سیروپ‌های انتخابی»)</span>
        {d.notes.map((n, k) => (
          <div key={k} className={styles.noteBox}>
            <input className={kit.input} value={n.title} maxLength={60} placeholder="عنوان" aria-label="عنوان کادر" onChange={(e) => set('notes', d.notes.map((x, j) => (j === k ? { ...x, title: e.target.value } : x)))} />
            <textarea className={kit.textarea} value={n.body} maxLength={300} placeholder="متن" aria-label="متن کادر" rows={2} onChange={(e) => set('notes', d.notes.map((x, j) => (j === k ? { ...x, body: e.target.value } : x)))} />
            <button type="button" className={styles.unset} onClick={() => set('notes', d.notes.filter((_, j) => j !== k))}>
              برداشتن این کادر
            </button>
          </div>
        ))}
        {d.notes.length < 4 && (
          <button type="button" className={kit.btnGhost} onClick={() => set('notes', [...d.notes, { title: '', body: '' }])}>
            + کادر
          </button>
        )}
      </div>
      <div className={kit.sheetActions}>
        {!isNew && (
          <button
            type="button"
            className={kit.btnDanger}
            disabled={busy || count > 0}
            title={count ? 'اول آیتم‌های این دسته را جابه‌جا کن' : undefined}
            onClick={() =>
              start(async () => {
                const r = await deleteCategoryAction(d.id)
                if (!r.ok) return onError(r.error)
                onDeleted(d.id, d.title)
              })
            }
          >
            {count ? `${faNum(count)} آیتم دارد` : 'حذف دسته'}
          </button>
        )}
        <button
          type="button"
          className={kit.btn}
          disabled={busy || !d.title.trim()}
          onClick={() =>
            start(async () => {
              const r = await saveCategoryAction(isNew ? null : d.id, { title: d.title, intro: d.intro, emblem: d.emblem as never, ink: d.ink as never, visible: d.visible, notes: d.notes, meal: d.meal as never, servedFrom: d.servedFrom, servedTo: d.servedTo })
              if (!r.ok) return onError(r.error)
              onSaved({ ...d, id: r.id }, isNew)
            })
          }
        >
          {isNew ? 'بساز' : 'ذخیره'}
        </button>
      </div>
    </Sheet>
  )
}
