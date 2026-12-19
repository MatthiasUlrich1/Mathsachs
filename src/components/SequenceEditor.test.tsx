import { readFileSync } from 'node:fs'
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

import { SequenceEditor, type SequenceEditorProps } from './SequenceEditor'
import { seqBuildSpec } from '../lib/sequenceLogic'

type Value = Extract<UserInput, { kind: 'sequence' }>
const blank: Value = { kind: 'sequence', cells: [], mark: null, type: null, effect: null }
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
const tree = (b: SequenceEditorProps, o: Partial<SequenceEditorProps> = {}) => collect(SequenceEditor({ ...b, ...o }) as ReactNode)
const html = (b: SequenceEditorProps, o: Partial<SequenceEditorProps> = {}) => renderToStaticMarkup(createElement(SequenceEditor, { ...b, ...o }))
const all = (els: El[], id: string) => els.filter((e) => e.props['data-testid'] === id)

const comp: SequenceEditorProps = { mode: 'complement', sequence: 'ATGCCTAAG', value: blank, onChange: () => {} }
const trans: SequenceEditorProps = { mode: 'translate', sequence: 'AUGGCUUAA', value: blank, onChange: () => {} }
const mut = seqBuildSpec({ mode: 'mutate', sequence: 'AUGGCUGAAUUC', mutation: { kind: 'substitution', position: 7, to: 'C' } })
const mutBase: SequenceEditorProps = { mode: 'mutate', sequence: mut.sequence, mutated: mut.mutated, alphabet: 'rna', ask: mut.ask, value: blank, onChange: () => {} }

describe('SequenceEditor markup', () => {
  it('is a group (no role=img on the interactive parts), boxes and chips are plain buttons, groups of three', () => {
    const h = html(comp)
    expect(h).toContain('role="group"')
    expect(h).toMatch(/<button[^>]*data-testid="seq-cell"/)
    expect(h).toMatch(/<button[^>]*data-testid="seq-chip"/)
    expect(h.match(/data-testid="seq-given"/g)).toHaveLength(9)
    expect(h.match(/data-testid="seq-cell"/g)).toHaveLength(9)
    expect(h.match(/class="seq__group"/g)).toHaveLength(3)
    expect(h).not.toContain('role="img"')
    expect(h).toContain('5&#x27;')
    expect(h).toContain('3&#x27;')
  })
  it('complement offers A T G C, transcribe A U G C, translate 20 amino acids and Stop', () => {
    const chips = (b: SequenceEditorProps) => all(tree(b), 'seq-chip').map((e) => String(e.props.children))
    expect(chips(comp)).toEqual(['A', 'T', 'G', 'C'])
    expect(chips({ ...comp, mode: 'transcribe' })).toEqual(['A', 'U', 'G', 'C'])
    expect(chips(trans)).toHaveLength(21)
    expect(chips(trans)).toContain('Stop')
  })
  it('roving tab stop: exactly one box is tabbable', () => {
    const cells = all(tree(comp), 'seq-cell')
    expect(cells.filter((c) => c.props.tabIndex === 0)).toHaveLength(1)
    expect(cells[0]!.props.tabIndex).toBe(0)
  })
  it('locked: boxes and chips disabled, no reset button', () => {
    const els = tree(comp, { disabled: true })
    expect(all(els, 'seq-cell').every((c) => c.props.disabled === true)).toBe(true)
    expect(all(els, 'seq-chip').every((c) => c.props.disabled === true)).toBe(true)
    expect(all(els, 'seq-reset')).toHaveLength(0)
  })
  it('the reference (sun / table) is closed at the start and only offered for translate and mutate with consequence', () => {
    expect(html(trans)).not.toContain('data-testid="seq-sun"')
    expect(html(trans)).toContain('Codesonne anzeigen')
    expect(html(trans)).toContain('Codetabelle anzeigen')
    expect(html(comp)).not.toContain('Codesonne')
    expect(html(trans, { reference: 'sun' })).not.toContain('Codetabelle')
    expect(html(trans, { reference: 'none' })).not.toContain('Codesonne')
    expect(html(mutBase)).toContain('Codesonne anzeigen')
    expect(html(mutBase, { ask: ['position', 'type'] })).not.toContain('Codesonne')
  })
})

