'use client'

import type { MemberView } from '@abi/contracts/members'
import { useEffect, useState } from 'react'
import { toFaDigits } from '@/lib/persian'
import { Button } from '@/ui/Button'
import { Notice } from '@/ui/Notice'
import type { MemberCard } from '../card'
import { RANKS, memberNoLabel } from '../ranks'
import { CardFront } from './CardFront'
import { ProfileSheet } from './ProfileParts'
import { fa } from './memberDates'
import s from './pass.module.css'

const load = (src: string) =>
  new Promise<HTMLImageElement>((res, rej) => {
    const img = new Image()
    img.onload = () => res(img)
    img.onerror = rej
    img.src = src
  })

/** The new card as a 9:16 picture for a story, drawn here in the browser from the card's own art. */
export async function storyBlob(tier: number, name: string, no: number | null): Promise<Blob> {
  const rank = RANKS[tier]!
  const css = getComputedStyle(document.documentElement)
  const display = css.getPropertyValue('--font-display').trim() || 'sans-serif'
  const text = css.getPropertyValue('--font-text').trim() || 'sans-serif'
  await Promise.all([document.fonts.load(`150px ${display}`, 'آبی'), document.fonts.load(`700 60px ${text}`, 'آبی')])
  const [art, logo] = await Promise.all([load(rank.art), load('/brand/logo-mark-paper.svg')])
  const W = 1080
  const H = 1920
  const c = document.createElement('canvas')
  c.width = W
  c.height = H
  const x = c.getContext('2d')!
  x.fillStyle = '#1b2563'
  x.fillRect(0, 0, W, H)
  const glow = x.createRadialGradient(W / 2, 800, 60, W / 2, 800, 900)
  glow.addColorStop(0, 'rgba(111,165,212,0.34)')
  glow.addColorStop(1, 'rgba(111,165,212,0)')
  x.fillStyle = glow
  x.fillRect(0, 0, W, H)
  x.drawImage(logo, W / 2 - 80, 170, 160, 160)
  const cw = 920
  const ch = (cw * art.height) / art.width
  const cy = 500
  x.save()
  x.beginPath()
  x.roundRect((W - cw) / 2, cy, cw, ch, 44)
  x.clip()
  x.drawImage(art, (W - cw) / 2, cy, cw, ch)
  x.restore()
  x.direction = 'rtl'
  x.textAlign = 'center'
  x.textBaseline = 'alphabetic'
  x.fillStyle = '#eaf1f9'
  x.font = `190px ${display}`
  x.fillText(rank.name, W / 2, cy + ch + 270)
  x.font = `800 66px ${text}`
  x.fillStyle = '#ffffff'
  x.fillText(name, W / 2, cy + ch + 390)
  if (no != null) {
    x.font = `500 46px ${text}`
    x.fillStyle = 'rgba(234,241,249,0.75)'
    x.fillText(`عضو ${toFaDigits(memberNoLabel(no))}`, W / 2, cy + ch + 470)
  }
  x.fillStyle = '#e6b43f'
  x.fillRect(W / 2 - 40, H - 250, 80, 6)
  x.font = `72px ${display}`
  x.fillStyle = '#eaf1f9'
  x.fillText('کافه آبی', W / 2, H - 150)
  return new Promise((res, rej) => c.toBlob((b) => (b ? res(b) : rej(new Error('encode'))), 'image/png'))
}

/** Hands the picture over: the phone's own share sheet where there is one, a file otherwise. */
async function saveStory(blob: Blob, slug: string) {
  const file = new File([blob], `abi-card-${slug}.png`, { type: 'image/png' })
  const nav = navigator as Navigator & { canShare?: (d: ShareData) => boolean }
  if (nav.canShare?.({ files: [file] }) && matchMedia('(pointer: coarse)').matches) {
    await navigator.share({ files: [file] }).catch(() => undefined)
    return
  }
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = file.name
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 2000)
}

/** The first visit after a rank went up: the old card turns over into the new one. */
export function Ceremony({ member, card, onClose }: { member: MemberView; card: MemberCard; onClose: () => void }) {
  const st = card.standing
  const [turned, setTurned] = useState(false)
  const [busy, setBusy] = useState(false)
  const [bad, setBad] = useState(false)
  useEffect(() => {
    const t = window.setTimeout(() => setTurned(true), 700)
    return () => clearTimeout(t)
  }, [])
  const rank = RANKS[st.tier]!
  const was = RANKS[Math.min(card.seen, st.tier)]!
  const line = st.seat ? `صندلی ${toFaDigits(st.seat)} از ${toFaDigits(card.seats)} میز نهنگ مال توست، تا آخر این ماه.` : st.next ? `از ${was.name} گذشتی و حالا ${fa(st.next.left)} صدف تا ${RANKS[st.next.tier]!.name} مانده.` : `از ${was.name} گذشتی. بعد از این، میز نهنگ است که اول هر ماه چیده می‌شود.`
  async function story() {
    setBusy(true)
    setBad(false)
    try {
      await saveStory(await storyBlob(st.tier, member.name, card.no), rank.slug)
    } catch {
      setBad(true)
    } finally {
      setBusy(false)
    }
  }
  return (
    <ProfileSheet open title={`کارتت ${rank.name} شد`} onClose={onClose}>
      <div className={s.rite}>
        <div className={s.riteCard} data-turned={turned || undefined}>
          <span className={s.riteInner}>
            <span className={s.riteOld}>
              <CardFront tier={Math.min(card.seen, st.tier)} name={member.name} no={card.no} seat={null} seats={card.seats} sizes="(max-width: 560px) calc(100vw - 40px), 460px" />
            </span>
            <span className={s.riteNew}>
              <CardFront tier={st.tier} name={member.name} no={card.no} seat={st.seat} seats={card.seats} sizes="(max-width: 560px) calc(100vw - 40px), 460px" />
            </span>
          </span>
        </div>
        <p className={s.riteLine}>{line}</p>
        {bad && <Notice tone="error">تصویر ساخته نشد. دوباره امتحان کن.</Notice>}
        <div className={s.riteKeys}>
          <Button disabled={busy} onClick={() => void story()}>
            {busy ? 'در حال ساختن…' : 'ذخیره برای استوری'}
          </Button>
          <Button variant="ghost" onClick={onClose}>
            باشه
          </Button>
        </div>
      </div>
    </ProfileSheet>
  )
}
