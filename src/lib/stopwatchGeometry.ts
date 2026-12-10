/**
 * Geometry and pure logic for the stopwatch widget (Stopwatch component).
 * All lengths are SVG units (viewBox), never screen pixels. Angles on the dial are
 * clock angles: degrees from 12 o'clock, clockwise.
 *
 * Two drawings share this module with the component and the print SVG:
 *   - the dial (large 0..60 s face, small 0..30 min sub-dial): `swDialLayout`, `swDialBodyPrims`, `swHandPrims`
 *   - the process animation of the measure mode (move / fall / pendulum / signal): `swAnimationPrims`
 */
import { roundTo } from './num'

export type StopwatchMode = 'read' | 'set' | 'measure'
export const STOPWATCH_MODES: StopwatchMode[] = ['read', 'set', 'measure']

/** Smallest division of the second dial in seconds (1/5 s or 1/10 s). */
export type StopwatchResolution = 0.1 | 0.2
export const STOPWATCH_RESOLUTIONS: StopwatchResolution[] = [0.2, 0.1]
export const STOPWATCH_DEFAULT_RESOLUTION: StopwatchResolution = 0.2

/** The minute sub-dial runs 0..30 min; times are < 30 min. */
export const STOPWATCH_MAX_SECONDS = 1800
export const STOPWATCH_DEFAULT_MEASURE_TOLERANCE = 0.3
export const STOPWATCH_MIN_DURATION = 1.5
export const STOPWATCH_MAX_DURATION = 120
export const STOPWATCH_MAX_PERIODS = 20
export const STOPWATCH_MAX_LABEL = 12
export const STOPWATCH_MAX_DISTANCE_LABEL = 14

const EPS = 1e-9

export interface Point {
  x: number
  y: number
}

// ---------------------------------------------------------------- dial constants (shared with the component)

export const SW_VIEWBOX = { w: 400, h: 420 } as const
export const SW_CENTER: Point = { x: 200, y: 215 }
export const SW_R_CASE = 178
export const SW_R_FACE = 168
/** Outer end of all ticks. */
export const SW_R_TICK = 156
export const SW_TICK_FIVE = 18
export const SW_TICK_SECOND = 12
export const SW_TICK_MINOR: Record<StopwatchResolution, number> = { 0.2: 5, 0.1: 4 }
export const SW_LABEL_R = 124
export const SW_LABEL_SIZE = 20
export const SW_SECOND_LEN = 148
export const SW_SECOND_TAIL = 30
export const SW_HUB_R = 9
export const SW_CROWN = { x: 188, y: 14, w: 24, h: 26 } as const

export const SW_SUB_CENTER: Point = { x: 200, y: 160 }
export const SW_SUB_R = 40
export const SW_SUB_TICK = 5
export const SW_SUB_TICK_FIVE = 8
export const SW_SUB_LABEL_R = 24
export const SW_SUB_LABEL_SIZE = 11
export const SW_MINUTE_LEN = 30
export const SW_MINUTE_TAIL = 6
export const SW_NAME_SIZE = 14

/** Invisible hit circle around a draggable hand tip, SVG units (>= 22). */
export const SW_HIT_RADIUS = 24
export const SW_HANDLE_RADIUS = 9

// ---------------------------------------------------------------- primitives

export type SwRole =
  | 'case'
  | 'face'
  | 'subface'
  | 'crown'
  | 'hand'
  | 'minuteHand'
  | 'hub'
  | 'ground'
  | 'mark'
  | 'markLabel'
  | 'dim'
  | 'dimLabel'
  | 'body'
  | 'wheel'
  | 'ball'
  | 'spoke'
  | 'incline'
  | 'string'
  | 'pivot'
  | 'ghost'
  | 'lampOff'
  | 'lampOn'
  | 'ray'
  | 'speaker'
  | 'sound'
  | 'caption'

