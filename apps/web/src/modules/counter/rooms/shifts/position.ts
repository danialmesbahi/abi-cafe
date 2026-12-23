import type { PositionSample } from '@/modules/shifts/attendance/contract'

export const positionMessage = {
  insecure: 'این صفحه را با نشانی امن (HTTPS) باز کن تا مرورگر بتواند مکانت را دریافت کند.',
  unsupported: 'مکان‌یابی در این مرورگر در دسترس نیست. صفحه را در مرورگر اصلی گوشی باز کن.',
  denied: 'دسترسی مکان برای سایت بسته است. در تنظیمات مرورگر یا گوشی اجازه بده و دوباره ثبت کن.',
  unavailable: 'مکان گوشی پیدا نشد. مکان‌یاب را روشن کن و نزدیک ورودی کافه دوباره امتحان کن.',
  timeout: 'گرفتن مکان طول کشید. اگر گوشی درخواست دسترسی نشان داد، تأییدش کن و دوباره بزن.',
}

type PositionResult = { ok: true; sample: NonNullable<PositionSample> }
  | { ok: false; error: keyof typeof positionMessage }

/**
 * The only door to the phone's location in the whole site (tests/unit/location.test.ts keeps it so),
 * and it opens only inside «پشت پیشخوان»: a guest is never asked, on any page.
 */
const inCounter = () => /^\/counter(\/|$)/.test(window.location.pathname)

export function positionPrerequisite() {
  if (!inCounter()) return 'unsupported' as const
  if (!window.isSecureContext) return 'insecure' as const
  if (!navigator.geolocation) return 'unsupported' as const
  return null
}

export async function onePosition(): Promise<PositionResult> {
  const missing = positionPrerequisite()
  if (missing) return { ok: false, error: missing }
  const { state } = await readGeoPermission()
  return new Promise((resolve) => {
    // A browser can leave the permission prompt open before its own timeout starts. While it may
    // still be asking, the person gets time to read and answer; one press is then enough.
    const timer = window.setTimeout(() => resolve({ ok: false, error: 'timeout' }), state === 'granted' ? 8500 : 45_000)
    function finish(value: PositionResult) {
      window.clearTimeout(timer)
      if (value.ok) rememberGrant(true)
      else if (value.error === 'denied') rememberGrant(false)
      resolve(value)
    }
    try {
      navigator.geolocation.getCurrentPosition(
        ({ coords }) =>
          finish({
            ok: true,
            sample: {
              latitude: coords.latitude,
              longitude: coords.longitude,
              accuracy: coords.accuracy,
            },
          }),
        ({ code }) => finish({ ok: false, error: code === 1 ? 'denied' : code === 3 ? 'timeout' : 'unavailable' }),
        { enableHighAccuracy: true, maximumAge: 0, timeout: 8000 },
      )
    } catch {
      finish({ ok: false, error: 'unavailable' })
    }
  })
}

/**
 * The phone's answer about location for this site. «unknown» is a browser without the Permissions
 * API (older iPhones): the only way to learn is to ask.
 */
export type GeoPermission = 'granted' | 'prompt' | 'denied' | 'unknown'

export async function readGeoPermission(): Promise<{ state: GeoPermission; status?: PermissionStatus }> {
  try {
    if (!navigator.permissions?.query) return { state: 'unknown' }
    const status = await navigator.permissions.query({ name: 'geolocation' as PermissionName })
    return { state: status.state as GeoPermission, status }
  } catch {
    return { state: 'unknown' }
  }
}

/**
 * This phone has said yes before. iPhones forget that between visits and answer «prompt» again, so
 * the browser's own word is not enough to know that the person needs no explanation any more.
 */
const GRANTED_KEY = 'abi-counter-geo'
export function grantedBefore(): boolean {
  try {
    return localStorage.getItem(GRANTED_KEY) === '1'
  } catch {
    return false
  }
}
function rememberGrant(yes: boolean) {
  try {
    if (yes) localStorage.setItem(GRANTED_KEY, '1')
    else localStorage.removeItem(GRANTED_KEY)
  } catch {}
}

/** Where to turn location back on once the phone has said no (a browser cannot ask again by itself). */
export function deniedSteps(): string[] {
  const ua = navigator.userAgent
  const ios = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  const installed = window.matchMedia?.('(display-mode: standalone)').matches || (navigator as { standalone?: boolean }).standalone === true
  if (ios) return [
    'تنظیمات گوشی را باز کن و به «حریم خصوصی و امنیت» برو.',
    '«خدمات مکان» را روشن کن و «وب‌سایت‌های Safari» را روی «هنگام استفاده» بگذار.',
    installed ? 'پیشخوان را کامل ببند و دوباره باز کن.' : 'در Safari روی «aA» بزن، «تنظیمات وب‌سایت» و بعد «مکان» را «اجازه» بده.',
  ]
  if (installed) return [
    'انگشتت را روی آیکن پیشخوان در صفحه گوشی نگه دار و «اطلاعات برنامه» را بزن.',
    'در «مجوزها»، «مکان» را روی «فقط هنگام استفاده» بگذار.',
    'پیشخوان را ببند و دوباره باز کن.',
  ]
  return [
    'روی نماد کنار نشانی صفحه (قفل یا تنظیمات) بزن.',
    '«مکان» یا «اجازه‌ها» را باز کن و «اجازه» بده.',
    'صفحه را دوباره بارگذاری کن.',
  ]
}
