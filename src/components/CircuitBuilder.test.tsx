import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { CircuitBuilder, type CircuitBuilderProps } from './CircuitBuilder'
import { SERIES_EXAMPLE } from '../lib/circuitExamples'
import { normalizeCircuitStock, CIRCUIT_SHORT_MESSAGE } from '../lib/circuitLogic'
import { circuitLayout } from '../lib/circuitGeometry'

// Static markup only (no DOM environment). Pointer maths lives in circuitGeometry (circuitGeometry.test.ts).
const stock = normalizeCircuitStock(SERIES_EXAMPLE.stock)
const blank: CircuitBuilderProps['value'] = { kind: 'circuitBuild', tiles: [] }
const base: CircuitBuilderProps = { cols: 4, rows: 3, stock, value: blank, onChange: () => {} }
const render = (over: Partial<CircuitBuilderProps> = {}) => renderToStaticMarkup(createElement(CircuitBuilder, { ...base, ...over }))
const count = (html: string, s: string) => html.split(s).length - 1

describe('CircuitBuilder', () => {
  it('group svg with viewBox and label, one cell per place, one tray tile per part, one tab stop each', () => {
    const html = render()
    const l = circuitLayout(4, 3, stock.length)
    expect(html).toContain('role="group"')
    expect(html).not.toContain('role="img"')
    expect(html).toContain(`viewBox="0 0 ${l.w} ${l.h}"`)
    expect(html).toContain('aria-label="Steckbrett mit 4 mal 3 Plätzen und 9 Bauteilen im Vorrat: Schaltung aufbauen"')
    expect(count(html, 'data-testid="circuit-cell"')).toBe(12)
    expect(count(html, 'data-testid="circuit-tray-tile"')).toBe(stock.length)
    // roving tabindex: exactly one board cell and one tray tile are tab stops
    expect(count(html, 'tabindex="0"')).toBe(2)
    expect(html).toContain('Steckbrett')
    expect(html).toContain('Vorrat')
    expect(html).toContain('>L1<')
  })

  it('start state: nothing placed, no lit part, no status, no rules or solution anywhere', () => {
    const html = render()
    expect(html).not.toContain('circuit-tile--active')
    expect(html).not.toContain('role="status"')
    expect(html).not.toContain('Mögliche Lösung')
    expect(html).not.toContain('circuit-builder__cell--filled')
    expect(html).not.toContain('aria-disabled')
  })

  it('placed parts leave a slot in the tray and fill their cell', () => {
    const html = render({ value: { kind: 'circuitBuild', tiles: [{ id: 'B', col: 1, row: 0, rot: 0 }] } })
    expect(count(html, 'data-testid="circuit-tray-tile"')).toBe(stock.length - 1)
    expect(count(html, 'circuit-builder__slot')).toBe(1)
    expect(count(html, 'circuit-builder__cell--filled')).toBe(1)
    expect(html).toContain('Spalte 2, Zeile 1, gedreht um 0 Grad')
  })

  it('live simulation lights the lamp when the loop is closed; switch off darkens it; liveSim=false never lights', () => {
    const tiles = SERIES_EXAMPLE.reference.map((p) => ({ ...p }))
    expect(render({ value: { kind: 'circuitBuild', tiles } })).toContain('circuit-tile--active')
    const open = tiles.map((p) => (p.id === 'S1' ? { ...p, on: false } : p))
    expect(render({ value: { kind: 'circuitBuild', tiles: open } })).not.toContain('circuit-tile--active')
    expect(render({ liveSim: false, value: { kind: 'circuitBuild', tiles } })).not.toContain('circuit-tile--active')
    expect(render({ value: { kind: 'circuitBuild', tiles } })).toContain('Schalter (geschlossen)')
  })

  it('a short circuit is announced', () => {
    const withWire = normalizeCircuitStock([...SERIES_EXAMPLE.stock, { kind: 'wire', id: 'w2' }])
    const tiles = SERIES_EXAMPLE.reference.map((p) => (p.id === 'L1' ? { id: 'w2', col: p.col, row: p.row, rot: 0 } : p))
    const html = render({ stock: withWire, value: { kind: 'circuitBuild', tiles } })
    expect(html).toContain('role="status"')
    expect(html).toContain(CIRCUIT_SHORT_MESSAGE.slice(0, 20))
  })

  it('disabled: no tab stops, no tools, shows the reference as a separate image', () => {
    const html = render({ disabled: true, reference: SERIES_EXAMPLE.reference })
    expect(count(html, 'tabindex="0"')).toBe(0)
    expect(html).not.toContain('circuit-builder__tools')
    expect(html).toContain('Mögliche Lösung')
    expect(html).toContain('circuit-builder__svg--reference')
    expect(html).toContain('aria-disabled="true"')
  })

  it('tools are plain buttons (tap alternative), disabled until something is selected', () => {
    const html = render()
    expect(count(html, '<button type="button"')).toBe(4)
    expect(html).toContain('Drehen (R)')
    expect(html).toContain('Entfernen (Entf)')
    expect(html).toContain('disabled=""')
  })

  it('instruction is rendered above the board', () => {
    expect(render({ instruction: 'Baue.' })).toContain('<p class="circuit-builder__instruction">Baue.</p>')
  })
})
