import { describe, expect, it } from 'vitest'
import {
  boardStatusOf,
  buildRanking,
  duplicateNameLabels,
  filterBoardNotes,
  findRaceWinner,
  notePointsOf,
  parsePointsInput,
  resolveAudience,
  toggleAudienceRecipient,
  uniqueRoles,
  type TaskNoteVM,
  type TaskPersonVM,
} from '../../src/modules/counter/rooms/tasks/taskBoardLogic'
import type { MarkVM } from '../../src/modules/team/notes'
import { ALL_SCHEDULED, parseRange, rangeKey, scheduledPeople, shiftLabel, type TaskShiftRoster } from '../../src/modules/team/taskSchedule'

const PEOPLE: TaskPersonVM[] = [
  { id: 1, name: 'سارا', title: 'باریستا', ink: '#98bfe2', photo: null },
  { id: 2, name: 'امیر', title: 'باریستا', ink: '#e6b43f', photo: null },
  { id: 3, name: 'نیلوفر', title: 'صندوق‌دار', ink: '#6fa5d4', photo: null },
  // Job title alone does not put this colleague on the calendar.
  { id: 4, name: 'کاوه', title: 'باریستای شیفت صبح', ink: '#c3d9ef', photo: null },
]

const roster: TaskShiftRoster = {
  day: '2026-12-02', available: true,
  shifts: [
    { key: '08:00-13:00', people: [1, 3] },
    { key: '14:00-19:00', people: [2, 3] },
    { key: '22:00-24:00', people: [2] },
  ],
}

describe('tasks room audience & shift rules', () => {
  it('includes everyone on the calendar once, independent of their job title', () => {
    expect([...scheduledPeople(roster, [ALL_SCHEDULED])]).toEqual([1, 3, 2])
    expect(uniqueRoles(PEOPLE)).toEqual(['باریستا', 'باریستای شیفت صبح', 'صندوق‌دار'])
  })

  it('a typed window takes everyone whose shift overlaps it, and combines with several roles', () => {
    expect(parseRange(rangeKey('07:00', '14:00'))).toEqual({ start: '07:00', end: '14:00' })
    expect(parseRange('range:14:00-07:00')).toBeNull()
    expect(parseRange('range:25:00-26:00')).toBeNull()
    expect(shiftLabel(rangeKey('07:00', '14:00'))).toBe('سر کار از ۰۷:۰۰ تا ۱۴:۰۰')
    // 08–13 and 14–19 touch 07–14 only where they overlap: 14:00 sharp is the end, not inside
    expect([...scheduledPeople(roster, [rangeKey('07:00', '14:00')])]).toEqual([1, 3])
    expect([...scheduledPeople(roster, [rangeKey('12:30', '14:30')])].sort()).toEqual([1, 2, 3])
    expect([...scheduledPeople(roster, [rangeKey('20:00', '21:00')])]).toEqual([])
    const baristasMorning = resolveAudience(PEOPLE, { everyone: false, roles: ['باریستا', 'صندوق‌دار'], shifts: [rangeKey('07:00', '14:00')], manualIds: [], excludedIds: [] }, roster)
    expect(baristasMorning.recipientIds).toEqual([1, 3])
    const baristasOnly = resolveAudience(PEOPLE, { everyone: false, roles: ['باریستا'], shifts: [rangeKey('07:00', '14:00')], manualIds: [], excludedIds: [] }, roster)
    expect(baristasOnly.recipientIds).toEqual([1])
  })

  it('resolves role and shift filters to explicit recipient IDs with intersection and manual overrides', () => {
    const byShift = resolveAudience(PEOPLE, { everyone: false, roles: [], shifts: ['08:00-13:00'], manualIds: [], excludedIds: [] }, roster)
    expect(byShift.recipientIds).toEqual([1, 3])

    const byRoleAndShift = resolveAudience(PEOPLE, {
      everyone: false,
      roles: ['باریستا'],
      shifts: ['08:00-13:00'],
      manualIds: [],
      excludedIds: [],
    }, roster)
    expect(byRoleAndShift.recipientIds).toEqual([1])

    const withOverride = resolveAudience(PEOPLE, {
      everyone: false,
      roles: ['باریستا'],
      shifts: [],
      manualIds: [3],
      excludedIds: [2],
    })
    expect(withOverride.recipientIds).toEqual([1, 3])

    const noMatch = resolveAudience(PEOPLE, {
      everyone: false,
      roles: ['صندوق‌دار'],
      shifts: ['22:00-24:00'],
      manualIds: [],
      excludedIds: [],
    }, roster)
    expect(noMatch.recipientIds).toEqual([])
    expect(noMatch.hasGroupFilter).toBe(true)
  })

  it('removes and restores a single person from the whole team', () => {
    const all = { everyone: true, roles: [], shifts: [], manualIds: [], excludedIds: [] }
    const withoutAmir = toggleAudienceRecipient(all, 2, true, true)
    expect(resolveAudience(PEOPLE, withoutAmir).recipientIds).toEqual([1, 3, 4])
    expect(resolveAudience(PEOPLE, toggleAudienceRecipient(withoutAmir, 2, false, true)).recipientIds).toEqual([1, 2, 3, 4])
  })

  it('keeps an individual exclusion while the role and shift selection changes', () => {
    const baristas = { everyone: false, roles: ['باریستا'], shifts: [], manualIds: [], excludedIds: [] }
    const withoutAmir = toggleAudienceRecipient(baristas, 2, true, true)
    expect(resolveAudience(PEOPLE, { ...withoutAmir, shifts: ['14:00-19:00'] }, roster).recipientIds).toEqual([])
    expect(resolveAudience(PEOPLE, { ...withoutAmir, roles: ['باریستا', 'صندوق‌دار'] }).recipientIds).toEqual([1, 3])
    const addNiloofar = toggleAudienceRecipient(withoutAmir, 3, false, false)
    expect(resolveAudience(PEOPLE, addNiloofar).recipientIds).toEqual([1, 3])
    expect(resolveAudience(PEOPLE, toggleAudienceRecipient(addNiloofar, 3, true, false)).recipientIds).toEqual([1])
  })

  it('uses stored handles only for duplicate display names', () => {
    expect(duplicateNameLabels([
      { ...PEOPLE[0]!, username: 'sara-first' },
      { ...PEOPLE[1]!, name: 'سارا', username: 'sara-second' },
      { ...PEOPLE[2]!, username: 'nilo' },
    ])).toEqual(new Map([[1, '@sara-first'], [2, '@sara-second']]))
  })
})

