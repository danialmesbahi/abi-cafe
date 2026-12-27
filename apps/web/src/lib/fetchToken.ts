/** Browser side of the signed form tokens (/api/public/token): every public write carries one. */
export async function fetchToken(purpose: 'voice' | 'survey' | 'journal'): Promise<string | null> {
  try {
    const r = await fetch(`/api/public/token?for=${purpose}`, { cache: 'no-store' })
    return r.ok ? ((await r.json()) as { token: string }).token : null
  } catch {
    return null
  }
}
