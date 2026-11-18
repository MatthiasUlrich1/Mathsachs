/**
 * Geometry and logic for the pointer instrument widget (MeterRead).
 * All lengths are SVG units (viewBox), never screen pixels. Arc instruments
 * (Amperemeter, Voltmeter) use mathematical angles (counter-clockwise, 0 degrees =
 * pointing right); linear instruments (Kraftmesser, Thermometer) are vertical.
 * The component and the print SVG both build on `meterLayout` / `meterBodyPrims` /
 * `meterPointerPrims`, so sizes live here only once.
 */
import { formatDe, roundTo } from './num'

export type MeterInstrument = 'amperemeter' | 'voltmeter' | 'kraftmesser' | 'thermometer'
export type MeterMode = 'read' | 'set'

export const METER_INSTRUMENTS: MeterInstrument[] = ['amperemeter', 'voltmeter', 'kraftmesser', 'thermometer']

export const METER_NAMES: Record<MeterInstrument, string> = {
  amperemeter: 'Amperemeter',
  voltmeter: 'Voltmeter',
  kraftmesser: 'Kraftmesser',
  thermometer: 'Thermometer',
}

/** Second printed scale of a multi-range instrument (arc instruments only; starts at the same zero). */
export interface MeterOtherScale {
  max: number
  majorStep: number
  minorStep: number
}

export interface MeterSpec {
  instrument: MeterInstrument
  min: number
  max: number
  majorStep: number
  minorStep: number
  unit: string
  /** Label such as "Messbereich 0 … 3 A". */
  range?: string
  otherScale?: MeterOtherScale
}

export interface Point {
  x: number
  y: number
}

export const isArcInstrument = (i: MeterInstrument): boolean => i === 'amperemeter' || i === 'voltmeter'

// ---------------------------------------------------------------- constants (shared with the component)

export const METER_ARC_VIEWBOX = { w: 460, h: 320 } as const
export const METER_LINEAR_VIEWBOX = { w: 300, h: 440 } as const
export const meterViewBox = (i: MeterInstrument): { w: number; h: number } =>
  isArcInstrument(i) ? METER_ARC_VIEWBOX : METER_LINEAR_VIEWBOX

export const METER_ARC_CENTER: Point = { x: 230, y: 270 }
/** Angle of the scale start (min) and end (max) on the arc, degrees. */
export const METER_ARC_START = 140
export const METER_ARC_END = 40
export const METER_ARC_R = 190
export const METER_ARC_LABEL_R = 158
export const METER_ARC_R2 = 122
export const METER_ARC_LABEL_R2 = 98
export const METER_ARC_TICK_MAJOR = 16
export const METER_ARC_TICK_MINOR = 9
export const METER_ARC_TICK_MAJOR2 = 11
export const METER_ARC_TICK_MINOR2 = 6
/** Handle centre distance from the hub. */
export const METER_ARC_HANDLE_R = 62
export const METER_ARC_POINTER_LEN = 186
export const METER_HUB_RADIUS = 14

export const METER_LINEAR_TOP = 60
export const METER_LINEAR_BOTTOM = 360
/** x of the scale line (ticks run to the left of it). */
export const METER_LINEAR_X = 150
export const METER_LINEAR_TICK_MAJOR = 18
export const METER_LINEAR_TICK_MINOR = 10
export const METER_LINEAR_LABEL_X = 122
export const METER_LINEAR_HANDLE_X = 238
export const METER_HOUSING_W = 44
export const METER_TUBE_W = 24
export const METER_BULB_R = 22

/** Visible handle radius and (invisible) hit radius; the hit radius must be at least 22. */
export const METER_HANDLE_RADIUS = 12
export const METER_HIT_RADIUS = 24

export const METER_LABEL_SIZE = 15
export const METER_LABEL2_SIZE = 12
export const METER_UNIT_SIZE = 24
export const METER_RANGE_SIZE = 14
/** Text-width estimate: characters x font size x this factor. */
export const METER_CHAR_WIDTH = 0.6
export const METER_MIN_MINOR_SPACING = 4

const EPS = 1e-9
const rd = (n: number) => Math.round(n * 100) / 100
const rad = (deg: number) => (deg * Math.PI) / 180

// ---------------------------------------------------------------- numbers

/** Number of decimal places of a step (max 6). */
export const stepDecimals = (step: number): number => {
  for (let d = 0; d < 6; d++) if (Math.abs(roundTo(step, d) - step) < EPS) return d
  return 6
}

