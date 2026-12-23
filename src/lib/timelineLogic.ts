/**
 * Pure logic for the timeline widget (Timeline): put event cards on a true-to-scale axis ('place'), mark a period with two
 * ends ('span') or give the length of a marked period ('duration').
 *
 * The axis has a unit and every position is one integer "axis value" in that unit:
 * - 'year': signed calendar year (-753 = 753 v. Chr., 476 = 476 n. Chr.). There is NO year 0: distances are computed on the
 *   ordinal axis `tlOrd` (v. Chr. shifted by one), so "a v. Chr. to b n. Chr." lasts a + b - 1 years.
 * - 'day': UTC days since 1970-01-01 (no time zones, no daylight saving).
 * - 'month': year * 12 + month (0 = January).
 */
import { parseInteger } from './num'

export type TlMode = 'place' | 'span' | 'duration'
export type TlUnit = 'year' | 'day' | 'month'

export interface TlAxis {
  unit?: TlUnit
  min: number
  max: number
  /** Raster in axis units. Year axis: cards snap to the signed multiples of it (0 becomes 1 n. Chr.) and to the ends. Dates: 1. */
  step: number
  /** Distance of the labelled ticks of a year axis (0 for dates: calendar ticks are chosen automatically). */
  tickStep: number
}

export type TlAxisInput =
  | { unit?: 'year'; min: number; max: number; step?: number; tickStep?: number }
  /** ISO dates: "1914-06-28" (raster 'day', default) or "1962-10" (raster 'month'). */
  | { unit: 'date'; min: string; max: string; step?: 'day' | 'month' }

export interface TlCard {
  id: string
  label: string
}

export interface TlEventInput {
  label: string
  /** Year axis: signed year (-753 = 753 v. Chr.). */
  year?: number
  /** Date axis: ISO date "1914-06-28" (month raster: "1962-10" is enough). */
  date?: string
  /** Accepted distance in raster units: years / days / months (default: one raster step, at most half the distance to the nearest other event). */
  tolerance?: number
}

export interface TlEvent extends TlCard {
  /** Axis value. */
  at: number
  tolerance: number
}

export interface TlInputValue {
  positions: Record<string, number>
  span: [number | null, number | null]
  duration: string
}

export type TlSpec =
  | { mode: 'place'; axis: TlAxis; events: TlEvent[] }
  | { mode: 'span'; axis: TlAxis; from: number; to: number; tolerance: number }
  | { mode: 'duration'; axis: TlAxis; from: number; to: number; tolerance: number; label?: string }

export const TL_MIN_EVENTS = 3
export const TL_MAX_EVENTS = 7
export const TL_MAX_LABEL = 36
export const TL_MAX_GRID = 12000
/** Labelled ticks chosen automatically / allowed when given (8 still fit at 300 px). */
const TL_AUTO_TICKS = 6
export const TL_MAX_TICKS = 8
/** Calendar ticks closer than this share of the axis would collide. */
const TL_MIN_TICK_GAP = 0.12
/** Pointer movement in px from which a press counts as dragging. */
export const TL_DRAG_THRESHOLD = 6

const unitOf = (axis?: TlAxis): TlUnit => axis?.unit ?? 'year'
/** Raster steps of a big step (Shift + arrow): ten years, a week, a year of months. */
export const tlBigStep = (axis?: TlAxis): number => ({ year: 10, day: 7, month: 12 })[unitOf(axis)]

export const tlOrd = (year: number): number => (year < 0 ? year + 1 : year)
export const tlFromOrd = (ord: number): number => (ord <= 0 ? ord - 1 : ord)
const ordOf = (axis: TlAxis | undefined, v: number): number => (unitOf(axis) === 'year' ? tlOrd(v) : v)

/** Years between two signed years (there is no year 0). */
export const tlYearsBetween = (a: number, b: number): number => Math.abs(tlOrd(b) - tlOrd(a))
/** Distance in axis units. */
export const tlBetween = (axis: TlAxis | undefined, a: number, b: number): number => Math.abs(ordOf(axis, b) - ordOf(axis, a))

/* --- dates (UTC days) ------------------------------------------------------------------------------------------------ */

