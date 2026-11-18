import { describe, expect, it } from 'vitest'
import {
  METER_ARC_CENTER,
  METER_ARC_END,
  METER_ARC_START,
  METER_HIT_RADIUS,
  METER_INSTRUMENTS,
  METER_LINEAR_BOTTOM,
  METER_LINEAR_TOP,
  clampMeterAngle,
  isArcInstrument,
  meterAngleGrabOffset,
  meterAngleValue,
  meterBodyPrims,
  meterHandlePoint,
  meterHitLine,
  meterKeyValue,
  meterLayout,
  meterLinearGrabOffset,
  meterLinearY,
  meterNumberMentioned,
  meterPointerPrims,
  meterPrimBounds,
  meterScaleTicks,
  meterTextBox,
  meterValueAngle,
  meterValueFromArcPointer,
  meterValueFromLinearPointer,
  meterViewBox,
  meterWithin,
  snapMeterValue,
  validateMeterSpec,
  validateMeterTask,
  type MeterSpec,
} from './meterGeometry'

const amp: MeterSpec = { instrument: 'amperemeter', min: 0, max: 3, majorStep: 0.5, minorStep: 0.1, unit: 'A', range: 'Messbereich 0 … 3 A' }
const multi: MeterSpec = {
  instrument: 'voltmeter',
  min: 0,
  max: 10,
  majorStep: 2,
  minorStep: 0.5,
  unit: 'V',
  range: 'Messbereich 0 … 10 V',
  otherScale: { max: 30, majorStep: 5, minorStep: 1 },
}
const force: MeterSpec = { instrument: 'kraftmesser', min: 0, max: 5, majorStep: 1, minorStep: 0.1, unit: 'N', range: 'Messbereich 0 … 5 N' }
const therm: MeterSpec = { instrument: 'thermometer', min: -20, max: 60, majorStep: 10, minorStep: 2, unit: '°C' }
const SPECS = [amp, multi, force, therm]

describe('meterGeometry: angle <-> value', () => {
  it('maps min/max to the scale ends and round-trips every minor tick', () => {
    expect(meterValueAngle(amp, 0)).toBe(METER_ARC_START)
    expect(meterValueAngle(amp, 3)).toBe(METER_ARC_END)
    expect(meterValueAngle(amp, 1.5)).toBeCloseTo(90, 6)
    for (const t of meterScaleTicks(amp.min, amp.max, amp.majorStep, amp.minorStep)) {
      expect(snapMeterValue(amp, meterAngleValue(amp, meterValueAngle(amp, t.value)))).toBe(t.value)
    }
  })

  it('clamps an angle outside the scale to the nearer end instead of jumping', () => {
    expect(clampMeterAngle(100)).toBe(100)
    expect(clampMeterAngle(150)).toBe(METER_ARC_START)
    expect(clampMeterAngle(-120)).toBe(METER_ARC_START)
    expect(clampMeterAngle(20)).toBe(METER_ARC_END)
    expect(clampMeterAngle(-45)).toBe(METER_ARC_END)
    expect(meterAngleValue(amp, 170)).toBe(0)
    expect(meterAngleValue(amp, 5)).toBe(3)
  })

  it('keeps the grab offset: dragging from the same spot changes nothing', () => {
    const angle = meterValueAngle(amp, 1.2)
    const r = 120
    const a = (angle * Math.PI) / 180
    // grab slightly beside the pointer, not exactly on it
    const grab = { x: METER_ARC_CENTER.x + r * Math.cos(a + 0.1), y: METER_ARC_CENTER.y - r * Math.sin(a + 0.1) }
    const off = meterAngleGrabOffset(grab, angle)
    expect(meterValueFromArcPointer(amp, grab, off)).toBe(1.2)
  })

  it('drag to a pointer position gives the snapped value', () => {
    const at = (v: number) => {
      const a = (meterValueAngle(amp, v) * Math.PI) / 180
      return { x: METER_ARC_CENTER.x + 150 * Math.cos(a), y: METER_ARC_CENTER.y - 150 * Math.sin(a) }
    }
    expect(meterValueFromArcPointer(amp, at(2.3), 0)).toBe(2.3)
    expect(meterValueFromArcPointer(amp, at(2.34), 0)).toBe(2.3)
    expect(meterValueFromArcPointer(amp, at(2.36), 0)).toBe(2.4)
  })
})

