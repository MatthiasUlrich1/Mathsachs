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

import { CurveDraw, type CurveDrawProps } from './CurveDraw'
import { cdBuildSpec, CD_HIT_R, CD_VIEWBOX_H, CD_VIEWBOX_W, CD_X0, CD_Y_BASE, cdExtentFits, cdTextExtents, cdXToSvg, cdYToSvg } from '../lib/curveDrawLogic'

type Value = Extract<UserInput, { kind: 'curveDraw' }>
const blank: Value = { kind: 'curveDraw', mode: 'draw', curve: [] }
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
const X = { min: 0, max: 4, step: 1, label: 'Zeit t in s' }
const Y = { min: 0, max: 80, step: 10, label: 'Strecke s in m' }
const base: CurveDrawProps = { xAxis: X, yAxis: Y, value: blank, onChange: () => {} }
const tree = (over: Partial<CurveDrawProps> = {}) => collect(CurveDraw({ ...base, ...over }) as ReactNode)
const svgOf = (els: El[]) => els.find((e) => e.type === 'svg')!
const plot = (els: El[]) => els.find((e) => e.props['data-testid'] === 'cd-plot')!
type Handler = (e: unknown) => void
const ptr = (clientX: number, clientY: number, pointerId = 1) => ({ clientX, clientY, pointerId, stopPropagation: () => {} })

describe('CurveDraw markup', () => {
  it('renders a group svg with plot area, toolbar, axis texts and no curve', () => {
    const html = renderToStaticMarkup(createElement(CurveDraw, { ...base, instruction: 'Zeichne.' }))
    expect(html).toContain('role="group"')
    expect(html).not.toContain('role="img"')
    expect(html).toContain(`viewBox="0 0 ${CD_VIEWBOX_W} ${CD_VIEWBOX_H}"`)
    for (const t of ['Zeichnen', 'Punkte', 'Rückgängig', 'Löschen', 'Zeit t in s', 'Strecke s in m', 'Zeichne.']) expect(html).toContain(t)
    expect(html).not.toContain('cd-curve')
    expect(html).not.toContain('cd-reference')
  })
  it('only the drawing area blocks touch scrolling (CSS) and every text fits the viewBox', async () => {
    const fs = await import('node:fs')
    const css = fs.readFileSync('src/components/CurveDraw.css', 'utf8')
    expect(css).toMatch(/\.curve-draw__plot\s*\{[^}]*touch-action:\s*none/)
    expect(css).not.toMatch(/\.curve-draw__svg\s*\{[^}]*touch-action:\s*none/)
    expect(css).toMatch(/\.curve-draw__tool\s*\{[^}]*touch-action:\s*manipulation/)
    for (const e of cdTextExtents(X, Y)) expect(cdExtentFits(e)).toBe(true)
  })
  it('shows support points as focusable sliders with a hit area of at least 22', () => {
    const v: Value = { kind: 'curveDraw', mode: 'points', curve: [[0, 0], [4, 80]], anchors: [[0, 0], [4, 80]] }
    const els = tree({ value: v })
    const anchors = els.filter((e) => e.props['data-testid'] === 'cd-anchor')
    expect(anchors).toHaveLength(2)
    expect(anchors[0]!.props.role).toBe('slider')
    expect(anchors[0]!.props.tabIndex).toBe(0)
    const hit = els.filter((e) => e.props['data-testid'] === 'cd-hit')
    expect(Number(hit[0]!.props.r)).toBeGreaterThanOrEqual(22)
    expect(CD_HIT_R).toBeGreaterThanOrEqual(22)
  })
  it('after checking: reference, miss marks and legend; before: none', () => {
    const drawn: Value = { kind: 'curveDraw', mode: 'draw', curve: [[0, 0], [4, 0]] }
    const ref: Array<[number, number]> = [[0, 0], [2, 20], [4, 80]]
    const live = tree({ value: drawn, reference: ref, tolerance: {} })
    expect(live.find((e) => e.props['data-testid'] === 'cd-reference')).toBeUndefined()
    const done = tree({ value: drawn, reference: ref, tolerance: {}, disabled: true })
    expect(done.find((e) => e.props['data-testid'] === 'cd-reference')).toBeDefined()
    expect(done.filter((e) => e.props['data-testid'] === 'cd-miss').length).toBeGreaterThan(0)
    const html = renderToStaticMarkup(createElement(CurveDraw, { ...base, value: drawn, reference: ref, tolerance: {}, disabled: true }))
    expect(html).toContain('Sollkurve')
    expect(html).toContain('aria-disabled="true"')
    expect(html).not.toContain('Zeichnen</button>') // toolbar hidden when locked
  })
  it('warns when the curve runs backwards', () => {
    const html = renderToStaticMarkup(createElement(CurveDraw, { ...base, value: { kind: 'curveDraw', mode: 'draw', curve: [[0, 0], [3, 10], [1, 20]] } }))
    expect(html).toContain('läuft an einer Stelle zurück')
  })
})

