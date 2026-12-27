import { afterEach, describe, expect, it, vi } from 'vitest'

/** Showing the SMS code on the page lets anyone in as any number: only a local build may do it. */
async function load(env: Record<string, string>) {
  vi.resetModules()
  for (const [k, v] of Object.entries(env)) vi.stubEnv(k, v)
  return import('@/modules/members/sms')
}

afterEach(() => vi.unstubAllEnvs())

const prod = { NODE_ENV: 'production', MEMBERS_ENABLED: 'true', SMS_PROVIDER: 'dev' }

describe('the code on the page', () => {
  it('stays closed on a production build', async () => {
    const m = await load({ ...prod, NEXT_PUBLIC_SITE_URL: 'http://localhost:3200' })
    expect(m.membersEnabled()).toBe(false)
    expect(m.showsCodeOnScreen()).toBe(false)
  })
  it('opens for a local preview that asks', async () => {
    const m = await load({ ...prod, NEXT_PUBLIC_SITE_URL: 'http://localhost:3200', LOCAL_PREVIEW_SMS: 'true' })
    expect(m.membersEnabled()).toBe(true)
    expect(m.showsCodeOnScreen()).toBe(true)
  })
  it('is refused on an https site, whatever the settings say', async () => {
    const m = await load({ ...prod, NEXT_PUBLIC_SITE_URL: 'https://example.com', LOCAL_PREVIEW_SMS: 'true' })
    expect(m.membersEnabled()).toBe(false)
    expect(m.showsCodeOnScreen()).toBe(false)
  })
})

describe('sms.ir', () => {
  const smsir = { NODE_ENV: 'production', MEMBERS_ENABLED: 'true', SMS_PROVIDER: 'smsir', NEXT_PUBLIC_SITE_URL: 'https://example.com' }

  it('stays closed until the key and the template are both set', async () => {
    expect((await load({ ...smsir })).membersEnabled()).toBe(false)
    expect((await load({ ...smsir, SMSIR_API_KEY: 'k' })).membersEnabled()).toBe(false)
    expect((await load({ ...smsir, SMSIR_API_KEY: 'k', SMSIR_TEMPLATE_ID: 'abc' })).membersEnabled()).toBe(false)
    const m = await load({ ...smsir, SMSIR_API_KEY: 'k', SMSIR_TEMPLATE_ID: '123456' })
    expect(m.membersEnabled()).toBe(true)
    expect(m.smsDriver()?.name).toBe('smsir')
    // a real line never shows the code on the page
    expect(m.showsCodeOnScreen()).toBe(false)
  })

  it('sends the template with the code as its one parameter', async () => {
    const m = await load({})
    const fetch = vi.fn(async () => new Response(JSON.stringify({ status: 1, message: 'موفق', data: { messageId: 1, cost: 1 } }), { status: 200 }))
    vi.stubGlobal('fetch', fetch)
    await m.smsirDriver({ apiKey: 'key-1', templateId: 123456, param: 'CODE' }).sendCode('9123456789', '04217')
    const [url, init] = fetch.mock.calls[0] as unknown as [string, RequestInit]
    expect(url).toBe(m.SMSIR_VERIFY_URL)
    expect((init.headers as Record<string, string>)['X-API-KEY']).toBe('key-1')
    expect(JSON.parse(String(init.body))).toEqual({ mobile: '09123456789', templateId: 123456, parameters: [{ name: 'CODE', value: '04217' }] })
    vi.unstubAllGlobals()
  })

  it('throws when sms.ir refuses, and the error carries no key, number or code', async () => {
    const m = await load({})
    vi.stubGlobal('fetch', vi.fn(async () => new Response(JSON.stringify({ status: 0, message: 'اعتبار کافی نیست' }), { status: 400 })))
    const err = await m.smsirDriver({ apiKey: 'key-1', templateId: 1, param: 'CODE' }).sendCode('9123456789', '04217').catch((e: Error) => e)
    expect(err).toBeInstanceOf(m.SmsError)
    expect(String((err as Error).message)).not.toMatch(/key-1|9123456789|04217/)
    vi.stubGlobal('fetch', vi.fn(async () => { throw new TypeError('fetch failed') }))
    await expect(m.smsirDriver({ apiKey: 'k', templateId: 1, param: 'CODE' }).sendCode('9123456789', '1')).rejects.toBeInstanceOf(m.SmsError)
    vi.unstubAllGlobals()
  })
})
