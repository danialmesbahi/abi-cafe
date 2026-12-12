import type { Access, PayloadRequest } from 'payload'

// Shared by the server action and Payload even when Next bundles them separately.
// A JSON request cannot provide the symbol or change its Payload transport.
export const markContext = { staffNoteMark: Symbol.for('abi.staff-note-mark') }

export function isMarkWrite({ req }: { req: PayloadRequest }) {
  return req.payloadAPI === 'local' && req.user?.collection === 'users' &&
    req.user.active !== false && req.context.staffNoteMark === markContext.staffNoteMark
}

export const writeOwnMark: Access = ({ req }) =>
  isMarkWrite({ req }) ? { person: { equals: req.user!.id } } : false
