import { describe, expect, it } from 'vitest'
import {
  computeEdgeShift,
  computeMaxWidths,
  computeNudges,
  countOverlaps,
  type LayoutBox,
} from './imageLabelLayout'

const box = (cx: number, cy: number, w: number, h = 24, fixed = false): LayoutBox => ({
  cx,
  cy,
  w,
  h,
  fixed,
})

describe('computeEdgeShift', () => {
  it('keeps inside fields untouched', () => {
    expect(computeEdgeShift(100, 60, 375)).toBe(0)
  })
  it('pushes left/right overshoot back inside', () => {
    expect(computeEdgeShift(10, 80, 375)).toBe(30)
    expect(computeEdgeShift(360, 80, 375)).toBe(-25)
  })
  it('centres a field wider than the stage', () => {
    expect(computeEdgeShift(10, 500, 375)).toBe(177.5)
  })
})

describe('computeMaxWidths', () => {
  it('returns Infinity when nothing collides', () => {
    const r = computeMaxWidths([box(80, 40, 100), box(280, 40, 100)], 375)
    expect(r).toEqual([Infinity, Infinity])
  })

  it('ignores neighbours on a different row', () => {
    const r = computeMaxWidths([box(150, 20, 120), box(170, 80, 120)], 375)
    expect(r).toEqual([Infinity, Infinity])
  })

  it('shrinks the wider field first until the pair clears', () => {
    // dist 100, widths 130 + 90 -> need 110 + gap(3)*2 total
    const boxes = [box(100, 50, 130), box(200, 50, 90)]
    const r = computeMaxWidths(boxes, 375, { gap: 3, minW: 40 })
    const w0 = Math.min(r[0]!, 130)
    const w1 = Math.min(r[1]!, 90)
    expect((w0 + w1) / 2 + 3).toBeLessThanOrEqual(100 + 0.5)
    expect(r[0]).toBeLessThan(130)
    // the narrower one is only touched when the wider is not enough
    expect(r[1]).toBe(Infinity)
    expect(countOverlaps(boxes.map((b, i) => ({ ...b, w: Math.min(b.w, r[i]!) })), 375)).toBe(0)
  })

  it('shares the cut between two equally wide fields', () => {
    const r = computeMaxWidths([box(100, 50, 120), box(190, 50, 120)], 375, {
      gap: 2,
      minW: 40,
    })
    expect(r[0]).toBe(r[1])
    expect(r[0]!).toBeLessThan(120)
    expect(r[0]! + r[1]!).toBeLessThanOrEqual(2 * 90 - 2 * 2 + 1)
  })

  it('never goes below minW and never touches fixed fields', () => {
    const boxes = [box(100, 50, 120), box(130, 50, 80, 24, true)]
    const r = computeMaxWidths(boxes, 375, { gap: 3, minW: 64 })
    expect(r[1]).toBe(Infinity)
    expect(r[0]!).toBeGreaterThanOrEqual(64)
  })

  it('honours a per-field minW even if the pair then still overlaps', () => {
    const boxes: LayoutBox[] = [
      { ...box(100, 50, 112), minW: 100 },
      { ...box(150, 50, 112), minW: 100 },
    ]
    const r = computeMaxWidths(boxes, 375, { gap: 3, minW: 40 })
    expect(r[0]!).toBeGreaterThanOrEqual(100)
    expect(r[1]!).toBeGreaterThanOrEqual(100)
    // what is left is for computeNudges
    const shrunk = boxes.map((b, i) => ({ ...b, w: Math.min(b.w, r[i]!) }))
    const n = computeNudges(shrunk, 375, 300, { gap: 3, maxNudge: 40 })
    expect(countOverlaps(shrunk, 375, n.dy)).toBe(0)
  })

  it('accounts for the edge shift of a field at the stage border', () => {
    // Left field is pushed right by the edge, so it gets closer to its neighbour.
    const boxes = [box(5, 40, 90), box(95, 40, 90)]
    const r = computeMaxWidths(boxes, 375, { gap: 3, minW: 40 })
    const ws = boxes.map((b, i) => Math.min(b.w, r[i]!))
    expect(
      countOverlaps(boxes.map((b, i) => ({ ...b, w: ws[i]! })), 375),
    ).toBe(0)
  })

  it('does not mutate its input', () => {
    const boxes = [box(100, 50, 130), box(200, 50, 90)]
    const copy = JSON.parse(JSON.stringify(boxes))
    computeMaxWidths(boxes, 375)
    expect(boxes).toEqual(copy)
  })
})

describe('computeNudges', () => {
  it('leaves separated fields alone', () => {
    const r = computeNudges([box(100, 40, 80), box(280, 40, 80)], 375, 300)
    expect(r.dy).toEqual([0, 0])
    expect(r.remaining).toBe(0)
  })

  it('pushes overlapping fields apart vertically', () => {
    const boxes = [box(150, 100, 100, 24), box(170, 108, 100, 24)]
    const r = computeNudges(boxes, 375, 300, { gap: 3, maxNudge: 30 })
    expect(r.remaining).toBe(0)
    expect(r.dy[0]!).toBeLessThan(0)
    expect(r.dy[1]!).toBeGreaterThan(0)
    expect(countOverlaps(boxes, 375, r.dy)).toBe(0)
  })

  it('keeps nudged fields inside the stage', () => {
    const boxes = [box(150, 14, 100, 24), box(170, 20, 100, 24)]
    const r = computeNudges(boxes, 375, 300, { gap: 3, maxNudge: 30 })
    for (let i = 0; i < boxes.length; i++) {
      const top = boxes[i]!.cy + r.dy[i]! - boxes[i]!.h / 2
      expect(top).toBeGreaterThanOrEqual(-1)
    }
    expect(countOverlaps(boxes, 375, r.dy)).toBe(0)
  })

  it('pulls a filled field back inside the stage vertically, not an empty one', () => {
    const r = computeNudges(
      [box(100, 4, 80, 26), box(250, 4, 80, 26, true), box(100, 296, 80, 26)],
      375,
      300,
      { maxNudge: 30 },
    )
    expect(r.dy[0]).toBe(9)
    expect(r.dy[1]).toBe(0)
    expect(r.dy[2]).toBe(-9)
  })

  it('never moves fixed (empty) fields', () => {
    const boxes = [box(150, 100, 100, 24, true), box(170, 104, 100, 24)]
    const r = computeNudges(boxes, 375, 300, { gap: 3, maxNudge: 40 })
    expect(r.dy[0]).toBe(0)
    expect(countOverlaps(boxes, 375, r.dy)).toBe(0)
  })

  it('respects maxNudge and reports what remains', () => {
    const boxes = [box(150, 100, 100, 24), box(150, 100, 100, 24)]
    const r = computeNudges(boxes, 375, 300, { gap: 3, maxNudge: 5 })
    expect(Math.abs(r.dy[0]!)).toBeLessThanOrEqual(5)
    expect(Math.abs(r.dy[1]!)).toBeLessThanOrEqual(5)
    expect(r.remaining).toBe(1)
  })

  it('resolves a chain of three stacked overlaps', () => {
    const boxes = [box(150, 100, 100, 24), box(155, 112, 100, 24), box(160, 124, 100, 24)]
    const r = computeNudges(boxes, 375, 300, { gap: 3, maxNudge: 40 })
    expect(countOverlaps(boxes, 375, r.dy)).toBe(0)
  })
})
