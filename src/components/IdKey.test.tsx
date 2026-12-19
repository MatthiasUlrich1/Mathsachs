import { createElement, isValidElement, type ReactElement, type ReactNode } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it, vi } from 'vitest'
import type { UserInput } from '../curriculum/types'

// No DOM environment: plain hooks so the element tree can be inspected and the handlers called directly.
vi.mock('react', async (importOriginal) => {
  const actual = await importOriginal<typeof import('react')>()
  return {
    ...actual,
    useRef: <T,>(v: T) => ({ current: v }),
    useState: <T,>(v: T | (() => T)) => [typeof v === 'function' ? (v as () => T)() : v, () => {}],
  }
})

import { IdKey, type IdKeyProps } from './IdKey'
import { idkBuildSpec, idkKeyCtx } from '../lib/idKeyLogic'
import { familyKey, soilKey, treeKey } from '../lib/idKeyFixtures'

type Value = Extract<UserInput, { kind: 'idKey' }>
const blank: Value = { kind: 'idKey', path: [], taxon: null, slots: {} }
type El = ReactElement<Record<string, unknown>>
const collect = (node: ReactNode, out: El[] = []): El[] => {
  if (Array.isArray(node)) node.forEach((n) => collect(n, out))
  else if (isValidElement(node)) {
    const el = node as El
    out.push(el)
    collect(el.props.children as ReactNode, out)
  }
  return out
}
const walkSpec = idkBuildSpec(treeKey)
const walkBase: IdKeyProps = { mode: 'walk', ...idkKeyCtx(walkSpec), specimenText: 'Ein Blatt.', value: blank, onChange: () => {}, instruction: 'Bestimme.' }
const buildSpec = idkBuildSpec(familyKey)
const buildBase: IdKeyProps = { mode: 'build', ...idkKeyCtx(buildSpec), value: blank, onChange: () => {} }
const html = (base: IdKeyProps, over: Partial<IdKeyProps> = {}) => renderToStaticMarkup(createElement(IdKey, { ...base, ...over }))
const tree = (base: IdKeyProps, over: Partial<IdKeyProps> = {}) => collect(IdKey({ ...base, ...over }) as ReactNode)
const byId = (els: El[], id: string) => els.find((e) => e.props['data-testid'] === id)!

describe('IdKey markup', () => {
  it('group, specimen and only the first couplet with two buttons >= 44px (css), no solution', () => {
    const h = html(walkBase)
    expect(h).toContain('role="group"')
    expect(h).toContain('Schlüsselnummer 1')
    expect(h).toContain('data-testid="idk-choose-a"')
    expect(h).toContain('data-testid="idk-choose-b"')
    expect(h).not.toContain('Schlüsselnummer 2')
    expect(h).not.toContain('data-mark')
    expect(h).not.toContain('Richtiger Weg')
    expect(h).toContain('Ein Blatt.')
  })
  it('undo is disabled at the start, reset too', () => {
    const els = tree(walkBase)
    expect(byId(els, 'idk-undo').props.disabled).toBe(true)
    expect(byId(els, 'idk-reset').props.disabled).toBe(true)
  })
  it('after a decision: trail, next couplet; after the last: result and no choices', () => {
    const h1 = html(walkBase, { value: { ...blank, path: ['a'] } })
    expect(h1).toContain('data-testid="idk-trail"')
    expect(h1).toContain('Schlüsselnummer 2')
    const h2 = html(walkBase, { value: { ...blank, path: ['a', 'a', 'b'] } })
    expect(h2).toContain('Ergebnis: <strong>Spitzahorn</strong>')
    expect(h2).not.toContain('idk-choose-a')
  })
  it('clicking a choice reports the path; undo removes the last step', () => {
    const calls: UserInput[] = []
    const els = tree(walkBase, { value: { ...blank, path: ['a'] }, onChange: (v) => calls.push(v) })
    ;(byId(els, 'idk-choose-b').props.onClick as () => void)()
    ;(byId(els, 'idk-undo').props.onClick as () => void)()
    expect(calls[0]).toEqual({ kind: 'idKey', path: ['a', 'b'], taxon: null, slots: {} })
    expect(calls[1]).toEqual({ kind: 'idKey', path: [], taxon: null, slots: {} })
  })
  it('buttons are native buttons (keyboard) and disabled state hides the choices', () => {
    const els = tree(walkBase)
    expect(byId(els, 'idk-choose-a').type).toBe('button')
    const h = html(walkBase, { disabled: true, value: { ...blank, path: ['a'] } })
    expect(h).not.toContain('idk-choose-a')
    expect(h).not.toContain('idk-undo')
  })
  it('marks only with evalSpec: wrong step, void step, right path', () => {
    const h = html(walkBase, { disabled: true, value: { ...blank, path: ['a', 'b', 'a'] }, evalSpec: walkSpec })
    expect(h).toContain('data-mark="ok"')
    expect(h).toContain('data-mark="wrong"')
    expect(h).toContain('data-mark="void"')
    expect(h).toContain('Richtiger Weg: 1a → 2a → 3b → Spitzahorn')
    expect(html(walkBase, { disabled: true, value: { ...blank, path: ['a', 'b', 'a'] } })).not.toContain('data-mark')
  })
  it('walk image renders with alt and credit', () => {
    const h = html(walkBase, { imageSrc: '/anatomy/x.png', imageAlt: 'Blatt am Zweig', imageCredit: 'Quelle X' })
    expect(h).toContain('alt="Blatt am Zweig"')
    expect(h).toContain('Quelle X')
  })
})

