import { describe, expect, it } from 'vitest'
import { sourceAnalysisTask, type SourceAnalysisTaskInput } from '../curriculum/sourceAnalysisTaskHelpers'
import { saParsePointLines, saParseSegmentLines, saSourceLine, type SaSpec, type SaView } from './sourceAnalysisLogic'
import { evidenceFixture, imageFixture, textFixture } from './sourceAnalysisFixtures'

type Text = Extract<SourceAnalysisTaskInput, { mode: 'text' }>
type Evi = Extract<SourceAnalysisTaskInput, { mode: 'evidence' }>
type Img = Extract<SourceAnalysisTaskInput, { mode: 'image' }>
const text = textFixture as Text
const evi = evidenceFixture as Evi
const img = imageFixture as Img
const spec = (t: ReturnType<typeof sourceAnalysisTask>) => t.interactive!.props.evalSpec as SaSpec
const view = (t: ReturnType<typeof sourceAnalysisTask>) => t.interactive!.props as unknown as SaView
const frac = (t: ReturnType<typeof sourceAnalysisTask>, marks: Record<string, string>, links: Record<string, string> = {}) =>
  t.grade!({ kind: 'sourceAnalysis', marks, links }).fraction

describe('grading', () => {
  const t = sourceAnalysisTask(text)
  const right = spec(t).targets
  it('right minus wrong, never below zero', () => {
    expect(t.check(t.sampleAnswer)).toBe(true)
    expect(frac(t, right)).toBe(1)
    expect(frac(t, { s2: 'c1' })).toBe(0.25)
    expect(frac(t, { s2: 'c1', s3: 'c2', s4: 'c3', s1: 'c1' })).toBe(0.5)
    expect(frac(t, { s1: 'c1', s6: 'c2' })).toBe(0)
    expect(frac(t, {})).toBe(0)
    expect(t.check({ kind: 'sourceAnalysis', marks: { ...right, s1: 'c1' }, links: {} })).toBe(false)
  })
  it('marking everything gives nothing', () => {
    for (const c of ['c1', 'c2', 'c3']) expect(frac(t, Object.fromEntries([1, 2, 3, 4, 5, 6].map((i) => [`s${i}`, c])))).toBe(0)
    // even with every categorised segment right
    expect(frac(t, { ...right, s1: 'c1', s6: 'c1' })).toBe(0)
    const e = sourceAnalysisTask(evi)
    expect(frac(e, Object.fromEntries([1, 2, 3, 4, 5, 6].map((i) => [`s${i}`, 'e'])))).toBe(0)
  })
  it('evidence over two sources numbers continuously', () => {
    const e = sourceAnalysisTask(evi)
    expect(view(e).sources.flatMap((s) => s.segments.map((x) => x.nr))).toEqual([1, 2, 3, 4, 5, 6])
    expect(spec(e).targets).toEqual({ s2: 'e', s3: 'e' })
    expect(frac(e, { s2: 'e' })).toBe(0.5)
  })
  it('image: numbers by position, right / points, pool not in solution order', () => {
    const i = sourceAnalysisTask(img)
    expect(view(i).points.map((p) => [p.nr, p.x])).toEqual([[1, 20], [2, 55], [3, 70]])
    expect(view(i).meanings).toHaveLength(4)
    expect(i.check(i.sampleAnswer)).toBe(true)
    const links = spec(i).links
    expect(frac(i, {}, { p1: links.p1! })).toBeCloseTo(1 / 3)
    expect(frac(i, {}, { p1: links.p2!, p2: links.p1! })).toBe(0)
  })
  it('view carries no solution', () => {
    for (const task of [t, sourceAnalysisTask(evi), sourceAnalysisTask(img)]) {
      const { evalSpec: _hidden, instruction: _i, ...rest } = task.interactive!.props
      const json = JSON.stringify(rest)
      expect(json).not.toMatch(/"category"|"evidence":|"meaning":|"targets"|"links"/)
    }
  })
})

describe('builder errors', () => {
  const cases: Array<[string, SourceAnalysisTaskInput, RegExp]> = [
    ['missing source', { ...text, source: undefined as never }, /Quellenbeleg/],
    ['missing reference', { ...text, source: { ...text.source, reference: ' ' } }, /Fundstelle/],
    ['category without hit', { ...text, categories: [...text.categories, 'Lob'] }, /keinen Treffer/],
    ['one category', { ...text, categories: ['Wertung'] }, /2 bis 4/],
    ['unknown category', { ...text, segments: [...text.segments, { text: 'x', category: 'Nein' }] }, /Unbekannte/],
    ['dominant category', { ...text, categories: ['A', 'B'], segments: [{ text: 'a', category: 'A' }, { text: 'b', category: 'A' }, { text: 'c', category: 'B' }] }, /Hälfte/],
    ['no evidence', { ...evi, second: undefined, segments: [{ text: 'a' }, { text: 'b' }] }, /1 bis 3/],
    ['all evidence', { ...evi, second: undefined, segments: [{ text: 'a', evidence: true }, { text: 'b', evidence: true }] }, /kein Beleg/],
    ['double meanings', { ...img, distractors: ['das militär droht'] }, /doppelt/],
    ['points too close', { ...img, points: [{ x: 50, y: 50, meaning: 'a' }, { x: 60, y: 50, meaning: 'b' }] }, /näher als 44/],
    ['point at the edge', { ...img, points: [{ x: 2, y: 50, meaning: 'a' }, { x: 60, y: 50, meaning: 'b' }] }, /Rand/],
    ['foreign path', { ...img, image: { ...img.image, src: 'https://example.org/a.jpg' } }, /stammen/],
    ['no alt', { ...img, image: { ...img.image, alt: '' } }, /Alternativtext/],
    ['no attribution', { ...img, image: { ...img.image, attribution: '' } }, /Bildnachweis/],
    ['alt spoils', { ...img, image: { ...img.image, alt: 'Hier sieht man: Das Militär droht!' } }, /verrät/],
  ]
  it.each(cases)('%s', (_name, input, message) => {
    expect(() => sourceAnalysisTask(input)).toThrow(message)
  })
  it('exactly 44 px apart is allowed', () => {
    const x = 20 + (44.01 / 343) * 100
    expect(() => sourceAnalysisTask({ ...img, points: [{ x: 20, y: 50, meaning: 'a' }, { x, y: 50, meaning: 'b' }] })).not.toThrow()
  })
})

describe('authoring line parsers', () => {
  it('segments and points', () => {
    expect(saParseSegmentLines('A | Wertung\nB', 'text')).toEqual([{ text: 'A', category: 'Wertung' }, { text: 'B' }])
    expect(saParseSegmentLines('A | x\nB', 'evidence')).toEqual([{ text: 'A', evidence: true }, { text: 'B' }])
    expect(saParsePointLines('12,5 | 40 | Deutung | Ort')).toEqual([{ x: 12.5, y: 40, meaning: 'Deutung', detail: 'Ort' }])
  })
})

describe('source line', () => {
  it('shows negative years as v. Chr.', () => {
    const s = { author: 'A', title: 'T', reference: 'R', kind: 'original' as const }
    expect(saSourceLine({ ...s, year: -70 })).toBe('A: T (70 v. Chr.). R')
    expect(saSourceLine({ ...s, year: 1848 })).toBe('A: T (1848). R')
  })
})
