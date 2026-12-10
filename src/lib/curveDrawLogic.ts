/**
 * Pure maths, layout and checking for the curve the learner draws (curveDrawTask).
 *
 * The learner draws a graph y = f(x) into a coordinate system, freehand or through support points (Stuetzpunkte,
 * smooth monotone-preserving PCHIP spline). The answer is the drawn curve as a polyline in DATA coordinates.
 * The check compares it with a target curve (tolerance band at checkpoints) and/or qualitative features
 * (monotonic, extremum, passes through a point, ...). All SVG coordinates are viewBox units.
 */
import { bcFormatNumber } from './barChartLogic'

export type CdPoint = [number, number]

export interface CdAxis {
  min: number
  max: number
  /** Distance between ticks / grid lines. (max - min) / step must be a whole number of 2..24 steps. */
  step: number
  /** Axis title, e.g. "Zeit t in min" (at most CD_MAX_AXIS_LABEL_CHARS characters). */
  label?: string
}

/** Allowed deviation in y: `abs` in y-units and/or `rel` as share of the y-axis range; the larger one counts. */
export interface CdTolerance {
  abs?: number
  rel?: number
}

/** A curve serialised as JSON: sample points with linear interpolation, x strictly increasing. */
export interface CdCurveSpec {
  type: 'samples'
  points: CdPoint[]
}

interface CdFeatureBase {
  /** Own German feedback text when the feature fails (default: generated). */
  message?: string
}
export type CdFeature = CdFeatureBase &
  (
    | {
        type: 'monotonic'
        dir: 'increasing' | 'decreasing'
        from: number
        to: number
        /** Minimal net change over [from, to] (y-units; default 5 % of the y range). */
        minChange?: number
        /** Allowed step back against the direction (y-units; default 3 % of the y range). */
        slack?: number
      }
    | {
        type: 'maximum' | 'minimum'
        /** The global extremum has to lie within x ± tol. */
        x: number
        tol: number
        /** Optional height of the extremum (within `valueTol`, default 6 % of the y range). */
        value?: number
        valueTol?: number
      }
    | {
        /** Number of clear local maxima (or minima) in the curve (default prominence 10 % of the y range). */
        type: 'extremaCount'
        kind: 'max' | 'min'
        count: number
        prominence?: number
      }
    | { type: 'passesThrough'; x: number; y: number; tolX?: number; tolY?: number }
    | { type: 'startsAt'; y: number; tol?: number }
    | { type: 'endsAt'; y: number; tol?: number }
    | {
        /** Asymptote-like: from x = `from` (default the last 15 % of the domain) to the end the curve stays within y ± tol. */
        type: 'approaches'
        y: number
        tol: number
        from?: number
      }
    | {
        /** Plateau: over [from, to] the curve varies by at most 2 * tol (default 3 % of the y range). */
        type: 'flat'
        from: number
        to: number
        tol?: number
      }
  )

export interface CdBackground {
  /** Given curves (e.g. the first part of a graph, a reference): drawn thin and grey. Never the solution. */
  curves?: Array<{ points: CdPoint[]; label?: string; dashed?: boolean }>
  /** Given points with an optional short label (at most CD_MAX_POINT_LABEL_CHARS characters). */
  points?: Array<{ x: number; y: number; label?: string }>
}

export interface CdSpec {
  x: CdAxis
  y: CdAxis
  /** x range the curve has to cover (default: the whole x axis). */
  domain: [number, number]
  /** Target curve (quantitative); omitted = qualitative task (features only). */
  target?: CdPoint[]
  tolerance: CdTolerance
  /** Horizontal tolerance as share of the domain width (a checkpoint passes when the curve is in the band within x ± xTolerance). */
  xTolerance: number
  /** Number of evenly spaced checkpoints (only with a target). */
  checkpoints: number
  /** Extra checkpoint x positions (key points of the target). */
  keyXs: number[]
  /** Share of the domain the curve has to cover. */
  coverage: number
  /** Allowed step backwards in x as share of the domain width. */
  backTolerance: number
  features: CdFeature[]
}

// ---------------------------------------------------------------------------
// Defaults and limits
// ---------------------------------------------------------------------------

export const CD_DEFAULT_COVERAGE = 0.9
export const CD_DEFAULT_CHECKPOINTS = 12
export const CD_DEFAULT_REL_TOLERANCE = 0.06
export const CD_DEFAULT_X_TOLERANCE = 0.02
export const CD_DEFAULT_BACK_TOLERANCE = 0.02
export const CD_MIN_STEPS = 2
export const CD_MAX_STEPS = 24
export const CD_MAX_AXIS_LABEL_CHARS = 28
export const CD_MAX_POINT_LABEL_CHARS = 14
export const CD_MAX_ANCHORS = 14
/** Minimal x distance of two support points as share of the x range. */
export const CD_MIN_ANCHOR_GAP = 0.01

// ---------------------------------------------------------------------------
// Geometry (SVG units, shared by component, print and tests)
// ---------------------------------------------------------------------------

export const CD_VIEWBOX_W = 600
export const CD_VIEWBOX_H = 380
export const CD_X0 = 64
export const CD_X1 = 584
export const CD_Y_TOP = 28
export const CD_Y_BASE = 312
export const CD_TICK_FONT = 13
export const CD_TICK_X_Y = CD_Y_BASE + 18
export const CD_TICK_Y_X = CD_X0 - 8
export const CD_AXIS_FONT = 13
export const CD_X_TITLE_X = CD_X1
export const CD_X_TITLE_Y = CD_Y_BASE + 42
export const CD_Y_TITLE_X = 8
export const CD_Y_TITLE_Y = 16
export const CD_POINT_FONT = 12
/** Radius of the invisible hit area around a support point (touch friendly, at least 22). */
export const CD_HIT_R = 22
export const CD_ANCHOR_R = 6
/** Freehand strokes are resampled every this many SVG units, then smoothed. */
export const CD_RESAMPLE_STEP = 5
/** A new stroke that starts within this distance of the curve end continues the curve. */
export const CD_JOIN_R = 30
/** Keyboard step of a support point: share of the axis range (Shift = 5 times). */
export const CD_NUDGE_SHARE = 1 / 60

const round6 = (n: number): number => Math.round(n * 1e6) / 1e6
const round9 = (n: number): number => Math.round(n * 1e9) / 1e9
const clamp = (v: number, lo: number, hi: number): number => Math.min(hi, Math.max(lo, v))

/** Estimated text width (same 0.6 em estimate as the other widgets). */
export const cdTextWidth = (text: string, fontSize: number): number => text.length * fontSize * 0.6

export const cdXToSvg = (x: number, axis: CdAxis): number => CD_X0 + ((x - axis.min) / (axis.max - axis.min)) * (CD_X1 - CD_X0)
export const cdYToSvg = (y: number, axis: CdAxis): number => CD_Y_BASE - ((y - axis.min) / (axis.max - axis.min)) * (CD_Y_BASE - CD_Y_TOP)
/** SVG -> data, clamped to the axis range. */
export const cdSvgToX = (sx: number, axis: CdAxis): number =>
  round6(clamp(axis.min + ((sx - CD_X0) / (CD_X1 - CD_X0)) * (axis.max - axis.min), axis.min, axis.max))
