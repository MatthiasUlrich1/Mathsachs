import { describe, expect, it } from 'vitest'
import {
  STOPWATCH_ANIMATION_KINDS,
  SW_ANIM_DEFAULT_LABELS,
  SW_ANIM_VIEWBOX,
  SW_HIT_RADIUS,
  SW_HANDLE_RADIUS,
  STOPWATCH_MAX_DISTANCE_LABEL,
  STOPWATCH_MAX_LABEL,
  SW_VIEWBOX,
  swAngleOf,
  swAnimPosition,
  swAnimState,
  swAnimationPrims,
  swDialLayout,
  swFormatDigital,
  swFormatReading,
  swHands,
  swKeyMinutes,
  swKeySeconds,
  swMinutesFromAngle,
  swPoint,
  swSecondHandle,
  swMinuteHandle,
  swSecondsFromAngle,
  swSnapSeconds,
  swSplit,
  swTimeMentioned,
  validateStopwatchTask,
  type StopwatchAnimation,
  type SwPrim,
} from './stopwatchGeometry'
import { meterNumberMentioned } from './meterGeometry'
import {
  watchAnswerSeconds,
  watchIdle,
  watchSeconds,
  watchStart,
  watchStop,
  swParseReadAnswer,
} from './stopwatchLogic'

const textFits = (p: SwPrim & { t: 'text' }, w: number, h: number) => {
  const width = p.text.length * p.size * 0.6
  const x0 = p.anchor === 'middle' ? p.x - width / 2 : p.anchor === 'start' ? p.x : p.x - width
  return x0 >= 0 && x0 + width <= w && p.y - p.size / 2 >= 0 && p.y + p.size / 2 <= h
}

describe('stopwatchGeometry: time <-> hands', () => {
  it('splits and snaps', () => {
    expect(swSplit(95.3)).toEqual({ minutes: 1, seconds: 35.3 })
    expect(swSplit(59.9999999)).toEqual({ minutes: 1, seconds: 0 })
    expect(swSnapSeconds(0.2, 59.95)).toBe(0)
    expect(swSnapSeconds(0.1, 12.34)).toBe(12.3)
    expect(swSnapSeconds(0.2, -0.2)).toBe(59.8)
  })
  it('angle round trip for every tick', () => {
    for (const res of [0.2, 0.1] as const) {
      for (let k = 0; k < Math.round(60 / res); k += 7) {
        const s = Math.round(k * res * 1000) / 1000
        const p = swSecondHandle(s)
        const deg = swAngleOf({ x: 200, y: 215 }, p)
        expect(swSecondsFromAngle(res, deg)).toBe(s)
      }
    }
    expect(swSecondsFromAngle(0.2, 100, 10)).toBe(15)
    expect(swMinutesFromAngle(swAngleOf({ x: 200, y: 160 }, swMinuteHandle(17)))).toBe(17)
    expect(swMinutesFromAngle(359)).toBe(0)
  })
  it('hands: 15 s points to 3 o clock, 7.5 min to the sub-dial 3 o clock', () => {
    const h = swHands(15)
    expect(h.second.tip.x).toBeGreaterThan(300)
    expect(h.second.tip.y).toBeCloseTo(215, 0)
    expect(swHands(450).minute.tip.x).toBeGreaterThan(200)
  })
  it('keyboard', () => {
    expect(swKeySeconds(0.2, 'ArrowRight', 59.8)).toBe(0)
    expect(swKeySeconds(0.1, 'ArrowLeft', 0)).toBe(59.9)
    expect(swKeySeconds(0.2, 'PageUp', 58)).toBe(3)
    expect(swKeySeconds(0.2, 'x', 1)).toBeNull()
    expect(swKeyMinutes('ArrowRight', 29)).toBe(0)
    expect(swKeyMinutes('End', 3)).toBe(29)
  })
  it('formats', () => {
    expect(swFormatDigital(0)).toBe('00:00,00')
    expect(swFormatDigital(65.327)).toBe('01:05,33')
    expect(swFormatReading(95.3)).toBe('1 min 35,3 s')
    expect(swFormatReading(12.4)).toBe('12,4 s')
  })
  it('time mention accepts total or min + s', () => {
    expect(swTimeMentioned('Es sind 95,3 s.', 95.3, meterNumberMentioned)).toBe(true)
    expect(swTimeMentioned('1 min 35,3 s', 95.3, meterNumberMentioned)).toBe(true)
    expect(swTimeMentioned('35,3 s', 95.3, meterNumberMentioned)).toBe(false)
  })
})

