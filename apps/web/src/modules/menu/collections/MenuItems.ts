import type { CollectionConfig } from 'payload'
import { isEditor } from '@/modules/identity/access'
import { revalidateSite } from '@/lib/revalidate'
import { slugField } from '@/lib/fields/slug'
import { DIET_TAGS, ITEM_STATUS } from '../constants'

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
    create: isEditor,
    update: isEditor,
    delete: isEditor,
  },
  hooks: {
    afterChange: [({ doc, req }) => (revalidateSite(['/', '/menu'], req), doc)],
    afterDelete: [({ doc, req }) => (revalidateSite(['/', '/menu'], req), doc)],
  },
  fields: [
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
                    { name: 'price', type: 'number', min: 0, label: { fa: 'قیمت (خالی = همان قیمت اصلی)', en: 'Price' } },
                  ],
                },
              ],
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
              label: { fa: 'عکس', en: 'Photo' },
              admin: { description: { fa: 'عکس واقعی از کافه؛ بدون عکس، طراحی تایپوگرافیک نمایش داده می‌شود.', en: 'Optional.' } },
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
              type: 'row',
              fields: [
                { name: 'isSpecial', type: 'checkbox', label: { fa: 'ویژهٔ امروز', en: 'Special' } },
                { name: 'isRecommended', type: 'checkbox', label: { fa: 'پیشنهاد باریستا', en: 'Barista pick' } },
                { name: 'isNew', type: 'checkbox', label: { fa: 'تازه', en: 'New' } },
              ],
            },
            {
              name: 'specialNote',
              type: 'text',
              localized: true,
              maxLength: 90,
              label: { fa: 'جملهٔ کوتاه برای ویژه/پیشنهاد', en: 'Special note' },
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
      ],
    },
    slugField('title'),
  ],
}