describe('meterGeometry: linear scales', () => {
  it('kraftmesser grows downward, thermometer grows upward', () => {
    expect(meterLinearY(force, 0)).toBe(METER_LINEAR_TOP)
    expect(meterLinearY(force, 5)).toBe(METER_LINEAR_BOTTOM)
    expect(meterLinearY(therm, -20)).toBe(METER_LINEAR_BOTTOM)
    expect(meterLinearY(therm, 60)).toBe(METER_LINEAR_TOP)
  })

  it('maps y back to the snapped value, with grab offset and clamping', () => {
    for (const spec of [force, therm]) {
      for (const t of meterScaleTicks(spec.min, spec.max, spec.majorStep, spec.minorStep)) {
        expect(meterValueFromLinearPointer(spec, meterLinearY(spec, t.value))).toBe(t.value)
      }
    }
    expect(meterValueFromLinearPointer(force, -50)).toBe(0)
    expect(meterValueFromLinearPointer(force, 999)).toBe(5)
    // grabbing 10 units beside the marker must not make it jump
    const y = meterLinearY(force, 2.5) + 10
    const off = meterLinearGrabOffset(force, y, 2.5)
    expect(meterValueFromLinearPointer(force, y, off)).toBe(2.5)
  })
})

describe('meterGeometry: snap, tolerance, keys', () => {
  it('snaps to minorStep without float noise and clamps', () => {
    expect(snapMeterValue(amp, 0.04)).toBe(0)
    expect(snapMeterValue(amp, 0.06)).toBe(0.1)
    expect(snapMeterValue(amp, 0.3000000001)).toBe(0.3)
    expect(snapMeterValue(amp, -1)).toBe(0)
    expect(snapMeterValue(amp, 99)).toBe(3)
    expect(snapMeterValue(therm, -3.1)).toBe(-4)
  })

  it('tolerance is inclusive and float safe', () => {
    expect(meterWithin(1.5, 1.4, 0.1)).toBe(true)
    expect(meterWithin(1.6, 1.4, 0.1)).toBe(false)
    expect(meterWithin(0.3, 0.1 + 0.2, 0)).toBe(true)
  })

  it('arrow keys move one minor step, Page keys one major step, Home/End jump', () => {
    expect(meterKeyValue(amp, 'ArrowRight', 1.4)).toBe(1.5)
    expect(meterKeyValue(amp, 'ArrowDown', 1.4)).toBe(1.3)
    expect(meterKeyValue(amp, 'PageUp', 1.4)).toBe(1.9)
    expect(meterKeyValue(amp, 'End', 1.4)).toBe(3)
    expect(meterKeyValue(amp, 'Home', 1.4)).toBe(0)
    expect(meterKeyValue(amp, 'ArrowRight', 3)).toBe(3)
    expect(meterKeyValue(amp, 'a', 1.4)).toBeNull()
  })

  it('finds a reading in text with comma, point and minus sign, but not inside other numbers', () => {
    expect(meterNumberMentioned('Der Zeiger steht bei 1,4 A.', 1.4)).toBe(true)
    expect(meterNumberMentioned('1.4 A', 1.4)).toBe(true)
    expect(meterNumberMentioned('11,4 A', 1.4)).toBe(false)
    expect(meterNumberMentioned('1,45 A', 1.4)).toBe(false)
    expect(meterNumberMentioned('Es sind −3 °C', -3)).toBe(true)
    expect(meterNumberMentioned('3 A', 3, 'A')).toBe(true)
    expect(meterNumberMentioned('3 V', 3, 'A')).toBe(false)
  })
})

describe('meterGeometry: validators', () => {
  it('accepts the sample instruments', () => {
    for (const s of SPECS) expect(validateMeterSpec(s), s.instrument).toEqual([])
  })

  it('rejects inconsistent scales', () => {
    expect(validateMeterSpec({ ...amp, max: 0 }).length).toBeGreaterThan(0)
    expect(validateMeterSpec({ ...amp, majorStep: 0.55 }).length).toBeGreaterThan(0)
    expect(validateMeterSpec({ ...amp, max: 3.2 }).length).toBeGreaterThan(0)
    expect(validateMeterSpec({ ...amp, minorStep: 0.01 }).join(' ')).toContain('Nebenstriche')
    expect(validateMeterSpec({ ...amp, majorStep: 0.1 }).join(' ')).toContain('Zahlen')
    expect(validateMeterSpec({ ...amp, unit: ' ' }).length).toBeGreaterThan(0)
    expect(validateMeterSpec({ ...force, otherScale: { max: 10, majorStep: 2, minorStep: 1 } }).length).toBeGreaterThan(0)
    expect(validateMeterSpec({ ...amp, min: 1, otherScale: { max: 10, majorStep: 2, minorStep: 1 } }).length).toBeGreaterThan(0)
    expect(validateMeterSpec({ ...amp, range: 'Messbereich '.repeat(10) }).join(' ')).toContain('passt nicht')
  })

  const task = (over: Partial<Parameters<typeof validateMeterTask>[0]> = {}) =>
    validateMeterTask({ ...amp, mode: 'read', value: 1.4, tolerance: 0.05, startValue: 0, ...over })

  it('accepts a normal read and set task', () => {
    expect(task()).toEqual([])
    expect(task({ mode: 'set', value: 2.2 })).toEqual([])
    expect(task({ value: 1.45 })).toEqual([])
  })

  it('rejects values off the grid, outside the range and bad tolerances', () => {
    expect(task({ value: 4 }).length).toBeGreaterThan(0)
    expect(task({ mode: 'set', value: 1.45 }).join(' ')).toContain('Strich')
    expect(task({ value: 1.43 }).join(' ')).toContain('Strich')
    expect(task({ tolerance: -1 }).length).toBeGreaterThan(0)
    expect(task({ tolerance: 0.5 }).length).toBeGreaterThan(0)
  })

  it('neutral state is never correct (start of set mode, rest position in read mode)', () => {
    expect(task({ mode: 'set', value: 0.1, startValue: 0, tolerance: 0.1 }).join(' ')).toContain('Startzustand')
    expect(task({ mode: 'set', value: 1.5, startValue: 1.5 }).join(' ')).toContain('Startzustand')
    expect(task({ value: 0.1, tolerance: 0.1 }).join(' ')).toContain('Ruhestellung')
    expect(task({ mode: 'set', value: 0.2, startValue: 0, tolerance: 0.05 })).toEqual([])
  })
})

