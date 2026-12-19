import { describe, expect, it } from 'vitest'
import { punnettTask, type PunnettTaskInput } from './taskHelpers'
import { initTaskInput } from '../components/TaskMedia'
import { examAnswerAttempted } from '../exam/examAnswerAttempted'
import { formatExamAnswer } from '../components/ExamProtocolSheet'
import { worksheetPrintExtras } from '../lib/worksheetPrint'
import { createEmptyDraft, draftToTask, exportGeneratorSnippet, validateDraft } from '../lib/taskAuthoring'
import { gradeTask, emptyInput, type UserInput } from './types'

const base: PunnettTaskInput = {
  question: 'Kreuze zwei heterozygote Pflanzen.',
  parent1: 'Aa',
  parent2: 'Aa',
  solution: 'AA, Aa, Aa, aa',
  explanation: 'Erklärung.',
}
const make = (over: Partial<PunnettTaskInput> = {}) => punnettTask({ ...base, ...over })
const pn = (cols: string[], rows: string[], cells: string[]): UserInput => ({ kind: 'punnett', cols, rows, cells })

describe('punnettTask check and grade', () => {
  it('sampleAnswer passes; empty, partial, wrong case and wrong kind fail', () => {
    const t = make()
    expect(t.sampleAnswer).toEqual(pn(['A', 'a'], ['A', 'a'], ['AA', 'Aa', 'Aa', 'aa']))
    expect(t.check(t.sampleAnswer)).toBe(true)
    expect(t.check(initTaskInput(t))).toBe(false)
    expect(t.check(pn([], [], []))).toBe(false)
    expect(t.check(pn(['A', 'a'], ['A', 'a'], ['AA', 'Aa', 'Aa', '']))).toBe(false)
    expect(t.check(pn(['A', 'a'], ['A', 'a'], ['AA', 'aa', 'Aa', 'aa']))).toBe(false)
    expect(t.check(pn(['a', 'A'], ['a', 'A'], ['aa', 'aA', 'Aa', 'AA']))).toBe(true)
    expect(t.check({ kind: 'value', value: 'Aa' })).toBe(false)
  })

  it('grade gives the share of correct slots with per-part flags', () => {
    const t = make()
    expect(gradeTask(t, pn([], [], [])).fraction).toBe(0)
    expect(gradeTask(t, t.sampleAnswer).fraction).toBe(1)
    const g = gradeTask(t, pn(['A', 'a'], ['A', 'a'], ['AA', 'aa', 'Aa', 'aa']))
    expect(g.fraction).toBeCloseTo(7 / 8)
    expect(g.parts).toEqual([true, true, true, true, true, false, true, true])
    expect(gradeTask(t, { kind: 'value', value: 'x' }).fraction).toBe(0)
  })

  it('dihybrid: only the filled slots score, check needs all 24 slots', () => {
    const t = make({ parent1: 'AaBb', parent2: 'AaBb' })
    const s = t.sampleAnswer as Extract<UserInput, { kind: 'punnett' }>
    expect(s.cells).toHaveLength(16)
    expect(t.check(s)).toBe(true)
    const half = pn(s.cols, s.rows, s.cells.map((c, i) => (i < 8 ? c : '')))
    expect(t.check(half)).toBe(false)
    expect(gradeTask(t, half).fraction).toBeCloseTo(16 / 24)
  })

  it('X-linked task with typed caret notation', () => {
    const t = make({ parent1: 'XAXa', parent2: 'XaY', xLinked: true })
    expect(t.check(pn(['X^A', 'X^a'], ['X^a', 'Y'], ['X^A X^a', 'X^a X^a', 'X^A Y', 'X^a Y']))).toBe(true)
    expect(t.interactive!.props.xLinked).toBe(true)
  })

  it('mode gametes ignores the cells; mode grid ignores the axes and given cells', () => {
    const g = make({ mode: 'gametes' })
    expect(g.check(pn(['A', 'a'], ['a', 'A'], []))).toBe(true)
    expect(g.check(pn(['A', 'A'], ['a', 'A'], ['AA', 'Aa', 'Aa', 'aa']))).toBe(false)
    const grid = make({ mode: 'grid', givenCells: [0] })
    expect(grid.check(pn([], [], ['', 'Aa', 'Aa', 'aa']))).toBe(true)
    expect(grid.check(pn([], [], ['', 'Aa', 'Aa', '']))).toBe(false)
    expect(gradeTask(grid, pn([], [], ['', 'Aa', 'Aa', 'AA'])).fraction).toBeCloseTo(2 / 3)
    expect(grid.check(initTaskInput(grid))).toBe(false)
  })

  it('throws for unusable configurations', () => {
    expect(() => make({ parent2: 'Aa1' })).toThrow(/punnettTask/)
    expect(() => make({ mode: 'gametes', givenCells: [0] })).toThrow(/gametes/)
    expect(() => make({ mode: 'grid', givenCells: [4] })).toThrow(/0\.\.3/)
    expect(() => make({ mode: 'grid', givenCells: [0, 1, 2, 3] })).toThrow(/nicht alle/)
    expect(() => make({ mode: 'bogus' as never })).toThrow(/mode/)
    expect(() => make({ parentLabels: ['', 'B'] })).toThrow(/parentLabels/)
    expect(() => make({ parentLabels: ['Ein sehr langer Name', 'B'] })).toThrow(/parentLabels/)
  })
})

