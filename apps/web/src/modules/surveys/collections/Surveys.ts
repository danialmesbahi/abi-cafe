import type { Block, CollectionConfig, Field } from 'payload'
import { isEditor, isEditorOrModerator } from '@/modules/identity/access'
import { hasRole, type Role } from '@/modules/identity/access'
import { slugField } from '@/lib/fields/slug'
import { revalidateSite } from '@/lib/revalidate'
import { aggregateSurvey, responsesToCsv } from '../results'
import { toQuestionShapes } from '../shape'

const common: Field[] = [
  { name: 'prompt', type: 'text', required: true, localized: true, label: { fa: 'پرسش', en: 'Question' } },
  { name: 'help', type: 'text', localized: true, label: { fa: 'راهنما (اختیاری)', en: 'Help text' } },
  { name: 'required', type: 'checkbox', defaultValue: false, label: { fa: 'پاسخ اجباری', en: 'Required' } },
]

const options: Field = {
  name: 'options',
  type: 'array',
  minRows: 2,
  maxRows: 12,
  label: { fa: 'گزینه‌ها', en: 'Options' },
  labels: { singular: { fa: 'گزینه', en: 'Option' }, plural: { fa: 'گزینه‌ها', en: 'Options' } },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'label', type: 'text', required: true, localized: true, label: { fa: 'متن', en: 'Label' } },
        {
          name: 'value',
          type: 'text',
          required: true,
          label: { fa: 'کد (برای گزارش؛ پس از انتشار تغییر ندهید)', en: 'Value' },
          validate: (v: string | null | undefined) => (!v || /^[a-z0-9_-]{1,40}$/.test(v) ? true : 'a-z, 0-9, _ -'),
        },
      ],
    },
  ],
}

const block = (slug: string, fa: string, en: string, extra: Field[] = []): Block => ({
  slug,
  labels: { singular: { fa, en }, plural: { fa, en } },
  fields: [...common, ...extra],
})

export const questionBlocks: Block[] = [
  block('single', 'تک‌گزینه‌ای', 'Single choice', [options]),
  block('multiple', 'چندگزینه‌ای', 'Multiple choice', [options]),
  block('rating', 'امتیاز (۱ تا ۵)', 'Rating', [
    {
      name: 'max',
      type: 'number',
      defaultValue: 5,
      min: 3,
      max: 10,
      label: { fa: 'بیشترین امتیاز', en: 'Max' },
    },
  ]),
  block('scale', 'طیف (مثلاً ۰ تا ۱۰)', 'Scale', [
    {
      type: 'row',
      fields: [
        { name: 'min', type: 'number', defaultValue: 0, label: { fa: 'از', en: 'Min' } },
        { name: 'max', type: 'number', defaultValue: 10, label: { fa: 'تا', en: 'Max' } },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'minLabel', type: 'text', localized: true, label: { fa: 'برچسب ابتدا', en: 'Min label' } },
        { name: 'maxLabel', type: 'text', localized: true, label: { fa: 'برچسب انتها', en: 'Max label' } },
      ],
    },
  ]),
  block('text', 'متن آزاد', 'Free text', [
    { name: 'maxLength', type: 'number', defaultValue: 600, min: 20, max: 2000, label: { fa: 'حداکثر نویسه', en: 'Max length' } },
    { name: 'placeholder', type: 'text', localized: true, label: { fa: 'متن راهنما داخل کادر', en: 'Placeholder' } },
  ]),
  block('mood', 'حال و هوا', 'Mood'),
  block('voice', 'پاسخ صوتی (اختیاری)', 'Voice answer'),
]

