/**
 * Read a sound file's own words: its title, artist and cover, as the music app that made it
 * wrote them. ID3 (v1, v2.2, v2.3, v2.4) for mp3 and the iTunes atoms for m4a/mp4. Runs in the
 * browser on the picked file, before anything travels; whatever a file does not say is guessed
 * from its name. No library: the tags are small and their layout is fixed.
 */

export interface FileTags {
  title: string
  artist: string
  album: string
  cover: { bytes: Uint8Array; type: string } | null
  /** seconds, when the file itself says so (m4a); mp3 is measured by the audio element */
  duration: number | null
}

const empty = (): FileTags => ({ title: '', artist: '', album: '', cover: null, duration: null })

const latin1 = new TextDecoder('latin1')
const utf8 = new TextDecoder('utf-8')
const utf16le = new TextDecoder('utf-16le')
const utf16be = new TextDecoder('utf-16be')
let arabic: TextDecoder | null = null
try {
  arabic = new TextDecoder('windows-1256')
} catch {
  arabic = null
}

/** Old Persian files write Windows-1256 bytes where the tag says Latin-1: read them as Persian. */
function single(bytes: Uint8Array): string {
  const plain = latin1.decode(bytes)
  if (arabic && bytes.some((b) => b >= 0xc0)) {
    const fa = arabic.decode(bytes)
    if (/[؀-ۿ]/.test(fa)) return fa
  }
  return plain
}

/** One line, Persian ی and ک (old tags write the Arabic letters). */
const tidy = (s: string) =>
  s
    .split('\0')[0]!
    .replace(/[يى]/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/\s+/g, ' ')
    .trim()

function text(enc: number, b: Uint8Array): string {
  if (enc === 1) {
    if (b[0] === 0xfe && b[1] === 0xff) return tidy(utf16be.decode(b.subarray(2)))
    if (b[0] === 0xff && b[1] === 0xfe) return tidy(utf16le.decode(b.subarray(2)))
    return tidy(utf16le.decode(b))
  }
  if (enc === 2) return tidy(utf16be.decode(b))
  if (enc === 3) return tidy(utf8.decode(b))
  return tidy(single(b))
}

/** Where a string of the given encoding ends (its terminator), from `from`. */
function stop(b: Uint8Array, enc: number, from: number): number {
  if (enc === 1 || enc === 2) {
    for (let i = from; i + 1 < b.length; i += 2) if (b[i] === 0 && b[i + 1] === 0) return i
    return b.length
  }
  const i = b.indexOf(0, from)
  return i < 0 ? b.length : i
}

const syncsafe = (b: Uint8Array, o: number) => ((b[o]! & 0x7f) << 21) | ((b[o + 1]! & 0x7f) << 14) | ((b[o + 2]! & 0x7f) << 7) | (b[o + 3]! & 0x7f)
const u32 = (b: Uint8Array, o: number) => ((b[o]! << 24) | (b[o + 1]! << 16) | (b[o + 2]! << 8) | b[o + 3]!) >>> 0

function unsync(b: Uint8Array): Uint8Array {
  const out = new Uint8Array(b.length)
  let n = 0
  for (let i = 0; i < b.length; i++) {
    out[n++] = b[i]!
    if (b[i] === 0xff && b[i + 1] === 0) i++
  }
  return out.subarray(0, n)
}

function sniff(b: Uint8Array, fallback = 'image/jpeg'): string {
  if (b[0] === 0x89 && b[1] === 0x50) return 'image/png'
  if (b[0] === 0xff && b[1] === 0xd8) return 'image/jpeg'
  if (b[0] === 0x52 && b[1] === 0x49 && b[8] === 0x57) return 'image/webp'
  return fallback
}

function id3v2(all: Uint8Array, t: FileTags): boolean {
  if (all.length < 10 || all[0] !== 0x49 || all[1] !== 0x44 || all[2] !== 0x33) return false
  const ver = all[3]!
  const flags = all[5]!
  const size = syncsafe(all, 6)
  let tag = all.subarray(10, Math.min(all.length, 10 + size))
  if (ver < 4 && flags & 0x80) tag = unsync(tag)
  let p = 0
  if (flags & 0x40) p = ver === 4 ? syncsafe(tag, 0) : u32(tag, 0) + 4
  const short = ver === 2
  const head = short ? 6 : 10
  let coverRank = -1
  while (p + head <= tag.length) {
    const id = latin1.decode(tag.subarray(p, p + (short ? 3 : 4)))
    if (!/^[A-Z0-9]{3,4}$/.test(id)) break
    const len = short ? (tag[p + 3]! << 16) | (tag[p + 4]! << 8) | tag[p + 5]! : ver === 4 ? syncsafe(tag, p + 4) : u32(tag, p + 4)
    const fflags = short ? 0 : tag[p + 9]!
    let body = tag.subarray(p + head, p + head + len)
    p += head + len
    if (!len || len > tag.length) continue
    if (ver === 4) {
      if (fflags & 0x0c) continue // compressed or encrypted: not ours to open
      if (fflags & 0x01) body = body.subarray(4)
      if (fflags & 0x02) body = unsync(body)
    }
    const enc = body[0]!
    if (id === 'TIT2' || id === 'TT2') t.title ||= text(enc, body.subarray(1))
    else if (id === 'TPE1' || id === 'TP1') t.artist ||= text(enc, body.subarray(1))
    else if ((id === 'TPE2' || id === 'TP2') && !t.artist) t.artist = text(enc, body.subarray(1))
    else if (id === 'TALB' || id === 'TAL') t.album ||= text(enc, body.subarray(1))
    else if (id === 'APIC' || id === 'PIC') {
      let q = 1
      let mime = ''
      if (short) {
        mime = latin1.decode(body.subarray(1, 4)).toLowerCase() === 'png' ? 'image/png' : 'image/jpeg'
        q = 4
      } else {
        const e = body.indexOf(0, 1)
        mime = latin1.decode(body.subarray(1, e)).toLowerCase()
        q = e + 1
      }
      const kind = body[q]!
      q = stop(body, enc, q + 1) + (enc === 1 || enc === 2 ? 2 : 1)
      const bytes = body.subarray(q)
      // the front cover wins; any other picture only when there is nothing better
      const rank = kind === 3 ? 2 : kind === 0 ? 1 : 0
      if (bytes.length > 64 && rank > coverRank) {
        coverRank = rank
        const type = mime.includes('png') ? 'image/png' : mime.includes('webp') ? 'image/webp' : sniff(bytes)
        t.cover = { bytes: bytes.slice(), type }
      }
    }
  }
  return true
}

