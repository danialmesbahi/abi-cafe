import { APIError, type CollectionBeforeValidateHook, type CollectionAfterChangeHook, type CollectionConfig, type GlobalConfig } from 'payload'
import { PHOTO_MIME_TYPES } from '@abi/contracts/constants'
import { NAME_MAX } from '@abi/contracts/games'
import { MANUAL_POINTS_MAX as MANUAL_MAX, POINTS_NOTE_MAX } from '@abi/contracts/members'
import { cleanFa, formatNumber } from '@/lib/persian'
import { allow } from '@/modules/identity/access'
import { holds } from '@/modules/identity/keys'
import { tehranDate } from '@/lib/tehran'
import { cleanRules, pointsFor, rulesProblem } from './ranks'

/**
 * «کارت آبی»: guests' own cards, kept apart from the staff's `users`. A guest never signs in to
 * Payload: the site's routes (`app/api/public/members/*`) sign them in with a code by SMS and an
 * httpOnly cookie of their own (see ./server.ts). Staff read and edit cards only through these
 * collections' rules.
 */
const group = { fa: 'مهمان‌ها', en: 'Guests' }
const hidden = ({ user }: { user: unknown }) => !holds(user as never, 'staff')

export const Members: CollectionConfig = {
  slug: 'members',
  labels: { singular: { fa: 'کارت آبی', en: 'Member' }, plural: { fa: 'کارت‌های آبی', en: 'Members' } },
  admin: { group, useAsTitle: 'name', defaultColumns: ['name', 'phoneMasked', 'status', 'lastSeenAt', 'createdAt'], hidden },
  access: { read: allow('staff'), create: () => false, update: allow('staff'), delete: allow('staff') },
  timestamps: true,
  fields: [
    // the number is only ever looked up by its HMAC, and kept sealed (AES-GCM) for the staff's book
    { name: 'phoneKey', type: 'text', required: true, unique: true, index: true, admin: { hidden: true } },
    { name: 'phoneSealed', type: 'text', required: true, admin: { hidden: true } },
    { name: 'phoneMasked', type: 'text', label: { fa: 'شماره', en: 'Phone' }, admin: { readOnly: true } },
    {
      name: 'name',
      type: 'text',
      maxLength: NAME_MAX,
      label: { fa: 'اسم', en: 'Name' },
      hooks: { beforeChange: [({ value }) => (typeof value === 'string' ? cleanFa(value) : value)] },
    },
    { name: 'avatar', type: 'text', defaultValue: 'cappuccino', label: { fa: 'نوشیدنی', en: 'Drink' } },
    { name: 'photo', type: 'upload', relationTo: 'member-photos', label: { fa: 'عکس', en: 'Photo' } },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'active',
      index: true,
      label: { fa: 'وضعیت', en: 'Status' },
      options: [
        { value: 'active', label: { fa: 'فعال', en: 'Active' } },
        { value: 'blocked', label: { fa: 'مسدود', en: 'Blocked' } },
      ],
    },
    { name: 'consentAt', type: 'date', label: { fa: 'پذیرش حریم خصوصی', en: 'Consent' }, admin: { readOnly: true } },
    { name: 'consentVersion', type: 'text', admin: { readOnly: true } },
    {
      name: 'theme',
      type: 'select',
      defaultValue: 'system',
      label: { fa: 'حالت نمایش', en: 'Display mode' },
      admin: { readOnly: true },
      options: [
        { value: 'system', label: { fa: 'مثل دستگاه', en: 'System' } },
        { value: 'light', label: { fa: 'روشن', en: 'Light' } },
        { value: 'dark', label: { fa: 'تاریک', en: 'Dark' } },
      ],
    },
    { name: 'marketingOptIn', type: 'checkbox', defaultValue: false, label: { fa: 'پیامک خبری می‌خواهد', en: 'Marketing SMS' }, admin: { readOnly: true } },
    { name: 'lastSeenAt', type: 'date', index: true, label: { fa: 'آخرین بازدید', en: 'Last seen' }, admin: { readOnly: true } },
    // the rank the guest last saw: one higher or lower now gets its moment, once, on any phone
    { name: 'seenTier', type: 'number', defaultValue: 0, admin: { hidden: true }, access: { read: () => false, create: () => false, update: () => false } },
    { name: 'staffNote', type: 'textarea', maxLength: 500, label: { fa: 'یادداشت کارکنان', en: 'Staff note' } },
    // «عضو ۰۰۷»: handed out in order when the card is made
    { name: 'memberNo', type: 'number', unique: true, index: true, label: { fa: 'شماره عضویت', en: 'Member no.' }, admin: { readOnly: true }, access: { create: () => false, update: () => false } },
    // the card's permanent code (./cardCode.ts): found only by its HMAC and kept sealed, like the phone number. Only «امتیاز» can issue a new one.
    { name: 'codeKey', type: 'text', unique: true, index: true, admin: { hidden: true }, access: { read: () => false, create: () => false, update: ({ req }) => holds(req.user as never, 'points') } },
    { name: 'codeSecret', type: 'text', admin: { hidden: true }, access: { read: () => false, create: () => false, update: ({ req }) => holds(req.user as never, 'points') } },
    // the rank gifts already handed over at the till (./ranks.ts → giftsWaiting); only «امتیاز» adds one
    { name: 'rankGifts', type: 'json', admin: { hidden: true }, access: { read: () => false, create: () => false, update: ({ req }) => holds(req.user as never, 'points') } },
    // the highest rank whose missions are done (./ranks.ts); empty on a card from before missions existed
    { name: 'unlockedTier', type: 'number', admin: { hidden: true }, access: { read: () => false, create: () => false, update: () => false } },
    // unused: a printed card carries the card's own code (above)
    { name: 'printedCode', type: 'text', unique: true, index: true, label: { fa: 'کد کارت چاپی', en: 'Printed card code' }, admin: { readOnly: true }, access: { create: () => false, update: () => false } },
  ],
}