/** German representation used in labels, e.g. 0,5. */
export const formatMeterNumber = (v: number): string => formatDe(v, 4)

/** Whether `a` is an integer multiple of `b` (floating-point safe). */
const isMultiple = (a: number, b: number): boolean => {
  const q = a / b
  return Math.abs(q - Math.round(q)) < 1e-6
}

/** True if `text` names the number `v` (comma or point decimal, optional unit directly behind it). */
export const meterNumberMentioned = (text: string, v: number, unit?: string): boolean => {
  const esc = (x: string) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const norm = text.split(String.fromCharCode(0x2212)).join('-').replace(/(\d)\.(\d)/g, '$1,$2')
  const tail = unit ? `\\s*${esc(unit)}` : ''
  return new RegExp(`(?<![\\d,])${esc(formatMeterNumber(v))}(?!\\d|,\\d)${tail}`).test(norm)
}

export interface MeterScaleTick {
  value: number
  major: boolean
}

/** All tick values of a scale; assumes a valid scale (see validateMeterSpec). */
export const meterScaleTicks = (min: number, max: number, majorStep: number, minorStep: number): MeterScaleTick[] => {
  const n = Math.round((max - min) / minorStep)
  const ratio = Math.max(1, Math.round(majorStep / minorStep))
  const out: MeterScaleTick[] = []
  for (let k = 0; k <= n; k++) out.push({ value: roundTo(min + k * minorStep, 6), major: k % ratio === 0 })
  return out
}

/** Clamp to the scale range. */
export const clampMeterValue = (spec: Pick<MeterSpec, 'min' | 'max'>, v: number): number =>
  Math.min(spec.max, Math.max(spec.min, v))

/** Snap to the nearest minor step and clamp to the range. */
export const snapMeterValue = (spec: Pick<MeterSpec, 'min' | 'max' | 'minorStep'>, v: number): number => {
  const n = Math.round((spec.max - spec.min) / spec.minorStep)
  const k = Math.min(n, Math.max(0, Math.round((v - spec.min) / spec.minorStep)))
  return roundTo(spec.min + k * spec.minorStep, 6)
}

/** Tolerance default: half a minor division (a reading between two ticks still counts). */
export const meterDefaultTolerance = (spec: Pick<MeterSpec, 'minorStep'>): number => spec.minorStep / 2

export const meterWithin = (got: number, target: number, tolerance: number): boolean =>
  Math.abs(got - target) <= tolerance + EPS

/** Keyboard step for the set mode; returns the new snapped value or null for unrelated keys. */
export const meterKeyValue = (spec: MeterSpec, key: string, current: number): number | null => {
  const snap = (v: number) => snapMeterValue(spec, v)
  switch (key) {
    case 'ArrowRight':
    case 'ArrowUp':
      return snap(current + spec.minorStep)
    case 'ArrowLeft':
    case 'ArrowDown':
      return snap(current - spec.minorStep)
    case 'PageUp':
      return snap(current + spec.majorStep)
    case 'PageDown':
      return snap(current - spec.majorStep)
    case 'Home':
      return spec.min
    case 'End':
      return spec.max
    default:
      return null
  }
}

// ---------------------------------------------------------------- arc: angle <-> value

export const meterFraction = (spec: Pick<MeterSpec, 'min' | 'max'>, v: number): number =>
  (clampMeterValue(spec, v) - spec.min) / (spec.max - spec.min)

/** Pointer angle (degrees, counter-clockwise) for a value. */
export const meterValueAngle = (spec: Pick<MeterSpec, 'min' | 'max'>, v: number): number =>
  METER_ARC_START + (METER_ARC_END - METER_ARC_START) * meterFraction(spec, v)

/** Raw (unsnapped) value for an angle on the arc; the angle is clamped to the scale. */
export const meterAngleValue = (spec: Pick<MeterSpec, 'min' | 'max'>, angle: number): number => {
  const a = clampMeterAngle(angle)
  const f = (METER_ARC_START - a) / (METER_ARC_START - METER_ARC_END)
  return spec.min + f * (spec.max - spec.min)
}

const wrap180 = (deg: number): number => {
  const r = ((((deg + 180) % 360) + 360) % 360) - 180
  return r === -180 ? 180 : r
}

