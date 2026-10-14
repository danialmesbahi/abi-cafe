import { beforeEach, describe, expect, it, vi } from 'vitest'

const revalidateSite = vi.fn()
vi.mock('@/lib/revalidate', () => ({ revalidateSite: (...a: unknown[]) => revalidateSite(...a) }))

const { Voices } = await import('@/modules/voices/collections/Voices')

/**
 * A fake request whose nested Local API calls behave like Payload's own: an operation's
 * `context` is merged into the shared `req.context` (createLocalReq).
 */
function fakeReq() {
  const req: { context: Record<string, unknown>; user: null; payload: unknown } = { context: {}, user: null, payload: null }
  const op = async (args: { context?: Record<string, unknown> }) => {
    if (args.context) req.context = { ...req.context, ...args.context }
    return {}
  }
  req.payload = { update: vi.fn(op), delete: vi.fn(op), create: vi.fn(op) }
  return req
}

async function runAfterChange(doc: Record<string, unknown>, previousDoc: Record<string, unknown>) {
  const req = fakeReq()
  for (const hook of Voices.hooks?.afterChange ?? []) {
    await hook({ doc, previousDoc, req, operation: 'update', collection: Voices, context: req.context } as never)
  }
  return req
}

describe('voices: taking a voice off the wall reaches the site', () => {
  beforeEach(() => revalidateSite.mockClear())

  for (const status of ['rejected', 'hidden', 'pending']) {
    it(`revalidates home and /voices when a published voice with a photo becomes ${status}`, async () => {
      const before = { id: 7, status: 'approved', consentPublish: true, photo: 3 }
      const req = await runAfterChange({ ...before, status }, before)
      expect(revalidateSite).toHaveBeenCalledWith(['/', '/voices'], expect.anything())
      const [, passed] = revalidateSite.mock.calls[0] as [string[], { context?: Record<string, unknown> }]
      expect(passed.context?.disableRevalidate).toBeFalsy()
      // and the photo goes private with it
      expect((req.payload as { update: ReturnType<typeof vi.fn> }).update).toHaveBeenCalledWith(expect.objectContaining({ collection: 'voice-photos', id: 3, data: { public: false } }))
    })
  }

  it('revalidates a voice without a photo too', async () => {
    const before = { id: 8, status: 'featured', consentPublish: true, photo: null }
    await runAfterChange({ ...before, status: 'rejected' }, before)
    expect(revalidateSite).toHaveBeenCalledWith(['/', '/voices'], expect.anything())
  })
})