describe('stopwatchGeometry: layout', () => {
  it('tick counts follow the resolution', () => {
    const count = (d: string) => (d.match(/M/g) ?? []).length
    const a = swDialLayout(0.2)
    expect(count(a.ticksFive)).toBe(12)
    expect(count(a.ticksSecond)).toBe(48)
    expect(count(a.ticksMinor)).toBe(240)
    expect(count(swDialLayout(0.1).ticksMinor)).toBe(540)
  })
  it('all dial texts fit the viewBox and hit areas are >= 22', () => {
    for (const l of swDialLayout(0.1).labels) {
      expect(textFits({ t: 'text', role: 'caption', ...l }, SW_VIEWBOX.w, SW_VIEWBOX.h), l.text).toBe(true)
    }
    expect(SW_HIT_RADIUS).toBeGreaterThanOrEqual(22)
    for (const s of [0, 15, 30, 45, 59.8]) {
      const p = swSecondHandle(s)
      expect(p.x - SW_HIT_RADIUS).toBeGreaterThanOrEqual(0)
      expect(p.x + SW_HIT_RADIUS).toBeLessThanOrEqual(SW_VIEWBOX.w)
      expect(p.y - SW_HIT_RADIUS).toBeGreaterThanOrEqual(0)
      expect(p.y + SW_HIT_RADIUS).toBeLessThanOrEqual(SW_VIEWBOX.h)
    }
    expect(SW_HANDLE_RADIUS).toBeLessThan(SW_HIT_RADIUS)
    expect(swPoint({ x: 0, y: 0 }, 10, 90).x).toBe(10)
  })
})

const longLabel = 'x'.repeat(STOPWATCH_MAX_DISTANCE_LABEL)
const anims: StopwatchAnimation[] = [
  { kind: 'move', distanceLabel: longLabel },
  { kind: 'fall', distanceLabel: longLabel },
  { kind: 'fall', rolling: true, distanceLabel: longLabel },
  { kind: 'pendulum', periods: 10 },
  { kind: 'signal', labels: ['x'.repeat(STOPWATCH_MAX_LABEL), 'x'.repeat(STOPWATCH_MAX_LABEL)] },
  { kind: 'signal' },
]

describe('stopwatchGeometry: process animation', () => {
  it('state machine: idle, playing, done, loop', () => {
    expect(swAnimState(null, 4, false)).toEqual({ phase: 'idle', t: 0 })
    expect(swAnimState(1, 4, false)).toEqual({ phase: 'playing', t: 1 })
    expect(swAnimState(9, 4, false)).toEqual({ phase: 'done', t: 4 })
    expect(swAnimState(4.5, 4, true).phase).toBe('done')
    expect(swAnimState(5.5 + 1, 4, true)).toEqual({ phase: 'playing', t: 1 })
  })
  it('positions: move linear, fall accelerates, pendulum returns after N periods', () => {
    const m: StopwatchAnimation = { kind: 'move' }
    expect(swAnimPosition(m, 4, 0).x).toBe(70)
    expect(swAnimPosition(m, 4, 2).x).toBe(240)
    expect(swAnimPosition(m, 4, 4).x).toBe(410)
    const f: StopwatchAnimation = { kind: 'fall' }
    const half = swAnimPosition(f, 4, 2).y
    expect(half - 30).toBeCloseTo((126 - 30) / 4, 1)
    const p: StopwatchAnimation = { kind: 'pendulum', periods: 5 }
    expect(swAnimPosition(p, 10, 10)).toEqual(swAnimPosition(p, 10, 0))
    expect(swAnimPosition(p, 10, 0.5).x).toBeCloseTo(240, 0)
  })
  it('every drawing stays inside the viewBox with fitting texts, at start, middle and end', () => {
    const { w, h } = SW_ANIM_VIEWBOX
    for (const a of anims) {
      for (const st of [{ phase: 'idle', t: 0 }, { phase: 'playing', t: 1 }, { phase: 'done', t: 5 }] as const) {
        for (const p of swAnimationPrims(a, 5, st)) {
          if (p.t === 'text') expect(textFits(p, w, h), `${a.kind} ${p.text}`).toBe(true)
          if (p.t === 'circle') {
            expect(p.cx - p.r).toBeGreaterThanOrEqual(0)
            expect(p.cx + p.r).toBeLessThanOrEqual(w)
            expect(p.cy - p.r).toBeGreaterThanOrEqual(0)
            expect(p.cy + p.r).toBeLessThanOrEqual(h)
          }
          if (p.t === 'line' || p.t === 'rect') {
            const xs = p.t === 'line' ? [p.x1, p.x2] : [p.x, p.x + p.w]
            const ys = p.t === 'line' ? [p.y1, p.y2] : [p.y, p.y + p.h]
            for (const x of xs) expect(x).toBeGreaterThanOrEqual(0), expect(x).toBeLessThanOrEqual(w)
            for (const y of ys) expect(y).toBeGreaterThanOrEqual(0), expect(y).toBeLessThanOrEqual(h)
          }
        }
      }
    }
    expect(STOPWATCH_ANIMATION_KINDS).toHaveLength(4)
    expect(SW_ANIM_DEFAULT_LABELS).toHaveLength(2)
  })
  it('signal: flash only at the start, sound only at the end, nothing while idle', () => {
    const roles = (phase: 'idle' | 'playing' | 'done', t: number) =>
      swAnimationPrims({ kind: 'signal' }, 3, { phase, t }).map((p) => p.role)
    expect(roles('idle', 0)).not.toContain('lampOn')
    expect(roles('playing', 0.1)).toContain('lampOn')
    expect(roles('playing', 1.5)).not.toContain('lampOn')
    expect(roles('playing', 1.5)).not.toContain('sound')
    expect(roles('done', 3)).toContain('sound')
  })
})