const DAY_MS = 86400000
const MONTHS = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember']
const MONTHS_SHORT = ['Jan.', 'Feb.', 'März', 'Apr.', 'Mai', 'Juni', 'Juli', 'Aug.', 'Sept.', 'Okt.', 'Nov.', 'Dez.']

const dayNumber = (y: number, month0: number, d: number): number => {
  const date = new Date(0)
  date.setUTCFullYear(y, month0, d)
  return Math.round(date.getTime() / DAY_MS)
}
const dayParts = (n: number): { y: number; m: number; d: number } => {
  const date = new Date(n * DAY_MS)
  return { y: date.getUTCFullYear(), m: date.getUTCMonth(), d: date.getUTCDate() }
}

/** Reads an ISO date "YYYY-MM-DD" (day raster) or "YYYY-MM(-DD)" (month raster) as axis value. */
export const tlDateValue = (iso: string, unit: 'day' | 'month'): number => {
  const m = /^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(String(iso).trim())
  if (!m || (unit === 'day' && !m[3])) throw new Error(`Zeitstrahl: Datum „${iso}“ als ${unit === 'day' ? 'JJJJ-MM-TT' : 'JJJJ-MM'} schreiben`)
  const y = Number(m[1])
  const month = Number(m[2]) - 1
  const d = m[3] ? Number(m[3]) : 1
  const back = dayParts(dayNumber(y, month, d))
  if (y < 1 || back.y !== y || back.m !== month || back.d !== d) throw new Error(`Zeitstrahl: Das Datum „${iso}“ gibt es nicht`)
  return unit === 'day' ? dayNumber(y, month, d) : y * 12 + month
}

export const tlFormatYear = (year: number): string => `${Math.abs(year)} ${year < 0 ? 'v. Chr.' : 'n. Chr.'}`

/** German label of an axis value. On a year axis that starts after 1000 the era is left out ("1914"). */
export const tlFormat = (axis: TlAxis | undefined, v: number): string => {
  const unit = unitOf(axis)
  if (unit === 'day') {
    const { y, m, d } = dayParts(v)
    return `${d}. ${MONTHS[m]} ${y}`
  }
  if (unit === 'month') return `${MONTHS[((v % 12) + 12) % 12]} ${Math.floor(v / 12)}`
  return axis && axis.min >= 1000 ? String(v) : tlFormatYear(v)
}

/** Word for the length of a period: "Jahre", "Tage", "Monate" (dative with `dative`). */
export const tlUnitWord = (axis: TlAxis | undefined, dative = false): string =>
  ({ year: 'Jahre', day: 'Tage', month: 'Monate' })[unitOf(axis)] + (dative ? 'n' : '')

/* --- positions -------------------------------------------------------------------------------------------------------- */

/** Position of a value on the axis in [0, 1]. */
export const tlFraction = (axis: TlAxis, v: number): number =>
  Math.min(1, Math.max(0, (ordOf(axis, v) - ordOf(axis, axis.min)) / (ordOf(axis, axis.max) - ordOf(axis, axis.min))))

const multiples = (min: number, max: number, step: number): number[] => {
  const out: number[] = []
  for (let k = Math.ceil(min / step); k * step <= max; k++) out.push(k * step)
  return out
}

/** All values a card can be put on, ascending. */
export const tlGrid = (axis: TlAxis): number[] => {
  if (unitOf(axis) !== 'year') return Array.from({ length: axis.max - axis.min + 1 }, (_, i) => axis.min + i)
  const set = new Set<number>([axis.min, axis.max])
  for (const m of multiples(axis.min, axis.max, axis.step)) {
    const y = m === 0 ? 1 : m
    if (y >= axis.min && y <= axis.max) set.add(y)
  }
  return [...set].sort((a, b) => a - b)
}

const nearestIndex = (axis: TlAxis, grid: readonly number[], ord: number): number => {
  let best = 0
  for (let i = 1; i < grid.length; i++) if (Math.abs(ordOf(axis, grid[i]!) - ord) < Math.abs(ordOf(axis, grid[best]!) - ord)) best = i
  return best
}

export const tlSnap = (axis: TlAxis, v: number): number => {
  const grid = tlGrid(axis)
  return grid[nearestIndex(axis, grid, ordOf(axis, v))]!
}