export const cdSvgToY = (sy: number, axis: CdAxis): number =>
  round6(clamp(axis.min + ((CD_Y_BASE - sy) / (CD_Y_BASE - CD_Y_TOP)) * (axis.max - axis.min), axis.min, axis.max))

export const cdInPlot = (sx: number, sy: number): boolean => sx >= CD_X0 && sx <= CD_X1 && sy >= CD_Y_TOP && sy <= CD_Y_BASE

/** Tick values min, min+step, ... max (index based, no float drift). */
export const cdTickValues = (axis: CdAxis): number[] => {
  const n = Math.round((axis.max - axis.min) / axis.step)
  return Array.from({ length: n + 1 }, (_, i) => round9(axis.min + i * axis.step))
}
/** Numbers at every tick, or at every 2nd / 3rd ... tick when there are more than 10 ticks. */
export const cdLabelEvery = (axis: CdAxis): number => Math.max(1, Math.ceil(cdTickValues(axis).length / 10))
export const cdLabelledTicks = (axis: CdAxis): number[] => {
  const every = cdLabelEvery(axis)
  return cdTickValues(axis).filter((_, i) => i % every === 0)
}

export const cdFormatNumber = bcFormatNumber

/** SVG polyline points string of a data curve. */
export const cdPolylinePoints = (curve: ReadonlyArray<CdPoint>, x: CdAxis, y: CdAxis): string =>
  curve.map(([px, py]) => `${round6(cdXToSvg(px, x))},${round6(cdYToSvg(py, y))}`).join(' ')

// ---------------------------------------------------------------------------
// Texts inside the viewBox
// ---------------------------------------------------------------------------

export interface CdTextExtent {
  text: string
  fontSize: number
  x: number
  y: number
  anchor: 'start' | 'middle' | 'end'
}

/** Every text of the frame (tick numbers, axis titles, labels of given points / curves) for the viewBox fit test. */
export const cdTextExtents = (x: CdAxis, y: CdAxis, background?: CdBackground): CdTextExtent[] => {
  const out: CdTextExtent[] = []
  for (const v of cdLabelledTicks(x)) {
    out.push({ text: cdFormatNumber(v), fontSize: CD_TICK_FONT, x: cdXToSvg(v, x), y: CD_TICK_X_Y, anchor: 'middle' })
  }
  for (const v of cdLabelledTicks(y)) {
    out.push({ text: cdFormatNumber(v), fontSize: CD_TICK_FONT, x: CD_TICK_Y_X, y: cdYToSvg(v, y) + 4, anchor: 'end' })
  }
  if (x.label) out.push({ text: x.label, fontSize: CD_AXIS_FONT, x: CD_X_TITLE_X, y: CD_X_TITLE_Y, anchor: 'end' })
  if (y.label) out.push({ text: y.label, fontSize: CD_AXIS_FONT, x: CD_Y_TITLE_X, y: CD_Y_TITLE_Y, anchor: 'start' })
  for (const p of background?.points ?? []) {
    if (p.label) out.push(...cdPointLabelExtent(p, x, y))
  }
  for (const c of background?.curves ?? []) {
    if (c.label && c.points.length > 0) {
      const last = c.points[c.points.length - 1]!
      out.push({ text: c.label, fontSize: CD_POINT_FONT, x: cdLabelAnchorX(cdXToSvg(last[0], x), c.label), y: cdYToSvg(last[1], y) - 8, anchor: 'start' })
    }
  }
  return out
}

/** Label of a given point sits right of it, or left of it near the right edge. */
const cdPointLabelExtent = (p: { x: number; y: number; label?: string }, x: CdAxis, y: CdAxis): CdTextExtent[] => {
  if (!p.label) return []
  const sx = cdXToSvg(p.x, x)
  return [{ text: p.label, fontSize: CD_POINT_FONT, x: cdLabelAnchorX(sx + 9, p.label), y: cdYToSvg(p.y, y) - 8, anchor: 'start' }]
}

/** Start x of a label: stays right of `sx` when it fits, otherwise ends at the right plot edge. */
export const cdLabelAnchorX = (sx: number, label: string): number =>
  Math.min(sx, CD_X1 + 12 - cdTextWidth(label, CD_POINT_FONT))

/** Whether the estimated text box lies inside the viewBox. */
export const cdExtentFits = (e: CdTextExtent): boolean => {
  const w = cdTextWidth(e.text, e.fontSize)
  const left = e.anchor === 'start' ? e.x : e.anchor === 'middle' ? e.x - w / 2 : e.x - w
  return left >= 0 && left + w <= CD_VIEWBOX_W && e.y - e.fontSize >= 0 && e.y + e.fontSize * 0.25 <= CD_VIEWBOX_H
}

// ---------------------------------------------------------------------------
// Curves: sampling, interpolation
// ---------------------------------------------------------------------------

/** Samples a JS function into target points: `n` evenly spaced x in [x0, x1] (values rounded to 6 decimals). */
export const cdSamplesFromFunction = (f: (x: number) => number, x0: number, x1: number, n = 41): CdPoint[] => {
  const count = Math.max(2, Math.round(n))
  return Array.from({ length: count }, (_, i) => {
    const x = x0 + ((x1 - x0) * i) / (count - 1)
    return [round6(x), round6(f(x))] as CdPoint
  })
}

/** Copy sorted by x (stable). */
export const cdSortCurve = (curve: ReadonlyArray<CdPoint>): CdPoint[] =>
  curve.map((p, i) => ({ p, i })).sort((a, b) => a.p[0] - b.p[0] || a.i - b.i).map((e) => e.p)

/** Linear interpolation on an x-sorted curve; `null` outside its x range. */
export const cdValueAt = (sorted: ReadonlyArray<CdPoint>, x: number): number | null => {
  const n = sorted.length
  if (n === 0 || !Number.isFinite(x)) return null
  if (x < sorted[0]![0] - 1e-9 || x > sorted[n - 1]![0] + 1e-9) return null
  if (n === 1) return sorted[0]![1]
  let lo = 0
  let hi = n - 1
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1
    if (sorted[mid]![0] <= x) lo = mid
    else hi = mid
  }
  const [xa, ya] = sorted[lo]!
  const [xb, yb] = sorted[hi]!
  if (xb - xa < 1e-12) return ya
  return ya + ((yb - ya) * (clamp(x, xa, xb) - xa)) / (xb - xa)
}

/** Largest step backwards in x along the drawing order (0 for a proper function graph). */
export const cdBacktrack = (curve: ReadonlyArray<CdPoint>): number => {
  let runMax = -Infinity
  let worst = 0
  for (const [x] of curve) {
    runMax = Math.max(runMax, x)
    worst = Math.max(worst, runMax - x)
  }
  return worst
}

const cdXRange = (curve: ReadonlyArray<CdPoint>): [number, number] | null => {
  if (curve.length === 0) return null
  let lo = Infinity
  let hi = -Infinity
  for (const [x] of curve) {
    lo = Math.min(lo, x)
    hi = Math.max(hi, x)
  }
  return [lo, hi]
}

/** Share of the domain covered by the x extent of the curve (0..1). */
export const cdCoverage = (curve: ReadonlyArray<CdPoint>, domain: readonly [number, number]): number => {
  const r = cdXRange(curve)
  const width = domain[1] - domain[0]
  if (!r || !(width > 0)) return 0
  return clamp((Math.min(r[1], domain[1]) - Math.max(r[0], domain[0])) / width, 0, 1)
}