function id3v1(all: Uint8Array, t: FileTags) {
  if (all.length < 128) return
  const b = all.subarray(all.length - 128)
  if (b[0] !== 0x54 || b[1] !== 0x41 || b[2] !== 0x47) return
  t.title ||= tidy(single(b.subarray(3, 33)))
  t.artist ||= tidy(single(b.subarray(33, 63)))
  t.album ||= tidy(single(b.subarray(63, 93)))
}

/** m4a/mp4: moov › udta › meta › ilst, and the length from mvhd. */
function mp4(all: Uint8Array, t: FileTags): boolean {
  if (all.length < 12 || latin1.decode(all.subarray(4, 8)) !== 'ftyp') return false
  const walk = (from: number, to: number, path: string) => {
    let p = from
    while (p + 8 <= to) {
      let size = u32(all, p)
      const type = latin1.decode(all.subarray(p + 4, p + 8))
      let head = 8
      if (size === 1) {
        size = u32(all, p + 12) // files under 4 GB: the high word is zero
        head = 16
      } else if (size === 0) size = to - p
      if (size < head || p + size > to) return
      const inner = p + head
      const end = p + size
      if (type === 'moov' || type === 'udta' || type === 'ilst') walk(inner, end, `${path}/${type}`)
      else if (type === 'meta') walk(inner + 4, end, `${path}/meta`)
      else if (path.endsWith('/ilst')) readItem(type, inner, end)
      else if (type === 'mvhd' && path.endsWith('/moov')) {
        const v = all[inner]!
        const scale = v === 1 ? u32(all, inner + 20) : u32(all, inner + 12)
        const length = v === 1 ? u32(all, inner + 28) : u32(all, inner + 16)
        if (scale) t.duration = Math.round(length / scale)
      }
      p = end
    }
  }
  const readItem = (type: string, from: number, to: number) => {
    // the item holds a 'data' atom: 4 bytes of kind, 4 of locale, then the value
    if (to - from < 16 || latin1.decode(all.subarray(from + 4, from + 8)) !== 'data') return
    const kind = u32(all, from + 8) & 0xffffff
    const value = all.subarray(from + 16, Math.min(to, from + u32(all, from)))
    if (type === '©nam') t.title ||= tidy(utf8.decode(value))
    else if (type === '©ART') t.artist ||= tidy(utf8.decode(value))
    else if (type === 'aART' && !t.artist) t.artist = tidy(utf8.decode(value))
    else if (type === '©alb') t.album ||= tidy(utf8.decode(value))
    else if (type === 'covr' && value.length > 64 && !t.cover) t.cover = { bytes: value.slice(), type: kind === 14 ? 'image/png' : sniff(value) }
  }
  walk(0, all.length, '')
  return true
}

/** A name from the file's own name: «01 - Artist - Title_final.mp3» → Artist, Title. */
export function fromFileName(name: string): { title: string; artist: string } {
  const base = name
    .replace(/\.[^.]+$/, '')
    .replace(/[_]+/g, ' ')
    .replace(/^\s*\d{1,3}\s*[-.)]\s*/, '')
    .replace(/\s+/g, ' ')
    .trim()
  const parts = base.split(/\s+[-–—]\s+/)
  if (parts.length >= 2) return { artist: parts[0]!.trim(), title: parts.slice(1).join(' - ').trim() }
  return { title: base, artist: '' }
}

export function readTags(buf: ArrayBuffer | Uint8Array): FileTags {
  const all = buf instanceof Uint8Array ? buf : new Uint8Array(buf)
  const t = empty()
  try {
    if (!mp4(all, t)) {
      id3v2(all, t)
      id3v1(all, t)
    }
  } catch {
    /* a broken tag reads as no tag */
  }
  return t
}

/** The file's words, with its name filling whatever the tags leave out. */
export async function readFile(file: File): Promise<FileTags> {
  const t = readTags(await file.arrayBuffer())
  if (!t.title) {
    const g = fromFileName(file.name)
    t.title = g.title
    t.artist ||= g.artist
  }
  return t
}