export type SwPrim =
  | { t: 'rect'; role: SwRole; x: number; y: number; w: number; h: number; rx: number }
  | { t: 'path'; role: SwRole; d: string }
  | { t: 'line'; role: SwRole; x1: number; y1: number; x2: number; y2: number }
  | { t: 'circle'; role: SwRole; cx: number; cy: number; r: number }
  | { t: 'text'; role: SwRole; x: number; y: number; text: string; size: number; anchor: 'start' | 'middle' | 'end' }

const r2 = (v: number): number => Math.round(v * 100) / 100

/** Point at clock angle `deg` (0 = 12 o'clock, clockwise) and radius `r` around `c`. */
export const swPoint = (c: Point, r: number, deg: number): Point => {
  const a = (deg * Math.PI) / 180
  return { x: r2(c.x + r * Math.sin(a)), y: r2(c.y - r * Math.cos(a)) }
}

/** Clock angle in [0, 360) of the pointer position around `c`. */
export const swAngleOf = (c: Point, p: Point): number => {
  const deg = (Math.atan2(p.x - c.x, -(p.y - c.y)) * 180) / Math.PI
  return ((deg % 360) + 360) % 360
}

/** Shortest signed angular difference b - a in (-180, 180]. */
export const swAngleDiff = (a: number, b: number): number => {
  let d = (b - a) % 360
  if (d > 180) d -= 360
  if (d <= -180) d += 360
  return d
}

// ---------------------------------------------------------------- time <-> hands

/** Split a total time into whole minutes and the seconds part (0 <= seconds < 60). */
export const swSplit = (total: number): { minutes: number; seconds: number } => {
  const t = Math.max(0, total)
  let minutes = Math.floor(t / 60 + EPS)
  let seconds = roundTo(t - minutes * 60, 6)
  if (seconds >= 60 - EPS) {
    minutes += 1
    seconds = 0
  }
  return { minutes, seconds }
}

export const swCompose = (minutes: number, seconds: number): number => roundTo(minutes * 60 + seconds, 6)

/** Second hand angle (continuous). */
export const swSecondAngle = (total: number): number => (swSplit(total).seconds / 60) * 360

/** Minute hand angle on the 0..30 min sub-dial (continuous, like a real stopwatch). */
export const swMinuteAngle = (total: number): number => ((Math.max(0, total) / 60) % 30) * 12

/** Snap seconds to the resolution and wrap into [0, 60). */
export const swSnapSeconds = (res: StopwatchResolution, s: number): number => {
  const k = Math.round(s / res)
  const wrapped = ((k % Math.round(60 / res)) + Math.round(60 / res)) % Math.round(60 / res)
  return roundTo(wrapped * res, 6)
}

/** Seconds (snapped) under a pointer angle, keeping the grab offset (degrees). */
export const swSecondsFromAngle = (res: StopwatchResolution, deg: number, offsetDeg = 0): number =>
  swSnapSeconds(res, (((deg - offsetDeg) % 360) + 360) % 360 / 6)

/** Whole minutes (0..29) under a pointer angle on the sub-dial, keeping the grab offset. */
export const swMinutesFromAngle = (deg: number, offsetDeg = 0): number => {
  const m = Math.round(((((deg - offsetDeg) % 360) + 360) % 360) / 12)
  return m % 30
}

/** Keyboard on the second-hand handle; returns the new seconds part or null. */
export const swKeySeconds = (res: StopwatchResolution, key: string, current: number): number | null => {
  switch (key) {
    case 'ArrowRight':
    case 'ArrowUp':
      return swSnapSeconds(res, current + res)
    case 'ArrowLeft':
    case 'ArrowDown':
      return swSnapSeconds(res, current - res)
    case 'PageUp':
      return swSnapSeconds(res, current + 5)
    case 'PageDown':
      return swSnapSeconds(res, current - 5)
    case 'Home':
      return 0
    case 'End':
      return swSnapSeconds(res, 60 - res)
    default:
      return null
  }
}

