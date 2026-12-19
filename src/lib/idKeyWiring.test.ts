import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { idKeyTask } from '../curriculum/taskHelpers'
import { emptyInput } from '../curriculum/types'
import { TaskInteractive, initTaskInput } from '../components/TaskMedia'
import { formatExamAnswer } from '../components/ExamProtocolSheet'
import { examAnswerAttempted } from '../exam/examAnswerAttempted'
import { createEmptyDraft, draftToTask, exportGeneratorSnippet, validateDraft } from './taskAuthoring'
import { worksheetPrintExtras } from './worksheetPrint'
import { familyKey, soilKey, treeKey } from './idKeyFixtures'

const text = { question: 'q', solution: 's', explanation: 'e' }
const walkTask = idKeyTask({ ...treeKey, ...text })
const resultTask = idKeyTask({ ...soilKey, ...text })
const buildTask = idKeyTask({ ...familyKey, ...text })
const wrongWalk = { kind: 'idKey' as const, path: ['a', 'b'] as Array<'a' | 'b'>, taxon: null, slots: {} }
const html = (task = walkTask, value: unknown = wrongWalk, extra: Record<string, unknown> = {}) =>
  renderToStaticMarkup(createElement(TaskInteractive, { task, value: value as never, onChange: () => {}, ...extra }))

describe('idKeyTask', () => {
  it('check / grade / sampleAnswer per mode', () => {
    expect(walkTask.check(walkTask.sampleAnswer)).toBe(true)
    expect(walkTask.check(wrongWalk)).toBe(false)
    expect(walkTask.check(emptyInput('idKey'))).toBe(false)
    expect(walkTask.grade!(wrongWalk)).toMatchObject({ fraction: 1 / 3 })
    expect(resultTask.check(resultTask.sampleAnswer)).toBe(true)
    expect(resultTask.check({ kind: 'idKey', path: [], taxon: 'hundert', slots: {} })).toBe(false)
    expect(buildTask.check(buildTask.sampleAnswer)).toBe(true)
    expect(buildTask.grade!({ kind: 'idKey', path: [], taxon: null, slots: { '1a': 'kreuz' } })).toMatchObject({ fraction: 0.2 })
    expect(walkTask.check({ kind: 'text', text: 'x' } as never)).toBe(false)
  })
  it('props carry the key but neither traits nor the correct path outside evalSpec', () => {
    const props = walkTask.interactive!.props
    const visible = JSON.stringify({ ...props, evalSpec: undefined })
    expect(visible).not.toContain('traits')
    expect(visible).not.toContain('solutionPath')
    expect(props.specimenText).toMatch(/handtellergroß/)
  })
  it('the builder throws for an unusable key', () => {
    expect(() => idKeyTask({ ...treeKey, ...text, specimen: 'nope' })).toThrow()
  })
  it('the sample images exist in public/anatomy', () => {
    const t = idKeyTask({ ...treeKey, ...text, imageSrc: '/anatomy/oncorhynchus-mykiss-raver.jpg', imageAlt: 'Fisch', imageCredit: 'USFWS, gemeinfrei' })
    expect(existsSync(join(process.cwd(), 'public', String(t.interactive!.props.imageSrc)))).toBe(true)
  })
})

describe('idKey start state and gate', () => {
  it('initTaskInput is the neutral state for every mode', () => {
    for (const t of [walkTask, resultTask, buildTask]) expect(initTaskInput(t)).toEqual({ kind: 'idKey', path: [], taxon: null, slots: {} })
    expect(emptyInput('idKey')).toEqual({ kind: 'idKey', path: [], taxon: null, slots: {} })
  })
  it('exam / worksheet / locked without evaluation show no solution overlay', () => {
    for (const extra of [{}, { disabled: true }, { allAtOnce: true }]) {
      const h = html(walkTask, wrongWalk, extra)
      expect(h).not.toContain('Richtiger Weg')
      expect(h).not.toContain('data-mark')
      expect(h).not.toContain('idk-hints')
    }
  })
  it('only after evaluation (disabled + showSolution) the marks and the right path are shown', () => {
    const h = html(walkTask, wrongWalk, { disabled: true, showSolution: true })
    expect(h).toContain('data-mark="wrong"')
    expect(h).toContain('Richtiger Weg: 1a → 2a → 3b')
    expect(html(walkTask, wrongWalk, { showSolution: true })).not.toContain('Richtiger Weg')
  })
  it('the walk start shows only couplet 1 and a specimen text; build and result show the whole key', () => {
    const h = html(walkTask, emptyInput('idKey'))
    expect(h).toContain('Schlüsselnummer 1')
    expect(h).not.toContain('Schlüsselnummer 2')
    expect(h).toContain('data-testid="idk-specimen"')
    expect(html(resultTask, emptyInput('idKey'))).toContain('Beinpaare')
    expect(html(buildTask, emptyInput('idKey')).match(/data-testid="idk-organism"/g)).toHaveLength(5)
  })
})

