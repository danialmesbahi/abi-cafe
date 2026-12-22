/**
 * Public API contracts for Cafe Abi.
 *
 * Everything that crosses the public network boundary (voice uploads, survey
 * answers, analytics beacons) is described here once and validated on both the
 * client (for friendly errors) and the server (for safety).
 */
import { z } from 'zod'
import { CHARACTERS, type CharacterSlug } from './members'
import {
  ANALYTICS_EVENTS,
  JOURNAL_LIMITS,
  JOURNAL_MARKS,
  MOODS,
  VOICE_LIMITS,
  VOICE_MOODS,
  VOICE_THEMES,
  ratingBounds,
  type AnswerValue,
  type QuestionShape,
} from './constants'
import { AVATARS, NAME_MAX, type AvatarSlug } from './games'

export * from './constants'

/* ------------------------------------------------------------------ voices */

const spamGuard = {
  /** Honeypot: humans never see this field. */
  website: z.string().max(0).optional().default(''),
  /** Signed, time-stamped token issued with the form. */
  formToken: z.string().min(10).max(400),
}

export const voiceSubmissionSchema = z.object({
  displayName: z.string().trim().max(40).optional().default(''),
  title: z.string().trim().max(80).optional().default(''),
  mood: z.enum(VOICE_MOODS),
  theme: z.enum(VOICE_THEMES),
  durationMs: z.coerce.number().int().min(VOICE_LIMITS.minDurationMs).max(VOICE_LIMITS.maxDurationMs),
  peaks: z
    .array(z.number().min(0).max(1))
    .min(8)
    .max(VOICE_LIMITS.peaks * 2),
  /** Required: the visitor accepts the submission terms. */
  consentTerms: z.literal(true),
  /** Optional: may Cafe Abi publish this voice (after moderation)? */
  consentPublish: z.boolean(),
  /** Set when the voice is recorded as part of a survey answer. */
  surveySlug: z.string().max(80).optional(),
  ...spamGuard,
})
export type VoiceSubmission = z.infer<typeof voiceSubmissionSchema>

/* ----------------------------------------------------------------- surveys */

export const answerValueSchema: z.ZodType<AnswerValue> = z.union([
  z.string().max(2000),
  z.array(z.string().max(200)).max(30),
  z.number().min(-1000).max(1000),
  z.null(),
])

export const surveyResponseSchema = z.object({
  answers: z.record(z.string().max(64), answerValueSchema),
  /** Seconds between opening and submitting: a soft quality signal. */
  elapsedSec: z.number().int().min(0).max(24 * 3600).optional(),
  source: z.string().max(40).optional(),
  ...spamGuard,
})
export type SurveyResponseInput = z.infer<typeof surveyResponseSchema>

/** Validate answers against the survey definition. Returns cleaned answers or error keys. */
export function validateAnswers(
  questions: QuestionShape[],
  answers: Record<string, AnswerValue>,
): { ok: true; answers: Record<string, AnswerValue> } | { ok: false; errors: Record<string, string> } {
  const errors: Record<string, string> = {}
  const clean: Record<string, AnswerValue> = {}
  const byId = new Map(questions.map((q) => [q.id, q]))

  for (const key of Object.keys(answers)) {
    if (!byId.has(key)) errors[key] = 'unknown_question'
  }

  for (const q of questions) {
    const v = answers[q.id]
    const empty = v === undefined || v === null || v === '' || (Array.isArray(v) && v.length === 0)
    if (empty) {
      if (q.required) errors[q.id] = 'required'
      continue
    }
    const allowed = new Set((q.options ?? []).map((o) => o.value))
    switch (q.type) {
      case 'single':
      case 'mood': {
        const pool = q.type === 'mood' && allowed.size === 0 ? new Set<string>(MOODS) : allowed
        if (typeof v !== 'string' || !pool.has(v)) errors[q.id] = 'invalid_option'
        else clean[q.id] = v
        break
      }
      case 'multiple': {
        if (!Array.isArray(v) || v.some((x) => !allowed.has(x)) || new Set(v).size !== v.length)
          errors[q.id] = 'invalid_option'
        else clean[q.id] = v
        break
      }
      case 'rating':
      case 'scale': {
        const { min, max } = ratingBounds(q)
        if (typeof v !== 'number' || !Number.isInteger(v) || v < min || v > max) errors[q.id] = 'out_of_range'
        else clean[q.id] = v
        break
      }
      case 'text': {
        const limit = q.maxLength ?? 1000
        if (typeof v !== 'string' || v.trim().length > limit) errors[q.id] = 'too_long'
        else clean[q.id] = v.trim()
        break
      }
      case 'voice': {
        // Value is the id of a voice submitted through the voice endpoint.
        if (typeof v !== 'string' || !/^[0-9]{1,12}$/.test(v)) errors[q.id] = 'invalid_voice'
        else clean[q.id] = v
        break
      }
    }
  }
  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, answers: clean }
}

