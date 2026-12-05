import type { PositionSample } from '@/modules/shifts/attendance/contract'

export async function onePosition(): Promise<PositionSample> {
  if (!navigator.geolocation) return null
  return new Promise((resolve) => {
    // A browser can leave the permission prompt open before its own timeout starts.
    const timer = window.setTimeout(() => resolve(null), 8500)
    function finish(value: PositionSample) {
      window.clearTimeout(timer)
      resolve(value)
    }
    try {
      navigator.geolocation.getCurrentPosition(
        ({ coords }) =>
          finish({
            latitude: coords.latitude,
            longitude: coords.longitude,
            accuracy: coords.accuracy,
          }),
        () => finish(null),
        { enableHighAccuracy: true, maximumAge: 0, timeout: 8000 },
      )
    } catch {
      finish(null)
    }
  })
}
