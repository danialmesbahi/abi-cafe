'use client'

import { useMemo, useState } from 'react'
import { faMoney, faNum } from '@/lib/persian'
import { DIET_TAGS, INGREDIENTS } from '@/modules/menu/constants'
import type { MenuItemVM } from '@/modules/menu/queries'
import { FOLLOW_CATEGORY, categorySkin, skinOf } from '@/modules/menu/skins'
import { seasonAutoLabel } from '@/modules/menu/season'
import { CupDiagram } from '@/modules/menu/components/CupArt'
import { Button } from '@/ui/Button'
import { Chip, ChipRow } from '@/ui/Chip'
import { CloseKey } from '@/ui/CloseKey'
import { Check, Field, FieldHint, FieldLabel, Input, PriceInput, Slider } from '@/ui/Field'
import { Fold } from '@/ui/Fold'
import { Stepper } from '@/ui/Stepper'
import { ColorDot } from '@/ui/Swatches'
import { SeasonPicker } from './SeasonPicker'
import { SkinPicker } from './SkinPicker'
import type { DeskCategory, DeskItem, DeskShelf } from './data'
import styles from './menudesk.module.css'
import P from './itemPanel.module.css'

const ING = Object.fromEntries(INGREDIENTS.map((i) => [i.value, i])) as Record<string, (typeof INGREDIENTS)[number]>

/** the finer parts of an item, each folded until it is wanted */
export type Part = 'options' | 'make' | 'taste' | 'card' | 'season'

