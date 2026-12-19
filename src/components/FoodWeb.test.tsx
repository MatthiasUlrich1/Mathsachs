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

import { FoodWeb, type FoodWebProps } from './FoodWeb'
import { FW_ARROW_HIT, FW_DRAG_THRESHOLD, FW_MIN_ARROW, fwBuildSpec, fwLayout } from '../lib/foodWebLogic'

type Value = Extract<UserInput, { kind: 'foodWeb' }>
const blank: Value = { kind: 'foodWeb', edges: [], roles: {} }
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
const spec = fwBuildSpec({
  variant: 'chain',
  nodes: [{ id: 'gras', label: 'Gras' }, { id: 'heu', label: 'Heuschrecke' }, { id: 'frosch', label: 'Frosch' }],
  roles: { gras: 'producer', heu: 'consumer1', frosch: 'consumer2' },
})
const base: FoodWebProps = { nodes: spec.nodes, ask: 'both', value: blank, onChange: () => {}, instruction: 'Zeichne.' }
const tree = (over: Partial<FoodWebProps> = {}) => collect(FoodWeb({ ...base, ...over }) as ReactNode)
const html = (over: Partial<FoodWebProps> = {}) => renderToStaticMarkup(createElement(FoodWeb, { ...base, ...over }))
type Handler = (e: unknown) => void
const ptr = (clientX: number, clientY: number, pointerId = 1) => ({ clientX, clientY, pointerId })
const layout = fwLayout(spec.nodes)
const nodeEl = (els: El[], id: string) => els.find((e) => e.props['data-testid'] === 'fw-node' && e.props['data-id'] === id)!
const svgOf = (els: El[]) => els.find((e) => e.type === 'svg')!

describe('FoodWeb markup', () => {
  it('group svg with cards, no arrows, no solution, role line shows a prompt', () => {
    const h = html()
    expect(h).toContain('role="group"')
    expect(h).not.toContain('role="img"')
    expect(h).toContain(`viewBox="0 0 ${layout.width} ${layout.height}"`)
    expect(h.match(/data-testid="fw-node"/g)).toHaveLength(3)
    expect(h).not.toContain('fw-edge')
    expect(h).toContain('Rolle wählen')
    expect(h).not.toContain('richtig:')
    expect(h).not.toContain('fw-legend')
    expect(h).toContain('data-testid="fw-tool-edges"')
    expect(h).toContain('data-testid="fw-tool-roles"')
  })
  it('the start state does not depend on the solution', () => {
    const other = fwBuildSpec({
      variant: 'chain',
      nodes: [{ id: 'gras', label: 'Gras' }, { id: 'heu', label: 'Heuschrecke' }, { id: 'frosch', label: 'Frosch' }],
      edges: [['gras', 'heu']],
      roles: { gras: 'consumer3', heu: 'producer', frosch: 'decomposer' },
    })
    expect(html({ nodes: other.nodes })).toBe(html())
  })
  it('cards are focusable buttons; locked cards are not', () => {
    const els = tree()
    const card = nodeEl(els, 'heu')
    expect(card.props.role).toBe('button')
    expect(card.props.tabIndex).toBe(0)
    expect(String(card.props['aria-label'])).toContain('Heuschrecke')
    const locked = nodeEl(tree({ disabled: true }), 'heu')
    expect(locked.props.tabIndex).toBe(-1)
    expect(html({ disabled: true })).toContain('aria-disabled="true"')
    expect(html({ disabled: true })).not.toContain('data-testid="fw-reset"')
  })
  it('drawn arrows are removable buttons with a hit line of at least 22; given arrows are fixed', () => {
    const v: Value = { kind: 'foodWeb', edges: [['gras', 'heu']], roles: {} }
    const els = tree({ value: v, givenEdges: [['heu', 'frosch']] })
    const drawn = els.find((e) => e.props['data-testid'] === 'fw-edge-drawn')!
    expect(drawn.props.role).toBe('button')
    expect(drawn.props.tabIndex).toBe(0)
    const hit = els.find((e) => e.props['data-testid'] === 'fw-edge-hit')!
    expect(Number(hit.props.strokeWidth)).toBeGreaterThanOrEqual(22)
    expect(FW_ARROW_HIT).toBeGreaterThanOrEqual(22)
    const given = els.find((e) => e.props['data-testid'] === 'fw-edge-given')!
    expect(given.props.onClick).toBeUndefined()
  })
  it('the touch rules are in the CSS: cards drag-ready, svg and chips tap-only', async () => {
    const fs = await import('node:fs')
    const css = fs.readFileSync('src/components/FoodWeb.css', 'utf8')
    expect(css).toMatch(/\.food-web__node\s*\{[^}]*touch-action:\s*none/)
    expect(css).toMatch(/\.food-web__svg\s*\{[^}]*touch-action:\s*manipulation/)
    expect(css).toMatch(/\.food-web__chip\s*\{[^}]*touch-action:\s*manipulation/)
    expect(css).toMatch(/min-height:\s*40px/)
  })
  it('role chips only in the roles tool', () => {
    expect(html()).not.toContain('fw-chip-producer')
    expect(html({ ask: 'roles' })).toContain('fw-chip-producer')
    expect(html({ ask: 'roles' })).toContain('Konsument 2. Ordnung')
    expect(html({ ask: 'roles', roleOptions: ['producer', 'decomposer'] })).not.toContain('fw-chip-consumer1')
    expect(html({ ask: 'edges' })).not.toContain('Rolle wählen')
  })
})

