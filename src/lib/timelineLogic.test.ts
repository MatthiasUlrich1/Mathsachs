import { describe, expect, it } from 'vitest'
import {
  timelinePrintSvg,
  tlBuildAxis,
  tlDateValue,
  tlFormat,
  tlParseDateText,
  tlBuildDuration,
  tlBuildPlace,
  tlBuildSpan,
  tlEvaluate,
  tlFeedback,
  tlFraction,
  tlGrid,
  tlKeyYear,
  tlMove,
  tlParseEventLines,
  tlParseYear,
  tlSpanTap,
  tlSummary,
  tlTicks,
  tlTouched,
  tlYearAt,
  tlYearsBetween,
  tlEmptyInput,
} from './timelineLogic'

const events = [
  { label: 'Gründung Roms (Sage)', year: -753 },
  { label: 'Alexander zieht nach Persien', year: -334 },
  { label: 'Caesar wird ermordet', year: -44 },
  { label: 'Ende des Weströmischen Reiches', year: 476 },
]
const axis = { min: -800, max: 600, step: 1, tickStep: 200 }

describe('no year 0', () => {
  it('counts years across the turn of the eras', () => {
    expect(tlYearsBetween(-1, 1)).toBe(1)
    expect(tlYearsBetween(-753, 476)).toBe(753 + 476 - 1)
    expect(tlYearsBetween(-27, 14)).toBe(40)
    expect(tlYearsBetween(-800, -753)).toBe(47)
    expect(tlYearsBetween(1914, 1918)).toBe(4)
  })
  it('the raster has no 0, stepping goes from 1 v. Chr. to 1 n. Chr.', () => {
    const a = tlBuildAxis({ min: -5, max: 5, step: 1, tickStep: 5 })
    expect(tlGrid(a)).toEqual([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5])
    expect(tlMove(a, -1, 1)).toBe(1)
    expect(tlMove(a, 1, -1)).toBe(-1)
    expect(tlMove(a, 5, 10)).toBe(5)
    expect(tlGrid(tlBuildAxis({ min: -200, max: 200, step: 100 }))).toEqual([-200, -100, 1, 100, 200])
  })
  it('the axis is to scale', () => {
    const a = tlBuildAxis(axis)
    expect(tlFraction(a, -800)).toBe(0)
    expect(tlFraction(a, 600)).toBe(1)
    expect(tlFraction(a, -100)).toBeCloseTo(0.5, 2)
    expect(tlYearAt(a, 0)).toBe(-800)
    expect(tlYearAt(a, 2)).toBe(600)
    expect(tlYearAt(a, tlFraction(a, -44))).toBe(-44)
  })
  it('ticks mark the turn of the eras instead of a year 0', () => {
    const t = tlTicks(tlBuildAxis(axis))
    expect(t.map((x) => `${x.top} ${x.bottom}`)).toEqual(['800 v. Chr.', '600 v. Chr.', '400 v. Chr.', '200 v. Chr.', 'Chr. Geburt', '200 n. Chr.', '400 n. Chr.', '600 n. Chr.'])
    expect(t.length).toBeLessThanOrEqual(8)
  })
})

describe('axis', () => {
  it('chooses ticks and raster and rejects bad input', () => {
    expect(tlBuildAxis({ min: -800, max: 600 }).tickStep).toBe(250)
    expect(tlBuildAxis({ min: 1900, max: 2000 }).step).toBe(2)
    expect(() => tlBuildAxis({ min: 0, max: 10 })).toThrow(/Jahr 0/)
    expect(() => tlBuildAxis({ min: 10, max: 5 })).toThrow()
    expect(() => tlBuildAxis({ min: 1, max: 100000, step: 1 })).toThrow(/fein/)
    expect(() => tlBuildAxis({ min: 1, max: 1000, tickStep: 10 })).toThrow(/Striche/)
  })
})

