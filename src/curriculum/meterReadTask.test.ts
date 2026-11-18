import { beforeEach, describe, expect, it } from 'vitest'
import { meterReadTask, type MeterReadTaskInput } from './measureTaskHelpers'
import { emptyInput } from './types'
import { examAnswerAttempted } from '../exam/examAnswerAttempted'
import { formatExamAnswer } from '../components/ExamProtocolSheet'
import { initTaskInput } from '../components/TaskMedia'
import { worksheetPrintExtras } from '../lib/worksheetPrint'
import {
  createEmptyDraft,
  draftToTask,
  exportGeneratorSnippet,
  saveDrafts,
  validateDraft,
  type DraftAuthoringTask,
} from '../lib/taskAuthoring'
import { meterStaticSvg } from '../lib/meterSvg'
import { meterLayout, meterTextBox, meterViewBox } from '../lib/meterGeometry'
import * as taskHelpers from './taskHelpers'

const read = (over: Partial<MeterReadTaskInput> = {}): ReturnType<typeof meterReadTask> =>
  meterReadTask({
    question: 'Lies die Stromstärke am Amperemeter ab.',
    instrument: 'amperemeter',
    mode: 'read',
    min: 0,
    max: 3,
    majorStep: 0.5,
    minorStep: 0.1,
    unit: 'A',
    value: 1.4,
    range: 'Messbereich 0 … 3 A',
    solution: '1,4 A',
    explanation: 'Der Zeiger steht auf dem vierten Teilstrich hinter der 1: 1,4 A.',
    ...over,
  })

const setTask = (over: Partial<MeterReadTaskInput> = {}) =>
  read({
    mode: 'set',
    question: 'Stelle am Amperemeter 2,2 A ein.',
    value: 2.2,
    solution: '2,2 A',
    explanation: 'Zwei Teilstriche hinter der 2 liegen bei 2,2 A.',
    ...over,
  })

