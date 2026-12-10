import { describe, expect, it } from 'vitest'
import { stopwatchTask, valueTask } from './taskHelpers'
import { stopwatchStaticSvg, stopwatchAnimationSvg } from '../lib/stopwatchSvg'
import { examAnswerAttempted } from '../exam/examAnswerAttempted'
import { emptyInput } from './types'

const common = { solution: 'Die Zeit beträgt 12,4 s (±0,1 s).', explanation: 'Der Zeiger steht bei 12,4 s.' }

describe('stopwatchTask', () => {
  it('read: check, tolerance, neutral state', () => {
    const t = stopwatchTask({ question: 'Wie viel Zeit ist vergangen?', mode: 'read', value: 12.4, ...common })
    expect(t.interactive?.type).toBe('stopwatch')
    expect(t.check(t.sampleAnswer!)).toBe(true)
    expect(t.check({ kind: 'stopwatch', seconds: 12.5, touched: true })).toBe(true)
    expect(t.check({ kind: 'stopwatch', seconds: 12.6, touched: true })).toBe(false)
    expect(t.check({ kind: 'stopwatch', seconds: null, touched: false })).toBe(false)
    expect(t.check({ kind: 'stopwatch', seconds: 12.4, touched: false })).toBe(false)
    expect(t.check({ kind: 'value', value: '12,4' })).toBe(true)
  })
  it('read: question must not spoil, solution must name the time and tolerance', () => {
    expect(() => stopwatchTask({ question: 'Die Uhr zeigt 12,4 s. Lies ab.', mode: 'read', value: 12.4, ...common })).toThrow(/give away/)
    expect(() => stopwatchTask({ question: 'q', mode: 'read', value: 12.4, solution: 'falsch 13 s', explanation: '12,4 s' })).toThrow(/solution must name/)
    expect(() => stopwatchTask({ question: 'q', mode: 'read', value: 12.4, solution: '12,4 s (±0,5 s)', explanation: '12,4 s' })).toThrow(/tolerance/)
  })
  it('set with minutes', () => {
    const t = stopwatchTask({
      question: 'Stelle 1 min 35,2 s ein.',
      mode: 'set',
      value: 95.2,
      solution: '1 min 35,2 s',
      explanation: 'Minutenzeiger auf 1, Sekundenzeiger auf 35,2 s (95,2 s insgesamt).',
    })
    expect(t.check({ kind: 'stopwatch', seconds: 95.2, touched: true })).toBe(true)
    expect(t.check({ kind: 'stopwatch', seconds: 35.2, touched: true })).toBe(false)
    expect(t.check({ kind: 'stopwatch', seconds: 0, touched: true })).toBe(false)
  })
  it('measure: default tolerance 0,3 s, follow-up stays a valueTask', () => {
    const t = stopwatchTask({
      question: 'Miss, wie lange der Wagen für die Strecke braucht.',
      mode: 'measure',
      duration: 4,
      animation: { kind: 'move', distanceLabel: 's = 20 m' },
      solution: '4 s (±0,3 s)',
      explanation: 'Der Wagen braucht 4 s; Start und Stopp von Hand erklären ±0,3 s.',
    })
    expect(t.interactive?.props.tolerance).toBe(0.3)
    expect(t.check({ kind: 'stopwatch', seconds: 4.3, touched: true })).toBe(true)
    expect(t.check({ kind: 'stopwatch', seconds: 3.69, touched: true })).toBe(false)
    expect(t.check({ kind: 'stopwatch', seconds: null, touched: false })).toBe(false)
    expect(t.check({ kind: 'value', value: '4' })).toBe(false)
    expect(t.check(t.sampleAnswer!)).toBe(true)
    const follow = valueTask({ question: 'Der Wagen legt 20 m in 4 s zurück. Berechne v in m/s.', answerKind: 'decimal', value: 5, unit: 'm/s', solution: '5 m/s', explanation: '20 : 4 = 5' })
    expect(follow.check({ kind: 'value', value: '5' })).toBe(true)
  })
  it('measure: invalid configs throw', () => {
    const base = { question: 'q', mode: 'measure' as const, solution: '4 s', explanation: '4 s' }
    expect(() => stopwatchTask({ ...base, duration: 4 })).toThrow()
    expect(() => stopwatchTask({ ...base, duration: 4, animation: { kind: 'pendulum' } })).toThrow()
  })
  it('wiring: empty answer, attempted, print svgs', () => {
    const t = stopwatchTask({ question: 'q', mode: 'read', value: 12.4, ...common })
    expect(emptyInput('stopwatch')).toEqual({ kind: 'stopwatch', seconds: null, touched: false })
    expect(examAnswerAttempted(t, { kind: 'stopwatch', seconds: null, touched: true })).toBe(false)
    expect(examAnswerAttempted(t, { kind: 'stopwatch', seconds: 3, touched: true })).toBe(true)
    expect(stopwatchStaticSvg(0.2, 12.4)).toContain('<svg')
    expect(stopwatchStaticSvg(0.1, null)).not.toMatch(/#[0-9a-f]{3,6}/i)
    expect(stopwatchAnimationSvg({ kind: 'pendulum', periods: 3 }, 6)).toContain('<circle')
  })
})
