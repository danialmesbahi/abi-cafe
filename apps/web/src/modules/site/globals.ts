import type { GlobalConfig } from 'payload'
import { allow } from '@/modules/identity/access'
import { revalidateSite } from '@/lib/revalidate'
import { guardFields } from '@/lib/fields/keyAccess'
import { HOME_SECTIONS, HOME_SECTION_LABELS } from './sections'

const group = { fa: 'سایت', en: 'Site' }

/** Facts about the café. Only filled fields are emitted to structured data: nothing is invented. */
export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: { fa: 'اطلاعات کافه', en: 'Café details' },
  admin: { group },
  access: { read: () => true, update: allow('settings') },
  hooks: { afterChange: [({ doc, req }) => (revalidateSite(['/', '/menu', '/journal', '/voices', '/about'], req), doc)] },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: { fa: 'هویت', en: 'Identity' },
          fields: [
            { name: 'name', type: 'text', required: true, defaultValue: 'کافه آبی', localized: true, label: { fa: 'نام', en: 'Name' } },
            { name: 'latinName', type: 'text', defaultValue: 'Cafe Abi', label: { fa: 'نام لاتین', en: 'Latin name' } },
            {
              name: 'description',
              type: 'textarea',
              localized: true,
              maxLength: 300,
              label: { fa: 'معرفی یک‌جمله‌ای (برای موتورهای جستجو و هوش مصنوعی)', en: 'One-line description' },
            },
            { name: 'instagram', type: 'text', defaultValue: 'abicafebar', label: { fa: 'اینستاگرام (بدون @)', en: 'Instagram handle' } },
            { name: 'phone', type: 'text', label: { fa: 'تلفن', en: 'Phone' } },
          ],
        },
        {
          label: { fa: 'نشانی و ساعت', en: 'Visit' },
          fields: [
            { name: 'address', type: 'textarea', localized: true, label: { fa: 'نشانی کامل', en: 'Street address' } },
            { name: 'city', type: 'text', defaultValue: 'بوشهر', localized: true, label: { fa: 'شهر', en: 'City' } },
            {
              type: 'row',
              fields: [
                { name: 'lat', type: 'number', label: { fa: 'عرض جغرافیایی', en: 'Latitude' } },
                { name: 'lng', type: 'number', label: { fa: 'طول جغرافیایی', en: 'Longitude' } },
              ],
            },
            { name: 'mapUrl', type: 'text', label: { fa: 'پیوند نقشه (نشان / بلد / گوگل)', en: 'Map link' } },
            {
              name: 'hours',
              type: 'array',
              label: { fa: 'ساعت کار', en: 'Opening hours' },
              labels: { singular: { fa: 'بازه', en: 'Range' }, plural: { fa: 'بازه‌ها', en: 'Ranges' } },
              fields: [
                {
                  name: 'days',
                  type: 'select',
                  hasMany: true,
                  required: true,
                  label: { fa: 'روزها', en: 'Days' },
                  options: [
                    { value: 'Saturday', label: 'شنبه' },
                    { value: 'Sunday', label: 'یکشنبه' },
                    { value: 'Monday', label: 'دوشنبه' },
                    { value: 'Tuesday', label: 'سه‌شنبه' },
                    { value: 'Wednesday', label: 'چهارشنبه' },
                    { value: 'Thursday', label: 'پنجشنبه' },
                    { value: 'Friday', label: 'جمعه' },
                  ],
                },
                {
                  type: 'row',
                  fields: [
                    { name: 'opens', type: 'text', required: true, label: { fa: 'از (۲۴ ساعته، مثل 09:00)', en: 'Opens' }, validate: (v: string | null | undefined) => (!v || /^\d{2}:\d{2}$/.test(v) ? true : 'HH:MM') },
                    { name: 'closes', type: 'text', required: true, label: { fa: 'تا', en: 'Closes' }, validate: (v: string | null | undefined) => (!v || /^\d{2}:\d{2}$/.test(v) ? true : 'HH:MM') },
                  ],
                },
              ],
            },
          ],
        },
        {
          // What search and answer engines quote: the café's own story and the questions guests ask.
          // Feeds /about, its FAQ structured data and /llms.txt; only what is written here is said.
          label: { fa: 'درباره و پرسش‌ها', en: 'About & FAQ' },
          fields: [
            {
              name: 'aboutStory',
              type: 'textarea',
              localized: true,
              maxLength: 1500,
              label: { fa: 'داستان کافه (چند بند کوتاه)', en: 'About the café' },
              admin: { description: { fa: 'از کی، چه کسانی، چه چیزی آبی را آبی می‌کند. فقط واقعیت.', en: 'Facts only.' } },
            },
            {
              name: 'faq',
              type: 'array',
              maxRows: 12,
              label: { fa: 'پرسش‌های پرتکرار', en: 'FAQ' },
              labels: { singular: { fa: 'پرسش', en: 'Question' }, plural: { fa: 'پرسش‌ها', en: 'Questions' } },
              fields: [
                { name: 'question', type: 'text', required: true, localized: true, maxLength: 120, label: { fa: 'پرسش', en: 'Question' } },
                { name: 'answer', type: 'textarea', required: true, localized: true, maxLength: 500, label: { fa: 'جواب کوتاه', en: 'Answer' } },
              ],
            },
            {
              name: 'profiles',
              type: 'array',
              maxRows: 8,
              label: { fa: 'صفحه کافه در جاهای دیگر (گوگل مپ، نشان، بلد، تلگرام…)', en: 'Other profiles' },
              labels: { singular: { fa: 'پیوند', en: 'Link' }, plural: { fa: 'پیوندها', en: 'Links' } },
              fields: [
                {
                  name: 'url',
                  type: 'text',
                  required: true,
                  label: { fa: 'نشانی کامل (https://…)', en: 'URL' },
                  validate: (v: string | null | undefined) => (!v || /^https:\/\/[^\s]+$/.test(v) ? true : 'https://…'),
                },
              ],
            },
          ],
        },
        {
          label: { fa: 'منو', en: 'Menu' },
          fields: [
            { name: 'showPrices', type: 'checkbox', defaultValue: true, label: { fa: 'نمایش قیمت‌ها', en: 'Show prices' } },
            { name: 'priceUnitNote', type: 'text', localized: true, defaultValue: 'قیمت‌ها به تومان است.', label: { fa: 'یادداشت واحد قیمت', en: 'Price unit note' } },
            {
              name: 'taxPercent',
              type: 'number',
              defaultValue: 10,
              min: 0,
              max: 30,
              label: { fa: 'مالیات بر ارزش افزوده (درصد)', en: 'VAT (percent)' },
              admin: { description: { fa: 'روی جمع سینی مهمان حساب می‌شود و بالای منو گفته می‌شود؛ صفر یعنی بدون مالیات.', en: 'Added to the guest tray total and noted at the top of the menu; 0 = none.' } },
            },
            {
              name: 'offMenuNote',
              type: 'textarea',
              localized: true,
              label: { fa: 'یادداشت پایین منو', en: 'Off-menu note' },
            },
          ],
        },
      ],
    },
  ],
}