describe('SequenceEditor input', () => {
  it('a chip without an active box fills the first empty box', () => {
    const calls: UserInput[] = []
    const els = tree({ ...comp, onChange: (v) => calls.push(v) }, { value: { ...blank, cells: ['T', 'A'] } })
    ;(all(els, 'seq-chip')[3]!.props.onClick as () => void)()
    expect(calls).toHaveLength(1)
    expect(calls[0]).toMatchObject({ kind: 'sequence', cells: ['T', 'A', 'C', '', '', '', '', '', ''] })
  })
  it('typed letters fill the box, wrong letters are explained and change nothing', () => {
    const calls: UserInput[] = []
    const cell = all(tree({ ...comp, onChange: (v) => calls.push(v) }), 'seq-cell')[2]!
    const key = (k: string) => {
      const prevented = vi.fn()
      ;(cell.props.onKeyDown as (e: unknown) => void)({ key: k, preventDefault: prevented, ctrlKey: false, metaKey: false, altKey: false })
      return prevented
    }
    expect(key('g')).toHaveBeenCalled()
    expect(calls[calls.length - 1]).toMatchObject({ cells: ['', '', 'G', '', '', '', '', '', ''] })
    const n = calls.length
    key('u') // no U in DNA
    key('x')
    expect(calls).toHaveLength(n)
    // arrows only move, they never change the answer
    key('ArrowRight')
    key('Tab')
    expect(calls).toHaveLength(n)
  })
  it('modifier keys are left alone (browser shortcuts)', () => {
    const calls: UserInput[] = []
    const cell = all(tree({ ...comp, onChange: (v) => calls.push(v) }), 'seq-cell')[0]!
    ;(cell.props.onKeyDown as (e: unknown) => void)({ key: 'a', preventDefault: () => {}, ctrlKey: true, metaKey: false, altKey: false })
    expect(calls).toHaveLength(0)
  })
  it('Backspace clears the box', () => {
    const calls: UserInput[] = []
    const cell = all(tree({ ...comp, onChange: (v) => calls.push(v) }, { value: { ...blank, cells: ['T', 'A', 'C'] } }), 'seq-cell')[2]!
    ;(cell.props.onKeyDown as (e: unknown) => void)({ key: 'Backspace', preventDefault: () => {}, ctrlKey: false, metaKey: false, altKey: false })
    expect(calls[0]).toMatchObject({ cells: ['T', 'A', '', '', '', '', '', '', ''] })
  })
  it('translate: a chip sets the amino acid of the first empty codon, the one-letter key does too', () => {
    const calls: UserInput[] = []
    const els = tree({ ...trans, onChange: (v) => calls.push(v) })
    const met = all(els, 'seq-chip').find((c) => c.props.children === 'Met')!
    ;(met.props.onClick as () => void)()
    expect(calls[0]).toMatchObject({ cells: ['Met', '', ''] })
    const cell = all(els, 'seq-cell')[1]!
    ;(cell.props.onKeyDown as (e: unknown) => void)({ key: '*', preventDefault: () => {}, ctrlKey: false, metaKey: false, altKey: false })
    expect(calls[1]).toMatchObject({ cells: ['', 'Stop', ''] })
  })
  it('reset clears everything and is only enabled when touched', () => {
    const calls: UserInput[] = []
    const off = all(tree(comp), 'seq-reset')[0]!
    expect(off.props.disabled).toBe(true)
    const on = all(tree({ ...comp, onChange: (v) => calls.push(v) }, { value: { ...blank, cells: ['T'] } }), 'seq-reset')[0]!
    expect(on.props.disabled).toBe(false)
    ;(on.props.onClick as () => void)()
    expect(calls[0]).toEqual({ kind: 'sequence', cells: [], mark: null, type: null, effect: null })
  })
  it('mutate: tapping a base marks it, type and consequence chips toggle', () => {
    const calls: UserInput[] = []
    const els = tree({ ...mutBase, onChange: (v) => calls.push(v) })
    const cells = all(els, 'seq-mut-cell')
    expect(cells).toHaveLength(24)
    ;(cells[7]!.props.onClick as () => void)()
    expect(calls[0]).toMatchObject({ mark: 'o7' })
    ;(cells[12 + 7]!.props.onClick as () => void)()
    expect(calls[1]).toMatchObject({ mark: 'm7' })
    ;(all(els, 'seq-type')[2]!.props.onClick as () => void)()
    expect(calls[2]).toMatchObject({ type: 'deletion' })
    ;(all(els, 'seq-effect')[1]!.props.onClick as () => void)()
    expect(calls[3]).toMatchObject({ effect: 'missense' })
    expect(all(els, 'seq-type')).toHaveLength(3)
    expect(all(els, 'seq-effect')).toHaveLength(5)
  })
  it('mutate: without the position question the change is marked from the start and the bases are not tappable', () => {
    const h = html(mutBase, { ask: ['type', 'effect'], highlight: { orig: [7], mut: [7] } })
    expect(h).not.toContain('seq-mut-cell')
    expect(h.match(/data-change="true"/g)).toHaveLength(2)
  })
})

