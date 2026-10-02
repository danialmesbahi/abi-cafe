import type { Access, FieldAccess, PayloadRequest } from 'payload'
import { holds, type KeyHolder, type KeyName } from './keys'

/**
 * Access (identity domain), built on «تابلوی کلیدها»: every rule asks "does this person hold
 * one of these keys?". Keys are granted per person by whoever holds the "staff" key
 * (see ./keys.ts). Checked on the server for every operation, never only in the UI.
 */
const userOf = (req: PayloadRequest) => req.user as (KeyHolder & { id?: number | string }) | null | undefined

/** Allow anyone holding at least one of these keys. */
export const allow =
  (...keys: KeyName[]): Access =>
  ({ req }) =>
    holds(userOf(req), ...keys)

/** Field-level twin of `allow`. */
export const allowField =
  (...keys: KeyName[]): FieldAccess =>
  ({ req }) =>
    holds(userOf(req), ...keys)

/** Any signed-in, active staff member. */
export const isStaff: Access = ({ req }) => {
  const u = userOf(req)
  return Boolean(u) && u?.active !== false
}
export const staffField: FieldAccess = ({ req }) => {
  const u = userOf(req)
  return Boolean(u) && u?.active !== false
}

/** Keys whose work involves uploading pictures (menu art, covers, sleeves, …). */
export const MEDIA_KEYS: KeyName[] = ['menu', 'journal', 'art', 'events', 'music', 'home', 'settings']

/** Public may read published documents; staff may read drafts too. */
export const publishedOrStaff: Access = (args) => {
  if (isStaff(args)) return true
  return { _status: { equals: 'published' } }
}

/** Nobody through the generic REST API: writes happen via validated route handlers. */
export const nobody: Access = () => false
