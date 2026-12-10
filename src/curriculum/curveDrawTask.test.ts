import { describe, expect, it } from 'vitest'
import { curveDrawTask, cdSamplesFromFunction } from './curveDrawTaskHelpers'
import { cdPchip } from '../lib/curveDrawLogic'
import { emptyInput } from './types'
import { examAnswerAttempted } from '../exam/examAnswerAttempted'
import { formatExamAnswer } from '../components/ExamProtocolSheet'
import { initTaskInput } from '../components/TaskMedia'

const cooling = (t: number) => (t < 6 ? 80 - (25 / 6) * t : t < 14 ? 55 - (1 / 8) * (t - 6) : 54 - (29 / 12) * (t - 14))

const coolingTask = () =>
  curveDrawTask({
    question: 'Zeichne die Abkühlkurve.',
    xAxis: { min: 0, max: 26, step: 2, label: 'Zeit t in min' },
    yAxis: { min: 20, max: 90, step: 10, label: 'Temperatur in °C' },
    target: { type: 'samples', points: cdSamplesFromFunction(cooling, 0, 26, 53) },
    keyXs: [6, 14],
    features: [{ type: 'monotonic', dir: 'decreasing', from: 0, to: 26 }, { type: 'flat', from: 7, to: 13, tol: 3 }],
    solution: 's',
    explanation: 'e',
  })
const resonanceTask = () =>
  curveDrawTask({
    question: 'Zeichne die Resonanzkurve.',
    xAxis: { min: 0, max: 100, step: 10, label: 'Erregerfrequenz f in Hz' },
    yAxis: { min: 0, max: 10, step: 2, label: 'Amplitude in cm' },
    sample: cdSamplesFromFunction((f) => 0.5 + 9 / (1 + ((f - 50) / 9) ** 2), 0, 100, 51),
    features: [
      { type: 'extremaCount', kind: 'max', count: 1 },
      { type: 'maximum', x: 50, tol: 6 },
      { type: 'monotonic', dir: 'increasing', from: 0, to: 45 },
      { type: 'monotonic', dir: 'decreasing', from: 55, to: 100 },
    ],
    solution: 's',
    explanation: 'e',
  })
const parabolaTask = () =>
  curveDrawTask({
    question: 'Zeichne das s-t-Diagramm.',
    xAxis: { min: 0, max: 4, step: 1, label: 'Zeit t in s' },
    yAxis: { min: 0, max: 80, step: 10, label: 'Strecke s in m' },
    target: { type: 'samples', points: cdSamplesFromFunction((t) => 5 * t * t, 0, 4, 33) },
    features: [{ type: 'passesThrough', x: 0, y: 0 }],
    solution: 's',
    explanation: 'e',
  })

describe.each([
  ['Abkühlkurve', coolingTask],
  ['Resonanzkurve', resonanceTask],
  ['s-t-Parabel', parabolaTask],
])('curveDrawTask %s', (_n, make) => {
  it('is a curveDraw widget whose sample answer passes and whose start state fails', () => {
    const t = make()
    expect(t.interactive?.type).toBe('curveDraw')
    expect(t.sampleAnswer.kind).toBe('curveDraw')
    expect(t.check(t.sampleAnswer)).toBe(true)
    const start = initTaskInput(t)
    expect(start).toEqual(emptyInput('curveDraw'))
    expect(t.check(start)).toBe(false)
    expect(examAnswerAttempted(t, start)).toBe(false)
    expect(examAnswerAttempted(t, t.sampleAnswer)).toBe(true)
    expect(t.check({ kind: 'value', value: '1' })).toBe(false)
  })
  it('keeps the solution out of the widget props', () => {
    const json = JSON.stringify(make().interactive)
    // The spec for the feedback list is the only place; the curve itself (sampleAnswer) is not in the props.
    expect(json).not.toContain('"sample"')
    expect(Object.keys(make().interactive!.props)).not.toContain('target')
  })
})

describe('curveDrawTask behaviour', () => {
  it('accepts a spline through a few support points for the cooling curve', () => {
    const t = coolingTask()
    const anchors: Array<[number, number]> = [[0, 80], [3, 66], [6, 55.5], [10, 54.5], [14, 54], [18, 44], [22, 34], [26, 25]]
    expect(t.check({ kind: 'curveDraw', mode: 'points', curve: cdPchip(anchors), anchors })).toBe(true)
    expect(t.check({ kind: 'curveDraw', mode: 'draw', curve: [[0, 80], [26, 25]] })).toBe(false)
  })
  it('rejects a resonance curve with the maximum in the wrong place', () => {
    const t = resonanceTask()
    const wrong = cdSamplesFromFunction((f) => 0.5 + 9 / (1 + ((f - 80) / 9) ** 2), 0, 100, 51)
    expect(t.check({ kind: 'curveDraw', mode: 'draw', curve: wrong })).toBe(false)
  })
  it('throws helpful errors for broken inputs', () => {
    expect(() => curveDrawTask({ question: 'q', xAxis: { min: 0, max: 4, step: 1 }, yAxis: { min: 0, max: 8, step: 2 }, solution: 's', explanation: 'e' })).toThrow(/sample/)
    expect(() =>
      curveDrawTask({ question: 'q', xAxis: { min: 0, max: 4, step: 1 }, yAxis: { min: 0, max: 8, step: 2 }, sample: [[0, 0], [4, 8]], features: [{ type: 'startsAt', y: 0 }], solution: 's', explanation: 'e' }),
    ).not.toThrow()
  })
  it('modes end up in props and the protocol shows a text summary', () => {
    const t = curveDrawTask({
      question: 'q', xAxis: { min: 0, max: 4, step: 1 }, yAxis: { min: 0, max: 80, step: 10 },
      target: { type: 'samples', points: cdSamplesFromFunction((x) => 5 * x * x, 0, 4, 17) },
      modes: ['points'], solution: 's', explanation: 'e',
    })
    expect(t.interactive?.props.modes).toEqual(['points'])
    expect(initTaskInput(t)).toMatchObject({ mode: 'points', curve: [] })
    expect(formatExamAnswer(emptyInput('curveDraw'), t)).toBe('—')
    expect(formatExamAnswer(t.sampleAnswer, t)).toContain('Kurve')
  })
})