/** Keyboard on the minute-hand handle; returns the new whole minutes (0..29) or null. */
export const swKeyMinutes = (key: string, current: number): number | null => {
  const wrap = (m: number) => ((m % 30) + 30) % 30
  switch (key) {
    case 'ArrowRight':
    case 'ArrowUp':
      return wrap(current + 1)
    case 'ArrowLeft':
    case 'ArrowDown':
      return wrap(current - 1)
    case 'PageUp':
      return wrap(current + 5)
    case 'PageDown':
      return wrap(current - 5)
    case 'Home':
      return 0
    case 'End':
      return 29
    default:
      return null
  }
}

// ---------------------------------------------------------------- number formatting

/** "12,34" (two decimals, German comma). */
export const swFormatSeconds = (s: number, places = 2): string => (Math.round(s * 10 ** places) / 10 ** places).toFixed(places).replace('.', ',')

/** Digital readout "mm:ss,cc" (0,01 s). */
export const swFormatDigital = (total: number): string => {
  const cs = Math.round(Math.max(0, total) * 100)
  const m = Math.floor(cs / 6000)
  const rest = cs - m * 6000
  const s = Math.floor(rest / 100)
  const c = rest - s * 100
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')},${String(c).padStart(2, '0')}`
}

/** Short German reading of a time: "12,4 s" or "1 min 35,3 s". */
export const swFormatReading = (total: number): string => {
  const { minutes, seconds } = swSplit(total)
  const s = String(roundTo(seconds, 3)).replace('.', ',')
  return minutes > 0 ? `${minutes} min ${s} s` : `${s} s`
}

// ---------------------------------------------------------------- dial layout

export interface SwText {
  text: string
  x: number
  y: number
  size: number
  anchor: 'start' | 'middle' | 'end'
  kind: 'sec' | 'min' | 'name'
}

export interface SwDialLayout {
  ticksMinor: string
  ticksSecond: string
  ticksFive: string
  subTicks: string
  subTicksFive: string
  labels: SwText[]
}

const seg = (c: Point, rOut: number, rIn: number, deg: number): string => {
  const a = swPoint(c, rOut, deg)
  const b = swPoint(c, rIn, deg)
  return `M${a.x} ${a.y}L${b.x} ${b.y}`
}

export const swDialLayout = (res: StopwatchResolution): SwDialLayout => {
  const n = Math.round(60 / res)
  let minor = ''
  let second = ''
  let five = ''
  for (let k = 0; k < n; k++) {
    const t = k * res
    const deg = (t / 60) * 360
    const isSecond = Math.abs(t - Math.round(t)) < 1e-6
    if (isSecond && Math.round(t) % 5 === 0) five += seg(SW_CENTER, SW_R_TICK, SW_R_TICK - SW_TICK_FIVE, deg)
    else if (isSecond) second += seg(SW_CENTER, SW_R_TICK, SW_R_TICK - SW_TICK_SECOND, deg)
    else minor += seg(SW_CENTER, SW_R_TICK, SW_R_TICK - SW_TICK_MINOR[res], deg)
  }
  let sub = ''
  let subFive = ''
  for (let m = 0; m < 30; m++) {
    if (m % 5 === 0) subFive += seg(SW_SUB_CENTER, SW_SUB_R - 2, SW_SUB_R - 2 - SW_SUB_TICK_FIVE, m * 12)
    else sub += seg(SW_SUB_CENTER, SW_SUB_R - 2, SW_SUB_R - 2 - SW_SUB_TICK, m * 12)
  }
  const labels: SwText[] = []
  for (let s = 5; s <= 60; s += 5) {
    const p = swPoint(SW_CENTER, SW_LABEL_R, (s % 60) * 6)
    labels.push({ text: String(s), x: p.x, y: p.y, size: SW_LABEL_SIZE, anchor: 'middle', kind: 'sec' })
  }
  for (let m = 5; m <= 30; m += 5) {
    const p = swPoint(SW_SUB_CENTER, SW_SUB_LABEL_R, (m % 30) * 12)
    labels.push({ text: String(m), x: p.x, y: p.y, size: SW_SUB_LABEL_SIZE, anchor: 'middle', kind: 'min' })
  }
  labels.push({ text: 'Stoppuhr', x: SW_CENTER.x, y: 305, size: SW_NAME_SIZE, anchor: 'middle', kind: 'name' })
  return { ticksMinor: minor, ticksSecond: second, ticksFive: five, subTicks: sub, subTicksFive: subFive, labels }
}

