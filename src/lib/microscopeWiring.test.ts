import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { microscopeTask } from '../curriculum/taskHelpers'
import { emptyInput } from '../curriculum/types'
import { TaskInteractive, initTaskInput } from '../components/TaskMedia'
import { formatExamAnswer } from '../components/ExamProtocolSheet'
import { examAnswerAttempted } from '../exam/examAnswerAttempted'
import { createEmptyDraft, draftToTask, exportGeneratorSnippet, validateDraft } from './taskAuthoring'
import { worksheetPrintExtras } from './worksheetPrint'

const text = { question: 'q', solution: 's', explanation: 'e' }
const partsTask = microscopeTask({ ...text, parts: ['okular', 'tubus', 'tisch', 'grobtrieb'], extraNames: ['Kondensor'] })
const chooseTask = microscopeTask({ ...text, mode: 'magnify', target: 400 })
const computeTask = microscopeTask({ ...text, mode: 'magnify', ask: 'compute', eyepiece: 10, objective: 40 })
const focusTask = microscopeTask({ ...text, mode: 'focus', specimen: 'elodea', objective: 40, focusAt: 52 })

import type { UserInput } from '../curriculum/types'
type Val = Extract<UserInput, { kind: 'microscope' }>
const blank = emptyInput('microscope') as Val
const html = (task = partsTask, value: Val = blank, extra: Record<string, unknown> = {}) =>
  renderToStaticMarkup(createElement(TaskInteractive, { task, value: value as never, onChange: () => {}, ...extra }))

describe('microscopeTask', () => {
  it('check / grade / sampleAnswer per mode', () => {
    for (const t of [partsTask, chooseTask, computeTask, focusTask]) {
      expect(t.check(t.sampleAnswer)).toBe(true)
      expect(t.grade!(t.sampleAnswer)).toMatchObject({ fraction: 1 })
      expect(t.check(emptyInput('microscope'))).toBe(false)
      expect(t.check({ kind: 'text', text: 'x' } as never)).toBe(false)
      expect(t.grade!({ kind: 'text', text: 'x' } as never)).toEqual({ fraction: 0 })
    }
    expect(partsTask.grade!({ ...blank, parts: { okular: 'okular', tubus: 'tisch' } })).toMatchObject({ fraction: 0.25, parts: [true, false, false, false] })
    expect(chooseTask.check({ ...blank, objective: 10 })).toBe(false)
    expect(chooseTask.check({ ...blank, objective: 40 })).toBe(true)
    expect(computeTask.check({ ...blank, total: '400-fach' })).toBe(true)
    expect(computeTask.grade!({ ...blank, total: '40' })).toMatchObject({ fraction: 0 })
    expect(focusTask.check({ ...blank, coarse: 50, fine: 0 })).toBe(false)
    expect(focusTask.check({ ...blank, coarse: 50, fine: 2 })).toBe(true)
  })
  it('the sample answer is the same value the check expects and never the neutral state', () => {
    for (const t of [partsTask, chooseTask, computeTask, focusTask]) expect(t.sampleAnswer).not.toEqual(blank)
  })
  it('the builder throws for unusable input', () => {
    expect(() => microscopeTask({ ...text, mode: 'focus', objective: 40, focusAt: 50 })).toThrow()
    expect(() => microscopeTask({ ...text, mode: 'magnify', target: 7 })).toThrow()
  })
  it('props never carry the sharp position or the correct names outside evalSpec', () => {
    const f = focusTask.interactive!.props
    const visible = JSON.stringify({ ...f, evalSpec: undefined })
    expect(visible).not.toContain('focusAt')
    expect(typeof f.blurFor).toBe('function')
  })
  it('the interactive props are plain data except blurFor (print / storage safe)', () => {
    const p = partsTask.interactive!.props
    expect(JSON.parse(JSON.stringify(p)).partIds).toEqual(['okular', 'tubus', 'tisch', 'grobtrieb'])
  })
})

