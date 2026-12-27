'use client'

import Link from 'next/link'
import type { Ref } from 'react'
import { faMoney } from '@/lib/persian'
import { categorySkin, itemSkin, skinVars } from '@/modules/menu/skins'
import type { Emblem as EmblemKey } from '@/modules/menu/constants'
import { Card } from '@/ui/Card'
import { Dropdown } from '@/ui/Dropdown'
import { Emblem } from '@/ui/Emblem'
import { Field, Input, PriceInput, Textarea } from '@/ui/Field'
import { PicturePicker } from '../Picture'
import type { DeskCategory, DeskItem } from './data'
import { INK_HEX, mealLabel, priceText } from './desk'
import P from './itemPanel.module.css'

const NEW_CATEGORY = 'new'

/**
 * «کارت خالی»: the item is written on its own card, not in a form about it. A sheet of paper in its
 * category's frame: the drawing's well, the name in the menu's hand, its latin name, the line about
 * it and the price, each a line to write on. The whole of what a guest reads first is here, so a
 * new item needs nothing else; everything finer is folded beside it (ItemParts).
 */
export function BlankCard({
  d,
  set,
  isNew,
  categories,
  canPrices,
  nameError,
  nameRef,
  priceRef,
  autoFocus,
  onNewCategory,
  onSubmit,
}: {
  d: DeskItem
  set: <K extends keyof DeskItem>(k: K, v: DeskItem[K]) => void
  isNew: boolean
  categories: DeskCategory[]
  canPrices: boolean
  nameError?: string
  nameRef: Ref<HTMLInputElement>
  priceRef: React.RefObject<HTMLInputElement | null>
  autoFocus: boolean
  onNewCategory: () => void
  /** Enter on the price: the card is done */
  onSubmit: () => void
}) {
  const category = categories.find((c) => c.id === d.category)
  const price = priceText(d)
  return (
    <Card as="section" tone="paper" className={P.card} aria-label="کارت آیتم" style={{ ...skinVars(category && itemSkin(d, categorySkin(category))), '--ink': INK_HEX[category?.ink ?? 'clay'] } as React.CSSProperties}>
      <div className={P.cardCat}>
        <span className={P.stamp} aria-hidden="true">
          <Emblem name={(category?.emblem ?? 'cup') as EmblemKey} size={24} />
        </span>
        <span className={P.catWord} aria-hidden="true">
          در دسته
        </span>
        <Dropdown
          label="دسته"
          value={String(d.category)}
          options={[...categories.map((c) => ({ k: String(c.id), label: (c.meal || 'always') === 'always' ? c.title : `${mealLabel(c)}: ${c.title}` })), { k: NEW_CATEGORY, label: '+ دسته تازه' }]}
          onChange={(v) => (v === NEW_CATEGORY ? onNewCategory() : set('category', Number(v)))}
        />
      </div>

      <div className={P.face}>
        <div className={P.well}>
          <PicturePicker
            shape="well"
            image={d.image}
            onChange={(img) => set('image', img)}
            alt={d.title}
            hint="بهترین نتیجه: نقاشی یا عکس تکی، با پس‌زمینه شفاف (PNG یا WebP)."
            empty={
              <span className={P.ghost} aria-hidden="true">
                <Emblem name={(category?.emblem ?? 'cup') as EmblemKey} size={58} />
              </span>
            }
          />
        </div>

        <div className={P.names}>
          <Field surface="staff" label="نام" error={nameError}>
            {(wire) => (
              <Input
                surface="staff"
                {...wire}
                ref={nameRef}
                className={`${P.line} ${P.name}`}
                value={d.title}
                maxLength={80}
                required
                autoComplete="off"
                autoFocus={autoFocus}
                enterKeyHint={isNew ? 'next' : 'done'}
                placeholder="مثلاً لته زعفرانی"
                onChange={(e) => set('title', e.target.value)}
                onKeyDown={(e) => {
                  // the quick way: the name, Enter, the price, Enter
                  if (e.key !== 'Enter' || !isNew || e.nativeEvent.isComposing) return
                  e.preventDefault()
                  priceRef.current?.focus()
                }}
              />
            )}
          </Field>
          <Field surface="staff" label="نام لاتین (اختیاری)">
            {(wire) => <Input surface="staff" {...wire} dir="ltr" lang="en" autoComplete="off" spellCheck={false} className={P.line} value={d.latinName} maxLength={80} placeholder="Saffron Latte" onChange={(e) => set('latinName', e.target.value)} />}
          </Field>
        </div>

        <div className={P.about}>
          <Field surface="staff" label="چند کلمه درباره‌اش" count={[d.description.length, 400]}>
            {(wire) => <Textarea surface="staff" {...wire} rows={2} className={`${P.line} ${P.words}`} value={d.description} maxLength={400} placeholder="چیزی که مهمان را وسوسه کند…" onChange={(e) => set('description', e.target.value)} />}
          </Field>
        </div>

        <div className={P.foot}>
          {isNew ? (
            <>
              <Field surface="staff" label="قیمت">
                {(wire) => (
                  <span className={P.priceLine}>
                    <PriceInput
                      surface="staff"
                      {...wire}
                      aria-describedby={`${wire.id}-unit`}
                      ref={priceRef}
                      className={`${P.line} ${P.price}`}
                      enterKeyHint="done"
                      placeholder="۸۵"
                      value={d.price}
                      onValue={(v) => set('price', v)}
                      onKeyDown={(e) => {
                        if (e.key !== 'Enter') return
                        e.preventDefault()
                        onSubmit()
                      }}
                    />
                    <span id={`${wire.id}-unit`}>هزار تومان</span>
                  </span>
                )}
              </Field>
              <p className={P.reads} aria-live="polite">
                {d.price !== null ? `${faMoney(d.price)} تومان` : d.variants.some((v) => v.price !== null) ? 'قیمت با نسخه‌هاست' : 'بی‌قیمت'}
              </p>
            </>
          ) : (
            <>
              <p className={P.priceNow}>
                <small>قیمت</small>
                <b>{price ? `${price} تومان` : 'هنوز ندارد'}</b>
              </p>
              {canPrices ? (
                <Link className={P.priceLink} href={`/counter/prices?item=${d.id}`}>
                  عوض کردن در «قیمت‌ها»
                </Link>
              ) : (
                <small className={P.priceHint}>با کلید «قیمت‌ها» عوض می‌شود</small>
              )}
            </>
          )}
        </div>
      </div>
    </Card>
  )
}
