import type { CollectionConfig } from 'payload'
import { allow } from '@/modules/identity/access'
import { guardFields } from '@/lib/fields/keyAccess'
import { revalidateSite } from '@/lib/revalidate'

/** What an option changes in the price, in whole tomans: more (+) or less (−) than the drink's own. */
const wholeDelta = (v: number | null | undefined) => (v === null || v === undefined || (Number.isInteger(v) && Math.abs(v) <= 100_000_000) ? true : 'فرق قیمت باید عددی درست به تومان باشد.')

/**
 * «قفسه انتخاب‌ها»: the choices many drinks share, written once («دانه قهوه»: عربیکا، ترکیبی؛
 * «شیر»: معمولی، بادام). An item ticks the shelves it takes; the guest picks at the + key.
 * «شیر بادام امروز تمام شد» is one tap here and leaves every drink at once.
 */
export const MenuChoices: CollectionConfig = {
  slug: 'menu-choices',
  labels: { singular: { fa: 'قفسه انتخاب', en: 'Choice shelf' }, plural: { fa: 'قفسه انتخاب‌ها', en: 'Choice shelves' } },
  admin: { useAsTitle: 'name', defaultColumns: ['name', 'sortOrder'], group: { fa: 'منو', en: 'Menu' } },
  defaultSort: 'sortOrder',
  access: {
    read: () => true,
    create: allow('menu'),
    update: allow('menu', 'prices', 'today'),
    delete: allow('menu'),
  },
  hooks: {
    afterChange: [({ doc, req }) => (revalidateSite(['/', '/menu'], req), doc)],
    afterDelete: [({ doc, req }) => (revalidateSite(['/', '/menu'], req), doc)],
  },
  // «منو» names the shelves; «قیمت‌ها» what each option adds or takes off; «امروز» what ran out today.
  fields: guardFields(
    [
      { name: 'name', type: 'text', required: true, localized: true, maxLength: 30, label: { fa: 'نام قفسه (مثل دانه قهوه، شیر)', en: 'Name' } },
      {
        name: 'options',
        type: 'array',
        minRows: 2,
        maxRows: 8,
        label: { fa: 'گزینه‌ها (اولی پیش‌فرض است)', en: 'Options' },
        labels: { singular: { fa: 'گزینه', en: 'Option' }, plural: { fa: 'گزینه‌ها', en: 'Options' } },
        fields: [
          {
            type: 'row',
            fields: [
              { name: 'label', type: 'text', required: true, localized: true, maxLength: 30, label: { fa: 'نام گزینه', en: 'Label' } },
              { name: 'extra', type: 'number', min: -100_000_000, max: 100_000_000, validate: wholeDelta, label: { fa: 'فرق قیمت (تومان؛ + گران‌تر، − ارزان‌تر، خالی = همان)', en: 'Price difference' } },
              { name: 'outOn', type: 'text', label: { fa: 'تمام‌شده در روز (تهران)', en: 'Out on (Tehran day)' }, admin: { description: { fa: 'از اتاق «امروز» زده می‌شود', en: 'Set from the «today» room' } } },
            ],
          },
        ],
      },
      { name: 'sortOrder', type: 'number', defaultValue: 10, label: { fa: 'ترتیب', en: 'Sort order' } },
    ],
    (name) => (name === 'extra' ? ['prices'] : name === 'outOn' ? ['menu', 'today'] : undefined),
    ['menu'],
  ),
}
