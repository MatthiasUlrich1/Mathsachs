import { describe, expect, it } from 'vitest'
import {
  RAY_HALF_COLS,
  RAY_HALF_ROWS,
  RAY_HIT_RADIUS,
  RAY_VIEWBOX,
  rayAngleBetween,
  rayBodyPrims,
  rayConstructCorrect,
  rayEndCorrect,
  rayExpectedDirs,
  rayFieldExit,
  rayGrabOffset,
  rayHitPoints,
  rayImageCorrect,
  rayImageDistance,
  rayImageGrid,
  rayImagePoint,
  rayKeyPoint,
  rayPointFromPointer,
  rayPrimBounds,
  raySampleEnd,
  raySnap,
  raySolutionPrims,
  rayStudentPrims,
  rayToSvg,
  validateRaySpec,
  validateRayTask,
  type RaySpec,
} from './rayGeometry'

const lens: RaySpec = { element: 'convexLens', objectDistance: 4, objectHeight: 2, focalLength: 2, rays: ['parallel', 'focal', 'central'] }
const virtual: RaySpec = { element: 'convexLens', objectDistance: 2, objectHeight: 1, focalLength: 3, rays: ['parallel', 'focal', 'central'] }
const plane: RaySpec = { element: 'planeMirror', objectDistance: 3, objectHeight: 2, rays: ['reflection', 'reflection'], hits: [0, -1], showNormal: true }
const concave: RaySpec = { element: 'concaveMirror', objectDistance: 6, objectHeight: 1, focalLength: 3, rays: ['parallel', 'focal', 'central'] }
const SPECS = [lens, virtual, plane, concave]

describe('rayGeometry: optics', () => {
  it('lens equation: real, inverted image and virtual, upright image', () => {
    expect(rayImageDistance(lens)).toBeCloseTo(4, 9)
    expect(rayImagePoint(lens)).toEqual({ x: 4, y: -2 })
    expect(rayImageDistance(virtual)).toBeCloseTo(-6, 9)
    expect(rayImagePoint(virtual)).toEqual({ x: -6, y: 3 })
    expect(rayImageGrid(virtual)).toEqual({ x: -6, y: 3 })
  })
  it('concave mirror: real image on the object side; plane mirror: mirror image behind the mirror', () => {
    expect(rayImagePoint(concave)).toEqual({ x: -6, y: -1 })
    expect(rayImagePoint({ ...concave, objectDistance: 2 })).toEqual({ x: 6, y: 3 })
    expect(rayImagePoint(plane)).toEqual({ x: 3, y: 2 })
    expect(rayImageDistance(plane)).toBe(3)
  })
  it('g = f has no image', () => {
    expect(rayImagePoint({ ...lens, objectDistance: 2 })).toBeNull()
  })
  it('hit points and expected directions of lens rays', () => {
    expect(rayHitPoints(lens)).toEqual([{ x: 0, y: 2 }, { x: 0, y: -2 }, { x: 0, y: 0 }])
    expect(rayExpectedDirs(lens)).toEqual([{ x: 2, y: -2 }, { x: 1, y: 0 }, { x: 4, y: -2 }])
    expect(rayHitPoints(virtual)[1]).toEqual({ x: 0, y: 3 })
  })
  it('reflection law: angle to the normal stays equal, x flips, y is kept', () => {
    expect(rayExpectedDirs(plane)).toEqual([{ x: -3, y: -2 }, { x: -3, y: -3 }])
    // incident from the tip (-3, 2) to (0, 0) is (3, -2); the normal points left (-1, 0)
    const out = rayExpectedDirs(plane)[0]!
    const inc = { x: 3, y: -2 }
    const normalLeft = { x: -1, y: 0 }
    const incAngle = rayAngleBetween({ x: -inc.x, y: -inc.y }, normalLeft)
    const outAngle = rayAngleBetween(out, normalLeft)
    expect(outAngle).toBeCloseTo(incAngle, 6)
  })
  it('concave mirror rays reflect back towards the object side', () => {
    expect(rayExpectedDirs(concave)).toEqual([{ x: -3, y: -1 }, { x: -1, y: 0 }, { x: -6, y: -1 }])
  })
})