/* ----------------------------------------------------------------- journal */

const storySlug = z.string().trim().min(1).max(200)

/** A signed-in guest likes a story or keeps it on their shelf (or takes that back). */
export const journalMarkSchema = z.object({ slug: storySlug, kind: z.enum(JOURNAL_MARKS), on: z.boolean() })

/** A signed-in guest's note in a story's guestbook, or their answer to a note there. */
export const journalNoteSchema = z.object({
  slug: storySlug,
  body: z.string().trim().min(JOURNAL_LIMITS.noteMin).max(JOURNAL_LIMITS.noteMax),
  parent: z.number().int().positive().optional(),
  ...spamGuard,
})

/** A guest's own story: words only (`## ` opens a heading, `> ` a quote, `- ` a list line). */
export const journalStorySchema = z.object({
  /** the story being sent again after the café gave it back, or changed while it waits */
  id: z.number().int().positive().optional(),
  title: z.string().trim().min(JOURNAL_LIMITS.titleMin).max(JOURNAL_LIMITS.titleMax),
  section: z.number().int().positive().nullable().optional(),
  text: z.string().trim().min(JOURNAL_LIMITS.storyMin).max(JOURNAL_LIMITS.storyMax),
  /** Required: it is their own writing, and the café may publish and lightly edit it. */
  consent: z.literal(true),
  ...spamGuard,
})
export type JournalStoryInput = z.infer<typeof journalStorySchema>

/* --------------------------------------------------------------- analytics */

export const analyticsEventSchema = z.object({
  name: z.enum(ANALYTICS_EVENTS),
  path: z.string().max(300),
  /** Per-tab random id; not persisted across visits, not a fingerprint. */
  sid: z.string().regex(/^[a-z0-9]{8,32}$/),
  ref: z.string().max(300).optional(),
  source: z.string().max(40).optional(),
  props: z
    .record(z.string().max(40), z.union([z.string().max(200), z.number(), z.boolean()]))
    .optional(),
})

export const analyticsBatchSchema = z.object({ events: z.array(analyticsEventSchema).min(1).max(20) })

/* ------------------------------------------------------------------- games */

export const passClaimSchema = z.object({ code: z.string().trim().min(1).max(40) })

/** A guest's name in the games section: a nickname, never a link or a phone number. */
export const guestNameSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2)
    .max(NAME_MAX)
    .refine((s) => !/(https?:|www\.|@|\.(com|ir|net|org)\b)/i.test(s), 'link')
    .refine((s) => (s.match(/[0-9۰-۹٠-٩]/g) ?? []).length <= 3, 'digits'),
  avatar: z.enum(AVATARS.map((a) => a.slug) as [AvatarSlug, ...AvatarSlug[]]),
})
export type GuestNameInput = z.infer<typeof guestNameSchema>

/* ----------------------------------------------------------------- members */

/** A guest's phone opens a sitting at the table whose QR it scanned. */
export const tableOpenSchema = z.object({ code: z.string().regex(/^[a-z0-9-]{1,40}$/), token: z.string().min(10).max(400) })
/** A guest calls the counter from their table (`retry`: the last try did not reach anyone). */
export const tableCallSchema = z.object({ reason: z.enum(['order', 'bill', 'water', 'other', 'urgent']), retry: z.boolean().optional() })
export const tableCallCancelSchema = z.object({ id: z.number().int().positive() })

/** «کارت آبی»: ask for a code. */
export const memberCodeSchema = z.object({ phone: z.string().trim().min(10).max(24), token: z.string().min(10).max(400) })
/** «کارت آبی»: answer with the code. */
export const memberVerifySchema = z.object({ phone: z.string().trim().min(10).max(24), code: z.string().trim().min(1).max(12) })
/** The name and character on a card: the name keeps the rules of the games' tables, where it also shows. */
export const memberProfileSchema = guestNameSchema.extend({ avatar: z.enum(CHARACTERS.map((c) => c.slug) as [CharacterSlug, ...CharacterSlug[]]) })
export type MemberProfileInput = z.infer<typeof memberProfileSchema>
