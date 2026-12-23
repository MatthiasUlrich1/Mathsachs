import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import fs from 'node:fs'
import { ConstitutionScheme, type ConstitutionSchemeProps } from './ConstitutionScheme'
import { csBuild, csEmptyInput } from '../lib/constitutionLogic'
import { rome, weimar } from '../lib/constitutionFixtures'

const place = csBuild({ mode: 'place', scheme: weimar })
const arrows = csBuild({ mode: 'arrows', scheme: { ...rome, relations: rome.relations!.map((r, i) => (i < 2 ? { ...r, missing: true } : r)) } })
const base = (built: typeof place): ConstitutionSchemeProps => ({ ...built.view, value: { kind: 'constitution', ...csEmptyInput() }, onChange: () => {} })
const html = (props: ConstitutionSchemeProps) => renderToStaticMarkup(createElement(ConstitutionScheme, props))

describe('ConstitutionScheme', () => {
  it('place: title, year, note, empty boxes, chips and one list row per box; no name in a box', () => {
    const h = html(base(place))
    expect(h).toContain('Weimarer Reichsverfassung')
    expect(h).toContain('1919')
    expect(h).toContain('vereinfachtes Schema')
    expect(h.match(/data-testid="cs-box"/g)).toHaveLength(6)
    expect(h.match(/data-testid="cs-item"/g)).toHaveLength(6)
    expect(h.match(/data-testid="cs-chip"/g)).toHaveLength(6)
    expect(h.match(/>leer</g)).toHaveLength(6)
    expect(h).not.toContain('cs-hints')
  })
  it('place: verdicts and correct names after checking', () => {
    const h = html({ ...base(place), disabled: true, evalSpec: place.spec, value: { kind: 'constitution', ...csEmptyInput(), placed: { b1: 'c1' } } })
    expect(h).toContain('cs-hints')
    expect(h).toContain('fehlt: ')
    expect(h).toContain('is-')
  })
  it('arrows: own arrows, then the missing ones after checking', () => {
    const [from, to, kind] = [arrows.spec.missing[0]!.from, arrows.spec.missing[0]!.to, arrows.spec.missing[0]!.kind]
    const value = { kind: 'constitution' as const, ...csEmptyInput(), arrows: [[from, to, kind]] as Array<[string, string, string]> }
    const h = html({ ...base(arrows), value })
    expect(h.match(/data-testid="cs-arrow-given"/g)).toHaveLength(3)
    expect(h.match(/data-testid="cs-arrow-own"/g)).toHaveLength(1)
    expect(h.match(/data-testid="cs-own"/g)).toHaveLength(1)
    expect(h).not.toContain('cs-arrow-missing')
    const after = html({ ...base(arrows), value, disabled: true, evalSpec: arrows.spec })
    expect(after.match(/data-testid="cs-arrow-missing"/g)).toHaveLength(1)
    expect(after).toContain('✓')
  })
  it('compare: two schemes, only the later one is clickable', () => {
    const built = csBuild({ mode: 'compare', before: rome, scheme: { ...rome, year: 'um 100 v. Chr.' }, targets: ['senat'] })
    const h = html(base(built))
    expect(h).toContain('data-testid="cs-scheme-before"')
    expect(h).toContain('Vorher: ')
    expect(h.match(/data-testid="cs-box"/g)).toHaveLength(4)
    expect(h.match(/role="button"/g)).toHaveLength(4)
  })
  it('touch targets are at least 44 px and there is no zoom-blocking touch action', () => {
    const css = fs.readFileSync('src/components/ConstitutionScheme.css', 'utf8')
    expect(css).toMatch(/\.cs__item,\s*\.cs__tool \{[^}]*min-height: 44px/)
    expect(css).toContain('touch-action: manipulation')
    expect(css).not.toContain('touch-action: none')
  })
})
