/**
 * Pure layout helpers for ImageLabelSlots: keep neighbouring (filled) label
 * fields from overlapping on narrow stages.
 *
 * All values are CSS pixels relative to the stage (image box). `cx`/`cy` is the
 * field centre from the slot's % coordinates (before any edge shift).
 *
 * Strategy (widget applies the result):
 *  1. computeEdgeShift  - horizontal shift that keeps a field inside the stage.
 *  2. computeMaxWidths  - filled fields on the same row shrink (ellipsis, full
 *                         term stays in title) just enough to clear neighbours.
 *  3. computeNudges     - what still overlaps is pushed apart vertically,
 *                         inside the stage and by a bounded amount.
 * Empty fields (`fixed`) are never resized or moved.
 */

export interface LayoutBox {
  /** Centre x/y in px (unshifted). */
  cx: number
  cy: number
  /** Natural size in px. */
  w: number
  h: number
  /** Empty field: acts as an obstacle only; never shrunk or nudged. */
  fixed?: boolean
  /** Per-field lower width bound (px); defaults to `LayoutOptions.minW`. */
  minW?: number
}

export interface LayoutOptions {
  /** Minimum clear space between two fields, px. */
  gap?: number
  /** Smallest width a shrinkable field may get, px. */
  minW?: number
  /** Largest vertical nudge of one field, px. */
  maxNudge?: number
}

const DEFAULT_GAP = 3
const DEFAULT_MIN_W = 64
const DEFAULT_MAX_NUDGE = 60
const MAX_PASSES = 24

/** Horizontal shift (px) that keeps a field of width `w` inside [0, stageW]. */
export function computeEdgeShift(cx: number, w: number, stageW: number): number {
  const half = w / 2
  if (w >= stageW) return stageW / 2 - cx
  if (cx - half < 0) return half - cx
  if (cx + half > stageW) return stageW - half - cx
  return 0
}

function centreX(b: LayoutBox, w: number, stageW: number): number {
  return b.cx + computeEdgeShift(b.cx, w, stageW)
}

/** True when two boxes sit on (roughly) the same row, so width is what clashes. */
function sameRow(a: LayoutBox, b: LayoutBox): boolean {
  return Math.abs(a.cy - b.cy) < (a.h + b.h) / 2
}

/**
 * Per field: the max width it must not exceed so that same-row neighbours
 * clear it by `gap`, or `Infinity` when no limit is needed. The wider field of
 * a pair gives way first; two equal fields share the missing space.
 */
export function computeMaxWidths(
  boxes: LayoutBox[],
  stageW: number,
  opts: LayoutOptions = {},
): number[] {
  const gap = opts.gap ?? DEFAULT_GAP
  const minW = opts.minW ?? DEFAULT_MIN_W
  const cur = boxes.map((b) => b.w)

  for (let pass = 0; pass < MAX_PASSES; pass++) {
    let changed = false
    for (let i = 0; i < boxes.length; i++) {
      for (let j = i + 1; j < boxes.length; j++) {
        const a = boxes[i]!
        const b = boxes[j]!
        if (a.fixed && b.fixed) continue
        if (!sameRow(a, b)) continue
        const dist = Math.abs(
          centreX(a, cur[i]!, stageW) - centreX(b, cur[j]!, stageW),
        )
        const excess = (cur[i]! + cur[j]!) / 2 + gap - dist
        if (excess <= 0.5) continue
        // Total width to remove (centres stay put, so each side loses half).
        let need = excess * 2
        const canI = !a.fixed ? Math.max(0, cur[i]! - (a.minW ?? minW)) : 0
        const canJ = !b.fixed ? Math.max(0, cur[j]! - (b.minW ?? minW)) : 0
        if (canI + canJ <= 0) continue
        let cutI = 0
        let cutJ = 0
        // Wider shrinkable field first, down to the other one, then equally.
        const wi = cur[i]!
        const wj = cur[j]!
        if (canI > 0 && canJ > 0) {
          const diff = Math.abs(wi - wj)
          const first = Math.min(need, diff, wi > wj ? canI : canJ)
          if (wi > wj) cutI = first
          else cutJ = first
          need -= first
          const rest = Math.min(need / 2, canI - cutI, canJ - cutJ)
          cutI += rest
          cutJ += rest
          need -= rest * 2
          // Whatever one side cannot give, the other may.
          if (need > 0.01) {
            const extraI = Math.min(need, canI - cutI)
            cutI += extraI
            need -= extraI
            const extraJ = Math.min(need, canJ - cutJ)
            cutJ += extraJ
          }
        } else if (canI > 0) {
          cutI = Math.min(need, canI)
        } else {
          cutJ = Math.min(need, canJ)
        }
        if (cutI > 0.01 || cutJ > 0.01) {
          cur[i] = wi - cutI
          cur[j] = wj - cutJ
          changed = true
        }
      }
    }
    if (!changed) break
  }

  return cur.map((w, i) => (w < boxes[i]!.w - 0.5 ? Math.floor(w) : Infinity))
}

