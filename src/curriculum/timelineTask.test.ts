import { describe, expect, it } from 'vitest'
import { timelineTask } from './taskHelpers'
import { emptyInput, gradeTask } from './types'
import { examAnswerAttempted } from '../exam/examAnswerAttempted'

/* Two hand-written variants per mode (fixtures only, no topics). Dates: traditional / textbook values. */
const place = [
  timelineTask({
    mode: 'place',
    question: 'Lege die Ereignisse der römischen Geschichte auf den Zeitstrahl.',
    axis: { min: -800, max: 600, step: 1, tickStep: 200 },
    events: [
      { label: 'Gründung Roms (Sage)', year: -753, tolerance: 25 },
      { label: 'Rom wird Republik (Sage)', year: -509, tolerance: 25 },
      { label: 'Caesar wird ermordet', year: -44, tolerance: 15 },
      { label: 'Ende des Weströmischen Reiches', year: 476, tolerance: 25 },
    ],
    solution: '753 v. Chr., 509 v. Chr., 44 v. Chr., 476 n. Chr.',
    explanation: 'Die ersten beiden Daten stammen aus der römischen Überlieferung.',
  }),
  timelineTask({
    mode: 'place',
    question: 'Ordne die Ereignisse auf dem Zeitstrahl ein.',
    axis: { min: 1400, max: 1600, step: 1, tickStep: 50 },
    events: [
      { label: 'Eroberung Konstantinopels', year: 1453 },
      { label: 'Kolumbus erreicht Amerika', year: 1492 },
      { label: 'Luthers Thesen', year: 1517 },
    ],
    solution: '1453, 1492, 1517',
    explanation: 'Drei Wendepunkte am Beginn der Neuzeit.',
  }),
]
const span = [
  timelineTask({
    mode: 'span',
    question: 'Markiere die Regierungszeit von Augustus als Kaiser (ab der Verleihung des Ehrennamens bis zum Tod).',
    axis: { min: -100, max: 100, step: 1, tickStep: 50 },
    from: -27,
    to: 14,
    tolerance: 2,
    solution: '27 v. Chr. bis 14 n. Chr.',
    explanation: 'Den Namen Augustus erhielt er 27 v. Chr., er starb 14 n. Chr.',
  }),
  timelineTask({
    mode: 'span',
    question: 'Markiere den Dreißigjährigen Krieg.',
    axis: { min: 1500, max: 1800, step: 1, tickStep: 100 },
    from: 1618,
    to: 1648,
    tolerance: 3,
    solution: '1618 bis 1648',
    explanation: 'Vom Prager Fenstersturz bis zum Westfälischen Frieden.',
  }),
]
const duration = [
  timelineTask({
    mode: 'duration',
    question: 'Wie viele Jahre liegen zwischen der sagenhaften Gründung Roms und dem Ende Westroms?',
    axis: { min: -800, max: 600 },
    from: -753,
    to: 476,
    solution: '1228 Jahre',
    explanation: '753 + 476 − 1 = 1228.',
  }),
  timelineTask({
    mode: 'duration',
    question: 'Wie lange dauerte die Regierung des Augustus?',
    axis: { min: -100, max: 100, tickStep: 50 },
    from: -27,
    to: 14,
    label: 'Augustus',
    solution: '40 Jahre',
    explanation: '27 + 14 − 1 = 40.',
  }),
]

describe('timelineTask', () => {
  it('sample answers pass, the untouched state never does', () => {
    for (const t of [...place, ...span, ...duration]) {
      expect(t.interactive?.type).toBe('timeline')
      expect(t.check(t.sampleAnswer)).toBe(true)
      expect(gradeTask(t, t.sampleAnswer).fraction).toBe(1)
      expect(t.check(emptyInput('timeline'))).toBe(false)
      expect(examAnswerAttempted(t, emptyInput('timeline'))).toBe(false)
      expect(examAnswerAttempted(t, t.sampleAnswer)).toBe(true)
      expect(gradeTask(t, emptyInput('timeline')).fraction).toBe(0)
    }
  })
  it('duration answers', () => {
    expect(duration.map((t) => (t.sampleAnswer.kind === 'timeline' ? t.sampleAnswer.duration : ''))).toEqual(['1228', '40'])
  })
  it('partial credit over grade', () => {
    const s = span[0]!
    expect(gradeTask(s, { kind: 'timeline', positions: {}, span: [-27, 90], duration: '' }).fraction).toBe(0.5)
  })
  it('props outside evalSpec carry no solution years', () => {
    for (const t of [...place, ...span]) {
      const { evalSpec, axis, ...rest } = t.interactive!.props
      expect(evalSpec).toBeTruthy()
      expect(axis).toBeTruthy()
      expect(JSON.stringify(rest.cards ?? [])).not.toMatch(/"year"|\d{3,}/)
      expect(rest.given).toBeUndefined()
    }
  })
})

describe('timelineTask on a date axis', () => {
  const axis = { unit: 'date' as const, min: '1962-10-10', max: '1962-11-05' }
  const common = { solution: 's', explanation: 'e' }
  const variants = [
    timelineTask({ mode: 'place', question: 'q', axis, events: [
      { label: 'U-2 fotografiert Raketenstellungen', date: '1962-10-14' },
      { label: 'Fernsehrede Kennedys', date: '1962-10-22' },
      { label: 'Chruschtschow lenkt ein', date: '1962-10-28' },
    ], ...common }),
    timelineTask({ mode: 'span', question: 'q', axis, from: '1962-10-14', to: '1962-10-28', tolerance: 1, ...common }),
    timelineTask({ mode: 'duration', question: 'q', axis, from: '1962-10-14', to: '1962-10-28', ...common }),
    timelineTask({ mode: 'duration', question: 'q', axis: { unit: 'date', min: '1948-01', max: '1949-12', step: 'month' }, from: '1948-06', to: '1949-05', ...common }),
  ]
  it('sample answers pass, untouched never does', () => {
    for (const t of variants) {
      expect(t.check(t.sampleAnswer)).toBe(true)
      expect(t.check(emptyInput('timeline'))).toBe(false)
    }
    expect(variants[2]!.interactive!.props.instruction).toContain('Tage')
    expect(variants[3]!.sampleAnswer).toMatchObject({ duration: '11' })
  })
})