/** Value on the raster for a position in [0, 1]. */
export const tlYearAt = (axis: TlAxis, fraction: number): number => {
  const f = Math.min(1, Math.max(0, Number.isFinite(fraction) ? fraction : 0))
  const grid = tlGrid(axis)
  return grid[nearestIndex(axis, grid, ordOf(axis, axis.min) + f * (ordOf(axis, axis.max) - ordOf(axis, axis.min)))]!
}

/** Moves a value by `steps` raster positions (clamped to the axis). */
export const tlMove = (axis: TlAxis, v: number, steps: number): number => {
  const grid = tlGrid(axis)
  const i = nearestIndex(axis, grid, ordOf(axis, v))
  return grid[Math.min(grid.length - 1, Math.max(0, i + steps))]!
}

/**
 * New value for a key press on a card / end, or undefined when the key does nothing. `park` is where an untouched one starts
 * (never depends on the solution); Delete / Backspace takes it off the axis (null).
 */
export const tlKeyYear = (axis: TlAxis, current: number | null, key: string, shift: boolean, park: number): number | null | undefined => {
  const big = shift || key === 'PageUp' || key === 'PageDown'
  const n = big ? tlBigStep(axis) : 1
  if (key === 'ArrowLeft' || key === 'ArrowDown' || key === 'PageDown') return current === null ? tlSnap(axis, park) : tlMove(axis, current, -n)
  if (key === 'ArrowRight' || key === 'ArrowUp' || key === 'PageUp') return current === null ? tlSnap(axis, park) : tlMove(axis, current, n)
  if (key === 'Home') return axis.min
  if (key === 'End') return axis.max
  if (key === 'Delete' || key === 'Backspace') return current === null ? undefined : null
  return undefined
}

export interface TlTick {
  fraction: number
  /** Number line of the label ("500", "14.", "Juli"). */
  top: string
  bottom: string
}

/** Calendar ticks of a date axis: the finest of days / months / years that fits without collisions. */
const dateTicks = (axis: TlAxis): TlTick[] => {
  const unit = unitOf(axis)
  const firstDay = unit === 'day' ? axis.min : dayNumber(Math.floor(axis.min / 12), axis.min % 12, 1)
  const lastDay = unit === 'day' ? axis.max : dayNumber(Math.floor(axis.max / 12), axis.max % 12, 1)
  const toValue = (n: number): number => (unit === 'day' ? n : dayParts(n).y * 12 + dayParts(n).m)
  const all: Array<{ y: number; m: number; d: number; n: number }> = []
  for (let n = firstDay; n <= lastDay; n++) all.push({ ...dayParts(n), n })
  const byDays = (k: number) => ({
    keep: (p: { d: number }) => (p.d - 1) % k === 0 && p.d + k / 2 <= 31.5,
    label: (p: { m: number; d: number }) => ({ top: `${p.d}.`, bottom: MONTHS_SHORT[p.m]! }),
  })
  const byMonths = (k: number) => ({
    keep: (p: { m: number; d: number }) => p.d === 1 && p.m % k === 0,
    label: (p: { y: number; m: number }) => ({ top: MONTHS_SHORT[p.m]!, bottom: String(p.y) }),
  })
  const byYears = (k: number) => ({
    keep: (p: { y: number; m: number; d: number }) => p.d === 1 && p.m === 0 && p.y % k === 0,
    label: (p: { y: number }) => ({ top: String(p.y), bottom: '' }),
  })
  const candidates = [
    ...(unit === 'day' ? [1, 2, 5, 10, 15].map(byDays) : []),
    ...[1, 2, 3, 6].map(byMonths),
    ...[1, 2, 5, 10, 20, 25, 50, 100].map(byYears),
  ]
  const ticksOf = (c: (typeof candidates)[number]): TlTick[] =>
    all.filter(c.keep).map((p) => ({ fraction: tlFraction(axis, toValue(p.n)), ...c.label(p) }))
  for (const c of candidates) {
    const ticks = ticksOf(c)
    if (ticks.length >= 2 && ticks.length <= TL_AUTO_TICKS && ticks.every((t, i) => i === 0 || t.fraction - ticks[i - 1]!.fraction >= TL_MIN_TICK_GAP)) return ticks
  }
  // Very short or odd ranges: label the two ends.
  return [firstDay, lastDay].map((n) => ({ fraction: tlFraction(axis, toValue(n)), ...byDays(1).label(dayParts(n)) }))
}

