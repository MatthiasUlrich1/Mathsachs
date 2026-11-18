import { beforeEach, describe, expect, it } from 'vitest'
import { rayDiagramTask, type RayDiagramTaskInput } from './measureTaskHelpers'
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
import { raySvgStatic } from '../lib/raySvg'
import { RAY_VIEWBOX, rayBodyPrims, rayTextBox } from '../lib/rayGeometry'
import * as taskHelpers from './taskHelpers'

const construct = (over: Partial<RayDiagramTaskInput> = {}) =>
  rayDiagramTask({
    question: 'Vervollständige den Strahlengang an der Sammellinse (1 Kästchen = 1 cm).',
    element: 'convexLens',
    mode: 'construct',
    objectDistance: 4,
    objectHeight: 2,
    focalLength: 2,
    rays: ['parallel', 'central'],
    solution: 'Der Parallelstrahl läuft durch F, der Mittelpunktstrahl geht ungebrochen weiter.',
    explanation: 'Der Parallelstrahl wird zum Brennpunkt gebrochen; der Mittelpunktstrahl läuft geradeaus.',
    ...over,
  })

const image = (over: Partial<RayDiagramTaskInput> = {}) =>
  rayDiagramTask({
    question: 'Die Kerze steht 4 cm vor der Linse (f = 2 cm, 1 Kästchen = 1 cm). Markiere den Bildpunkt der Spitze.',
    element: 'convexLens',
    mode: 'image',
    objectDistance: 4,
    objectHeight: 2,
    focalLength: 2,
    solution: 'Bildweite 4 cm hinter der Linse, 2 cm unter der Achse.',
    explanation: 'Aus 1/f = 1/g + 1/b folgt b = 4 cm. Das Bild ist umgekehrt und gleich groß (±1 Kästchen Toleranz).',
    ...over,
  })

const plane = (over: Partial<RayDiagramTaskInput> = {}) =>
  rayDiagramTask({
    question: 'Ergänze den reflektierten Strahl.',
    element: 'planeMirror',
    mode: 'construct',
    objectDistance: 3,
    objectHeight: 2,
    rays: ['reflection'],
    hits: [0],
    showNormal: true,
    solution: 'Einfallswinkel gleich Reflexionswinkel.',
    explanation: 'Am Lot gespiegelt: Einfallswinkel gleich Reflexionswinkel.',
    ...over,
  })

