'use client'

import Link from 'next/link'
import { useCallback, useEffect, useId, useRef, useState, useTransition } from 'react'
import { faNum } from '@/lib/persian'
import { tehranDate } from '@/lib/tehran'
import type { Emblem as EmblemKey, Ingredient, Meal } from '@/modules/menu/constants'
import { MOODS, fits } from '@/modules/menu/mood'
import { seasonPhase } from '@/modules/menu/season'
import { ItemRow } from '@/modules/menu/components/ItemRow'
import { Button } from '@/ui/Button'
import { Dropdown } from '@/ui/Dropdown'
import { EditPanel, PanelName } from '@/ui/EditPanel'
import { Fact, Facts } from '@/ui/Facts'
import { Field, FieldHint, FieldLabel } from '@/ui/Field'
import { Icon } from '@/ui/Icon'
import { Press } from '@/ui/Press'
import { Toggle } from '@/ui/Toggle'
import { deleteItemAction, saveItemAction } from './actions'
import { BlankCard } from './BlankCard'
import { ItemParts, type Part } from './ItemParts'
import type { DeskCategory, DeskItem, DeskShelf } from './data'
import { blank, mealLabel, toVM } from './desk'
import { NIGHT } from './night'
import P from './itemPanel.module.css'

const nothing = () => {}

/** The item as the menu itself draws it (the menu's own ItemRow), to be looked at, not pressed. */
export function GuestCard({ d, category, shelves, showPrices }: { d: DeskItem; category?: DeskCategory; shelves: DeskShelf[]; showPrices: boolean }) {
  return (
    <ul className={P.guest} inert>
      <ItemRow item={toVM(d, category, shelves, tehranDate())} emblem={(category?.emblem ?? 'cup') as EmblemKey} showPrices={showPrices} onOpen={nothing} onAdd={nothing} eager />
    </ul>
  )
}

/** where on the guest menu this card turns up, said from the same rules the menu uses */
function whereSeen(d: DeskItem, category: DeskCategory | undefined, shelves: DeskShelf[], hidden: boolean) {
  const vm = toVM(d, category, shelves, tehranDate())
  const phase = vm.season ? seasonPhase(d, tehranDate()) : null
  return [
    hidden && 'پنهان است؛ مهمان‌ها نمی‌بینندش',
    category && `منوی ${mealLabel(category)}، دسته «${category.title}»`,
    ...MOODS.filter((m) => fits({ ...vm, meal: category?.meal && category.meal !== 'always' ? (category.meal as Exclude<Meal, 'always'>) : undefined }, m.value)).map((m) => `زیر «${m.label}»`),
    (vm.isSpecial || vm.isRecommended) && 'در «پیشنهاد این ساعت»',
    vm.strength !== null && vm.sweetness !== null && 'روی نقشه طعم',
    phase === 'live' && 'در «فقط این فصل» و صفحه اول',
  ].filter(Boolean) as string[]
}

/** what a new item may take from one already on the menu: all but what is its own (name, price, picture, words) */
const likeOf = (i: DeskItem): Partial<DeskItem> => ({
  ingredients: i.ingredients,
  tags: i.tags,
  choices: i.choices,
  variants: i.variants.map((v, n) => ({ id: `new-${i.id}-${n}`, label: v.label, price: null })),
  priceNote: i.priceNote,
  strength: i.strength,
  sweetness: i.sweetness,
  layers: i.layers,
})

/**
 * The open item, new or not: the card it is written on, and beside it (under it on a phone) its
 * finer parts, folded. A new one needs only its name; the price is one Enter away.
 */
