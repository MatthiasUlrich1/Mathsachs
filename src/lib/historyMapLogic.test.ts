import { describe, expect, it } from 'vitest'
import { HISTORY_MAPS } from '../curriculum/historyMaps'
import { hmBuild, hmCheckMap, hmEvaluate, hmPrintParts, hmTap, hmEmptyInput, hmLabelShifts, type HmBuildInput } from './historyMapLogic'

const select: HmBuildInput = {
  mode: 'select',
  map: 'sachsen',
  places: ['dresden', 'leipzig', 'meissen', 'chemnitz', 'torgau', 'zwickau'],
  targets: ['dresden', 'meissen', 'torgau'],
}
const color: HmBuildInput = {
  mode: 'color',
  map: 'europa-1914',
  categories: ['Mittelmächte', 'Entente'],
  answers: { Mittelmächte: ['deutschland', 'oesterreich-ungarn'], Entente: ['frankreich', 'grossbritannien', 'russland'] },
}
const route: HmBuildInput = {
  mode: 'route',
  map: 'mittelmeer',
  places: ['carthagonova', 'sagunt', 'massilia', 'cannae', 'syrakus'],
  route: ['carthagonova', 'massilia', 'cannae'],
}

describe('map data', () => {
  const maps = Object.values(HISTORY_MAPS)
  it('has all base maps and states', () => {
    for (const id of ['mittelmeer', 'europa', 'mitteleuropa', 'welt']) expect(HISTORY_MAPS[id]).toBeTruthy()
  })
  it.each(maps.map((m) => [m.id, m] as const))('%s: ids, labels, attribution, size', (_id, m) => {
    expect(() => hmCheckMap(m)).not.toThrow()
    for (const list of [m.regions, m.places]) {
      for (const e of list) {
        expect(e.id).toMatch(/^[a-z0-9-]+$/)
        expect(e.x >= 0 && e.x <= m.width && e.y >= 0 && e.y <= m.height, `${m.id}/${e.id}`).toBe(true)
      }
    }
    for (const r of m.regions) expect(r.d.length, `${m.id}/${r.id}`).toBeGreaterThan(10)
    for (const s of m.sources) {
      expect(s.url).toMatch(/^https:\/\/commons\.wikimedia\.org\//)
      expect(s.license).toMatch(/CC BY|CC0|gemeinfrei|Public domain|PD/i)
    }
    expect(m.checkedAgainst.length).toBeGreaterThan(10)
    expect(m.simplification.length).toBeGreaterThan(10)
    expect(JSON.stringify(m).length).toBeLessThan(150_000)
  })
})

describe('builder', () => {
  it('keeps the solution out of the view and uses neutral numbers', () => {
    const { view, spec } = hmBuild(color)
    expect(view.names).toBe(false)
    expect(Object.keys(view)).not.toContain('answers')
    expect(view.items.map((i) => i.nr)).toEqual(view.items.map((_, i) => i + 1))
    expect(view.items).toEqual(hmBuild({ ...color, answers: { Mittelmächte: ['italien'], Entente: ['spanien'] } }).view.items)
    expect(spec.answers.deutschland).toBe('c1')
  })
  it.each<[string, HmBuildInput]>([
    ['unknown map', { ...select, map: 'atlantis' }],
    ['unknown area', { ...color, answers: { Mittelmächte: ['mordor'], Entente: ['frankreich'] } }],
    ['category without area', { ...color, answers: { Mittelmächte: ['deutschland'], Entente: [] } }],
    ['one category', { ...color, categories: ['Entente'], answers: { Entente: ['frankreich'] } }],
    ['area in two categories', { ...color, answers: { Mittelmächte: ['frankreich'], Entente: ['frankreich'] } }],
    ['duplicate place', { ...select, places: ['dresden', 'dresden', 'leipzig', 'torgau'] }],
    ['two places on one spot', { ...select, places: ['dresden', { id: 'x', name: 'X', lon: 13.74, lat: 51.05 }, 'leipzig', 'torgau'], targets: ['dresden'] }],
    ['too many targets', { ...select, targets: ['dresden', 'meissen', 'torgau', 'leipzig'] }],
    ['unknown place', { ...select, places: ['dresden', 'leipzig', 'gotham'], targets: ['dresden'] }],
    ['route too short', { ...route, route: ['cannae', 'massilia'] }],
    ['compare without before', { mode: 'compare', map: 'europa-1929', targets: ['polen'] }],
    ['alt with solution', { ...select, alt: 'Karte mit Dresden' }],
  ])('rejects %s', (_name, input) => {
    expect(() => hmBuild(input)).toThrow(/historyMapTask/)
  })
  it('rejects a map without state or attribution', () => {
    const m = HISTORY_MAPS.sachsen!
    expect(() => hmCheckMap({ ...m, stand: '' })).toThrow(/Stand/)
    expect(() => hmCheckMap({ ...m, attribution: ' ' })).toThrow(/Attribution/)
  })
  it('builds a comparison of two states', () => {
    const { view } = hmBuild({ mode: 'compare', before: 'europa-1914', map: 'europa-1929', targets: ['polen', 'tschechoslowakei'] })
    expect(view.beforeId).toBe('europa-1914')
    expect(view.ask).toBe('select')
    expect(view.alt).toContain('1914')
  })
})

describe('evaluation', () => {
  it('select: right minus wrong, everything marked gives nothing', () => {
    const { spec } = hmBuild(select)
    expect(hmEvaluate(spec, { selected: spec.targets })).toMatchObject({ ok: true, fraction: 1 })
    expect(hmEvaluate(spec, { selected: ['dresden', 'meissen', 'leipzig'] }).fraction).toBeCloseTo(1 / 3)
    expect(hmEvaluate(spec, { selected: ['leipzig', 'chemnitz'] }).fraction).toBe(0)
    expect(hmEvaluate(spec, { selected: spec.items.map((i) => i.id) }).fraction).toBe(0)
  })
  it('color: wrong colours are subtracted, one colour for all gives nothing', () => {
    const { spec } = hmBuild(color)
    expect(hmEvaluate(spec, { colors: spec.answers }).ok).toBe(true)
    expect(hmEvaluate(spec, { colors: { ...spec.answers, spanien: 'c1' } }).fraction).toBeCloseTo(4 / 5)
    expect(hmEvaluate(spec, { colors: Object.fromEntries(spec.items.map((i) => [i.id, 'c2'])) }).fraction).toBe(0)
    expect(hmEvaluate(spec, {}).fraction).toBe(0)
  })
  it('route: order matters, all places in any order is not full credit', () => {
    const { spec } = hmBuild(route)
    expect(hmEvaluate(spec, { route: spec.route })).toMatchObject({ ok: true, fraction: 1 })
    expect(hmEvaluate(spec, { route: [...spec.route].reverse() }).fraction).toBe(0)
    expect(hmEvaluate(spec, { route: ['carthagonova', 'massilia'] }).fraction).toBeCloseTo(2 / 3)
    expect(hmEvaluate(spec, { route: ['carthagonova', 'sagunt', 'massilia', 'cannae'] }).ok).toBe(false)
  })
  it('taps toggle and ignore unknown ids', () => {
    const { view } = hmBuild(color)
    const a = hmTap(view, hmEmptyInput(), 'frankreich', 'c2')
    expect(a.colors).toEqual({ frankreich: 'c2' })
    expect(hmTap(view, a, 'frankreich', 'c2').colors).toEqual({})
    expect(hmTap(view, a, 'atlantis', 'c1')).toBe(a)
  })
})

describe('print', () => {
  it('draws numbers and never the solution', () => {
    for (const input of [select, color, route]) {
      const { view } = hmBuild(input)
      const { html, paperHint } = hmPrintParts(view)
      expect(html).toContain('vereinfachte Karte')
      expect(html).toContain('<svg')
      expect(html).not.toContain('var(--')
      expect(paperHint.length).toBeGreaterThan(10)
    }
    expect(hmPrintParts(hmBuild(color).view).html).not.toContain('Frankreich')
  })
})

describe('hmLabelShifts', () => {
  const box = (x: number, y: number) => ({ x, y, w: 14, h: 11 })
  const steps = (): [number, number][] => [[0, -12], [0, 12]]

  it('leaves free labels alone and separates covering ones', () => {
    expect(hmLabelShifts([box(0, 0), box(50, 0)], steps)).toEqual([[0, 0], [0, 0]])
    expect(hmLabelShifts([box(0, 0), box(4, 0)], steps)).toEqual([[0, -12], [0, 0]])
  })

  it('avoids fixed boxes and keeps the least bad spot', () => {
    expect(hmLabelShifts([box(0, 0)], steps, [box(0, 0), box(0, -12)])).toEqual([[0, 12]])
    expect(hmLabelShifts([box(0, 0)], () => [[1, 0]], [box(0, 0)])).toEqual([[1, 0]])
  })
})
