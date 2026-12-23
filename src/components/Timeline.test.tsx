import { createElement, isValidElement, type ReactElement, type ReactNode } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it, vi } from 'vitest'
import fs from 'node:fs'
import type { UserInput } from '../curriculum/types'

// No DOM environment: plain hooks so the element tree can be inspected and the handlers called directly.
const state = vi.hoisted(() => ({ selected: null as string | null }))
vi.mock('react', async (importOriginal) => {
  const actual = await importOriginal<typeof import('react')>()
  return {
    ...actual,
    useRef: <T,>(v: T) => ({ current: v }),
    useState: () => [state.selected, (v: string | null) => (state.selected = v)],
  }
})

import { Timeline, type TimelineProps } from './Timeline'
import { tlBuildAxis, tlBuildPlace, tlEmptyInput } from '../lib/timelineLogic'

type Value = Extract<UserInput, { kind: 'timeline' }>
const blank: Value = { kind: 'timeline', ...tlEmptyInput() }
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
// Without a measured board the pointer x is read as percent of the axis.
const axisInput = { min: 1400, max: 1500, step: 1, tickStep: 50 }
const axis = tlBuildAxis(axisInput)
const spec = tlBuildPlace(axisInput, [
  { label: 'Alpha', year: 1410 },
  { label: 'Beta', year: 1450 },
  { label: 'Gamma', year: 1490 },
])
const base: TimelineProps = { mode: 'place', axis, cards: spec.events.map(({ id, label }) => ({ id, label })), value: blank, onChange: () => {} }
const tree = (over: Partial<TimelineProps> = {}) => collect(Timeline({ ...base, ...over }) as ReactNode)
const html = (over: Partial<TimelineProps> = {}) => renderToStaticMarkup(createElement(Timeline, { ...base, ...over }))
const byId = (els: El[], testid: string, id?: string) => els.find((e) => e.props['data-testid'] === testid && (!id || e.props['data-id'] === id))!
type H = (e: unknown) => void
const call = (el: El, name: string, e: Record<string, unknown> = {}) => (el.props[name] as H)({ stopPropagation: () => {}, preventDefault: () => {}, ...e })

describe('Timeline markup', () => {
  it('one row per card, supply first, no solution before checking', () => {
    state.selected = null
    const h = html()
    expect(h.match(/class="timeline__row"/g)).toHaveLength(3)
    expect(h).toContain('noch nicht gelegt')
    expect(h).not.toContain('1410')
    expect(h).not.toContain('tl-target')
    expect(h).not.toContain('timeline__guide')
    expect(h).not.toContain('timeline__year')
  })
  it('placed cards show the chosen year and a guide line; rows keep their order', () => {
    const h = html({ value: { ...blank, positions: { e2: 1430 } } })
    expect(h.match(/timeline__guide/g)).toHaveLength(1)
    expect(h).toContain('>1430<')
    expect([...h.matchAll(/data-id="(e\d)"/g)].map((m) => m[1])).toEqual(['e1', 'e2', 'e3'])
  })
  it('tap targets are at least 44 px and cards do not scroll the page', () => {
    const css = fs.readFileSync('src/components/Timeline.css', 'utf8')
    expect(css).toMatch(/\.timeline__tool\s*\{[^}]*min-height:\s*44px/)
    expect(css).toMatch(/\.timeline__input\s*\{[^}]*min-height:\s*44px/)
    expect(css).toMatch(/\.timeline__card\s*\{[^}]*min-height:\s*50px/)
    expect(css).toMatch(/\.timeline__card\s*\{[^}]*touch-action:\s*none/)
  })
})

