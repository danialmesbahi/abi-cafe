import { describe, expect, it } from 'vitest'
import { instagramDm, mapPlaces } from '@/modules/surveys/ways'

describe('«صندوق نظر» ways', () => {
  it('finds the café on the maps, one per service, in a stable order', () => {
    expect(
      mapPlaces([
        'https://maps.app.goo.gl/abc',
        'https://www.instagram.com/abicafeart/',
        'https://balad.ir/p/xyz',
        'https://neshan.org/maps/places/123',
        'https://neshan.org/maps/places/456',
        'https://www.google.com/search?q=abi',
        'http://balad.ir/insecure',
        'not a url',
        null,
      ]),
    ).toEqual([
      { label: 'نشان', url: 'https://neshan.org/maps/places/123' },
      { label: 'بلد', url: 'https://balad.ir/p/xyz' },
      { label: 'گوگل مپ', url: 'https://maps.app.goo.gl/abc' },
    ])
  })
  it('takes google.com only for its maps', () => {
    expect(mapPlaces(['https://www.google.com/maps/place/x'])).toEqual([{ label: 'گوگل مپ', url: 'https://www.google.com/maps/place/x' }])
    expect(mapPlaces(['https://www.google.com/'])).toEqual([])
  })
  it('opens a direct message on Instagram', () => {
    expect(instagramDm('@abicafeart')).toBe('https://ig.me/m/abicafeart')
  })
})