/** Parts of the domain the curve does not reach (left and/or right end). */
export const cdUncovered = (curve: ReadonlyArray<CdPoint>, domain: readonly [number, number]): Array<[number, number]> => {
  const r = cdXRange(curve)
  if (!r) return [[domain[0], domain[1]]]
  const out: Array<[number, number]> = []
  if (r[0] > domain[0]) out.push([domain[0], Math.min(r[0], domain[1])])
  if (r[1] < domain[1]) out.push([Math.max(r[1], domain[0]), domain[1]])
  return out
}

/** The curve has been touched (at least one point drawn). */
export const cdTouched = (curve: ReadonlyArray<CdPoint> | undefined): boolean =>
  Array.isArray(curve) && curve.some((p) => Array.isArray(p) && Number.isFinite(p[0]) && Number.isFinite(p[1]))

/** Keeps only finite pairs (defensive for answers restored from storage). */
export const cdCleanCurve = (curve: unknown): CdPoint[] =>
  (Array.isArray(curve) ? curve : []).filter(
    (p): p is CdPoint => Array.isArray(p) && p.length >= 2 && Number.isFinite(p[0]) && Number.isFinite(p[1]),
  ).map((p) => [p[0], p[1]] as CdPoint)

// ---------------------------------------------------------------------------
// Input: freehand strokes and support points
// ---------------------------------------------------------------------------

type SvgPt = [number, number]

/**
 * Freehand stroke (SVG coordinates) -> smooth polyline (SVG coordinates):
 * clipped to the plot, de-duplicated, resampled every CD_RESAMPLE_STEP units and smoothed (two 1-2-1 passes, ends fixed).
 * A tap without movement gives an empty result.
 */
export const cdProcessStroke = (raw: ReadonlyArray<SvgPt>): SvgPt[] => {
  const clipped: SvgPt[] = []
  for (const [sx, sy] of raw) {
    if (!Number.isFinite(sx) || !Number.isFinite(sy)) continue
    const p: SvgPt = [clamp(sx, CD_X0, CD_X1), clamp(sy, CD_Y_TOP, CD_Y_BASE)]
    const last = clipped[clipped.length - 1]
    if (!last || Math.hypot(p[0] - last[0], p[1] - last[1]) >= 1.5) clipped.push(p)
  }
  if (clipped.length < 2) return []
  // resample by arc length
  const out: SvgPt[] = [clipped[0]!]
  let carried = 0
  for (let i = 1; i < clipped.length; i++) {
    const a = clipped[i - 1]!
    const b = clipped[i]!
    const seg = Math.hypot(b[0] - a[0], b[1] - a[1])
    let t = CD_RESAMPLE_STEP - carried
    while (t <= seg) {
      out.push([a[0] + ((b[0] - a[0]) * t) / seg, a[1] + ((b[1] - a[1]) * t) / seg])
      t += CD_RESAMPLE_STEP
    }
    carried = seg - (t - CD_RESAMPLE_STEP)
  }
  const end = clipped[clipped.length - 1]!
  const tail = out[out.length - 1]!
  if (tail[0] !== end[0] || tail[1] !== end[1]) out.push(end)
  if (out.length < 2) return []
  // smooth
  let pts = out
  for (let pass = 0; pass < 2; pass++) {
    pts = pts.map((p, i) => {
      if (i === 0 || i === pts.length - 1) return p
      const a = pts[i - 1]!
      const b = pts[i + 1]!
      return [(a[0] + 2 * p[0] + b[0]) / 4, (a[1] + 2 * p[1] + b[1]) / 4] as SvgPt
    })
  }
  return pts
}

/** Freehand stroke (SVG) -> curve in data coordinates. */
export const cdStrokeToCurve = (raw: ReadonlyArray<SvgPt>, x: CdAxis, y: CdAxis): CdPoint[] =>
  cdProcessStroke(raw).map(([sx, sy]) => [cdSvgToX(sx, x), cdSvgToY(sy, y)] as CdPoint)

/** A stroke that starts near the end of the existing curve continues it; any other stroke replaces the curve. */
export const cdJoinStroke = (existing: ReadonlyArray<CdPoint>, stroke: ReadonlyArray<CdPoint>, x: CdAxis, y: CdAxis): CdPoint[] => {
  if (stroke.length === 0) return [...existing]
  if (existing.length === 0) return [...stroke]
  const end = existing[existing.length - 1]!
  const start = stroke[0]!
  const d = Math.hypot(cdXToSvg(start[0], x) - cdXToSvg(end[0], x), cdYToSvg(start[1], y) - cdYToSvg(end[1], y))
  return d <= CD_JOIN_R ? [...existing, ...stroke] : [...stroke]
}

/**
 * Monotone-preserving cubic Hermite interpolation (PCHIP, Fritsch-Carlson / Fritsch-Butland slopes) through the support
 * points, which must be sorted by strictly increasing x. A function of x; the result contains the support points.
 */
export const cdPchip = (anchors: ReadonlyArray<CdPoint>, samplesPerSegment = 14): CdPoint[] => {
  const n = anchors.length
  if (n <= 1) return anchors.map((p) => [p[0], p[1]] as CdPoint)
  const h: number[] = []
  const d: number[] = []
  for (let i = 0; i < n - 1; i++) {
    h.push(anchors[i + 1]![0] - anchors[i]![0])
    d.push((anchors[i + 1]![1] - anchors[i]![1]) / h[i]!)
  }
  const m: number[] = new Array<number>(n).fill(0)
  if (n === 2) {
    m[0] = d[0]!
    m[1] = d[0]!
  } else {
    for (let i = 1; i < n - 1; i++) {
      if (d[i - 1]! * d[i]! <= 0) m[i] = 0
      else {
        const w1 = 2 * h[i]! + h[i - 1]!
        const w2 = h[i]! + 2 * h[i - 1]!
        m[i] = (w1 + w2) / (w1 / d[i - 1]! + w2 / d[i]!)
      }
    }
    const end = (h0: number, h1: number, d0: number, d1: number): number => {
      let v = ((2 * h0 + h1) * d0 - h0 * d1) / (h0 + h1)
      if (Math.sign(v) !== Math.sign(d0)) v = 0
      else if (Math.sign(d0) !== Math.sign(d1) && Math.abs(v) > 3 * Math.abs(d0)) v = 3 * d0
      return v
    }
    m[0] = end(h[0]!, h[1]!, d[0]!, d[1]!)
    m[n - 1] = end(h[n - 2]!, h[n - 3]!, d[n - 2]!, d[n - 3]!)
  }
  const out: CdPoint[] = [[anchors[0]![0], anchors[0]![1]]]
  for (let i = 0; i < n - 1; i++) {
    const [xa, ya] = anchors[i]!
    const [xb, yb] = anchors[i + 1]!
    for (let k = 1; k <= samplesPerSegment; k++) {
      const t = k / samplesPerSegment
      if (k === samplesPerSegment) {
        out.push([xb, yb])
        continue
      }
      const t2 = t * t
      const t3 = t2 * t
      const y = (2 * t3 - 3 * t2 + 1) * ya + (t3 - 2 * t2 + t) * h[i]! * m[i]! + (-2 * t3 + 3 * t2) * yb + (t3 - t2) * h[i]! * m[i + 1]!
      out.push([round6(xa + t * h[i]!), round6(y)])
    }
  }
  return out
}