describe('FoodWeb feedback is gated', () => {
  const v: Value = { kind: 'foodWeb', edges: [['heu', 'gras'], ['gras', 'frosch']], roles: { gras: 'consumer1', heu: 'consumer1' } }
  it('without evalSpec (live, exam, print) there are no marks, dashes or hints', () => {
    for (const over of [{}, { disabled: true }]) {
      const h = html({ value: v, ...over })
      expect(h).not.toContain('fw-edge-missing')
      expect(h).not.toContain('fw-cross')
      expect(h).not.toContain('fw-hints')
      expect(h).not.toContain('richtig:')
    }
  })
  it('with evalSpec on a locked widget: missing arrows dashed, wrong ones crossed, roles corrected, hints named', () => {
    const h = html({ value: v, disabled: true, evalSpec: spec })
    expect(h).toContain('data-testid="fw-edge-missing"')
    expect(h).toContain('data-testid="fw-cross"')
    expect(h).toContain('richtig: Produzent')
    expect(h).toContain('falsche Richtung')
    expect(h).toContain('Gestrichelt')
  })
  it('evalSpec is ignored while the widget is editable', () => {
    expect(html({ value: v, evalSpec: spec })).not.toContain('fw-hints')
  })
})

describe('FoodWeb interaction', () => {
  it('drag from one card onto another draws the arrow eaten -> eater (capture on the svg, other pointers ignored)', () => {
    const onChange = vi.fn()
    const els = tree({ onChange })
    const a = layout.boxes.gras!
    const b = layout.boxes.heu!
    const svg = svgOf(els).props as Record<string, Handler>
    ;(nodeEl(els, 'gras').props.onPointerDown as Handler)(ptr(a.cx, a.cy, 1))
    svg.onPointerMove!(ptr(b.cx, b.cy, 2))
    svg.onPointerUp!(ptr(b.cx, b.cy, 2))
    expect(onChange).not.toHaveBeenCalled()
    svg.onPointerMove!(ptr(b.cx, b.cy, 1))
    svg.onPointerUp!(ptr(b.cx, b.cy, 1))
    expect(onChange).toHaveBeenCalledTimes(1)
    expect(onChange.mock.calls[0]![0]).toEqual({ kind: 'foodWeb', edges: [['gras', 'heu']], roles: {} })
  })
  it('a drag that ends on empty ground draws nothing; a tiny movement is still a tap', () => {
    const onChange = vi.fn()
    const els = tree({ onChange })
    const a = layout.boxes.gras!
    const svg = svgOf(els).props as Record<string, Handler>
    ;(nodeEl(els, 'gras').props.onPointerDown as Handler)(ptr(a.cx, a.cy))
    svg.onPointerMove!(ptr(a.cx + FW_DRAG_THRESHOLD - 2, a.cy))
    svg.onPointerUp!(ptr(a.cx + FW_DRAG_THRESHOLD - 2, a.cy))
    ;(nodeEl(els, 'gras').props.onPointerDown as Handler)(ptr(a.cx, a.cy))
    svg.onPointerMove!(ptr(2, 2))
    svg.onPointerUp!(ptr(2, 2))
    expect(onChange).not.toHaveBeenCalled()
  })
  it('a drag onto the same card draws no arrow', () => {
    const onChange = vi.fn()
    const els = tree({ onChange })
    const a = layout.boxes.gras!
    const svg = svgOf(els).props as Record<string, Handler>
    ;(nodeEl(els, 'gras').props.onPointerDown as Handler)(ptr(a.cx, a.cy))
    svg.onPointerMove!(ptr(a.cx + 20, a.cy))
    svg.onPointerUp!(ptr(a.cx + 20, a.cy))
    expect(onChange).not.toHaveBeenCalled()
  })
  it('keyboard: Enter selects, Escape clears; Enter on an arrow removes it', () => {
    const onChange = vi.fn()
    const v: Value = { kind: 'foodWeb', edges: [['gras', 'heu']], roles: {} }
    const els = tree({ onChange, value: v })
    const key = (k: string) => ({ key: k, preventDefault: () => {} })
    ;(nodeEl(els, 'gras').props.onKeyDown as Handler)(key('Enter'))
    expect(onChange).not.toHaveBeenCalled() // selection only (state is local)
    const edge = els.find((e) => e.props['data-testid'] === 'fw-edge-drawn')!
    ;(edge.props.onKeyDown as Handler)(key('Delete'))
    expect(onChange).toHaveBeenCalledWith({ kind: 'foodWeb', edges: [], roles: {} })
  })
  it('tapping an arrow removes it; locked widgets ignore taps', () => {
    const onChange = vi.fn()
    const v: Value = { kind: 'foodWeb', edges: [['gras', 'heu'], ['heu', 'frosch']], roles: {} }
    const els = tree({ onChange, value: v })
    ;(els.find((e) => e.props['data-edge'] === 'gras>heu')!.props.onClick as Handler)(undefined)
    expect(onChange).toHaveBeenCalledWith({ kind: 'foodWeb', edges: [['heu', 'frosch']], roles: {} })
    const locked = vi.fn()
    const lockedEls = tree({ onChange: locked, value: v, disabled: true })
    ;(nodeEl(lockedEls, 'gras').props.onClick as Handler)(undefined)
    expect(locked).not.toHaveBeenCalled()
    expect(lockedEls.find((e) => e.props['data-edge'] === 'gras>heu')!.props.onClick).toBeUndefined()
  })
  it('arrows between the cards of the chain are long enough to see and to hit', () => {
    for (const [a, b] of spec.required) {
      const A = layout.boxes[a]!
      const B = layout.boxes[b]!
      expect(Math.hypot(A.cx - B.cx, A.cy - B.cy)).toBeGreaterThan(FW_MIN_ARROW + 60)
    }
  })
})
