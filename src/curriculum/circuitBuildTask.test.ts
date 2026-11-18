import { beforeEach, describe, expect, it } from 'vitest'
import { circuitBuildTask, type CircuitBuildTaskInput } from './circuitTaskHelpers'
import { emptyInput } from './types'
import { examAnswerAttempted } from '../exam/examAnswerAttempted'
import { formatExamAnswer } from '../components/ExamProtocolSheet'
import { initTaskInput } from '../components/TaskMedia'
import { worksheetPrintExtras } from '../lib/worksheetPrint'
import { circuitSvgStatic } from '../lib/circuitSvg'
import { circuitLayout, circuitFrameTexts, circuitTextBox } from '../lib/circuitGeometry'
import { AND_EXAMPLE, METER_EXAMPLE, SERIES_EXAMPLE } from '../lib/circuitExamples'
import {
  createEmptyDraft,
  draftToTask,
  exportGeneratorSnippet,
  saveDrafts,
  validateDraft,
  type DraftAuthoringTask,
} from '../lib/taskAuthoring'
import * as taskHelpers from './taskHelpers'

const andTask = (over: Partial<CircuitBuildTaskInput> = {}) =>
  circuitBuildTask({
    question: 'Baue eine UND-Schaltung: Die Lampe L1 leuchtet nur, wenn S1 und S2 geschlossen sind.',
    ...AND_EXAMPLE,
    requires: [{ type: 'logic', inputs: ['S1', 'S2'], output: 'L1', table: 'AND' }],
    solution: 'S1 und S2 liegen hintereinander in einem Stromkreis mit Batterie und Lampe L1.',
    explanation: 'In der Reihenschaltung fließt nur Strom, wenn beide Schalter geschlossen sind. Dann leuchtet L1.',
    ...over,
  })

const meterTask = (over: Partial<CircuitBuildTaskInput> = {}) =>
  circuitBuildTask({
    question: 'Miss den Strom durch die Lampe L1 und die Spannung an ihr.',
    ...METER_EXAMPLE,
    requires: [
      { type: 'closedLoop', through: ['L1'] },
      { type: 'series', a: 'A1', b: 'L1' },
      { type: 'parallel', a: 'V1', b: 'L1' },
    ],
    solution: 'Amperemeter A in Reihe mit L1, Voltmeter V parallel zu L1.',
    explanation: 'Der Strom wird in Reihe gemessen, die Spannung parallel zum Bauteil.',
    ...over,
  })