/** Everything about an item that its card can do without: folded, each saying what it holds now. */
export function ItemParts({
  d,
  set,
  patch,
  isNew,
  category,
  items,
  shelves,
  open,
  onOpen,
  onShelves,
}: {
  d: DeskItem
  set: <K extends keyof DeskItem>(k: K, v: DeskItem[K]) => void
  patch: (p: Partial<DeskItem>) => void
  isNew: boolean
  category?: DeskCategory
  /** the whole menu: what its other items are made of is offered here */
  items: DeskItem[]
  shelves: DeskShelf[]
  open: Part[]
  onOpen: (p: Part, open: boolean) => void
  onShelves: () => void
}) {
  // the words this category's other items use, the most used first
  const known = useMemo(() => {
    const n = new Map<string, number>()
    for (const i of items) if (i.category === d.category && i.id !== d.id) for (const w of i.ingredients) n.set(w, (n.get(w) ?? 0) + 1)
    return [...n].sort((a, b) => b[1] - a[1]).map(([w]) => w)
  }, [items, d.category, d.id])
  const mapped = d.strength !== null && d.sweetness !== null
  const own = shelves.filter((s) => d.choices.includes(s.id)).map((s) => s.name)
  const says = {
    options: [d.variants.length > 0 && `${faNum(d.variants.length)} نسخه`, ...own, d.priceNote].filter(Boolean).join('، ') || 'ندارد',
    make: [...d.ingredients, ...DIET_TAGS.filter((t) => d.tags.includes(t.value)).map((t) => t.label)].join('، ') || 'ندارد',
    taste: [mapped ? `قدرت ${faNum(d.strength!)}، شیرینی ${faNum(d.sweetness!)}` : 'هنوز روی نقشه طعم نیست', d.layers.length > 0 && `${faNum(d.layers.length)} لایه در فنجان`].filter(Boolean).join('، '),
    card: [d.isRecommended && 'پیشنهاد باریستا', d.isNew && 'برچسب تازه', !d.seasonal && d.cardSkin !== FOLLOW_CATEGORY && `پوسته ${skinOf(d.cardSkin).label}`].filter(Boolean).join('، ') || 'بی‌نشان، مثل دسته‌اش',
    season: d.seasonal ? d.seasonLabel || (d.seasonStart && d.seasonEnd ? seasonAutoLabel(d.seasonStart, d.seasonEnd) : 'ماهش را انتخاب کن') : 'همه سال',
  }
  const fold = (k: Part) => ({ note: says[k], open: open.includes(k), onToggle: (v: boolean) => onOpen(k, v) })
  const flip = <T,>(list: T[], v: T) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v])

  return (
    <div className={P.parts}>
      <Fold title="نسخه‌ها و انتخاب‌ها" icon="columns" {...fold('options')}>
        <Field surface="staff">
          <FieldLabel surface="staff">نسخه‌ها</FieldLabel>
          <FieldHint surface="staff">مثل «کلاسیک» و «سودا»، هر کدام با قیمت خودش.</FieldHint>
          {d.variants.length > 0 && (
            <ul className={styles.variantList}>
              {d.variants.map((v, n) => (
                <li key={v.id}>
                  <Input surface="staff" value={v.label} maxLength={40} aria-label={`نام نسخه ${faNum(n + 1)}`} onChange={(e) => set('variants', d.variants.map((x, k) => (k === n ? { ...x, label: e.target.value } : x)))} placeholder="نام نسخه" autoComplete="off" />
                  {isNew ? (
                    <span className={P.variantLine}>
                      <PriceInput surface="staff" aria-label={`قیمت نسخه ${v.label || faNum(n + 1)}، به هزار تومان`} placeholder="مثل پایه" value={v.price} onValue={(p) => set('variants', d.variants.map((x, k) => (k === n ? { ...x, price: p } : x)))} />
                      <span aria-hidden="true">هزار</span>
                    </span>
                  ) : (
                    <span className={P.variantPrice}>{v.price === null ? 'مثل پایه' : faMoney(v.price)}</span>
                  )}
                  <CloseKey variant="bare" small label={`حذف نسخه ${v.label}`} className={styles.x} onClick={() => set('variants', d.variants.filter((_, k) => k !== n))} />
                </li>
              ))}
            </ul>
          )}
          {d.variants.length < 8 && (
            <Button surface="staff" tile variant="dashed" size="small" className={P.start} onClick={() => set('variants', [...d.variants, { id: `new-${Date.now()}`, label: '', price: null }])}>
              + نسخه
            </Button>
          )}
          {!isNew && d.variants.some((v) => v.id.startsWith('new')) && <FieldHint surface="staff">قیمت نسخه تازه را بعد از ذخیره در «قیمت‌ها» بزن؛ تا آن موقع مثل پایه است.</FieldHint>}
        </Field>
        <Field surface="staff">
          <FieldLabel surface="staff">انتخاب‌ها از قفسه</FieldLabel>
          <FieldHint surface="staff">مهمان وقتی + را می‌زند از این‌ها انتخاب می‌کند.</FieldHint>
          <ChipRow wrap label="انتخاب‌ها از قفسه">
            {shelves.map((s) => (
              <Chip key={s.id} surface="staff" on={d.choices.includes(s.id)} onClick={() => set('choices', flip(d.choices, s.id))}>
                {s.name}
              </Chip>
            ))}
            <Button surface="staff" variant="text" size="small" onClick={onShelves}>
              {shelves.length ? 'مدیریت قفسه‌ها' : '+ ساختن قفسه'}
            </Button>
          </ChipRow>
        </Field>
        <Field surface="staff" label="یادداشت کنار قیمت">
          {(wire) => <Input surface="staff" {...wire} value={d.priceNote} maxLength={60} onChange={(e) => set('priceNote', e.target.value)} placeholder="مثلاً هر برش" autoComplete="off" />}
        </Field>
      </Fold>

      <Fold title="ترکیبات و برچسب‌ها" icon="leaf" {...fold('make')}>
        <Field surface="staff">
          <FieldLabel surface="staff">ترکیبات</FieldLabel>
          <Words values={d.ingredients} known={known} onChange={(v) => set('ingredients', v)} placeholder="مثلاً شیر، زعفران، اسپرسو" />
        </Field>
        <Field surface="staff">
          <FieldLabel surface="staff">برچسب‌ها</FieldLabel>
          <ChipRow wrap label="برچسب‌ها">
            {DIET_TAGS.map((t) => (
              <Chip key={t.value} surface="staff" on={d.tags.includes(t.value)} onClick={() => set('tags', flip(d.tags, t.value))}>
                {t.label}
              </Chip>
            ))}
          </ChipRow>
        </Field>
      </Fold>

      <Fold title="طعم و فنجان" icon="bean" missing={!mapped && !isNew} {...fold('taste')}>
        <ScaleField label="قدرت" low="ملایم" high="پرقدرت" value={d.strength} onChange={(v) => set('strength', v)} />
        <ScaleField label="شیرینی" low="تلخ" high="شیرین" value={d.sweetness} onChange={(v) => set('sweetness', v)} />
        <FieldHint surface="staff" as="p">این دو عدد جای این نوشیدنی را روی «نقشه طعم» منو مشخص می‌کنند.</FieldHint>
        <LayerDesigner layers={d.layers} onChange={(v) => set('layers', v)} />
      </Fold>

      <Fold title="نشان و پوسته کارت" icon="star" {...fold('card')}>
        <div className={P.checks}>
          <Check surface="staff" checked={d.isNew} onChange={(e) => set('isNew', e.target.checked)} hint="برچسب «تازه» روی کارت">
            تازه
          </Check>
          <Check surface="staff" checked={d.isRecommended} onChange={(e) => set('isRecommended', e.target.checked)} hint="در «پیشنهاد این ساعت» و صفحه اول بالاتر می‌آید">
            پیشنهاد باریستا
          </Check>
        </div>
        {(d.isSpecial || d.isRecommended) && (
          <Field surface="staff" label="یک جمله کوتاه زیر نامش">
            {(wire) => <Input surface="staff" {...wire} value={d.specialNote} maxLength={90} onChange={(e) => set('specialNote', e.target.value)} placeholder="مثلاً با دانه تازه اتیوپی" autoComplete="off" />}
          </Field>
        )}
        {d.isSpecial && <p className={P.note}>امروز «ویژه» است؛ ویژه‌ها در اتاق «امروز» زده و برداشته می‌شوند.</p>}
        {d.seasonal ? (
          <p className={P.note}>آیتم فصلی در روزهای فصلش طرح ماه خودش را می‌پوشد.</p>
        ) : (
          <Field surface="staff">
            <FieldLabel surface="staff">پوسته کارت</FieldLabel>
            <SkinPicker label="پوسته کارت" value={d.cardSkin} follow={{ value: FOLLOW_CATEGORY, label: 'مثل دسته‌اش', skin: category ? categorySkin(category) : 'house' }} onChange={(v) => set('cardSkin', v)} />
          </Field>
        )}
      </Fold>

      <Fold title="فصلی" icon="calendar" {...fold('season')}>
        <SeasonPicker d={d} onChange={patch} />
      </Fold>
    </div>
  )
}

