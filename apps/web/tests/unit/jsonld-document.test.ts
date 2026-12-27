import { describe, expect, it } from 'vitest'
import { ldDocument } from '@/lib/jsonld'

describe('ldDocument', () => {
  it('puts several entities into one @graph under one @context', () => {
    const doc = ldDocument([
      { '@context': 'https://schema.org', '@type': 'CafeOrCoffeeShop', name: 'کافه آبی' },
      { '@context': 'https://schema.org', '@type': 'WebSite' },
    ]) as Record<string, unknown>
    expect(Array.isArray(doc)).toBe(false)
    expect(doc['@context']).toBe('https://schema.org')
    expect(doc['@graph']).toEqual([{ '@type': 'CafeOrCoffeeShop', name: 'کافه آبی' }, { '@type': 'WebSite' }])
  })

  it('leaves a single entity as it is', () => {
    const one = { '@context': 'https://schema.org', '@type': 'BreadcrumbList' }
    expect(ldDocument(one)).toBe(one)
  })
})
