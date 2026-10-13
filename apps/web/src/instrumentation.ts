import type { Instrumentation } from 'next'

/**
 * An error the server hits while answering (a page, a route, an action, the proxy) is written to
 * the analytics log as `server_error`, for «موتورخانه»'s watch. Never with the request's headers
 * or body: the path, the message and Next's digest only.
 */
export const onRequestError: Instrumentation.onRequestError = async (err, request, context) => {
  if (process.env.NEXT_RUNTIME !== 'nodejs') return
  const { recordServerError } = await import('./modules/engine/serverErrors')
  await recordServerError(err, request.path, context.routeType).catch(() => undefined)
}
