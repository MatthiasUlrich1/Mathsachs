import { describe, expect, it } from 'vitest'
import { examAnswerAttempted } from '../exam/examAnswerAttempted'
import { ALBINISMUS } from '../lib/pedigreeExamples'
import { worksheetPrintExtras } from '../lib/worksheetPrint'
import { createEmptyDraft, draftToTask, exportGeneratorSnippet, validateDraft, type DraftAuthoringTask } from '../lib/taskAuthoring'
import { pedigreeTask } from './taskHelpers'
import { emptyInput } from './types'
import type { UserInput } from './types'

const task = () =>
  pedigreeTask({ question: 'q', persons: ALBINISMUS, inheritance: 'ar', ask: ['mode', 'genotypes'], askPersons: ['II-2'], reason: true, trait: 'Albinismus', solution: 's', explanation: 'e' })

describe('pedigree wiring', () => {
  it('exam: untouched is not attempted, any entry is', () => {
    const t = task()
    expect(examAnswerAttempted(t, { kind: 'pedigree', mode: null, marked: [], genotypes: {} })).toBe(false)
    expect(examAnswerAttempted(t, { kind: 'pedigree', mode: 'ar', marked: [], genotypes: {} })).toBe(true)
    expect(examAnswerAttempted(t, { kind: 'pedigree', mode: null, marked: ['I-1'], genotypes: {} })).toBe(true)
    expect(examAnswerAttempted(t, { kind: 'pedigree', mode: null, marked: [], genotypes: { 'II-2': ['Aa'] } })).toBe(true)
  })
  it('empty input of the kind is the untouched state', () => {
    expect(emptyInput('pedigree')).toEqual({ kind: 'pedigree', mode: null, marked: [], genotypes: {} } as UserInput)
  })
  it('worksheet: empty pedigree with tick boxes and a blank for the genotype, no solution', () => {
    const e = worksheetPrintExtras(task())
    expect(e.visualHtml).toContain('<svg')
    expect(e.visualHtml).toContain('☐ autosomal-rezessiv')
    expect(e.visualHtml).toContain('Genotyp von II-2: ___')
    expect(e.visualHtml).not.toMatch(/Aa|AA|aa/)
    expect(e.paperHint).toMatch(/Erbgang/)
  })
})

describe('pedigree authoring', () => {
  const draftOf = (props: Record<string, unknown>): DraftAuthoringTask => ({
    ...createEmptyDraft('entwickler'),
    target: { packId: 'p', gradeId: 'g', areaId: 'a', topicId: 't', topicTitle: 'T' },
    task: { question: 'Bestimme den Erbgang.', unit: '', solution: 'autosomal-rezessiv', explanation: 'Erklärung.', hint: '' },
    element: { type: 'pedigree', props },
  }) as DraftAuthoringTask
  const props = {
    persons: 'I-1 | m | nein\nI-2 | w | nein\nII-1 | w | ja | I-1 | I-2\nII-2 | m | nein | I-1 | I-2',
    partners: '',
    inheritance: 'ar',
    askKind: 'mode',
    askPersons: '',
    reason: false,
    trait: 'Albinismus',
  }
  it('builds, validates and exports a snippet', () => {
    const d = draftOf(props)
    expect(validateDraft(d)).toEqual([])
    const t = draftToTask(d)
    expect(t.interactive?.type).toBe('pedigree')
    expect(t.check(t.sampleAnswer)).toBe(true)
    const code = exportGeneratorSnippet(d)
    expect(code).toContain('pedigreeTask({')
    expect(code).toContain('inheritance: "ar",')
    expect(code).toContain('ask: ["mode"],')
    expect(code).toContain('trait: "Albinismus",')
  })
  it('rejects a pedigree that contradicts the mode, is ambiguous or malformed', () => {
    expect(validateDraft(draftOf({ ...props, inheritance: 'ad' })).join(' ')).toMatch(/Stammbaum/)
    expect(validateDraft(draftOf({ ...props, persons: 'I-1 | x | nein' })).join(' ')).toMatch(/Geschlecht/)
    expect(validateDraft(draftOf({ ...props, askKind: 'genotypes', askPersons: '' })).length).toBeGreaterThan(0)
  })
  it('genotype questions export askPersons and reason', () => {
    const d = draftOf({ ...props, askKind: 'both', askPersons: 'II-2', reason: true })
    expect(validateDraft(d)).toEqual([])
    const code = exportGeneratorSnippet(d)
    expect(code).toContain('askPersons: ["II-2"],')
    expect(code).toContain('reason: true,')
  })
})