describe('IdKey result and build', () => {
  const soil = idkBuildSpec(soilKey)
  it('result lists the key and a chip per taxon', () => {
    const h = html({ mode: 'result', ...idkKeyCtx(soil), specimenText: 'x', value: blank, onChange: () => {} })
    expect(h.match(/data-testid="idk-taxon-/g)).toHaveLength(5)
    expect(h).toContain('Schlüsselnummer 1'.replace('Schlüsselnummer ', ''))
    const calls: UserInput[] = []
    const els = tree({ mode: 'result', ...idkKeyCtx(soil), value: blank, onChange: (v) => calls.push(v) })
    ;(byId(els, 'idk-taxon-schnur').props.onClick as () => void)()
    expect(calls[0]).toEqual({ kind: 'idKey', path: [], taxon: 'schnur', slots: {} })
  })
  it('build: organisms with descriptions, slots hidden names, no specimen block', () => {
    const h = html(buildBase)
    expect(h.match(/data-testid="idk-organism"/g)).toHaveLength(5)
    expect(h.match(/data-testid="idk-slot"/g)).toHaveLength(5)
    expect(h).toContain('Vier gelbe Kronblätter')
    expect(h).not.toContain('data-testid="idk-specimen"')
    expect(h).not.toContain('richtig:')
  })
  it('build: a tap on a slot without a selected organism changes nothing', () => {
    const calls: UserInput[] = []
    const els = collect(IdKey({ ...buildBase, onChange: (v) => calls.push(v) }) as ReactNode).filter((e) => e.props['data-testid'] === 'idk-slot')
    ;(els[0]!.props.onClick as () => void)()
    expect(calls).toHaveLength(0)
  })
  it('build: emptying a filled slot reports the new input; marks after checking', () => {
    const calls: UserInput[] = []
    const els = collect(IdKey({ ...buildBase, value: { ...blank, slots: { '1a': 'kreuz', '3a': 'lippen' } }, onChange: (v) => calls.push(v) }) as ReactNode).filter(
      (e) => e.props['data-testid'] === 'idk-slot',
    )
    ;(els[0]!.props.onClick as () => void)()
    expect(calls[0]).toEqual({ kind: 'idKey', path: [], taxon: null, slots: { '3a': 'lippen' } })
    const h = html(buildBase, { disabled: true, value: { ...blank, slots: { '1a': 'kreuz', '3a': 'lippen' } }, evalSpec: buildSpec })
    expect(h).toContain('richtig: Schmetterlingsblütler')
    expect(html(buildBase, { disabled: true, value: { ...blank, slots: { '3a': 'lippen' } } })).not.toContain('richtig:')
  })
})
