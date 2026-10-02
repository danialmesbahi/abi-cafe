import type { TaskConfig } from 'payload'

/**
 * Background work (Payload's DB-backed job queue: no extra infrastructure).
 *  - notifyVoice:     tell moderators a new voice is waiting (email when an adapter is configured)
 *  - purgeAnalytics:  enforce the analytics retention window (privacy by default)
 */
export const notifyVoiceTask: TaskConfig<{ input: { voiceId: string }; output: { notified: boolean } }> = {
  slug: 'notifyVoice',
  retries: 3,
  inputSchema: [{ name: 'voiceId', type: 'text', required: true }],
  outputSchema: [{ name: 'notified', type: 'checkbox' }],
  handler: async ({ input, req }) => {
    const moderators = await req.payload.find({
      collection: 'users',
      where: { and: [{ active: { not_equals: false } }, { or: [{ keys: { in: ['voices'] } }, { roles: { in: ['admin', 'moderator'] } }] }] },
      limit: 20,
      depth: 0,
      overrideAccess: true,
    })
    const to = moderators.docs.map((u) => u.email).filter(Boolean)
    if (to.length && req.payload.email) {
      await req.payload.sendEmail({
        to,
        subject: 'صدای تازه در انتظار شنیدن | کافه آبی',
        text: `یک صدای تازه روی تلفن قرمز رسیده است. برای شنیدن: ${process.env.NEXT_PUBLIC_SITE_URL ?? ''}/counter/voices`,
      })
    }
    req.payload.logger.info({ msg: 'voice awaiting moderation', voiceId: input.voiceId })
    return { output: { notified: to.length > 0 } }
  },
}

export const purgeAnalyticsTask: TaskConfig<{ input: Record<string, never>; output: { deleted: number } }> = {
  slug: 'purgeAnalytics',
  retries: 1,
  schedule: [{ cron: '15 3 * * *', queue: 'maintenance' }],
  handler: async ({ req }) => {
    const days = Number(process.env.ANALYTICS_RETENTION_DAYS ?? 180)
    const cutoff = new Date(Date.now() - days * 864e5).toISOString()
    const res = await req.payload.delete({
      collection: 'analytics-events',
      where: { createdAt: { less_than: cutoff } },
      overrideAccess: true,
    })
    return { output: { deleted: res.docs.length } }
  },
}
