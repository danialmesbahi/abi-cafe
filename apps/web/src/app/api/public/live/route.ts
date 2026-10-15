import { lastChange, liveVersion, newTehranDay } from '@/lib/live'
import { revalidateSite } from '@/lib/revalidate'

export const dynamic = 'force-dynamic'

/**
 * GET /api/public/live → `{ v, at }`, the site's live version and when guests' pages last changed (lib/live.ts). Open pages ask every few
 * seconds while they are in front (ui/LiveRefresh.tsx) and refresh when it moves. A read from
 * memory: no database, nothing stored, never cached by the browser, the worker or the CDN.
 */
export function GET() {
  // the first ask of a Tehran day rebuilds what "today only" decides (sold out today, the day's board)
  if (newTehranDay()) revalidateSite(['/', '/menu'], undefined, { mark: false })
  return Response.json({ v: liveVersion(), at: lastChange() }, { headers: { 'Cache-Control': 'no-store, max-age=0' } })
}