describe('CurveDraw interaction', () => {
  it('freehand: a stroke over the plot emits a smooth curve; a tap emits nothing; other pointers are ignored', () => {
    const onChange = vi.fn()
    const els = tree({ onChange })
    const svg = svgOf(els).props as Record<string, Handler>
    const down = plot(els).props.onPointerDown as Handler
    down(ptr(100, 200, 1))
    svg.onPointerMove!(ptr(150, 190, 2)) // other pointer: ignored
    for (let i = 0; i <= 30; i++) svg.onPointerMove!(ptr(100 + i * 10, 200 - i * 3, 1))
    svg.onPointerUp!(ptr(400, 110, 2)) // other pointer: does not end the stroke
    expect(onChange).not.toHaveBeenCalled()
    svg.onPointerUp!(ptr(400, 110, 1))
    expect(onChange).toHaveBeenCalledTimes(1)
    const v = onChange.mock.calls[0]![0] as Value
    expect(v.kind).toBe('curveDraw')
    expect(v.mode).toBe('draw')
    expect(v.curve.length).toBeGreaterThan(10)
    for (const [x, y] of v.curve) {
      expect(x).toBeGreaterThanOrEqual(0)
      expect(x).toBeLessThanOrEqual(4)
      expect(y).toBeGreaterThanOrEqual(0)
      expect(y).toBeLessThanOrEqual(80)
    }
    const tapped = vi.fn()
    const els2 = tree({ onChange: tapped })
    ;(plot(els2).props.onPointerDown as Handler)(ptr(120, 120, 1))
    ;(svgOf(els2).props as Record<string, Handler>).onPointerUp!(ptr(120, 120, 1))
    expect(tapped).not.toHaveBeenCalled()
  })
  it('does nothing when disabled', () => {
    const onChange = vi.fn()
    const els = tree({ onChange, disabled: true })
    ;(plot(els).props.onPointerDown as Handler)(ptr(120, 120))
    ;(svgOf(els).props as Record<string, Handler>).onPointerUp!(ptr(120, 120))
    expect(onChange).not.toHaveBeenCalled()
  })
  it('points mode: a tap sets a support point and the spline passes through it', () => {
    const onChange = vi.fn()
    const els = tree({ value: { kind: 'curveDraw', mode: 'points', curve: [] }, onChange })
    ;(plot(els).props.onPointerDown as Handler)(ptr(cdXToSvg(2, X), cdYToSvg(20, Y)))
    const v = onChange.mock.calls[0]![0] as Value
    expect(v.mode).toBe('points')
    expect(v.anchors).toHaveLength(1)
    expect(v.anchors![0]![0]).toBeCloseTo(2, 1)
    expect(v.anchors![0]![1]).toBeCloseTo(20, 0)
  })
  it('keyboard: arrows move a support point, Delete removes it, "Punkt hinzufügen" adds one', () => {
    const onChange = vi.fn()
    const v: Value = { kind: 'curveDraw', mode: 'points', curve: [[1, 10], [3, 40]], anchors: [[1, 10], [3, 40]] }
    const els = tree({ value: v, onChange })
    const a0 = els.find((e) => e.props['data-testid'] === 'cd-anchor' && e.props['data-index'] === 0)!
    const keyDown = a0.props.onKeyDown as Handler
    const prevent = vi.fn()
    keyDown({ key: 'ArrowUp', shiftKey: false, preventDefault: prevent })
    expect(prevent).toHaveBeenCalled()
    const moved = onChange.mock.calls[0]![0] as Value
    expect(moved.anchors![0]![1]).toBeGreaterThan(10)
    keyDown({ key: 'Delete', shiftKey: false, preventDefault: () => {} })
    expect((onChange.mock.calls[1]![0] as Value).anchors).toHaveLength(1)
    const add = els.find((e) => e.props['data-testid'] === 'cd-add')!
    ;(add.props.onClick as () => void)()
    expect((onChange.mock.calls[2]![0] as Value).anchors).toHaveLength(3)
  })
  it('clear empties the curve; the mode buttons keep the curve', () => {
    const onChange = vi.fn()
    const v: Value = { kind: 'curveDraw', mode: 'draw', curve: [[0, 0], [4, 80]] }
    const els = tree({ value: v, onChange })
    ;(els.find((e) => e.props['data-testid'] === 'cd-clear')!.props.onClick as () => void)()
    expect((onChange.mock.calls[0]![0] as Value).curve).toEqual([])
    ;(els.find((e) => e.props['data-testid'] === 'cd-mode-points')!.props.onClick as () => void)()
    const sw = onChange.mock.calls[1]![0] as Value
    expect(sw.mode).toBe('points')
    expect(sw.curve).toEqual(v.curve)
  })
  it('the grab area reaches beyond the axes, so a stroke can start at the origin', () => {
    const p = plot(tree()).props as { x: number; y: number; width: number; height: number }
    expect(p.x).toBeLessThan(CD_X0)
    expect(p.y + p.height).toBeGreaterThan(CD_Y_BASE)
    expect(p.x).toBeGreaterThan(0)
  })

  it('the frame geometry sits inside the viewBox', () => {
    expect(CD_X0).toBeGreaterThan(0)
    expect(CD_Y_BASE + 42).toBeLessThan(CD_VIEWBOX_H)
  })
})