describe('SequenceEditor solution gate', () => {
  const wrongInput: Value = { ...blank, cells: ['T', 'A', 'G', '', '', '', '', '', ''] }
  const spec = seqBuildSpec({ mode: 'complement', sequence: 'ATGCCTAAG' })
  it('no marks, no right values, no hints before checking (also with evalSpec given but not disabled)', () => {
    for (const o of [{}, { disabled: true }, { evalSpec: spec }]) {
      const h = html(comp, { value: wrongInput, ...o })
      expect(h).not.toContain('data-mark')
      expect(h).not.toContain('seq-hints')
      expect(h).not.toContain('seq-soll')
      expect(h).not.toContain('richtig:')
    }
  })
  it('after checking: marks, the right base under wrong boxes and the hints', () => {
    const h = html(comp, { value: wrongInput, disabled: true, evalSpec: spec })
    expect(h).toContain('data-mark="right"')
    expect(h).toContain('data-mark="wrong"')
    expect(h).toContain('richtig: C')
    expect(h).toContain('seq-hints')
    expect(h).toContain('Base 3: G ist falsch')
  })
  it('mutate: proteins, targets and marks only after checking', () => {
    const v: Value = { ...blank, mark: 'm6', type: 'substitution', effect: 'silent' }
    const before = html(mutBase, { value: v })
    expect(before).not.toContain('seq-protein')
    expect(before).not.toContain('data-change')
    expect(before).not.toContain('data-mark')
    const after = html(mutBase, { value: v, disabled: true, evalSpec: mut })
    expect(after).toContain('Protein: Met–Ala–Glu–Phe')
    expect(after).toContain('Protein: Met–Ala–Ala–Phe')
    expect(after).toContain('data-change="true"')
    expect(after).toContain('data-mark="wrong"')
    expect(html(mutBase, { showProteins: true })).toContain('Protein: Met–Ala–Glu–Phe')
  })
})

describe('SequenceEditor accessibility and guards', () => {
  it('has no effect hooks at all (no focus stealing on value changes)', () => {
    const src = readFileSync('src/components/SequenceEditor.tsx', 'utf8')
    expect(src).not.toMatch(/useEffect|useLayoutEffect|autoFocus|autofocus/)
  })
  it('boxes and chips are at least 44 px and the widget wraps instead of overflowing', () => {
    const css = readFileSync('src/components/SequenceEditor.css', 'utf8')
    expect(css).toMatch(/--seq-cell:\s*44px/)
    expect(css).toMatch(/\.seq__chip,\s*\.seq__tool\s*\{[^}]*min-height:\s*44px;[^}]*min-width:\s*44px/)
    expect(css).toMatch(/\.seq__strand\s*\{[^}]*flex-wrap:\s*wrap/)
    expect(css).toMatch(/\.seq__table-wrap\s*\{[^}]*overflow-x:\s*auto/)
    expect(css).toMatch(/touch-action:\s*manipulation/)
    expect(css).not.toMatch(/touch-action:\s*none/)
  })
  it('every box has an accessible name', () => {
    for (const e of all(tree(comp), 'seq-cell')) expect(String(e.props['aria-label'])).toMatch(/Base \d/)
    for (const e of all(tree(trans), 'seq-cell')) expect(String(e.props['aria-label'])).toMatch(/Codon \d/)
  })
})