describe('tasks room points validation', () => {
  it('accepts Persian, Arabic and Latin integers 0..1000 and rejects out-of-range or non-integers', () => {
    expect(parsePointsInput('۰')).toBe(0)
    expect(parsePointsInput('۱')).toBe(1)
    expect(parsePointsInput('۲۵۰')).toBe(250)
    expect(parsePointsInput('1000')).toBe(1000)
    expect(parsePointsInput('١٥')).toBe(15)
    expect(parsePointsInput('')).toBeNull()
    expect(parsePointsInput('-1')).toBeNull()
    expect(parsePointsInput('1001')).toBeNull()
    expect(parsePointsInput('2.5')).toBeNull()
    expect(parsePointsInput('abc')).toBeNull()
  })

  it('treats notes and legacy tasks without points as 0', () => {
    expect(notePointsOf({ kind: 'note', points: 50 })).toBe(0)
    expect(notePointsOf({ kind: 'task' })).toBe(0)
    expect(notePointsOf({ kind: 'task', points: 7 })).toBe(7)
  })
})

describe('tasks room board filters, race winners and monthly ranking', () => {
  const byId = new Map(PEOPLE.map((p) => [p.id, p]))
  const notes: TaskNoteVM[] = [
    {
      id: 10,
      kind: 'task',
      mode: 'race',
      points: 10,
      text: 'مرتب کردن انبار قهوه',
      detail: '',
      everyone: false,
      people: [1, 2],
      daily: false,
      author: 'مدیر',
      authorId: 99,
      createdAt: '2026-12-01T08:00:00Z',
      winnerId: 2,
      winnerName: 'امیر',
    },
    {
      id: 11,
      kind: 'task',
      mode: 'individual',
      points: 3,
      text: 'کالیبره آسیاب صبح',
      detail: 'قبل از باز شدن کافه',
      everyone: false,
      people: [1, 3],
      daily: true,
      author: 'مدیر',
      authorId: 99,
      createdAt: '2026-12-02T06:00:00Z',
    },
    {
      id: 12,
      kind: 'note',
      mode: 'individual',
      points: 0,
      text: 'شیر بادام شارژ شد',
      detail: '',
      everyone: true,
      people: [],
      daily: false,
      author: 'مدیر',
      authorId: 99,
      createdAt: '2026-12-02T07:00:00Z',
    },
  ]
  const marks: MarkVM[] = [
    { note: 10, person: 2, seenAt: '2026-12-01T08:05:00Z', doneAt: '2026-12-01T08:10:00Z' },
    { note: 11, person: 1, seenAt: '2026-12-02T06:10:00Z', doneAt: '2026-12-02T06:20:00Z' },
  ]
  const markOf = new Map(marks.map((m) => [`${m.note}:${m.person}`, m]))

  it('detects race winner and status accurately', () => {
    const winner = findRaceWinner(notes[0]!, [PEOPLE[0]!, PEOPLE[1]!], markOf, byId)
    expect(winner?.id).toBe(2)
    expect(winner?.name).toBe('امیر')
    expect(boardStatusOf(notes[0]!, [PEOPLE[0]!, PEOPLE[1]!], markOf, byId)).toBe('done')
    expect(boardStatusOf(notes[1]!, [PEOPLE[0]!, PEOPLE[2]!], markOf, byId)).toBe('open')
  })

  it('keeps a race closed after the winner account is deleted', () => {
    const note = { ...notes[0]!, winnerId: null, winnerName: 'همکار پیشین' }
    expect(findRaceWinner(note, PEOPLE, new Map(), byId)).toEqual({
      id: null, name: 'همکار پیشین', person: null, doneAt: null,
    })
    expect(boardStatusOf(note, PEOPLE, new Map(), byId)).toBe('done')
  })

  it('filters board by search, type, status, role, shift and person', () => {
    const base = { search: '', type: 'all' as const, status: 'all' as const, role: 'all', person: 'all' as const }
    expect(filterBoardNotes(notes, PEOPLE, byId, markOf, { ...base, type: 'race' }).map((n) => n.id)).toEqual([10])
    expect(filterBoardNotes(notes, PEOPLE, byId, markOf, { ...base, status: 'done' }).map((n) => n.id)).toEqual([10])
    expect(filterBoardNotes(notes, PEOPLE, byId, markOf, { ...base, role: 'صندوق‌دار' }).map((n) => n.id)).toEqual([11, 12])
    expect(filterBoardNotes(notes, PEOPLE, byId, markOf, { ...base, shiftPeople: scheduledPeople(roster, ['22:00-24:00']) }).map((n) => n.id)).toEqual([10, 12])
    expect(filterBoardNotes(notes, PEOPLE, byId, markOf, { ...base, search: 'اسياب' }).map((n) => n.id)).toEqual([11])
  })

  it('applies every recipient filter to the same person and keeps archived work recoverable', () => {
    const base = { search: '', type: 'all' as const, status: 'all' as const, role: 'all', person: 'all' as const }
    const mixed = { ...notes[0]!, people: [2, 3] }
    const archived = { ...notes[1]!, active: false }
    expect(filterBoardNotes([mixed], PEOPLE, byId, markOf, { ...base, role: 'باریستا', shiftPeople: scheduledPeople(roster, ['08:00-13:00']) })).toEqual([])
    expect(filterBoardNotes([mixed], PEOPLE, byId, markOf, { ...base, role: 'باریستا', person: 3 })).toEqual([])
    expect(filterBoardNotes([mixed, archived], PEOPLE, byId, markOf, base)).toEqual([mixed])
    expect(filterBoardNotes([mixed, archived], PEOPLE, byId, markOf, { ...base, status: 'archived' })).toEqual([archived])
  })

  it('ranks again inside one role, so the baristas get their own first place', () => {
    const baristas = PEOPLE.filter((p) => p.title.trim() === 'باریستا')
    const ranked = buildRanking(baristas, [
      { personId: 1, points: 40, completed: 4 },
      { personId: 2, points: 15, completed: 2 },
      { personId: 3, points: 30, completed: 3 },
    ])
    expect(ranked.map((r) => [r.person.id, r.rank, r.points])).toEqual([[1, 1, 40], [2, 2, 15]])
  })

  it('builds monthly ranking highest-to-lowest with zeros and tied ranks', () => {
    const ranked = buildRanking(PEOPLE, [
      { personId: 2, points: 15, completed: 2 },
      { personId: 1, points: 15, completed: 3 },
      { personId: 3, points: 0, completed: 0 },
    ])
    expect(ranked.map((r) => ({ id: r.person.id, rank: r.rank, tied: r.tied, points: r.points }))).toEqual([
      { id: 1, rank: 1, tied: true, points: 15 },
      { id: 2, rank: 1, tied: true, points: 15 },
      { id: 4, rank: 3, tied: true, points: 0 },
      { id: 3, rank: 3, tied: true, points: 0 },
    ])
  })
})
