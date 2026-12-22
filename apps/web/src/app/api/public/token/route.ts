import { issueFormToken, json } from '@/lib/security'

export const dynamic = 'force-dynamic'

const PURPOSES = new Set(['voice', 'survey', 'member', 'table', 'journal'])

/** GET /api/public/token?for=voice|survey|member|table|journal → short-lived signed form token. */
export function GET(req: Request) {
  const purpose = new URL(req.url).searchParams.get('for') ?? ''
  if (!PURPOSES.has(purpose)) return json({ error: 'bad_purpose' }, 400)
  return json({ token: issueFormToken(purpose) })
}
