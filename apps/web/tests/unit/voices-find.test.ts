import { describe, expect, it } from 'vitest'
import { findVoices, onShelf, shelfCounts } from '@/modules/counter/rooms/voices/find'
import type { VoiceStatus } from '@/modules/counter/rooms/voices/data'

const voice = (id: number, status: VoiceStatus, over: Partial<{ title: string; name: string; caption: string; notes: string; mood: string; theme: string; at: string }> = {}) => ({
  id,
  status,
  title: '',
  name: '',
  caption: '',
  notes: '',
  mood: 'calm',
  theme: 'memory',
  at: `2026-10-${String(10 + id).padStart(2, '0')}T10:00:00Z`,
  ...over,
})

const voices = [
  voice(1, 'approved', { title: 'عصر بارانی بوشهر', name: 'سارا' }),
  voice(2, 'featured', { title: 'یک فنجان با مادربزرگ', mood: 'joy' }),
  voice(3, 'pending', { title: 'بندر صبح جمعه' }),
  voice(4, 'hidden', { title: 'برای کافه', notes: 'پخش در مراسم تولد', theme: 'letter' }),
  voice(5, 'rejected', { title: 'تست' }),
  voice(6, 'approved', { name: 'Reza', caption: 'صدای دریا' }),
]
const ids = (vs: { id: number }[]) => vs.map((v) => v.id)

describe('voices booth: shelves and the finder', () => {
  it('puts the chosen ones on the wall too, and keeps the other shelves apart', () => {
    expect(onShelf('featured', 'wall')).toBe(true)
    expect(onShelf('featured', 'featured')).toBe(true)
    expect(onShelf('approved', 'featured')).toBe(false)
    expect(onShelf('hidden', 'private')).toBe(true)
    expect(onShelf('pending', 'wall')).toBe(false)
    expect(shelfCounts(voices, '')).toEqual({ waiting: 1, wall: 3, featured: 1, private: 1, rejected: 1 })
  })

  it('finds a published voice by Persian, English or Finglish words', () => {
    expect(ids(findVoices(voices, 'wall', 'بارانی'))).toEqual([1])
    expect(ids(findVoices(voices, 'wall', 'barani'))).toEqual([1])
    expect(ids(findVoices(voices, 'wall', 'sara'))).toEqual([1])
    expect(ids(findVoices(voices, 'wall', 'رضا'))).toEqual([6])
    expect(ids(findVoices(voices, 'wall', 'darya'))).toEqual([6])
    expect(ids(findVoices(voices, 'wall', 'madarbozorg'))).toEqual([2])
  })

  it('finds by feeling and subject, in Persian or by their English names', () => {
    expect(ids(findVoices(voices, 'wall', 'شاد'))).toEqual([2])
    expect(ids(findVoices(voices, 'private', 'نامه'))).toEqual([4])
    expect(ids(findVoices(voices, 'private', 'letter'))).toEqual([4])
  })

  it('reads the private note too', () => {
    expect(ids(findVoices(voices, 'private', 'تولد'))).toEqual([4])
  })

  it('counts what each shelf holds for the query, so a voice on another shelf is not lost', () => {
    expect(shelfCounts(voices, 'baran')).toEqual({ waiting: 0, wall: 1, featured: 0, private: 0, rejected: 0 })
    expect(findVoices(voices, 'waiting', 'baran')).toEqual([])
  })

  it('keeps the room order when nothing is typed', () => {
    expect(ids(findVoices(voices, 'wall', ''))).toEqual([1, 2, 6])
    expect(ids(findVoices(voices, 'wall', '  '))).toEqual([1, 2, 6])
  })
})
