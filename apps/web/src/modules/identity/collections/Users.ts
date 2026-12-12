import { sql, type PostgresAdapter } from '@payloadcms/db-postgres'
import { APIError, type CollectionBeforeChangeHook, type CollectionBeforeDeleteHook, type CollectionConfig, type FieldAccess } from 'payload'
import { allow, allowField, isStaff } from '../access'
import { holds, KEYS, LEGACY_ROLE_KEYS, TAG_INKS, type KeyHolder } from '../keys'
import { auditHooks } from './AuditLog'
import { TASK_SHIFTS } from '@/modules/team/limits'
import { SECURE_COOKIES } from '@/lib/site'

type Person = KeyHolder & { id: number | string; name?: string | null }

const TAG_LABEL: Record<(typeof TAG_INKS)[number], string> = {
  sky: 'آبی آسمانی',
  cream: 'کرم',
  vermilion: 'سفالی',
  tile: 'آبی کاشی',
  saffron: 'زعفرانی',
  palm: 'سینیزی',
}

/** The key board must never end up without a keeper: at least one active person holds «کارکنان». */
async function keepersAfter(req: Parameters<CollectionBeforeChangeHook>[0]['req'], id: number | string | undefined, next: Person | null) {
  const all = await req.payload.find({ collection: 'users', limit: 500, depth: 0, overrideAccess: true, req, pagination: false })
  return (all.docs as unknown as Person[]).map((u) => (String(u.id) === String(id) ? next : u)).filter((u): u is Person => Boolean(u) && holds(u, 'staff')).length
}

const guardKeepers: CollectionBeforeChangeHook = async ({ data, originalDoc, operation, req }) => {
  if (operation !== 'update' || !originalDoc) return data
  const before = originalDoc as Person
  const after = { ...before, ...data } as Person
  const selfEdit = req.user && String(req.user.id) === String(before.id)
  if (selfEdit && holds(before, 'staff') && !holds(after, 'staff')) {
    throw new APIError('کلید «کارکنان» را نمی‌شود از دسته‌کلید خودتان برداشت.', 400, undefined, true)
  }
  if (selfEdit && after.active === false) {
    throw new APIError('نمی‌شود خودتان را کنار بگذارید.', 400, undefined, true)
  }
  if (holds(before, 'staff') && !holds(after, 'staff') && (await keepersAfter(req, before.id, after)) === 0) {
    throw new APIError('دست‌کم یک نفر باید کلید «کارکنان» را داشته باشد.', 400, undefined, true)
  }
  // Explicit keys replace legacy v1 roles the first time someone's ring is edited.
  if (Array.isArray(data.keys) && data.keys.length) data.roles = []
  return data
}

const guardDelete: CollectionBeforeDeleteHook = async ({ id, req }) => {
  if (req.user && String(req.user.id) === String(id)) throw new APIError('نمی‌شود حساب خودتان را حذف کنید.', 400, undefined, true)
  // Punches and targets share this lock. Do not orphan a payroll record during account removal.
  const tx = req.transactionID && (req.payload.db as Pick<PostgresAdapter, 'sessions'>).sessions[await req.transactionID]?.db
  if (!tx) throw new APIError('حذف حساب در دسترس نیست.', 409, undefined, true)
  await tx.execute(sql`SELECT id FROM users WHERE id = ${id} FOR UPDATE`)
  const history = await tx.execute(sql`SELECT 1 WHERE EXISTS (SELECT 1 FROM attendance_entries WHERE person_id = ${id})
    OR EXISTS (SELECT 1 FROM attendance_plans WHERE person_id = ${id})`)
  if (history.rows.length) throw new APIError('این عضو سابقه حضور یا موظفی دارد. حساب را غیرفعال کن.', 409, undefined, true)
  if ((await keepersAfter(req, id, null)) === 0) throw new APIError('دست‌کم یک نفر باید کلید «کارکنان» را داشته باشد.', 400, undefined, true)
}

/** A person may edit their own name; everything about access belongs to the key keeper. */
const selfOrKeeper: FieldAccess = ({ req, doc }) => holds(req.user, 'staff') || (Boolean(req.user) && String(req.user?.id) === String((doc as { id?: unknown })?.id))

