'use client'

import { Icon } from '@/ui/Icon'
import styles from './installApp.module.css'
import { useInstall } from './useInstall'

const LABEL = {
  site: { key: 'نصب «آبی اسپیس کافه» روی گوشی', done: '«آبی اسپیس کافه» روی صفحه گوشی‌ات نشست.' },
  counter: { key: 'نصب «پیشخوان» روی گوشی', done: '«پیشخوان» روی صفحه گوشی‌ات نشست.' },
} as const

/**
 * Install one of Abi's two apps (the site, or the staff space) on this phone or computer.
 * Where the browser offers it (Android, Chrome and Edge on a desktop) a key opens its own
 * install sheet; on an iPhone, Safari has no such sheet, so one line says where to tap.
 * Already installed (opened as the app itself): nothing is shown. The homepage has a whole
 * section for this (modules/site/components/HomeInstall), so there the footer's key steps aside.
 */
export function InstallApp({ app }: { app: 'site' | 'counter' }) {
  const { state, install } = useInstall()

  if (state === 'done') return <p className={styles.installNote}>{LABEL[app].done}</p>
  if (state === 'prompt') {
    return (
      <button type="button" data-install-key={app} className={`btn ${styles.install}`} onClick={install}>
        <Icon name="download" size={20} stroke={2.2} />
        {LABEL[app].key}
      </button>
    )
  }
  if (state === 'ios') {
    return (
      <p data-install-key={app} className={styles.installNote}>
        برای نصب روی آیفون: در سافاری دکمه اشتراک را بزن و «Add to Home Screen» را انتخاب کن.
      </p>
    )
  }
  return null
}
