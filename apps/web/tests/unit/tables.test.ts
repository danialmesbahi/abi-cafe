import { describe, expect, it, vi } from 'vitest'

vi.mock('@/lib/payload', () => ({ getPayloadClient: vi.fn() }))
const { attribute, drawCode } = await import('@/modules/tables/codes')

const states = new Map([
  ['k7m2qa', 'active'],
  ['p4zz9x', 'paused'],
  ['b8hh3c', 'blocked'],
] as const)

describe('«میزها و QR»: whose visit a scan is', () => {
  it('keeps a scan of a table that is on', () => {
    const e = { name: 'qr_open', source: 'qr:k7m2qa', props: { code: 'k7m2qa' } }
    expect(attribute(e, states)).toEqual(e)
  })

  it('takes a paused or blocked table off the scan, the visit stays a plain QR visit', () => {
    for (const code of ['p4zz9x', 'b8hh3c']) {
      const out = attribute({ name: 'qr_open', source: `qr:${code}`, props: { code, at: 1 } }, states)
      expect(out.source).toBe('qr')
      expect(out.props).toEqual({ at: 1 })
    }
  })

  it('leaves codes that are not tables (posters, campaigns) and plain visits alone', () => {
    const poster = { name: 'qr_open', source: 'qr:poster', props: { code: 'poster' } }
    expect(attribute(poster, states)).toEqual(poster)
    const plain = { name: 'page_view', source: undefined, props: {} }
    expect(attribute(plain, states)).toEqual(plain)
  })

  it('draws short codes without look-alike letters', () => {
    for (let i = 0; i < 200; i++) expect(drawCode()).toMatch(/^[a-hjkmnp-z2-9]{6}$/)
  })
})