describe('place builder', () => {
  it('cards are never in (reverse) chronological order, for many label sets', () => {
    for (let n = 3; n <= 7; n++) {
      for (let s = 0; s < 40; s++) {
        const ev = Array.from({ length: n }, (_, i) => ({ label: `Karte ${'abcdefg'[i]}${'x'.repeat(s % 9)}${'klmnopqrst'[s % 10]}`, year: 1100 + i * 100 }))
        const ys = tlBuildPlace({ min: 1000, max: 1800, step: 10 }, ev).events.map((e) => e.at)
        const asc = ys.every((y, i) => i === 0 || y > ys[i - 1]!)
        const desc = ys.every((y, i) => i === 0 || y < ys[i - 1]!)
        expect(asc || desc).toBe(false)
      }
    }
  })
  it('throws for events outside the axis, wide tolerances, unreachable years, dates in labels', () => {
    expect(() => tlBuildPlace(axis, [...events.slice(0, 3), { label: 'Zu spät', year: 700 }])).toThrow(/außerhalb/)
    expect(() => tlBuildPlace(axis, [...events.slice(0, 3), { label: 'Nah', year: -40, tolerance: 3 }])).toThrow(/halbe Abstand/)
    expect(() => tlBuildPlace({ min: -800, max: 600, step: 100 }, events.map((e) => ({ ...e, tolerance: 5 })))).toThrow(/nicht treffbar/)
    expect(() => tlBuildPlace(axis, [...events.slice(0, 3), { label: 'Jahr 476', year: 100 }])).not.toThrow()
    expect(() => tlBuildPlace(axis, [...events.slice(1), { label: 'Fall 476', year: 100 }])).toThrow(/verrät/)
    expect(() => tlBuildPlace(axis, [...events.slice(0, 3), { label: 'Um 44 v. Chr.', year: 100 }])).toThrow(/verrät/)
    expect(() => tlBuildPlace(axis, events.slice(0, 2))).toThrow(/3 bis 7/)
    expect(() => tlBuildPlace(axis, [...events.slice(0, 3), events[0]!])).toThrow(/doppelt/)
  })
  it('evaluates with tolerance and partial credit', () => {
    const spec = tlBuildPlace(axis, events.map((e) => ({ ...e, tolerance: 10 })))
    const pos = Object.fromEntries(spec.events.map((e) => [e.id, e.at === 476 ? 100 : e.at + 10]))
    const ev = tlEvaluate(spec, { positions: pos })
    expect(ev.ok).toBe(false)
    expect(ev.fraction).toBe(0.75)
    expect(tlFeedback(spec, { positions: pos })).toEqual(['„Ende des Weströmischen Reiches“: 476 n. Chr.'])
    expect(tlEvaluate(spec, tlEmptyInput()).fraction).toBe(0)
  })
})

describe('span and duration', () => {
  const a = { min: -800, max: 600, step: 1 }
  it('span: ends in any order, half credit per end, errors', () => {
    const s = tlBuildSpan(a, -27, 14, 2)
    expect(tlEvaluate(s, { span: [14, -27] }).ok).toBe(true)
    expect(tlEvaluate(s, { span: [-27, 100] }).fraction).toBe(0.5)
    expect(() => tlBuildSpan(a, 14, -27)).toThrow()
    expect(() => tlBuildSpan(a, -27, 14, 30)).toThrow(/halbe Länge/)
    expect(() => tlBuildSpan(a, -800, 600)).toThrow(/ganze Achse/)
    expect(() => tlBuildSpan(a, -900, 1)).toThrow(/außerhalb/)
  })
  it('duration across the turn: a + b − 1, the a + b answer is wrong and explained', () => {
    const s = tlBuildDuration(a, -753, 476)
    expect(tlEvaluate(s, { duration: '1228' }).ok).toBe(true)
    expect(tlEvaluate(s, { duration: '1.228 Jahre' }).ok).toBe(true)
    expect(tlEvaluate(s, { duration: '1229' }).ok).toBe(false)
    expect(tlEvaluate(s, { duration: 'viel' }).ok).toBe(false)
    expect(tlFeedback(s, { duration: '1229' }).join(' ')).toContain('753 + 476 − 1 = 1228')
  })
})

