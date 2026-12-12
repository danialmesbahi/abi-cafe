import { expect, it } from 'vitest'
import { minutesIn, periodDays, shiftSegments, validMinute } from '@/modules/shifts/time'

it('uses actual Tehran elapsed minutes across a historical spring clock change', () => {
  const span = { start:'2021-03-21T23:30', end:'2021-03-22T01:30' }
  expect(validMinute('2021-03-22T00:30')).toBe(false)
  expect(minutesIn(span, span)).toBe(60)
  expect(minutesIn(span,{start:'2021-03-22T00:00',end:'2021-03-23T00:00'})).toBe(30)
})
it('rejects invalid dates, zero-length periods and overlapping or multi-day shifts', () => {
  expect(validMinute('2090-02-29T12:00')).toBe(false)
  expect(validMinute('2090-03-01T24:03')).toBe(false)
  expect(()=>periodDays('2090-99-00','week')).toThrow()
  const span = {start:'2090-03-07T07:00',end:'2090-03-07T07:05'}
  expect(()=>shiftSegments([span,span])).toThrow()
  expect(()=>shiftSegments([{...span,end:span.start}])).toThrow()
  expect(()=>shiftSegments([{...span,end:'2090-03-08T07:01'}])).toThrow()
})
