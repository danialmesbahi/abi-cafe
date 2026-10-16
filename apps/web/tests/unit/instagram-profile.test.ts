import { describe, expect, it } from 'vitest'
import { cleanHandle, parseProfile } from '@/modules/site/instagram'

// the head of the café's public profile page, as Instagram serves it to link previews (2026-10-17)
const PAGE = `<meta property="og:image" content="https://scontent-lax3-1.cdninstagram.com/v/t51/pic.jpg?stp=dst-jpg_s100x100&amp;oh=00_x" />
<meta property="og:title" content="&#x200e;&#x6af;&#x627;&#x644;&#x631;&#x6cc;&#x650; &#x6a9;&#x627;&#x641;&#x647; &#x622;&#x628;&#x6cc;&#x200e; (&#064;abicafeart) &#x2022; Instagram photos and videos" />`

describe('the café\'s Instagram profile', () => {
  it('reads its real picture and name from the public page', () => {
    expect(parseProfile('abicafeart', PAGE)).toEqual({
      handle: 'abicafeart',
      name: 'گالری کافه آبی',
      avatar: 'https://scontent-lax3-1.cdninstagram.com/v/t51/pic.jpg?stp=dst-jpg_s100x100&oh=00_x',
    })
  })
  it('takes a picture only from Instagram\'s own servers', () => {
    expect(parseProfile('x', '<meta property="og:image" content="https://evil.example/p.jpg" />')).toBeNull()
  })
  it('keeps a handle to Instagram\'s own letters', () => {
    expect(cleanHandle(' @abi.cafe_art/../x ')).toBe('abi.cafe_art.x')
  })
})