describe('microscope start state and gate', () => {
  it('initTaskInput is the neutral state for every mode', () => {
    for (const t of [partsTask, chooseTask, computeTask, focusTask]) expect(initTaskInput(t)).toEqual({ kind: 'microscope', parts: {}, eyepiece: null, objective: null, total: '', coarse: null, fine: null })
    expect(emptyInput('microscope')).toEqual(initTaskInput(partsTask))
  })
  it('the start never marks anything or shows a name next to a number', () => {
    const h = html()
    expect(h).toContain('role="group"')
    expect(h).not.toContain('data-mark')
    expect(h).not.toContain('richtig:')
    expect(h).toContain('Name wählen')
    expect(h.match(/data-testid="mic-marker"/g)).toHaveLength(4)
    expect(h.match(/data-testid="mic-chip"/g)).toHaveLength(5)
  })
  it('exam / worksheet / locked without evaluation show no solution overlay', () => {
    const wrong = { ...blank, parts: { okular: 'tubus' } }
    for (const extra of [{}, { disabled: true }, { allAtOnce: true }, { showSolution: true }]) {
      const h = html(partsTask, wrong, extra)
      expect(h).not.toContain('data-mark')
      expect(h).not.toContain('mic-hints')
      expect(h).not.toContain('richtig:')
    }
  })
  it('only after evaluation (disabled + showSolution) marks, the right name and the hints are shown', () => {
    const wrong = { ...blank, parts: { okular: 'okular', tubus: 'tisch' } }
    const h = html(partsTask, wrong, { disabled: true, showSolution: true })
    expect(h).toContain('data-mark="right"')
    expect(h).toContain('data-mark="wrong"')
    expect(h).toContain('richtig: Tubus')
    expect(h).toContain('Nr. 2 ist Tubus, nicht Objekttisch.')
  })
  it('magnify: the target is shown, the product only after evaluation', () => {
    const v = { ...blank, objective: 10 }
    const live = html(chooseTask, v)
    expect(live).toContain('400-fach')
    expect(live).not.toContain('= 100')
    expect(live).not.toContain('mic-result')
    const done = html(chooseTask, v, { disabled: true, showSolution: true })
    expect(done).toContain('10 × 10 = 100')
    expect(done).toContain('data-mark="wrong"')
    expect(html(computeTask, { ...blank, total: '400' }, { disabled: true, showSolution: true })).toContain('data-mark="right"')
    expect(html(computeTask, blank)).not.toContain('10 × 40 = 400')
    expect(html(computeTask, blank)).toContain('Okular 10× · Objektiv 40×')
  })
  it('focus: the start view is blurred, sharp knobs give no blur, the sharp position is not in the markup before the check', () => {
    const start = html(focusTask, blank)
    expect(start).toMatch(/data-sigma="10"/)
    expect(start).toContain('feGaussianBlur')
    const sharp = html(focusTask, { ...blank, coarse: 50, fine: 2 })
    expect(sharp).toContain('data-sigma="0"')
    expect(sharp).not.toContain('filter="url(')
    expect(sharp).not.toContain('mic-result')
    expect(sharp).not.toContain('focusAt')
    const checked = html(focusTask, { ...blank, coarse: 50, fine: 2 }, { disabled: true, showSolution: true })
    expect(checked).toContain('Das Bild ist scharf.')
  })
})

describe('microscope exam protocol and attempted', () => {
  it('lists names, lenses, total or knobs; dash when untouched', () => {
    expect(formatExamAnswer(blank, partsTask)).toBe('—')
    expect(formatExamAnswer({ ...blank, parts: { tubus: 'okular' } }, partsTask)).toBe('2 = Okular')
    expect(formatExamAnswer({ ...blank, objective: 40 }, chooseTask)).toBe('Objektiv 40×')
    expect(formatExamAnswer({ ...blank, total: '400' }, computeTask)).toBe('Gesamtvergrößerung: 400')
    expect(formatExamAnswer({ ...blank, coarse: 50, fine: 2 }, focusTask)).toBe('Grobtrieb 50 · Feintrieb +2')
  })
  it('untouched is not attempted', () => {
    expect(examAnswerAttempted(partsTask, blank)).toBe(false)
    expect(examAnswerAttempted(partsTask, { ...blank, parts: { okular: 'okular' } })).toBe(true)
    expect(examAnswerAttempted(focusTask, { ...blank, coarse: 0 })).toBe(true)
  })
})

