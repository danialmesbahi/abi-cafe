import { describe, expect, it } from 'vitest'
import { isPostId, parseAccount, parseMedia, shortCaption } from '@/modules/site/instagramFeed'

describe('Instagram feed', () => {
  it('keeps only posts with an id, an instagram.com link and a picture', () => {
    const posts = parseMedia({
      data: [
        { id: '1789', media_type: 'IMAGE', media_url: 'https://scontent.cdninstagram.com/a.jpg', permalink: 'https://www.instagram.com/p/AAA/', caption: 'شب شعر\n#کافه', timestamp: '2026-10-01T18:00:00+0000' },
        { id: '1790', media_type: 'VIDEO', media_url: 'https://x/video.mp4', thumbnail_url: 'https://scontent.cdninstagram.com/t.jpg', permalink: 'https://www.instagram.com/reel/BBB/' },
        { id: '1791', media_type: 'CAROUSEL_ALBUM', media_url: 'https://scontent.cdninstagram.com/c.jpg', permalink: 'https://evil.example/p/CCC/' },
        { id: '../x', media_type: 'IMAGE', media_url: 'https://scontent.cdninstagram.com/d.jpg', permalink: 'https://www.instagram.com/p/DDD/' },
        { id: '1792', media_type: 'VIDEO', media_url: 'https://x/v.mp4', permalink: 'https://www.instagram.com/reel/EEE/' },
      ],
    })
    expect(posts.map((p) => p.id)).toEqual(['1789', '1790'])
    expect(posts[0]).toMatchObject({ kind: 'image', caption: 'شب شعر', takenAt: '2026-10-01T18:00:00.000Z' })
    expect(posts[1]).toMatchObject({ kind: 'video', picture: 'https://scontent.cdninstagram.com/t.jpg', caption: '' })
    expect(parseMedia({ error: { message: 'bad token' } })).toEqual([])
  })

  it('shows the first real line of a caption, the café way, cut at a word', () => {
    expect(shortCaption('#hashtags\n\nقهوه دمی تازه رسيد')).toBe('قهوه دمی تازه رسید')
    const long = shortCaption('کلمه '.repeat(40))
    expect(long.length).toBeLessThanOrEqual(91)
    expect(long.endsWith('…')).toBe(true)
    expect(long).not.toMatch(/\s…$/)
    expect(shortCaption('تو با اولین حقوقت چی خریدی🥹🐋💙؟\n.\n.')).toBe('تو با اولین حقوقت چی خریدی؟')
    expect(shortCaption('☕️🐋💙\n.\n.')).toBe('')
  })

  it('serves pictures only for numeric ids', () => {
    expect(isPostId('17895695668004550')).toBe(true)
    expect(isPostId('../../etc/passwd')).toBe(false)
    expect(isPostId('')).toBe(false)
  })

  it('reads the account card safely', () => {
    expect(parseAccount({ username: 'abicafeart', followers_count: 134, media_count: 12, biography: 'از اینجا آثار هنری کافه آبي\nلینک' })).toEqual({
      username: 'abicafeart',
      followers: 134,
      posts: 12,
      bio: 'از اینجا آثار هنری کافه آبی',
    })
    expect(parseAccount({ username: '<script>', followers_count: -1, media_count: 'x' })).toEqual({ username: undefined, followers: undefined, posts: undefined, bio: undefined })
    expect(parseAccount(null)).toEqual({ username: undefined, followers: undefined, posts: undefined, bio: undefined })
  })
})