export const swDialBodyPrims = (): SwPrim[] => [
  { t: 'rect', role: 'crown', x: SW_CROWN.x, y: SW_CROWN.y, w: SW_CROWN.w, h: SW_CROWN.h, rx: 4 },
  { t: 'circle', role: 'case', cx: SW_CENTER.x, cy: SW_CENTER.y, r: SW_R_CASE },
  { t: 'circle', role: 'face', cx: SW_CENTER.x, cy: SW_CENTER.y, r: SW_R_FACE },
  { t: 'circle', role: 'subface', cx: SW_SUB_CENTER.x, cy: SW_SUB_CENTER.y, r: SW_SUB_R },
]

export interface SwHands {
  second: { tail: Point; tip: Point }
  minute: { tail: Point; tip: Point }
}

/** Hand end points for a total time (second hand continuous in `secondTotal`, minute hand continuous). */
export const swHands = (total: number): SwHands => {
  const sa = swSecondAngle(total)
  const ma = swMinuteAngle(total)
  return {
    second: { tail: swPoint(SW_CENTER, -SW_SECOND_TAIL, sa), tip: swPoint(SW_CENTER, SW_SECOND_LEN, sa) },
    minute: { tail: swPoint(SW_SUB_CENTER, -SW_MINUTE_TAIL, ma), tip: swPoint(SW_SUB_CENTER, SW_MINUTE_LEN, ma) },
  }
}

/** Hands as drawing primitives. `minuteAngleTotal` lets the set mode show whole minutes. */
export const swHandPrims = (total: number, minuteTotal: number = total): SwPrim[] => {
  const h = swHands(total)
  const m = swHands(minuteTotal).minute
  return [
    { t: 'line', role: 'minuteHand', x1: m.tail.x, y1: m.tail.y, x2: m.tip.x, y2: m.tip.y },
    { t: 'line', role: 'hand', x1: h.second.tail.x, y1: h.second.tail.y, x2: h.second.tip.x, y2: h.second.tip.y },
    { t: 'circle', role: 'hub', cx: SW_CENTER.x, cy: SW_CENTER.y, r: SW_HUB_R },
  ]
}

/** Position of the draggable handle (tip) of the second hand / minute hand. */
export const swSecondHandle = (seconds: number): Point => swPoint(SW_CENTER, SW_SECOND_LEN, (seconds / 60) * 360)
export const swMinuteHandle = (minutes: number): Point => swPoint(SW_SUB_CENTER, SW_MINUTE_LEN, minutes * 12)

/** Grab offset (degrees) between the pointer and the hand when a drag starts. */
export const swGrabOffset = (centre: Point, p: Point, handDeg: number): number => swAngleDiff(handDeg, swAngleOf(centre, p))

// ---------------------------------------------------------------- process animation (measure mode)

export type StopwatchAnimationKind = 'move' | 'fall' | 'pendulum' | 'signal'
export const STOPWATCH_ANIMATION_KINDS: StopwatchAnimationKind[] = ['move', 'fall', 'pendulum', 'signal']

export interface StopwatchAnimation {
  kind: StopwatchAnimationKind
  /** move / fall: label of the distance, e.g. "20 m" (the given quantity, never the time). */
  distanceLabel?: string
  /** fall: a ball rolling down an incline instead of falling freely. */
  rolling?: boolean
  /** pendulum: the process lasts this many full periods (the learner times all of them). */
  periods?: number
  /** signal: captions under the lamp and the sound marker (default "Lichtblitz" / "Knall"). */
  labels?: [string, string]
}

