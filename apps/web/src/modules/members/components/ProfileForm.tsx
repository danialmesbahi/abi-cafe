'use client'

import { useCallback, useRef, useState } from 'react'
import { AVATARS, NAME_MAX, avatarSrc, type AvatarSlug } from '@abi/contracts/games'
import type { MemberView } from '@abi/contracts/members'
import { Face } from './ProfileParts'
import { PhotoCrop } from './PhotoCrop'
import s from './profile.module.css'

/** Writes the card: name and drink always, a new photo or none only when asked. */
export async function sendProfile(change: { name: string; avatar: string; photo?: Blob | null }): Promise<MemberView> {
  const form = new FormData()
  form.set('meta', JSON.stringify({ name: change.name, avatar: change.avatar, removePhoto: change.photo === null }))
  if (change.photo) form.set('photo', change.photo, 'face.jpg')
  let res: Response
  try {
    res = await fetch('/api/public/members/me', { method: 'POST', body: form })
  } catch {
    throw new Error('به اینترنت وصل نشدیم. دوباره امتحان کن.')
  }
  const body = (await res.json().catch(() => ({}))) as { member?: MemberView; error?: string; issues?: string[] }
  if (res.ok && body.member) return body.member
  if (body.issues?.some((i) => i === 'link' || i === 'digits')) throw new Error('اسم بدون لینک و شماره.')
  if (body.error === 'photo_too_large' || body.error === 'photo_type') throw new Error('این عکس را نتوانستیم بگذاریم. یک عکس دیگر امتحان کن.')
  throw new Error('این را نتوانستیم ذخیره کنیم. یک اسم کوتاه‌تر امتحان کن.')
}

/** Every face a card can wear: a photo of your own, or one of the café's drinks. */
export function FaceGrid({ avatar, hasPhoto, photoUrl, onAvatar, onFile, onNoPhoto }: { avatar: string; hasPhoto: boolean; photoUrl: string | null; onAvatar: (a: AvatarSlug) => void; onFile: (f: File) => void; onNoPhoto?: () => void }) {
  const file = useRef<HTMLInputElement>(null)
  return (
    <div className={s.stackSm}>
      <div className={s.drinks} role="group" aria-label="چهره کارت">
        <button type="button" className={s.drink} data-own="" aria-pressed={hasPhoto} onClick={() => file.current?.click()}>
          {hasPhoto && photoUrl ? (
            <Face src={photoUrl} photo size={52} />
          ) : (
            <span className={s.camera} aria-hidden="true">
              <svg viewBox="0 0 24 24" width="24" height="24">
                <path d="M4 8h3l2-3h6l2 3h3v11H4z M12 16.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
              </svg>
            </span>
          )}
          <span>{hasPhoto ? 'عکس دیگر' : 'عکس خودم'}</span>
        </button>
        {AVATARS.map((a) => (
          <button key={a.slug} type="button" className={s.drink} aria-pressed={!hasPhoto && avatar === a.slug} onClick={() => onAvatar(a.slug)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={avatarSrc(a.slug)} alt="" width={52} height={52} loading="lazy" />
            <span>{a.label}</span>
          </button>
        ))}
      </div>
      {hasPhoto && onNoPhoto && (
        <button type="button" className={`link-ink ${s.linkKey}`} onClick={onNoPhoto}>
          عکس را بردار
        </button>
      )}
      <input
        ref={file}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        hidden
        onChange={(e) => {
          const f = e.target.files?.[0]
          e.target.value = ''
          if (f) onFile(f)
        }}
      />
    </div>
  )
}

/** The last step of signing up: a name and a face, then the card exists. */
export function ProfileForm({ member, onDone }: { member: MemberView; onDone: (m: MemberView) => void }) {
  const [name, setName] = useState(member.name)
  const [avatar, setAvatar] = useState<AvatarSlug>((AVATARS.find((a) => a.slug === member.avatar)?.slug ?? AVATARS[0]!.slug) as AvatarSlug)
  const [photo, setPhoto] = useState<{ blob: Blob; url: string } | null>(null)
  const [cropping, setCropping] = useState<File | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const stopCrop = useCallback(() => setCropping(null), [])
  const badCrop = useCallback(() => {
    setCropping(null)
    setError('این عکس باز نشد. یک عکس دیگر امتحان کن.')
  }, [])

  async function save(e: React.FormEvent) {
    e.preventDefault()
    const n = name.trim()
    if (n.length < 2) return setError('یک اسم دو حرفی یا بیشتر.')
    setBusy(true)
    setError(null)
    try {
      onDone(await sendProfile({ name: n, avatar, ...(photo ? { photo: photo.blob } : {}) }))
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <form className={s.form} onSubmit={save} noValidate>
      <div className="field">
        <label htmlFor="card-name">اسم روی کارت</label>
        <input id="card-name" className="input" maxLength={NAME_MAX} autoComplete="nickname" value={name} onChange={(e) => setName(e.target.value)} aria-describedby="card-name-error" />
      </div>
      <div className="field">
        <span className="label">چهره‌ات</span>
        <FaceGrid
          avatar={avatar}
          hasPhoto={Boolean(photo)}
          photoUrl={photo?.url ?? null}
          onAvatar={(a) => {
            setAvatar(a)
            setPhoto(null)
          }}
          onFile={setCropping}
        />
      </div>
      <div id="card-name-error" role="alert">
        {error && <p className="notice notice--error">{error}</p>}
      </div>
      <div className={s.keys}>
        <button className="btn" type="submit" disabled={busy}>
          {busy ? 'در حال ساختن…' : 'کارتم را بساز'}
        </button>
      </div>
      {cropping && (
        <PhotoCrop
          file={cropping}
          onCancel={stopCrop}
          onBad={badCrop}
          onDone={(blob) => {
            setPhoto({ blob, url: URL.createObjectURL(blob) })
            setCropping(null)
            setError(null)
          }}
        />
      )}
    </form>
  )
}