describe('rayGeometry: checks with tolerance', () => {
  it('accepts the exact sample ends and rejects the neutral (null) state', () => {
    for (const s of SPECS) {
      const ends = s.rays.map((_, k) => raySampleEnd(s, k))
      expect(ends.every(Boolean)).toBe(true)
      expect(rayConstructCorrect(s, ends, 6)).toBe(true)
      expect(rayConstructCorrect(s, s.rays.map(() => null), 6)).toBe(false)
    }
  })
  it('rejects the unbent ray and too short pieces; accepts a point further out on the same line', () => {
    expect(rayEndCorrect(lens, 0, { x: 4, y: 2 }, 6)).toBe(false)
    expect(rayEndCorrect(lens, 0, { x: 1, y: -1 }, 6)).toBe(false)
    expect(rayEndCorrect(lens, 0, { x: 4, y: -2 }, 6)).toBe(true)
    expect(rayEndCorrect(lens, 1, { x: 5, y: -2 }, 6)).toBe(true)
    expect(rayEndCorrect(lens, 1, { x: 5, y: -1 }, 6)).toBe(false)
  })
  it('angle tolerance decides near misses', () => {
    const c = { ...lens, rays: ['central'] as RaySpec['rays'] }
    expect(rayEndCorrect(c, 0, { x: 10, y: -4 }, 6)).toBe(true)
    expect(rayEndCorrect(c, 0, { x: 10, y: -4 }, 3)).toBe(false)
  })
  it('ray count must match', () => {
    expect(rayConstructCorrect(lens, [{ x: 2, y: 0 }], 6)).toBe(false)
  })
  it('image tolerance is one cell', () => {
    expect(rayImageCorrect(lens, { x: 4, y: -2 }, 1)).toBe(true)
    expect(rayImageCorrect(lens, { x: 5, y: -2 }, 1)).toBe(true)
    expect(rayImageCorrect(lens, { x: 5, y: -1 }, 1)).toBe(false)
    expect(rayImageCorrect(lens, { x: 6, y: -2 }, 1)).toBe(false)
    expect(rayImageCorrect(lens, null, 1)).toBe(false)
  })
  it('the sample end is inside the field', () => {
    for (const s of SPECS) {
      s.rays.forEach((_, k) => {
        const e = raySampleEnd(s, k)!
        expect(Math.abs(e.x)).toBeLessThanOrEqual(RAY_HALF_COLS)
        expect(Math.abs(e.y)).toBeLessThanOrEqual(RAY_HALF_ROWS)
      })
    }
  })
  it('field exit lies on the field boundary', () => {
    expect(rayFieldExit({ x: 0, y: 2 }, { x: 2, y: -2 })).toEqual({ x: 7, y: -5 })
  })
})

describe('rayGeometry: snap, offset and keys', () => {
  it('snaps to the grid and clamps to the field; no -0', () => {
    expect(raySnap(rayToSvg({ x: 3, y: -2 }))).toEqual({ x: 3, y: -2 })
    const near = rayToSvg({ x: 3, y: -2 })
    expect(raySnap({ x: near.x + 13, y: near.y - 13 })).toEqual({ x: 3, y: -2 })
    expect(raySnap({ x: -500, y: 900 })).toEqual({ x: -RAY_HALF_COLS, y: -RAY_HALF_ROWS })
    const z = raySnap({ x: rayToSvg({ x: 0, y: 0 }).x - 3, y: rayToSvg({ x: 0, y: 0 }).y + 3 })
    expect(Object.is(z.x, 0) && Object.is(z.y, 0)).toBe(true)
  })
  it('grab offset keeps the handle from jumping', () => {
    const h = { x: 2, y: 1 }
    const c = rayToSvg(h)
    const pointer = { x: c.x + 9, y: c.y - 7 }
    expect(rayPointFromPointer(pointer, rayGrabOffset(h, pointer))).toEqual(h)
  })
  it('arrow keys move one cell and stay in the field', () => {
    expect(rayKeyPoint('ArrowRight', { x: 1, y: 1 }, { x: 0, y: 0 })).toEqual({ x: 2, y: 1 })
    expect(rayKeyPoint('ArrowUp', null, { x: 0, y: 2 })).toEqual({ x: 0, y: 3 })
    expect(rayKeyPoint('ArrowRight', { x: RAY_HALF_COLS, y: 0 }, { x: 0, y: 0 })).toEqual({ x: RAY_HALF_COLS, y: 0 })
    expect(rayKeyPoint('a', null, { x: 0, y: 0 })).toBeNull()
  })
})

