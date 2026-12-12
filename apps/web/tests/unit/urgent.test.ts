import { describe, expect, it } from 'vitest'
import { partitionForMe } from '@/modules/counter/components/forYouLogic'
import type { ForMeItem } from '@/modules/team/notes'
import { isUrgent, urgentFirst } from '@/modules/team/priority'

const item = (id: number, extra: Partial<ForMeItem> = {}): ForMeItem => ({
  id, kind: 'task', text: 'کار ' + id, detail: '', everyone: false, people: [1], daily: false, author: '', authorId: 2,
  createdAt: '2026-12-12T08:00:00.000Z', seenAt: null, doneAt: null, priority: 'normal', ...extra,
})

describe('«فوری»', () => {
  it('only «urgent» counts, and sorting keeps the given order within a priority', () => {
    expect(isUrgent({ priority: 'urgent' })).toBe(true)
    expect(isUrgent({ priority: null })).toBe(false)
    const list = [item(1), item(2, { priority: 'urgent' }), item(3), item(4, { priority: 'urgent' })]
    expect([...list].sort(urgentFirst).map((n) => n.id)).toEqual([2, 4, 1, 3])
  })

  it('puts urgent work above an earlier deadline on the staff home, and urgent notes above other notes', () => {
    const { tasks, unread } = partitionForMe([
      item(1, { deadlineAt: Date.parse('2026-12-12T09:00:00Z') }),
      item(2, { priority: 'urgent' }),
      item(3, { deadlineAt: Date.parse('2026-12-12T08:00:00Z') }),
      item(4, { kind: 'note' }),
      item(5, { kind: 'note', priority: 'urgent' }),
    ], 1, '2026-12-12')
    expect(tasks.map((n) => n.id)).toEqual([2, 3, 1])
    expect(unread.map((n) => n.id)).toEqual([5, 4])
  })
})
