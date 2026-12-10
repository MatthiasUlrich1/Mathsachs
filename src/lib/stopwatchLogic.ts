/**
 * Pure logic of the live stopwatch (measure mode): an injectable clock and the
 * start / stop / reset state machine. No React, no DOM, so unit tests are deterministic.
 */
import { parseNumber } from './num'
import { swSplit } from './stopwatchGeometry'

/** Time and frame source. Tests inject a fake; the component defaults to `realClock`. */
export interface StopwatchClock {
  /** Monotonic time in milliseconds (performance.now). */
  now: () => number
  /** Calls `cb` with the current time on the next frame (requestAnimationFrame); returns a handle. */
  request: (cb: (nowMs: number) => void) => number
  cancel: (handle: number) => void
}

export const realClock: StopwatchClock = {
  now: () => (typeof performance !== 'undefined' ? performance.now() : Date.now()),
  request: (cb) =>
    typeof requestAnimationFrame === 'function'
      ? requestAnimationFrame(() => cb(typeof performance !== 'undefined' ? performance.now() : Date.now()))
      : (setTimeout(() => cb(Date.now()), 16) as unknown as number),
  cancel: (h) => {
    if (typeof cancelAnimationFrame === 'function') cancelAnimationFrame(h)
    else clearTimeout(h)
  },
}

export type WatchStatus = 'idle' | 'running' | 'stopped'
export interface WatchState {
  status: WatchStatus
  /** Clock time of the last start (ms); null unless running. */
  startedAt: number | null
  /** Time collected before the last start (ms). */
  accumulated: number
}

export const watchIdle = (): WatchState => ({ status: 'idle', startedAt: null, accumulated: 0 })

/** A stopped watch showing a previously measured time (restore after re-mount). */
export const watchStoppedAt = (seconds: number): WatchState => ({
  status: 'stopped',
  startedAt: null,
  accumulated: Math.max(0, seconds) * 1000,
})

/** Start (or resume after a stop). No effect while running. */
export const watchStart = (s: WatchState, nowMs: number): WatchState =>
  s.status === 'running' ? s : { status: 'running', startedAt: nowMs, accumulated: s.accumulated }

/** Stop; the elapsed time is kept. No effect unless running. */
export const watchStop = (s: WatchState, nowMs: number): WatchState =>
  s.status !== 'running' || s.startedAt === null
    ? s
    : { status: 'stopped', startedAt: null, accumulated: s.accumulated + Math.max(0, nowMs - s.startedAt) }

export const watchReset = (): WatchState => watchIdle()

/** Elapsed seconds at clock time `nowMs`. */
export const watchSeconds = (s: WatchState, nowMs: number): number =>
  (s.accumulated + (s.status === 'running' && s.startedAt !== null ? Math.max(0, nowMs - s.startedAt) : 0)) / 1000

/** Measured seconds as stored in the answer: rounded to 0.01 s. */
export const watchAnswerSeconds = (s: WatchState, nowMs: number): number => Math.round(watchSeconds(s, nowMs) * 100) / 100

/** Parse the read-mode fields (minutes optional, seconds required) into total seconds; null when unreadable. */
export const swParseReadAnswer = (minutesText: string, secondsText: string): number | null => {
  const s = parseNumber(secondsText)
  if (s === null || s < 0) return null
  const mText = minutesText.trim()
  let m = 0
  if (mText !== '') {
    const parsed = parseNumber(mText)
    if (parsed === null || parsed < 0 || !Number.isInteger(parsed)) return null
    m = parsed
  }
  return Math.round((m * 60 + s) * 1000) / 1000
}

/** Text field contents for a stored total (restore after re-mount). */
export const swReadFields = (total: number | null, withMinutes: boolean): { minutes: string; seconds: string } => {
  if (total === null) return { minutes: '', seconds: '' }
  if (!withMinutes) return { minutes: '', seconds: String(total).replace('.', ',') }
  const { minutes, seconds } = swSplit(total)
  return { minutes: String(minutes), seconds: String(seconds).replace('.', ',') }
}

/**
 * Keeps the internal watch in step with the answer: a stopped watch whose answer was reset from
 * outside (null, untouched) goes back to zero. Running watches are never touched.
 */
export const watchSyncWithValue = (s: WatchState, seconds: number | null, touched: boolean): WatchState =>
  s.status === 'stopped' && seconds === null && !touched ? watchReset() : s