export const MemberSessions: CollectionConfig = {
  slug: 'member-sessions',
  labels: { singular: { fa: 'ورود کارت', en: 'Member session' }, plural: { fa: 'ورودهای کارت', en: 'Member sessions' } },
  admin: { group, hidden: true },
  access: { read: allow('staff'), create: () => false, update: () => false, delete: allow('staff') },
  timestamps: true,
  fields: [
    { name: 'member', type: 'relationship', relationTo: 'members', required: true, index: true },
    { name: 'secretHash', type: 'text', required: true },
    { name: 'expiresAt', type: 'date', required: true, index: true },
    { name: 'lastSeenAt', type: 'date' },
    { name: 'device', type: 'text', maxLength: 80 },
  ],
}

/** One code sent by SMS. Only its HMAC is kept, and only for a day (for the daily limit). */
export const MemberCodes: CollectionConfig = {
  slug: 'member-codes',
  labels: { singular: { fa: 'کد ورود', en: 'Sign-in code' }, plural: { fa: 'کدهای ورود', en: 'Sign-in codes' } },
  admin: { group, hidden: true },
  access: { read: allow('staff'), create: () => false, update: () => false, delete: allow('staff') },
  timestamps: true,
  fields: [
    { name: 'phoneKey', type: 'text', required: true, index: true },
    { name: 'codeHash', type: 'text', required: true },
    { name: 'expiresAt', type: 'date', required: true },
    { name: 'tries', type: 'number', defaultValue: 0 },
    { name: 'used', type: 'checkbox', defaultValue: false },
  ],
}

/**
 * The face on a card. Shown with the guest's name wherever it appears, with no review (the
 * manager's choice); staff can remove it from the card. Re-encoded to WebP, so the original
 * file and its EXIF/GPS are never stored.
 */
export const MemberPhotos: CollectionConfig = {
  slug: 'member-photos',
  labels: { singular: { fa: 'عکس کارت', en: 'Member photo' }, plural: { fa: 'عکس کارت‌ها', en: 'Member photos' } },
  admin: { group, hidden },
  access: { read: () => true, create: () => false, update: allow('staff'), delete: allow('staff') },
  upload: {
    mimeTypes: [...PHOTO_MIME_TYPES],
    formatOptions: { format: 'webp', options: { quality: 82 } },
    resizeOptions: { width: 640, height: 640, fit: 'cover', withoutEnlargement: true },
    imageSizes: [{ name: 'face', width: 160, height: 160, fit: 'cover', formatOptions: { format: 'webp', options: { quality: 80 } } }],
    adminThumbnail: 'face',
  },
  fields: [],
}

/**
 * Every collection rule of the ledger lives here, so no way in can skip them: the points of an
 * order come from the rules, the day's cap is one unique slot per stamp, and nobody edits a line
 * (a mistake is undone by a new line). `staff` and `day` are always set here, never by the sender.
 */
