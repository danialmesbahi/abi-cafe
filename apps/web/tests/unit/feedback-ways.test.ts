import { describe, expect, it } from 'vitest'
import { googleMapsReview, instagramDm, mapPlaces } from '@/modules/surveys/ways'

describe('«به آبی بگو» ways', () => {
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
  it('sends reviews to the café on Google Maps, or a search for it', () => {
    expect(googleMapsReview(['https://neshan.org/x', 'https://maps.app.goo.gl/abc'], 'کافه آبی', 'بوشهر')).toBe('https://maps.app.goo.gl/abc')
    expect(googleMapsReview(['https://neshan.org/x'], 'کافه آبی', 'بوشهر')).toBe(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('کافه آبی بوشهر')}`)
  })
  it('opens a direct message on Instagram', () => {
    expect(instagramDm('@abicafeart')).toBe('https://ig.me/m/abicafeart')
  })
})
