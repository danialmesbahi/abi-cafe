import { request, type APIRequestContext } from '@playwright/test'

export const BASE = process.env.E2E_BASE_URL || 'http://localhost:3000'

/** Admin API session (test credentials from the local .env / CI secrets). */
export async function adminApi(): Promise<APIRequestContext> {
  const email = process.env.SEED_ADMIN_EMAIL
  const password = process.env.SEED_ADMIN_PASSWORD
  if (!email || !password) throw new Error('SEED_ADMIN_EMAIL / SEED_ADMIN_PASSWORD must be set for admin e2e steps')
  const ctx = await request.newContext({ baseURL: BASE, extraHTTPHeaders: { Origin: BASE } })
  const res = await ctx.post('/api/users/login', { data: { email, password } })
  if (!res.ok()) throw new Error(`admin login failed: ${res.status()}`)
  // Production cookies require HTTPS; API tests on loopback can use the returned JWT.
  const { token } = await res.json()
  await ctx.dispose()
  return request.newContext({ baseURL: BASE, extraHTTPHeaders: { Origin: BASE, Authorization: `JWT ${token}` } })
}
