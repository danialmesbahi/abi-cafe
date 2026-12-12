import type { Access, PayloadRequest, Where } from 'payload'
import { holds, type KeyHolder } from '@/modules/identity/keys'
import { counterModeNow } from '@/modules/engine/state'
import type { Span } from './contract'

export const shiftContext = { schedule: Symbol.for('abi.staff-schedule') }
// Payload keeps its collection callbacks when Next reloads an action in the same process.
export const absenceRemainder = Symbol.for('abi.absence-remainder')
export const absenceSeriesMutation = Symbol.for('abi.absence-series-mutation')
export const readStoppedAbsences = Symbol.for('abi.read-stopped-absences')
type RemainderPermit = Span & { person: number; reason: string; series?: string; seriesException: boolean; marker: typeof absenceRemainder }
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
export const absenceRead: Access = ({ req }): Where | false => {
  if (!scheduleRequest(req, true)) return false
  const own: Where = { person: { equals: req.user!.id } }
  if (req.context.readStoppedAbsences === readStoppedAbsences) return own
  const live: Where = { cancelled: { equals: false } }
  return canManageShifts(req.user!) ? live : { and: [own, live] }
}
export const createAbsence: Access = ({ req, data }) => {
  if (!scheduleRequest(req) || data?.rejected !== false || data?.decision || data?.cancelled === true) return false
  const permit = req.context.absenceRemainder as RemainderPermit | undefined
  if (permit?.marker === absenceRemainder && canManageShifts(req.user!) &&
      data.person === permit.person && data.start === permit.start && data.end === permit.end &&
      data.reason === permit.reason && data.revision === 1 && data.series === permit.series &&
      Boolean(data.seriesException) === Boolean(permit.seriesException)) return true
  if (data.person !== req.user!.id) return false
  if (!data.series && !data.seriesException) return true
  return req.context.absenceSeriesMutation === absenceSeriesMutation && typeof data.series === 'string' && !data.seriesException
}
export const editOwnAbsence: Access = ({ req }) => scheduleRequest(req) && {
  person: { equals: req.user!.id }, rejected: { equals: false }, cancelled: { equals: false },
}
export const updateAbsence: Access = (args) => {
  if (!scheduleRequest(args.req)) return false
  const data = args.data
  if (data?.rejected || data?.decision) {
    return canManageShifts(args.req.user!) && data.rejected === true && !!data.decision &&
      data.person === undefined && data.reason === undefined && data.start === undefined && data.end === undefined &&
      data.series === undefined && data.seriesException === undefined && data.cancelled === undefined &&
      { rejected: { equals: false }, cancelled: { equals: false } }
  }
  if (data?.person !== args.req.user!.id || data.series !== undefined) return false
  if (data.cancelled !== undefined || data.seriesException !== undefined) {
    return args.req.context.absenceSeriesMutation === absenceSeriesMutation && {
      person: { equals: args.req.user!.id }, rejected: { equals: false }, series: { exists: true },
    }
  }
  return editOwnAbsence(args)
}
