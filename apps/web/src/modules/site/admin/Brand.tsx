/* eslint-disable @next/next/no-img-element */
import React from 'react'

/** Admin branding: the real café mark, not a generic CMS logo. */
export function AdminLogo() {
  return (
    <div style={{ display: 'grid', justifyItems: 'center', gap: 12 }}>
      <img src="/brand/logo-full.svg" alt="کافه آبی" width={120} height={130} style={{ height: 130, width: 'auto' }} />
      <span style={{ fontSize: 13, letterSpacing: 0.2, opacity: 0.7 }}>پیشخوان مدیریت کافه آبی</span>
    </div>
  )
}

export function AdminIcon() {
  return <img src="/brand/logo-mark.svg" alt="" width={26} height={28} style={{ height: 28, width: 'auto' }} />
}