/** Angle of `p` seen from the hub, degrees in (-180, 180], counter-clockwise, y up. */
export const meterPointerAngle = (p: Point): number =>
  (Math.atan2(-(p.y - METER_ARC_CENTER.y), p.x - METER_ARC_CENTER.x) * 180) / Math.PI

/** Limit an angle to the scale; outside it sticks to the nearer end instead of jumping. */
export const clampMeterAngle = (angle: number): number => {
  const a = wrap180(angle)
  if (a >= METER_ARC_END && a <= METER_ARC_START) return a
  const dStart = Math.abs(wrap180(a - METER_ARC_START))
  const dEnd = Math.abs(wrap180(a - METER_ARC_END))
  return dStart <= dEnd ? METER_ARC_START : METER_ARC_END
}

/** Offset (degrees) between the current pointer angle and where it was grabbed. */
export const meterAngleGrabOffset = (pointer: Point, currentAngle: number): number =>
  wrap180(currentAngle - meterPointerAngle(pointer))

/** Snapped value for a drag on an arc instrument. */
export const meterValueFromArcPointer = (spec: MeterSpec, pointer: Point, grabOffset = 0): number =>
  snapMeterValue(spec, meterAngleValue(spec, meterPointerAngle(pointer) + grabOffset))

// ---------------------------------------------------------------- linear: y <-> value

/** y of a value. Kraftmesser: min at the top; Thermometer: min at the bottom. */
export const meterLinearY = (spec: Pick<MeterSpec, 'min' | 'max' | 'instrument'>, v: number): number => {
  const f = meterFraction(spec, v)
  const h = METER_LINEAR_BOTTOM - METER_LINEAR_TOP
  return spec.instrument === 'thermometer'
    ? METER_LINEAR_BOTTOM - f * h
    : METER_LINEAR_TOP + f * h
}

/** Raw value (unclamped) for a y position. */
const rawValueFromY = (spec: Pick<MeterSpec, 'min' | 'max' | 'instrument'>, y: number): number => {
  const h = METER_LINEAR_BOTTOM - METER_LINEAR_TOP
  const f =
    spec.instrument === 'thermometer'
      ? (METER_LINEAR_BOTTOM - y) / h
      : (y - METER_LINEAR_TOP) / h
  return spec.min + f * (spec.max - spec.min)
}

/** Offset (value units) between the current value and where the marker was grabbed. */
export const meterLinearGrabOffset = (spec: MeterSpec, pointerY: number, currentValue: number): number =>
  currentValue - rawValueFromY(spec, pointerY)

/** Snapped value for a drag on a linear instrument. */
export const meterValueFromLinearPointer = (spec: MeterSpec, pointerY: number, grabOffset = 0): number =>
  snapMeterValue(spec, rawValueFromY(spec, pointerY) + grabOffset)

/** Offset between current value and pointer for either shape. */
export const meterGrabOffset = (spec: MeterSpec, pointer: Point, currentValue: number): number =>
  isArcInstrument(spec.instrument)
    ? meterAngleGrabOffset(pointer, meterValueAngle(spec, currentValue))
    : meterLinearGrabOffset(spec, pointer.y, currentValue)

export const meterValueFromPointer = (spec: MeterSpec, pointer: Point, grabOffset: number): number =>
  isArcInstrument(spec.instrument)
    ? meterValueFromArcPointer(spec, pointer, grabOffset)
    : meterValueFromLinearPointer(spec, pointer.y, grabOffset)

// ---------------------------------------------------------------- layout

export interface MeterTick {
  x1: number
  y1: number
  x2: number
  y2: number
  major: boolean
}

export interface MeterLabel {
  text: string
  x: number
  y: number
  size: number
  anchor: 'start' | 'middle' | 'end'
  kind: 'tick' | 'unit' | 'range'
}

export interface MeterLayout {
  shape: 'arc' | 'linear'
  viewBox: { w: number; h: number }
  ticks: MeterTick[]
  labels: MeterLabel[]
}

const polar = (r: number, angleDeg: number): Point => ({
  x: rd(METER_ARC_CENTER.x + r * Math.cos(rad(angleDeg))),
  y: rd(METER_ARC_CENTER.y - r * Math.sin(rad(angleDeg))),
})