describe('idKey exam protocol and attempted', () => {
  it('lists the path with names, dash when untouched', () => {
    expect(formatExamAnswer(emptyInput('idKey'), walkTask)).toBe('—')
    expect(formatExamAnswer({ kind: 'idKey', path: ['a', 'a', 'b'], taxon: null, slots: {} }, walkTask)).toBe('Weg: 1a → 2a → 3b (Spitzahorn)')
    expect(formatExamAnswer({ kind: 'idKey', path: [], taxon: null, slots: { '1a': 'kreuz' } }, buildTask)).toBe('Plätze: 1a = Kreuzblütler')
  })
  it('untouched is not attempted', () => {
    expect(examAnswerAttempted(walkTask, emptyInput('idKey'))).toBe(false)
    expect(examAnswerAttempted(walkTask, wrongWalk)).toBe(true)
  })
})

const draftWith = (props: Record<string, unknown>) => {
  const d = createEmptyDraft('entwickler')
  d.element = { type: 'idKey', props }
  d.task = { ...d.task, question: 'Bestimme das Blatt.', solution: 'Spitzahorn', explanation: 'Weg 1a, 2a, 3b.' }
  return d
}
const sampleProps = (): Record<string, unknown> => {
  const base = createEmptyDraft('entwickler')
  base.element = { type: 'idKey', props: {} }
  return {
    mode: 'walk',
    specimen: 'Spitzahorn',
    taxa: 'Spitzahorn | Blattaufbau = einfach; Blattrand = gelappt; Lappenform = spitz | Ein Blatt, tief eingeschnitten.\nEsche\nStieleiche\nWinterlinde\nHainbuche',
    couplets:
      '1a | Blattaufbau = einfach | Ungeteilt | 2\n1b | Blattaufbau = gefiedert | Gefiedert | Esche\n2a | Blattrand = gelappt | Gelappt | 3\n2b | Blattrand = ungelappt | Nicht gelappt | 4\n3a | Lappenform = rund | Rund | Stieleiche\n3b | Lappenform = spitz | Spitz | Spitzahorn\n4a | Blattgrund = herzförmig | Herz | Winterlinde\n4b | Blattgrund = keilförmig | Keil | Hainbuche',
  }
}

describe('idKey authoring', () => {
  it('validates, builds and exports a snippet', () => {
    const d = draftWith(sampleProps())
    expect(validateDraft(d).filter((e) => /Bestimmungsschlüssel/.test(e))).toEqual([])
    const t = draftToTask(d)
    expect(t.interactive?.type).toBe('idKey')
    expect(t.check(t.sampleAnswer)).toBe(true)
    const snippet = exportGeneratorSnippet(d)
    expect(snippet).toContain('idKeyTask({')
    expect(snippet).toContain('specimen: "t1"')
    expect(snippet).toContain('"Spitzahorn"')
    expect(snippet).not.toContain("mode: 'walk'")
  })
  it('exports every non-default prop (mode, image)', () => {
    const d = draftWith({ ...sampleProps(), mode: 'result', imageSrc: '/anatomy/x.png', imageAlt: 'Blatt', imageCredit: 'Quelle' })
    const snippet = exportGeneratorSnippet(d)
    for (const part of ['mode: "result"', 'imageSrc', 'imageAlt', 'imageCredit']) expect(snippet).toContain(part)
  })
  it('reports errors for bad input', () => {
    expect(validateDraft(draftWith({ ...sampleProps(), specimen: 'Zebra' })).some((e) => /Bestimmungsschlüssel/.test(e))).toBe(true)
    expect(validateDraft(draftWith({ ...sampleProps(), couplets: '1a | x = y | t | 2' })).some((e) => /Bestimmungsschlüssel/.test(e))).toBe(true)
  })
})

describe('idKey worksheet print', () => {
  it('prints the key as a numbered list, the specimen text and a blank path line', () => {
    const extras = worksheetPrintExtras(walkTask)
    expect(extras.visualHtml).toContain('<ol')
    expect(extras.visualHtml).toContain('weiter bei 2')
    expect(extras.visualHtml).toContain('handtellergroß')
    expect(extras.answerBlank).toMatch(/Weg:/)
    expect(extras.paperHint).toMatch(/Schlüssel/)
  })
  it('build prints the organisms and blank ends', () => {
    const extras = worksheetPrintExtras(buildTask)
    expect(extras.visualHtml).toContain('Lebewesen')
    expect(extras.visualHtml).toContain('______')
  })
})