describe('meterReadTask', () => {
  it('is re-exported through taskHelpers', () => {
    expect(taskHelpers.meterReadTask).toBe(meterReadTask)
  })

  it('read: accepts the value within the default tolerance (half a division), comma and point', () => {
    const t = read()
    expect(t.interactive?.type).toBe('meterRead')
    expect(t.answerKind).toBe('decimal')
    expect(t.unit).toBe('A')
    expect(t.check({ kind: 'meterRead', value: 1.4, touched: true })).toBe(true)
    expect(t.check({ kind: 'meterRead', value: 1.44, touched: true })).toBe(true)
    expect(t.check({ kind: 'meterRead', value: 1.5, touched: true })).toBe(false)
    expect(t.check({ kind: 'meterRead', value: 1.3, touched: true })).toBe(false)
    expect(t.check({ kind: 'value', value: '1,4' })).toBe(true)
    expect(t.check({ kind: 'value', value: '1.4' })).toBe(true)
    expect(t.check({ kind: 'value', value: '1,6' })).toBe(false)
    expect(t.check({ kind: 'value', value: 'x' })).toBe(false)
    expect(t.check(t.sampleAnswer)).toBe(true)
  })

  it('honours a custom tolerance', () => {
    const t = read({ tolerance: 0.1 })
    expect(t.check({ kind: 'meterRead', value: 1.5, touched: true })).toBe(true)
    expect(t.check({ kind: 'meterRead', value: 1.6, touched: true })).toBe(false)
  })

  it('untouched or empty never passes', () => {
    for (const t of [read(), setTask()]) {
      const target = t.interactive!.props.target as number
      expect(t.check({ kind: 'meterRead', value: target, touched: false })).toBe(false)
      expect(t.check({ kind: 'meterRead', value: null, touched: true })).toBe(false)
      expect(t.check(emptyInput('meterRead'))).toBe(false)
      expect(t.check(initTaskInput(t))).toBe(false)
    }
  })

  it('set: start state is independent of the solution and never correct', () => {
    const a = setTask()
    const b = setTask({ question: 'Stelle 0,6 A ein.', value: 0.6, solution: '0,6 A', explanation: '0,6 A liegt sechs Teilstriche hinter der 0.' })
    expect(a.interactive!.props.initialValue).toBe(0)
    expect(b.interactive!.props.initialValue).toBe(0)
    const shifted = setTask({ question: 'Stelle 1,5 A ein.', value: 1.5, solution: '1,5 A', explanation: '1,5 A', startValue: 1 })
    expect(shifted.interactive!.props.initialValue).toBe(1)
    expect(() => setTask({ value: 0.1, tolerance: 0.1, solution: '0,1 A', explanation: '0,1 A' })).toThrow(/Startzustand/)
    expect(() => setTask({ startValue: 2.2 })).toThrow(/Startzustand/)
    expect(a.check({ kind: 'meterRead', value: 0, touched: true })).toBe(false)
    expect(a.check({ kind: 'meterRead', value: 2.2, touched: true })).toBe(true)
    expect(a.check({ kind: 'meterRead', value: 2.3, touched: true })).toBe(false)
  })

  it('read: the resting position (0) cannot be the solution', () => {
    expect(() => read({ value: 0, solution: '0 A', explanation: '0 A' })).toThrow(/Ruhestellung/)
  })

  it('read: question must not give away the reading', () => {
    expect(() => read({ question: 'Der Zeiger zeigt 1,4 A an. Lies ab.' })).toThrow(/give away/)
    expect(() => read({ instruction: 'Trage 1,4 A ein.' })).toThrow(/give away/)
    expect(() =>
      read({ question: 'Messbereich bis 3 A.', value: 3, solution: '3 A', explanation: 'Voller Ausschlag: 3 A.' }),
    ).toThrow(/give away/)
  })

  it('solution and explanation must name the reading and agree with the tolerance', () => {
    expect(() => read({ solution: '1,5 A' })).toThrow(/solution/)
    expect(() => read({ explanation: 'Der Zeiger steht bei 2 A.' })).toThrow(/explanation/)
    expect(() => read({ solution: '1,4 A (± 0,3 A)' })).toThrow(/tolerance/)
    expect(() => read({ solution: '1,4 A (± 0,05 A)' })).not.toThrow()
    expect(() => read({ tolerance: 0.1, solution: '1,4 A (±0,1 A)' })).not.toThrow()
    expect(() => read({ solution: '1.4 A' })).not.toThrow()
  })

  it('rejects broken scales and values', () => {
    expect(() => read({ max: 0 })).toThrow()
    expect(() => read({ value: 3.5 })).toThrow()
    expect(() => read({ value: 1.43 })).toThrow()
    expect(() => read({ majorStep: 0.55 })).toThrow()
    expect(() => read({ instrument: 'kraftmesser', otherScale: { max: 10, majorStep: 2, minorStep: 1 } })).toThrow()
  })

  it('works for all four instruments and a second scale', () => {
    const force = read({
      instrument: 'kraftmesser',
      max: 5,
      majorStep: 1,
      minorStep: 0.1,
      unit: 'N',
      range: undefined,
      question: 'Wie groß ist die Gewichtskraft?',
      value: 2.4,
      solution: '2,4 N',
      explanation: '2,4 N',
    })
    const therm = read({
      instrument: 'thermometer',
      min: -20,
      max: 60,
      majorStep: 10,
      minorStep: 2,
      unit: '°C',
      range: undefined,
      question: 'Welche Temperatur zeigt das Thermometer?',
      value: -6,
      solution: '−6 °C',
      explanation: 'Unter null: −6 °C.',
    })
    const volt = read({
      instrument: 'voltmeter',
      max: 10,
      majorStep: 2,
      minorStep: 0.5,
      unit: 'V',
      range: 'Messbereich 0 … 10 V',
      otherScale: { max: 30, majorStep: 5, minorStep: 1 },
      question: 'Lies die Spannung ab.',
      value: 6.5,
      solution: '6,5 V',
      explanation: '6,5 V',
    })
    for (const t of [force, therm, volt]) expect(t.check(t.sampleAnswer)).toBe(true)
    expect(therm.check({ kind: 'meterRead', value: -6, touched: true })).toBe(true)
    expect(volt.interactive!.props.otherScale).toEqual({ max: 30, majorStep: 5, minorStep: 1 })
  })

  it('default instruction mentions the instrument and the operating hint', () => {
    expect(read().interactive!.props.instruction).toContain('Amperemeter')
    expect(setTask().interactive!.props.instruction).toContain('Pfeiltasten')
    expect(read({ instruction: 'Eigener Hinweis.' }).interactive!.props.instruction).toBe('Eigener Hinweis.')
  })

  it('carries dedupeKey', () => {
    expect(read({ dedupeKey: ' k ' }).dedupeKey).toBe('k')
  })
})

