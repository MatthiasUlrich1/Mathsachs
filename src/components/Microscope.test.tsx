import { createElement, isValidElement, type ReactElement, type ReactNode } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it, vi } from 'vitest'
import type { UserInput } from '../curriculum/types'

// No DOM environment: plain hooks so the element tree can be inspected and the handlers called directly.
vi.mock('react', async (importOriginal) => {
  const actual = await importOriginal<typeof import('react')>()
  return {
    ...actual,
    useId: () => ':r0:',
    useState: <T,>(v: T | (() => T)) => [typeof v === 'function' ? (v as () => T)() : v, () => {}],
  }
})

import { Microscope, type MicroscopeProps } from './Microscope'
import { micBlurFn, micBuildSpec } from '../lib/microscopeLogic'

type Value = Extract<UserInput, { kind: 'microscope' }>
const blank: Value = { kind: 'microscope', parts: {}, eyepiece: null, objective: null, total: '', coarse: null, fine: null }
type El = ReactElement<Record<string, unknown>>
const collect = (node: ReactNode, out: El[] = []): El[] => {
  if (Array.isArray(node)) node.forEach((n) => collect(n, out))
  else if (isValidElement(node)) {
    const el = node as El
    out.push(el)
    if (typeof el.type === 'function') collect((el.type as (p: unknown) => ReactNode)(el.props), out)
    else collect(el.props.children as ReactNode, out)
  }
  return out
}
const partsSpec = micBuildSpec({ parts: ['okular', 'tubus', 'tisch'] })
const partsBase: MicroscopeProps = { mode: 'parts', partIds: partsSpec.partIds, chips: partsSpec.chips, value: blank, onChange: () => {} }
const focusSpec = micBuildSpec({ mode: 'focus', objective: 40, focusAt: 52 })
const focusBase: MicroscopeProps = { mode: 'focus', objective: 40, eyepiece: 10, specimen: 'zwiebel', blurFor: micBlurFn(focusSpec), value: blank, onChange: () => {} }
const magBase: MicroscopeProps = { mode: 'magnify', ask: 'choose', eyepieces: [10], objectives: [4, 10, 40], target: 400, value: blank, onChange: () => {} }
const html = (b: MicroscopeProps, o: Partial<MicroscopeProps> = {}) => renderToStaticMarkup(createElement(Microscope, { ...b, ...o }))
const tree = (b: MicroscopeProps, o: Partial<MicroscopeProps> = {}) => collect(Microscope({ ...b, ...o }) as ReactNode)
const byId = (els: El[], id: string) => els.find((e) => e.props['data-testid'] === id)!

describe('Microscope markup', () => {
  it('is a group, drawing is a group (not an img) and rows / chips are plain buttons', () => {
    const h = html(partsBase)
    expect(h).toContain('role="group"')
    expect(h).not.toContain('role="img"')
    expect(h).toContain('data-testid="mic-row"')
    expect(h).toMatch(/<button[^>]*data-testid="mic-chip"/)
  })
  it('locked: rows and chips are disabled, markers do nothing', () => {
    const els = tree(partsBase, { disabled: true })
    expect(byId(els, 'mic-row').props.disabled).toBe(true)
    expect(byId(els, 'mic-chip').props.disabled).toBe(true)
    expect(els.find((e) => e.props['data-testid'] === 'mic-reset')).toBeUndefined()
    expect(html(partsBase, { disabled: true })).toContain('is-locked')
  })
  it('the view has a blur filter when out of focus and none when sharp; the filter id is unique per instance', () => {
    expect(html(focusBase)).toContain('feGaussianBlur')
    expect(html(focusBase)).toContain('filter="url(#mic-blur-r0)"')
    expect(html(focusBase, { value: { ...blank, coarse: 50, fine: 2 } })).not.toContain('filter="url(')
  })
})

describe('Microscope handlers', () => {
  it('a magnify chip click reports the objective; the reset button clears everything', () => {
    const calls: UserInput[] = []
    const els = tree(magBase, { onChange: (v) => calls.push(v), value: { ...blank, objective: 10 } })
    ;(byId(els, 'mic-objective-40').props.onClick as () => void)()
    expect(calls[0]).toEqual({ ...blank, objective: 40 })
    ;(byId(els, 'mic-turn-next').props.onClick as () => void)()
    expect(calls[1]).toMatchObject({ objective: 40 })
    ;(byId(els, 'mic-reset').props.onClick as () => void)()
    expect(calls[2]).toEqual(blank)
  })
  it('the reset button is disabled while untouched', () => {
    expect(byId(tree(magBase), 'mic-reset').props.disabled).toBe(true)
  })
  it('the total field and the sliders forward their values (snapped)', () => {
    const calls: UserInput[] = []
    const els = tree({ ...magBase, ask: 'compute', eyepiece: 10, objective: 40, target: undefined }, { onChange: (v) => calls.push(v) })
    ;(byId(els, 'mic-total').props.onChange as (e: { target: { value: string } }) => void)({ target: { value: '400' } })
    expect(calls[0]).toMatchObject({ total: '400' })
    const f = tree(focusBase, { onChange: (v) => calls.push(v) })
    ;(byId(f, 'mic-coarse-range').props.onChange as (e: { target: { value: string } }) => void)({ target: { value: '53' } })
    expect(calls[1]).toMatchObject({ coarse: 55 })
    ;(byId(f, 'mic-fine-up').props.onClick as () => void)()
    expect(calls[2]).toMatchObject({ fine: 1 })
    ;(byId(f, 'mic-coarse-up').props.onClick as () => void)()
    expect(calls[3]).toMatchObject({ coarse: 5 })
  })
  it('knob buttons stop at the ends', () => {
    const f = tree(focusBase, { value: { ...blank, coarse: 100, fine: -10 } })
    expect(byId(f, 'mic-coarse-up').props.disabled).toBe(true)
    expect(byId(f, 'mic-fine-down').props.disabled).toBe(true)
  })
  it('hit and touch sizes: range and buttons are 44 px in the stylesheet', async () => {
    const { readFileSync } = await import('node:fs')
    const css = readFileSync('src/components/Microscope.css', 'utf8')
    expect(css).toMatch(/\.mic__range\s*\{[^}]*height:\s*44px/)
    expect(css).toMatch(/min-height:\s*44px/)
  })
})
