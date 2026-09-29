import React from 'react'
import type { Payload } from 'payload'
import { getInsights } from '../queries'

const fa = (n: number) => new Intl.NumberFormat('fa-IR').format(n)

const box: React.CSSProperties = {
  border: '1px solid var(--theme-elevation-150)',
  padding: '16px 18px',
  borderRadius: 4,
  background: 'var(--theme-elevation-0)',
}

/** Dashboard overview: what staff need at a glance, from first-party data only. */
export async function Insights({ payload, user }: { payload: Payload; user?: { roles?: string[] } | null }) {
  if (!user) return null
  let data
  try {
    data = await getInsights(payload)
  } catch (e) {
    payload.logger.error(e)
    return null
  }
  const maxDaily = Math.max(1, ...data.daily.map((d) => d.views))

  const stat = (label: string, value: number, href?: string, urgent = false) => (
    <a href={href} style={{ ...box, textDecoration: 'none', color: 'inherit', display: 'block', borderColor: urgent ? '#d9683f' : undefined }}>
      <div style={{ fontSize: 12, opacity: 0.7 }}>{label}</div>
      <div style={{ fontSize: 30, fontWeight: 700, marginTop: 4, color: urgent ? '#b24f2b' : undefined }}>{fa(value)}</div>
    </a>
  )

  return (
    <section style={{ marginBottom: 32 }} aria-label="نمای کلی">
      <h2 style={{ margin: '0 0 12px' }}>نمای کلی هفته</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 12 }}>
        {stat('صدا در انتظار شنیدن', data.pendingVoices, '/admin/collections/voices?where[status][equals]=pending', data.pendingVoices > 0)}
        {stat('ورود با QR (۷ روز)', data.qrOpens7d)}
        {stat('بازدید صفحه (۷ روز)', data.views7d)}
        {stat('نشست‌ها (۷ روز)', data.sessions7d)}
        {stat('پاسخ نظرسنجی (۷ روز)', data.surveyResponses7d, '/admin/collections/surveys')}
        {stat('صدای تازه (۷ روز)', data.voices7d, '/admin/collections/voices')}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 12, marginTop: 12 }}>
        <div style={box}>
          <h3 style={{ margin: '0 0 10px', fontSize: 15 }}>بازدید روزانه (۱۴ روز)</h3>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 4, height: 90 }} role="img" aria-label="نمودار بازدید روزانه">
            {data.daily.map((d) => (
              <div key={d.day} title={`${d.day}: ${d.views} بازدید، ${d.qr} QR`} style={{ flex: 1, display: 'grid', alignItems: 'end' }}>
                <div style={{ height: `${(d.views / maxDaily) * 86}px`, background: '#3f76a8', minHeight: 2 }} />
              </div>
            ))}
            {data.daily.length === 0 && <p style={{ opacity: 0.6 }}>هنوز داده‌ای ثبت نشده.</p>}
          </div>
        </div>
        <List title="پرطرفدارترین آیتم‌های منو (۳۰ روز)" rows={data.topItems.map((r) => [r.title, r.opens])} />
        <List title="دسته‌های پربازدید منو" rows={data.topCategories.map((r) => [r.slug, r.views])} />
        <List title="QR بر اساس کد (میز / پوستر)" rows={data.qrByCode.map((r) => [r.code, r.opens])} />
        <List title="جستجوهای منو" rows={data.searches.map((r) => [r.q, r.count])} hint="چیزهایی که مهمان‌ها دنبالش بودند" />
      </div>
    </section>
  )
}

function List({ title, rows, hint }: { title: string; rows: [string, number][]; hint?: string }) {
  return (
    <div style={box}>
      <h3 style={{ margin: '0 0 4px', fontSize: 15 }}>{title}</h3>
      {hint && <p style={{ margin: '0 0 8px', fontSize: 12, opacity: 0.6 }}>{hint}</p>}
      {rows.length === 0 ? (
        <p style={{ opacity: 0.6, margin: 0 }}>هنوز داده‌ای نیست.</p>
      ) : (
        <ol style={{ margin: 0, paddingInlineStart: 18 }}>
          {rows.map(([k, v]) => (
            <li key={k} style={{ display: 'flex', justifyContent: 'space-between', gap: 8, padding: '2px 0' }}>
              <span>{k}</span>
              <span style={{ opacity: 0.7 }}>{fa(v)}</span>
            </li>
          ))}
        </ol>
      )}
    </div>
  )
}