export const SW_ANIM_VIEWBOX = { w: 480, h: 170 } as const
export const SW_ANIM_GROUND_Y = 138
export const SW_ANIM_TEXT_SIZE = 13
export const SW_ANIM_PAUSE = 1.5
export const SW_ANIM_FLASH = 0.4
export const SW_ANIM_PENDULUM_AMP = 0.45
export const SW_ANIM_DEFAULT_LABELS: [string, string] = ['Lichtblitz', 'Knall']

export type SwAnimPhase = 'idle' | 'playing' | 'done'
export interface SwAnimState {
  phase: SwAnimPhase
  /** Process time in seconds, 0..duration. */
  t: number
}

/**
 * Where the process is `elapsed` seconds after its start (null = never started).
 * With `loop` it restarts after a short pause (phase "done" during the pause).
 */
export const swAnimState = (elapsed: number | null, duration: number, loop: boolean): SwAnimState => {
  if (elapsed === null || elapsed < 0) return { phase: 'idle', t: 0 }
  if (loop) {
    const local = elapsed % (duration + SW_ANIM_PAUSE)
    return local < duration ? { phase: 'playing', t: local } : { phase: 'done', t: duration }
  }
  return elapsed < duration ? { phase: 'playing', t: elapsed } : { phase: 'done', t: duration }
}

const MOVE_A = 70
const MOVE_B = 410
const FALL_X = 240
const FALL_Y0 = 30
const FALL_Y1 = 126
const BALL_R = 9
const INCLINE = { x0: 50, y0: 40, x1: 430, y1: 130 }
const PEND_PIVOT: Point = { x: 240, y: 18 }
const PEND_LEN = 110
const PEND_R = 12
const LAMP: Point = { x: 70, y: 80 }
const SPEAKER: Point = { x: 410, y: 80 }

const text = (role: SwRole, x: number, y: number, t: string, anchor: 'start' | 'middle' | 'end' = 'middle'): SwPrim => ({
  t: 'text',
  role,
  x,
  y,
  text: t,
  size: SW_ANIM_TEXT_SIZE,
  anchor,
})

export const swInclineGeometry = () => {
  const dx = INCLINE.x1 - INCLINE.x0
  const dy = INCLINE.y1 - INCLINE.y0
  const len = Math.hypot(dx, dy)
  const d = { x: dx / len, y: dy / len }
  const n = { x: d.y, y: -d.x }
  return { len, d, n, s0: 40, s1: len - 40 }
}

/** Ball centre on the incline for the path fraction q in 0..1. */
const inclinePoint = (q: number): Point => {
  const g = swInclineGeometry()
  const s = g.s0 + (g.s1 - g.s0) * q
  return { x: r2(INCLINE.x0 + g.d.x * s + g.n.x * BALL_R), y: r2(INCLINE.y0 + g.d.y * s + g.n.y * BALL_R) }
}

/** Position of the moving object (x for move, y for fall, bob for pendulum) for a process time. Exposed for tests. */
export const swAnimPosition = (anim: StopwatchAnimation, duration: number, t: number): Point => {
  const p = duration > 0 ? Math.min(1, Math.max(0, t / duration)) : 0
  switch (anim.kind) {
    case 'move':
      return { x: r2(MOVE_A + (MOVE_B - MOVE_A) * p), y: SW_ANIM_GROUND_Y }
    case 'fall':
      if (anim.rolling) return inclinePoint(p * p)
      return { x: FALL_X, y: r2(FALL_Y0 + (FALL_Y1 - FALL_Y0) * p * p) }
    case 'pendulum': {
      const periods = anim.periods ?? 1
      const theta = SW_ANIM_PENDULUM_AMP * Math.cos(2 * Math.PI * periods * p)
      return { x: r2(PEND_PIVOT.x + PEND_LEN * Math.sin(theta)), y: r2(PEND_PIVOT.y + PEND_LEN * Math.cos(theta)) }
    }
    default:
      return { x: 0, y: 0 }
  }
}

