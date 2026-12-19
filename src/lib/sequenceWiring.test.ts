import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { sequenceTask } from '../curriculum/taskHelpers'
import { emptyInput, type UserInput } from '../curriculum/types'
import { TaskInteractive, initTaskInput } from '../components/TaskMedia'
import { formatExamAnswer } from '../components/ExamProtocolSheet'
import { examAnswerAttempted } from '../exam/examAnswerAttempted'
import { createEmptyDraft, draftToTask, exportGeneratorSnippet, validateDraft } from './taskAuthoring'
import { worksheetPrintExtras } from './worksheetPrint'

const text = { question: 'q', solution: 's', explanation: 'e' }
const compTask = sequenceTask({ ...text, sequence: 'ATGCCTAAG' })
const revTask = sequenceTask({ ...text, sequence: 'ATGCCT', orientation: 'reversed' })
const transTask = sequenceTask({ ...text, mode: 'transcribe', sequence: 'TACGGATTC' })
const codingTask = sequenceTask({ ...text, mode: 'transcribe', sequence: 'ATGGCT', given: 'coding' })
const protTask = sequenceTask({ ...text, mode: 'translate', sequence: 'AUGGCUGAAUAA' })
const mutTask = sequenceTask({ ...text, mode: 'mutate', sequence: 'AUGGCUGAAUUC', mutation: { kind: 'substitution', position: 7, to: 'C' } })
const delTask = sequenceTask({ ...text, mode: 'mutate', sequence: 'AUGGCUGAAUUC', mutation: { kind: 'deletion', position: 4, count: 1 }, ask: ['type', 'effect'], showProteins: true })
const ALL = [compTask, revTask, transTask, codingTask, protTask, mutTask, delTask]

type Val = Extract<UserInput, { kind: 'sequence' }>
const blank = emptyInput('sequence') as Val
const html = (task = compTask, value: Val = blank, extra: Record<string, unknown> = {}) =>
  renderToStaticMarkup(createElement(TaskInteractive, { task, value: value as never, onChange: () => {}, ...extra }))

describe('sequenceTask', () => {
  it('check / grade / sampleAnswer per mode', () => {
    for (const t of ALL) {
      expect(t.check(t.sampleAnswer)).toBe(true)
      expect(t.grade!(t.sampleAnswer)).toMatchObject({ fraction: 1 })
      expect(t.check(emptyInput('sequence'))).toBe(false)
      expect(t.check({ kind: 'text', text: 'x' } as never)).toBe(false)
      expect(t.grade!({ kind: 'text', text: 'x' } as never)).toEqual({ fraction: 0 })
      expect(t.sampleAnswer).not.toEqual(blank)
    }
    expect(compTask.sampleAnswer).toMatchObject({ cells: [...'TACGGATTC'] })
    expect(revTask.sampleAnswer).toMatchObject({ cells: [...'AGGCAT'] })
    expect(transTask.sampleAnswer).toMatchObject({ cells: [...'AUGCCUAAG'] })
    expect(codingTask.sampleAnswer).toMatchObject({ cells: [...'AUGGCU'] })
    expect(protTask.sampleAnswer).toMatchObject({ cells: ['Met', 'Ala', 'Glu', 'Stop'] })
    expect(mutTask.sampleAnswer).toMatchObject({ mark: 'm7', type: 'substitution', effect: 'missense' })
    expect(delTask.sampleAnswer).toMatchObject({ mark: null, type: 'deletion', effect: 'frameshift' })
  })
  it('partial grade = correct boxes / boxes', () => {
    expect(compTask.grade!({ ...blank, cells: ['T', 'A', 'C', 'G', 'G', 'X', '', '', ''] })).toMatchObject({ fraction: 5 / 9 })
    expect(protTask.grade!({ ...blank, cells: ['Met', 'Gly', 'Glu', ''] })).toMatchObject({ fraction: 0.5, parts: [true, false, true, false] })
    expect(mutTask.grade!({ ...blank, mark: 'm7', type: 'insertion' })).toMatchObject({ fraction: 1 / 3, parts: [true, false, false] })
    expect(mutTask.check({ ...blank, mark: 'o7', type: 'substitution', effect: 'missense' })).toBe(true)
  })
  it('the builder throws for unusable input', () => {
    expect(() => sequenceTask({ ...text, sequence: 'AUGC' })).toThrow()
    expect(() => sequenceTask({ ...text, mode: 'translate', sequence: 'AUGUAAGCU' })).toThrow()
    expect(() => sequenceTask({ ...text, mode: 'mutate', sequence: 'AUGGCUGAA' })).toThrow()
  })
  it('props never carry the answer outside evalSpec', () => {
    for (const t of [compTask, transTask, protTask]) {
      const visible = { ...t.interactive!.props, evalSpec: undefined }
      expect(JSON.stringify(visible)).not.toContain('answer')
    }
    const m = JSON.stringify({ ...mutTask.interactive!.props, evalSpec: undefined })
    expect(m).not.toContain('missense')
    expect(m).not.toContain('"effect":')
    expect(m).not.toContain('frameshift')
    expect(m).not.toContain('substitution')
    expect(JSON.parse(JSON.stringify(compTask.interactive!.props)).sequence).toBe('ATGCCTAAG')
  })
})