describe('meterGeometry: everything fits the viewBox', () => {
  const extremes = (spec: MeterSpec) => [spec.min, spec.max, (spec.min + spec.max) / 2]

  it('every SVG text fits (chars x size x 0.6) for all instruments', () => {
    for (const spec of SPECS) {
      const vb = meterViewBox(spec.instrument)
      const layout = meterLayout(spec)
      expect(layout.labels.length).toBeGreaterThan(3)
      for (const l of layout.labels) {
        const b = meterTextBox(l)
        expect(b.x0, `${spec.instrument} ${l.text}`).toBeGreaterThanOrEqual(0)
        expect(b.x1, `${spec.instrument} ${l.text}`).toBeLessThanOrEqual(vb.w)
        expect(b.y0, `${spec.instrument} ${l.text}`).toBeGreaterThanOrEqual(0)
        expect(b.y1, `${spec.instrument} ${l.text}`).toBeLessThanOrEqual(vb.h)
      }
    }
  })

  it('ticks, body, pointer and a hit-radius handle stay inside the viewBox at min, mid and max', () => {
    for (const spec of SPECS) {
      const vb = meterViewBox(spec.instrument)
      const inside = (b: { x0: number; y0: number; x1: number; y1: number }, msg: string) => {
        expect(b.x0, msg).toBeGreaterThanOrEqual(0)
        expect(b.y0, msg).toBeGreaterThanOrEqual(0)
        expect(b.x1, msg).toBeLessThanOrEqual(vb.w)
        expect(b.y1, msg).toBeLessThanOrEqual(vb.h)
      }
      for (const t of meterLayout(spec).ticks) {
        inside({ x0: Math.min(t.x1, t.x2), x1: Math.max(t.x1, t.x2), y0: Math.min(t.y1, t.y2), y1: Math.max(t.y1, t.y2) }, `${spec.instrument} tick`)
      }
      for (const p of meterBodyPrims(spec)) inside(meterPrimBounds(p), `${spec.instrument} body ${p.role}`)
      for (const v of extremes(spec)) {
        for (const withHandle of [true, false]) {
          for (const p of meterPointerPrims(spec, v, withHandle)) inside(meterPrimBounds(p), `${spec.instrument} pointer ${p.role} @${v}`)
        }
        const h = meterHandlePoint(spec, v)
        inside({ x0: h.x - METER_HIT_RADIUS, x1: h.x + METER_HIT_RADIUS, y0: h.y - METER_HIT_RADIUS, y1: h.y + METER_HIT_RADIUS }, `${spec.instrument} handle @${v}`)
        const line = meterHitLine(spec, v)
        inside(
          {
            x0: Math.min(line.x1, line.x2) - METER_HIT_RADIUS,
            x1: Math.max(line.x1, line.x2) + METER_HIT_RADIUS,
            y0: Math.min(line.y1, line.y2) - METER_HIT_RADIUS,
            y1: Math.max(line.y1, line.y2) + METER_HIT_RADIUS,
          },
          `${spec.instrument} hit line @${v}`,
        )
      }
    }
  })

  it('hit radius is at least 22 and the instrument shape matches', () => {
    expect(METER_HIT_RADIUS).toBeGreaterThanOrEqual(22)
    for (const i of METER_INSTRUMENTS) expect(isArcInstrument(i)).toBe(i === 'amperemeter' || i === 'voltmeter')
  })

  it('ticks: majors are numbered, count matches the scale', () => {
    const l = meterLayout(amp)
    expect(l.ticks.length).toBe(31)
    expect(l.ticks.filter((t) => t.major).length).toBe(7)
    expect(l.labels.filter((x) => x.kind === 'tick').map((x) => x.text)).toEqual(['0', '0,5', '1', '1,5', '2', '2,5', '3'])
    expect(meterLayout(multi).labels.filter((x) => x.kind === 'tick').length).toBe(6 + 7)
  })
})