describe('circuitBuildTask', () => {
  it('is re-exported through taskHelpers', () => {
    expect(taskHelpers.circuitBuildTask).toBe(circuitBuildTask)
  })

  it('sample answer passes; a bare tray part or a wrong wiring fails', () => {
    for (const t of [andTask(), meterTask()]) {
      expect(t.interactive?.type).toBe('circuitBuild')
      expect(t.answerKind).toBe('text')
      expect(t.check(t.sampleAnswer)).toBe(true)
    }
    const m = meterTask()
    const swapped = (m.sampleAnswer as Extract<typeof m.sampleAnswer, { kind: 'circuitBuild' }>).tiles.map((p) =>
      p.id === 'V1' ? { ...p, id: 'A1' } : p.id === 'A1' ? { ...p, id: 'V1' } : p,
    )
    expect(m.check({ kind: 'circuitBuild', tiles: swapped })).toBe(false)
    const a = andTask()
    expect(a.check({ kind: 'circuitBuild', tiles: [{ id: 'B', col: 0, row: 0, rot: 0 }] })).toBe(false)
  })

  it('switch positions do not matter for the check', () => {
    const a = andTask()
    const tiles = (a.sampleAnswer as Extract<typeof a.sampleAnswer, { kind: 'circuitBuild' }>).tiles.map((p) => ({ ...p, on: p.id === 'S1' ? false : p.on }))
    expect(a.check({ kind: 'circuitBuild', tiles })).toBe(true)
  })

  it('untouched or empty never passes; the start state is empty whatever the solution', () => {
    for (const t of [andTask(), meterTask()]) {
      expect(t.check({ kind: 'circuitBuild', tiles: [] })).toBe(false)
      expect(t.check(emptyInput('circuitBuild'))).toBe(false)
      expect(t.check(initTaskInput(t))).toBe(false)
      expect(t.check({ kind: 'value', value: '1' })).toBe(false)
      expect(initTaskInput(t)).toEqual({ kind: 'circuitBuild', tiles: [] })
    }
  })

  it('short circuit is always wrong', () => {
    const t = circuitBuildTask({
      question: 'Baue den Stromkreis mit der Lampe L1.',
      ...SERIES_EXAMPLE,
      stock: [...SERIES_EXAMPLE.stock, { kind: 'wire', id: 'w2' }],
      requires: [{ type: 'closedLoop', through: ['L1'] }],
      solution: 'Batterie, Schalter und Lampe in einem Kreis.',
      explanation: 'Ohne Lampe wäre die Batterie kurzgeschlossen.',
    })
    const tiles = t.sampleAnswer.kind === 'circuitBuild' ? t.sampleAnswer.tiles : []
    // add a shorting wire only if a free cell exists: place w2 across the lamp's neighbours (cell 3|2 is free)
    const withShortcut = [...tiles.filter((p) => p.id !== 'L1'), { id: 'w2', col: 2, row: 1, rot: 0 }]
    expect(t.check({ kind: 'circuitBuild', tiles: withShortcut })).toBe(false)
  })

  it('validator rejects author errors', () => {
    expect(() => andTask({ requires: [{ type: 'logic', inputs: ['S1', 'S2'], output: 'L1', table: 'OR' }] })).toThrow(/Regel 1/)
    expect(() => andTask({ requires: [{ type: 'noShortCircuit' }] })).toThrow(/leere Schaltung/)
    expect(() => andTask({ requires: [] })).toThrow(/Prüfregel/)
    expect(() => andTask({ reference: AND_EXAMPLE.reference.slice(1) })).toThrow(/Regel 1/)
    expect(() => andTask({ reference: [...AND_EXAMPLE.reference, { id: 'S1', col: 0, row: 1 }] })).toThrow(/mehrfach|selben/)
    expect(() => andTask({ cols: 9 })).toThrow(/Spalten/)
    expect(() => andTask({ question: '  ' })).toThrow(/Frage/)
    expect(() => andTask({ solution: 'Die Lampe L7 leuchtet.' })).toThrow(/L7/)
  })

  it('default instruction mentions drag, tap and keys; custom instruction and dedupeKey are kept', () => {
    const i = andTask().interactive!.props.instruction as string
    expect(i).toContain('Ziehe')
    expect(i).toContain('tippe')
    expect(i).toContain('Entf')
    expect(andTask({ instruction: 'Eigener Hinweis.' }).interactive!.props.instruction).toBe('Eigener Hinweis.')
    expect(andTask({ dedupeKey: ' k ' }).dedupeKey).toBe('k')
  })

  it('props carry the stock but neither the rules nor the reference solution; liveSim defaults to true', () => {
    const t = andTask()
    const props = t.interactive!.props
    expect(props.liveSim).toBe(true)
    expect(andTask({ liveSim: false }).interactive!.props.liveSim).toBe(false)
    const json = JSON.stringify(props)
    expect(json).not.toMatch(/requires|logic|reference|"col"|"rot"|sample/)
    expect(json).toContain('"S1"')
  })
})

