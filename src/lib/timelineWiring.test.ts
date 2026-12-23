import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { timelineTask } from '../curriculum/taskHelpers'
import { emptyInput } from '../curriculum/types'
import { TaskInteractive, initTaskInput } from '../components/TaskMedia'
import { formatExamAnswer } from '../components/ExamProtocolSheet'
import { createEmptyDraft, draftToTask, exportGeneratorSnippet, validateDraft } from './taskAuthoring'
import { worksheetPrintExtras } from './worksheetPrint'

const task = timelineTask({
  mode: 'place',
  question: 'q',
  axis: { min: 1400, max: 1600, step: 1, tickStep: 50 },
  events: [
    { label: 'Konstantinopel', year: 1453 },
    { label: 'Amerika', year: 1492 },
    { label: 'Thesen', year: 1517 },
  ],
  solution: 's',
  explanation: 'e',
})
const wrong = { kind: 'timeline' as const, positions: { e1: 1410 }, span: [null, null] as [null, null], duration: '' }
const html = (extra: Record<string, unknown>) => renderToStaticMarkup(createElement(TaskInteractive, { task, value: wrong, onChange: () => {}, ...extra }))

describe('timeline start state and gate', () => {
  it('initTaskInput is the neutral state', () => {
    const blank = { kind: 'timeline', positions: {}, span: [null, null], duration: '' }
    expect(initTaskInput(task)).toEqual(blank)
    expect(emptyInput('timeline')).toEqual(blank)
  })
  it('no solution year in the DOM before evaluation', () => {
    for (const extra of [{}, { disabled: true }, { allAtOnce: true }, { showSolution: true }]) {
      const h = html(extra)
      for (const y of ['1453', '1492', '1517']) expect(h).not.toContain(y)
      expect(h).not.toContain('tl-target')
      expect(h).not.toContain('tl-hints')
    }
  })
  it('after evaluation the right years are shown', () => {
    const h = html({ disabled: true, showSolution: true })
    expect(h).toContain('richtig: ')
    expect(h).toContain('richtig: 1492')
    expect(h).toContain('tl-target')
  })
})

describe('timeline exam protocol and print', () => {
  it('lists cards with their years', () => {
    expect(formatExamAnswer(emptyInput('timeline'), task)).toBe('—')
    const name = (task.interactive!.props.cards as Array<{ id: string; label: string }>)[0]!.label
    expect(formatExamAnswer(wrong, task)).toBe(`${name}: 1410`)
  })
  it('prints an axis to solve on paper', () => {
    const x = worksheetPrintExtras(task)
    expect(x.visualHtml).toContain('<svg')
    expect(x.visualHtml).toContain('Amerika')
    expect(x.visualHtml).not.toContain('1492')
    expect(x.paperHint).toMatch(/Zeitstrahl/)
    expect(x.answerBlank).toBe('')
  })
})

const draftWith = (props: Record<string, unknown>) => {
  const d = createEmptyDraft('entwickler')
  d.element = { type: 'timeline', props }
  d.task = { ...d.task, question: 'Lege auf den Zeitstrahl.', solution: 's', explanation: 'e' }
  return d
}
const base = { min: '800 v. Chr.', max: '600', step: 1, tickStep: 200 }

describe('timeline authoring', () => {
  it('place: validates, builds and exports', () => {
    const d = draftWith({ ...base, mode: 'place', events: 'Caesar | 44 v. Chr. | 10\nAlexander | -334\nWestrom endet | 476' })
    expect(validateDraft(d).filter((e) => /Zeitstrahl/.test(e))).toEqual([])
    const t = draftToTask(d)
    expect(t.check(t.sampleAnswer)).toBe(true)
    const s = exportGeneratorSnippet(d)
    for (const part of ['timelineTask({', "mode: 'place'", '"year":-44', '"tolerance":10', '"min":-800', '"tickStep":200']) expect(s).toContain(part)
  })
  it('span and duration: every non-default prop is exported', () => {
    const span = exportGeneratorSnippet(draftWith({ ...base, mode: 'span', from: '27 v. Chr.', to: '14', tolerance: '2' }))
    for (const part of ["mode: 'span'", 'from: -27', 'to: 14', 'tolerance: 2']) expect(span).toContain(part)
    const d = draftWith({ ...base, mode: 'duration', from: '-753', to: '476', label: 'Rom' })
    expect(exportGeneratorSnippet(d)).toContain('label: "Rom"')
    const t = draftToTask(d)
    expect(t.check(t.sampleAnswer)).toBe(true)
  })
  it('reports errors', () => {
    expect(validateDraft(draftWith({ ...base, mode: 'span', from: '', to: '14' })).some((e) => /Zeitstrahl/.test(e))).toBe(true)
    expect(validateDraft(draftWith({ ...base, mode: 'place', events: 'A | 1' })).some((e) => /Zeitstrahl/.test(e))).toBe(true)
  })
})

describe('timeline with dates', () => {
  const props = { unit: 'date', dateStep: 'day', min: '20.06.1914', max: '10.08.1914' }
  it('authoring place / duration, protocol, print', () => {
    const d = draftWith({ ...props, mode: 'place', events: 'Attentat | 28.06.1914\nUltimatum | 23.07.1914 | 2\nMobilmachung | 1914-08-01' })
    expect(validateDraft(d).filter((e) => /Zeitstrahl/.test(e))).toEqual([])
    const t = draftToTask(d)
    expect(t.check(t.sampleAnswer)).toBe(true)
    expect(formatExamAnswer(t.sampleAnswer, t)).toContain('Attentat: 28. Juni 1914')
    const snippet = exportGeneratorSnippet(d)
    for (const part of ['"unit":"date"', '"date":"1914-06-28"', '"tolerance":2']) expect(snippet).toContain(part)
    const du = draftWith({ ...props, mode: 'duration', from: '28.06.1914', to: '01.08.1914' })
    expect(exportGeneratorSnippet(du)).toContain('from: "1914-06-28"')
    expect(worksheetPrintExtras(draftToTask(du)).answerBlank).toBe('Dauer: ______ Tage')
    const h = renderToStaticMarkup(createElement(TaskInteractive, { task: t, value: emptyInput('timeline'), onChange: () => {} }))
    expect(h).toContain('Zeitstrahl von 20. Juni 1914 bis 10. August 1914')
    expect(h).not.toContain('28. Juni')
  })
})