const stampRules: CollectionBeforeValidateHook = async ({ operation, data, req }) => {
  if (operation !== 'create' || !data) return data
  const user = req.user as Parameters<typeof holds>[0] & { id?: number }
  const today = tehranDate()
  const out = { ...data, staff: user?.id ?? null, day: today, daySlot: null, note: null }
  const memberId = typeof data.member === 'object' ? data.member?.id : data.member

  if (data.reverses) {
    const was = await req.payload.findByID({ collection: 'member-points', id: data.reverses, depth: 0, overrideAccess: true, req })
    if (was.reversedBy || was.reverses) throw new APIError('این خط قبلاً برگشته.', 400)
    if (was.reason !== 'order' && !holds(user, 'settings')) throw new APIError('هدیه و اصلاح دستی را فقط کسی با کلید تنظیمات کافه برمی‌گرداند.', 403)
    if (was.day !== today && !holds(user, 'settings')) throw new APIError('فقط مهرهای امروز برمی‌گردند.', 400)
    return { ...out, member: was.member, points: -was.points, orderAmount: was.orderAmount, reason: 'correction' }
  }
  if (data.reason !== 'order') {
    if (!holds(user, 'settings')) throw new APIError('هدیه و اصلاح دستی فقط با کلید تنظیمات کافه است.', 403)
    if (data.reason !== 'gift' && data.reason !== 'correction') throw new APIError('دلیل این خط روشن نیست.', 400)
    if (!Number.isInteger(data.points) || !data.points) throw new APIError('تعداد صدف باید یک عدد صحیح باشد.', 400)
    if (Math.abs(data.points) > MANUAL_MAX) throw new APIError(`هر خط دستی حداکثر ${formatNumber(MANUAL_MAX)} صدف است.`, 400)
    if (data.reason === 'gift' && data.points < 0) throw new APIError('هدیه کم نمی‌کند؛ برای کم کردن «اصلاح» را بزن.', 400)
    const note = typeof data.note === 'string' ? cleanFa(data.note).trim().slice(0, POINTS_NOTE_MAX) : ''
    if (!note) throw new APIError('یک خط بنویس که چرا؛ مهمان آن را در تاریخچه‌اش می‌بیند.', 400)
    return { ...out, orderAmount: null, note }
  }
  const rules = cleanRules(await req.payload.findGlobal({ slug: 'card-rules', depth: 0, overrideAccess: true, req }))
  const amount = Number(data.orderAmount)
  const points = pointsFor(amount, rules)
  if (!Number.isInteger(amount) || points < 1) throw new APIError(`این مبلغ به یک صدف نمی‌رسد (هر ${formatNumber(rules.tomansPerPoint)} تومان یک صدف).`, 400)
  if (amount > ORDER_MAX) throw new APIError('این مبلغ زیادی بزرگ است. دوباره نگاه کن.', 400)
  const { docs } = await req.payload.find({
    collection: 'member-points',
    where: { and: [{ member: { equals: memberId } }, { day: { equals: today } }, { daySlot: { exists: true } }] },
    limit: rules.dailyStamps,
    depth: 0,
    overrideAccess: true,
    req,
  })
  const taken = new Set(docs.map((d) => d.daySlot))
  for (let n = 1; n <= rules.dailyStamps; n++) {
    const slot = `${memberId}|${today}|${n}`
    if (!taken.has(slot)) return { ...out, points, daySlot: slot }
  }
  throw new APIError(`این کارت امروز ${formatNumber(rules.dailyStamps)} بار مهر خورده؛ سهم امروزش پر است.`, 400)
}

/** Undoing a stamp marks the old line and gives the day's slot back. */
const markReversed: CollectionAfterChangeHook = async ({ operation, doc, req }) => {
  if (operation === 'create' && doc.reverses) {
    const id = typeof doc.reverses === 'object' ? doc.reverses.id : doc.reverses
    await req.payload.update({ collection: 'member-points', id, data: { reversedBy: doc.id, daySlot: null }, depth: 0, overrideAccess: true, req })
  }
  return doc
}

/** The biggest single order a stamp will take (a slip of the thumb, not a real bill). */
const ORDER_MAX = 100_000_000

