import { readFileSync } from 'node:fs'
import { createElement, isValidElement, type ReactElement, type ReactNode } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it, vi } from 'vitest'
import { pedigreeTask } from '../curriculum/taskHelpers'
import type { UserInput } from '../curriculum/types'
import { ALBINISMUS, ROTGRUEN } from '../lib/pedigreeExamples'
import { PED_HIT } from '../lib/pedigreeLogic'
import { PedigreeView, type PedigreeViewProps } from './Pedigree'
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
const count = (h: string, re: RegExp) => (h.match(re) ?? []).length

const empty = { kind: 'pedigree' as const, mode: null, marked: [], genotypes: {} }
const props = (over: Partial<PedigreeViewProps> = {}): PedigreeViewProps => ({
  persons: ALBINISMUS,
  ask: ['mode', 'genotypes'],
  askPersons: ['II-2', 'II-3'],
  reason: true,
  value: empty,
  onChange: () => {},
  activeId: null,
  onActive: () => {},
  tool: 'genotype',
  onTool: () => {},
  ...over,
})
const view = (p: PedigreeViewProps) => collect(PedigreeView(p))
const html = (p: PedigreeViewProps) => renderToStaticMarkup(createElement(PedigreeView, p))

describe('Pedigree render', () => {
  it('svg is a labelled group (no role=img), every person is drawn with its id', () => {
    const h = html(props())
    expect(h).toContain('role="group"')
    expect(h).not.toContain('<svg role="img"')
    expect(h).not.toMatch(/<svg[^>]*role="img"/)
    expect(h).toContain('aria-label="Stammbaum mit 8 Personen in 3 Generationen"')
    for (const p of ALBINISMUS) expect(h).toContain(`data-testid="pedigree-person-${p.id}"`)
    expect(h).toContain('>III<')
  })

  it('filled / half filled symbols follow the data', () => {
    const els = view(props({ persons: ALBINISMUS.map((p) => (p.id === 'II-2' ? { ...p, heterozygous: true } : p)) }))
    const fills = (id: string) => collect(byTestId(els, `pedigree-person-${id}`)).filter((e) => e.props.className === 'pedigree__fill').length
    expect(fills('II-1')).toBe(1)
    expect(fills('II-2')).toBe(1)
    expect(fills('I-1')).toBe(0)
    const half = collect(byTestId(els, 'pedigree-person-II-2')).find((e) => e.props.className === 'pedigree__fill')!
    const full = collect(byTestId(els, 'pedigree-person-II-1')).find((e) => e.props.className === 'pedigree__fill')!
    expect(half.props.d).not.toBe(full.props.d)
  })

  it('only the asked persons are focusable buttons with a hit area of at least 44 units', () => {
    const els = view(props({ reason: false, ask: ['genotypes'], givenInheritance: 'ar' }))
    const buttons = els.filter((e) => e.props.role === 'button' && String(e.props['data-testid']).startsWith('pedigree-person-'))
    expect(buttons.map((b) => b.props['data-testid'])).toEqual(['pedigree-person-II-2', 'pedigree-person-II-3'])
    for (const b of buttons) {
      expect(b.props.tabIndex).toBe(0)
      const hit = collect(b).find((e) => e.props.className === 'pedigree__hit')!
      expect(Number(hit.props.width)).toBeGreaterThanOrEqual(PED_HIT)
      expect(Number(hit.props.height)).toBeGreaterThanOrEqual(PED_HIT)
    }
  })

  it('disabled: nothing is selectable', () => {
    const els = view(props({ disabled: true }))
    expect(els.filter((e) => e.props.role === 'button').length).toBe(0)
  })

  it('mode question: four radios, genotype chips wait for a mode, X-linked chips use superscripts', () => {
    const els = view(props({ activeId: 'II-2' }))
    for (const m of ['ad', 'ar', 'xr', 'xd']) expect(byTestId(els, `pedigree-mode-${m}`)).toBeTruthy()
    expect(html(props({ activeId: 'II-2' }))).toContain('Wähle zuerst den Erbgang')
    const h = html(props({ persons: ROTGRUEN, askPersons: ['III-2'], activeId: 'III-2', value: { ...empty, mode: 'xr' } }))
    expect(h).toContain('data-testid="pedigree-chip-XAXA"')
    expect(h).toContain('<sup>A</sup>')
    expect(h).not.toContain('data-testid="pedigree-chip-XAY"')
  })

  it('given mode (not asked): shown as text, chips need no choice, no mode radios', () => {
    const h = html(props({ ask: ['genotypes'], reason: false, givenInheritance: 'ar', activeId: 'II-2' }))
    expect(h).not.toContain('pedigree-mode-')
    expect(h).toContain('autosomal-rezessiv')
    expect(h).toContain('data-testid="pedigree-chip-Aa"')
  })

  it('invalid pedigree shows an alert instead of crashing', () => {
    expect(html(props({ persons: [{ id: 'X', sex: 'm', affected: false }] }))).toContain('role="alert"')
  })
})