describe('rayDiagramTask', () => {
  it('is re-exported through taskHelpers', () => {
    expect(taskHelpers.rayDiagramTask).toBe(rayDiagramTask)
  })

  it('construct: sample answer passes, tolerance applies, wrong directions fail', () => {
    const t = construct()
    expect(t.interactive?.type).toBe('rayDiagram')
    expect(t.check(t.sampleAnswer)).toBe(true)
    // parallel ray (0,2) must go towards F=(2,0); central ray (0,0)->(2,-1)
    expect(t.check({ kind: 'rayDiagram', ends: [{ x: 4, y: -2 }, { x: 4, y: -2 }], point: null })).toBe(true)
    expect(t.check({ kind: 'rayDiagram', ends: [{ x: 4, y: 2 }, { x: 4, y: -2 }], point: null })).toBe(false)
    expect(t.check({ kind: 'rayDiagram', ends: [{ x: 4, y: -2 }, { x: 4, y: 0 }], point: null })).toBe(false)
    expect(t.check({ kind: 'rayDiagram', ends: [{ x: 4, y: -2 }, null], point: null })).toBe(false)
  })

  it('plane mirror: reflection law', () => {
    const t = plane()
    expect(t.check(t.sampleAnswer)).toBe(true)
    expect(t.check({ kind: 'rayDiagram', ends: [{ x: -3, y: -2 }], point: null })).toBe(true)
    expect(t.check({ kind: 'rayDiagram', ends: [{ x: 3, y: -2 }], point: null })).toBe(false)
    expect(t.check({ kind: 'rayDiagram', ends: [{ x: -3, y: 2 }], point: null })).toBe(false)
  })

  it('image: one cell tolerance, mirror image of the plane mirror, virtual lens image', () => {
    const t = image()
    expect(t.answerKind).toBe('text')
    expect(t.check(t.sampleAnswer)).toBe(true)
    expect(t.check({ kind: 'rayDiagram', ends: [], point: { x: 5, y: -2 } })).toBe(true)
    expect(t.check({ kind: 'rayDiagram', ends: [], point: { x: 6, y: -2 } })).toBe(false)
    expect(t.check({ kind: 'rayDiagram', ends: [], point: { x: 4, y: 2 } })).toBe(false)
    const m = image({
      element: 'planeMirror',
      focalLength: undefined,
      objectDistance: 3,
      objectHeight: 2,
      question: 'Wo erscheint das Spiegelbild der Spitze?',
      solution: 'Das Bild liegt 3 cm hinter dem Spiegel.',
      explanation: 'Bildweite 3 cm = Gegenstandsweite; ±1 Kästchen.',
    })
    expect(m.check({ kind: 'rayDiagram', ends: [], point: { x: 3, y: 2 } })).toBe(true)
    const v = image({
      objectDistance: 2,
      objectHeight: 1,
      focalLength: 3,
      question: 'Die Lupe: Gegenstand 2 cm vor der Linse, f = 3 cm. Markiere den Bildpunkt.',
      solution: 'Virtuelles Bild, Bildweite 6 cm vor der Linse.',
      explanation: 'b = -6 cm: das Bild liegt auf der Gegenstandsseite, aufrecht und vergrößert.',
    })
    expect(v.check({ kind: 'rayDiagram', ends: [], point: { x: -6, y: 3 } })).toBe(true)
  })

  it('untouched or empty never passes; start state is solution independent', () => {
    for (const t of [construct(), image(), plane()]) {
      expect(t.check({ kind: 'rayDiagram', ends: [], point: null })).toBe(false)
      expect(t.check({ kind: 'rayDiagram', ends: [null, null, null], point: null })).toBe(false)
      expect(t.check(emptyInput('rayDiagram'))).toBe(false)
      expect(t.check(initTaskInput(t))).toBe(false)
      expect(t.check({ kind: 'value', value: '1' })).toBe(false)
    }
    expect(initTaskInput(image())).toEqual({ kind: 'rayDiagram', ends: [], point: null })
    expect(initTaskInput(construct())).toEqual(initTaskInput(plane()))
  })

  it('validator rejects author errors', () => {
    expect(() => image({ objectDistance: 2 })).toThrow(/Unendlichen/)
    expect(() => construct({ objectDistance: 12 })).toThrow()
    expect(() => construct({ objectHeight: 7 })).toThrow()
    expect(() => construct({ rays: [] })).toThrow(/mindestens/)
    expect(() => construct({ rays: ['reflection'] })).toThrow()
    expect(() => image({ rays: ['parallel'] })).toThrow(/Bildmodus/)
    expect(() => plane({ hits: [2] })).toThrow(/senkrecht/)
    expect(() => plane({ hits: undefined })).toThrow()
    expect(() => construct({ angleTolerance: 0 })).toThrow()
    expect(() => image({ pointTolerance: 2 })).toThrow()
  })

  it('image: the image distance is named; ± statements match the tolerance', () => {
    expect(() => image({ solution: 'Bei 7 cm.' })).toThrow(/solution/)
    expect(() => image({ explanation: 'Bildweite 7 cm.' })).toThrow(/explanation/)
    expect(() => image({ pointTolerance: 0.5 })).toThrow(/tolerance/)
    expect(() => image({ pointTolerance: 0.5, explanation: 'b = 4 cm (±0,5 Kästchen).' })).not.toThrow()
    expect(() => construct({ solution: 'Winkel ±3° erlaubt.' })).toThrow(/tolerance/)
    expect(() => construct({ solution: 'Winkel ±6° erlaubt.' })).not.toThrow()
  })

  it('image: question must not give away coordinates', () => {
    expect(() => image({ question: 'Das Bild liegt bei (4|-2). Markiere es.' })).toThrow(/coordinates/)
  })

  it('default instruction mentions the operation; custom instruction is kept', () => {
    expect(construct().interactive!.props.instruction).toContain('Pfeiltasten')
    expect(image().interactive!.props.instruction).toContain('Klicke')
    expect(construct({ instruction: 'Eigener Hinweis.' }).interactive!.props.instruction).toBe('Eigener Hinweis.')
    expect(construct({ dedupeKey: ' k ' }).dedupeKey).toBe('k')
  })

  it('the props do not contain the image or the expected ray ends', () => {
    const props = JSON.stringify(image().interactive!.props)
    expect(props).not.toMatch(/"point"|"ends"|sample/)
  })
})

