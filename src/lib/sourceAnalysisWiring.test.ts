import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { sourceAnalysisTask } from '../curriculum/taskHelpers'
import { emptyInput, type Task, type UserInput } from '../curriculum/types'
import { TaskInteractive, initTaskInput } from '../components/TaskMedia'
import { formatExamAnswer } from '../components/ExamProtocolSheet'
import { examAnswerAttempted } from '../exam/examAnswerAttempted'
import { createEmptyDraft, draftToTask, exportGeneratorSnippet, validateDraft } from './taskAuthoring'
import { worksheetPrintExtras } from './worksheetPrint'
import { evidenceFixture, imageFixture, textFixture } from './sourceAnalysisFixtures'

const blank = { kind: 'sourceAnalysis' as const, marks: {}, links: {} }
const html = (task: Task, value: UserInput, extra: Record<string, unknown> = {}) =>
  renderToStaticMarkup(createElement(TaskInteractive, { task, value, onChange: () => {}, ...extra }))
const tasks = [textFixture, evidenceFixture, imageFixture].map((f) => sourceAnalysisTask(f))

describe('start state and solution gate', () => {
  it('initTaskInput is the neutral state and counts as not attempted', () => {
    for (const t of tasks) {
      expect(initTaskInput(t)).toEqual(blank)
      expect(examAnswerAttempted(t, blank)).toBe(false)
      expect(examAnswerAttempted(t, t.sampleAnswer)).toBe(true)
      expect(t.check(blank)).toBe(false)
    }
    expect(emptyInput('sourceAnalysis')).toEqual(blank)
  })
  it('the DOM does not depend on the solution before evaluation', () => {
    for (const t of tasks) {
      for (const extra of [{}, { disabled: true }, { showSolution: true }]) {
        const h = html(t, blank, extra)
        for (const word of ['richtig', 'fehlt:', 'is-right', 'is-marked', 'is-linked', 'sa-result']) expect(h).not.toContain(word)
      }
    }
  })
  it('after evaluation the solution is shown', () => {
    for (const t of tasks) expect(html(t, blank, { disabled: true, showSolution: true })).toMatch(/fehlt:|✗ richtig:/)
  })
  it('shows kind notes, numbers and no colour-only marks', () => {
    const h = html(tasks[0]!, tasks[0]!.sampleAnswer)
    expect(h).toContain('erfundener Beispieltext')
    expect(h).toContain('▲')
    expect(h).toContain('sa__underline')
    const translated = sourceAnalysisTask({ ...textFixture, source: { ...textFixture.source, kind: 'translation' } })
    expect(html(translated, blank)).toContain('übersetzt')
  })
})

describe('protocol and print', () => {
  it('summaries', () => {
    expect(formatExamAnswer(blank, tasks[0])).toBe('—')
    expect(formatExamAnswer({ ...blank, marks: { s3: 'c2' } }, tasks[0])).toBe('Abschnitt 3: Wertung')
    expect(formatExamAnswer({ ...blank, links: { p1: 'm1' } }, tasks[2])).toMatch(/^1: \S/)
  })
  it('paper versions are solvable and hold no solution', () => {
    const [a, b, c] = tasks.map((t) => worksheetPrintExtras(t))
    expect(a!.visualHtml).toContain('[6]')
    expect(a!.paperHint).toContain('▲ Tatsachenbehauptung')
    expect(a!.visualHtml).toContain('erfundener Beispieltext')
    expect(b!.visualHtml).toContain('Quelle B')
    expect(b!.answerBlank).toMatch(/Abschnitt/)
    expect(c!.visualHtml).toContain('<img')
    expect(c!.visualHtml).toContain('src="./history/beispiel.svg"')
    expect(c!.visualHtml).toContain('Punkt 1 (Figur oben links): ______')
  })
})

const draftWith = (props: Record<string, unknown>) => {
  const d = createEmptyDraft('entwickler')
  d.element = { type: 'sourceAnalysis', props }
  d.task = { ...d.task, question: 'Untersuche die Quelle.', solution: 's', explanation: 'e' }
  return d
}
const src = { author: 'TaskTrophy', title: 'T', year: '2026', reference: 'selbst verfasst', kind: 'example' }

describe('authoring', () => {
  const drafts = {
    text: { mode: 'text', ...src, context: 'Zeile', categories: 'Tatsache\nWertung', segments: 'a | Tatsache\nb | Wertung\nc' },
    evidence: {
      mode: 'evidence', ...src, statement: 'S', segments: 'a | x\nb', segments2: 'c\nd',
      author2: 'B', title2: 'T2', year2: '2025', reference2: 'r', kind2: 'translation',
    },
    image: {
      mode: 'image', ...src, imageSrc: '/history/x.jpg', imageAlt: 'Figuren auf einem Platz', imageCredit: 'CC0', imageWidth: '800', imageHeight: '600',
      points: '20 | 30 | eins\n70 | 60 | zwei', distractors: 'drei',
    },
  }
  it('validates, builds and exports every non-default prop', () => {
    const expected = {
      text: ["mode: 'text'", 'context: "Zeile"', 'categories:', '"category":"Wertung"', '"kind":"example"'],
      evidence: ["mode: 'evidence'", 'statement: "S"', 'second:', '"kind":"translation"', '"evidence":true'],
      image: ["mode: 'image'", '"src":"/history/x.jpg"', '"width":800', 'points:', 'distractors:'],
    }
    for (const [mode, props] of Object.entries(drafts)) {
      const d = draftWith(props)
      expect(validateDraft(d).filter((e) => /Quellenwerkstatt/.test(e))).toEqual([])
      const t = draftToTask(d)
      expect(t.check(t.sampleAnswer)).toBe(true)
      const snippet = exportGeneratorSnippet(d)
      for (const part of ['sourceAnalysisTask({', ...expected[mode as keyof typeof expected]]) expect(snippet).toContain(part)
    }
  })
  it('reports errors', () => {
    expect(validateDraft(draftWith({ ...drafts.text, author: '' })).some((e) => /Quellenwerkstatt/.test(e))).toBe(true)
  })
})

describe('history pictures', () => {
  it('every file in public/history is listed in ATTRIBUTION.md', () => {
    expect(existsSync('public/history/ATTRIBUTION.md')).toBe(true)
    const list = readFileSync('public/history/ATTRIBUTION.md', 'utf8')
    for (const f of readdirSync('public/history')) if (f !== 'ATTRIBUTION.md') expect(list).toContain(f)
  })
})