/** Labelled ticks. Year axis: between 1 v. Chr. and 1 n. Chr. the turn of the eras is marked (there is no year 0). */
export const tlTicks = (axis: TlAxis): TlTick[] => {
  if (unitOf(axis) !== 'year') return dateTicks(axis)
  const modern = axis.min >= 1000
  return multiples(axis.min, axis.max, axis.tickStep).map((y) => {
    if (y !== 0) return { fraction: tlFraction(axis, y), top: String(Math.abs(y)), bottom: modern ? '' : y < 0 ? 'v. Chr.' : 'n. Chr.' }
    const f = (0.5 - tlOrd(axis.min)) / (tlOrd(axis.max) - tlOrd(axis.min))
    return { fraction: Math.min(1, Math.max(0, f)), top: 'Chr.', bottom: 'Geburt' }
  })
}

const NICE = [1, 2, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1000, 2000, 2500, 5000, 10000, 20000, 50000, 100000, 500000, 1000000]

export const tlBuildAxis = (input: TlAxisInput): TlAxis => {
  if (input.unit === 'date') {
    const unit = input.step ?? 'day'
    if (unit !== 'day' && unit !== 'month') throw new Error("Zeitstrahl: step ist bei Datumsachsen 'day' oder 'month'")
    const min = tlDateValue(input.min, unit)
    const max = tlDateValue(input.max, unit)
    if (min >= max) throw new Error('Zeitstrahl: min muss vor max liegen')
    if (max - min > TL_MAX_GRID) throw new Error(`Zeitstrahl: Raster zu fein (höchstens ${TL_MAX_GRID} Schritte)`)
    return { unit, min, max, step: 1, tickStep: 0 }
  }
  const { min, max } = input
  for (const [name, v] of [['min', min], ['max', max]] as const) {
    if (!Number.isInteger(v) || v === 0) throw new Error(`Zeitstrahl: ${name} muss eine ganze Jahreszahl sein, ein Jahr 0 gibt es nicht`)
  }
  if (min >= max) throw new Error('Zeitstrahl: min muss vor max liegen')
  const tickStep = input.tickStep ?? NICE.find((s) => multiples(min, max, s).length <= TL_AUTO_TICKS) ?? max - min
  if (!Number.isInteger(tickStep) || tickStep < 1) throw new Error('Zeitstrahl: tickStep muss eine positive ganze Zahl sein')
  const ticks = multiples(min, max, tickStep).length
  if (ticks < 2 || ticks > TL_MAX_TICKS) throw new Error(`Zeitstrahl: Die Achse braucht 2 bis ${TL_MAX_TICKS} beschriftete Striche (tickStep ${tickStep} ergibt ${ticks})`)
  const step = input.step ?? Math.max(1, Math.floor(tickStep / 10))
  if (!Number.isInteger(step) || step < 1) throw new Error('Zeitstrahl: step muss eine positive ganze Zahl sein')
  if ((max - min) / step > TL_MAX_GRID) throw new Error(`Zeitstrahl: Raster zu fein (höchstens ${TL_MAX_GRID} Schritte)`)
  return { unit: 'year', min, max, step, tickStep }
}

/** A year (number) or ISO date (string) as axis value, checked against the axis. */
const axisValue = (axis: TlAxis, raw: number | string | undefined, what: string): number => {
  const unit = unitOf(axis)
  let v: number
  if (unit === 'year') {
    if (typeof raw !== 'number' || !Number.isInteger(raw) || raw === 0) throw new Error(`Zeitstrahl: ${what}: Jahreszahl muss ganz und ungleich 0 sein`)
    v = raw
  } else {
    if (typeof raw !== 'string') throw new Error(`Zeitstrahl: ${what}: Datum als ISO-Text angeben`)
    v = tlDateValue(raw, unit)
  }
  if (v < axis.min || v > axis.max) throw new Error(`Zeitstrahl: ${what} (${tlFormat(axis, v)}) liegt außerhalb der Achse`)
  return v
}

const hits = (axis: TlAxis, v: number, tolerance: number): boolean => tlBetween(axis, tlSnap(axis, v), v) <= tolerance