const arcScaleLayout = (
  scale: { min: number; max: number; majorStep: number; minorStep: number },
  radius: number,
  labelRadius: number,
  majorLen: number,
  minorLen: number,
  size: number,
  ticks: MeterTick[],
  labels: MeterLabel[],
) => {
  const span = METER_ARC_END - METER_ARC_START
  for (const t of meterScaleTicks(scale.min, scale.max, scale.majorStep, scale.minorStep)) {
    const a = METER_ARC_START + (span * (t.value - scale.min)) / (scale.max - scale.min)
    const o = polar(radius, a)
    const i = polar(radius - (t.major ? majorLen : minorLen), a)
    ticks.push({ x1: o.x, y1: o.y, x2: i.x, y2: i.y, major: t.major })
    if (t.major) {
      const p = polar(labelRadius, a)
      labels.push({ text: formatMeterNumber(t.value), x: p.x, y: p.y, size, anchor: 'middle', kind: 'tick' })
    }
  }
}

/** Ticks and texts of the instrument face. */
export const meterLayout = (spec: MeterSpec): MeterLayout => {
  const viewBox = meterViewBox(spec.instrument)
  const ticks: MeterTick[] = []
  const labels: MeterLabel[] = []
  if (isArcInstrument(spec.instrument)) {
    arcScaleLayout(spec, METER_ARC_R, METER_ARC_LABEL_R, METER_ARC_TICK_MAJOR, METER_ARC_TICK_MINOR, METER_LABEL_SIZE, ticks, labels)
    if (spec.otherScale) {
      arcScaleLayout(
        { min: spec.min, ...spec.otherScale },
        METER_ARC_R2,
        METER_ARC_LABEL_R2,
        METER_ARC_TICK_MAJOR2,
        METER_ARC_TICK_MINOR2,
        METER_LABEL2_SIZE,
        ticks,
        labels,
      )
    }
    labels.push({ text: spec.unit, x: METER_ARC_CENTER.x, y: 304, size: METER_UNIT_SIZE, anchor: 'middle', kind: 'unit' })
    if (spec.range) {
      labels.push({ text: spec.range, x: viewBox.w / 2, y: 28, size: METER_RANGE_SIZE, anchor: 'middle', kind: 'range' })
    }
  } else {
    for (const t of meterScaleTicks(spec.min, spec.max, spec.majorStep, spec.minorStep)) {
      const y = rd(meterLinearY(spec, t.value))
      const len = t.major ? METER_LINEAR_TICK_MAJOR : METER_LINEAR_TICK_MINOR
      ticks.push({ x1: METER_LINEAR_X, y1: y, x2: METER_LINEAR_X - len, y2: y, major: t.major })
      if (t.major) {
        labels.push({ text: formatMeterNumber(t.value), x: METER_LINEAR_LABEL_X, y, size: METER_LABEL_SIZE, anchor: 'end', kind: 'tick' })
      }
    }
    const axis = meterLinearAxisX(spec.instrument)
    labels.push({ text: spec.unit, x: axis, y: 22, size: METER_UNIT_SIZE - 2, anchor: 'middle', kind: 'unit' })
    if (spec.range) {
      labels.push({ text: spec.range, x: viewBox.w / 2, y: 426, size: METER_RANGE_SIZE - 1, anchor: 'middle', kind: 'range' })
    }
  }
  return { shape: isArcInstrument(spec.instrument) ? 'arc' : 'linear', viewBox, ticks, labels }
}

/** x of the centre line of the housing (Kraftmesser) or tube (Thermometer). */
export const meterLinearAxisX = (i: MeterInstrument): number =>
  METER_LINEAR_X + (i === 'kraftmesser' ? METER_HOUSING_W / 2 : METER_TUBE_W / 2)

/** SVG path data of all ticks of one class. */
export const meterTickPath = (layout: MeterLayout, major: boolean): string =>
  layout.ticks
    .filter((t) => t.major === major)
    .map((t) => `M${t.x1} ${t.y1}L${t.x2} ${t.y2}`)
    .join('')

/** Arc path along the given radius from the scale start to the scale end. */
export const meterArcPath = (radius: number): string => {
  const s = polar(radius, METER_ARC_START)
  const e = polar(radius, METER_ARC_END)
  return `M${s.x} ${s.y}A${radius} ${radius} 0 0 1 ${e.x} ${e.y}`
}

