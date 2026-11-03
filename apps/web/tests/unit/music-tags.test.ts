import { describe, expect, it } from 'vitest'
import { fromFileName, readTags } from '@/modules/music/tags'

const enc = new TextEncoder()
const cat = (...parts: Uint8Array[]) => {
  const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0))
  let o = 0
  for (const p of parts) (out.set(p, o), (o += p.length))
  return out
}
const be32 = (n: number) => new Uint8Array([(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255])
const safe = (n: number) => new Uint8Array([(n >> 21) & 127, (n >> 14) & 127, (n >> 7) & 127, n & 127])
const ascii = (s: string) => new Uint8Array([...s].map((c) => c.charCodeAt(0)))
const jpeg = cat(new Uint8Array([0xff, 0xd8, 0xff, 0xe0]), new Uint8Array(120).fill(7))

function frame(ver: 3 | 4, id: string, body: Uint8Array) {
  return cat(ascii(id), ver === 4 ? safe(body.length) : be32(body.length), new Uint8Array([0, 0]), body)
}
function id3(ver: 3 | 4, frames: Uint8Array[]) {
  const body = cat(...frames)
  return cat(ascii('ID3'), new Uint8Array([ver, 0, 0]), safe(body.length), body, new Uint8Array([0xff, 0xfb, 0x90, 0x00]))
}

describe('reading a sound file’s own tags', () => {
  it('reads an ID3v2.4 title, artist and front cover written in UTF-8', () => {
    const apic = cat(new Uint8Array([3]), ascii('image/jpeg'), new Uint8Array([0, 3]), enc.encode('جلد'), new Uint8Array([0]), jpeg)
    const t = readTags(id3(4, [frame(4, 'TIT2', cat(new Uint8Array([3]), enc.encode('ساعت آبیه'))), frame(4, 'TPE1', cat(new Uint8Array([3]), enc.encode('گروه آبی'))), frame(4, 'APIC', apic)]))
    expect(t.title).toBe('ساعت آبیه')
    expect(t.artist).toBe('گروه آبی')
    expect(t.cover?.type).toBe('image/jpeg')
    expect(t.cover?.bytes.length).toBe(jpeg.length)
  })

  it('reads ID3v2.3 text in UTF-16 with its byte-order mark', () => {
    const u16 = (s: string) => cat(new Uint8Array([1, 0xff, 0xfe]), new Uint8Array(new Uint16Array([...s].map((c) => c.charCodeAt(0))).buffer))
    const t = readTags(id3(3, [frame(3, 'TIT2', u16('در آبی')), frame(3, 'TPE1', u16('Abi'))]))
    expect(t.title).toBe('در آبی')
    expect(t.artist).toBe('Abi')
  })

  it('reads old Persian Windows-1256 bytes as Persian, not as Latin letters', () => {
    // «آبی» in Windows-1256: آ=0xC2 ب=0xC8 ی=0xED
    const t = readTags(id3(3, [frame(3, 'TIT2', new Uint8Array([0, 0xc2, 0xc8, 0xed]))]))
    expect(t.title).toBe('آبی')
  })

  it('falls back to the ID3v1 block at the end of the file', () => {
    const v1 = new Uint8Array(128)
    v1.set(ascii('TAG'), 0)
    v1.set(ascii('Night Port'), 3)
    v1.set(ascii('Liyan'), 33)
    const t = readTags(cat(new Uint8Array([0xff, 0xfb, 0x90, 0, 1, 2, 3]), v1))
    expect(t).toMatchObject({ title: 'Night Port', artist: 'Liyan', cover: null })
  })

  it('reads an m4a’s title, artist, cover and length', () => {
    const atom = (type: string, ...body: Uint8Array[]) => {
      const b = cat(...body)
      return cat(be32(b.length + 8), ascii(type), b)
    }
    const data = (kind: number, v: Uint8Array) => atom('data', be32(kind), be32(0), v)
    const latin = (s: string) => new Uint8Array([...s].map((c) => c.charCodeAt(0)))
    const ilst = atom('ilst', atom(String.fromCharCode(0xa9) + 'nam', data(1, enc.encode('اسکله'))), atom(String.fromCharCode(0xa9) + 'ART', data(1, enc.encode('آبی'))), atom('covr', data(13, jpeg)))
    const mvhd = atom('mvhd', new Uint8Array([0, 0, 0, 0]), be32(0), be32(0), be32(1000), be32(201_000), new Uint8Array(80))
    const file = cat(atom('ftyp', latin('M4A '), be32(0)), atom('moov', mvhd, atom('udta', atom('meta', be32(0), ilst))))
    const t = readTags(file)
    expect(t).toMatchObject({ title: 'اسکله', artist: 'آبی', duration: 201 })
    expect(t.cover?.type).toBe('image/jpeg')
  })

  it('reads nothing from a file without tags, and does not throw on a broken one', () => {
    expect(readTags(new Uint8Array([1, 2, 3]))).toMatchObject({ title: '', artist: '', cover: null })
    expect(readTags(cat(ascii('ID3'), new Uint8Array([4, 0, 0, 0, 0, 0x7f, 0x7f]), ascii('TIT2'), new Uint8Array([0x7f, 0x7f, 0x7f, 0x7f])))).toMatchObject({ title: '' })
  })
})

describe('a name from the file name', () => {
  it('splits «artist - title» and drops track numbers and underscores', () => {
    expect(fromFileName('03 - Liyan - Bandar_Abi.mp3')).toEqual({ artist: 'Liyan', title: 'Bandar Abi' })
    expect(fromFileName('ساعت آبیه.mp3')).toEqual({ title: 'ساعت آبیه', artist: '' })
  })
})
