import type { CollectionConfig } from 'payload'
import { isAdmin, isEditorOrModerator, nobody } from '@/modules/identity/access'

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
  access: { read: isEditorOrModerator, create: nobody, update: nobody, delete: isAdmin },
  fields: [
    { name: 'survey', type: 'relationship', relationTo: 'surveys', required: true, index: true, label: { fa: 'نظرسنجی', en: 'Survey' } },
    { name: 'answers', type: 'json', required: true, label: { fa: 'پاسخ‌ها', en: 'Answers' } },
    { name: 'source', type: 'text', label: { fa: 'ورودی (وب / QR)', en: 'Source' } },
    { name: 'elapsedSec', type: 'number', label: { fa: 'مدت پاسخ‌گویی (ثانیه)', en: 'Elapsed (s)' } },
    { name: 'ipHash', type: 'text', index: true, access: { read: () => false }, admin: { hidden: true } },
    { name: 'visitorKey', type: 'text', index: true, access: { read: () => false }, admin: { hidden: true } },
  ],
}