/** Estimated half extents of a text (anchor aware) as a box. */
export const meterTextBox = (l: MeterLabel): { x0: number; x1: number; y0: number; y1: number } => {
  const w = l.text.length * l.size * METER_CHAR_WIDTH
  const x0 = l.anchor === 'middle' ? l.x - w / 2 : l.anchor === 'end' ? l.x - w : l.x
  return { x0, x1: x0 + w, y0: l.y - l.size / 2, y1: l.y + l.size / 2 }
}

// ---------------------------------------------------------------- drawing primitives (shared by SVG component and print)

export type MeterRole =
  | 'face'
  | 'arc'
  | 'housing'
  | 'stem'
  | 'hook'
  | 'tube'
  | 'bulb'
  | 'column'
  | 'bulbFill'
  | 'pointer'
  | 'leader'
  | 'hub'

export type MeterPrim =
  | { t: 'rect'; role: MeterRole; x: number; y: number; w: number; h: number; rx: number }
  | { t: 'path'; role: MeterRole; d: string }
  | { t: 'line'; role: MeterRole; x1: number; y1: number; x2: number; y2: number }
  | { t: 'circle'; role: MeterRole; cx: number; cy: number; r: number }

const BULB_Y = METER_LINEAR_BOTTOM + 26

/** Static parts of the instrument (face, case, tube, ...), without the pointer. */
export const meterBodyPrims = (spec: MeterSpec): MeterPrim[] => {
  const vb = meterViewBox(spec.instrument)
  const face: MeterPrim = { t: 'rect', role: 'face', x: 2, y: 2, w: vb.w - 4, h: vb.h - 4, rx: 18 }
  if (isArcInstrument(spec.instrument)) {
    const out: MeterPrim[] = [face, { t: 'path', role: 'arc', d: meterArcPath(METER_ARC_R) }]
    if (spec.otherScale) out.push({ t: 'path', role: 'arc', d: meterArcPath(METER_ARC_R2) })
    return out
  }
  if (spec.instrument === 'kraftmesser') {
    const axis = meterLinearAxisX('kraftmesser')
    const bottom = METER_LINEAR_BOTTOM + 24
    return [
      face,
      {
        t: 'rect',
        role: 'housing',
        x: METER_LINEAR_X,
        y: METER_LINEAR_TOP - 24,
        w: METER_HOUSING_W,
        h: bottom - (METER_LINEAR_TOP - 24),
        rx: 8,
      },
      { t: 'line', role: 'stem', x1: axis, y1: bottom, x2: axis, y2: bottom + 6 },
      { t: 'circle', role: 'hook', cx: axis, cy: bottom + 14, r: 8 },
    ]
  }
  const axis = meterLinearAxisX('thermometer')
  return [
    face,
    {
      t: 'rect',
      role: 'tube',
      x: METER_LINEAR_X,
      y: METER_LINEAR_TOP - 16,
      w: METER_TUBE_W,
      h: BULB_Y - (METER_LINEAR_TOP - 16),
      rx: METER_TUBE_W / 2,
    },
    { t: 'circle', role: 'bulb', cx: axis, cy: BULB_Y, r: METER_BULB_R },
  ]
}

/** Handle centre for a value (set mode). */
export const meterHandlePoint = (spec: MeterSpec, v: number): Point => {
  if (isArcInstrument(spec.instrument)) return polar(METER_ARC_HANDLE_R, meterValueAngle(spec, v))
  return { x: METER_LINEAR_HANDLE_X, y: rd(meterLinearY(spec, v)) }
}

/** Line along which a drag can start (pointer / marker / leader), for the hit area. */
export const meterHitLine = (spec: MeterSpec, v: number): { x1: number; y1: number; x2: number; y2: number } => {
  if (isArcInstrument(spec.instrument)) {
    const tip = polar(METER_ARC_POINTER_LEN, meterValueAngle(spec, v))
    return { x1: METER_ARC_CENTER.x, y1: METER_ARC_CENTER.y, x2: tip.x, y2: tip.y }
  }
  const y = rd(meterLinearY(spec, v))
  return { x1: METER_LINEAR_X - 24, y1: y, x2: METER_LINEAR_HANDLE_X, y2: y }
}

