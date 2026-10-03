export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/$/, '')
export const absolute = (path: string) => `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`

/**
 * Session cookies are HTTPS-only exactly when the site is served over HTTPS (the real domain).
 * A local production run (`npm run preview`, staff phones on http://<PC-IP>:3000) is plain http,
 * where a browser silently drops a Secure cookie and nobody could sign in.
 */
export const SECURE_COOKIES = process.env.NODE_ENV === 'production' && SITE_URL.startsWith('https://')
