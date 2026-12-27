'use client'

import { useCallback, useEffect, useRef, useState, type RefObject } from 'react'
import { NAME_MAX } from '@abi/contracts/games'
import { CHARACTERS, faceOf, type CharacterSlug, type MemberView } from '@abi/contracts/members'
import { CharacterFace } from './CharacterFace'
import { Face } from '@/ui/Face'
import { PhotoCrop } from './PhotoCrop'
import s from './profile.module.css'
import { Icon } from '@/ui/Icon'
import { Button } from '@/ui/Button'
import { Field, FieldLabel, Input, SearchField } from '@/ui/Field'
import { Notice } from '@/ui/Notice'
import { Press } from '@/ui/Press'
import { cardClass } from '@/ui/Card'

/** Writes the card: name and character always, a new photo or none only when asked. */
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
  if (body.error === 'rate_limited') throw new Error('کمی صبر کن و دوباره امتحان کن.')
  if (body.issues?.some((i) => i === 'link' || i === 'digits')) throw new Error('اسم بدون لینک و شماره.')
  if (body.error === 'photo_too_large' || body.error === 'photo_type') throw new Error('این عکس را نتوانستیم بگذاریم. یک عکس دیگر امتحان کن.')
  throw new Error('این را نتوانستیم ذخیره کنیم. یک اسم کوتاه‌تر امتحان کن.')
}

/** Every face a card can wear: a photo of your own, or one of the café's characters. */
export function FaceGrid({ avatar, hasPhoto, photoUrl, onAvatar, onFile, onNoPhoto }: { avatar: string; hasPhoto: boolean; photoUrl: string | null; onAvatar: (a: CharacterSlug) => void; onFile: (f: File) => void; onNoPhoto?: () => void }) {
  const file = useRef<HTMLInputElement>(null)
  return (
    <div className={s.stackSm}>
      <div className={s.drinks} role="group" aria-label="چهره کارت">
        <Press className={cardClass('paper', s.drink)} data-own="" aria-pressed={hasPhoto} onClick={() => file.current?.click()}>
          {hasPhoto && photoUrl ? (
            <Face name="" photo={photoUrl} size={52} className={s.face} />
          ) : (
            <span className={s.camera} aria-hidden="true">
              <Icon name="camera" size={24} stroke={1.7} />
            </span>
          )}
          <span>{hasPhoto ? 'عکس دیگر' : 'عکس خودم'}</span>
        </Press>
        {CHARACTERS.map((c) => (
          <Press key={c.slug} className={cardClass('paper', s.drink)} aria-pressed={!hasPhoto && avatar === c.slug} onClick={() => onAvatar(c.slug)}>
            <CharacterFace slug={c.slug} motion="full" size={64} />
            <span>{c.label}</span>
          </Press>
        ))}
      </div>
      {hasPhoto && onNoPhoto && (
        <Button variant="ghost" size="small" className={s.startKey} onClick={onNoPhoto}>
          عکس را بردار
        </Button>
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

/**
 * The last step of signing up: a name and a face, then the card exists. `quick` asks for the name
 * alone (the sheet over another page, SignInSheet.tsx) and is the field that takes the keyboard:
 * the card keeps the face it was given.
 */
export function ProfileForm({ member, quick, onDone }: { member: MemberView; quick?: RefObject<HTMLInputElement | null>; onDone: (m: MemberView) => void }) {
  useEffect(() => {
    quick?.current?.focus({ preventScroll: true })
  }, [quick])
  const [name, setName] = useState(member.name)
  const [avatar, setAvatar] = useState<CharacterSlug>(faceOf(member.avatar))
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
      <Field>
        <label htmlFor="card-name">اسم روی کارت</label>
        <SearchField>
          <Input bare id="card-name" ref={quick} maxLength={NAME_MAX} autoComplete="nickname" value={name} onChange={(e) => setName(e.target.value)} aria-describedby="card-name-error" />
        </SearchField>
      </Field>
      {!quick && (
        <Field>
          <FieldLabel>چهره‌ات</FieldLabel>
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
        </Field>
      )}
      <div id="card-name-error" className={s.said} role="alert">
        {error && <Notice tone="error">{error}</Notice>}
      </div>
      <div className={s.keys}>
        <Button className={quick ? s.wide : undefined} type="submit" disabled={busy}>
          {busy ? 'در حال ساختن…' : quick ? 'ادامه' : 'کارتم را بساز'}
        </Button>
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