describe('circuitBuild wiring', () => {
  it('exam: only a placed part counts; protocol lists parts with their labels', () => {
    const t = andTask()
    expect(examAnswerAttempted(t, emptyInput('circuitBuild'))).toBe(false)
    expect(examAnswerAttempted(t, { kind: 'circuitBuild', tiles: [{ id: 'S1', col: 2, row: 0, rot: 1 }] })).toBe(true)
    expect(formatExamAnswer({ kind: 'circuitBuild', tiles: [] }, t)).toBe('—')
    expect(formatExamAnswer({ kind: 'circuitBuild', tiles: [{ id: 'S1', col: 2, row: 0, rot: 1 }] }, t)).toBe('1 Bauteile: S1 (3|1, 90°)')
  })

  it('print: empty grid and all stock symbols, never a solution; no answer blank', () => {
    const t = andTask()
    const r = worksheetPrintExtras(t)
    expect(r.answerBlank).toBe('')
    expect(r.visualHtml).toContain('<svg')
    expect(r.visualHtml).toContain('Steckbrett')
    expect(r.visualHtml).toContain('Vorrat')
    expect(r.visualHtml).toContain('>S1<')
    expect((r.visualHtml!.match(/<title>/g) ?? []).length).toBe(AND_EXAMPLE.stock.length)
    expect(r.paperHint).toContain('Schaltzeichen')
    // 12 dashed board cells, the cells are empty
    expect((r.visualHtml!.match(/stroke-dasharray="4 3"/g) ?? []).length).toBe(12)
  })

  it('print svg: viewBox and texts fit', () => {
    const spec = { cols: 6, rows: 5, stock: SERIES_EXAMPLE.stock.map((s) => (typeof s === 'string' ? { id: s, kind: s } : { id: s.id ?? s.kind, kind: s.kind, label: s.label })) }
    const l = circuitLayout(6, 5, spec.stock.length)
    expect(circuitSvgStatic(spec)).toContain(`viewBox="0 0 ${l.w} ${l.h}"`)
    for (const t of circuitFrameTexts(l)) expect(circuitTextBox(t).x1).toBeLessThanOrEqual(l.w)
  })
})

describe('circuitBuild authoring', () => {
  beforeEach(() => saveDrafts([]))

  const draft = (props: Record<string, unknown> = {}, task: Partial<DraftAuthoringTask['task']> = {}): DraftAuthoringTask => {
    const d = createEmptyDraft('entwickler')
    return {
      ...d,
      target: { packId: 'p', gradeId: 'g', areaId: 'a', topicId: 't', topicTitle: 'T' },
      task: { question: 'Baue einen Stromkreis, in dem der Schalter S die Lampe L schaltet.', unit: '', solution: 'Batterie, S und L in Reihe.', explanation: 'In der Reihenschaltung schaltet S die Lampe L.', hint: '', ...task },
      display: { showUnit: false, showVisual: false, showSolutionVisual: false, showExplanation: true, showHint: false },
      element: {
        type: 'circuitBuild',
        props: {
          cols: 4,
          rows: 3,
          stock: 'battery B\nswitch S S1\nlamp L L1\nlamp D L2\nwire w1\ncorner c1\ncorner c2\ncorner c3\ncorner c4',
          requires: 'closedLoop L\nseries S L\nswitchControls S L only',
          reference: 'c1 0 0 1\nB 1 0 0\nS 2 0 0 on\nc2 3 0 2\nc3 3 1 3\nL 2 1 0\nw1 1 1 0\nc4 0 1 0',
          ...props,
        },
      },
    }
  }

  it('the panel default validates, builds a task and exports a circuitBuildTask snippet', () => {
    const d = draft()
    expect(validateDraft(d)).toEqual([])
    const t = draftToTask(d)
    expect(t.interactive?.type).toBe('circuitBuild')
    expect(t.check(t.sampleAnswer)).toBe(true)
    const code = exportGeneratorSnippet(d)
    expect(code).toContain('circuitBuildTask({')
    expect(code).toContain('"kind":"battery"')
    expect(code).toContain('"type":"series"')
    expect(code).toContain('"id":"S","col":2,"row":0,"rot":0,"on":true')
    expect(code).not.toContain('cols:')
    expect(code).not.toContain('liveSim')
  })

  it('non-default props are exported', () => {
    const code = exportGeneratorSnippet(draft({ cols: 5, rows: 4, liveSim: 'nein' }))
    expect(code).toContain('cols: 5')
    expect(code).toContain('rows: 4')
    expect(code).toContain('liveSim: false')
  })

  it('reports parse and rule errors with a Schaltung message', () => {
    expect(validateDraft(draft({ requires: 'foo L' })).join(' ')).toContain('Schaltung')
    expect(validateDraft(draft({ requires: 'series S Q' })).join(' ')).toContain('Schaltung')
    expect(validateDraft(draft({ reference: 'B 1 0 0' })).join(' ')).toContain('Schaltung')
  })
})