describe('meterRead wiring', () => {
  it('exam: only a touched value counts as attempted; protocol shows value and unit', () => {
    const t = read()
    expect(examAnswerAttempted(t, emptyInput('meterRead'))).toBe(false)
    expect(examAnswerAttempted(t, { kind: 'meterRead', value: 1.4, touched: false })).toBe(false)
    expect(examAnswerAttempted(t, { kind: 'meterRead', value: null, touched: true })).toBe(false)
    expect(examAnswerAttempted(t, { kind: 'meterRead', value: 1.4, touched: true })).toBe(true)
    expect(formatExamAnswer({ kind: 'meterRead', value: 1.4, touched: true }, t)).toBe('1,4 A')
    expect(formatExamAnswer({ kind: 'meterRead', value: 1.4, touched: false }, t)).toBe('—')
  })

  it('initTaskInput starts untouched for read and set', () => {
    expect(initTaskInput(read())).toEqual({ kind: 'meterRead', value: null, touched: false })
    expect(initTaskInput(setTask())).toEqual({ kind: 'meterRead', value: null, touched: false })
  })

  it('print: read shows the scale with pointer and a typed field; set shows the empty scale', () => {
    const r = worksheetPrintExtras(read())
    expect(r.answerBlank).toContain('___')
    expect(r.answerBlank).toContain('A')
    expect(r.visualHtml).toContain('<svg')
    expect(r.visualHtml).toContain('stroke-linecap="round"') // pointer
    expect(r.visualHtml).not.toContain('1,4')
    const s = worksheetPrintExtras(setTask())
    expect(s.answerBlank).toBe('')
    expect(s.visualHtml).toContain('<svg')
    expect(s.visualHtml).not.toContain('stroke-linecap="round"') // no pointer drawn
    expect(s.paperHint).toContain('Zeiger')
    expect(r.paperHint).toContain('ab')
  })

  it('print svg: texts fit the viewBox and the thermometer shows its column', () => {
    const spec = { instrument: 'thermometer' as const, min: -20, max: 60, majorStep: 10, minorStep: 2, unit: '°C' }
    const svg = meterStaticSvg(spec, 22)
    expect(svg).toContain('viewBox="0 0 300 440"')
    expect(svg).toContain('<rect')
    const vb = meterViewBox('thermometer')
    for (const l of meterLayout(spec).labels) {
      const b = meterTextBox(l)
      expect(b.x1).toBeLessThanOrEqual(vb.w)
      expect(b.x0).toBeGreaterThanOrEqual(0)
    }
  })
})

describe('meterRead authoring', () => {
  beforeEach(() => saveDrafts([]))

  const draft = (props: Record<string, unknown>, task: Partial<DraftAuthoringTask['task']> = {}): DraftAuthoringTask => {
    const d = createEmptyDraft('entwickler')
    return {
      ...d,
      target: { packId: 'p', gradeId: 'g', areaId: 'a', topicId: 't', topicTitle: 'T' },
      task: { question: 'Lies am Amperemeter ab.', unit: '', solution: '1,4 A', explanation: 'Zeiger bei 1,4 A.', hint: '', ...task },
      display: { showUnit: false, showVisual: false, showSolutionVisual: false, showExplanation: true, showHint: false },
      element: {
        type: 'meterRead',
        props: {
          instrument: 'amperemeter',
          mode: 'read',
          min: 0,
          max: 3,
          majorStep: 0.5,
          minorStep: 0.1,
          unit: 'A',
          value: 1.4,
          range: 'Messbereich 0 … 3 A',
          ...props,
        },
      },
    }
  }

  it('validates, builds the task and exports a meterReadTask snippet', () => {
    const d = draft({})
    expect(validateDraft(d)).toEqual([])
    const t = draftToTask(d)
    expect(t.interactive?.type).toBe('meterRead')
    expect(t.check(t.sampleAnswer)).toBe(true)
    const code = exportGeneratorSnippet(d)
    expect(code).toContain('meterReadTask({')
    expect(code).toContain('range: "Messbereich 0 … 3 A"')
    expect(code).toContain('instrument: "amperemeter"')
  })

  it('accepts comma decimals typed into the form and exports non-default props', () => {
    const d = draft(
      { mode: 'set', value: '2,2', minorStep: '0,1', startValue: '1', tolerance: '0,1' },
      { question: 'Stelle 2,2 A ein.', solution: '2,2 A', explanation: '2,2 A' },
    )
    expect(validateDraft(d)).toEqual([])
    const code = exportGeneratorSnippet(d)
    expect(code).toContain('startValue: 1')
    expect(code).toContain('tolerance: 0.1')
    expect(code).toContain('mode: "set"')
  })

  it('reports invalid scales with a Messgerät message', () => {
    expect(validateDraft(draft({ max: 0 })).join(' ')).toContain('Messgerät')
    expect(validateDraft(draft({ value: 9 })).join(' ')).toContain('Messgerät')
    expect(validateDraft(draft({}, { solution: '9 A' })).join(' ')).toContain('Messgerät')
  })
})