describe('input helpers', () => {
  it('keys, tap order, touched, summary', () => {
    const a = tlBuildAxis(axis)
    expect(tlKeyYear(a, null, 'ArrowRight', false, -100)).toBe(-100)
    expect(tlKeyYear(a, -44, 'ArrowRight', false, 1)).toBe(-43)
    expect(tlKeyYear(a, -44, 'ArrowLeft', true, 1)).toBe(-54)
    expect(tlKeyYear(a, -44, 'Delete', false, 1)).toBeNull()
    expect(tlKeyYear(a, null, 'Delete', false, 1)).toBeUndefined()
    expect(tlKeyYear(a, -44, 'x', false, 1)).toBeUndefined()
    expect(tlSpanTap([null, null], 5)).toEqual([5, null])
    expect(tlSpanTap([5, null], 50)).toEqual([5, 50])
    expect(tlSpanTap([5, 50], 40)).toEqual([5, 40])
    expect(tlSpanTap([5, 50], 8)).toEqual([8, 50])
    expect(tlTouched(tlEmptyInput())).toBe(false)
    expect(tlTouched({ span: [null, 3] })).toBe(true)
    expect(tlSummary(tlEmptyInput())).toBe('—')
    expect(tlSummary({ positions: { e1: 5, e2: -3 } }, [{ id: 'e1', label: 'A' }, { id: 'e2', label: 'B' }])).toBe('B: 3 v. Chr.; A: 5 n. Chr.')
    expect(tlSummary({ span: [50, 5] })).toBe('Zeitraum: 5 n. Chr. bis 50 n. Chr.')
  })
  it('parses years and event lines', () => {
    expect(tlParseYear('753 v. Chr.')).toBe(-753)
    expect(tlParseYear('-753')).toBe(-753)
    expect(tlParseYear('476 n.Chr')).toBe(476)
    expect(() => tlParseYear('0')).toThrow()
    expect(() => tlParseYear('früher')).toThrow()
    expect(tlParseEventLines('A | 44 v. Chr. | 3\nB | 9')).toEqual([{ label: 'A', year: -44, tolerance: 3 }, { label: 'B', year: 9 }])
    expect(() => tlParseEventLines('A')).toThrow()
  })
})

describe('print', () => {
  it('axis with cards to mark, without solution years', () => {
    const spec = tlBuildPlace(axis, events)
    const svg = timelinePrintSvg({ axis: spec.axis, mode: 'place', cards: spec.events })
    expect(svg).toContain('Caesar wird ermordet')
    expect(svg).toContain('Jahr: ____')
    for (const y of ['753', '334', '>44', '476']) expect(svg).not.toContain(y)
    expect(timelinePrintSvg({ axis: spec.axis, mode: 'duration', from: -753, to: 476 })).toContain('753 v. Chr. bis 476 n. Chr.')
  })
})

