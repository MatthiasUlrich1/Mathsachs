import { describe, expect, it } from 'vitest'
import {
  CD_HIT_R,
  CD_VIEWBOX_H,
  CD_VIEWBOX_W,
  CD_X0,
  CD_X1,
  CD_Y_BASE,
  CD_Y_TOP,
  cdAddAnchor,
  cdBacktrack,
  cdBuildSpec,
  cdCheckpointXs,
  cdCoverage,
  cdCurveSummary,
  cdEvaluate,
  cdExtentFits,
  cdJoinStroke,
  cdKeyboardAnchor,
  cdLabelledTicks,
  cdMissMarks,
  cdMoveAnchor,
  cdNearestAnchor,
  cdParseFeatureLine,
  cdParsePointLines,
  cdPchip,
  cdProcessStroke,
  cdSamplesFromFunction,
  cdSortCurve,
  cdStrokeToCurve,
  cdSvgToX,
  cdSvgToY,
  cdTextExtents,
  cdTextWidth,
  cdTickValues,
  cdTouched,
  cdUncovered,
  cdValidateBackground,
  cdValidateSpec,
  cdValueAt,
  cdXToSvg,
  cdYToSvg,
  curveDrawPrintSvg,
  type CdAxis,
  type CdPoint,
} from './curveDrawLogic'

const X: CdAxis = { min: 0, max: 4, step: 1, label: 'Zeit t in s' }
const Y: CdAxis = { min: 0, max: 80, step: 10, label: 'Strecke s in m' }
const parabola = cdSamplesFromFunction((t) => 5 * t * t, 0, 4, 33)
const spec = cdBuildSpec({ xAxis: X, yAxis: Y, target: { type: 'samples', points: parabola } })

describe('geometry', () => {
  it('maps data to svg and back, clamped to the axes', () => {
    expect(cdXToSvg(0, X)).toBe(CD_X0)
    expect(cdXToSvg(4, X)).toBe(CD_X1)
    expect(cdYToSvg(0, Y)).toBe(CD_Y_BASE)
    expect(cdYToSvg(80, Y)).toBe(CD_Y_TOP)
    expect(cdSvgToX(cdXToSvg(2.5, X), X)).toBeCloseTo(2.5, 5)
    expect(cdSvgToY(cdYToSvg(33, Y), Y)).toBeCloseTo(33, 5)
    expect(cdSvgToX(-100, X)).toBe(0)
    expect(cdSvgToY(-100, Y)).toBe(80)
  })
  it('ticks are index based and labels thin out beyond 10 ticks', () => {
    expect(cdTickValues({ min: 0, max: 1, step: 0.25 })).toEqual([0, 0.25, 0.5, 0.75, 1])
    expect(cdLabelledTicks({ min: 0, max: 10, step: 1 }).length).toBeLessThanOrEqual(6)
    expect(cdLabelledTicks({ min: 0, max: 4, step: 1 })).toHaveLength(5)
  })
  it('hit radius is touch friendly', () => {
    expect(CD_HIT_R).toBeGreaterThanOrEqual(22)
  })
  it('all frame texts fit into the viewBox (chars x font x 0.6)', () => {
    const long: CdAxis = { min: -100, max: 100, step: 25, label: 'x'.repeat(28) }
    for (const e of cdTextExtents(X, Y)) expect(cdExtentFits(e)).toBe(true)
    for (const e of cdTextExtents(long, { ...long, min: -1000, max: 1000, step: 500 })) {
      expect(cdExtentFits(e)).toBe(true)
      expect(cdTextWidth(e.text, e.fontSize)).toBeLessThan(CD_VIEWBOX_W)
    }
    expect(CD_VIEWBOX_H).toBeGreaterThan(CD_Y_BASE + 42)
  })
  it('rejects given labels that would leave the figure', () => {
    expect(() => cdValidateBackground({ points: [{ x: 4, y: 40, label: 'Maximum' }] }, X, Y)).not.toThrow()
    expect(() => cdValidateBackground({ points: [{ x: 9, y: 40 }] }, X, Y)).toThrow()
    expect(() => cdValidateBackground({ points: [{ x: 1, y: 1, label: 'x'.repeat(20) }] }, X, Y)).toThrow()
  })
})