export function ItemPanel({
  item,
  wide,
  items,
  categories,
  shelves,
  canPrices,
  showPrices,
  leaving,
  place,
  parts,
  onParts,
  madeCategory,
  onNewCategory,
  onPrev,
  onNext,
  onDirty,
  onShelves,
  onClose,
  onStay,
  onDiscard,
  onSaved,
  status,
  onShown,
  onDeleted,
  onError,
}: {
  item: DeskItem
  wide: boolean
  items: DeskItem[]
  categories: DeskCategory[]
  shelves: DeskShelf[]
  canPrices: boolean
  showPrices: boolean
  leaving: boolean
  /** where the item stands in the list as it is filtered, «۲ از ۱۶» */
  place: string
  /** the folded parts that are open (kept while «بعدی» walks the list) */
  parts: Part[]
  onParts: (p: Part[]) => void
  /** a category just made from this card: the card moves into it */
  madeCategory: number | null
  onNewCategory: () => void
  onPrev?: () => void
  onNext?: () => void
  onDirty: (v: boolean) => void
  onShelves: () => void
  onClose: () => void
  onStay: () => void
  onDiscard: () => void
  onSaved: (i: DeskItem, isNew: boolean, andNext: boolean) => void
  /** on the guests' menu or not, as it is now (the head's switch changes it at once) */
  status: DeskItem['status']
  onShown: () => void
  onDeleted: (id: number, title: string) => void
  onError: (t: string) => void
}) {
  const [d, setD] = useState<DeskItem>(item)
  const [base, setBase] = useState<DeskItem>(item)
  if (item !== base) {
    setBase(item)
    setD(item)
  }
  const [made, setMade] = useState(madeCategory)
  if (madeCategory !== made) {
    setMade(madeCategory)
    if (madeCategory) setD((x) => ({ ...x, category: madeCategory }))
  }
  const [peek, setPeek] = useState(false)
  const [sure, setSure] = useState(false)
  const [like, setLike] = useState('')
  const [nameless, setNameless] = useState(false)
  const [busy, start] = useTransition()
  const nameRef = useRef<HTMLInputElement>(null)
  const priceRef = useRef<HTMLInputElement>(null)
  const titleId = useId()
  const isNew = item.id === 0
  const patch = (p: Partial<DeskItem>) => setD((x) => ({ ...x, ...p }))
  const set = <K extends keyof DeskItem>(k: K, v: DeskItem[K]) => setD((x) => ({ ...x, [k]: v }))
  const category = categories.find((c) => c.id === d.category)
  const named = Boolean(d.title.trim())
  // the status is not part of a saved item's form: the head's switch has already saved it
  // (a new one is weighed against an empty card, so a card put back by «برگردون» still counts as written)
  const from = isNew ? blank(d.category) : item
  const changed = (Object.keys(d) as (keyof DeskItem)[]).filter((k) => (isNew || k !== 'status') && JSON.stringify(d[k]) !== JSON.stringify(from[k])).length
  const dirty = changed > 0
  useEffect(() => {
    onDirty(dirty)
  }, [dirty, onDirty])

  // on a phone the item covers the list: the page underneath stays still
  useEffect(() => {
    if (wide) return
    const html = document.documentElement
    const was = html.style.overflow
    html.style.overflow = 'hidden'
    return () => {
      html.style.overflow = was
    }
  }, [wide])

  const save = useCallback(
    (andNext = false) => {
      if (busy) return
      // what stops it is shown where it is, not left to a dead key
      if (!d.title.trim()) {
        setNameless(true)
        setPeek(false)
        requestAnimationFrame(() => nameRef.current?.focus())
        return
      }
      const stuck: { part: Part; says: string } | null = d.variants.some((v) => !v.label.trim())
        ? { part: 'options', says: 'نام هر نسخه را بنویس، یا آن را بردار.' }
        : d.seasonal && !(d.seasonStart && d.seasonEnd)
          ? { part: 'season', says: 'برای آیتم فصلی، ماهش را انتخاب کن.' }
          : null
      if (stuck) {
        setPeek(false)
        onParts([...new Set([...parts, stuck.part])])
        return onError(stuck.says)
      }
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
          status: isNew ? d.status : status,
          isSpecial: d.isSpecial,
          isRecommended: d.isRecommended,
          isNew: d.isNew,
          specialNote: d.specialNote,
          tags: d.tags as never,
          cardSkin: d.cardSkin as never,
          seasonal: d.seasonal,
          seasonStart: d.seasonStart,
          seasonEnd: d.seasonEnd,
          seasonLabel: d.seasonLabel,
          seasonNote: d.seasonNote,
        })
        if (!r.ok) return onError(r.error)
        onSaved({ ...d, id: r.id, variants: d.variants.map((v, n) => ({ ...v, id: r.variants[n] || v.id })) }, isNew, andNext)
      })
    },
    [busy, d, isNew, status, shelves, parts, onParts, onError, onSaved],
  )

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
        e.preventDefault()
        if (dirty) save()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [dirty, save])

  function remove() {
    start(async () => {
      const r = await deleteItemAction(d.id)
      if (!r.ok) return onError(r.error)
      onDeleted(d.id, d.title)
    })
  }

  const hidden = (isNew ? d.status : status) === 'hidden'
  const alike = isNew ? items.filter((i) => i.category === d.category).sort((a, b) => a.sortOrder - b.sortOrder) : []
  const state = busy
    ? isNew
      ? 'در حال افزودن…'
      : 'در حال ذخیره…'
    : isNew
      ? !named
        ? 'فقط نامش لازم است.'
        : d.price === null && !d.variants.some((v) => v.price !== null)
          ? 'آماده است، بی‌قیمت.'
          : 'آماده است.'
      : dirty
        ? `${faNum(changed)} تغییر`
        : 'همه چیز ذخیره است'

  return (
    <EditPanel as="div" className={P.panel} role={wide ? 'region' : 'dialog'} aria-modal={wide ? undefined : true} aria-labelledby={titleId}>
      <header className={P.top}>
        <Press className={P.back} onClick={onClose} aria-label="بستن و برگشت به فهرست">
          <Icon name="arrowRight" size={20} stroke={2.2} />
          <span className={P.backWord}>فهرست</span>
        </Press>
        <PanelName noteFirst nameId={titleId} note={[`منوی ${mealLabel(category)}`, category?.title].filter(Boolean).join(' • ')} name={isNew ? 'آیتم تازه' : d.title || item.title} />
        {/* on the guests' menu or not: the same switch as on the list's rows */}
        {!isNew && (
          <Toggle className={P.statusSwitch} on={!hidden} onChange={() => onShown()} label={hidden ? 'پنهان از مهمان‌ها' : 'روی منو'} hint={hidden ? 'مهمان‌ها نمی‌بینندش' : status === 'soldOut' ? 'فعلاً تمام شده' : 'مهمان‌ها می‌بینندش'} />
        )}
        {(onPrev || onNext) && (
          <span className={P.walk}>
            {place && <small>{place}</small>}
            <Press onClick={onPrev} disabled={!onPrev} aria-label="آیتم قبلی">
              <Icon name="chevronRight" size={18} stroke={2.2} />
            </Press>
            <Press onClick={onNext} disabled={!onNext} aria-label="آیتم بعدی">
              <Icon name="chevronLeft" size={18} stroke={2.2} />
            </Press>
          </span>
        )}
      </header>
      {status === 'soldOut' && (
        <p className={`${P.note} ${P.out}`}>
          امروز «تمام شد» خورده؛ فردا صبح خودش برمی‌گردد یا از <Link href="/counter/today">امروز</Link> برش گردان.
        </p>
      )}

      <div className={P.mid} data-peek={peek || undefined}>
        <div className={P.desk}>
          <BlankCard
            d={d}
            set={(k, v) => (k === 'title' && setNameless(false), set(k, v))}
            isNew={isNew}
            categories={categories}
            canPrices={canPrices}
            nameError={nameless ? 'نامش را بنویس تا روی منو برود.' : undefined}
            nameRef={nameRef}
            priceRef={priceRef}
            autoFocus={isNew && wide}
            onNewCategory={onNewCategory}
            onSubmit={() => save()}
          />
          <section className={P.seen} aria-label="روی منوی مهمان">
            <h3 className={P.seenTitle}>روی منوی مهمان</h3>
            <GuestCard d={d} category={category} shelves={shelves} showPrices={showPrices} />
            <Facts label="کجای منو دیده می‌شود" className={P.where}>
              {whereSeen(d, category, shelves, hidden).map((w) => (
                <Fact key={w}>{w}</Fact>
              ))}
            </Facts>
          </section>
        </div>

        <section className={`${P.finer} ${NIGHT}`} aria-label="جزئیات">
          <header className={P.finerHead}>
            <h3>جزئیات</h3>
            {isNew && <p>هیچ‌کدام لازم نیست. بعداً هم می‌شود کاملش کرد.</p>}
          </header>
          {alike.length > 0 && (
            <Field surface="staff" className={P.like}>
              <FieldLabel surface="staff">شبیه یکی از این دسته است؟</FieldLabel>
              <Dropdown
                label="از روی کدام آیتم پر شود؟"
                all="از رویش پر کن…"
                value={like}
                options={alike.map((i) => ({ k: String(i.id), label: i.title }))}
                onChange={(k) => {
                  setLike(k)
                  const from = alike.find((i) => String(i.id) === k)
                  if (from) patch(likeOf(from))
                }}
              />
              <FieldHint surface="staff" aria-live="polite">
                {like ? 'ترکیبات، نسخه‌ها، انتخاب‌ها، برچسب‌ها و طعمش آمد. نام، قیمت و تصویر با خودت.' : 'ترکیبات، نسخه‌ها، انتخاب‌ها، برچسب‌ها و طعمش کپی می‌شود.'}
              </FieldHint>
            </Field>
          )}
          <ItemParts
            d={d}
            set={set}
            patch={patch}
            isNew={isNew}
            category={category}
            items={items}
            shelves={shelves}
            open={parts}
            onOpen={(p, on) => onParts(on ? [...new Set([...parts, p])] : parts.filter((x) => x !== p))}
            onShelves={onShelves}
          />
          {isNew ? (
            <Toggle on={!hidden} onChange={(on) => set('status', on ? 'available' : 'hidden')} label={hidden ? 'فعلاً پنهان بماند' : 'همین حالا روی منو برود'} hint={hidden ? 'ساخته می‌شود، ولی مهمان‌ها نمی‌بینندش' : 'تا اضافه‌اش کنی، مهمان‌ها می‌بینندش'} />
          ) : (
            <Button surface="staff" tile variant="danger" className={P.delete} onClick={() => setSure(true)}>
              حذف این آیتم
            </Button>
          )}
        </section>
      </div>

      <footer className={`${P.saveBar} ${NIGHT}`}>
        {sure ? (
          <>
            <span className={P.saveState} data-warn="">
              «{item.title}» برای همیشه از منو برداشته شود؟
            </span>
            <Button surface="staff" variant="ghost" onClick={() => setSure(false)}>
              نه
            </Button>
            <Button surface="staff" variant="danger" onClick={remove} disabled={busy}>
              بله، حذف شود
            </Button>
          </>
        ) : leaving ? (
          <>
            <span className={P.saveState} data-warn="">
              {isNew ? 'این آیتم هنوز اضافه نشده.' : 'تغییرهای این آیتم ذخیره نشده.'}
            </span>
            <Button surface="staff" variant="ghost" onClick={onStay}>
              بمان
            </Button>
            <Button surface="staff" variant="danger" onClick={onDiscard}>
              رها کن
            </Button>
            <Button surface="staff" onClick={() => save()} disabled={busy}>
              {isNew ? 'اضافه کن' : 'ذخیره'}
            </Button>
          </>
        ) : (
          <>
            <span className={P.saveState} aria-live="polite">
              {state}
            </span>
            <Button surface="staff" variant="ghost" className={P.peekKey} onClick={() => setPeek((p) => !p)} aria-pressed={peek}>
              {peek ? 'برگشت به کارت' : 'نمای مهمان'}
            </Button>
            {/* wide: walking a list («بی‌عکس»…), one press saves this one and opens the next */}
            {onNext && !isNew && (
              <Button surface="staff" variant="ghost" className={P.nextKey} onClick={() => (dirty ? save(true) : onNext())} disabled={busy}>
                {dirty ? 'ذخیره و بعدی' : 'بعدی'}
              </Button>
            )}
            <Button surface="staff" onClick={() => save()} disabled={busy || (!isNew && !dirty)}>
              {isNew ? (hidden ? 'بساز و پنهان نگه دار' : 'به منو اضافه کن') : 'ذخیره'}
            </Button>
          </>
        )}
      </footer>
    </EditPanel>
  )
}