const checkTolerance = (tolerance: number, what: string): void => {
  if (!Number.isInteger(tolerance) || tolerance < 0) throw new Error(`Zeitstrahl: ${what}: Toleranz muss eine ganze Zahl ab 0 sein`)
}

const hash = (s: string): number => {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619)
  return h >>> 0
}

const isMonotone = (years: readonly number[]): boolean =>
  years.every((y, i) => i === 0 || y >= years[i - 1]!) || years.every((y, i) => i === 0 || y <= years[i - 1]!)

/** Card order in the supply: pseudo-random but stable, and never the (forward or backward) order in time. */
const supplyOrder = <T extends { label: string; at: number }>(events: readonly T[]): T[] => {
  const sorted = [...events].sort((a, b) => hash(a.label) - hash(b.label) || a.label.localeCompare(b.label))
  if (!isMonotone(sorted.map((e) => e.at))) return sorted
  // Swapping two neighbours of a monotone list of at least three different values breaks the order.
  for (let i = 0; i + 1 < sorted.length; i++) {
    const next = [...sorted]
    ;[next[i], next[i + 1]] = [next[i + 1]!, next[i]!]
    if (!isMonotone(next.map((e) => e.at))) return next
  }
  return sorted
}

const DATE_WORDS = /v\.\s?chr|n\.\s?chr|jahrhundert|\bjh\.|\b(1\d{3}|20\d{2})\b|\b\d{1,2}\.\s?(\d{1,2}\.|januar|februar|märz|april|mai\b|juni|juli|august|september|oktober|november|dezember)/i

export const tlBuildPlace = (axisInput: TlAxisInput, events: readonly TlEventInput[]): Extract<TlSpec, { mode: 'place' }> => {
  const axis = tlBuildAxis(axisInput)
  if (events.length < TL_MIN_EVENTS || events.length > TL_MAX_EVENTS) throw new Error(`Zeitstrahl: ${TL_MIN_EVENTS} bis ${TL_MAX_EVENTS} Ereignisse`)
  const labels = new Set<string>()
  const read = events.map((e) => {
    const label = e.label.trim()
    if (!label || label.length > TL_MAX_LABEL) throw new Error(`Zeitstrahl: Kartentext 1 bis ${TL_MAX_LABEL} Zeichen („${e.label}“)`)
    if (labels.has(label.toLowerCase())) throw new Error(`Zeitstrahl: Kartentext „${label}“ doppelt`)
    labels.add(label.toLowerCase())
    return { label, tolerance: e.tolerance, at: axisValue(axis, unitOf(axis) === 'year' ? e.year : e.date, `„${label}“`) }
  })
  for (const { label } of read) {
    const spoiler = DATE_WORDS.test(label) || (unitOf(axis) === 'year' && read.some((o) => new RegExp(`(^|\\D)${Math.abs(o.at)}(\\D|$)`).test(label)))
    if (spoiler) throw new Error(`Zeitstrahl: Kartentext „${label}“ verrät eine Zeitangabe`)
  }
  const resolved = read.map((e) => {
    const half = Math.min(...read.filter((o) => o !== e).map((o) => tlBetween(axis, o.at, e.at))) / 2
    const tolerance = e.tolerance ?? Math.min(axis.step, Math.floor(half))
    checkTolerance(tolerance, `„${e.label}“`)
    if (tolerance > half) throw new Error(`Zeitstrahl: Toleranz von „${e.label}“ ist größer als der halbe Abstand zum Nachbarereignis`)
    if (!hits(axis, e.at, tolerance)) throw new Error(`Zeitstrahl: „${e.label}“ (${tlFormat(axis, e.at)}) ist mit Raster ${axis.step} und Toleranz ${tolerance} nicht treffbar`)
    return { label: e.label, at: e.at, tolerance }
  })
  return { mode: 'place', axis, events: supplyOrder(resolved).map((e, i) => ({ id: `e${i + 1}`, ...e })) }
}