describe('curve helpers', () => {
  it('samples a function and interpolates linearly', () => {
    expect(parabola[0]).toEqual([0, 0])
    expect(parabola[32]).toEqual([4, 80])
    const lin: CdPoint[] = [[0, 0], [2, 10]]
    expect(cdValueAt(lin, 1)).toBe(5)
    expect(cdValueAt(lin, 3)).toBeNull()
  })
  it('measures coverage, gaps, backtrack and touched state', () => {
    const c: CdPoint[] = [[1, 0], [3, 0]]
    expect(cdCoverage(c, [0, 4])).toBe(0.5)
    expect(cdUncovered(c, [0, 4])).toEqual([[0, 1], [3, 4]])
    expect(cdBacktrack([[0, 0], [2, 1], [1.5, 2], [3, 1]])).toBe(0.5)
    expect(cdTouched([])).toBe(false)
    expect(cdTouched([[0, 0]])).toBe(true)
    expect(cdSortCurve([[2, 1], [0, 3]])[0]).toEqual([0, 3])
  })
  it('checkpoints are evenly spaced with the ends, plus key xs', () => {
    const xs = cdCheckpointXs([0, 4], 5, [1.5])
    expect(xs).toEqual([0, 1, 1.5, 2, 3, 4])
    expect(cdCheckpointXs([0, 4], 12)).toHaveLength(12)
  })
})

describe('pchip spline', () => {
  it('passes through the anchors, is a function of x and keeps monotonicity', () => {
    const anchors: CdPoint[] = [[0, 0], [1, 1], [2, 1.2], [3, 5], [4, 5.1]]
    const out = cdPchip(anchors)
    for (const a of anchors) expect(out.some((p) => p[0] === a[0] && Math.abs(p[1] - a[1]) < 1e-9)).toBe(true)
    for (let i = 1; i < out.length; i++) {
      expect(out[i]![0]).toBeGreaterThan(out[i - 1]![0])
      expect(out[i]![1]).toBeGreaterThanOrEqual(out[i - 1]![1] - 1e-9) // monotone data: no overshoot / wiggle
    }
    expect(Math.max(...out.map((p) => p[1]))).toBeLessThanOrEqual(5.1 + 1e-9)
  })
  it('does not overshoot at a plateau and handles 1 or 2 points', () => {
    const out = cdPchip([[0, 0], [1, 5], [2, 5], [3, 0]])
    expect(Math.max(...out.map((p) => p[1]))).toBeLessThanOrEqual(5 + 1e-9)
    expect(cdPchip([[1, 2]])).toEqual([[1, 2]])
    const two = cdPchip([[0, 0], [2, 4]])
    expect(cdValueAt(two, 1)).toBeCloseTo(2, 6)
  })
  it('adds, replaces and moves anchors with order and bounds kept', () => {
    let a = cdAddAnchor([], [2, 10], X)
    a = cdAddAnchor(a, [1, 5], X)
    a = cdAddAnchor(a, [2.001, 30], X) // same x (within the minimal gap): replaced
    expect(a).toEqual([[1, 5], [2.001, 30]])
    const moved = cdMoveAnchor(a, 1, [0.5, 999], X, Y)
    expect(moved[1]![0]).toBeGreaterThan(1) // cannot cross its neighbour
    expect(moved[1]![1]).toBe(80)
    expect(cdNearestAnchor(a, cdXToSvg(1, X) + 5, cdYToSvg(5, Y), X, Y)).toBe(0)
    expect(cdNearestAnchor(a, 0, 0, X, Y)).toBe(-1)
    const k = cdKeyboardAnchor(a, 0, X, Y)
    expect(k[0]).toBeGreaterThan(1)
    expect(k[0]).toBeLessThan(2.001)
  })
  it('caps the number of anchors', () => {
    let a: CdPoint[] = []
    for (let i = 0; i < 20; i++) a = cdAddAnchor(a, [i * 0.2, 1], X)
    expect(a.length).toBeLessThanOrEqual(14)
  })
})

