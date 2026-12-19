import { readFileSync } from 'node:fs'
import { createElement, isValidElement, type ReactElement, type ReactNode } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it, vi } from 'vitest'
import { punnettTask } from '../curriculum/taskHelpers'
import type { UserInput } from '../curriculum/types'
import { PunnettView, type PunnettViewProps } from './Punnett'
import { TaskInteractive } from './TaskMedia'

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
const byTestId = (els: El[], id: string) => els.find((e) => e.props['data-testid'] === id)

const empty = { kind: 'punnett' as const, cols: [], rows: [], cells: [] }
const props = (over: Partial<PunnettViewProps> = {}): PunnettViewProps => ({
  parent1: 'Aa',
  parent2: 'Aa',
  value: empty,
  onChange: () => {},
  activeId: null,
  onActive: () => {},
  ...over,
})
const view = (p: PunnettViewProps) => collect(PunnettView(p))
const html = (p: PunnettViewProps) => renderToStaticMarkup(createElement(PunnettView, p))
const count = (h: string, re: RegExp) => (h.match(re) ?? []).length

describe('Punnett render', () => {
  it('full mode: one text input per gamete slot and cell, grouped, no role=img, case-safe attributes', () => {
    const h = html(props())
    expect(count(h, /<input /g)).toBe(2 + 2 + 4)
    expect(h).toContain('role="group"')
    expect(h).not.toContain('role="img"')
    expect(h).toContain('autoCapitalize="off"')
    expect(h).toContain('autoCorrect="off"')
    expect(h).toContain('spellcheck="false"')
    expect(h).toContain('aria-label="Keimzelle von Elter 1, Spalte 1"')
    expect(h).toContain('aria-label="Keimzelle von Elter 2, Zeile 2"')
    expect(h).toContain('aria-label="Genotyp des Nachkommen, Zeile 2, Spalte 1"')
    expect(h).toContain('Elter 1 (oben):')
  })

  it('dihybrid has 4 + 4 + 16 inputs, X-linked shows superscript alleles and parent names', () => {
    expect(count(html(props({ parent1: 'AaBb', parent2: 'AaBb' })), /<input /g)).toBe(24)
    const h = html(props({ parent1: 'XAXa', parent2: 'XaY', xLinked: true }))
    expect(h).toContain('<sup>A</sup>')
    expect(h).toContain('Mutter (oben):')
    expect(h).toContain('Vater (links):')
    expect(h).toContain('data-testid="punnett-chip-XA"')
    expect(h).toContain('data-testid="punnett-chip-Y"')
  })

  it('grid mode: axes are given (no axis inputs), given cells are not inputs', () => {
    const h = html(props({ mode: 'grid', givenCells: [0] }))
    expect(count(h, /<input /g)).toBe(3)
    expect(h).toContain('data-testid="punnett-given-c0"')
    expect(h).toContain('data-testid="punnett-given-g0"')
    expect(h).not.toContain('data-testid="punnett-c0"')
  })

  it('gametes mode: only the axes, no grid', () => {
    const h = html(props({ mode: 'gametes' }))
    expect(count(h, /<input /g)).toBe(4)
    expect(h).not.toContain('data-testid="punnett-g0"')
  })

  it('start state shows nothing of the solution (empty fields, no offspring genotype text)', () => {
    const h = html(props({ parent1: 'AaBb', parent2: 'AaBb' }))
    expect(h).not.toContain('AABB')
    expect(h).not.toContain('aabb')
    expect(count(h, /value=""/g)).toBe(24)
    expect(h).not.toContain('punnett__mark')
    expect(h).not.toContain('punnett-solution')
  })

  it('an invalid cross shows an alert instead of crashing', () => {
    expect(html(props({ parent2: 'Q' }))).toContain('role="alert"')
  })

  it('disabled: inputs are disabled and the palette is gone', () => {
    const h = html(props({ disabled: true }))
    expect(count(h, /disabled=""/g)).toBe(8)
    expect(h).not.toContain('punnett__palette')
  })

  it('palette: one draggable chip per allele plus backspace / clear, 44 px targets in the CSS', () => {
    const h = html(props({ parent1: 'AaBb', parent2: 'AaBb' }))
    for (const t of ['A', 'a', 'B', 'b']) expect(h).toContain(`data-testid="punnett-chip-${t}"`)
    expect(count(h, /draggable="true"/g)).toBe(4)
    expect(h).toContain('data-testid="punnett-backspace"')
    const css = readFileSync('src/components/Punnett.css', 'utf8')
    expect(css).toMatch(/\.punnett__chip \{[^}]*min-height: 44px/)
    expect(css).toMatch(/\.punnett__input,\s*\.punnett__given \{[^}]*height: 44px/)
    expect(css).toContain('touch-action: manipulation')
    expect(css).not.toContain('touch-action: none')
    expect(css).not.toMatch(/#[0-9a-fA-F]{3,8}\b|rgb\(/)
  })
})

describe('Punnett interaction (handlers)', () => {
  it('typing sets the slot and keeps the other slots', () => {
    const onChange = vi.fn()
    const els = view(props({ onChange, value: { kind: 'punnett', cols: ['A'], rows: [], cells: [] } }))
    const cell = byTestId(els, 'punnett-g2')!
    ;(cell.props.onChange as (e: { target: { value: string } }) => void)({ target: { value: 'Aa' } })
    expect(onChange).toHaveBeenCalledWith({ kind: 'punnett', cols: ['A'], rows: [], cells: ['', '', 'Aa'] })
  })

  it('focus marks the slot active', () => {
    const onActive = vi.fn()
    const input = byTestId(view(props({ onActive })), 'punnett-r1')!
    ;(input.props.onFocus as () => void)()
    expect(onActive).toHaveBeenCalledWith('r1')
  })

  it('palette tap writes into the active slot, else into the first empty slot', () => {
    const onChange = vi.fn()
    const onActive = vi.fn()
    const chip = (p: PunnettViewProps) => byTestId(view(p), 'punnett-chip-a')!
    ;(chip(props({ onChange, onActive, activeId: 'g1', value: { kind: 'punnett', cols: [], rows: [], cells: ['', 'A'] } })).props.onClick as () => void)()
    expect(onChange).toHaveBeenLastCalledWith({ kind: 'punnett', cols: [], rows: [], cells: ['', 'Aa'] })
    ;(chip(props({ onChange, onActive, value: { kind: 'punnett', cols: ['A'], rows: [], cells: [] } })).props.onClick as () => void)()
    expect(onActive).toHaveBeenLastCalledWith('c1')
    expect(onChange).toHaveBeenLastCalledWith({ kind: 'punnett', cols: ['A', 'a'], rows: [], cells: [] })
  })

  it('palette stops at the slot limit; backspace and clear act on the active slot', () => {
    const onChange = vi.fn()
    const full = { kind: 'punnett' as const, cols: ['A'], rows: [], cells: [] }
    const chip = byTestId(view(props({ onChange, activeId: 'c0', value: full })), 'punnett-chip-a')!
    ;(chip.props.onClick as () => void)() // gamete slot allows 2 characters
    ;(chip.props.onClick as () => void)()
    expect(onChange).toHaveBeenLastCalledWith({ kind: 'punnett', cols: ['Aa'], rows: [], cells: [] })
    const two = { ...full, cols: ['Aa'] }
    const stopped = byTestId(view(props({ onChange, activeId: 'c0', value: two })), 'punnett-chip-a')!
    onChange.mockClear()
    ;(stopped.props.onClick as () => void)()
    expect(onChange).toHaveBeenCalledWith({ kind: 'punnett', cols: ['Aa'], rows: [], cells: [] })
    const back = byTestId(view(props({ onChange, activeId: 'c0', value: two })), 'punnett-backspace')!
    ;(back.props.onClick as () => void)()
    expect(onChange).toHaveBeenLastCalledWith({ kind: 'punnett', cols: ['A'], rows: [], cells: [] })
    const clr = byTestId(view(props({ onChange, activeId: 'c0', value: two })), 'punnett-clear')!
    ;(clr.props.onClick as () => void)()
    expect(onChange).toHaveBeenLastCalledWith({ kind: 'punnett', cols: [''], rows: [], cells: [] })
  })

  it('palette buttons keep the input focus (mousedown prevented) and carry the token for drag', () => {
    const chip = byTestId(view(props()), 'punnett-chip-A')!
    const preventDefault = vi.fn()
    ;(chip.props.onMouseDown as (e: { preventDefault: () => void }) => void)({ preventDefault })
    expect(preventDefault).toHaveBeenCalled()
    const setData = vi.fn()
    ;(chip.props.onDragStart as (e: { dataTransfer: { setData: typeof setData } }) => void)({ dataTransfer: { setData } })
    expect(setData).toHaveBeenCalledWith('text/plain', 'A')
  })

  it('Enter / ArrowDown / ArrowUp move between slots, typing never does', () => {
    const onNavigate = vi.fn()
    const input = byTestId(view(props({ onNavigate })), 'punnett-g0')!
    const key = (k: string) => {
      const preventDefault = vi.fn()
      ;(input.props.onKeyDown as (e: { key: string; preventDefault: () => void }) => void)({ key: k, preventDefault })
      return preventDefault
    }
    key('Enter')
    key('ArrowDown')
    key('ArrowUp')
    const letter = key('a')
    expect(onNavigate.mock.calls).toEqual([['g0', 1], ['g0', 1], ['g0', -1]])
    expect(letter).not.toHaveBeenCalled()
  })
})

describe('Punnett feedback gating', () => {
  const task = punnettTask({ question: 'q', parent1: 'Aa', parent2: 'Aa', solution: 's', explanation: 'e' })
  const wrong: UserInput = { kind: 'punnett', cols: ['A', 'a'], rows: ['A', 'a'], cells: ['AA', 'aa', 'Aa', 'aa'] }
  const render = (extra: Record<string, unknown>) =>
    renderToStaticMarkup(createElement(TaskInteractive, { task, value: wrong, onChange: () => {}, ...extra }))

  it('exam / worksheet / locked without evaluation: no marks, no correct square', () => {
    for (const extra of [{}, { disabled: true }, { allAtOnce: true }, { showSolution: true }]) {
      const h = render(extra)
      expect(h, JSON.stringify(extra)).not.toContain('punnett-solution')
      expect(h).not.toContain('Richtig wäre')
      expect(h).not.toContain('punnett__mark')
      expect(h).not.toContain('punnett__input--bad')
    }
  })

  it('only after evaluation (disabled + showSolution): marks per slot and the correct square', () => {
    const h = render({ disabled: true, showSolution: true })
    expect(h).toContain('Richtig wäre')
    expect(count(h, /punnett__input--ok/g)).toBe(7)
    expect(count(h, /punnett__input--bad/g)).toBe(1)
    expect(h).toContain('aria-invalid="true"')
    expect(h).toContain('>falsch<')
    expect(h).toContain('>richtig<')
    expect(h).toContain('data-testid="punnett-solution"')
  })

  it('the solution square follows the learner\'s own axis order (swapped columns stay correct)', () => {
    const swapped: UserInput = { kind: 'punnett', cols: ['a', 'A'], rows: ['A', 'a'], cells: ['Aa', 'AA', 'aa', 'Aa'] }
    const h = renderToStaticMarkup(createElement(TaskInteractive, { task, value: swapped, onChange: () => {}, disabled: true, showSolution: true }))
    expect(count(h, /punnett__input--bad/g)).toBe(0)
    expect(count(h, /punnett__input--ok/g)).toBe(8)
  })

  it('TaskInteractive wires the widget: tag, props and onChange', () => {
    const h = render({})
    expect(h).toContain('data-testid="punnett"')
    expect(count(h, /<input /g)).toBe(8)
  })
})