export const tlBuildSpan = (axisInput: TlAxisInput, fromRaw: number | string, toRaw: number | string, tolerance?: number): Extract<TlSpec, { mode: 'span' }> => {
  const axis = tlBuildAxis(axisInput)
  const from = axisValue(axis, fromRaw, 'Anfang')
  const to = axisValue(axis, toRaw, 'Ende')
  if (from >= to) throw new Error('Zeitstrahl: Der Anfang muss vor dem Ende liegen')
  const half = tlBetween(axis, from, to) / 2
  const tol = tolerance ?? Math.min(axis.step, Math.floor(half))
  checkTolerance(tol, 'Zeitraum')
  if (tol > half) throw new Error('Zeitstrahl: Toleranz ist größer als die halbe Länge des Zeitraums')
  for (const v of [from, to]) if (!hits(axis, v, tol)) throw new Error(`Zeitstrahl: ${tlFormat(axis, v)} ist mit Raster ${axis.step} und Toleranz ${tol} nicht treffbar`)
  if (tlSnap(axis, from) === axis.min && tlSnap(axis, to) === axis.max) throw new Error('Zeitstrahl: Der Zeitraum darf nicht die ganze Achse sein')
  return { mode: 'span', axis, from, to, tolerance: tol }
}

export const tlBuildDuration = (axisInput: TlAxisInput, fromRaw: number | string, toRaw: number | string, tolerance = 0, label?: string): Extract<TlSpec, { mode: 'duration' }> => {
  const axis = tlBuildAxis(axisInput)
  const from = axisValue(axis, fromRaw, 'Anfang')
  const to = axisValue(axis, toRaw, 'Ende')
  if (from >= to) throw new Error('Zeitstrahl: Der Anfang muss vor dem Ende liegen')
  checkTolerance(tolerance, 'Dauer')
  if (tolerance >= tlBetween(axis, from, to)) throw new Error('Zeitstrahl: Toleranz ist zu groß für diese Dauer')
  const text = label?.trim()
  if (text && text.length > TL_MAX_LABEL) throw new Error(`Zeitstrahl: Beschriftung höchstens ${TL_MAX_LABEL} Zeichen`)
  return { mode: 'duration', axis, from, to, tolerance, ...(text ? { label: text } : {}) }
}

export const tlEmptyInput = (): TlInputValue => ({ positions: {}, span: [null, null], duration: '' })

export const tlTouched = (v: Partial<TlInputValue>): boolean =>
  Object.keys(v.positions ?? {}).length > 0 || (v.span ?? []).some((y) => y !== null) || !!v.duration?.trim()

/** Span tap: first tap sets the start, second the end, later taps move the nearer end. */
export const tlSpanTap = (span: TlInputValue['span'], v: number, axis?: TlAxis): TlInputValue['span'] => {
  const [a, b] = span
  if (a === null) return [v, b]
  if (b === null) return [a, v]
  return tlBetween(axis, a, v) < tlBetween(axis, b, v) ? [v, b] : [a, v]
}

/** The marked ends in time order (the learner may have set "Ende" before "Anfang"). */
export const tlOrderedSpan = (span: TlInputValue['span']): TlInputValue['span'] => {
  const [a, b] = span
  return a !== null && b !== null && a > b ? [b, a] : [a, b]
}

/** Reads a duration like "1228", "1.228" or "34 Tage". */
export const tlParseDuration = (text: string): number | null => parseInteger(text.replace(/\s*(jahr|tag|monat)e?n?\s*$/i, ''))

export interface TlEvaluation {
  ok: boolean
  fraction: number
  parts: boolean[]
}

export const tlEvaluate = (spec: TlSpec, v: Partial<TlInputValue>): TlEvaluation => {
  const { axis } = spec
  let parts: boolean[]
  if (spec.mode === 'place') {
    parts = spec.events.map((e) => {
      const y = v.positions?.[e.id]
      return y !== undefined && tlBetween(axis, y, e.at) <= e.tolerance
    })
  } else if (spec.mode === 'span') {
    const [a, b] = tlOrderedSpan(v.span ?? [null, null])
    parts = [
      a !== null && tlBetween(axis, a, spec.from) <= spec.tolerance,
      b !== null && tlBetween(axis, b, spec.to) <= spec.tolerance,
    ]
  } else {
    const n = tlParseDuration(v.duration ?? '')
    parts = [n !== null && Math.abs(n - tlBetween(axis, spec.from, spec.to)) <= spec.tolerance]
  }
  const right = parts.filter(Boolean).length
  return { ok: right === parts.length, fraction: right / parts.length, parts }
}