describe('freehand strokes', () => {
  it('a tap gives nothing, a stroke is resampled, smoothed and inside the plot', () => {
    expect(cdProcessStroke([[100, 100]])).toEqual([])
    expect(cdProcessStroke([[100, 100], [100.2, 100.1]])).toEqual([])
    const raw: Array<[number, number]> = []
    for (let i = 0; i <= 200; i++) raw.push([CD_X0 - 20 + i * 3, 150 + (i % 2 ? 3 : -3)]) // jittery, starts outside the plot
    const pts = cdProcessStroke(raw)
    expect(pts.length).toBeGreaterThan(10)
    for (const [x, y] of pts) {
      expect(x).toBeGreaterThanOrEqual(CD_X0)
      expect(x).toBeLessThanOrEqual(CD_X1)
      expect(y).toBeGreaterThanOrEqual(CD_Y_TOP)
    }
    // smoothing reduces the jitter
    const spread = Math.max(...pts.slice(2, -2).map((p) => p[1])) - Math.min(...pts.slice(2, -2).map((p) => p[1]))
    expect(spread).toBeLessThan(6)
  })
  it('a stroke starting at the curve end continues it, any other replaces it', () => {
    const first = cdStrokeToCurve([[CD_X0, 200], [300, 150]], X, Y)
    const end = first[first.length - 1]!
    const cont = cdStrokeToCurve([[cdXToSvg(end[0], X) + 4, cdYToSvg(end[1], Y)], [450, 100]], X, Y)
    expect(cdJoinStroke(first, cont, X, Y).length).toBe(first.length + cont.length)
    const far = cdStrokeToCurve([[CD_X0, 50], [200, 60]], X, Y)
    expect(cdJoinStroke(first, far, X, Y)).toEqual(far)
  })
})

describe('quantitative check (s-t parabola)', () => {
  const good = cdSamplesFromFunction((t) => 5 * t * t + 1, 0.02, 3.98, 40)
  it('accepts a close curve, also with a coarse spline through few points', () => {
    expect(cdEvaluate(spec, good).ok).toBe(true)
    const spline = cdPchip([[0, 0], [1, 5], [2, 20], [3, 45], [4, 80]])
    expect(cdEvaluate(spec, spline).ok).toBe(true)
  })
  it('rejects untouched, wrong shape, straight lines, too short and backwards curves', () => {
    expect(cdEvaluate(spec, []).ok).toBe(false)
    expect(cdEvaluate(spec, []).messages[0]).toMatch(/Zeichne/)
    expect(cdEvaluate(spec, [[0, 0], [4, 80]]).ok).toBe(false) // straight line
    const flat: CdPoint[] = [[0, 40], [4, 40]]
    expect(cdEvaluate(spec, flat).ok).toBe(false)
    const short = cdSamplesFromFunction((t) => 5 * t * t, 0, 2, 20)
    const r = cdEvaluate(spec, short)
    expect(r.ok).toBe(false)
    expect(r.coverage).toBe(0.5)
    expect(r.messages.join(' ')).toMatch(/abdecken/)
    const back: CdPoint[] = [[0, 0], [2, 20], [1, 10], [3, 45], [4, 80]]
    const rb = cdEvaluate(spec, back)
    expect(rb.ok).toBe(false)
    expect(rb.backwards).toBe(true)
    expect(rb.messages[0]).toMatch(/zurück/)
  })
  it('tolerates a tiny step back (freehand noise)', () => {
    const noisy: CdPoint[] = [...good]
    noisy.splice(10, 0, [good[10]![0] - 0.02, good[10]![1]])
    expect(cdEvaluate(spec, noisy).ok).toBe(true)
  })
  it('flags the places outside the band and uses the tolerance setting', () => {
    const off = good.map(([x, y]) => [x, x > 2.5 ? y - 15 : y] as CdPoint)
    const r = cdEvaluate(spec, off)
    expect(r.ok).toBe(false)
    expect(r.checkpoints.some((c) => !c.ok)).toBe(true)
    expect(r.messages.join(' ')).toMatch(/zu weit/)
    const marks = cdMissMarks(parabola, off, Y, {}, [0, 4])
    expect(marks.length).toBeGreaterThan(0)
    expect(marks.every((m) => m.x > 2.4)).toBe(true)
    const wide = cdBuildSpec({ xAxis: X, yAxis: Y, target: { type: 'samples', points: parabola }, tolerance: { abs: 20 } })
    expect(cdEvaluate(wide, off).ok).toBe(true)
  })
  it('the x window makes steep parts forgiving, within xTolerance only', () => {
    const shifted = cdSamplesFromFunction((t) => 5 * (t + 0.05) ** 2, 0, 3.95, 40) // 0.05 of 4 = 1.25 %
    expect(cdEvaluate(spec, shifted).ok).toBe(true)
    const farShift = cdSamplesFromFunction((t) => 5 * (t + 0.5) ** 2, 0, 3.5, 40)
    expect(cdEvaluate(spec, farShift).ok).toBe(false)
  })
  it('accepts up to 10 % uncovered at the ends, not more', () => {
    const c = cdSamplesFromFunction((t) => 5 * t * t, 0.05, 3.95, 40) // 97.5 %
    expect(cdEvaluate(spec, c).ok).toBe(true)
    const tooShort = cdSamplesFromFunction((t) => 5 * t * t, 0.3, 3.7, 40) // 85 %
    expect(cdEvaluate(spec, tooShort).ok).toBe(false)
  })
})