describe('sequence start state and gate', () => {
  it('initTaskInput is the neutral state for every mode', () => {
    for (const t of ALL) expect(initTaskInput(t)).toEqual({ kind: 'sequence', cells: [], mark: null, type: null, effect: null })
    expect(emptyInput('sequence')).toEqual(initTaskInput(compTask))
  })
  it('the start never marks anything or shows a base in the answer row', () => {
    const h = html()
    expect(h).toContain('role="group"')
    expect(h).not.toContain('data-mark')
    expect(h).not.toContain('seq-soll')
    expect(h.match(/data-testid="seq-cell"/g)).toHaveLength(9)
    expect(h.match(/class="seq__cell"/g)).toHaveLength(9)
    const m = html(mutTask)
    expect(m).not.toContain('seq-protein')
    expect(m).not.toContain('data-change')
    expect(m).not.toContain('data-mark')
  })
  it('exam / worksheet / locked without evaluation show no solution overlay', () => {
    const wrong = { ...blank, cells: ['A', 'A', 'A'] }
    for (const extra of [{}, { disabled: true }, { allAtOnce: true }, { showSolution: true }]) {
      const h = html(compTask, wrong, extra)
      expect(h).not.toContain('data-mark')
      expect(h).not.toContain('seq-hints')
      expect(h).not.toContain('richtig:')
    }
    for (const extra of [{}, { disabled: true }, { showSolution: true }]) {
      const h = html(mutTask, { ...blank, mark: 'm3', type: 'deletion' }, extra)
      expect(h).not.toContain('data-mark')
      expect(h).not.toContain('seq-hints')
      expect(h).not.toContain('seq-protein')
    }
  })
  it('only after evaluation (disabled + showSolution): marks, the right base and the hints', () => {
    const h = html(compTask, { ...blank, cells: ['T', 'A', 'G'] }, { disabled: true, showSolution: true })
    expect(h).toContain('data-mark="right"')
    expect(h).toContain('data-mark="wrong"')
    expect(h).toContain('richtig: C')
    expect(h).toContain('Base 3: G ist falsch')
    const m = html(mutTask, { ...blank, mark: 'm7', type: 'insertion', effect: 'missense' }, { disabled: true, showSolution: true })
    expect(m).toContain('Protein: Met–Ala–Glu–Phe')
    expect(m).toContain('data-change="true"')
    expect(m).toContain('Die Art der Mutation ist Substitution')
  })
  it('translate: sun and table only after the learner opens them (not in the static markup), with the standard code', () => {
    const h = html(protTask)
    expect(h).toContain('Codesonne anzeigen')
    expect(h).not.toContain('seq-sun')
    expect(h.match(/data-testid="seq-chip"/g)).toHaveLength(21)
  })
})

describe('sequence exam protocol and attempted', () => {
  it('lists boxes, amino acids and the mutation; dash when untouched', () => {
    expect(formatExamAnswer(blank, compTask)).toBe('—')
    expect(formatExamAnswer({ ...blank, cells: ['T', 'A', 'C', 'G', '', 'A'] }, compTask)).toBe('TAC G_A')
    expect(formatExamAnswer({ ...blank, cells: ['Met', '', 'Glu', 'Stop'] }, protTask)).toBe('Met–––Glu–Stop')
    expect(formatExamAnswer({ ...blank, mark: 'o3', type: 'deletion', effect: 'frameshift' }, mutTask)).toBe('Markiert: Original, Base 4 | Art: Deletion | Folge: Leserasterverschiebung')
  })
  it('untouched is not attempted', () => {
    expect(examAnswerAttempted(compTask, blank)).toBe(false)
    expect(examAnswerAttempted(compTask, { ...blank, cells: ['', '', ''] })).toBe(false)
    expect(examAnswerAttempted(compTask, { ...blank, cells: ['', 'T'] })).toBe(true)
    expect(examAnswerAttempted(mutTask, { ...blank, type: 'insertion' })).toBe(true)
  })
})

const draftWith = (props: Record<string, unknown>) => {
  const d = createEmptyDraft('entwickler')
  d.element = { type: 'sequence', props }
  d.task = { ...d.task, question: 'Ergänze den Gegenstrang.', solution: 'siehe Sequenz', explanation: 'A–T, G–C.' }
  return d
}

