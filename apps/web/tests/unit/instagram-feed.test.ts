import { describe, expect, it } from 'vitest'
import { isPostId, parseReader, shortCaption } from '@/modules/site/instagramFeed'

const post = (over: Record<string, unknown> = {}) => ({
  id: 'Dd9AzO8Ntp1',
  permalink: 'https://www.instagram.com/abicafebar/reel/Dd9AzO8Ntp1/',
  kind: 'video',
  caption: 'کتابخانه‌ی بوشهر در کافه آبي\n#کافه',
  takenAt: '2026-10-01T12:00:00+03:30',
  pinned: false,
  image: 'Dd9AzO8Ntp1.jpg',
  ...over,
})

describe('Instagram feed', () => {
  it('keeps only posts with a shortcode, an instagram.com link, a date and a cover', () => {
    const { posts } = parseReader({
      posts: [
        post(),
        post({ id: 'Dd1Yoect6Vf', permalink: 'https://www.instagram.com/abicafebar/p/Dd1Yoect6Vf/', kind: 'album', image: 'Dd1Yoect6Vf.jpg' }),
        post({ id: 'Bad1Link', permalink: 'https://evil.example/p/Bad1Link/' }),
        post({ id: '../x', image: 'x.jpg' }),
        post({ id: 'NoCover1', image: '../../etc/passwd' }),
        post({ id: 'NoDate11', takenAt: 'soon' }),
        post({ id: 'avatar' }),
      ],
    })
    expect(posts.map((p) => p.id)).toEqual(['Dd9AzO8Ntp1', 'Dd1Yoect6Vf'])
    expect(posts[0]).toMatchObject({ kind: 'video', caption: 'کتابخانه‌ی بوشهر در کافه آبی', takenAt: '2026-10-01T08:30:00.000Z' })
    expect(posts[1].kind).toBe('album')
    expect(parseReader({ error: 'login wall' }).posts).toEqual([])
    expect(parseReader(null).posts).toEqual([])
  })

  it('puts pinned posts first and keeps the rest in the page order', () => {
    const { posts } = parseReader({
      posts: [post({ id: 'First1' }), post({ id: 'Pinned1', pinned: true }), post({ id: 'Second1' })].map((p) => ({
        ...p,
        permalink: `https://www.instagram.com/abicafebar/p/${p.id}/`,
      })),
    })
    expect(posts.map((p) => p.id)).toEqual(['Pinned1', 'First1', 'Second1'])
  })

  it('reads the page itself safely', () => {
    expect(parseReader({ account: { username: 'abicafebar', name: 'کافه آبي بوشهر', followers: 10200, posts: 29, avatar: 'avatar.jpg' } }).account).toEqual({
      username: 'abicafebar',
      name: 'کافه آبی بوشهر',
      followers: 10200,
      posts: 29,
      avatarFile: 'avatar.jpg',
    })
    expect(parseReader({ account: { username: '<script>', followers: -1, posts: 'x', avatar: '../a.jpg' } }).account).toEqual({
      username: undefined,
      name: undefined,
      followers: undefined,
      posts: undefined,
      avatarFile: undefined,
    })
  })

  it('shows the first real line of a caption, the café way, cut at a word', () => {
    expect(shortCaption('#hashtags\n\nقهوه دمی تازه رسيد')).toBe('قهوه دمی تازه رسید')
    const long = shortCaption('کلمه '.repeat(40))
    expect(long.length).toBeLessThanOrEqual(91)
    expect(long.endsWith('…')).toBe(true)
    expect(long).not.toMatch(/\s…$/)
    expect(shortCaption('تو با اولین حقوقت چی خریدی🥹🐋💙؟\n.\n.')).toBe('تو با اولین حقوقت چی خریدی؟')
    expect(shortCaption('☕️🐋💙\n.\n.')).toBe('')
    expect(shortCaption('کافه آبی بوشهر"')).toBe('کافه آبی بوشهر')
  })

  it('serves pictures only for shortcodes and the avatar', () => {
    expect(isPostId('Dd9AzO8Ntp1')).toBe(true)
    expect(isPostId('avatar')).toBe(true)
    expect(isPostId('../../etc/passwd')).toBe(false)
    expect(isPostId('')).toBe(false)
  })
})
