import { describe, expect, it } from 'vitest'
import {
  analyticsEventSchema,
  isAllowedAudioMime,
  validateAnswers,
  voiceSubmissionSchema,
  type QuestionShape,
} from '../src/index'

const questions: QuestionShape[] = [
  { id: 'q1', type: 'single', required: true, options: [{ value: 'a' }, { value: 'b' }] },
  { id: 'q2', type: 'multiple', options: [{ value: 'x' }, { value: 'y' }] },
  { id: 'q3', type: 'rating', required: true },
  { id: 'q4', type: 'scale', min: 0, max: 10 },
  { id: 'q5', type: 'text', maxLength: 10 },
  { id: 'q6', type: 'mood' },
  { id: 'q7', type: 'voice' },
]

describe('validateAnswers', () => {
  it('accepts a valid answer set and trims text', () => {
    const r = validateAnswers(questions, { q1: 'a', q2: ['x', 'y'], q3: 5, q4: 0, q5: '  hi ', q6: 'calm', q7: '42' })
    expect(r).toEqual({ ok: true, answers: { q1: 'a', q2: ['x', 'y'], q3: 5, q4: 0, q5: 'hi', q6: 'calm', q7: '42' } })
  })

  it('requires required questions', () => {
    const r = validateAnswers(questions, { q3: 3 })
    expect(r.ok).toBe(false)
    if (!r.ok) expect(r.errors.q1).toBe('required')
  })

  it('rejects unknown options, duplicates, ranges and unknown questions', () => {
    const r = validateAnswers(questions, {
      q1: 'zzz',
      q2: ['x', 'x'],
      q3: 6,
      q4: 11,
      q5: 'this is far too long',
      q9: 'a',
    })
    expect(r.ok).toBe(false)
    if (!r.ok) {
      expect(r.errors).toMatchObject({
        q1: 'invalid_option',
        q2: 'invalid_option',
        q3: 'out_of_range',
        q4: 'out_of_range',
        q5: 'too_long',
        q9: 'unknown_question',
      })
    }
  })

  it('rejects non-integer ratings and malformed voice ids', () => {
    const r = validateAnswers(questions, { q1: 'a', q3: 2.5, q7: '../etc' })
    expect(r.ok).toBe(false)
    if (!r.ok) expect(r.errors).toMatchObject({ q3: 'out_of_range', q7: 'invalid_voice' })
  })
})

describe('voiceSubmissionSchema', () => {
  const base = {
    mood: 'calm',
    theme: 'memory',
    durationMs: 12000,
    peaks: Array.from({ length: 64 }, (_, i) => (i % 10) / 10),
    consentTerms: true,
    consentPublish: false,
    formToken: 'x'.repeat(40),
  }

  it('accepts a well-formed submission', () => {
    expect(voiceSubmissionSchema.safeParse(base).success).toBe(true)
  })
  it('requires consent to terms', () => {
    expect(voiceSubmissionSchema.safeParse({ ...base, consentTerms: false }).success).toBe(false)
  })
  it('rejects a filled honeypot', () => {
    expect(voiceSubmissionSchema.safeParse({ ...base, website: 'spam.example' }).success).toBe(false)
  })
  it('rejects too-long recordings', () => {
    expect(voiceSubmissionSchema.safeParse({ ...base, durationMs: 999_999 }).success).toBe(false)
  })
})

describe('mime + analytics', () => {
  it('normalises codec params', () => {
    expect(isAllowedAudioMime('audio/webm;codecs=opus')).toBe(true)
    expect(isAllowedAudioMime('video/mp4')).toBe(false)
    expect(isAllowedAudioMime('image/svg+xml')).toBe(false)
  })
  it('rejects fingerprint-shaped session ids', () => {
    expect(analyticsEventSchema.safeParse({ name: 'page_view', path: '/', sid: 'abc123def456' }).success).toBe(true)
    expect(analyticsEventSchema.safeParse({ name: 'page_view', path: '/', sid: 'UPPER-case!' }).success).toBe(false)
  })
})
