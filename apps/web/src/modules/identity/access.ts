import type { Access, FieldAccess, PayloadRequest } from 'payload'

/**
 * Role model (identity domain).
 *  - admin:     everything, including users and destructive actions
 *  - editor:    menu, journal, surveys, homepage
 *  - moderator: voices + survey results (read-only content)
 */
export const ROLES = ['admin', 'editor', 'moderator'] as const
export type Role = (typeof ROLES)[number]

type MaybeUser = { roles?: Role[] | null } | null | undefined

export const hasRole = (user: MaybeUser, ...roles: Role[]) =>
  Boolean(user?.roles?.some((r) => r === 'admin' || roles.includes(r)))

const userOf = (req: PayloadRequest) => req.user as MaybeUser

export const isAdmin: Access = ({ req }) => hasRole(userOf(req), 'admin')
export const isStaff: Access = ({ req }) => Boolean(userOf(req))
export const isEditor: Access = ({ req }) => hasRole(userOf(req), 'editor')
export const isModerator: Access = ({ req }) => hasRole(userOf(req), 'moderator')
export const isEditorOrModerator: Access = ({ req }) => hasRole(userOf(req), 'editor', 'moderator')

export const staffField: FieldAccess = ({ req }) => Boolean(userOf(req))
export const adminField: FieldAccess = ({ req }) => hasRole(userOf(req), 'admin')
export const moderatorField: FieldAccess = ({ req }) => hasRole(userOf(req), 'moderator')

/** Public may read published documents; staff may read drafts too. */
export const publishedOrStaff: Access = ({ req }) => {
  if (userOf(req)) return true
  return { _status: { equals: 'published' } }
}

/** Nobody through the generic REST/GraphQL API: writes happen via validated route handlers. */
export const nobody: Access = () => false