/** Sorted support points with a minimal x gap (the point with the same x is replaced). */
export const cdAddAnchor = (anchors: ReadonlyArray<CdPoint>, p: CdPoint, x: CdAxis): CdPoint[] => {
  const gap = (x.max - x.min) * CD_MIN_ANCHOR_GAP
  const rest = anchors.filter((a) => Math.abs(a[0] - p[0]) >= gap)
  if (rest.length >= CD_MAX_ANCHORS) return cdSortCurve(anchors)
  return cdSortCurve([...rest, p])
}

/** Moves support point `index` to p; its x stays between its neighbours (minimal gap). Returns the new list (same order). */
export const cdMoveAnchor = (anchors: ReadonlyArray<CdPoint>, index: number, p: CdPoint, x: CdAxis, y: CdAxis): CdPoint[] => {
  const gap = (x.max - x.min) * CD_MIN_ANCHOR_GAP
  const lo = index > 0 ? anchors[index - 1]![0] + gap : x.min
  const hi = index < anchors.length - 1 ? anchors[index + 1]![0] - gap : x.max
  const nx = round6(clamp(p[0], Math.min(lo, hi), Math.max(lo, hi)))
  const ny = round6(clamp(p[1], y.min, y.max))
  return anchors.map((a, i) => (i === index ? ([nx, ny] as CdPoint) : a))
}

/** Index of the support point nearest to (sx, sy) within `radius` SVG units, else -1. */
export const cdNearestAnchor = (anchors: ReadonlyArray<CdPoint>, sx: number, sy: number, x: CdAxis, y: CdAxis, radius = CD_HIT_R): number => {
  let best = -1
  let bestD = radius
  anchors.forEach((a, i) => {
    const d = Math.hypot(cdXToSvg(a[0], x) - sx, cdYToSvg(a[1], y) - sy)
    if (d <= bestD) {
      bestD = d
      best = i
    }
  })
  return best
}

/** New support point for the keyboard: halfway between the selected point and its right neighbour (or the first point at 20 %). */
export const cdKeyboardAnchor = (anchors: ReadonlyArray<CdPoint>, selected: number, x: CdAxis, y: CdAxis): CdPoint => {
  if (anchors.length === 0) return [round6(x.min + (x.max - x.min) * 0.2), round6((y.min + y.max) / 2)]
  const i = clamp(selected, 0, anchors.length - 1)
  const a = anchors[i]!
  const b = anchors[i + 1]
  const nx = b ? (a[0] + b[0]) / 2 : i > 0 ? (a[0] + x.max) / 2 : a[0] + (x.max - a[0]) / 2
  const sorted = cdSortCurve(anchors)
  const ny = cdValueAt(cdPchip(sorted), nx) ?? a[1]
  return [round6(nx), round6(clamp(ny, y.min, y.max))]
}

/** Keyboard nudge of a point by arrow key (dx, dy in -1..1 steps). */
export const cdNudge = (p: CdPoint, dx: number, dy: number, big: boolean, x: CdAxis, y: CdAxis): CdPoint => [
  round6(clamp(p[0] + dx * (x.max - x.min) * CD_NUDGE_SHARE * (big ? 5 : 1), x.min, x.max)),
  round6(clamp(p[1] + dy * (y.max - y.min) * CD_NUDGE_SHARE * (big ? 5 : 1), y.min, y.max)),
]

// ---------------------------------------------------------------------------
// Checking
// ---------------------------------------------------------------------------

export const cdYRange = (spec: Pick<CdSpec, 'y'>): number => spec.y.max - spec.y.min

/** Effective y tolerance in y-units: the larger of `abs` and `rel` * y-axis range (default 6 %). */
export const cdEffectiveTolerance = (tol: CdTolerance, y: CdAxis): number => {
  const range = y.max - y.min
  const abs = tol.abs !== undefined ? tol.abs : 0
  const rel = tol.rel !== undefined ? tol.rel * range : 0
  const v = Math.max(abs, rel)
  return v > 0 ? v : CD_DEFAULT_REL_TOLERANCE * range
}

export interface CdCheckpoint {
  x: number
  target: number
  /** Drawn value near x (nearest to the target inside the x window); null when the curve does not reach x. */
  drawn: number | null
  ok: boolean
}

/** Evenly spaced checkpoint xs over the domain (ends included) plus the key xs, sorted and de-duplicated. */
export const cdCheckpointXs = (domain: readonly [number, number], count: number, keyXs: readonly number[] = []): number[] => {
  const k = Math.max(2, Math.round(count))
  const xs = Array.from({ length: k }, (_, i) => domain[0] + ((domain[1] - domain[0]) * i) / (k - 1))
  for (const kx of keyXs) if (kx >= domain[0] - 1e-9 && kx <= domain[1] + 1e-9) xs.push(kx)
  const sorted = xs.map(round9).sort((a, b) => a - b)
  return sorted.filter((v, i) => i === 0 || v - sorted[i - 1]! > 1e-9)
}

/**
 * Smallest |drawn - level| within the x window [lo, hi] of an x-sorted curve (exact: the curve is piecewise linear,
 * so only the window ends and the vertices inside matter; a sign change means the curve crosses the level).
 */
const nearestInWindow = (sorted: ReadonlyArray<CdPoint>, lo: number, hi: number, level: number): { value: number; diff: number } | null => {
  const r = cdXRange(sorted)
  if (!r) return null
  const a = Math.max(lo, r[0])
  const b = Math.min(hi, r[1])
  if (a > b + 1e-12) return null
  const xs = [a, b, ...sorted.map((p) => p[0]).filter((px) => px > a && px < b)]
  const vals = xs.map((px) => cdValueAt(sorted, px)!)
  let minAbs = Infinity
  let best = vals[0]!
  let hasPos = false
  let hasNeg = false
  vals.forEach((v) => {
    const diff = v - level
    if (diff > 0) hasPos = true
    if (diff < 0) hasNeg = true
    if (Math.abs(diff) < minAbs) {
      minAbs = Math.abs(diff)
      best = v
    }
  })
  if (hasPos && hasNeg) return { value: level, diff: 0 }
  return { value: best, diff: minAbs }
}

/**
 * Checkpoint comparison of a drawn curve with the target samples. A checkpoint passes when, within x ± xTol, the drawn
 * curve gets within `tol` (y-units) of the target value. Checkpoints just outside the drawn x range (by at most the
 * allowed uncovered share) use the nearest end of the curve; further out they fail (drawn = null).
 */
export const cdCheckpointResults = (
  target: ReadonlyArray<CdPoint>,
  curve: ReadonlyArray<CdPoint>,
  xs: readonly number[],
  tol: number,
  xTol: number,
  margin: number,
): CdCheckpoint[] => {
  const t = cdSortCurve(target)
  const g = cdSortCurve(curve)
  const r = cdXRange(g)
  return xs.map((x) => {
    const tv = cdValueAt(t, x) ?? 0
    if (!r) return { x, target: tv, drawn: null, ok: false }
    let w = nearestInWindow(g, x - xTol, x + xTol, tv)
    if (!w) {
      const dist = x < r[0] ? r[0] - x : x - r[1]
      if (dist <= margin) {
        const edge = x < r[0] ? r[0] : r[1]
        w = nearestInWindow(g, edge, edge, tv)
      }
    }
    if (!w) return { x, target: tv, drawn: null, ok: false }
    return { x, target: tv, drawn: w.value, ok: w.diff <= tol + 1e-9 }
  })
}