describe('sequence authoring', () => {
  it('the default draft validates, builds and exports a snippet per mode', () => {
    const d = draftWith({ mode: 'complement', sequence: 'ATG GCT GAA', orientation: 'aligned' })
    expect(validateDraft(d).filter((e) => /Sequenz-Editor/.test(e))).toEqual([])
    const t = draftToTask(d)
    expect(t.interactive?.type).toBe('sequence')
    expect(t.check(t.sampleAnswer)).toBe(true)
    const snip = exportGeneratorSnippet(d)
    expect(snip).toContain('sequenceTask({')
    expect(snip).toContain('sequence: "ATGGCTGAA"')
    expect(snip).not.toContain('mode:')
  })
  it('exports every non-default prop', () => {
    const rev = exportGeneratorSnippet(draftWith({ mode: 'complement', sequence: 'ATGCCT', orientation: 'reversed' }))
    expect(rev).toContain("orientation: 'reversed'")
    const cod = exportGeneratorSnippet(draftWith({ mode: 'transcribe', sequence: 'ATGCCT', given: 'coding' }))
    for (const p of ['mode: "transcribe"', "given: 'coding'"]) expect(cod).toContain(p)
    const tr = exportGeneratorSnippet(draftWith({ mode: 'translate', sequence: 'AUGGCUUAA', reference: 'table' }))
    for (const p of ['mode: "translate"', 'reference: "table"']) expect(tr).toContain(p)
    const m = exportGeneratorSnippet(
      draftWith({ mode: 'mutate', sequence: 'ATGGCTGAATTC', alphabet: 'dna', mutKind: 'deletion', mutPosition: 5, mutCount: 3, ask: 'Art, Folge', showProteins: 'yes', reference: 'sun' }),
    )
    for (const p of ['mode: "mutate"', "alphabet: 'dna'", '"kind":"deletion"', '"position":4', '"count":3', 'ask: ["type","effect"]', 'showProteins: true', 'reference: "sun"']) expect(m).toContain(p)
    const sub = draftToTask(draftWith({ mode: 'mutate', sequence: 'AUGGCUGAAUUC', mutKind: 'substitution', mutPosition: 8, mutBases: 'C', ask: '' }))
    expect(sub.check(sub.sampleAnswer)).toBe(true)
  })
  it('reports errors for bad input', () => {
    const bad = (p: Record<string, unknown>) => validateDraft(draftWith(p)).some((e) => /Sequenz-Editor/.test(e))
    expect(bad({ mode: 'complement', sequence: 'AUG' })).toBe(true)
    expect(bad({ mode: 'translate', sequence: 'AUGGC' })).toBe(true)
    expect(bad({ mode: 'mutate', sequence: 'AUGGCUGAA', mutKind: 'substitution', mutPosition: 20, mutBases: 'A' })).toBe(true)
    expect(bad({ mode: 'mutate', sequence: 'AUGGCUGAA', mutKind: 'substitution', mutPosition: 4, mutBases: 'A', ask: 'Quatsch' })).toBe(true)
  })
})

describe('sequence worksheet print', () => {
  it('complement: given strand and blank boxes, never the answer', () => {
    const x = worksheetPrintExtras(compTask)
    expect(x.visualHtml).toContain('Gegenstrang')
    expect(x.visualHtml).not.toContain('TACGGATTC')
    expect((x.visualHtml!.match(/&nbsp;/g) ?? []).length).toBe(9)
    expect(x.paperHint).toMatch(/gepaarte Base/)
  })
  it('transcribe: blank mRNA boxes', () => {
    const x = worksheetPrintExtras(transTask)
    expect(x.visualHtml).toContain('mRNA')
    expect(x.visualHtml).not.toContain('AUGCCUAAG')
  })
  it('translate: the codons with blank boxes and the code table, no amino acid under the codons', () => {
    const x = worksheetPrintExtras(protTask)
    expect(x.visualHtml).toContain('Codetabelle')
    expect(x.visualHtml).toContain('GCU Ala')
    expect(x.visualHtml).not.toMatch(/<br><span[^>]*>(Met|Ala|Glu|Stop)</)
    expect(x.paperHint).toMatch(/Aminosäure/)
  })
  it('mutate: both sequences numbered, answer lines, no solution', () => {
    const x = worksheetPrintExtras(mutTask)
    expect(x.visualHtml).toContain('Original')
    expect(x.visualHtml).toContain('Mutiert')
    expect(x.visualHtml).toContain('Veränderte Stelle')
    expect(x.visualHtml).toContain('Leserasterverschiebung')
    expect(JSON.stringify(x)).not.toContain('missense')
    const d = worksheetPrintExtras(delTask)
    expect(d.visualHtml).not.toContain('Veränderte Stelle')
  })
})