describe('rayDiagram wiring', () => {
  it('exam: only a moved handle / placed marker counts; protocol shows points', () => {
    const t = construct()
    expect(examAnswerAttempted(t, emptyInput('rayDiagram'))).toBe(false)
    expect(examAnswerAttempted(t, { kind: 'rayDiagram', ends: [null, null], point: null })).toBe(false)
    expect(examAnswerAttempted(t, { kind: 'rayDiagram', ends: [null, { x: 2, y: -1 }], point: null })).toBe(true)
    expect(examAnswerAttempted(image(), { kind: 'rayDiagram', ends: [], point: { x: 1, y: 1 } })).toBe(true)
    expect(formatExamAnswer({ kind: 'rayDiagram', ends: [{ x: 2, y: -1 }, null], point: null }, t)).toBe('Strahl 1: (2|−1)')
    expect(formatExamAnswer({ kind: 'rayDiagram', ends: [], point: { x: 4, y: -2 } }, image())).toBe('Bildpunkt (4|−2)')
    expect(formatExamAnswer({ kind: 'rayDiagram', ends: [null], point: null }, t)).toBe('—')
  })

  it('print: bench with element, object, F points and incident rays, never the solution', () => {
    for (const t of [construct(), image(), plane()]) {
      const r = worksheetPrintExtras(t)
      expect(r.answerBlank).toBe('')
      expect(r.visualHtml).toContain('<svg')
      expect(r.visualHtml).not.toContain('stroke-dasharray="6 4"')
    }
    const c = worksheetPrintExtras(construct())
    expect(c.visualHtml).toContain('Sammellinse')
    expect(c.visualHtml).toContain('>F<')
    expect(c.paperHint).toContain('1 Parallelstrahl')
    expect(c.paperHint).toContain('2 Mittelpunktstrahl')
    const i = worksheetPrintExtras(image())
    expect(i.paperHint).toContain('Bildpunkt')
    // image mode draws no rays: only the bench
    expect(i.visualHtml).not.toContain('stroke-width="1.8"')
  })

  it('print svg: texts fit the viewBox', () => {
    const spec = { element: 'concaveMirror' as const, objectDistance: 6, objectHeight: 1, focalLength: 3, rays: ['parallel' as const] }
    expect(raySvgStatic(spec)).toContain(`viewBox="0 0 ${RAY_VIEWBOX.w} ${RAY_VIEWBOX.h}"`)
    for (const p of rayBodyPrims(spec)) {
      if (p.t !== 'text') continue
      const b = rayTextBox(p)
      expect(b.x0).toBeGreaterThanOrEqual(0)
      expect(b.x1).toBeLessThanOrEqual(RAY_VIEWBOX.w)
    }
  })
})

describe('rayDiagram authoring', () => {
  beforeEach(() => saveDrafts([]))

  const draft = (props: Record<string, unknown>, task: Partial<DraftAuthoringTask['task']> = {}): DraftAuthoringTask => {
    const d = createEmptyDraft('entwickler')
    return {
      ...d,
      target: { packId: 'p', gradeId: 'g', areaId: 'a', topicId: 't', topicTitle: 'T' },
      task: { question: 'Vervollständige den Strahlengang.', unit: '', solution: 'Durch F.', explanation: 'Parallelstrahl durch F.', hint: '', ...task },
      display: { showUnit: false, showVisual: false, showSolutionVisual: false, showExplanation: true, showHint: false },
      element: {
        type: 'rayDiagram',
        props: { element: 'convexLens', mode: 'construct', objectDistance: 4, objectHeight: 2, focalLength: 2, rays: 'parallel, central', ...props },
      },
    }
  }

  it('validates, builds the task and exports a rayDiagramTask snippet with non-default props', () => {
    const d = draft({ angleTolerance: '4' }, { solution: 'Durch F (±4°).', explanation: 'Parallelstrahl durch F (±4°).' })
    expect(validateDraft(d)).toEqual([])
    const t = draftToTask(d)
    expect(t.interactive?.type).toBe('rayDiagram')
    expect(t.check(t.sampleAnswer)).toBe(true)
    const code = exportGeneratorSnippet(d)
    expect(code).toContain('rayDiagramTask({')
    expect(code).toContain('element: "convexLens"')
    expect(code).toContain('rays: ["parallel","central"]')
    expect(code).toContain('focalLength: 2')
    expect(code).toContain('angleTolerance: 4')
  })

  it('plane mirror draft with hits and normal', () => {
    const d = draft({ element: 'planeMirror', focalLength: '', rays: 'reflection', hits: '0', showNormal: 'ja' })
    expect(validateDraft(d)).toEqual([])
    const code = exportGeneratorSnippet(d)
    expect(code).toContain('hits: [0]')
    expect(code).toContain('showNormal: true')
  })

  it('reports invalid benches with a Strahlengang message', () => {
    expect(validateDraft(draft({ objectDistance: 2 })).join(' ')).toContain('Strahlengang')
    expect(validateDraft(draft({ rays: '' })).join(' ')).toContain('Strahlengang')
  })
})
