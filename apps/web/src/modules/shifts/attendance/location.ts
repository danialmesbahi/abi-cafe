import type { Fence, LocationVerdict, PositionSample } from './contract'

function coordinates(value: { latitude: number; longitude: number } | null) {
  return value && Number.isFinite(value.latitude) && Math.abs(value.latitude) <= 90 &&
    Number.isFinite(value.longitude) && Math.abs(value.longitude) <= 180
}
export function checkedFence(value: Fence | null): Fence | null {
  if (value === null) return null
  if (!coordinates(value) || !Number.isInteger(value.radius) || value.radius < 1 || value.radius > 1000)
    throw Error('مرکز محل و شعاع ۱ تا ۱۰۰۰ متر را بررسی کن.')
  return { latitude: value.latitude, longitude: value.longitude, radius: value.radius }
}

/** The whole accuracy circle must fit inside the fence for automatic approval. */
export function locate(site: Fence | null, sample: PositionSample): LocationVerdict {
  if (!site) return 'unconfigured'
  if (!sample || !coordinates(sample) || !Number.isFinite(sample.accuracy) || sample.accuracy <= 0) return 'unavailable'
  if (sample.accuracy > 75) return 'uncertain'
  const rad = Math.PI / 180
  const a = Math.sin((sample.latitude - site.latitude) * rad / 2) ** 2 +
    Math.cos(site.latitude * rad) * Math.cos(sample.latitude * rad) *
    Math.sin((sample.longitude - site.longitude) * rad / 2) ** 2
  const distance = 12_742_000 * Math.asin(Math.sqrt(Math.min(1, a)))
  if (distance + sample.accuracy <= site.radius) return 'inside'
  return distance - sample.accuracy > site.radius ? 'outside' : 'uncertain'
}
