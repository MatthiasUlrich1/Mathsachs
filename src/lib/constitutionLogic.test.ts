import { describe, expect, it } from 'vitest'
import { fwSegmentHitsBox } from './foodWebLogic'
import { allSchemes, athens, basicLaw, rome, weimar } from './constitutionFixtures'
import { constitutionTask } from '../curriculum/constitutionTaskHelpers'
import {
  csBuild,
  csEmptyInput,
  csEvaluate,
  csPlace,
  csRoute,
  csToggleArrow,
  csWrap,
  type CsBuildInput,
  type CsSchemeInput,
} from './constitutionLogic'

const small: CsSchemeInput = {
  title: 'T',
  year: '1919',
  boxes: [
    { id: 'a', label: 'Alpha', row: 0, col: 0 },
    { id: 'b', label: 'Beta', row: 0, col: 2 },
    { id: 'c', label: 'Gamma', row: 1, col: 1 },
  ],
}
const b = (extra: Partial<CsBuildInput>): CsBuildInput => ({ mode: 'place', scheme: small, ...extra })
const meet = (p: { x: number; y: number; w: number; h: number }, q: { x: number; y: number; w: number; h: number }) =>
  p.x < q.x + q.w && p.x + p.w > q.x && p.y < q.y + q.h && p.y + p.h > q.y

describe('fixtures: arrows and labels cover nothing', () => {
  it.each(Object.entries(allSchemes))('%s', (_name, scheme) => {
    const { view } = csBuild({ mode: 'place', scheme })
    const rels = view.picture.relations
    const routes = csRoute(view.picture, rels)
    routes.forEach((route, i) => {
      expect(route.ok).toBe(true)
      const own = [rels[i]!.from, rels[i]!.to]
      for (const box of view.picture.boxes) {
        expect(meet(route.label, box)).toBe(false)
        if (own.includes(box.id)) continue
        route.points.slice(1).forEach(([x, y], k) => {
          const [px, py] = route.points[k]!
          expect(fwSegmentHitsBox(px, py, x, y, { ...box, cx: 0, cy: 0 })).toBe(false)
        })
      }
      routes.forEach((other, j) => {
        if (i !== j) expect(meet(route.label, other.label)).toBe(false)
      })
    })
  })
})

describe('view carries no solution', () => {
  it('neutral ids and alphabetical chips', () => {
    const { view, spec } = csBuild({ mode: 'place', scheme: weimar, distractors: ['Kaiser'] })
    const shown = JSON.stringify(view.picture)
    expect(shown).not.toMatch(/praesident|reichstag|Reichstag/)
    expect(view.chips.map((c) => c.text)).toEqual([...view.chips.map((c) => c.text)].sort((x, y) => x.localeCompare(y, 'de')))
    expect(Object.keys(spec.answers)).toHaveLength(6)
  })
  it('missing arrows are not in the view', () => {
    const scheme = { ...rome, relations: rome.relations!.map((r, i) => (i === 0 ? { ...r, missing: true } : r)) }
    const { view, spec } = csBuild({ mode: 'arrows', scheme })
    expect(view.picture.relations).toHaveLength(4)
    expect(spec.missing).toHaveLength(1)
  })
})

describe('builder throws', () => {
  it.each<[string, Partial<CsBuildInput>, RegExp]>([
    ['unknown box in a relation', { scheme: { ...small, relations: [{ from: 'a', to: 'x', kind: 'waehlt' }] } }, /unbekanntem Kasten/],
    ['double relation', { scheme: { ...small, relations: [{ from: 'a', to: 'c', kind: 'waehlt' }, { from: 'a', to: 'c', kind: 'waehlt' }] } }, /doppelte Beziehung/],
    ['long label', { scheme: { ...small, boxes: [{ id: 'a', label: 'Reichsversicherungsamtsleiter', row: 0, col: 0 }, ...small.boxes.slice(1)] } }, /zu lang/],
    ['same names', { scheme: { ...small, boxes: [{ id: 'a', label: 'Beta', row: 0, col: 0 }, ...small.boxes.slice(1)] } }, /mehrdeutig/],
    ['distractor like a box', { distractors: ['alpha'] }, /mehrdeutig/],
    ['alt with solution', { scheme: { ...small, alt: 'Alpha steht oben' } }, /verrät/],
    ['overlap', { scheme: { ...small, boxes: [{ id: 'a', label: 'Alpha', row: 0, col: 0 }, { id: 'b', label: 'Beta', row: 0, col: 0.5 }, small.boxes[2]!] } }, /überlappen/],
    ['unknown blank', { blanks: ['a', 'x'] }, /unbekannter Kasten/],
    ['no missing arrow', { mode: 'arrows' }, /missing/],
    ['kind not offered', { mode: 'arrows', kinds: ['ernennt'], scheme: { ...small, relations: [{ from: 'a', to: 'c', kind: 'waehlt', missing: true }] } }, /nicht angeboten/],
    ['one category only used', { mode: 'classify', categories: ['X', 'Y'], answers: { a: 'X', b: 'X' } }, /verschiedene/],
    ['too many targets', { mode: 'compare', before: small, targets: ['a', 'b'] }, /Hälfte/],
  ])('%s', (_n, extra, message) => {
    expect(() => csBuild(b(extra))).toThrow(message)
  })
  it('wraps at | and throws over three lines', () => {
    expect(csWrap('Volks-|versammlung', 96)).toEqual(['Volks-', 'versammlung'])
    expect(() => csWrap('a|b|c|d', 96)).toThrow(/Zeilen/)
  })
})