describe('CurveDraw feedback, reset and layout', () => {
  const rspec = cdBuildSpec({
    xAxis: { min: 0, max: 100, step: 10 },
    yAxis: { min: 0, max: 10, step: 2 },
    features: [
      { type: 'maximum', x: 50, tol: 6 },
      { type: 'monotonic', dir: 'increasing', from: 0, to: 45 },
    ],
  })
  const line: Value = { kind: 'curveDraw', mode: 'draw', curve: [[0, 5], [100, 5]] }
  const lineProps: Partial<CurveDrawProps> = { xAxis: rspec.x, yAxis: rspec.y, value: line, reference: [[0, 1], [50, 9], [100, 1]], evalSpec: rspec, disabled: true }

  it('lists the unmet features as sentences after checking, not before', () => {
    const html = renderToStaticMarkup(createElement(CurveDraw, { ...base, ...lineProps }))
    expect(html).toContain('cd-hints')
    expect(html).toContain('Das Maximum der Kurve soll bei x = 50')
    expect(html).toContain('soll die Kurve steigen')
    const before = renderToStaticMarkup(createElement(CurveDraw, { ...base, ...lineProps, reference: undefined, disabled: false }))
    expect(before).not.toContain('cd-hints')
    const good = Array.from({ length: 51 }, (_, i) => [i * 2, 1 + 9 / (1 + ((i * 2 - 50) / 9) ** 2)] as [number, number])
    const ok = renderToStaticMarkup(createElement(CurveDraw, { ...base, ...lineProps, value: { ...line, curve: good } }))
    expect(ok).not.toContain('cd-hints')
  })

  it('keeps both point buttons in the toolbar in draw mode (hidden, not focusable) so the layout is stable', () => {
    const draw = renderToStaticMarkup(createElement(CurveDraw, base))
    const pts = renderToStaticMarkup(createElement(CurveDraw, { ...base, value: { kind: 'curveDraw', mode: 'points', curve: [] } }))
    for (const h of [draw, pts]) {
      expect(h).toContain('Punkt hinzufügen')
      expect(h).toContain('Punkt entfernen')
    }
    expect(draw).toContain('is-reserved')
    expect(draw).toContain('aria-hidden="true"')
    expect(pts).not.toContain('is-reserved')
    const fs = require('node:fs') as typeof import('node:fs')
    expect(fs.readFileSync('src/components/CurveDraw.css', 'utf8')).toMatch(/is-reserved \.curve-draw__tool\s*\{[^}]*visibility:\s*hidden/)
  })
})