/**
 * Homepage: curated composition with editable *content* and the order of its sections.
 * Staff choose words, photographs, which items/stories/voices appear and which section
 * comes after which (the harbour always stays first); the art direction stays intact.
 */
export const HomePage: GlobalConfig = {
  slug: 'home-page',
  label: { fa: 'صفحه اول', en: 'Homepage' },
  admin: { group },
  // «صفحه اول» owns the page; the person behind the bar may write the day's announcement.
  access: { read: () => true, update: allow('home', 'today') },
  hooks: { afterChange: [({ doc, req }) => (revalidateSite(['/', '/menu'], req), doc)] },
  fields: guardFields([
    {
      type: 'tabs',
      tabs: [
        {
          label: { fa: 'آغاز', en: 'Opening' },
          fields: [
            { name: 'headline', type: 'text', required: true, defaultValue: 'آبی منتظرته', localized: true, maxLength: 28, label: { fa: 'تیتر بزرگ', en: 'Headline' } },
            { name: 'lede', type: 'textarea', localized: true, maxLength: 220, label: { fa: 'جمله زیر تیتر', en: 'Lede' } },
            { name: 'heroImage', type: 'upload', relationTo: 'media', label: { fa: 'عکس آغاز', en: 'Hero photo' } },
            { name: 'announcement', type: 'text', localized: true, maxLength: 70, label: { fa: 'اعلان کوتاه (اختیاری)', en: 'Announcement' } },
          ],
        },
        {
          label: { fa: 'پیشنهاد امروز', en: 'Picks' },
          fields: [
            {
              name: 'counterTitle',
              type: 'text',
              localized: true,
              defaultValue: 'امروز این‌ها را بچش',
              maxLength: 60,
              label: { fa: 'تیتر بخش «پیشنهاد امروز» (زیر آغاز صفحه)', en: 'Picks title' },
            },
            {
              name: 'featuredItems',
              type: 'relationship',
              relationTo: 'menu-items',
              hasMany: true,
              maxRows: 4,
              label: { fa: 'آیتم‌های پیشنهادی (خالی = ویژه‌ها و پیشنهاد باریستا)', en: 'Featured items' },
            },
          ],
        },
        {
          label: { fa: 'دیوار', en: 'The wall' },
          fields: [
            { name: 'wallTitle', type: 'text', localized: true, defaultValue: 'روی دیوار', label: { fa: 'عنوان', en: 'Title' } },
            { name: 'wallText', type: 'textarea', localized: true, label: { fa: 'متن', en: 'Text' } },
            { name: 'wallImage', type: 'upload', relationTo: 'media', label: { fa: 'عکس', en: 'Photo' } },
            { name: 'wallArtist', type: 'text', localized: true, label: { fa: 'نام هنرمند (اختیاری)', en: 'Artist' } },
            { name: 'wallLink', type: 'relationship', relationTo: 'posts', label: { fa: 'نوشته مرتبط', en: 'Related story' } },
          ],
        },
        {
          label: { fa: 'چیدمان', en: 'Layout' },
          fields: [
            {
              name: 'sections',
              type: 'select',
              hasMany: true,
              options: HOME_SECTIONS.map((value) => ({ value, label: HOME_SECTION_LABELS[value] })),
              label: { fa: 'ترتیب بخش‌ها زیر آغاز صفحه (از بالا به پایین؛ خالی = ترتیب اصلی)', en: 'Section order below the opening' },
            },
          ],
        },
        {
          label: { fa: 'مجله و نظر', en: 'Journal & feedback' },
          fields: [
            {
              name: 'featuredPosts',
              type: 'relationship',
              relationTo: 'posts',
              hasMany: true,
              maxRows: 4,
              label: { fa: 'نوشته‌های منتخب (خالی = تازه‌ترین‌ها)', en: 'Featured posts' },
            },
            {
              name: 'survey',
              type: 'relationship',
              relationTo: 'surveys',
              label: { fa: 'نظرسنجی دعوت‌شده (خالی = آخرین نظرسنجی باز)', en: 'Invited survey' },
            },
          ],
        },
      ],
    },
  ], (name) => (name === 'announcement' ? ['home', 'today'] : undefined), ['home']),
}