/** Drawing of the process in the given state. `state.t` is clamped to 0..duration. */
export const swAnimationPrims = (anim: StopwatchAnimation, duration: number, state: SwAnimState): SwPrim[] => {
  const out: SwPrim[] = []
  const t = Math.min(duration, Math.max(0, state.t))
  const g = SW_ANIM_GROUND_Y
  switch (anim.kind) {
    case 'move': {
      const pos = swAnimPosition(anim, duration, t)
      out.push({ t: 'line', role: 'ground', x1: 20, y1: g, x2: 460, y2: g })
      for (const x of [MOVE_A, MOVE_B]) out.push({ t: 'line', role: 'mark', x1: x, y1: 104, x2: x, y2: g + 8 })
      out.push({ t: 'line', role: 'dim', x1: MOVE_A, y1: 92, x2: MOVE_B, y2: 92 })
      if (anim.distanceLabel) out.push(text('dimLabel', 240, 78, anim.distanceLabel))
      out.push(text('markLabel', MOVE_A, g + 24, 'Start'), text('markLabel', MOVE_B, g + 24, 'Ziel'))
      out.push(
        { t: 'rect', role: 'body', x: pos.x - 16, y: g - 22, w: 32, h: 16, rx: 3 },
        { t: 'circle', role: 'wheel', cx: pos.x - 9, cy: g - 5, r: 5 },
        { t: 'circle', role: 'wheel', cx: pos.x + 9, cy: g - 5, r: 5 },
      )
      return out
    }
    case 'fall': {
      const pos = swAnimPosition(anim, duration, t)
      if (anim.rolling) {
        const geo = swInclineGeometry()
        const a = inclinePoint(0)
        const b = inclinePoint(1)
        out.push({ t: 'path', role: 'incline', d: `M${INCLINE.x0} ${INCLINE.y0}L${INCLINE.x1} ${INCLINE.y1}L${INCLINE.x0} ${INCLINE.y1}Z` })
        for (const c of [a, b]) {
          out.push({ t: 'line', role: 'mark', x1: r2(c.x - geo.n.x * 14), y1: r2(c.y - geo.n.y * 14), x2: r2(c.x + geo.n.x * 22), y2: r2(c.y + geo.n.y * 22) })
        }
        out.push(text('markLabel', r2(a.x + geo.n.x * 22), r2(a.y + geo.n.y * 22 - 6), 'Start', 'start'))
        out.push(text('markLabel', r2(b.x + geo.n.x * 22), r2(b.y + geo.n.y * 22 - 6), 'Ziel', 'end'))
        const s = geo.s0 + (geo.s1 - geo.s0) * Math.min(1, Math.max(0, t / duration)) ** 2
        const spin = (s / BALL_R) * (180 / Math.PI)
        const tip = swPoint(pos, BALL_R - 1, spin)
        out.push({ t: 'circle', role: 'ball', cx: pos.x, cy: pos.y, r: BALL_R }, { t: 'line', role: 'spoke', x1: pos.x, y1: pos.y, x2: tip.x, y2: tip.y })
        if (anim.distanceLabel) out.push(text('dimLabel', 240, 158, anim.distanceLabel))
        return out
      }
      out.push({ t: 'line', role: 'ground', x1: 20, y1: g, x2: 460, y2: g })
      out.push({ t: 'line', role: 'mark', x1: 190, y1: FALL_Y0, x2: 290, y2: FALL_Y0 }, { t: 'line', role: 'mark', x1: 190, y1: FALL_Y1, x2: 290, y2: FALL_Y1 })
      out.push(text('markLabel', 300, FALL_Y0 + 4, 'Start', 'start'), text('markLabel', 300, FALL_Y1 + 4, 'Ziel', 'start'))
      out.push({ t: 'line', role: 'dim', x1: 170, y1: FALL_Y0, x2: 170, y2: FALL_Y1 })
      if (anim.distanceLabel) out.push(text('dimLabel', 160, 80, anim.distanceLabel, 'end'))
      out.push({ t: 'circle', role: 'ball', cx: pos.x, cy: pos.y, r: BALL_R })
      return out
    }
    case 'pendulum': {
      const pos = swAnimPosition(anim, duration, t)
      const start = swAnimPosition(anim, duration, 0)
      out.push({ t: 'line', role: 'ground', x1: 200, y1: 14, x2: 280, y2: 14 })
      out.push({ t: 'line', role: 'ghost', x1: PEND_PIVOT.x, y1: PEND_PIVOT.y, x2: PEND_PIVOT.x, y2: PEND_PIVOT.y + PEND_LEN + PEND_R + 8 })
      out.push({ t: 'circle', role: 'ghost', cx: start.x, cy: start.y, r: PEND_R })
      out.push(text('markLabel', r2(start.x + PEND_R + 8), start.y + 4, 'Start', 'start'))
      out.push({ t: 'line', role: 'string', x1: PEND_PIVOT.x, y1: PEND_PIVOT.y, x2: pos.x, y2: pos.y })
      out.push({ t: 'circle', role: 'pivot', cx: PEND_PIVOT.x, cy: PEND_PIVOT.y, r: 3 }, { t: 'circle', role: 'ball', cx: pos.x, cy: pos.y, r: PEND_R })
      return out
    }
    case 'signal': {
      const labels = anim.labels ?? SW_ANIM_DEFAULT_LABELS
      const flash = state.phase === 'playing' && t < SW_ANIM_FLASH
      const sound = state.phase === 'done'
      out.push({ t: 'line', role: 'ghost', x1: 110, y1: LAMP.y, x2: 370, y2: SPEAKER.y })
      out.push({ t: 'circle', role: flash ? 'lampOn' : 'lampOff', cx: LAMP.x, cy: LAMP.y, r: 16 })
      if (flash) {
        for (let k = 0; k < 8; k++) {
          const a = swPoint(LAMP, 22, k * 45)
          const b = swPoint(LAMP, 34, k * 45)
          out.push({ t: 'line', role: 'ray', x1: a.x, y1: a.y, x2: b.x, y2: b.y })
        }
      }
      out.push({ t: 'path', role: 'speaker', d: `M${SPEAKER.x - 12} ${SPEAKER.y - 8}L${SPEAKER.x} ${SPEAKER.y - 8}L${SPEAKER.x + 16} ${SPEAKER.y - 22}L${SPEAKER.x + 16} ${SPEAKER.y + 22}L${SPEAKER.x} ${SPEAKER.y + 8}L${SPEAKER.x - 12} ${SPEAKER.y + 8}Z` })
      if (sound) {
        for (const k of [1, 2, 3]) {
          const x = SPEAKER.x + 16 + k * 9
          const h = 8 + k * 7
          out.push({ t: 'path', role: 'sound', d: `M${x} ${SPEAKER.y - h}Q${x + 8} ${SPEAKER.y} ${x} ${SPEAKER.y + h}` })
        }
      }
      out.push(text('caption', LAMP.x, 128, labels[0]), text('caption', SPEAKER.x, 128, labels[1]))
      return out
    }
  }
}