describe('qualitative checks (resonance curve)', () => {
  const rx: CdAxis = { min: 0, max: 100, step: 10, label: 'Erregerfrequenz f in Hz' }
  const ry: CdAxis = { min: 0, max: 10, step: 2, label: 'Amplitude in cm' }
  const peak = (f0: number, w = 9) => cdSamplesFromFunction((f) => 0.5 + 9 / (1 + ((f - f0) / w) ** 2), 0, 100, 51)
  const rspec = cdBuildSpec({
    xAxis: rx,
    yAxis: ry,
    features: [
      { type: 'extremaCount', kind: 'max', count: 1 },
      { type: 'maximum', x: 50, tol: 6 },
      { type: 'monotonic', dir: 'increasing', from: 0, to: 45 },
      { type: 'monotonic', dir: 'decreasing', from: 55, to: 100 },
    ],
  })
  it('validates and accepts the sample, rejects wrong peak position, flat, double peak and a ramp', () => {
    expect(() => cdValidateSpec(rspec, peak(50))).not.toThrow()
    expect(cdEvaluate(rspec, peak(50)).ok).toBe(true)
    expect(cdEvaluate(rspec, peak(70)).ok).toBe(false)
    expect(cdEvaluate(rspec, [[0, 5], [100, 5]]).ok).toBe(false)
    expect(cdEvaluate(rspec, [[0, 0], [100, 10]]).ok).toBe(false)
    const two = cdSamplesFromFunction((f) => 0.5 + 8 * Math.exp(-(((f - 25) / 6) ** 2)) + 8 * Math.exp(-(((f - 75) / 6) ** 2)), 0, 100, 101)
    expect(cdEvaluate(rspec, two).ok).toBe(false)
  })
  it('gives the feature messages and passes with small wiggles', () => {
    const r = cdEvaluate(rspec, peak(70))
    expect(r.messages.join(' ')).toMatch(/Maximum/)
    const wiggly = peak(50).map(([x, y], i) => [x, y + (i % 2 ? 0.1 : -0.1)] as CdPoint)
    expect(cdEvaluate(rspec, wiggly).ok).toBe(true)
  })
  it('custom messages and untouched fail', () => {
    const s = cdBuildSpec({ xAxis: rx, yAxis: ry, features: [{ type: 'maximum', x: 50, tol: 5, message: 'Eigenfrequenz!' }] })
    expect(cdEvaluate(s, peak(80)).messages).toContain('Eigenfrequenz!')
    expect(cdEvaluate(s, []).ok).toBe(false)
  })
})

