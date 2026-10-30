import { describe, expect, it } from 'vitest'
import { NextRequest } from 'next/server'
import { proxy } from '@/proxy'

const ask = async (path: string, headers: Record<string, string> = {}, method = 'GET') =>
  (await proxy(new NextRequest(`https://abicafe.com${path}`, { headers, method })))!.headers.get('cache-control')

describe('pages kept by the CDN edge', () => {
  it('keeps the pages that are the same for everyone for a minute', async () => {
    for (const p of ['/', '/menu', '/m/12', '/journal', '/about', '/voices']) expect(await ask(p)).toBe('public, max-age=0, s-maxage=600, stale-while-revalidate=3600')
  })
  it('never keeps router data, personal sections or other methods', async () => {
    expect(await ask('/menu', { rsc: '1' })).toBe('public, no-cache')
    expect(await ask('/menu?_rsc=abc')).toBe('public, no-cache')
    expect(await ask('/menu', { 'next-router-prefetch': '1' })).toBe('public, no-cache')
    expect(await ask('/games')).toBe('public, no-cache')
    expect(await ask('/me')).toBe('public, no-cache')
    expect(await ask('/menu', {}, 'HEAD')).toBe('public, no-cache')
    expect(await ask('/counter')).toBeNull()
  })
})
