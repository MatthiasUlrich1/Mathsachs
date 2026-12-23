import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { historyMapTask } from '../curriculum/taskHelpers'
import { emptyInput } from '../curriculum/types'
import { TaskInteractive, initTaskInput } from '../components/TaskMedia'
import { formatExamAnswer } from '../components/ExamProtocolSheet'
import { examAnswerAttempted } from '../exam/examAnswerAttempted'
import { createEmptyDraft, draftToTask, exportGeneratorSnippet, validateDraft } from './taskAuthoring'
import { worksheetPrintExtras } from './worksheetPrint'

const task = historyMapTask({
  mode: 'color',
  map: 'europa-1914',
  question: 'q',
  categories: ['Mittelmächte', 'Entente'],
  answers: { Mittelmächte: ['deutschland', 'oesterreich-ungarn'], Entente: ['frankreich', 'russland'] },
  solution: 's',
  explanation: 'e',
})
const wrong = { kind: 'historyMap' as const, selected: [], colors: { frankreich: 'c1' }, route: [] }
const html = (extra: Record<string, unknown>) => renderToStaticMarkup(createElement(TaskInteractive, { task, value: wrong, onChange: () => {}, ...extra }))

describe('history map start state and gate', () => {
  it('initTaskInput is the neutral, untouched state', () => {
    const blank = { kind: 'historyMap', selected: [], colors: {}, route: [] }
    expect(initTaskInput(task)).toEqual(blank)
    expect(emptyInput('historyMap')).toEqual(blank)
    expect(examAnswerAttempted(task, initTaskInput(task))).toBe(false)
    expect(examAnswerAttempted(task, wrong)).toBe(true)
  })
  it('no names or solution in the DOM before evaluation', () => {
    for (const extra of [{}, { disabled: true }, { allAtOnce: true }, { showSolution: true }]) {
      const h = html(extra)
      expect(h).toContain('vereinfachte Karte')
      expect(h).toContain('Stand:')
      for (const s of ['Frankreich', 'Russland', 'richtig', 'hm-hints', 'is-missed']) expect(h).not.toContain(s)
    }
  })
  it('after evaluation the right categories and names are shown', () => {
    const h = html({ disabled: true, showSolution: true })
    expect(h).toContain('Frankreich')
    expect(h).toContain('B Entente')
    expect(h).toContain('is-wrong')
    expect(h).toContain('hm-hints')
  })
})

describe('history map exam protocol and print', () => {
  it('lists what was marked', () => {
    expect(formatExamAnswer(emptyInput('historyMap'), task)).toBe('—')
    expect(formatExamAnswer(wrong, task)).toBe('Frankreich: Mittelmächte')
  })
  it('prints a map to solve on paper', () => {
    const x = worksheetPrintExtras(task)
    expect(x.visualHtml).toContain('<svg')
    expect(x.visualHtml).toContain('A = Mittelmächte')
    expect(x.visualHtml).not.toContain('Frankreich')
    expect(x.paperHint).toMatch(/Kennbuchstaben/)
  })
})

const draftWith = (props: Record<string, unknown>) => {
  const d = createEmptyDraft('entwickler')
  d.element = { type: 'historyMap', props }
  d.task = { ...d.task, question: 'Bearbeite die Karte.', solution: 's', explanation: 'e' }
  return d
}
const errors = (props: Record<string, unknown>) => validateDraft(draftWith(props)).filter((e) => /Geschichtskarte/.test(e))

describe('history map authoring', () => {
  it.each([
    ['select', { mode: 'select', map: 'sachsen', places: 'dresden, leipzig, meissen, chemnitz, torgau, zwickau', targets: 'dresden, meissen' }],
    ['color', { mode: 'color', map: 'europa-1914', categories: 'Mittelmächte: deutschland, oesterreich-ungarn\nEntente: frankreich, russland' }],
    ['route', { mode: 'route', map: 'mittelmeer', places: 'carthagonova, sagunt, massilia, cannae', route: 'carthagonova, massilia, cannae' }],
    ['compare', { mode: 'compare', before: 'europa-1914', map: 'europa-1929', targets: 'polen, tschechoslowakei' }],
  ])('%s: validates, builds and exports', (mode, props) => {
    expect(errors(props)).toEqual([])
    const t = draftToTask(draftWith(props))
    expect(t.check(t.sampleAnswer)).toBe(true)
    const s = exportGeneratorSnippet(draftWith(props))
    expect(s).toContain('historyMapTask({')
    expect(s).toContain(`mode: '${mode}'`)
  })
  it('reports errors', () => {
    expect(errors({ mode: 'select', map: 'sachsen', places: 'dresden, leipzig, torgau', targets: '' })).toHaveLength(1)
    expect(errors({ mode: 'color', map: 'europa-1914', categories: 'A: deutschland\nB:' })).toHaveLength(1)
  })
})
