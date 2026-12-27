import type { CollectionConfig } from 'payload'
import { allow, allowField, nobody } from '@/modules/identity/access'

/**
 * Stored answers. Created only by the public route handler (validated + rate limited);
 * never writable through the generic API. Staff can read; only admins delete.
 */
export const SurveyResponses: CollectionConfig = {
  slug: 'survey-responses',
  labels: { singular: { fa: 'پاسخ نظرسنجی', en: 'Survey response' }, plural: { fa: 'پاسخ‌های نظرسنجی', en: 'Survey responses' } },
  admin: {
    useAsTitle: 'id',
    defaultColumns: ['survey', 'createdAt', 'source'],
    group: { fa: 'نظرها', en: 'Feedback' },
  },
  access: { read: allow('surveys'), create: nobody, update: nobody, delete: allow('staff') },
  fields: [
    { name: 'survey', type: 'relationship', relationTo: 'surveys', required: true, index: true, label: { fa: 'نظرسنجی', en: 'Survey' } },
    { name: 'answers', type: 'json', required: true, label: { fa: 'پاسخ‌ها', en: 'Answers' } },
    { name: 'source', type: 'text', label: { fa: 'ورودی (وب / QR)', en: 'Source' } },
    { name: 'elapsedSec', type: 'number', label: { fa: 'مدت پاسخ‌گویی (ثانیه)', en: 'Elapsed (s)' } },
    // the guest's card (every answer since 1405/10; none while the cards are off, or once the card is gone)
    { name: 'member', type: 'relationship', relationTo: 'members', index: true, admin: { hidden: true }, access: { read: allowField('surveys', 'staff'), create: () => false, update: () => false } },
    { name: 'ipHash', type: 'text', index: true, access: { read: () => false }, admin: { hidden: true } },
    { name: 'visitorKey', type: 'text', index: true, access: { read: () => false }, admin: { hidden: true } },
  ],
}