export interface CdFeatureResult {
  feature: CdFeature
  ok: boolean
  message: string
}

export interface CdResult {
  ok: boolean
  touched: boolean
  coverage: number
  backwards: boolean
  checkpoints: CdCheckpoint[]
  features: CdFeatureResult[]
  /** German feedback, most important first. */
  messages: string[]
}

const fmt = cdFormatNumber

/** Dense, evenly spaced samples of the curve over [a, b] (clipped to its x range); empty when there is no overlap. */
const sampleCurve = (sorted: ReadonlyArray<CdPoint>, a: number, b: number, n = 240): CdPoint[] => {
  const r = cdXRange(sorted)
  if (!r) return []
  const lo = Math.max(a, r[0])
  const hi = Math.min(b, r[1])
  if (lo > hi + 1e-12) return []
  if (hi - lo < 1e-12) return [[lo, cdValueAt(sorted, lo)!]]
  return Array.from({ length: n }, (_, i) => {
    const x = lo + ((hi - lo) * i) / (n - 1)
    return [x, cdValueAt(sorted, x)!] as CdPoint
  })
}

const featureDefaultMessage = (f: CdFeature, spec: CdSpec): string => {
  switch (f.type) {
    case 'monotonic':
      return f.dir === 'increasing'
        ? `Zwischen x = ${fmt(f.from)} und x = ${fmt(f.to)} soll die Kurve steigen.`
        : `Zwischen x = ${fmt(f.from)} und x = ${fmt(f.to)} soll die Kurve fallen.`
    case 'maximum':
      return `Das Maximum der Kurve soll bei x = ${fmt(f.x)} (± ${fmt(f.tol)}) liegen.`
    case 'minimum':
      return `Das Minimum der Kurve soll bei x = ${fmt(f.x)} (± ${fmt(f.tol)}) liegen.`
    case 'extremaCount':
      return f.kind === 'max'
        ? f.count === 1
          ? 'Die Kurve soll genau einen Hochpunkt haben.'
          : `Die Kurve soll ${f.count} Hochpunkte haben.`
        : f.count === 1
          ? 'Die Kurve soll genau einen Tiefpunkt haben.'
          : `Die Kurve soll ${f.count} Tiefpunkte haben.`
    case 'passesThrough':
      return `Die Kurve soll durch den Punkt (${fmt(f.x)} | ${fmt(f.y)}) gehen.`
    case 'startsAt':
      return `Am linken Rand (x = ${fmt(spec.domain[0])}) soll die Kurve bei y = ${fmt(f.y)} beginnen.`
    case 'endsAt':
      return `Am rechten Rand (x = ${fmt(spec.domain[1])}) soll die Kurve bei y = ${fmt(f.y)} enden.`
    case 'approaches':
      return `Am rechten Ende soll sich die Kurve dem Wert y = ${fmt(f.y)} nähern.`
    case 'flat':
      return `Zwischen x = ${fmt(f.from)} und x = ${fmt(f.to)} soll die Kurve waagerecht verlaufen.`
  }
}

const evaluateFeature = (f: CdFeature, g: ReadonlyArray<CdPoint>, spec: CdSpec, margin: number): boolean => {
  const yRange = cdYRange(spec)
  const [d0, d1] = spec.domain
  const range = cdXRange(g)
  if (!range) return false
  // Clamped value near the ends (within the uncovered margin), null when further away.
  const at = (x: number): number | null => {
    const v = cdValueAt(g, x)
    if (v !== null) return v
    if (x < range[0] && range[0] - x <= margin) return cdValueAt(g, range[0])
    if (x > range[1] && x - range[1] <= margin) return cdValueAt(g, range[1])
    return null
  }
  const over = (a: number, b: number, n = 80): CdPoint[] | null => {
    const lo = Math.max(a, d0)
    const hi = Math.min(b, d1)
    const out: CdPoint[] = []
    for (let i = 0; i < n; i++) {
      const x = lo + ((hi - lo) * i) / (n - 1)
      const v = at(x)
      if (v === null) return null
      out.push([x, v])
    }
    return out
  }
  switch (f.type) {
    case 'monotonic': {
      const s = over(f.from, f.to)
      if (!s) return false
      const slack = f.slack ?? 0.03 * yRange
      const minChange = f.minChange ?? 0.05 * yRange
      const sign = f.dir === 'increasing' ? 1 : -1
      let best = -Infinity
      for (const [, y] of s) {
        best = Math.max(best, sign * y)
        if (best - sign * y > slack + 1e-9) return false
      }
      return sign * (s[s.length - 1]![1] - s[0]![1]) >= minChange - 1e-9
    }
    case 'maximum':
    case 'minimum': {
      const s = sampleCurve(g, d0, d1)
      if (s.length < 2) return false
      const sign = f.type === 'maximum' ? 1 : -1
      const top = Math.max(...s.map((p) => sign * p[1]))
      const bottom = Math.min(...s.map((p) => sign * p[1]))
      if (top - bottom < 0.1 * yRange) return false
      const eps = 0.03 * yRange
      const near = s.filter((p) => Math.abs(p[0] - f.x) <= f.tol + 1e-9 && sign * p[1] >= top - eps)
      if (near.length === 0) return false
      if (f.value !== undefined) {
        const vt = f.valueTol ?? 0.06 * yRange
        return near.some((p) => Math.abs(p[1] - f.value!) <= vt + 1e-9)
      }
      return true
    }
    case 'extremaCount': {
      const s = sampleCurve(g, d0, d1)
      if (s.length < 2) return false
      const th = f.prominence ?? 0.1 * yRange
      let peaks = 0
      let valleys = 0
      let maxV = s[0]![1]
      let minV = s[0]![1]
      let mode = 0
      for (const [, y] of s) {
        if (mode === 0) {
          if (y > minV + th) {
            mode = 1
            maxV = y
          } else if (y < maxV - th) {
            mode = -1
            minV = y
          } else {
            minV = Math.min(minV, y)
            maxV = Math.max(maxV, y)
          }
        } else if (mode === 1) {
          if (y > maxV) maxV = y
          else if (y < maxV - th) {
            peaks++
            mode = -1
            minV = y
          }
        } else if (y < minV) minV = y
        else if (y > minV + th) {
          valleys++
          mode = 1
          maxV = y
        }
      }
      return (f.kind === 'max' ? peaks : valleys) === f.count
    }
    case 'passesThrough': {
      const tolX = f.tolX ?? spec.xTolerance * (d1 - d0)
      const tolY = f.tolY ?? cdEffectiveTolerance(spec.tolerance, spec.y)
      const w = nearestInWindow(g, f.x - tolX, f.x + tolX, f.y)
      if (w) return w.diff <= tolY + 1e-9
      const edge = f.x < range[0] ? range[0] : range[1]
      if (Math.abs(f.x - edge) > margin) return false
      const e = nearestInWindow(g, edge, edge, f.y)
      return !!e && e.diff <= tolY + 1e-9
    }
    case 'startsAt': {
      const v = at(d0)
      return v !== null && Math.abs(v - f.y) <= (f.tol ?? cdEffectiveTolerance(spec.tolerance, spec.y)) + 1e-9
    }
    case 'endsAt': {
      const v = at(d1)
      return v !== null && Math.abs(v - f.y) <= (f.tol ?? cdEffectiveTolerance(spec.tolerance, spec.y)) + 1e-9
    }
    case 'approaches': {
      const from = f.from ?? d1 - 0.15 * (d1 - d0)
      const s = over(from, d1)
      return !!s && s.every(([, y]) => Math.abs(y - f.y) <= f.tol + 1e-9)
    }
    case 'flat': {
      const s = over(f.from, f.to)
      if (!s) return false
      const ys = s.map((p) => p[1])
      return Math.max(...ys) - Math.min(...ys) <= 2 * (f.tol ?? 0.03 * yRange) + 1e-9
    }
  }
}