describe('Pedigree interaction', () => {
  it('tapping / Enter / Space on an asked person selects it, other keys do nothing', () => {
    const onActive = vi.fn()
    const person = byTestId(view(props({ onActive })), 'pedigree-person-II-2')!
    ;(person.props.onClick as () => void)()
    for (const k of ['Enter', ' ']) {
      const preventDefault = vi.fn()
      ;(person.props.onKeyDown as (e: unknown) => void)({ key: k, preventDefault })
      expect(preventDefault).toHaveBeenCalled()
    }
    ;(person.props.onKeyDown as (e: unknown) => void)({ key: 'a', preventDefault: vi.fn() })
    expect(onActive).toHaveBeenCalledTimes(3)
    expect(onActive).toHaveBeenCalledWith('II-2')
  })

  it('mark tool: every person toggles in the marked list', () => {
    const onChange = vi.fn()
    const person = byTestId(view(props({ tool: 'mark', onChange })), 'pedigree-person-I-1')!
    ;(person.props.onClick as () => void)()
    expect(onChange).toHaveBeenCalledWith({ kind: 'pedigree', mode: null, marked: ['I-1'], genotypes: {} })
  })

  it('chips toggle genotypes in canonical order, a changed mode clears the genotypes', () => {
    const onChange = vi.fn()
    const els = view(props({ activeId: 'II-2', value: { ...empty, mode: 'ar', genotypes: { 'II-2': ['Aa'] } }, onChange }))
    ;(byTestId(els, 'pedigree-chip-AA')!.props.onClick as () => void)()
    expect(onChange).toHaveBeenLastCalledWith({ kind: 'pedigree', mode: 'ar', marked: [], genotypes: { 'II-2': ['AA', 'Aa'] } })
    const radio = byTestId(els, 'pedigree-mode-xr')!
    ;(radio.props.onChange as () => void)()
    expect(onChange).toHaveBeenLastCalledWith({ kind: 'pedigree', mode: 'xr', marked: [], genotypes: {} })
  })
})

describe('Pedigree feedback gating', () => {
  const task = pedigreeTask({ question: 'q', persons: ALBINISMUS, inheritance: 'ar', ask: ['mode', 'genotypes'], askPersons: ['II-2', 'II-3'], reason: true, solution: 's', explanation: 'e' })
  const wrong: UserInput = { kind: 'pedigree', mode: 'ad', marked: ['I-1'], genotypes: { 'II-2': ['Aa'], 'II-3': ['Aa'] } }
  const render = (extra: Record<string, unknown>) => renderToStaticMarkup(createElement(TaskInteractive, { task, value: wrong, onChange: () => {}, ...extra }))

  it('exam / worksheet / locked without evaluation: no solution, no marks, no true mode', () => {
    for (const extra of [{}, { disabled: true }, { allAtOnce: true }, { showSolution: true }]) {
      const h = render(extra)
      expect(h, JSON.stringify(extra)).not.toContain('pedigree-solution')
      expect(h).not.toContain('Richtig wäre')
      expect(h).not.toContain('pedigree__mark--')
      expect(h).not.toContain('pedigree__ring--ok')
      expect(h).not.toContain('pedigree__ring--bad')
      expect(h).not.toContain('pedigree__ring--evidence')
    }
  })

  it('only after evaluation (disabled + showSolution): marks, rings and the solution', () => {
    const h = render({ disabled: true, showSolution: true })
    expect(h).toContain('data-testid="pedigree-solution"')
    expect(h).toContain('Richtig wäre')
    expect(h).toContain('Erbgang: autosomal-rezessiv')
    expect(h).toMatch(/II-2: <span><span>AA<\/span><\/span><span> oder <span>Aa<\/span><\/span>/)
    expect(h).toContain('pedigree__ring--ok')
    expect(h).toContain('pedigree__ring--bad')
    expect(h).toContain('pedigree__ring--evidence')
    expect(h).toContain('>falsch<')
  })

  it('enabled + showSolution alone never reveals anything (not disabled)', () => {
    expect(render({ showSolution: true, disabled: false })).not.toContain('pedigree-solution')
  })

  it('start state is the same for every task and does not depend on the solution', () => {
    const other = pedigreeTask({ question: 'q', persons: ROTGRUEN, inheritance: 'xr', ask: ['mode'], solution: 's', explanation: 'e' })
    for (const t of [task, other]) {
      const h = renderToStaticMarkup(createElement(TaskInteractive, { task: t, value: empty, onChange: () => {} }))
      expect(count(h, /checked=""/g)).toBe(0)
      expect(h).not.toContain('pedigree__badge')
      expect(h).not.toContain('pedigree__ring--marked')
    }
  })

  it('a given mode is shown, an asked one is not handed to the widget', () => {
    const given = pedigreeTask({ question: 'q', persons: ROTGRUEN, inheritance: 'xr', ask: ['genotypes'], askPersons: ['III-2'], solution: 's', explanation: 'e' })
    const h = renderToStaticMarkup(createElement(TaskInteractive, { task: given, value: empty, onChange: () => {} }))
    expect(h).toContain('Erbgang: <strong>X-chromosomal-rezessiv</strong>')
    const asked = renderToStaticMarkup(createElement(TaskInteractive, { task, value: empty, onChange: () => {} }))
    expect(asked).not.toContain('pedigree__given')
  })
})

describe('Pedigree styles', () => {
  const css = readFileSync('src/components/Pedigree.css', 'utf8')
  it('palette comes from CSS variables only', () => {
    expect(css).not.toMatch(/#[0-9a-fA-F]{3,8}\b|\brgba?\(|\bhsla?\(/)
  })
  it('touch targets are at least 44px and tap widgets use manipulation', () => {
    expect(css).toContain('min-height: 44px')
    expect(css).toContain('touch-action: manipulation')
    expect(css).not.toContain('touch-action: none')
  })
})