describe('input and grading', () => {
  it('a chip sits in one box only', () => {
    let v = csPlace(csEmptyInput(), 'b1', 'c1')
    v = csPlace(v, 'b2', 'c1')
    expect(v.placed).toEqual({ b2: 'c1' })
    expect(csPlace(v, 'b2', null).placed).toEqual({})
    expect(csToggleArrow(v, 'b1', 'b1', 'waehlt').arrows).toEqual([])
  })
  it('arrows: right minus wrong, direction and kind count', () => {
    const scheme = { ...athens, relations: athens.relations!.map((r) => ({ ...r, missing: true })) }
    const t = constitutionTask({ mode: 'arrows', scheme, question: 'q', solution: 's', explanation: 'e' })
    const all = t.sampleAnswer as Extract<typeof t.sampleAnswer, { kind: 'constitution' }>
    expect(t.check(all)).toBe(true)
    const [f, to, k] = all.arrows[0]!
    expect(t.grade!({ ...all, arrows: [[to, f, k]] }).fraction).toBe(0)
    expect(t.grade!({ ...all, arrows: [all.arrows[0]!, all.arrows[1]!] }).fraction).toBeCloseTo(2 / 4)
    expect(t.grade!({ ...all, arrows: [all.arrows[0]!, all.arrows[1]!, [to, f, k]] }).fraction).toBeCloseTo(1 / 4)
  })
  it('classify with "keine"; everything alike gives nothing', () => {
    const { spec } = csBuild({
      mode: 'classify',
      scheme: basicLaw,
      categories: ['Legislative', 'Exekutive', 'Judikative'],
      answers: { bundestag: 'Legislative', kanzler: 'Exekutive', bverfg: 'Judikative', volk: 'keine' },
    })
    expect(spec.categories.map((c) => c.label)).toContain('keine')
    expect(csEvaluate(spec, { classes: spec.answers }).ok).toBe(true)
    expect(csEvaluate(spec, { classes: Object.fromEntries(Object.keys(spec.answers).map((k) => [k, 'k1'])) }).fraction).toBe(0)
  })
  it('compare: marking everything gives nothing; relations as targets', () => {
    const after = { ...weimar, year: '1933', relations: [...weimar.relations!, { from: 'regierung', to: 'reichstag', kind: 'loest' as const }] }
    const { spec } = csBuild({ mode: 'compare', before: weimar, scheme: after, targets: ['regierung>reichstag:loest'] })
    expect(csEvaluate(spec, { marked: spec.targets }).ok).toBe(true)
    expect(csEvaluate(spec, { marked: spec.items }).fraction).toBe(0)
  })
})

describe('routed arrows start and end at their boxes', () => {
  it.each(Object.entries(allSchemes))('%s: also with every pair and several arrows per pair', (_n, scheme) => {
    const { view } = csBuild({ mode: 'place', scheme })
    const ids = view.picture.boxes.map((x) => x.id)
    const all = ids.flatMap((from) => ids.filter((to) => to !== from).map((to) => ({ from, to, kind: 'waehlt' as const })))
    const near = ([x, y]: [number, number], id: string) => {
      const box = view.picture.boxes.find((c) => c.id === id)!
      return x >= box.x - 3 && x <= box.x + box.w + 3 && y >= box.y - 3 && y <= box.y + box.h + 3
    }
    for (let i = 0; i < all.length; i += 4) {
      const rels = [...view.picture.relations, ...all.slice(i, i + 4)]
      csRoute(view.picture, rels).forEach((route, k) => {
        expect(near(route.points[0]!, rels[k]!.from)).toBe(true)
        expect(near(route.points[route.points.length - 1]!, rels[k]!.to)).toBe(true)
      })
    }
  })
})