describe('rayGeometry: drawing', () => {
  it('everything, including the hit areas of every possible handle, is inside the viewBox', () => {
    for (const s of SPECS) {
      const prims = [
        ...rayBodyPrims(s),
        ...raySolutionPrims(s, 'construct'),
        ...raySolutionPrims(s, 'image'),
        ...rayStudentPrims(s, s.rays.map((_, k) => raySampleEnd(s, k))),
      ]
      for (const p of prims) {
        const b = rayPrimBounds(p)
        expect(b.x0).toBeGreaterThanOrEqual(0)
        expect(b.y0).toBeGreaterThanOrEqual(0)
        expect(b.x1).toBeLessThanOrEqual(RAY_VIEWBOX.w)
        expect(b.y1).toBeLessThanOrEqual(RAY_VIEWBOX.h)
      }
    }
    expect(RAY_HIT_RADIUS).toBeGreaterThanOrEqual(22)
    for (const gx of [-RAY_HALF_COLS, RAY_HALF_COLS]) {
      for (const gy of [-RAY_HALF_ROWS, RAY_HALF_ROWS]) {
        const p = rayToSvg({ x: gx, y: gy })
        expect(p.x - RAY_HIT_RADIUS).toBeGreaterThanOrEqual(0)
        expect(p.x + RAY_HIT_RADIUS).toBeLessThanOrEqual(RAY_VIEWBOX.w)
        expect(p.y - RAY_HIT_RADIUS).toBeGreaterThanOrEqual(0)
        expect(p.y + RAY_HIT_RADIUS).toBeLessThanOrEqual(RAY_VIEWBOX.h)
      }
    }
  })
  it('the body never draws solution roles', () => {
    for (const s of SPECS) {
      const roles = new Set(rayBodyPrims(s).map((p) => p.role))
      expect(roles.has('solution')).toBe(false)
      expect(roles.has('student')).toBe(false)
      expect(roles.has('image')).toBe(false)
    }
  })
  it('focal points: both for the lens, one for the concave mirror, none for the plane mirror', () => {
    const marks = (s: RaySpec) => rayBodyPrims(s).filter((p) => p.t === 'text' && /^F.?$/.test(p.text)).length
    expect(marks(lens)).toBe(2)
    expect(marks(concave)).toBe(1)
    expect(marks(plane)).toBe(0)
  })
})

