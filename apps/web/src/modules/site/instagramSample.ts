import { shortCaption, type InstagramFeed } from './instagramFeed'

/**
 * Four real posts of the café's main page (@abicafebar), copied by hand on 2026-10-17 so the
 * homepage's «تازه‌های آبی» shows the design before the Instagram API is connected
 * (`INSTAGRAM_TOKEN`). Links, dates, captions and counts are as Instagram showed them that day;
 * the covers are in `public/brand/instagram/`. As soon as the server has a real shelf, it is used
 * instead, and this file and those pictures can go.
 */
const post = (id: string, day: string, caption: string, big = false) => ({
  id,
  permalink: `https://www.instagram.com/abicafebar/reel/${id}/`,
  kind: 'video' as const,
  caption: shortCaption(caption),
  takenAt: `${day}T12:00:00+03:30`,
  width: big ? 720 : 480,
  height: big ? 960 : 640,
  src: `/brand/instagram/${id}.webp`,
})

export const INSTAGRAM_SAMPLE: InstagramFeed = {
  fetchedAt: '2026-10-17T00:00:00.000Z',
  posts: [
    post('Dd9AzO8Ntp1', '2026-10-01', 'کتابخانه‌ی بوشهر در کافه آبی منتظر شماست. از صبح ساعت هشت صبح تا پنج بعدازظهر که فضا خلوت‌تره، می‌تونی بیای ورق بزنی', true),
    post('Dd1Yoect6Vf', '2026-09-28', 'یه کافه با کلی نقاشی از دریا که شده یه پاتوق برای جوونای بوشهری'),
    post('DdrNsa1NPub', '2026-09-24', 'کافه آبی بوشهر، پاییز ۱۴۰۵'),
    post('Ddor9leN2so', '2026-09-23', 'برای فهمیدن یک اثر، باید قصه‌ی شکل گرفتنش رو شنید...'),
  ],
  account: {
    username: 'abicafebar',
    name: 'کافه آبی بوشهر',
    followers: 10200,
    posts: 29,
    avatar: '/brand/instagram/abicafebar-avatar.webp',
  },
}