describe('date axis (UTC days and months)', () => {
  const july = { unit: 'date' as const, min: '1914-06-20', max: '1914-08-10' }
  const cuba = { unit: 'date' as const, min: '1962-10-10', max: '1962-11-05' }
  const events = [
    { label: 'Attentat von Sarajevo', date: '1914-06-28' },
    { label: 'Ultimatum an Serbien', date: '1914-07-23' },
    { label: 'Kriegserklärung an Serbien', date: '1914-07-28' },
    { label: 'Kriegserklärung an Russland', date: '1914-08-01' },
  ]
  it('reads ISO dates as UTC day or month numbers, rejects impossible dates', () => {
    expect(tlDateValue('1970-01-01', 'day')).toBe(0)
    expect(tlDateValue('1970-01-02', 'day')).toBe(1)
    expect(tlDateValue('1914-08-01', 'day') - tlDateValue('1914-06-28', 'day')).toBe(34)
    // Across the European summer time change and a leap day: whole days.
    expect(tlDateValue('1980-04-07', 'day') - tlDateValue('1980-04-05', 'day')).toBe(2)
    expect(tlDateValue('1916-03-01', 'day') - tlDateValue('1916-02-28', 'day')).toBe(2)
    expect(tlDateValue('1962-10', 'month')).toBe(1962 * 12 + 9)
    expect(() => tlDateValue('1914-02-29', 'day')).toThrow(/gibt es nicht/)
    expect(() => tlDateValue('1914-13-01', 'day')).toThrow(/gibt es nicht/)
    expect(() => tlDateValue('1914-07', 'day')).toThrow(/JJJJ-MM-TT/)
    expect(tlParseDateText('28.06.1914')).toBe('1914-06-28')
    expect(tlParseDateText('1.8.1914')).toBe('1914-08-01')
    expect(tlParseDateText('10.1962')).toBe('1962-10')
    expect(() => tlParseDateText('Juni 1914')).toThrow()
  })
  it('German labels and calendar ticks that do not collide', () => {
    const d = tlBuildAxis(cuba)
    expect(tlFormat(d, tlDateValue('1962-10-14', 'day'))).toBe('14. Oktober 1962')
    const m = tlBuildAxis({ unit: 'date', min: '1914-06', max: '1919-06', step: 'month' })
    expect(tlFormat(m, tlDateValue('1918-11', 'month'))).toBe('November 1918')
    for (const axis of [d, m, tlBuildAxis(july), tlBuildAxis({ unit: 'date', min: '1989-01-01', max: '1990-10-03' }), tlBuildAxis({ unit: 'date', min: '1962-10-22', max: '1962-10-28' })]) {
      const t = tlTicks(axis)
      expect(t.length).toBeGreaterThanOrEqual(2)
      expect(t.length).toBeLessThanOrEqual(6)
      for (let i = 1; i < t.length; i++) expect(t[i]!.fraction - t[i - 1]!.fraction).toBeGreaterThanOrEqual(0.12)
    }
    expect(tlTicks(tlBuildAxis(july)).map((t) => `${t.top} ${t.bottom}`)).toEqual(['21. Juni', '1. Juli', '11. Juli', '21. Juli', '1. Aug.'])
  })
  it('place, span and duration work in days and months', () => {
    const p = tlBuildPlace(july, events)
    const sample = Object.fromEntries(p.events.map((e) => [e.id, e.at]))
    expect(tlEvaluate(p, { positions: sample }).ok).toBe(true)
    expect(tlEvaluate(p, { positions: Object.fromEntries(p.events.map((e) => [e.id, e.at + 2])) }).ok).toBe(false)
    expect(() => tlBuildPlace(july, events.map((e) => ({ ...e, tolerance: 3 })))).toThrow(/halbe Abstand/)
    expect(() => tlBuildPlace(july, [...events.slice(1), { label: 'Später', date: '1914-09-01' }])).toThrow(/außerhalb/)
    expect(() => tlBuildPlace(july, [...events.slice(1), { label: 'Am 28. Juni', date: '1914-06-28' }])).toThrow(/verrät/)
    const s = tlBuildSpan(cuba, '1962-10-14', '1962-10-28', 1)
    expect(tlEvaluate(s, { span: [s.to + 1, s.from] }).ok).toBe(true)
    const du = tlBuildDuration(cuba, '1962-10-14', '1962-10-28')
    expect(tlEvaluate(du, { duration: '14 Tage' }).ok).toBe(true)
    expect(tlFeedback(du, { duration: '15' })).toEqual(['Richtig sind 14 Tage.'])
    const mo = tlBuildDuration({ unit: 'date', min: '1914-01', max: '1919-12', step: 'month' }, '1914-08', '1918-11')
    expect(tlEvaluate(mo, { duration: '51 Monate' }).ok).toBe(true)
    expect(tlKeyYear(p.axis, p.events[0]!.at - 20, 'ArrowRight', true, 0)).toBe(p.events[0]!.at - 13)
    const svg = timelinePrintSvg({ axis: p.axis, mode: 'place', cards: p.events })
    expect(svg).toContain('20. Juni 1914 bis 10. August 1914')
    expect(svg).toContain('Datum: ____')
    expect(svg).not.toContain('28. Juni')
  })
})

describe('long year axes stay readable', () => {
  it('1618 to 2000 and several millennia BC', () => {
    const modern = tlBuildAxis({ min: 1618, max: 2000, step: 1 })
    expect(tlTicks(modern).map((t) => `${t.top}${t.bottom}`)).toEqual(['1700', '1800', '1900', '2000'])
    expect(tlFormat(modern, 1648)).toBe('1648')
    for (const [min, max] of [[-4000, -500], [-10000, 2000], [-3000, 500]] as const) {
      const a = tlBuildAxis({ min, max })
      const t = tlTicks(a)
      expect(t.length).toBeGreaterThanOrEqual(3)
      expect(t.length).toBeLessThanOrEqual(6)
      for (let i = 1; i < t.length; i++) expect(t[i]!.fraction - t[i - 1]!.fraction).toBeGreaterThanOrEqual(0.12)
      expect(tlFormat(a, -3000)).toBe('3000 v. Chr.')
    }
  })
})
