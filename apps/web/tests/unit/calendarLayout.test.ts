import { expect, test } from 'vitest'
import { calendarDay } from '../../src/modules/counter/rooms/shifts/calendarLayout'
import type { ShiftBoard } from '../../src/modules/shifts/contract'

test('the calendar clips overnight work and gives overlapping events separate lanes', () => {
  const day = '2026-12-05'
  const span = (from: string, to: string) => ({ start: day+'T'+from, end: day+'T'+to })
  const board: ShiftBoard = {
    meId:1, canManage:true, period:'week', days:[day], minutes:[],
    people:[{id:1,name:'الف'},{id:2,name:'ب'}],
    shifts:[
      {id:1,personId:1,revision:1,segments:[{start:'2026-12-04T23:15',end:day+'T02:00'}]},
      {id:2,personId:2,revision:1,segments:[span('01:15','03:00'),span('03:30','04:00')]},
    ],
    absences:[{id:3,personId:1,revision:1,reason:'دانشگاه',rejection:null,...span('01:30','02:00')}],
  }
  const [carry,other,away,last] = calendarDay(board,day,null)
  expect([carry.start,carry.end,carry.conflict]).toEqual([0,120,true])
  expect([other.conflict,away.conflict]).toEqual([false,true])
  expect([carry.lanes,other.lanes,away.lanes]).toEqual([3,3,3])
  expect(new Set([carry.lane,other.lane,away.lane]).size).toBe(3)
  expect([last.lane,last.lanes,last.part]).toEqual([0,1,1])
  expect(calendarDay(board,day,1).map(e=>e.lanes)).toEqual([2,2])
})