/** Full check of a drawn curve against the spec. Pure; never throws. */
export const cdEvaluate = (spec: CdSpec, curve: ReadonlyArray<CdPoint> | undefined): CdResult => {
  const clean = cdCleanCurve(curve)
  const touched = clean.length > 0
  const empty: CdResult = { ok: false, touched, coverage: 0, backwards: false, checkpoints: [], features: [], messages: [] }
  if (!touched) return { ...empty, messages: ['Zeichne eine Kurve in das Koordinatensystem.'] }
  const [d0, d1] = spec.domain
  const width = d1 - d0
  const messages: string[] = []
  const back = cdBacktrack(clean)
  const backwards = back > spec.backTolerance * width + 1e-9
  const coverage = cdCoverage(clean, spec.domain)
  const covered = coverage >= spec.coverage - 1e-9
  if (backwards) {
    messages.push('Die Kurve läuft an einer Stelle zurück. Ein Graph darf zu jedem x-Wert nur einen y-Wert haben: zeichne ihn von links nach rechts.')
  }
  if (!covered) {
    messages.push(
      `Die Kurve soll den ganzen Bereich von x = ${fmt(d0)} bis x = ${fmt(d1)} abdecken (bisher ${Math.round(coverage * 100)} %).`,
    )
  }
  const sorted = cdSortCurve(clean)
  const margin = (1 - spec.coverage) * width + spec.xTolerance * width
  let checkpoints: CdCheckpoint[] = []
  if (spec.target && !backwards) {
    const tol = cdEffectiveTolerance(spec.tolerance, spec.y)
    checkpoints = cdCheckpointResults(spec.target, sorted, cdCheckpointXs(spec.domain, spec.checkpoints, spec.keyXs), tol, spec.xTolerance * width, margin)
    const bad = checkpoints.filter((c) => !c.ok && c.drawn !== null)
    if (bad.length > 0) {
      const list = bad.slice(0, 3).map((c) => fmt(round6(c.x))).join(', ')
      messages.push(`Bei x = ${list}${bad.length > 3 ? ' u. a.' : ''} liegt deine Kurve zu weit von der Sollkurve entfernt.`)
    }
  }
  const features: CdFeatureResult[] = spec.features.map((f) => {
    const ok = !backwards && evaluateFeature(f, sorted, spec, margin)
    return { feature: f, ok, message: f.message ?? featureDefaultMessage(f, spec) }
  })
  if (!backwards) for (const fr of features) if (!fr.ok) messages.push(fr.message)
  const ok = !backwards && covered && checkpoints.every((c) => c.ok) && features.every((f) => f.ok)
  return { ok, touched, coverage, backwards, checkpoints, features, messages }
}

/** Boolean check used by the task. */
export const cdMatches = (spec: CdSpec, curve: ReadonlyArray<CdPoint> | undefined): boolean => cdEvaluate(spec, curve).ok

/** Misses of a drawn curve against reference samples for the feedback marks (a dense grid of checkpoints). */
export const cdMissMarks = (
  reference: ReadonlyArray<CdPoint>,
  curve: ReadonlyArray<CdPoint>,
  y: CdAxis,
  tolerance: CdTolerance,
  domain: readonly [number, number],
  xTolerance = CD_DEFAULT_X_TOLERANCE,
  n = 41,
): Array<{ x: number; y: number; target: number }> => {
  const width = domain[1] - domain[0]
  const tol = cdEffectiveTolerance(tolerance, y)
  const xs = cdCheckpointXs(domain, n)
  return cdCheckpointResults(reference, curve, xs, tol, xTolerance * width, 0.1 * width)
    .filter((c) => !c.ok && c.drawn !== null)
    .map((c) => ({ x: c.x, y: c.drawn as number, target: c.target }))
}

// ---------------------------------------------------------------------------
// Building and validating a spec
// ---------------------------------------------------------------------------

export interface CdSpecInput {
  xAxis: CdAxis
  yAxis: CdAxis
  domain?: [number, number]
  target?: CdCurveSpec
  /** Sample curve for qualitative tasks (answer key and tests); not needed with a target. */
  sample?: CdPoint[]
  tolerance?: CdTolerance
  xTolerance?: number
  checkpoints?: number
  keyXs?: number[]
  coverage?: number
  backTolerance?: number
  features?: CdFeature[]
}

const fail = (msg: string): never => {
  throw new Error(`curveDrawTask: ${msg}`)
}

/** Axis rules; throws a descriptive error. */
export const cdValidateAxis = (axis: CdAxis, name: string): void => {
  if (!axis || ![axis.min, axis.max, axis.step].every(Number.isFinite)) fail(`${name} needs numeric min, max and step`)
  if (!(axis.max > axis.min)) fail(`${name}: max must be greater than min`)
  if (!(axis.step > 0)) fail(`${name}: step must be greater than 0`)
  const steps = (axis.max - axis.min) / axis.step
  if (Math.abs(steps - Math.round(steps)) > 1e-6) fail(`${name}: (max - min) must be a multiple of step`)
  if (Math.round(steps) < CD_MIN_STEPS || Math.round(steps) > CD_MAX_STEPS) fail(`${name}: (max - min) / step must be ${CD_MIN_STEPS}..${CD_MAX_STEPS}`)
  if ((axis.label ?? '').length > CD_MAX_AXIS_LABEL_CHARS) fail(`${name}: label has at most ${CD_MAX_AXIS_LABEL_CHARS} characters`)
}

/** Validates the background (given points / curves) against the axes; throws. */
export const cdValidateBackground = (bg: CdBackground | undefined, x: CdAxis, y: CdAxis): void => {
  for (const p of bg?.points ?? []) {
    if (![p.x, p.y].every(Number.isFinite) || p.x < x.min || p.x > x.max || p.y < y.min || p.y > y.max) fail('a given point lies outside the axes')
    if ((p.label ?? '').length > CD_MAX_POINT_LABEL_CHARS) fail(`point label has at most ${CD_MAX_POINT_LABEL_CHARS} characters`)
  }
  for (const c of bg?.curves ?? []) {
    if (!Array.isArray(c.points) || c.points.length < 2) fail('a given curve needs at least 2 points')
    for (const [px, py] of c.points) {
      if (![px, py].every(Number.isFinite) || px < x.min || px > x.max || py < y.min || py > y.max) fail('a given curve leaves the axes')
    }
    if ((c.label ?? '').length > CD_MAX_POINT_LABEL_CHARS) fail(`curve label has at most ${CD_MAX_POINT_LABEL_CHARS} characters`)
  }
  for (const e of cdTextExtents(x, y, bg)) if (!cdExtentFits(e)) fail(`text ${JSON.stringify(e.text)} does not fit into the figure`)
}