export interface NudgeResult {
  /** Vertical offset per field in px (0 = untouched). */
  dy: number[]
  /** Pairs still overlapping after the pass (clamped by stage or maxNudge). */
  remaining: number
}

/**
 * Pushes overlapping fields apart vertically (rect overlap including `gap`).
 * `boxes` carry the final width/height and unshifted centres; `stageW` is used
 * for the edge shift, `stageH` bounds the vertical range.
 */
export function computeNudges(
  boxes: LayoutBox[],
  stageW: number,
  stageH: number,
  opts: LayoutOptions = {},
): NudgeResult {
  const gap = opts.gap ?? DEFAULT_GAP
  const maxNudge = opts.maxNudge ?? DEFAULT_MAX_NUDGE
  const n = boxes.length
  const dy = new Array<number>(n).fill(0)
  const cxs = boxes.map((b) => centreX(b, b.w, stageW))

  const limits = (i: number): [number, number] => {
    const b = boxes[i]!
    const lo = Math.max(-maxNudge, b.h / 2 - b.cy)
    const hi = Math.min(maxNudge, stageH - b.h / 2 - b.cy)
    return [Math.min(lo, 0), Math.max(hi, 0)]
  }

  // Filled fields that stick out above/below the stage start pulled back in.
  boxes.forEach((b, i) => {
    if (b.fixed) return
    const [lo, hi] = limits(i)
    const top = b.cy - b.h / 2
    const bottom = b.cy + b.h / 2
    if (top < 0) dy[i] = Math.min(hi, -top)
    else if (bottom > stageH) dy[i] = Math.max(lo, stageH - bottom)
  })

  const overlapOf = (i: number, j: number): number => {
    const a = boxes[i]!
    const b = boxes[j]!
    const ox = (a.w + b.w) / 2 + gap - Math.abs(cxs[i]! - cxs[j]!)
    if (ox <= 0) return 0
    const oy = (a.h + b.h) / 2 + gap - Math.abs(a.cy + dy[i]! - (b.cy + dy[j]!))
    return oy > 0 ? oy : 0
  }

  for (let pass = 0; pass < MAX_PASSES; pass++) {
    let changed = false
    for (let i = 0; i < n; i++) {
      for (let j = i + 1; j < n; j++) {
        const a = boxes[i]!
        const b = boxes[j]!
        if (a.fixed && b.fixed) continue
        const oy = overlapOf(i, j)
        if (oy <= 0.5) continue
        const yi = a.cy + dy[i]!
        const yj = b.cy + dy[j]!
        // i above j (ties: lower index goes up).
        const dir = yi <= yj ? -1 : 1
        const move = (idx: number, d: number): number => {
          const [lo, hi] = limits(idx)
          const next = Math.min(hi, Math.max(lo, dy[idx]! + d))
          const applied = next - dy[idx]!
          dy[idx] = next
          return applied
        }
        let remaining = oy
        if (a.fixed) {
          remaining -= Math.abs(move(j, -dir * remaining))
        } else if (b.fixed) {
          remaining -= Math.abs(move(i, dir * remaining))
        } else {
          const half = remaining / 2
          const mi = Math.abs(move(i, dir * half))
          const mj = Math.abs(move(j, -dir * half))
          remaining -= mi + mj
          // One side hit its limit: let the other take the rest.
          if (remaining > 0.5) {
            if (mi < half - 0.01) remaining -= Math.abs(move(j, -dir * remaining))
            else if (mj < half - 0.01) remaining -= Math.abs(move(i, dir * remaining))
          }
        }
        if (remaining < oy - 0.01) changed = true
      }
    }
    if (!changed) break
  }

  let remainingPairs = 0
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      if (boxes[i]!.fixed && boxes[j]!.fixed) continue
      if (overlapOf(i, j) > 0.5) remainingPairs++
    }
  }
  return { dy: dy.map((v) => Math.round(v)), remaining: remainingPairs }
}

/** Number of overlapping field pairs (no gap), for tests and diagnostics. */
export function countOverlaps(
  boxes: LayoutBox[],
  stageW: number,
  dy?: number[],
): number {
  let count = 0
  for (let i = 0; i < boxes.length; i++) {
    for (let j = i + 1; j < boxes.length; j++) {
      const a = boxes[i]!
      const b = boxes[j]!
      const ox =
        (a.w + b.w) / 2 - Math.abs(centreX(a, a.w, stageW) - centreX(b, b.w, stageW))
      const oy =
        (a.h + b.h) / 2 -
        Math.abs(a.cy + (dy?.[i] ?? 0) - (b.cy + (dy?.[j] ?? 0)))
      if (ox > 0.5 && oy > 0.5) count++
    }
  }
  return count
}