/** Moving parts for a value: pointer / marker line / liquid column. `withHandle` adds the leader to the handle. */
export const meterPointerPrims = (spec: MeterSpec, v: number, withHandle: boolean): MeterPrim[] => {
  if (isArcInstrument(spec.instrument)) {
    const tip = polar(METER_ARC_POINTER_LEN, meterValueAngle(spec, v))
    return [
      { t: 'line', role: 'pointer', x1: METER_ARC_CENTER.x, y1: METER_ARC_CENTER.y, x2: tip.x, y2: tip.y },
      { t: 'circle', role: 'hub', cx: METER_ARC_CENTER.x, cy: METER_ARC_CENTER.y, r: METER_HUB_RADIUS },
    ]
  }
  const y = rd(meterLinearY(spec, v))
  if (spec.instrument === 'kraftmesser') {
    const x2 = withHandle ? METER_LINEAR_HANDLE_X - METER_HANDLE_RADIUS : METER_LINEAR_X + METER_HOUSING_W
    return [{ t: 'line', role: 'pointer', x1: METER_LINEAR_X - 24, y1: y, x2, y2: y }]
  }
  const axis = meterLinearAxisX('thermometer')
  const out: MeterPrim[] = [
    { t: 'rect', role: 'column', x: axis - 5, y, w: 10, h: BULB_Y - y, rx: 0 },
    { t: 'circle', role: 'bulbFill', cx: axis, cy: BULB_Y, r: METER_BULB_R - 7 },
  ]
  if (withHandle) {
    out.push({ t: 'line', role: 'leader', x1: METER_LINEAR_X + METER_TUBE_W, y1: y, x2: METER_LINEAR_HANDLE_X - METER_HANDLE_RADIUS, y2: y })
  }
  return out
}

/** Bounding box of a primitive (without stroke). */
export const meterPrimBounds = (p: MeterPrim): { x0: number; y0: number; x1: number; y1: number } => {
  switch (p.t) {
    case 'rect':
      return { x0: p.x, y0: p.y, x1: p.x + p.w, y1: p.y + p.h }
    case 'circle':
      return { x0: p.cx - p.r, y0: p.cy - p.r, x1: p.cx + p.r, y1: p.cy + p.r }
    case 'line':
      return { x0: Math.min(p.x1, p.x2), y0: Math.min(p.y1, p.y2), x1: Math.max(p.x1, p.x2), y1: Math.max(p.y1, p.y2) }
    case 'path': {
      const nums = (p.d.match(/-?\d+(?:\.\d+)?/g) ?? []).map(Number)
      // Only M/A paths from meterArcPath: numbers are sx sy r r 0 0 1 ex ey; the arc also passes the top.
      const pts = [
        { x: nums[0]!, y: nums[1]! },
        { x: nums[7]!, y: nums[8]! },
        { x: METER_ARC_CENTER.x, y: METER_ARC_CENTER.y - nums[2]! },
      ]
      return {
        x0: Math.min(...pts.map((q) => q.x)),
        y0: Math.min(...pts.map((q) => q.y)),
        x1: Math.max(...pts.map((q) => q.x)),
        y1: Math.max(...pts.map((q) => q.y)),
      }
    }
  }
}

// ---------------------------------------------------------------- validation

const validateScale = (
  name: string,
  min: number,
  max: number,
  major: number,
  minor: number,
  isArc: boolean,
  radius: number,
  labelRadius: number,
  size: number,
  errors: string[],
) => {
  const before = errors.length
  if (![min, max, major, minor].every(Number.isFinite)) {
    errors.push(`${name}: Zahlen ungültig.`)
    return
  }
  if (!(max > min)) {
    errors.push(`${name}: max muss größer als min sein.`)
    return
  }
  if (!(major > 0) || !(minor > 0) || major < minor - EPS) {
    errors.push(`${name}: Schrittweiten müssen positiv sein und majorStep >= minorStep.`)
    return
  }
  if (!isMultiple(major, minor)) errors.push(`${name}: majorStep muss ein Vielfaches von minorStep sein.`)
  if (!isMultiple(max - min, major)) errors.push(`${name}: Bereich muss ein Vielfaches von majorStep sein.`)
  if (errors.length > before) return
  const nMinor = Math.round((max - min) / minor)
  const nMajor = Math.round((max - min) / major)
  const length = isArc ? radius * rad(METER_ARC_START - METER_ARC_END) : METER_LINEAR_BOTTOM - METER_LINEAR_TOP
  if (length / nMinor < METER_MIN_MINOR_SPACING) errors.push(`${name}: zu viele Nebenstriche (Abstand unter ${METER_MIN_MINOR_SPACING}).`)
  const widest = Math.max(
    ...meterScaleTicks(min, max, major, minor)
      .filter((t) => t.major)
      .map((t) => formatMeterNumber(t.value).length),
  )
  const need = isArc ? widest * size * METER_CHAR_WIDTH + 6 : size + 4
  const have = isArc
    ? 2 * labelRadius * Math.sin(rad(METER_ARC_START - METER_ARC_END) / nMajor / 2)
    : length / nMajor
  if (have < need) errors.push(`${name}: zu viele Zahlen auf der Skala (Beschriftungen überlappen).`)
}