describe('cooling curve with plateau', () => {
  const cx: CdAxis = { min: 0, max: 26, step: 2, label: 'Zeit t in min' }
  const cy: CdAxis = { min: 20, max: 90, step: 10, label: 'Temperatur in °C' }
  const cooling = (t: number) => (t < 6 ? 80 - (25 / 6) * t : t < 14 ? 55 - (1 / 8) * (t - 6) : 54 - (29 / 12) * (t - 14))
  const pts = cdSamplesFromFunction(cooling, 0, 26, 53)
  const s = cdBuildSpec({
    xAxis: cx,
    yAxis: cy,
    target: { type: 'samples', points: pts },
    keyXs: [6, 14],
    features: [
      { type: 'monotonic', dir: 'decreasing', from: 0, to: 26 },
      { type: 'flat', from: 7, to: 13, tol: 3 },
    ],
  })
  it('accepts the target and a smooth exponential-like drawing with a plateau, rejects a plain exponential', () => {
    expect(() => cdValidateSpec(s, pts)).not.toThrow()
    expect(cdEvaluate(s, pts).ok).toBe(true)
    const spline = cdPchip([[0, 80], [3, 66], [6, 55.5], [10, 54.5], [14, 54], [18, 44], [22, 34], [26, 25]])
    expect(cdEvaluate(s, spline).ok).toBe(true)
    const expo = cdSamplesFromFunction((t) => 20 + 60 * Math.exp(-t / 9), 0, 26, 53)
    expect(cdEvaluate(s, expo).ok).toBe(false)
    const rising = cdSamplesFromFunction((t) => 20 + (t / 26) * 60, 0, 26, 27)
    expect(cdEvaluate(s, rising).ok).toBe(false)
  })
})

describe('validation of the task input', () => {
  it('rejects bad axes, non-function targets, tolerance too wide, missing sample and an easy flat line', () => {
    expect(() => cdValidateSpec(cdBuildSpec({ xAxis: { min: 0, max: 4, step: 3 }, yAxis: Y, target: { type: 'samples', points: parabola } }), parabola)).toThrow(/multiple/)
    const dup: CdPoint[] = [[0, 0], [2, 20], [2, 21], [4, 80]]
    expect(() => cdValidateSpec(cdBuildSpec({ xAxis: X, yAxis: Y, target: { type: 'samples', points: dup } }), parabola)).toThrow(/increasing/)
    expect(() => cdValidateSpec(cdBuildSpec({ xAxis: X, yAxis: Y, target: { type: 'samples', points: parabola }, tolerance: { rel: 0.5 } }), parabola)).toThrow(/tolerance/)
    expect(() => cdValidateSpec(cdBuildSpec({ xAxis: X, yAxis: Y }), parabola)).toThrow(/target|feature/)
    const weak = cdBuildSpec({ xAxis: X, yAxis: Y, features: [{ type: 'passesThrough', x: 2, y: 40 }] })
    expect(() => cdValidateSpec(weak, [[0, 0], [4, 80]])).toThrow(/flat line/)
    expect(() => cdValidateSpec(spec, parabola.map(([x]) => [x, 0] as CdPoint))).toThrow(/own check/)
  })
})

