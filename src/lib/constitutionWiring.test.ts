import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { constitutionTask } from '../curriculum/taskHelpers'
import { emptyInput } from '../curriculum/types'
import { TaskInteractive, initTaskInput } from '../components/TaskMedia'
import { formatExamAnswer } from '../components/ExamProtocolSheet'
import { examAnswerAttempted } from '../exam/examAnswerAttempted'
import { createEmptyDraft, draftToTask, exportGeneratorSnippet, validateDraft } from './taskAuthoring'
import { worksheetPrintExtras } from './worksheetPrint'
import { weimar } from './constitutionFixtures'

const task = constitutionTask({ mode: 'place', scheme: weimar, distractors: ['Kaiser'], question: 'q', solution: 's', explanation: 'e' })
const blank = { kind: 'constitution' as const, placed: {}, arrows: [], classes: {}, marked: [] }
const chips = task.interactive!.props.chips as Array<{ id: string; text: string }>
const wrong = { ...blank, placed: { b1: chips.find((c) => c.text === 'Kaiser')!.id } }
const html = (extra: Record<string, unknown>) => renderToStaticMarkup(createElement(TaskInteractive, { task, value: wrong, onChange: () => {}, ...extra }))

describe('constitution scheme start state and gate', () => {
  it('initTaskInput is the neutral, untouched state', () => {
    expect(initTaskInput(task)).toEqual(blank)
    expect(emptyInput('constitution')).toEqual(blank)
    expect(examAnswerAttempted(task, initTaskInput(task))).toBe(false)
    expect(examAnswerAttempted(task, wrong)).toBe(true)
  })
  it('no solution in the DOM before evaluation', () => {
    for (const extra of [{}, { disabled: true }, { allAtOnce: true }, { showSolution: true }]) {
      const h = html(extra)
      expect(h).toContain('vereinfachtes Schema')
      for (const s of ['richtig', 'cs-hints', 'is-missed', 'Kasten 1: ']) expect(h).not.toContain(s)
    }
  })
  it('after evaluation the right names are shown', () => {
    const h = html({ disabled: true, showSolution: true })
    expect(h).toContain('is-wrong')
    expect(h).toContain('cs-hints')
    expect(h).toContain('Reichspräsident')
  })
})

describe('constitution scheme exam protocol and print', () => {
  it('lists what was placed', () => {
    expect(formatExamAnswer(emptyInput('constitution'), task)).toBe('—')
    expect(formatExamAnswer(wrong, task)).toBe('Kasten 1: Kaiser')
  })
  it('prints a scheme to solve on paper', () => {
    const x = worksheetPrintExtras(task)
    expect(x.visualHtml).toContain('<svg')
    expect(x.visualHtml).toContain('Zur Wahl:')
    // the names appear only in the word bank, never inside the drawing
    expect(x.visualHtml!.slice(x.visualHtml!.indexOf('<svg'), x.visualHtml!.indexOf('</svg>'))).not.toContain('Reichstag')
    expect(x.paperHint).toMatch(/leeren Kasten/)
  })
})

const boxes = 'senat | Senat | 0 | 1\nkonsuln | 2 Konsuln | 1 | 0\ntribunen | Volks-/tribunen | 1 | 2\nvolk | Volks-/versammlungen | 2 | 1 | 1 | Gruppe'
const relations = 'volk > konsuln | wählt | fehlt\nvolk > tribunen | wählt\nsenat > konsuln | beraet'
const common = { title: 'Rom', year: 'um 200 v. Chr.', boxes, relations }
const draftWith = (props: Record<string, unknown>) => {
  const d = createEmptyDraft('entwickler')
  d.element = { type: 'constitution', props }
  d.task = { ...d.task, question: 'Bearbeite das Schema.', solution: 's', explanation: 'e' }
  return d
}
const errors = (props: Record<string, unknown>) => validateDraft(draftWith(props)).filter((e) => /Verfassungsschema/.test(e))

describe('constitution scheme authoring', () => {
  it.each([
    ['place', { mode: 'place', ...common, distractors: 'König' }],
    ['arrows', { mode: 'arrows', ...common, kinds: 'wählt, ernennt' }],
    ['classify', { mode: 'classify', ...common, categories: 'Amt, Rat', answers: 'konsuln = Amt\nsenat = Rat' }],
    ['compare', { mode: 'compare', ...common, titleBefore: 'Früh', yearBefore: 'um 500 v. Chr.', boxesBefore: boxes, relationsBefore: '', targets: 'tribunen' }],
  ])('%s: validates, builds and exports', (mode, props) => {
    expect(errors(props)).toEqual([])
    const t = draftToTask(draftWith(props))
    expect(t.check(t.sampleAnswer)).toBe(true)
    const s = exportGeneratorSnippet(draftWith(props))
    expect(s).toContain('constitutionTask({')
    expect(s).toContain(`mode: '${mode}'`)
  })
  it('reports errors', () => {
    expect(errors({ mode: 'place', ...common, boxes: 'a | A | 0 | 0' })).toHaveLength(1)
    expect(errors({ mode: 'arrows', ...common, relations: 'volk > konsuln | wählt' })).toHaveLength(1)
  })
})