/** Static validation of the scale; returns human-readable errors (empty = valid). */
export const validateMeterSpec = (spec: MeterSpec): string[] => {
  const errors: string[] = []
  if (!METER_INSTRUMENTS.includes(spec.instrument)) {
    errors.push('Messgerät unbekannt.')
    return errors
  }
  const arc = isArcInstrument(spec.instrument)
  validateScale('Skala', spec.min, spec.max, spec.majorStep, spec.minorStep, arc, METER_ARC_R, METER_ARC_LABEL_R, METER_LABEL_SIZE, errors)
  if (spec.otherScale) {
    if (!arc) errors.push('Zweite Skala gibt es nur bei Amperemeter und Voltmeter.')
    else if (spec.min !== 0) errors.push('Zweite Skala: die Hauptskala muss bei 0 beginnen.')
    else {
      validateScale(
        'Zweite Skala',
        0,
        spec.otherScale.max,
        spec.otherScale.majorStep,
        spec.otherScale.minorStep,
        true,
        METER_ARC_R2,
        METER_ARC_LABEL_R2,
        METER_LABEL2_SIZE,
        errors,
      )
      if (spec.otherScale.max === spec.max) errors.push('Zweite Skala: sollte sich von der Hauptskala unterscheiden.')
    }
  }
  if (!spec.unit.trim()) errors.push('Einheit fehlt.')
  if (errors.length === 0) {
    const vb = meterViewBox(spec.instrument)
    for (const l of meterLayout(spec).labels) {
      const b = meterTextBox(l)
      if (b.x0 < 0 || b.x1 > vb.w || b.y0 < 0 || b.y1 > vb.h) errors.push(`Text „${l.text}“ passt nicht in die Anzeige.`)
    }
  }
  return errors
}

export interface MeterTaskCheckInput extends MeterSpec {
  mode: MeterMode
  /** Target reading. */
  value: number
  tolerance: number
  /** Set mode: where the instrument starts (never derived from the solution). */
  startValue: number
}

/** Validation of a whole task: scale, target on the grid, tolerance and neutral state. */
export const validateMeterTask = (t: MeterTaskCheckInput): string[] => {
  const errors = validateMeterSpec(t)
  if (errors.length) return errors
  if (t.mode !== 'read' && t.mode !== 'set') errors.push('Modus „read“ oder „set“ wählen.')
  if (!Number.isFinite(t.value) || t.value < t.min - EPS || t.value > t.max + EPS) {
    errors.push('Wert liegt nicht im Messbereich.')
    return errors
  }
  if (t.mode === 'set' && !isMultiple(t.value - t.min, t.minorStep)) errors.push('Set: Wert muss auf einem Strich (Vielfaches von minorStep) liegen.')
  if (t.mode === 'read' && !isMultiple(t.value - t.min, t.minorStep / 2)) errors.push('Read: Wert muss auf einem Strich oder mittig zwischen zwei Strichen liegen.')
  if (!Number.isFinite(t.tolerance) || t.tolerance < 0 || t.tolerance > t.minorStep + EPS) {
    errors.push('Toleranz muss zwischen 0 und minorStep liegen.')
    return errors
  }
  if (!Number.isFinite(t.startValue) || t.startValue < t.min - EPS || t.startValue > t.max + EPS) {
    errors.push('Startwert liegt nicht im Messbereich.')
    return errors
  }
  // Neutral state (start of set mode, resting needle in read mode) must never be a correct answer.
  if (t.mode === 'set' && meterWithin(t.startValue, t.value, t.tolerance)) errors.push('Startzustand entspricht schon der Lösung.')
  if (t.mode === 'read' && meterWithin(t.min, t.value, t.tolerance)) errors.push('Ruhestellung (Nullstellung) darf nicht die Lösung sein.')
  return errors
}