/** Resolves defaults. Does not validate (see cdValidateSpec). */
export const cdBuildSpec = (input: CdSpecInput): CdSpec => ({
  x: { ...input.xAxis },
  y: { ...input.yAxis },
  domain: input.domain ? [input.domain[0], input.domain[1]] : [input.xAxis.min, input.xAxis.max],
  ...(input.target ? { target: input.target.points.map((p) => [p[0], p[1]] as CdPoint) } : {}),
  tolerance: { ...(input.tolerance ?? {}) },
  xTolerance: input.xTolerance ?? CD_DEFAULT_X_TOLERANCE,
  checkpoints: input.checkpoints ?? CD_DEFAULT_CHECKPOINTS,
  keyXs: [...(input.keyXs ?? [])],
  coverage: input.coverage ?? CD_DEFAULT_COVERAGE,
  backTolerance: input.backTolerance ?? CD_DEFAULT_BACK_TOLERANCE,
  features: (input.features ?? []).map((f) => ({ ...f })) as CdFeature[],
})

/**
 * Full validation of the task input; throws a descriptive error. Also proves that the sample curve passes,
 * that an untouched widget fails and that a flat line through the middle does not pass (tolerance not too wide).
 */
export const cdValidateSpec = (spec: CdSpec, sample: ReadonlyArray<CdPoint>): void => {
  cdValidateAxis(spec.x, 'xAxis')
  cdValidateAxis(spec.y, 'yAxis')
  const [d0, d1] = spec.domain
  if (![d0, d1].every(Number.isFinite) || !(d1 > d0) || d0 < spec.x.min - 1e-9 || d1 > spec.x.max + 1e-9) fail('domain must lie inside the x axis')
  if (!(spec.coverage > 0 && spec.coverage <= 1)) fail('coverage must be in (0, 1]')
  if (!(spec.xTolerance >= 0 && spec.xTolerance <= 0.2)) fail('xTolerance must be between 0 and 0.2')
  if (!(spec.backTolerance >= 0 && spec.backTolerance <= 0.1)) fail('backTolerance must be between 0 and 0.1')
  if (!Number.isInteger(spec.checkpoints) || spec.checkpoints < 3 || spec.checkpoints > 60) fail('checkpoints must be a whole number 3..60')
  const tolValues = [spec.tolerance.abs, spec.tolerance.rel].filter((v) => v !== undefined) as number[]
  if (tolValues.some((v) => !Number.isFinite(v) || v <= 0)) fail('tolerance values must be greater than 0')
  if (!spec.target && spec.features.length === 0) fail('give a target curve or at least one feature')
  if (spec.target) {
    if (spec.target.length < 2) fail('target needs at least 2 sample points')
    spec.target.forEach((p, i) => {
      if (!Array.isArray(p) || ![p[0], p[1]].every(Number.isFinite)) fail(`target point ${i} is not a pair of numbers`)
      if (i > 0 && !(p[0] > spec.target![i - 1]![0])) fail('target x values must be strictly increasing (a function of x)')
      if (p[1] < spec.y.min - 1e-9 || p[1] > spec.y.max + 1e-9) fail(`target point ${i} lies outside the y axis`)
    })
    if (spec.target[0]![0] > d0 + 1e-9 || spec.target[spec.target.length - 1]![0] < d1 - 1e-9) fail('target must span the whole domain')
    if (cdEffectiveTolerance(spec.tolerance, spec.y) > 0.3 * cdYRange(spec)) fail('tolerance is wider than 30 % of the y axis')
  }
  for (const f of spec.features) {
    if (f.type === 'monotonic' && !(f.to > f.from)) fail('monotonic: to must be greater than from')
    if (f.type === 'flat' && !(f.to > f.from)) fail('flat: to must be greater than from')
    if ((f.type === 'maximum' || f.type === 'minimum') && !(f.tol > 0)) fail(`${f.type}: tol must be greater than 0`)
    if (f.type === 'extremaCount' && !(Number.isInteger(f.count) && f.count >= 0 && f.count <= 6)) fail('extremaCount: count must be 0..6')
    if (f.type === 'approaches' && !(f.tol > 0)) fail('approaches: tol must be greater than 0')
  }
  const cleaned = cdCleanCurve(sample)
  if (cleaned.length < 2) fail('sample curve needs at least 2 points')
  for (const [px, py] of cleaned) {
    if (px < spec.x.min - 1e-9 || px > spec.x.max + 1e-9 || py < spec.y.min - 1e-9 || py > spec.y.max + 1e-9) fail('sample curve leaves the axes')
  }
  const own = cdEvaluate(spec, cleaned)
  if (!own.ok) fail(`the sample curve does not pass its own check: ${own.messages.join(' ')}`)
  if (cdEvaluate(spec, []).ok) fail('an untouched widget must not pass')
  const ys = cleaned.map((p) => p[1])
  const mid = (Math.min(...ys) + Math.max(...ys)) / 2
  const flat: CdPoint[] = [[d0, mid], [d1, mid]]
  if (cdEvaluate(spec, flat).ok) fail('a flat line already passes (tolerance too wide or features too weak)')
  const diag: CdPoint[] = [[d0, ys[0]!], [d1, ys[ys.length - 1]!]]
  if (spec.target && !spec.features.length && cdEvaluate(spec, diag).ok) fail('a straight line between the end points already passes')
}

// ---------------------------------------------------------------------------
// Print
// ---------------------------------------------------------------------------

const esc = (s: string): string => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** SVG markup of the frame (grid, ticks, numbers, axis titles, given points and curves); shared by print and tests. */
export const cdFrameSvgParts = (x: CdAxis, y: CdAxis, bg?: CdBackground): string[] => {
  const out: string[] = []
  const labelledX = new Set(cdLabelledTicks(x))
  const labelledY = new Set(cdLabelledTicks(y))
  for (const v of cdTickValues(x)) {
    const sx = cdXToSvg(v, x)
    out.push(`<line x1="${sx}" y1="${CD_Y_TOP}" x2="${sx}" y2="${CD_Y_BASE}" stroke="${v === x.min ? '#0f172a' : '#cbd5e1'}" stroke-width="${v === x.min ? 2 : 1}"/>`)
    if (labelledX.has(v)) out.push(`<text x="${sx}" y="${CD_TICK_X_Y}" text-anchor="middle" font-size="${CD_TICK_FONT}" fill="#0f172a">${esc(cdFormatNumber(v))}</text>`)
  }
  for (const v of cdTickValues(y)) {
    const sy = cdYToSvg(v, y)
    out.push(`<line x1="${CD_X0}" y1="${sy}" x2="${CD_X1}" y2="${sy}" stroke="${v === y.min ? '#0f172a' : '#cbd5e1'}" stroke-width="${v === y.min ? 2 : 1}"/>`)
    if (labelledY.has(v)) out.push(`<text x="${CD_TICK_Y_X}" y="${sy + 4}" text-anchor="end" font-size="${CD_TICK_FONT}" fill="#0f172a">${esc(cdFormatNumber(v))}</text>`)
  }
  if (x.label) out.push(`<text x="${CD_X_TITLE_X}" y="${CD_X_TITLE_Y}" text-anchor="end" font-size="${CD_AXIS_FONT}" fill="#0f172a">${esc(x.label)}</text>`)
  if (y.label) out.push(`<text x="${CD_Y_TITLE_X}" y="${CD_Y_TITLE_Y}" font-size="${CD_AXIS_FONT}" fill="#0f172a">${esc(y.label)}</text>`)
  for (const c of bg?.curves ?? []) {
    out.push(
      `<polyline points="${cdPolylinePoints(c.points, x, y)}" fill="none" stroke="#64748b" stroke-width="2"${c.dashed ? ' stroke-dasharray="6 4"' : ''}/>`,
    )
    if (c.label && c.points.length > 0) {
      const last = c.points[c.points.length - 1]!
      out.push(`<text x="${cdLabelAnchorX(cdXToSvg(last[0], x), c.label)}" y="${cdYToSvg(last[1], y) - 8}" font-size="${CD_POINT_FONT}" fill="#334155">${esc(c.label)}</text>`)
    }
  }
  for (const p of bg?.points ?? []) {
    out.push(`<circle cx="${cdXToSvg(p.x, x)}" cy="${cdYToSvg(p.y, y)}" r="${CD_ANCHOR_R - 1}" fill="#0f172a"/>`)
    for (const e of cdPointLabelExtent(p, x, y)) {
      out.push(`<text x="${e.x}" y="${e.y}" font-size="${CD_POINT_FONT}" fill="#334155">${esc(e.text)}</text>`)
    }
  }
  return out
}