/** Explanations shown after checking. */
export const tlFeedback = (spec: TlSpec, v: Partial<TlInputValue>): string[] => {
  const ev = tlEvaluate(spec, v)
  if (ev.ok) return []
  const { axis } = spec
  if (spec.mode === 'place') {
    return spec.events.filter((_, i) => !ev.parts[i]).map((e) => `„${e.label}“: ${tlFormat(axis, e.at)}`)
  }
  if (spec.mode === 'span') return [`Der Zeitraum reicht von ${tlFormat(axis, spec.from)} bis ${tlFormat(axis, spec.to)}.`]
  const right = tlBetween(axis, spec.from, spec.to)
  const out = [`Richtig sind ${right} ${tlUnitWord(axis)}.`]
  if (unitOf(axis) === 'year' && spec.from < 0 && spec.to > 0) {
    out.push(`Über die Zeitenwende: ${Math.abs(spec.from)} + ${spec.to} − 1 = ${right}. Ein Jahr 0 gibt es nicht.`)
  }
  return out
}

/** One-line summary of an answer for protocols. */
export const tlSummary = (v: Partial<TlInputValue>, cards: readonly TlCard[] = [], axis?: TlAxis): string => {
  if (!tlTouched(v)) return '—'
  if (v.duration?.trim()) return `Dauer: ${v.duration.trim()}`
  const positions = Object.entries(v.positions ?? {})
  if (positions.length > 0) {
    const name = (id: string) => cards.find((c) => c.id === id)?.label ?? id
    return positions.sort((a, b) => a[1] - b[1]).map(([id, y]) => `${name(id)}: ${tlFormat(axis, y)}`).join('; ')
  }
  const [a, b] = tlOrderedSpan(v.span ?? [null, null])
  return `Zeitraum: ${a === null ? '?' : tlFormat(axis, a)} bis ${b === null ? '?' : tlFormat(axis, b)}`
}

/** Reads "753 v. Chr.", "-753", "476 n. Chr." or "476". */
export const tlParseYear = (text: string): number => {
  const m = /^\s*(-)?\s*(\d+)\s*(v\.?\s*chr\.?|n\.?\s*chr\.?)?\s*$/i.exec(text)
  if (!m || Number(m[2]) === 0) throw new Error(`Jahr „${text.trim()}“: Schreibe z. B. „753 v. Chr.“, „-753“ oder „476“`)
  const before = !!m[1] || /^v/i.test(m[3] ?? '')
  return before ? -Number(m[2]) : Number(m[2])
}

/** Reads "28.06.1914", "06.1914" or an ISO date and returns the ISO form. */
export const tlParseDateText = (text: string): string => {
  const t = text.trim()
  if (/^\d{4}-\d{2}(-\d{2})?$/.test(t)) return t
  const m = /^(?:(\d{1,2})\.)?\s*(\d{1,2})\.\s*(\d{4})$/.exec(t)
  if (!m) throw new Error(`Datum „${t}“: Schreibe z. B. „28.06.1914“, „1914-06-28“ oder „10.1962“`)
  const two = (s: string) => s.padStart(2, '0')
  return `${m[3]}-${two(m[2]!)}${m[1] ? `-${two(m[1])}` : ''}`
}

/** One event per line as "Name | Jahr" (date axis: "Name | Datum"), optionally "| Toleranz". */
export const tlParseEventLines = (text: string, dates = false): TlEventInput[] =>
  text
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
    .map((line) => {
      const [label, when, tol, ...rest] = line.split('|').map((s) => s.trim())
      if (!label || !when || rest.length > 0) throw new Error(`Ereignis „${line}“: Schreibe „Name | ${dates ? 'Datum' : 'Jahr'} | Toleranz“`)
      const tolerance = tol ? parseInteger(tol) : null
      if (tol && tolerance === null) throw new Error(`Ereignis „${line}“: Toleranz muss eine ganze Zahl sein`)
      return { label, ...(dates ? { date: tlParseDateText(when) } : { year: tlParseYear(when) }), ...(tolerance !== null ? { tolerance } : {}) }
    })

/* --- paper ------------------------------------------------------------------------------------------------------------- */

const esc = (s: string): string => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

export const TL_PRINT_WIDTH = 680
const PRINT_PAD = 30