describe('stopwatchGeometry: validation', () => {
  const ok = { mode: 'read', resolution: 0.2, value: 12.4, tolerance: 0.1 } as const
  it('accepts valid inputs', () => {
    expect(validateStopwatchTask(ok)).toEqual([])
    expect(validateStopwatchTask({ ...ok, mode: 'set', value: 95.2 })).toEqual([])
    expect(validateStopwatchTask({ mode: 'measure', resolution: 0.2, duration: 4, tolerance: 0.3, animation: { kind: 'move' } })).toEqual([])
  })
  it('rejects bad inputs', () => {
    expect(validateStopwatchTask({ ...ok, value: 0 })).not.toEqual([])
    expect(validateStopwatchTask({ ...ok, value: 1800 })).not.toEqual([])
    expect(validateStopwatchTask({ ...ok, mode: 'set', value: 12.3 })).not.toEqual([])
    expect(validateStopwatchTask({ ...ok, value: 0.1 })).not.toEqual([])
    expect(validateStopwatchTask({ ...ok, tolerance: 0.5 })).not.toEqual([])
    const m = { mode: 'measure', resolution: 0.2, tolerance: 0.3 } as const
    expect(validateStopwatchTask({ ...m, duration: 1, animation: { kind: 'move' } })).not.toEqual([])
    expect(validateStopwatchTask({ ...m, duration: 4 })).not.toEqual([])
    expect(validateStopwatchTask({ ...m, duration: 4, animation: { kind: 'pendulum' } })).not.toEqual([])
    expect(validateStopwatchTask({ ...m, duration: 4, animation: { kind: 'pendulum', periods: 20 } })).not.toEqual([])
    expect(validateStopwatchTask({ ...m, duration: 4, animation: { kind: 'move', distanceLabel: 'x'.repeat(15) } })).not.toEqual([])
  })
})

describe('stopwatchLogic: injected clock, deterministic timing', () => {
  it('start / stop / resume / rounding', () => {
    let s = watchIdle()
    s = watchStart(s, 1000)
    expect(watchSeconds(s, 2500)).toBe(1.5)
    s = watchStop(s, 4126)
    expect(watchAnswerSeconds(s, 99999)).toBe(3.13)
    s = watchStart(s, 10000)
    s = watchStop(s, 11000)
    expect(watchAnswerSeconds(s, 0)).toBe(4.13)
    expect(watchStop(watchIdle(), 5)).toEqual(watchIdle())
  })
  it('parses read fields with comma decimals', () => {
    expect(swParseReadAnswer('', '12,4')).toBe(12.4)
    expect(swParseReadAnswer('1', '35,3')).toBe(95.3)
    expect(swParseReadAnswer('', '')).toBeNull()
    expect(swParseReadAnswer('1,5', '3')).toBeNull()
  })
})

import { watchReset, watchSyncWithValue } from './stopwatchLogic'
describe('stopwatchLogic: external reset', () => {
  it('a stopped watch goes back to zero when the answer is reset; running or answered watches stay', () => {
    let s = watchStop(watchStart(watchIdle(), 0), 4170)
    expect(watchSyncWithValue(s, 4.17, true)).toBe(s)
    expect(watchSyncWithValue(s, null, false)).toEqual(watchReset())
    const running = watchStart(watchReset(), 10)
    expect(watchSyncWithValue(running, null, false)).toBe(running)
    // reset -> start -> stop measures only the new run
    s = watchStop(watchStart(watchSyncWithValue(s, null, false), 20000), 24250)
    expect(watchAnswerSeconds(s, 0)).toBe(4.25)
  })
})