/** Empty coordinate system for the worksheet: the curve is drawn by hand. */
export const curveDrawPrintSvg = (x: CdAxis, y: CdAxis, bg?: CdBackground): string =>
  `<svg width="${CD_VIEWBOX_W}" height="${CD_VIEWBOX_H}" viewBox="0 0 ${CD_VIEWBOX_W} ${CD_VIEWBOX_H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Leeres Koordinatensystem zum Zeichnen der Kurve">${cdFrameSvgParts(x, y, bg).join('')}</svg>`

// ---------------------------------------------------------------------------
// Authoring: "x = y" lines and feature lines
// ---------------------------------------------------------------------------

const num = (s: string): number => Number(s.trim().replace(',', '.'))

/** "0 = 80" per line (also ";" separated, ":" or "|" instead of "=") into target points. NaN entries show up as invalid. */
export const cdParsePointLines = (raw: string): CdPoint[] =>
  raw
    .split(/\n|;/)
    .map((l) => l.trim())
    .filter(Boolean)
    .map((l) => {
      const parts = l.split(/[=:|]/)
      return [num(parts[0] ?? ''), num(parts[1] ?? '')] as CdPoint
    })

/**
 * One feature per line, German keywords:
 * "steigend 0-40", "fallend 60-100", "maximum 50 +-5" (optionally "Wert 10"), "minimum 20 +-3", "hochpunkte 1", "tiefpunkte 0",
 * "durch 0 | 0", "start 80", "ende 24 +-3", "naehert 24 +-2" (optionally "ab 20"), "waagerecht 7-13".
 * Returns null for a line that is not understood.
 */
export const cdParseFeatureLine = (line: string): CdFeature | null => {
  const s = line.trim().toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/[–—]/g, '-').replace(/±/g, '+-').replace(/ß/g, 'ss')
  const mt = /^([a-z]+)\s*(.*)$/.exec(s)
  if (!mt) return null
  const key = mt[1]!
  const rest = mt[2]!.trim()
  const numberRe = '(-?\\d+(?:[.,]\\d+)?)'
  const interval = new RegExp(`^${numberRe}\\s*(?:-|bis)\\s*${numberRe}$`).exec(rest.replace(/(\d)\s*-\s*(-?\d)/, '$1-$2'))
  const pm = new RegExp(`^${numberRe}(?:\\s*\\+-\\s*${numberRe})?(?:\\s*wert\\s*${numberRe})?$`).exec(rest)
  const ok = (...v: number[]): boolean => v.every(Number.isFinite)
  if (key === 'steigend' || key === 'fallend') {
    if (!interval) return null
    const from = num(interval[1]!)
    const to = num(interval[2]!)
    return ok(from, to) ? { type: 'monotonic', dir: key === 'steigend' ? 'increasing' : 'decreasing', from, to } : null
  }
  if (key === 'waagerecht') {
    if (!interval) return null
    const from = num(interval[1]!)
    const to = num(interval[2]!)
    return ok(from, to) ? { type: 'flat', from, to } : null
  }
  if (key === 'maximum' || key === 'minimum') {
    if (!pm || pm[2] === undefined) return null
    const x = num(pm[1]!)
    const tol = num(pm[2])
    const value = pm[3] !== undefined ? num(pm[3]) : undefined
    return ok(x, tol) && (value === undefined || ok(value)) ? { type: key, x, tol, ...(value !== undefined ? { value } : {}) } : null
  }
  if (key === 'hochpunkte' || key === 'tiefpunkte') {
    const count = num(rest)
    return Number.isInteger(count) ? { type: 'extremaCount', kind: key === 'hochpunkte' ? 'max' : 'min', count } : null
  }
  if (key === 'durch') {
    const parts = rest.split(/[|;]/)
    if (parts.length !== 2) return null
    const x = num(parts[0]!)
    const y = num(parts[1]!)
    return ok(x, y) ? { type: 'passesThrough', x, y } : null
  }
  if (key === 'start' || key === 'ende') {
    if (!pm) return null
    const y = num(pm[1]!)
    const tol = pm[2] !== undefined ? num(pm[2]) : undefined
    if (!ok(y) || (tol !== undefined && !ok(tol))) return null
    return { type: key === 'start' ? 'startsAt' : 'endsAt', y, ...(tol !== undefined ? { tol } : {}) }
  }
  if (key === 'naehert') {
    const m2 = new RegExp(`^${numberRe}\\s*\\+-\\s*${numberRe}(?:\\s*ab\\s*${numberRe})?$`).exec(rest)
    if (!m2) return null
    const y = num(m2[1]!)
    const tol = num(m2[2]!)
    const from = m2[3] !== undefined ? num(m2[3]) : undefined
    return ok(y, tol) && (from === undefined || ok(from)) ? { type: 'approaches', y, tol, ...(from !== undefined ? { from } : {}) } : null
  }
  return null
}

// ---------------------------------------------------------------------------
// Protocol text
// ---------------------------------------------------------------------------

/** Short text of a drawn curve for the exam protocol: its x range and a few (x | y) values; "—" when untouched. */
export const cdCurveSummary = (curve: ReadonlyArray<CdPoint> | undefined, mode?: 'draw' | 'points', anchorCount = 0): string => {
  const clean = cdSortCurve(cdCleanCurve(curve))
  if (clean.length === 0) return '—'
  const lo = clean[0]![0]
  const hi = clean[clean.length - 1]![0]
  const r2 = (v: number): number => Math.round(v * 100) / 100
  const xs = hi - lo < 1e-9 ? [lo] : Array.from({ length: 5 }, (_, i) => lo + ((hi - lo) * i) / 4)
  const values = xs.map((x) => `(${cdFormatNumber(r2(x))} | ${cdFormatNumber(r2(cdValueAt(clean, x) ?? 0))})`).join(', ')
  const how = mode === 'points' ? `Punkte${anchorCount ? ` (${anchorCount})` : ''}` : 'freihand'
  return `Kurve ${how}, x von ${cdFormatNumber(r2(lo))} bis ${cdFormatNumber(r2(hi))}: ${values}`
}