describe('punnettTask object: start state, props, spoilers', () => {
  it('start state is empty and identical for every cross; the solution is not in the props', () => {
    const a = make()
    const b = make({ parent1: 'AaBb', parent2: 'aabb' })
    expect(initTaskInput(a)).toEqual(pn([], [], []))
    expect(initTaskInput(b)).toEqual(initTaskInput(a))
    expect(emptyInput('punnett')).toEqual(pn([], [], []))
    expect(a.interactive!.type).toBe('punnett')
    const json = JSON.stringify(b.interactive!.props)
    // only the parents and the mode: no gamete list and no offspring genotype
    expect(json).not.toContain('AaBb","Aabb')
    expect(Object.keys(b.interactive!.props).sort()).toEqual(['mode', 'parent1', 'parent2'])
    expect(a.question).not.toMatch(/tippe|klick|zieh|pfeiltaste/i)
    expect(make({ dedupeKey: ' k ' }).dedupeKey).toBe('k')
    expect(a.dedupeKey).toBeUndefined()
  })

  it('non-default options are stored, defaults are not', () => {
    const t = make({ mode: 'grid', givenCells: [3, 0, 3], parentLabels: ['Mutter', 'Vater'], instruction: ' Tipp ' })
    expect(t.interactive!.props).toEqual({ parent1: 'Aa', parent2: 'Aa', mode: 'grid', givenCells: [0, 3], parentLabels: ['Mutter', 'Vater'], instruction: 'Tipp' })
  })
})

describe('punnett wiring: exam, print, authoring', () => {
  it('exam: attempted only after something was typed; protocol summary', () => {
    const t = make()
    expect(examAnswerAttempted(t, pn([], [], []))).toBe(false)
    expect(examAnswerAttempted(t, pn(['', ''], [''], ['', '', '', '']))).toBe(false)
    expect(examAnswerAttempted(t, pn([], [], ['', 'Aa']))).toBe(true)
    expect(formatExamAnswer(pn([], [], []), t)).toBe('—')
    expect(formatExamAnswer(pn(['A', 'a'], [], ['AA']), t)).toBe('Gameten oben: A, a; Raster: AA')
  })

  it('worksheet: prints the empty square and a hint, never the solution', () => {
    const t = make()
    const extras = worksheetPrintExtras(t)
    expect(extras.visualHtml).toContain('Elter 1 (oben): Aa')
    expect(extras.visualHtml).not.toContain('AA')
    expect(extras.paperHint).toMatch(/Keimzellen/)
    expect(extras.answerBlank).toBe('')
    expect(worksheetPrintExtras(make({ mode: 'gametes' })).paperHint).toMatch(/Achsen/)
    expect(worksheetPrintExtras(make({ mode: 'grid' })).visualHtml).toContain('<text')
  })

  const draftWith = (props: Record<string, unknown>) => {
    const d = createEmptyDraft('entwickler')
    d.element = { type: 'punnett', props }
    d.task = { ...d.task, question: 'Kreuze die Pflanzen.', solution: 'AA, Aa, Aa, aa', explanation: 'Mendel.' }
    return d
  }

  it('authoring: validates, builds the task, exports a snippet with every non-default prop', () => {
    const d = draftWith({ parent1: 'AaBb', parent2: 'AaBb', xLinked: false, mode: 'grid', givenCells: '0, 5 10', label1: 'Pflanze 1', label2: '' })
    expect(validateDraft(d).filter((e) => /Kreuzungsschema/.test(e))).toEqual([])
    const t = draftToTask(d)
    expect(t.interactive?.type).toBe('punnett')
    expect(t.check(t.sampleAnswer)).toBe(true)
    expect(t.interactive!.props.givenCells).toEqual([0, 5, 10])
    const snippet = exportGeneratorSnippet(d)
    expect(snippet).toContain('punnettTask({')
    expect(snippet).toContain('parent1: "AaBb"')
    expect(snippet).toContain('mode: "grid"')
    expect(snippet).toContain('givenCells: [0,5,10]')
    expect(snippet).toContain('parentLabels: ["Pflanze 1","Elter 2"]')
    expect(snippet).not.toContain('xLinked')
    const x = draftWith({ parent1: 'XAXa', parent2: 'XaY', xLinked: true, mode: 'full' })
    expect(exportGeneratorSnippet(x)).toContain('xLinked: true')
    expect(exportGeneratorSnippet(x)).not.toContain('mode:')
  })

  it('authoring: reports errors for bad input', () => {
    expect(validateDraft(draftWith({ parent1: 'Aa', parent2: 'AaBb' })).some((e) => /Kreuzungsschema/.test(e))).toBe(true)
    expect(validateDraft(draftWith({ parent1: 'XAXa', parent2: 'XaY', xLinked: false })).some((e) => /Kreuzungsschema/.test(e))).toBe(true)
    expect(validateDraft(draftWith({ parent1: 'Aa', parent2: 'Aa', givenCells: 'x' })).some((e) => /Kreuzungsschema/.test(e))).toBe(true)
  })
})