describe('rayGeometry: validators', () => {
  it('accepts the sample benches', () => {
    for (const s of SPECS) expect(validateRaySpec(s)).toEqual([])
  })
  it('rejects the object in the focal point (image at infinity)', () => {
    expect(validateRaySpec({ ...lens, objectDistance: 2 }).join(' ')).toMatch(/Unendlichen/)
  })
  it('rejects values outside the field and non-integers', () => {
    expect(validateRaySpec({ ...lens, objectDistance: 11 })).not.toEqual([])
    expect(validateRaySpec({ ...lens, objectHeight: 6 })).not.toEqual([])
    expect(validateRaySpec({ ...lens, objectHeight: 1.5 })).not.toEqual([])
    // image would lie at x = 42
    expect(validateRaySpec({ element: 'convexLens', objectDistance: 7, objectHeight: 1, focalLength: 6, rays: [] }).join(' ')).toMatch(/Raster/)
  })
  it('rejects a focal ray that does not hit a grid point or leaves the lens', () => {
    expect(validateRaySpec({ ...lens, objectDistance: 5, objectHeight: 1, rays: ['focal'] }).join(' ')).toMatch(/Rasterpunkt/)
    expect(validateRaySpec({ element: 'convexLens', objectDistance: 3, objectHeight: 5, focalLength: 2, rays: ['focal'] }).join(' ')).toMatch(/außerhalb/)
  })
  it('rejects wrong ray kinds, duplicates and wrong hits', () => {
    expect(validateRaySpec({ ...lens, rays: ['reflection'] })).not.toEqual([])
    expect(validateRaySpec({ ...lens, rays: ['parallel', 'parallel'] })).not.toEqual([])
    expect(validateRaySpec({ ...plane, hits: [0] })).not.toEqual([])
    expect(validateRaySpec({ ...plane, hits: [0, 0] })).not.toEqual([])
    expect(validateRaySpec({ ...plane, hits: [2, 0] }).join(' ')).toMatch(/senkrecht/)
    expect(validateRaySpec({ ...plane, focalLength: 2 })).not.toEqual([])
  })
  it('task validation: tolerances, modes and neutral states', () => {
    const ok = { ...lens, mode: 'construct' as const, pointTolerance: 1, angleTolerance: 6 }
    expect(validateRayTask(ok)).toEqual([])
    // parallel ray that is bent only a few degrees: the unbent ray would pass
    expect(
      validateRayTask({ ...ok, objectDistance: 5, objectHeight: 1, focalLength: 10, rays: ['parallel'] }).join(' '),
    ).toMatch(/ungebrochen/)
    const img = { ...lens, rays: [], mode: 'image' as const, pointTolerance: 1, angleTolerance: 6 }
    expect(validateRayTask(img)).toEqual([])
    expect(validateRayTask({ ...img, rays: ['parallel'] }).join(' ')).toMatch(/Bildmodus/)
    expect(validateRayTask({ ...ok, rays: [] }).join(' ')).toMatch(/mindestens/)
    expect(validateRayTask({ ...ok, angleTolerance: 0 })).not.toEqual([])
    expect(validateRayTask({ ...img, pointTolerance: 3 })).not.toEqual([])
    expect(validateRayTask({ ...ok, mode: 'x' as never })).not.toEqual([])
  })
  it('image mode: the marker start must not be the solution', () => {
    // plane mirror image at (1,1): distance to (0,0) is 1.41 -> fine with tolerance 1, wrong with 1.5
    const m = { element: 'planeMirror' as const, objectDistance: 1, objectHeight: 1, rays: [], mode: 'image' as const, pointTolerance: 1.5, angleTolerance: 6 }
    expect(validateRayTask(m).join(' ')).toMatch(/Startzustand/)
    expect(validateRayTask({ ...m, pointTolerance: 1 })).toEqual([])
  })
})

describe('rayGeometry: focal point labels (German convention)', () => {
  const labelX = (s: RaySpec): Record<string, number> => {
    const out: Record<string, number> = {}
    const prims = rayBodyPrims(s)
    prims.forEach((p, i) => {
      if (p.t === 'circle' && p.role === 'focus') {
        const next = prims[i + 1]
        if (next && next.t === 'text') out[next.text] = p.cx
      }
    })
    return out
  }
  it('convex lens: F on the object side (left), F′ on the image side (right)', () => {
    const x = labelX(lens)
    const axis = rayToSvg({ x: 0, y: 0 }).x
    expect(Object.keys(x).sort()).toEqual(["F", "F'"])
    expect(x['F']).toBeLessThan(axis)
    expect(x["F'"]).toBeGreaterThan(axis)
    expect(x['F']).toBe(rayToSvg({ x: -2, y: 0 }).x)
    expect(x["F'"]).toBe(rayToSvg({ x: 2, y: 0 }).x)
  })
  it('concave mirror: single F in front of the mirror (object side)', () => {
    const m: RaySpec = { element: 'concaveMirror', objectDistance: 4, objectHeight: 2, focalLength: 2, rays: ['reflection'] }
    const x = labelX(m)
    expect(Object.keys(x)).toEqual(['F'])
    expect(x['F']).toBeLessThan(rayToSvg({ x: 0, y: 0 }).x)
  })
})