/* ------------------------------------------------------------------ small inputs */

/** What goes in it, word by word; what the menu already has in this category is one press away. */
function Words({ values, known, onChange, placeholder }: { values: string[]; known: string[]; onChange: (v: string[]) => void; placeholder: string }) {
  const [text, setText] = useState('')
  const put = (words: string[]) => onChange([...values, ...words.filter((p) => !values.includes(p))].slice(0, 12))
  const add = () => {
    const parts = text
      .split(/[،,]/)
      .map((s) => s.trim())
      .filter(Boolean)
    if (parts.length) put(parts)
    setText('')
  }
  const near = known.filter((w) => !values.includes(w) && (!text.trim() || w.includes(text.trim()))).slice(0, 8)
  return (
    <>
      <div className={styles.words}>
        {values.map((w) => (
          <span key={w} className={styles.word}>
            {w}
            <CloseKey variant="bare" small label={`حذف ${w}`} onClick={() => onChange(values.filter((x) => x !== w))} />
          </span>
        ))}
        <Input bare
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
      {near.length > 0 && values.length < 12 && (
        <ChipRow wrap label="از ترکیبات همین منو">
          {near.map((w) => (
            // (the press must not blur the field first: its half-typed word would be added too)
            <Chip key={w} surface="staff" onPointerDown={(e) => e.preventDefault()} onClick={() => (put([w]), setText(''))}>
              + {w}
            </Chip>
          ))}
        </ChipRow>
      )}
    </>
  )
}

function ScaleField({ label, low, high, value, onChange }: { label: string; low: string; high: string; value: number | null; onChange: (v: number | null) => void }) {
  return (
    <Field surface="staff">
      <FieldLabel surface="staff">
        {label}: <b>{value === null ? 'نامشخص' : faNum(value)}</b>
        {value !== null && (
          <Button surface="staff" variant="text" className={styles.unset} onClick={() => onChange(null)}>
            پاک
          </Button>
        )}
      </FieldLabel>
      <div className={styles.slider}>
        <small>{low}</small>
        <Slider min={0} max={10} step={1} value={value ?? 5} data-unset={value === null || undefined} onChange={(e) => onChange(Number(e.target.value))} aria-label={label} />
        <small>{high}</small>
      </div>
    </Field>
  )
}

/** Build the cup bottom to top: pour a layer, make it bigger or smaller, the glass refills. */
function LayerDesigner({ layers, onChange }: { layers: { ingredient: string; share: number }[]; onChange: (v: { ingredient: string; share: number }[]) => void }) {
  const total = layers.reduce((a, l) => a + l.share, 0) || 1
  const bump = (n: number, by: number) => onChange(layers.map((l, k) => (k === n ? { ...l, share: Math.max(5, Math.min(100, l.share + by)) } : l)))
  return (
    <Field surface="staff">
      <FieldLabel surface="staff">در فنجان (از پایین به بالا)</FieldLabel>
      <div className={styles.layers}>
        <ol className={styles.layerList}>
          {[...layers.entries()].reverse().map(([n, l]) => (
            <li key={n}>
              <span className={styles.layerDot} style={{ background: ING[l.ingredient]?.color }} aria-hidden="true" />
              <span className={styles.layerName}>{ING[l.ingredient]?.label}</span>
              <span className={styles.layerPct}>{faNum(Math.round((l.share / total) * 100))}٪</span>
              <Stepper small less={{ label: `${ING[l.ingredient]?.label} کمتر` }} more={{ label: `${ING[l.ingredient]?.label} بیشتر` }} onStep={(d) => bump(n, d * 5)} />
              <CloseKey variant="bare" small label={`برداشتن ${ING[l.ingredient]?.label}`} onClick={() => onChange(layers.filter((_, k) => k !== n))} />
            </li>
          ))}
          {!layers.length && <li className={styles.layerEmpty}>فنجان خالی است. از رنگ‌های زیر بریز.</li>}
        </ol>
        {layers.length > 0 && (
          <div className={styles.glass}>
            <CupDiagram layers={layers as MenuItemVM['layers']} />
          </div>
        )}
      </div>
      {layers.length < 6 && (
        <ChipRow wrap label="ریختن لایه">
          {INGREDIENTS.map((i) => (
            <Chip key={i.value} surface="staff" onClick={() => onChange([...layers, { ingredient: i.value, share: 20 }])}>
              <ColorDot color={i.color} />
              {i.label}
            </Chip>
          ))}
        </ChipRow>
      )}
    </Field>
  )
}
