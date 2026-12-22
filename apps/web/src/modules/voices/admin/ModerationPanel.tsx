'use client'

import React, { useEffect, useRef, useState } from 'react'
import { Press } from '@/ui/Press'
import { useDocumentInfo, useField, useForm } from '@payloadcms/ui'

type VoiceDoc = {
  url?: string
  mimeType?: string
  filesize?: number
  peaks?: number[]
  durationMs?: number
  consentPublish?: boolean
  createdAt?: string
  source?: string
  status?: string
}

const ACTIONS: { status: string; label: string; tone: string; needsConsent?: boolean }[] = [
  { status: 'approved', label: 'تأیید و انتشار', tone: '#2f6b3f', needsConsent: true },
  { status: 'featured', label: 'برگزیده', tone: '#b24f2b', needsConsent: true },
  { status: 'hidden', label: 'پنهان', tone: '#555' },
  { status: 'rejected', label: 'رد', tone: '#b3261e' },
  { status: 'pending', label: 'بازگشت به صف', tone: '#3f76a8' },
]

/**
 * Listen → decide. Sits at the top of the voice edit view: plays the recording with its
 * waveform, shows consent + metadata, and applies a moderation state in one click
 * (going through the normal form save, so hooks, validation and audit log all run).
 */
export function ModerationPanel() {
  const { id } = useDocumentInfo()
  const { value: status, setValue } = useField<string>({ path: 'status' })
  const { submit } = useForm()
  const [doc, setDoc] = useState<VoiceDoc | null>(null)
  const [pending, setPending] = useState<string | null>(null)
  const [progress, setProgress] = useState(0)
  const audio = useRef<HTMLAudioElement>(null)

  useEffect(() => {
    if (!id) return
    fetch(`/api/voices/${id}?depth=0`, { credentials: 'include' })
      .then((r) => (r.ok ? r.json() : null))
      .then(setDoc)
      .catch(() => setDoc(null))
  }, [id])

  useEffect(() => {
    if (pending && status === pending) {
      setPending(null)
      void submit()
    }
  }, [pending, status, submit])

  if (!id) return null
  const peaks = doc?.peaks ?? []
  const consent = Boolean(doc?.consentPublish)

  return (
    <div style={{ border: '1px solid var(--theme-elevation-150)', padding: 16, marginBottom: 24, borderRadius: 4 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', marginBottom: 12 }}>
        <strong>بررسی صدا</strong>
        <span
          style={{
            fontSize: 12,
            padding: '2px 8px',
            borderRadius: 99,
            background: consent ? '#e3f1e6' : '#fbe6e3',
            color: consent ? '#2f6b3f' : '#b3261e',
          }}
        >
          {consent ? 'اجازه انتشار دارد' : 'فقط برای کافه (قابل انتشار نیست)'}
        </span>
        {doc?.source && <span style={{ fontSize: 12, opacity: 0.7 }}>منبع: {doc.source}</span>}
        {doc?.filesize ? <span style={{ fontSize: 12, opacity: 0.7 }}>{Math.round(doc.filesize / 1024)} KB | {doc.mimeType}</span> : null}
      </div>

      {doc?.url ? (
        <>
          <svg viewBox={`0 0 ${Math.max(peaks.length, 1)} 40`} preserveAspectRatio="none" style={{ width: '100%', height: 56, display: 'block' }} aria-hidden>
            {peaks.map((p, i) => (
              <rect
                key={i}
                x={i + 0.15}
                width={0.7}
                y={20 - Math.max(1, p * 19)}
                height={Math.max(2, p * 38)}
                fill={i / peaks.length <= progress ? '#1f2466' : '#b9bfd6'}
              />
            ))}
          </svg>
          <audio
            ref={audio}
            controls
            preload="metadata"
            src={doc.url}
            style={{ width: '100%', marginTop: 8 }}
            onTimeUpdate={(e) => {
              const a = e.currentTarget
              if (a.duration) setProgress(a.currentTime / a.duration)
            }}
          />
        </>
      ) : (
        <p style={{ opacity: 0.7 }}>در حال بارگذاری فایل صوتی…</p>
      )}

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12 }}>
        {ACTIONS.map((a) => {
          const disabled = (a.needsConsent && !consent) || status === a.status || Boolean(pending)
          return (
            <Press
              key={a.status}
              disabled={disabled}
              title={a.needsConsent && !consent ? 'فرستنده اجازه انتشار نداده است' : undefined}
              onClick={() => {
                if (a.status === 'rejected' && !window.confirm('این صدا رد شود؟')) return
                setPending(a.status)
                setValue(a.status)
              }}
              style={{
                padding: '8px 14px',
                border: `1px solid ${a.tone}`,
                background: status === a.status ? a.tone : 'transparent',
                color: status === a.status ? '#fff' : a.tone,
                borderRadius: 3,
                cursor: disabled ? 'not-allowed' : 'pointer',
                opacity: disabled && status !== a.status ? 0.45 : 1,
                font: 'inherit',
              }}
            >
              {a.label}
            </Press>
          )
        })}
      </div>
    </div>
  )
}
