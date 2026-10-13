import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { EngineDoor } from '@/modules/engine/components/EngineDoor'
import { EngineRoom } from '@/modules/engine/components/EngineRoom'
import { WatchDeck } from '@/modules/engine/components/WatchDeck'
import { engineLog, engineOwner, engineSession, loadEngine } from '@/modules/engine/server'
import { getWatch } from '@/modules/engine/watch'

export const metadata: Metadata = { title: 'موتورخانه', robots: { index: false, follow: false } }
export const dynamic = 'force-dynamic'

/**
 * «موتورخانه»: the developer's own room. For anyone but the owner named on the server it does not
 * exist (404, not a door to knock on). The owner opens it with a second code each time; the
 * session is short and tied to this sign-in.
 */
export default async function EnginePage() {
  const owner = await engineOwner()
  if (!owner) notFound()
  const open = await engineSession()
  if (!open) return <EngineDoor />
  const [modes, log, watch] = await Promise.all([loadEngine(), engineLog(30), getWatch()])
  return (
    <EngineRoom initial={modes} log={log} until={open.engineUntil} forced={(process.env.ENGINE_FORCE_OFF ?? '').split(',').map((s) => s.trim()).filter(Boolean)}>
      <WatchDeck data={watch} />
    </EngineRoom>
  )
}
