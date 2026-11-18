import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { MeterRead, type MeterReadProps } from './MeterRead'
import { METER_HIT_RADIUS, meterHandlePoint, meterLinearY, type MeterSpec } from '../lib/meterGeometry'

// Static markup only (no DOM environment). Pointer maths lives in meterGeometry
// (meterGeometry.test.ts); the component only wires onPointerDown/Move/Up.
const blank = { kind: 'meterRead', value: null, touched: false } as const

const base: MeterReadProps = {
  mode: 'read',
  instrument: 'amperemeter',
  min: 0,
  max: 3,
  majorStep: 0.5,
  minorStep: 0.1,
  unit: 'A',
  range: 'Messbereich 0 … 3 A',
  target: 1.4,
  value: blank,
  onChange: () => {},
}

const render = (over: Partial<MeterReadProps> = {}) => renderToStaticMarkup(createElement(MeterRead, { ...base, ...over }))

describe('MeterRead', () => {
  it('read: group svg with scale numbers, range label, pointer and a decimal answer field', () => {
    const html = render()
    expect(html).toContain('role="group"')
    expect(html).not.toContain('role="img"')
    expect(html).toContain('aria-label="Amperemeter, Messbereich 0 … 3 A: Wert ablesen"')
    expect(html).toContain('viewBox="0 0 460 320"')
    expect(html).toContain('Messbereich 0 … 3 A')
    expect(html).toContain('>0,5<')
    expect(html).toContain('data-testid="meter-pointer"')
    expect(html).toContain('inputMode="decimal"')
    expect(html).not.toContain('role="slider"')
    expect(html).not.toContain('meter-read__svg--set')
    // the reading is not announced anywhere in read mode
    expect(html).not.toContain('1,4')
    expect(html).not.toContain('data-value')
  })

  it('read: shows a typed value with decimal comma', () => {
    const html = render({ value: { kind: 'meterRead', value: 1.4, touched: true } })
    expect(html).toContain('value="1,4"')
  })

  it('set: slider handle starts at the solution-independent start value', () => {
    const a = render({ mode: 'set', target: 1.4 })
    const b = render({ mode: 'set', target: 2.6 })
    expect(a).toContain('role="slider"')
    expect(a).toContain('aria-valuenow="0"')
    expect(a).toContain('meter-read__svg--set')
    expect(a).toContain('data-value="0"')
    expect(a).not.toContain('inputMode')
    // same start, no matter what the solution is
    const strip = (h: string) => h.replace(/solution/g, '')
    expect(strip(a)).toBe(strip(b))
    expect(render({ mode: 'set', startValue: 0.5 })).toContain('aria-valuenow="0.5"')
  })

  it('set: follows the learner value and has a hit area of at least 22 units', () => {
    const html = render({ mode: 'set', value: { kind: 'meterRead', value: 2.2, touched: true } })
    expect(html).toContain('aria-valuenow="2.2"')
    expect(html).toContain('aria-valuetext="2,2 A"')
    expect(html).toContain(`r="${METER_HIT_RADIUS}"`)
    expect(METER_HIT_RADIUS).toBeGreaterThanOrEqual(22)
    const spec: MeterSpec = { instrument: 'amperemeter', min: 0, max: 3, majorStep: 0.5, minorStep: 0.1, unit: 'A' }
    const h = meterHandlePoint(spec, 2.2)
    expect(html).toContain(`cx="${h.x}" cy="${h.y}"`)
  })

  it('set: disabled shows the solution marker and a default cursor class', () => {
    const html = render({ mode: 'set', disabled: true })
    expect(html).toContain('meter-read__solution')
    expect(html).toContain('meter-read__handle--disabled')
    expect(html).toContain('meter-read__hit--disabled')
    expect(html).toContain('tabindex="-1"')
    expect(render({ mode: 'read', disabled: true })).not.toContain('meter-read__solution')
  })

  it('second scale of a multi-range instrument is drawn', () => {
    const html = render({
      instrument: 'voltmeter',
      max: 10,
      majorStep: 2,
      minorStep: 0.5,
      unit: 'V',
      range: 'Messbereich 0 … 10 V',
      otherScale: { max: 30, majorStep: 5, minorStep: 1 },
      target: 4.5,
    })
    expect(html).toContain('>30<')
    expect(html).toContain('>25<')
    expect(html.match(/class="meter-read__arc"/g)?.length).toBe(2)
  })

  it('kraftmesser and thermometer render vertical scales with marker line / liquid column', () => {
    const f = render({ instrument: 'kraftmesser', max: 5, majorStep: 1, unit: 'N', range: undefined, target: 2.4 })
    expect(f).toContain('viewBox="0 0 300 440"')
    expect(f).toContain('meter-read__housing')
    expect(f).toContain('meter-read__pointer')
    const t = render({ instrument: 'thermometer', min: -20, max: 60, majorStep: 10, minorStep: 2, unit: '°C', range: undefined, target: 22 })
    expect(t).toContain('meter-read__column')
    expect(t).toContain('meter-read__tube')
    const y = meterLinearY({ instrument: 'thermometer', min: -20, max: 60 }, 22)
    expect(t).toContain(`y="${y}"`)
    const set = render({ instrument: 'thermometer', min: -20, max: 60, majorStep: 10, minorStep: 2, unit: '°C', mode: 'set' })
    expect(set).toContain('aria-valuenow="-20"')
    expect(set).toContain('meter-read__leader')
  })
});