/** Printable axis: ticks and labels, the card list to mark ('place') or the marked period ('duration'); never the solution. */
export const timelinePrintSvg = (opts: {
  axis: TlAxis
  mode: TlMode
  cards?: readonly TlCard[]
  from?: number
  to?: number
  label?: string
}): string => {
  const { axis, mode } = opts
  const w = TL_PRINT_WIDTH
  const x = (f: number) => Math.round((PRINT_PAD + f * (w - 2 * PRINT_PAD)) * 10) / 10
  const cards = mode === 'place' ? (opts.cards ?? []) : []
  const isDate = (axis.unit ?? 'year') !== 'year'
  const axisY = mode === 'duration' ? 62 : 70
  const height = axisY + 50 + cards.length * 24
  const out: string[] = [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${height}" width="100%" style="max-width:${w}px" font-family="sans-serif" fill="black" stroke="none">`,
    `<line x1="${PRINT_PAD - 10}" y1="${axisY}" x2="${w - PRINT_PAD + 10}" y2="${axisY}" stroke="black" stroke-width="2"/>`,
    `<polygon points="${w - PRINT_PAD + 20},${axisY} ${w - PRINT_PAD + 8},${axisY - 6} ${w - PRINT_PAD + 8},${axisY + 6}"/>`,
  ]
  const perTick = isDate ? 0 : (w - 2 * PRINT_PAD) * ((tlOrd(axis.min + axis.tickStep) - tlOrd(axis.min)) / (tlOrd(axis.max) - tlOrd(axis.min)))
  const minor = axis.tickStep / 10
  if (!isDate && Number.isInteger(minor) && perTick / 10 >= 6) {
    for (const y of multiples(axis.min, axis.max, minor)) {
      if (y !== 0) out.push(`<line x1="${x(tlFraction(axis, y))}" y1="${axisY - 4}" x2="${x(tlFraction(axis, y))}" y2="${axisY + 4}" stroke="black" stroke-width="0.7"/>`)
    }
  }
  for (const t of tlTicks(axis)) {
    const tx = x(t.fraction)
    out.push(
      `<line x1="${tx}" y1="${axisY - 9}" x2="${tx}" y2="${axisY + 9}" stroke="black" stroke-width="1.6"/>`,
      `<text x="${tx}" y="${axisY + 25}" text-anchor="middle" font-size="13">${esc(t.top)}</text>`,
      `<text x="${tx}" y="${axisY + 39}" text-anchor="middle" font-size="11">${esc(t.bottom)}</text>`,
    )
  }
  if (isDate && mode !== 'duration') {
    out.push(`<text x="${w / 2}" y="18" text-anchor="middle" font-size="14">${esc(`${tlFormat(axis, axis.min)} bis ${tlFormat(axis, axis.max)}`)}</text>`)
  }
  if (mode === 'duration' && opts.from !== undefined && opts.to !== undefined) {
    const a = x(tlFraction(axis, opts.from))
    const b = x(tlFraction(axis, opts.to))
    out.push(
      `<rect x="${a}" y="${axisY - 16}" width="${Math.max(2, b - a)}" height="10" fill="silver" stroke="black"/>`,
      `<text x="${w / 2}" y="18" text-anchor="middle" font-size="14">${esc(`${opts.label ? `${opts.label}: ` : ''}${tlFormat(axis, opts.from)} bis ${tlFormat(axis, opts.to)}`)}</text>`,
    )
  }
  cards.forEach((c, i) => {
    const cy = axisY + 58 + i * 24
    const letter = String.fromCharCode(65 + i)
    out.push(
      `<rect x="${PRINT_PAD}" y="${cy - 14}" width="20" height="20" fill="none" stroke="black"/>`,
      `<text x="${PRINT_PAD + 10}" y="${cy + 1}" text-anchor="middle" font-size="13" font-weight="bold">${letter}</text>`,
      `<text x="${PRINT_PAD + 30}" y="${cy + 1}" font-size="13">${esc(c.label)}</text>`,
      `<text x="${w - PRINT_PAD}" y="${cy + 1}" text-anchor="end" font-size="12">${isDate ? 'Datum' : 'Jahr'}: ____________</text>`,
    )
  })
  out.push('</svg>')
  return out.join('')
}
