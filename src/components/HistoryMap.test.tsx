import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import fs from 'node:fs'
import { HistoryMap, type HistoryMapProps } from './HistoryMap'
import { hmBuild, hmEmptyInput } from '../lib/historyMapLogic'

const route = hmBuild({
  mode: 'route',
  map: 'mittelmeer',
  places: ['carthagonova', 'sagunt', 'massilia', 'cannae'],
  route: ['carthagonova', 'massilia', 'cannae'],
})
const select = hmBuild({ mode: 'select', map: 'europa-1914', targets: ['serbien', 'spanien'] })
const base = (built: typeof route): HistoryMapProps => ({ ...built.view, value: { kind: 'historyMap', ...hmEmptyInput() }, onChange: () => {} })
const html = (props: HistoryMapProps) => renderToStaticMarkup(createElement(HistoryMap, props))

describe('HistoryMap', () => {
  it('shows title, state, note, attribution and one list button per candidate', () => {
    const h = html(base(select))
    expect(h).toContain('Stand: ')
    expect(h).toContain('vereinfachte Karte')
    expect(h).toContain('Wikimedia')
    expect(h.match(/data-testid="hm-item"/g)).toHaveLength(select.view.items.length)
    expect(h.match(/data-testid="hm-region"/g)).toHaveLength(select.view.items.length)
    expect(h).toContain('role="group"')
    expect(h).not.toContain('role="img"')
    expect(h).toContain('Gebiet 1')
    expect(h).not.toContain('Serbien')
  })
  it('route: arrows follow the taps, stations are numbered', () => {
    const h = html({ ...base(route), value: { kind: 'historyMap', ...hmEmptyInput(), route: ['massilia', 'cannae'] } })
    expect(h.match(/data-testid="hm-arrow"/g)).toHaveLength(1)
    expect(h).toContain('Station 2')
    expect(h).not.toContain('hm-arrow-solution')
    const after = html({ ...base(route), disabled: true, evalSpec: route.spec, value: { kind: 'historyMap', ...hmEmptyInput(), route: ['cannae'] } })
    expect(after).toContain('hm-arrow-solution')
    expect(after).toContain('✗ richtig: Station 3')
  })
  it('compare: two maps, only the later one is clickable', () => {
    const built = hmBuild({ mode: 'compare', before: 'europa-1914', map: 'europa-1929', targets: ['polen'] })
    const h = html(base(built))
    expect(h).toContain('data-testid="hm-map-before"')
    expect(h).toContain('Vorher: ')
    expect(h.match(/data-testid="hm-region"/g)).toHaveLength(built.view.items.length)
  })
  it('touch targets are at least 44 px and there is no zoom-blocking touch action', () => {
    const css = fs.readFileSync('src/components/HistoryMap.css', 'utf8')
    expect(css).toMatch(/\.hm__item,\s*\.hm__tool \{[^}]*min-height: 44px/)
    expect(css).toContain('touch-action: manipulation')
    expect(css).not.toContain('touch-action: none')
  })
})