const audit = auditHooks('users', { fields: ['name', 'title', 'keys', 'active'], label: (doc) => String(doc.name ?? doc.username ?? doc.id) })

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: { fa: 'کارمند', en: 'Staff member' }, plural: { fa: 'کارکنان', en: 'Staff' } },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'username', 'title', 'keys', 'active'],
    group: { fa: 'خانه', en: 'House' },
  },
  auth: {
    // Staff sign in on their own phones: a week, revocable (sessions), username first.
    tokenExpiration: 60 * 60 * 24 * 7,
    maxLoginAttempts: 5,
    lockTime: 15 * 60 * 1000,
    useSessions: true,
    loginWithUsername: { allowEmailLogin: true, requireEmail: false, requireUsername: false },
    cookies: {
      sameSite: 'Lax',
      secure: SECURE_COOKIES,
    },
  },
  access: {
    // The keeper sees the whole board; everyone else sees only their own row.
    read: ({ req }) => {
      if (holds(req.user, 'staff')) return true
      if (!isStaff({ req })) return false
      return { id: { equals: req.user!.id } }
    },
    create: allow('staff'),
    update: ({ req, id }) => holds(req.user, 'staff') || (Boolean(req.user) && String(req.user?.id) === String(id)),
    delete: allow('staff'),
    // The raw panel (/admin) is closed to everyone; all work happens in «پشت پیشخوان».
    admin: () => false,
  },
  hooks: {
    beforeLogin: [
      ({ user }) => {
        if ((user as Person).active === false) throw new APIError('این حساب دیگر فعال نیست؛ با مدیر کافه صحبت کنید.', 403, undefined, true)
        return user
      },
    ],
    beforeChange: [guardKeepers],
    beforeDelete: [guardDelete],
    afterChange: [audit.afterChange],
    afterDelete: [audit.afterDelete],
  },
  fields: [
    { name: 'name', type: 'text', required: true, label: { fa: 'نام', en: 'Name' }, access: { update: selfOrKeeper } },
    {
      name: 'title',
      type: 'text',
      maxLength: 60,
      label: { fa: 'عنوان روی برچسب', en: 'Title' },
      admin: { description: { fa: 'مثلاً «باریستای شیفت صبح»', en: 'e.g. morning barista' } },
      access: { create: allowField('staff'), update: allowField('staff') },
    },
    {
      // Keep old values in storage for existing installations. Work assignments use the shift calendar.
      name: 'taskShifts',
      type: 'select',
      hasMany: true,
      label: { fa: 'برچسب‌های قبلی شیفت', en: 'Legacy task shifts' },
      admin: { hidden: true },
      options: TASK_SHIFTS.map((value) => ({ value, label: { fa: { morning: 'صبح', evening: 'عصر', night: 'شب' }[value], en: value } })),
      access: { create: () => false, update: () => false },
    },
    {
      name: 'keys',
      type: 'select',
      hasMany: true,
      saveToJWT: true,
      label: { fa: 'کلیدها', en: 'Keys' },
      options: KEYS.map((k) => ({ value: k.key, label: { fa: k.label, en: k.key } })),
      access: { create: allowField('staff'), update: allowField('staff') },
    },
    {
      name: 'photo',
      type: 'upload',
      relationTo: 'staff-photos',
      label: { fa: 'عکس', en: 'Photo' },
      admin: { description: { fa: 'هر کس عکس خودش را از صفحه‌ی «من» می‌گذارد.', en: 'Set by each person from «من».' } },
      access: { update: selfOrKeeper },
    },
    {
      name: 'tagInk',
      type: 'select',
      defaultValue: 'sky',
      label: { fa: 'رنگ برچسب', en: 'Tag colour' },
      options: TAG_INKS.map((t) => ({ value: t, label: { fa: TAG_LABEL[t], en: t } })),
      access: { create: allowField('staff'), update: allowField('staff') },
    },
    {
      name: 'active',
      type: 'checkbox',
      defaultValue: true,
      saveToJWT: true,
      label: { fa: 'فعال (روی تابلو)', en: 'Active' },
      admin: { position: 'sidebar' },
      access: { create: allowField('staff'), update: allowField('staff') },
    },
    {
      name: 'mustChangePassword',
      type: 'checkbox',
      defaultValue: false,
      label: { fa: 'باید رمز تازه بسازد', en: 'Must change password' },
      admin: { position: 'sidebar', readOnly: true },
      access: { create: allowField('staff'), update: allowField('staff') },
    },
    {
      // v1 roles: kept only so existing accounts keep working until their ring is first edited.
      name: 'roles',
      type: 'select',
      hasMany: true,
      options: Object.keys(LEGACY_ROLE_KEYS),
      admin: { hidden: true },
      access: { create: () => false, update: allowField('staff') },
    },
  ],
}

