import type { CollectionConfig } from 'payload'
import { allow } from '@/modules/identity/access'
import { guardFields } from '@/lib/fields/keyAccess'
import { revalidateSite } from '@/lib/revalidate'
import { slugField } from '@/lib/fields/slug'
import { DIET_TAGS, INGREDIENTS, ITEM_STATUS } from '../constants'
import { recordPriceChanges } from './PriceChanges'
import { SKINS } from '../skins'

/** Prices are whole tomans (no decimals, no negatives). */
const wholeToman = (v: number | null | undefined) => (v === null || v === undefined || (Number.isInteger(v) && v >= 0 && v <= 100_000_000) ? true : 'قیمت باید عددی درست به تومان باشد.')

/** What the person behind the bar may change through the day (the «امروز» key). */
const DAILY = ['status', 'soldOutOn', 'isSpecial', 'isRecommended', 'specialNote']

export const MenuItems: CollectionConfig = {
  slug: 'menu-items',
  labels: { singular: { fa: 'آیتم منو', en: 'Menu item' }, plural: { fa: 'آیتم‌های منو', en: 'Menu items' } },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'price', 'status', 'isSpecial', 'isRecommended'],
    group: { fa: 'منو', en: 'Menu' },
    listSearchableFields: ['title', 'slug'],
  },
  defaultSort: 'sortOrder',
  access: {
    // Hidden items are never exposed publicly.
    read: ({ req }) => (req.user ? true : { status: { not_equals: 'hidden' } }),
    create: allow('menu'),
    // Field-level keys decide what each person may change (see `fields` below).
    update: allow('menu', 'prices', 'today'),
    delete: allow('menu'),
  },
  hooks: {
    afterChange: [({ doc, req }) => (revalidateSite(['/', '/menu'], req), doc), recordPriceChanges],
    afterDelete: [({ doc, req }) => (revalidateSite(['/', '/menu'], req), doc)],
  },
  // «منو» changes everything; «قیمت‌ها» only prices; «امروز» availability and the day's specials.
  fields: guardFields(
    [
    {
      type: 'tabs',
      tabs: [
        {
          label: { fa: 'اصلی', en: 'Main' },
          fields: [
            { name: 'title', type: 'text', required: true, localized: true, label: { fa: 'نام', en: 'Name' } },
            {
              name: 'latinName',
              type: 'text',
              label: { fa: 'نام لاتین (اختیاری)', en: 'Latin name' },
              admin: { description: { fa: 'مثلاً Iced Latte؛ برای مهمان‌های غیرفارسی‌زبان و جستجو.', en: 'Shown small beneath the Persian name.' } },
            },
            {
              name: 'category',
              type: 'relationship',
              relationTo: 'menu-categories',
              required: true,
              index: true,
              label: { fa: 'دسته', en: 'Category' },
            },
            {
              name: 'description',
              type: 'textarea',
              localized: true,
              maxLength: 400,
              label: { fa: 'توضیح', en: 'Description' },
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'price',
                  type: 'number',
                  min: 0,
                  max: 100_000_000,
                  validate: wholeToman,
                  label: { fa: 'قیمت (تومان)', en: 'Price (Toman)' },
                  admin: { description: { fa: 'خالی = قیمت نمایش داده نمی‌شود.', en: 'Empty hides the price.' } },
                },
                {
                  name: 'priceNote',
                  type: 'text',
                  localized: true,
                  label: { fa: 'یادداشت قیمت', en: 'Price note' },
                  admin: { description: { fa: 'مثلاً «هر برش»', en: 'e.g. "per slice"' } },
                },
              ],
            },
            {
              name: 'variants',
              type: 'array',
              label: { fa: 'نسخه‌ها (مثل کلاسیک / سودا)', en: 'Variants' },
              labels: { singular: { fa: 'نسخه', en: 'Variant' }, plural: { fa: 'نسخه‌ها', en: 'Variants' } },
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'label', type: 'text', required: true, localized: true, label: { fa: 'نام نسخه', en: 'Label' } },
                    { name: 'price', type: 'number', min: 0, max: 100_000_000, validate: wholeToman, label: { fa: 'قیمت (خالی = همان قیمت اصلی)', en: 'Price' } },
                  ],
                },
              ],
            },
            {
              name: 'choices',
              type: 'relationship',
              relationTo: 'menu-choices',
              hasMany: true,
              label: { fa: 'انتخاب‌ها از قفسه (مثل دانه قهوه، شیر)', en: 'Choices' },
              admin: { description: { fa: 'مهمان کنار دکمه‌ی + انتخاب می‌کند؛ قفسه‌ها در «قفسه انتخاب‌ها» تعریف می‌شوند.', en: 'Picked by the guest at the + key.' } },
            },
            {
              name: 'ingredients',
              type: 'array',
              label: { fa: 'ترکیبات', en: 'Ingredients' },
              labels: { singular: { fa: 'ترکیب', en: 'Ingredient' }, plural: { fa: 'ترکیبات', en: 'Ingredients' } },
              fields: [{ name: 'name', type: 'text', required: true, localized: true, label: { fa: 'نام', en: 'Name' } }],
            },
            {
              name: 'image',
              type: 'upload',
              relationTo: 'media',
              label: { fa: 'تصویر (ترجیحاً PNG با پس‌زمینه شفاف)', en: 'Illustration / photo' },
              admin: { description: { fa: 'تصویر تکی نوشیدنی با پس‌زمینه شفاف بهترین نتیجه را روی کارت‌های منو می‌دهد.', en: 'A single object on a transparent background works best.' } },
            },
          ],
        },
        {
          label: { fa: 'طعم و فنجان', en: 'Taste & cup' },
          description: { fa: 'این‌ها «نقشه طعم» و نمودار «در فنجان» را می‌سازند.', en: 'Feeds the flavour map and the cup diagram.' },
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'strength', type: 'number', min: 0, max: 10, label: { fa: 'قدرت / شدت (۰ تا ۱۰)', en: 'Strength 0–10' } },
                { name: 'sweetness', type: 'number', min: 0, max: 10, label: { fa: 'شیرینی (۰ تا ۱۰)', en: 'Sweetness 0–10' } },
              ],
            },
            {
              name: 'layers',
              type: 'array',
              label: { fa: 'لایه‌های فنجان (از پایین به بالا)', en: 'Cup layers (bottom → top)' },
              labels: { singular: { fa: 'لایه', en: 'Layer' }, plural: { fa: 'لایه‌ها', en: 'Layers' } },
              maxRows: 6,
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'ingredient', type: 'select', required: true, options: INGREDIENTS.map((i) => ({ value: i.value, label: i.label })), label: { fa: 'چه چیزی', en: 'Ingredient' } },
                    { name: 'share', type: 'number', required: true, min: 1, max: 100, label: { fa: 'سهم (درصد)', en: 'Share %' } },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: { fa: 'وضعیت و نمایش', en: 'Status' },
          fields: [
            {
              name: 'status',
              type: 'select',
              options: [...ITEM_STATUS],
              defaultValue: 'available',
              required: true,
              index: true,
              label: { fa: 'وضعیت', en: 'Status' },
            },
            {
              // «تموم شد برای امروز»: the Tehran date it ran out. Tomorrow it simply no longer matches.
              name: 'soldOutOn',
              type: 'text',
              label: { fa: 'تمام‌شده در روزِ', en: 'Sold out on (Tehran date)' },
              admin: { readOnly: true, description: { fa: 'از «امروز پشت پیشخوان» زده می‌شود و فردا خودش برمی‌گردد.', en: 'Set from the today board; clears itself tomorrow.' } },
              validate: (v: string | null | undefined) => (!v || /^\d{4}-\d{2}-\d{2}$/.test(v) ? true : 'YYYY-MM-DD'),
            },
            {
              type: 'row',
              fields: [
                { name: 'isSpecial', type: 'checkbox', label: { fa: 'ویژه امروز', en: 'Special' } },
                { name: 'isRecommended', type: 'checkbox', label: { fa: 'پیشنهاد باریستا', en: 'Barista pick' } },
                { name: 'isNew', type: 'checkbox', label: { fa: 'تازه', en: 'New' } },
              ],
            },
            {
              name: 'specialNote',
              type: 'text',
              localized: true,
              maxLength: 90,
              label: { fa: 'جمله کوتاه برای ویژه/پیشنهاد', en: 'Special note' },
            },
            {
              // its card's own dress on the menu (skins.ts); empty: its category's
              name: 'cardSkin',
              type: 'select',
              options: SKINS.map(({ value, label }) => ({ value, label })),
              label: { fa: 'پوسته کارت (خالی: مثل دسته‌اش)', en: 'Card skin (empty: as its category)' },
            },
            {
              name: 'tags',
              type: 'select',
              hasMany: true,
              options: [...DIET_TAGS],
              label: { fa: 'برچسب‌ها', en: 'Tags' },
            },
            { name: 'sortOrder', type: 'number', defaultValue: 10, label: { fa: 'ترتیب در دسته', en: 'Sort order' } },
          ],
        },
        {
          // «فقط تیرماه»: served only between two Tehran days, never again after (see modules/menu/season.ts).
          label: { fa: 'فصلی', en: 'Seasonal' },
          description: {
            fa: 'آیتمی که فقط در یک بازه سرو می‌شود (مثلاً فقط تیرماه) و بعد از آن دیگر هرگز. پیش از روز اول و بعد از روز آخر خودش از منو بیرون است. راحت‌تر: از اتاق «منو» در پشت پیشخوان، با ماه شمسی.',
            en: 'Served only between two days, never again after. Easier from the counter’s menu room.',
          },
          fields: [
            { name: 'seasonal', type: 'checkbox', label: { fa: 'فصلی است', en: 'Seasonal' } },
            {
              type: 'row',
              fields: [
                {
                  name: 'seasonStart',
                  type: 'text',
                  label: { fa: 'روز اول (میلادی، YYYY-MM-DD)', en: 'First day (YYYY-MM-DD)' },
                  admin: { condition: (_, s) => Boolean(s?.seasonal) },
                  validate: (v: string | null | undefined, { siblingData }: { siblingData: { seasonal?: boolean } }) =>
                    siblingData?.seasonal && !v ? 'روز اول را بگذار.' : !v || /^\d{4}-\d{2}-\d{2}$/.test(v) ? true : 'YYYY-MM-DD',
                },
                {
                  name: 'seasonEnd',
                  type: 'text',
                  label: { fa: 'روز آخر (میلادی، YYYY-MM-DD)', en: 'Last day (YYYY-MM-DD)' },
                  admin: { condition: (_, s) => Boolean(s?.seasonal) },
                  validate: (v: string | null | undefined, { siblingData }: { siblingData: { seasonal?: boolean; seasonStart?: string } }) =>
                    siblingData?.seasonal && !v
                      ? 'روز آخر را بگذار.'
                      : v && !/^\d{4}-\d{2}-\d{2}$/.test(v)
                        ? 'YYYY-MM-DD'
                        : v && siblingData?.seasonStart && v < siblingData.seasonStart
                          ? 'روز آخر پیش از روز اول است.'
                          : true,
                },
              ],
            },
            {
              name: 'seasonLabel',
              type: 'text',
              localized: true,
              maxLength: 40,
              label: { fa: 'برچسب (خالی = خودکار، مثل «فقط تیرماه»)', en: 'Label (empty = automatic)' },
              admin: { condition: (_, s) => Boolean(s?.seasonal) },
            },
            {
              name: 'seasonNote',
              type: 'textarea',
              localized: true,
              maxLength: 160,
              label: { fa: 'قصه‌اش: چرا فقط همین فصل', en: 'Why only this season' },
              admin: { condition: (_, s) => Boolean(s?.seasonal) },
            },
          ],
        },
      ],
    },
    slugField('title'),
    ],
    (name) => (name === 'price' ? ['prices'] : DAILY.includes(name) ? ['menu', 'today'] : undefined),
    ['menu'],
  ),
}