// ---------------------------------------------------------------- validation

export interface StopwatchTaskCheckInput {
  mode: StopwatchMode
  resolution: StopwatchResolution
  /** read / set: the time on the watch in seconds. */
  value?: number
  /** measure: the true duration of the process in seconds. */
  duration?: number
  tolerance: number
  animation?: StopwatchAnimation
}

const isMultiple = (a: number, b: number): boolean => {
  const q = a / b
  return Math.abs(q - Math.round(q)) < 1e-6
}

/** Default accepted deviation: half a division (read / set), reaction time (measure). */
export const swDefaultTolerance = (mode: StopwatchMode, resolution: StopwatchResolution): number =>
  mode === 'measure' ? STOPWATCH_DEFAULT_MEASURE_TOLERANCE : resolution / 2

export const swWithin = (got: number, target: number, tolerance: number): boolean => Math.abs(got - target) <= tolerance + 1e-9

/** Whether a time (in seconds) is the answer needed to dial in with the hands, i.e. needs the minute hand. */
export const swNeedsMinutes = (value: number): boolean => value >= 60 - EPS

export const validateStopwatchTask = (t: StopwatchTaskCheckInput): string[] => {
  const errors: string[] = []
  if (!STOPWATCH_MODES.includes(t.mode)) {
    errors.push('Modus „read“, „set“ oder „measure“ wählen.')
    return errors
  }
  if (!STOPWATCH_RESOLUTIONS.includes(t.resolution)) {
    errors.push('Teilung (resolution) muss 0,2 s oder 0,1 s sein.')
    return errors
  }
  if (t.mode === 'measure') {
    const d = t.duration
    if (d === undefined || !Number.isFinite(d) || d < STOPWATCH_MIN_DURATION || d > STOPWATCH_MAX_DURATION) {
      errors.push(`Dauer muss zwischen ${STOPWATCH_MIN_DURATION} und ${STOPWATCH_MAX_DURATION} s liegen.`)
      return errors
    }
    if (!Number.isFinite(t.tolerance) || t.tolerance < 0.05 || t.tolerance > 1) {
      errors.push('Toleranz muss zwischen 0,05 und 1 s liegen.')
      return errors
    }
    const a = t.animation
    if (!a || !STOPWATCH_ANIMATION_KINDS.includes(a.kind)) {
      errors.push('Ablauf (animation.kind) „move“, „fall“, „pendulum“ oder „signal“ wählen.')
      return errors
    }
    if (a.kind === 'pendulum') {
      const n = a.periods
      if (n === undefined || !Number.isInteger(n) || n < 1 || n > STOPWATCH_MAX_PERIODS) {
        errors.push(`Pendel: periods muss eine ganze Zahl von 1 bis ${STOPWATCH_MAX_PERIODS} sein.`)
      } else if (d / n < 0.5) {
        errors.push('Pendel: eine Periode darf nicht kürzer als 0,5 s sein.')
      }
    }
    if (a.distanceLabel !== undefined && a.distanceLabel.length > STOPWATCH_MAX_DISTANCE_LABEL) {
      errors.push(`distanceLabel darf höchstens ${STOPWATCH_MAX_DISTANCE_LABEL} Zeichen haben.`)
    }
    if (a.labels && a.labels.some((l) => l.length === 0 || l.length > STOPWATCH_MAX_LABEL)) {
      errors.push(`Signal-Beschriftungen: 1 bis ${STOPWATCH_MAX_LABEL} Zeichen.`)
    }
    return errors
  }
  const v = t.value
  if (v === undefined || !Number.isFinite(v) || v <= 0 || v >= STOPWATCH_MAX_SECONDS) {
    errors.push('Zeit muss größer als 0 und kleiner als 30 min (1800 s) sein.')
    return errors
  }
  const step = t.mode === 'read' ? t.resolution / 2 : t.resolution
  if (!isMultiple(v, step)) {
    errors.push(
      t.mode === 'read'
        ? 'Read: Zeit muss auf einem Strich oder mittig zwischen zwei Strichen liegen.'
        : 'Set: Zeit muss auf einem Strich (Vielfaches der Teilung) liegen.',
    )
  }
  if (!Number.isFinite(t.tolerance) || t.tolerance < 0 || t.tolerance > t.resolution + EPS) {
    errors.push('Toleranz muss zwischen 0 und der Teilung liegen.')
    return errors
  }
  // The neutral state (both hands at zero) must never be a correct answer.
  if (swWithin(0, v, t.tolerance)) errors.push('Nullstellung entspricht schon der Lösung.')
  return errors
}

/** True if `text` names the total time `v` (as "95,3 s" / "95,3" or "1 min 35,3 s"). */
export const swTimeMentioned = (text: string, v: number, mentioned: (t: string, x: number) => boolean): boolean => {
  if (mentioned(text, v)) return true
  if (!swNeedsMinutes(v)) return false
  const { minutes, seconds } = swSplit(v)
  return new RegExp(`(?<!\\d)${minutes}\\s*min`).test(text) && mentioned(text, seconds)
}