describe('feature kinds', () => {
  const ax: CdAxis = { min: 0, max: 10, step: 1 }
  const ay: CdAxis = { min: 0, max: 10, step: 1 }
  const line: CdPoint[] = [[0, 1], [10, 9]]
  const s = (f: object) => cdBuildSpec({ xAxis: ax, yAxis: ay, features: [f as never] })
  it('startsAt / endsAt / passesThrough / approaches / flat', () => {
    expect(cdEvaluate(s({ type: 'startsAt', y: 1 }), line).ok).toBe(true)
    expect(cdEvaluate(s({ type: 'startsAt', y: 5 }), line).ok).toBe(false)
    expect(cdEvaluate(s({ type: 'endsAt', y: 9 }), line).ok).toBe(true)
    expect(cdEvaluate(s({ type: 'passesThrough', x: 5, y: 5 }), line).ok).toBe(true)
    expect(cdEvaluate(s({ type: 'passesThrough', x: 5, y: 9 }), line).ok).toBe(false)
    expect(cdEvaluate(s({ type: 'approaches', y: 9, tol: 1 }), [[0, 0], [8, 8.5], [10, 9]]).ok).toBe(true)
    expect(cdEvaluate(s({ type: 'approaches', y: 9, tol: 0.3 }), [[0, 0], [8, 5], [10, 9]]).ok).toBe(false)
    expect(cdEvaluate(s({ type: 'flat', from: 2, to: 6 }), [[0, 0], [2, 5], [6, 5.1], [10, 9]]).ok).toBe(true)
    expect(cdEvaluate(s({ type: 'flat', from: 2, to: 6 }), line).ok).toBe(false)
    expect(cdEvaluate(s({ type: 'minimum', x: 5, tol: 1 }), [[0, 8], [5, 1], [10, 8]]).ok).toBe(true)
    expect(cdEvaluate(s({ type: 'maximum', x: 5, tol: 1, value: 8 }), [[0, 1], [5, 8], [10, 1]]).ok).toBe(true)
    expect(cdEvaluate(s({ type: 'maximum', x: 5, tol: 1, value: 3 }), [[0, 1], [5, 8], [10, 1]]).ok).toBe(false)
    expect(cdEvaluate(s({ type: 'extremaCount', kind: 'min', count: 1 }), [[0, 8], [5, 1], [10, 8]]).ok).toBe(true)
  })
})

describe('authoring parsers and protocol text', () => {
  it('parses point lines and feature lines (German keywords, comma decimals)', () => {
    expect(cdParsePointLines('0 = 0\n1,5 = 11,25; 2: 20')).toEqual([[0, 0], [1.5, 11.25], [2, 20]])
    expect(cdParseFeatureLine('steigend 0-40')).toEqual({ type: 'monotonic', dir: 'increasing', from: 0, to: 40 })
    expect(cdParseFeatureLine('Fallend 60 bis 100')).toEqual({ type: 'monotonic', dir: 'decreasing', from: 60, to: 100 })
    expect(cdParseFeatureLine('maximum 50 ±5')).toEqual({ type: 'maximum', x: 50, tol: 5 })
    expect(cdParseFeatureLine('maximum 50 +-5 wert 9')).toEqual({ type: 'maximum', x: 50, tol: 5, value: 9 })
    expect(cdParseFeatureLine('hochpunkte 1')).toEqual({ type: 'extremaCount', kind: 'max', count: 1 })
    expect(cdParseFeatureLine('durch 0 | 0')).toEqual({ type: 'passesThrough', x: 0, y: 0 })
    expect(cdParseFeatureLine('start 80')).toEqual({ type: 'startsAt', y: 80 })
    expect(cdParseFeatureLine('ende 24 ±3')).toEqual({ type: 'endsAt', y: 24, tol: 3 })
    expect(cdParseFeatureLine('nähert 24 ±2 ab 20')).toEqual({ type: 'approaches', y: 24, tol: 2, from: 20 })
    expect(cdParseFeatureLine('waagerecht 7-13')).toEqual({ type: 'flat', from: 7, to: 13 })
    expect(cdParseFeatureLine('quatsch 1')).toBeNull()
    expect(cdParseFeatureLine('maximum 50')).toBeNull()
  })
  it('summarises the curve for the protocol', () => {
    expect(cdCurveSummary([])).toBe('—')
    expect(cdCurveSummary([[0, 0], [4, 80]], 'draw')).toContain('freihand')
    expect(cdCurveSummary([[0, 0], [4, 80]], 'points', 3)).toContain('Punkte (3)')
    expect(cdCurveSummary([[0, 0], [4, 80]])).toContain('(2 | 40)')
  })
  it('print svg shows the empty frame with numbers and titles but no curve', () => {
    const svg = curveDrawPrintSvg(X, Y, { points: [{ x: 1, y: 5, label: 'A' }] })
    expect(svg).toContain(`viewBox="0 0 ${CD_VIEWBOX_W} ${CD_VIEWBOX_H}"`)
    expect(svg).toContain('Zeit t in s')
    expect(svg).toContain('>80<')
    expect(svg).not.toContain('<polyline')
    expect(svg).toContain('>A<')
  })
})
