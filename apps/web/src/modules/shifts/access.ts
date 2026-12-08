import type { Access, PayloadRequest } from 'payload'
import { holds, type KeyHolder } from '@/modules/identity/keys'
import { counterModeNow } from '@/modules/engine/state'
import type { Span } from './contract'

export const shiftContext = { schedule: Symbol.for('abi.staff-schedule') }
export const absenceRemainder = Symbol('abi.absence-remainder')
type RemainderPermit = Span & { person: number; reason: string; marker: typeof absenceRemainder }
export const canManageShifts = (user: KeyHolder) => holds(user, 'staff', 'shifts')

export function scheduleRequest(req: PayloadRequest, read = false) {
  return req.payloadAPI === 'local' && req.context.schedule === shiftContext.schedule &&
    req.user?.collection === 'users' && req.user.active !== false && !req.user.mustChangePassword &&
    (counterModeNow('shifts') === 'on' || (read && counterModeNow('shifts') === 'readonly'))
}

export const scheduleRead: Access = ({ req }) => {
  if (!scheduleRequest(req, true)) return false
  return canManageShifts(req.user!) ? true : { person: { equals: req.user!.id } }
}
export const manageSchedule: Access = ({ req }) => scheduleRequest(req) && canManageShifts(req.user!)
export const createAbsence: Access = ({ req, data }) => {
  if (!scheduleRequest(req) || data?.rejected !== false || data?.decision) return false
  if (data.person === req.user!.id) return true
  const permit = req.context.absenceRemainder as RemainderPermit | undefined
  return permit?.marker === absenceRemainder && canManageShifts(req.user!) &&
    data.person === permit.person && data.start === permit.start && data.end === permit.end &&
    data.reason === permit.reason && data.revision === 1
}
export const editOwnAbsence: Access = ({ req }) => scheduleRequest(req) && {
  person: { equals: req.user!.id }, rejected: { equals: false },
}
export const updateAbsence: Access = (args) => {
  if (!scheduleRequest(args.req)) return false
  const data = args.data
  if (data?.rejected || data?.decision) {
    return canManageShifts(args.req.user!) && data.rejected === true && !!data.decision &&
      data.person === undefined && data.reason === undefined && data.start === undefined && data.end === undefined &&
      { rejected: { equals: false } }
  }
  if (data?.person !== args.req.user!.id) return false
  return editOwnAbsence(args)
}
