import { describe, expect, it } from 'vitest'
import { curveDrawTask, cdSamplesFromFunction } from '../curriculum/taskHelpers'
import { createEmptyDraft, draftToTask, exportGeneratorSnippet, validateDraft } from './taskAuthoring'
import { worksheetPrintExtras } from './worksheetPrint'

const draftWith = (props: Record<string, unknown>) => {
  const d = createEmptyDraft('entwickler')
  d.element = { type: 'curveDraw', props }
  d.task = { ...d.task, question: 'Zeichne das s-t-Diagramm.', solution: 'Parabel', explanation: 'Quadratisch.' }
  return d
}
const parabolaProps = {
  xMin: 0, xMax: 4, xStep: 1, xLabel: 'Zeit t in s',
  yMin: 0, yMax: 80, yStep: 10, yLabel: 'Strecke s in m',
  checkMode: 'target', points: '0 = 0\n1 = 5\n2 = 20\n3 = 45\n4 = 80', features: '', tolerance: '', keyXs: '', coverage: '',
}

describe('curveDraw authoring', () => {
  it('validates, builds the task and exports a snippet with non-default props', () => {
    const d = draftWith({ ...parabolaProps, tolerance: '3', coverage: '80', features: 'durch 0 | 0' })
    expect(validateDraft(d).filter((e) => /Kurve/.test(e))).toEqual([])
    const t = draftToTask(d)
    expect(t.interactive?.type).toBe('curveDraw')
    expect(t.check(t.sampleAnswer)).toBe(true)
    const snippet = exportGeneratorSnippet(d)
    expect(snippet).toContain('curveDrawTask({')
    expect(snippet).toContain('"samples"')
    expect(snippet).toContain('tolerance: {"abs":3}')
    expect(snippet).toContain('coverage: 0.8')
    expect(snippet).toContain('passesThrough')
    expect(snippet).toContain('label: "Zeit t in s"')
  })
  it('features-only mode uses the points as sample curve', () => {
    const d = draftWith({ ...parabolaProps, checkMode: 'features', features: 'steigend 0-4\ndurch 0 | 0' })
    const t = draftToTask(d)
    expect(t.check(t.sampleAnswer)).toBe(true)
    expect(t.check({ kind: 'curveDraw', mode: 'draw', curve: [[0, 80], [4, 0]] })).toBe(false)
    expect(exportGeneratorSnippet(d)).toContain('sample:')
  })
  it('reports errors for bad input', () => {
    expect(validateDraft(draftWith({ ...parabolaProps, points: '0 = 0' })).some((e) => /Kurve zeichnen/.test(e))).toBe(true)
    expect(validateDraft(draftWith({ ...parabolaProps, features: 'quatsch' })).some((e) => /Kurve zeichnen/.test(e))).toBe(true)
  })
})

describe('curveDraw worksheet print', () => {
  it('prints the empty coordinate system and a hint, no solution curve', () => {
    const t = curveDrawTask({
      question: 'q', xAxis: { min: 0, max: 4, step: 1, label: 'Zeit t in s' }, yAxis: { min: 0, max: 80, step: 10, label: 'Strecke s in m' },
      target: { type: 'samples', points: cdSamplesFromFunction((x) => 5 * x * x, 0, 4, 17) }, solution: 's', explanation: 'e',
    })
    const extras = worksheetPrintExtras(t)
    expect(extras.visualHtml).toContain('Zeit t in s')
    expect(extras.visualHtml).not.toContain('<polyline')
    expect(extras.paperHint).toMatch(/Kurve/)
    expect(extras.answerBlank).toBe('')
  })
})
