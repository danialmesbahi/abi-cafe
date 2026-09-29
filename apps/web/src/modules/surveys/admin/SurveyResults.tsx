'use client'

import React, { useEffect, useState } from 'react'
import { useDocumentInfo } from '@payloadcms/ui'
import type { SurveyResults as Results } from '../results'

const fa = (n: number) => new Intl.NumberFormat('fa-IR', { maximumFractionDigits: 2 }).format(n)
const MOOD_FA: Record<string, string> = { calm: 'آرام', joy: 'شاد', nostalgic: 'دلتنگ', inspired: 'پرشور', tender: 'مهربان', playful: 'بازیگوش' }

function Bar({ label, count, max }: { label: string; count: number; max: number }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '9rem 1fr 3rem', gap: 8, alignItems: 'center', margin: '4px 0' }}>
      <span style={{ fontSize: 13 }}>{label}</span>
      <div style={{ background: 'var(--theme-elevation-100)', height: 12 }}>
        <div style={{ width: `${max ? (count / max) * 100 : 0}%`, height: '100%', background: '#3f76a8' }} />
      </div>
      <span style={{ fontSize: 13, textAlign: 'end' }}>{fa(count)}</span>
    </div>
  )
}

/** "Results" tab of a survey: live aggregation + CSV export. */
export function SurveyResults() {
  const { id } = useDocumentInfo()
  const [data, setData] = useState<Results | null>(null)
  const [error, setError] = useState(false)

  useEffect(() => {
    if (!id) return
    fetch(`/api/surveys/${id}/results`, { credentials: 'include' })
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then(setData)
      .catch(() => setError(true))
  }, [id])

  if (!id) return <p>پس از ذخیرهٔ نظرسنجی، نتایج اینجا نمایش داده می‌شود.</p>
  if (error) return <p>دسترسی به نتایج ممکن نشد.</p>
  if (!data) return <p>در حال بارگذاری نتایج…</p>

  return (
    <div style={{ display: 'grid', gap: 20 }}>
      <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', alignItems: 'baseline' }}>
        <div>
          <div style={{ fontSize: 12, opacity: 0.7 }}>همهٔ پاسخ‌ها</div>
          <div style={{ fontSize: 32, fontWeight: 700 }}>{fa(data.total)}</div>
        </div>
        <div>
          <div style={{ fontSize: 12, opacity: 0.7 }}>۷ روز اخیر</div>
          <div style={{ fontSize: 32, fontWeight: 700 }}>{fa(data.last7Days)}</div>
        </div>
        <div style={{ fontSize: 13, opacity: 0.8 }}>
          {data.bySource.map((s) => `${s.source}: ${fa(s.count)}`).join(' | ')}
        </div>
        <a href={`/api/surveys/${id}/export.csv`} style={{ marginInlineStart: 'auto' }} className="btn btn--style-secondary btn--size-small">
          دریافت CSV
        </a>
      </div>

      {data.questions.map((q, i) => (
        <section key={q.id} style={{ borderTop: '1px solid var(--theme-elevation-150)', paddingTop: 12 }}>
          <h4 style={{ margin: '0 0 8px' }}>
            {fa(i + 1)}. {q.prompt} <span style={{ fontWeight: 400, opacity: 0.6, fontSize: 12 }}>({fa(q.answered)} پاسخ)</span>
          </h4>
          {'counts' in q &&
            q.counts.map((c) => (
              <Bar key={c.value} label={q.type === 'mood' ? (MOOD_FA[c.value] ?? c.label) : c.label} count={c.count} max={Math.max(...q.counts.map((x) => x.count))} />
            ))}
          {'distribution' in q && (
            <>
              <p style={{ margin: '0 0 6px' }}>میانگین: <strong>{q.average === null ? '—' : fa(q.average)}</strong></p>
              {q.distribution.map((d) => (
                <Bar key={d.value} label={fa(d.value)} count={d.count} max={Math.max(...q.distribution.map((x) => x.count))} />
              ))}
            </>
          )}
          {'latest' in q && (
            <ul style={{ margin: 0, paddingInlineStart: 18, maxHeight: 320, overflow: 'auto' }}>
              {q.latest.map((t, k) => (
                <li key={k} style={{ margin: '6px 0', whiteSpace: 'pre-wrap' }}>
                  {t.text} <span style={{ opacity: 0.5, fontSize: 11 }}>| {new Date(t.at).toLocaleDateString('fa-IR')}</span>
                </li>
              ))}
              {q.latest.length === 0 && <li style={{ opacity: 0.6 }}>هنوز پاسخی نیست.</li>}
            </ul>
          )}
          {'voiceIds' in q && (
            <p style={{ margin: 0 }}>
              {q.voiceIds.length === 0
                ? 'هنوز صدایی نرسیده.'
                : q.voiceIds.map((v) => (
                    <a key={v} href={`/admin/collections/voices/${v}`} style={{ marginInlineEnd: 10 }}>
                      صدای #{fa(Number(v))}
                    </a>
                  ))}
            </p>
          )}
        </section>
      ))}
    </div>
  )
}
