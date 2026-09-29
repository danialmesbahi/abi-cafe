import type { CollectionConfig } from 'payload'
import { adminField, hasRole, isAdmin, ROLES, type Role } from '../access'

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: { fa: 'کاربر', en: 'User' }, plural: { fa: 'کاربران', en: 'Users' } },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'email', 'roles'],
    group: { fa: 'دسترسی', en: 'Access' },
  },
  auth: {
    tokenExpiration: 60 * 60 * 8,
    maxLoginAttempts: 5,
    lockTime: 15 * 60 * 1000,
    useSessions: true,
    cookies: {
      sameSite: 'Lax',
      secure: process.env.NODE_ENV === 'production',
    },
  },
  access: {
    // Staff can see colleagues (for authorship/moderation attribution); only admins manage accounts.
    read: ({ req }) => Boolean(req.user),
    create: isAdmin,
    update: ({ req, id }) => hasRole(req.user as { roles?: Role[] }, 'admin') || req.user?.id === id,
    delete: isAdmin,
    admin: ({ req }) => Boolean(req.user),
  },
  fields: [
    { name: 'name', type: 'text', required: true, label: { fa: 'نام', en: 'Name' } },
    {
      name: 'roles',
      type: 'select',
      hasMany: true,
      required: true,
      defaultValue: ['editor'],
      saveToJWT: true,
      access: { update: adminField, create: adminField },
      label: { fa: 'نقش‌ها', en: 'Roles' },
      options: ROLES.map((r) => ({
        value: r,
        label: { admin: { fa: 'مدیر', en: 'Admin' }, editor: { fa: 'ویراستار', en: 'Editor' }, moderator: { fa: 'ناظر صداها', en: 'Moderator' } }[r],
      })),
    },
  ],
}
