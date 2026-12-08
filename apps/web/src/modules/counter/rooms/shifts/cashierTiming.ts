export function cashierDisplayDeadline(
  requestedAt: number,
  { expires, issuedAt }: { expires: number; issuedAt: number },
) {
  // Issuance happened after the request started. Charging the full round trip
  // against the available time prevents displaying a probably expired code.
  return requestedAt + (expires - issuedAt)
}

export const CASHIER_ROLLOVER_WARNING_SECONDS = 10