const draftWith = (props: Record<string, unknown>) => {
  const d = createEmptyDraft('entwickler')
  d.element = { type: 'microscope', props }
  d.task = { ...d.task, question: 'Beschrifte das Mikroskop.', solution: 'siehe Zeichnung', explanation: 'Okular oben.' }
  return d
}

describe('microscope authoring', () => {
  it('the default draft validates, builds and exports a snippet per mode', () => {
    const d = draftWith({ mode: 'parts', parts: 'Okular, Tubus, Spiegel', extraNames: 'Kondensor' })
    expect(validateDraft(d).filter((e) => /Mikroskop/.test(e))).toEqual([])
    const t = draftToTask(d)
    expect(t.interactive?.type).toBe('microscope')
    expect(t.check(t.sampleAnswer)).toBe(true)
    const snip = exportGeneratorSnippet(d)
    expect(snip).toContain('microscopeTask({')
    expect(snip).toContain('"licht"')
    expect(snip).toContain('extraNames: ["Kondensor"]')
    expect(snip).not.toContain('mode:')
  })
  it('exports every non-default prop (magnify, focus)', () => {
    const m = exportGeneratorSnippet(draftWith({ mode: 'magnify', ask: 'compute', eyepieces: '10, 15', objectives: '4, 10, 40', eyepiece: 15, objective: 10 }))
    for (const part of ["mode: \"magnify\"", "ask: 'compute'", 'eyepieces: [10,15]', 'eyepiece: 15', 'objective: 10']) expect(m).toContain(part)
    const c = exportGeneratorSnippet(draftWith({ mode: 'magnify', target: 400 }))
    expect(c).toContain('target: 400')
    expect(c).not.toContain('eyepieces')
    const f = exportGeneratorSnippet(draftWith({ mode: 'focus', specimen: 'wangenzellen', objective: 40, eyepiece: 15, focusAt: 52 }))
    for (const part of ['mode: "focus"', 'specimen: "wangenzellen"', 'objective: 40', 'eyepiece: 15', 'focusAt: 52']) expect(f).toContain(part)
  })
  it('reports errors for bad input', () => {
    expect(validateDraft(draftWith({ mode: 'parts', parts: 'Okular, Kondensor' })).some((e) => /Mikroskop/.test(e))).toBe(true)
    expect(validateDraft(draftWith({ mode: 'magnify', target: 7 })).some((e) => /Mikroskop/.test(e))).toBe(true)
    expect(validateDraft(draftWith({ mode: 'focus', objective: 40, focusAt: 50 })).some((e) => /Mikroskop/.test(e))).toBe(true)
  })
})

describe('microscope worksheet print', () => {
  it('parts: blank numbered drawing, name bank, blank lines, no names next to numbers', () => {
    const x = worksheetPrintExtras(partsTask)
    expect(x.visualHtml).toContain('<svg')
    expect(x.visualHtml).toContain('Kondensor')
    expect(x.visualHtml).toContain('4 ____')
    expect(x.paperHint).toMatch(/Nummer/)
  })
  it('magnify: choose prints the target and a blank table, compute the given pair with an empty cell', () => {
    expect(worksheetPrintExtras(chooseTask).visualHtml).toContain('400-fach')
    expect(worksheetPrintExtras(chooseTask).visualHtml).toContain('<table')
    const c = worksheetPrintExtras(computeTask)
    expect(c.visualHtml).toContain('10×')
    expect(c.visualHtml).toContain('40×')
    expect(c.visualHtml).not.toContain('>400<')
    expect(c.paperHint).toMatch(/Gesamtvergrößerung/)
  })
  it('focus: a paper prompt and a blank line, no sharp position', () => {
    const f = worksheetPrintExtras(focusTask)
    expect(f.paperHint).toMatch(/Grob- und Feintrieb/)
    expect(f.answerBlank).toMatch(/Ablauf/)
    expect(JSON.stringify(f)).not.toContain('focusAt')
  })
})
