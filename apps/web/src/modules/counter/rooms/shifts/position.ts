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

export function positionPrerequisite() {
  if (!window.isSecureContext) return 'insecure' as const
  if (!navigator.geolocation) return 'unsupported' as const
  return null
}

export async function onePosition(): Promise<PositionResult> {
  const missing = positionPrerequisite()
  if (missing) return { ok: false, error: missing }
  return new Promise((resolve) => {
    // A browser can leave the permission prompt open before its own timeout starts.
    const timer = window.setTimeout(() => resolve({ ok: false, error: 'timeout' }), 8500)
    function finish(value: PositionResult) {
      window.clearTimeout(timer)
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
