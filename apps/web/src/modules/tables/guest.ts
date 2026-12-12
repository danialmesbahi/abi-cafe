'use client'

/**
 * A guest's side of a sitting at a table. The cookie itself is hidden from scripts; this note only
 * says whether to show the bell at all, so a guest who did not scan a table never asks the server.
 */
const NOTE = 'abi.table.until'
export const SITTING_EVENT = 'abi-table-sitting'

export function sittingUntil(): number {
  try {
    const until = Number(localStorage.getItem(NOTE))
    return until > Date.now() ? until : 0
  } catch {
    return 0
  }
}

export function noteSitting(until: number) {
  try {
    if (until) localStorage.setItem(NOTE, String(until))
    else localStorage.removeItem(NOTE)
  } catch {
    // private window: the bell simply stays for this page
  }
  window.dispatchEvent(new Event(SITTING_EVENT))
}

/** A table's QR was scanned. Quiet in the background: the menu never waits for this. */
export async function openTableSitting(code: string) {
  try {
    const { token } = await fetch('/api/public/token?for=table', { cache: 'no-store' }).then((r) => r.json())
    const res = await fetch('/api/public/table/open', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ code, token }) })
    noteSitting(res.ok ? (await res.json()).until : 0)
  } catch {
    // no sitting, no bell: the menu is all the guest came for
  }
}