export const Surveys: CollectionConfig = {
  slug: 'surveys',
  labels: { singular: { fa: 'نظرسنجی', en: 'Survey' }, plural: { fa: 'نظرسنجی‌ها', en: 'Surveys' } },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'status', 'responseCount', 'updatedAt'],
    group: { fa: 'نظرها', en: 'Feedback' },
    preview: (doc) => (doc?.slug ? `/surveys/${doc.slug}` : null),
  },
  access: {
    read: ({ req }) => (req.user ? true : { status: { in: ['open', 'closed'] } }),
    create: isEditor,
    update: isEditor,
    delete: isEditor,
  },
  hooks: {
    afterChange: [({ doc, req }) => (revalidateSite(['/', '/surveys', `/surveys/${doc.slug}`], req), doc)],
  },
  endpoints: [
    {
      path: '/:id/results',
      method: 'get',
      handler: async (req) => {
        if (!hasRole(req.user as { roles?: Role[] }, 'editor', 'moderator')) return Response.json({ error: 'forbidden' }, { status: 403 })
        const id = req.routeParams?.id as string
        const survey = await req.payload.findByID({ collection: 'surveys', id, depth: 0, req })
        const responses = await req.payload.find({
          collection: 'survey-responses',
          where: { survey: { equals: id } },
          limit: 5000,
          depth: 0,
          sort: '-createdAt',
          overrideAccess: true,
        })
        return Response.json(aggregateSurvey(toQuestionShapes(survey.questions ?? []), survey.questions ?? [], responses.docs))
      },
    },
    {
      path: '/:id/export.csv',
      method: 'get',
      handler: async (req) => {
        if (!hasRole(req.user as { roles?: Role[] }, 'editor', 'moderator')) return new Response('forbidden', { status: 403 })
        const id = req.routeParams?.id as string
        const survey = await req.payload.findByID({ collection: 'surveys', id, depth: 0, req })
        const responses = await req.payload.find({
          collection: 'survey-responses',
          where: { survey: { equals: id } },
          limit: 20000,
          depth: 0,
          sort: 'createdAt',
          overrideAccess: true,
        })
        const csv = responsesToCsv(survey.questions ?? [], responses.docs)
        return new Response('﻿' + csv, {
          headers: {
            'Content-Type': 'text/csv; charset=utf-8',
            'Content-Disposition': `attachment; filename="survey-${survey.slug ?? id}.csv"`,
            'Cache-Control': 'no-store',
          },
        })
      },
    },
  ],
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: { fa: 'پرسش‌ها', en: 'Questions' },
          fields: [
            { name: 'title', type: 'text', required: true, localized: true, label: { fa: 'عنوان', en: 'Title' } },
            { name: 'intro', type: 'textarea', localized: true, label: { fa: 'متن آغاز', en: 'Intro' } },
            {
              name: 'questions',
              type: 'blocks',
              blocks: questionBlocks,
              minRows: 1,
              maxRows: 20,
              label: { fa: 'پرسش‌ها', en: 'Questions' },
            },
            { name: 'outro', type: 'textarea', localized: true, label: { fa: 'پیام پایان (تشکر)', en: 'Thank-you message' } },
          ],
        },
        {
          label: { fa: 'نتایج', en: 'Results' },
          fields: [
            {
              name: 'resultsView',
              type: 'ui',
              admin: { components: { Field: '/modules/surveys/admin/SurveyResults#SurveyResults' } },
            },
          ],
        },
      ],
    },
    slugField('title'),
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'draft',
      index: true,
      label: { fa: 'وضعیت', en: 'Status' },
      options: [
        { value: 'draft', label: { fa: 'پیش‌نویس', en: 'Draft' } },
        { value: 'open', label: { fa: 'باز', en: 'Open' } },
        { value: 'closed', label: { fa: 'بسته', en: 'Closed' } },
      ],
      admin: { position: 'sidebar' },
    },
    {
      name: 'closesAt',
      type: 'date',
      label: { fa: 'بسته شدن خودکار', en: 'Closes at' },
      admin: { position: 'sidebar' },
    },
    {
      name: 'oncePerVisitor',
      type: 'checkbox',
      defaultValue: true,
      label: { fa: 'هر نفر فقط یک بار', en: 'Once per visitor' },
      admin: { position: 'sidebar' },
    },
    {
      name: 'responseCount',
      type: 'number',
      defaultValue: 0,
      label: { fa: 'تعداد پاسخ', en: 'Responses' },
      admin: { position: 'sidebar', readOnly: true },
      access: { update: () => false },
    },
  ],
}

export const surveyResultsAccess = isEditorOrModerator