describe('Timeline interaction', () => {
  it('tap card, tap board', () => {
    state.selected = null
    const onChange = vi.fn()
    call(byId(tree({ onChange }), 'tl-card', 'e1'), 'onClick')
    expect(state.selected).toBe('e1')
    call(byId(tree({ onChange }), 'tl-board'), 'onClick', { clientX: 40 })
    expect(onChange).toHaveBeenLastCalledWith({ ...blank, positions: { e1: 1440 } })
  })
  it('a tap on the board without a chosen card does nothing', () => {
    state.selected = null
    const onChange = vi.fn()
    call(byId(tree({ onChange }), 'tl-board'), 'onClick', { clientX: 40 })
    expect(onChange).not.toHaveBeenCalled()
  })
  it('drag, other pointers ignored, the click after the drag is swallowed', () => {
    state.selected = null
    const onChange = vi.fn()
    const els = tree({ onChange })
    const card = byId(els, 'tl-card', 'e3')
    const board = byId(els, 'tl-board')
    call(card, 'onPointerDown', { pointerId: 1, clientX: 10, clientY: 0 })
    call(board, 'onPointerMove', { pointerId: 2, clientX: 70 })
    expect(onChange).not.toHaveBeenCalled()
    call(board, 'onPointerMove', { pointerId: 1, clientX: 70 })
    call(board, 'onPointerUp', { pointerId: 1, clientX: 70 })
    expect(onChange).toHaveBeenLastCalledWith({ ...blank, positions: { e3: 1470 } })
    call(card, 'onClick')
    expect(state.selected).toBe('e3')
  })
  it('keyboard: first arrow parks in the middle, Shift is ten steps, Delete removes', () => {
    state.selected = null
    const onChange = vi.fn()
    call(byId(tree({ onChange }), 'tl-card', 'e1'), 'onKeyDown', { key: 'ArrowLeft', shiftKey: false })
    expect(onChange).toHaveBeenLastCalledWith({ ...blank, positions: { e1: 1450 } })
    const value: Value = { ...blank, positions: { e1: 1450 } }
    call(byId(tree({ onChange, value }), 'tl-card', 'e1'), 'onKeyDown', { key: 'ArrowRight', shiftKey: true })
    expect(onChange).toHaveBeenLastCalledWith({ ...blank, positions: { e1: 1460 } })
    call(byId(tree({ onChange, value }), 'tl-card', 'e1'), 'onKeyDown', { key: 'Delete', shiftKey: false })
    expect(onChange).toHaveBeenLastCalledWith(blank)
  })
  it('span: two taps, drag across the axis, keys on the ends', () => {
    state.selected = null
    const onChange = vi.fn()
    const span = { mode: 'span' as const, cards: undefined, onChange }
    call(byId(tree(span), 'tl-board'), 'onClick', { clientX: 20 })
    expect(onChange).toHaveBeenLastCalledWith({ ...blank, span: [1420, null] })
    state.selected = null
    call(byId(tree({ ...span, value: { ...blank, span: [1420, null] } }), 'tl-board'), 'onClick', { clientX: 60 })
    expect(onChange).toHaveBeenLastCalledWith({ ...blank, span: [1420, 1460] })
    const board = byId(tree(span), 'tl-board')
    call(board, 'onPointerDown', { pointerId: 3, clientX: 30, clientY: 0 })
    call(board, 'onPointerMove', { pointerId: 3, clientX: 80 })
    expect(onChange).toHaveBeenLastCalledWith({ ...blank, span: [1430, 1480] })
    call(byId(tree(span), 'tl-card', 'a'), 'onKeyDown', { key: 'ArrowRight', shiftKey: false })
    expect(onChange).toHaveBeenLastCalledWith({ ...blank, span: [1400, null] })
    call(byId(tree(span), 'tl-card', 'b'), 'onKeyDown', { key: 'End', shiftKey: false })
    expect(onChange).toHaveBeenLastCalledWith({ ...blank, span: [null, 1500] })
  })
  it('duration: typed text, marked period visible', () => {
    const onChange = vi.fn()
    const over = { mode: 'duration' as const, cards: undefined, given: { from: 1410, to: 1450 }, onChange }
    expect(html(over)).toContain('von 1410 bis 1450')
    call(byId(tree(over), 'tl-duration'), 'onChange', { target: { value: '40' } })
    expect(onChange).toHaveBeenLastCalledWith({ ...blank, duration: '40' })
  })
  it('locked: nothing changes', () => {
    state.selected = null
    const onChange = vi.fn()
    const els = tree({ onChange, disabled: true })
    call(byId(els, 'tl-card', 'e1'), 'onKeyDown', { key: 'ArrowLeft' })
    call(byId(els, 'tl-board'), 'onClick', { clientX: 40 })
    expect(onChange).not.toHaveBeenCalled()
  })
})
