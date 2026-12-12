import 'server-only'
import { createHash } from 'node:crypto'
import { issueFormToken, verifyFormToken } from '@/lib/security'
import type { Revision, Span } from './contract'

type PriorOccurrence = { ref: Revision; span: Span; reason: string; exception: boolean; stopped: boolean }
type UndoData = { series: string; rows: PriorOccurrence[] }

export const badAbsenceUndo = 'زمان بازگردانی گذشته یا وضعیت درخواست‌ها تغییر کرده است.'

function purpose(actor: number, payload: string) {
  return 'absence-series-undo/' + actor + '/' + createHash('sha256').update(payload).digest('base64url')
}

export function issueAbsenceUndo(actor: number, data: UndoData) {
  const payload = Buffer.from(JSON.stringify(data)).toString('base64url')
  return payload + '.' + issueFormToken(purpose(actor, payload))
}

export function readAbsenceUndo(actor: number, undo: string): UndoData {
  // Each of 200 rows can contain a 500-character reason, including multibyte text.
  if (typeof undo !== 'string' || undo.length > 950_000) throw Error(badAbsenceUndo)
  const at = undo.indexOf('.')
  if (at < 1) throw Error(badAbsenceUndo)
  const payload = undo.slice(0, at)
  if (!verifyFormToken(undo.slice(at + 1), purpose(actor, payload), { minAgeMs: 0, maxAgeMs: 30 * 60_000 }).ok)
    throw Error(badAbsenceUndo)
  return JSON.parse(Buffer.from(payload, 'base64url').toString())
}