export const MemberPoints: CollectionConfig = {
  slug: 'member-points',
  labels: { singular: { fa: 'خط صدف', en: 'Points entry' }, plural: { fa: 'دفتر صدف', en: 'Points ledger' } },
  admin: { group, hidden: true, defaultColumns: ['member', 'points', 'orderAmount', 'reason', 'staff', 'createdAt'] },
  access: { read: allow('points'), create: allow('points'), update: () => false, delete: () => false },
  timestamps: true,
  hooks: { beforeValidate: [stampRules], afterChange: [markReversed] },
  fields: [
    { name: 'member', type: 'relationship', relationTo: 'members', required: true, index: true },
    { name: 'points', type: 'number', required: true, label: { fa: 'صدف', en: 'Points' } },
    { name: 'orderAmount', type: 'number', min: 0, label: { fa: 'مبلغ سفارش (تومان)', en: 'Order (toman)' } },
    {
      name: 'reason',
      type: 'select',
      required: true,
      defaultValue: 'order',
      index: true,
      label: { fa: 'دلیل', en: 'Reason' },
      options: [
        { value: 'order', label: { fa: 'خرید', en: 'Order' } },
        { value: 'correction', label: { fa: 'اصلاح', en: 'Correction' } },
        { value: 'gift', label: { fa: 'هدیه', en: 'Gift' } },
      ],
    },
    { name: 'staff', type: 'relationship', relationTo: 'users', label: { fa: 'کارکن', en: 'Staff' } },
    // why a gift or manual correction was given; the guest reads it in their history
    { name: 'note', type: 'text', maxLength: POINTS_NOTE_MAX, label: { fa: 'نوشته برای مهمان', en: 'Note' } },
    { name: 'day', type: 'text', required: true, index: true, admin: { hidden: true } },
    // member|day|n: unique, so two tills can't both take the day's last stamp
    { name: 'daySlot', type: 'text', unique: true, admin: { hidden: true } },
    { name: 'reverses', type: 'relationship', relationTo: 'member-points', unique: true, label: { fa: 'برگشتِ', en: 'Reverses' } },
    { name: 'reversedBy', type: 'relationship', relationTo: 'member-points', index: true, label: { fa: 'برگشت با', en: 'Reversed by' } },
  ],
}

/** «قواعد کارت آبی»: every number behind the points and ranks, in the manager's hands. */
export const CardRulesGlobal: GlobalConfig = {
  slug: 'card-rules',
  label: { fa: 'قواعد کارت آبی', en: 'Card rules' },
  admin: { group, hidden: true },
  access: { read: allow('points', 'settings'), update: allow('settings') },
  hooks: {
    beforeChange: [
      ({ data }) => {
        const problem = rulesProblem(cleanRules(data))
        if (problem) throw new APIError(problem, 400)
        return data
      },
    ],
  },
  fields: (
    [
      ['tomansPerPoint', 'هر چند تومان یک صدف', 10_000],
      ['dailyStamps', 'سقف مهر هر کارت در روز', 3],
      ['windowDays', 'بازه شمردن صدف (روز)', 90],
      ['maddAt', 'خط لیگ مد', 200],
      ['toofanAt', 'خط لیگ توفان', 500],
      ['omghAt', 'خط لیگ عمق', 1_200],
      ['nahangSeats', 'صندلی‌های نهنگ', 40],
      ['absenceDays', 'غیبت پیش از افت لیگ (روز)', 30],
      ['keepPercent', 'خط ماندن (درصد خط ورود)', 100],
    ] as const
  )
    .map(([name, fa, defaultValue]): GlobalConfig['fields'][number] => ({ name, type: 'number', required: true, min: 1, defaultValue, label: { fa, en: name } }))
    // what a guest can do on the road to a rank, beside points (./ranks.ts); empty means the defaults
    .concat({ name: 'missions', type: 'json', label: { fa: 'کارهای مسیر لیگ', en: 'Missions' }, admin: { hidden: true } })
    // each rank's perks and its one-time gift (./ranks.ts → cleanPerks); empty until the manager writes them
    .concat({ name: 'perks', type: 'json', label: { fa: 'مزیت‌ها و هدیه هر لیگ', en: 'Perks' }, admin: { hidden: true } }),
}

/** A guest asked for a printed card. Staff see it in «امتیاز» and mark it done; no date or price is promised. */
export const MemberPrintRequests: CollectionConfig = {
  slug: 'member-print-requests',
  labels: { singular: { fa: 'درخواست کارت چاپی', en: 'Card print request' }, plural: { fa: 'درخواست‌های کارت چاپی', en: 'Card print requests' } },
  admin: { group, hidden: true },
  access: { read: allow('points'), create: () => false, update: allow('points'), delete: () => false },
  timestamps: true,
  hooks: {
    beforeChange: [({ operation, data, req }) => (operation === 'update' && data.status === 'done' ? { ...data, doneBy: req.user?.id ?? null } : data)],
  },
  fields: [
    { name: 'member', type: 'relationship', relationTo: 'members', required: true, index: true, access: { update: () => false } },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'open',
      index: true,
      options: [
        { value: 'open', label: { fa: 'در انتظار', en: 'Open' } },
        { value: 'done', label: { fa: 'چاپ شد', en: 'Done' } },
      ],
    },
    { name: 'doneBy', type: 'relationship', relationTo: 'users', access: { update: () => false } },
  ],
}

export const memberCollections = [Members, MemberSessions, MemberCodes, MemberPhotos, MemberPoints, MemberPrintRequests]
