import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { foodWebTask } from '../curriculum/taskHelpers'
import { emptyInput } from '../curriculum/types'
import { TaskInteractive, initTaskInput } from '../components/TaskMedia'
import { formatExamAnswer } from '../components/ExamProtocolSheet'
import { createEmptyDraft, draftToTask, exportGeneratorSnippet, validateDraft } from './taskAuthoring'
import { worksheetPrintExtras } from './worksheetPrint'

const task = foodWebTask({
  question: 'q',
  variant: 'chain',
  nodes: [{ id: 'gras', label: 'Gras' }, { id: 'heu', label: 'Heuschrecke' }, { id: 'frosch', label: 'Frosch' }],
  roles: { gras: 'producer', heu: 'consumer1', frosch: 'consumer2' },
  solution: 's',
  explanation: 'e',
})
const wrong = { kind: 'foodWeb' as const, edges: [['heu', 'gras']] as Array<[string, string]>, roles: { gras: 'consumer1' } }
const html = (extra: Record<string, unknown>) => renderToStaticMarkup(createElement(TaskInteractive, { task, value: wrong, onChange: () => {}, ...extra }))

describe('foodWeb start state and gate', () => {
  it('initTaskInput is the neutral state', () => {
    expect(initTaskInput(task)).toEqual({ kind: 'foodWeb', edges: [], roles: {} })
    expect(emptyInput('foodWeb')).toEqual({ kind: 'foodWeb', edges: [], roles: {} })
  })
  it('exam / worksheet / locked without evaluation show no solution overlay', () => {
    for (const extra of [{}, { disabled: true }, { allAtOnce: true }]) {
      const h = html(extra)
      expect(h).not.toContain('fw-edge-missing')
      expect(h).not.toContain('richtig:')
      expect(h).not.toContain('fw-hints')
    }
  })
  it('only after evaluation (disabled + showSolution) the overlay is shown', () => {
    const h = html({ disabled: true, showSolution: true })
    expect(h).toContain('fw-edge-missing')
    expect(h).toContain('richtig: Produzent')
    expect(html({ showSolution: true })).not.toContain('fw-edge-missing')
  })
})

describe('foodWeb exam protocol', () => {
  it('lists arrows and roles with names, dash when untouched', () => {
    expect(formatExamAnswer(emptyInput('foodWeb'), task)).toBe('—')
    expect(formatExamAnswer({ kind: 'foodWeb', edges: [['gras', 'heu']], roles: { gras: 'producer' } }, task)).toBe('Pfeile: Gras → Heuschrecke | Rollen: Gras = Produzent')
  })
})

const draftWith = (props: Record<string, unknown>) => {
  const d = createEmptyDraft('entwickler')
  d.element = { type: 'foodWeb', props }
  d.task = { ...d.task, question: 'Zeichne die Nahrungskette.', solution: 'Gras → Heuschrecke → Frosch', explanation: 'Pfeil zum Fresser.' }
  return d
}
const chainProps = { variant: 'chain', nodes: 'Gras\nHeuschrecke\nFrosch', edges: '', optionalEdges: '', givenEdges: '', roles: '' }

describe('foodWeb authoring', () => {
  it('validates, builds a chain from names and exports a snippet', () => {
    const d = draftWith(chainProps)
    expect(validateDraft(d).filter((e) => /Nahrungsnetz/.test(e))).toEqual([])
    const t = draftToTask(d)
    expect(t.interactive?.type).toBe('foodWeb')
    expect(t.check(t.sampleAnswer)).toBe(true)
    const snippet = exportGeneratorSnippet(d)
    expect(snippet).toContain('foodWebTask({')
    expect(snippet).toContain("variant: 'chain'")
    expect(snippet).toContain('"label":"Heuschrecke"')
  })
  it('web with arrows, optional arrows, given arrows and roles; every non-default prop is exported', () => {
    const d = draftWith({
      variant: 'web',
      nodes: 'Gras | 0\nHase | 1 | 1\nFuchs | 2',
      edges: 'Gras > Hase\nHase > Fuchs',
      optionalEdges: 'Gras > Fuchs',
      givenEdges: 'Hase > Fuchs',
      roles: 'Gras = Produzent\nHase = Konsument 1\nFuchs = K2',
    })
    // Hare in row 1 with an explicit column but others automatic: mixed rows are fine because each row is its own.
    expect(validateDraft(d).filter((e) => /Nahrungsnetz/.test(e))).toEqual([])
    const t = draftToTask(d)
    expect(t.check(t.sampleAnswer)).toBe(true)
    const snippet = exportGeneratorSnippet(d)
    for (const part of ['edges:', 'optionalEdges:', 'givenEdges:', 'roles:', 'consumer2']) expect(snippet).toContain(part)
  })
  it('reports errors for bad input', () => {
    expect(validateDraft(draftWith({ ...chainProps, nodes: 'Gras' })).some((e) => /Nahrungsnetz/.test(e))).toBe(true)
    expect(validateDraft(draftWith({ ...chainProps, edges: 'Gras > Wolf' })).some((e) => /Unbekanntes Lebewesen/.test(e))).toBe(true)
    expect(validateDraft(draftWith({ ...chainProps, roles: 'Gras = Pilz' })).some((e) => /unbekannt/.test(e))).toBe(true)
  })
})

describe('foodWeb worksheet print', () => {
  it('prints the cards, no solution arrows, a direction hint and the role options', () => {
    const extras = worksheetPrintExtras(task)
    expect(extras.visualHtml).toContain('Heuschrecke')
    expect(extras.visualHtml).not.toContain('<polygon')
    expect(extras.paperHint).toMatch(/vom Gefressenen zum Fresser/)
    expect(extras.paperHint).toMatch(/Rolle/)
    expect(extras.answerBlank).toBe('')
  })
  it('prints fixed arrows of the task', () => {
    const t = foodWebTask({
      question: 'q',
      variant: 'chain',
      nodes: [{ id: 'a', label: 'A' }, { id: 'b', label: 'B' }, { id: 'c', label: 'C' }],
      givenEdges: [['a', 'b']],
      solution: 's',
      explanation: 'e',
    })
    expect(worksheetPrintExtras(t).visualHtml).toContain('<polygon')
  })
})
