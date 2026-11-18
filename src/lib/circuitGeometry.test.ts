import { describe, expect, it } from 'vitest'
import {
  CIRCUIT_KINDS,
  CIRCUIT_LABEL_SIZE,
  CIRCUIT_MAX_STOCK,
  CIRCUIT_MIN_HIT,
  CIRCUIT_PORTS,
  CIRCUIT_TILE,
  CIRCUIT_MAX_LABEL,
  circuitCellAt,
  circuitCellOrigin,
  circuitDropCell,
  circuitFrameTexts,
  circuitGrabOffset,
  circuitKeyMove,
  circuitLayout,
  circuitMoved,
  circuitPortSide,
  circuitPrimBounds,
  circuitRotatePoint,
  circuitTextBox,
  circuitTileLabelPos,
  circuitTilePrims,
  circuitTrayOrigin,
  CIRCUIT_TILE_LABEL_SIZE,
} from './circuitGeometry'

describe('circuit tiles', () => {
  it('every symbol in every rotation and switch state stays inside its tile, texts included', () => {
    for (const kind of CIRCUIT_KINDS) {
      for (let rot = 0; rot < 4; rot++) {
        for (const on of [false, true]) {
          for (const p of circuitTilePrims(kind, rot, on)) {
            const b = circuitPrimBounds(p)
            expect({ kind, rot, ok: b.x0 >= -0.01 && b.y0 >= -0.01 && b.x1 <= CIRCUIT_TILE + 0.01 && b.y1 <= CIRCUIT_TILE + 0.01 }).toEqual({ kind, rot, ok: true })
          }
        }
      }
    }
  })

  it('rotation turns the ports clockwise; every port has a lead reaching the tile edge', () => {
    expect(circuitPortSide('lamp', 0, 0)).toBe(3)
    expect(circuitPortSide('lamp', 1, 1)).toBe(2)
    expect(circuitPortSide('corner', 0, 3)).toBe(3)
    expect(circuitRotatePoint(CIRCUIT_TILE, CIRCUIT_TILE / 2, 1)).toEqual([CIRCUIT_TILE / 2, CIRCUIT_TILE])
    const mid = CIRCUIT_TILE / 2
    const edge = [
      [mid, 0],
      [CIRCUIT_TILE, mid],
      [mid, CIRCUIT_TILE],
      [0, mid],
    ]
    for (const kind of CIRCUIT_KINDS) {
      for (let rot = 0; rot < 4; rot++) {
        const prims = circuitTilePrims(kind, rot, false)
        CIRCUIT_PORTS[kind].forEach((_, i) => {
          const [ex, ey] = edge[circuitPortSide(kind, i, rot)]!
          const touches = prims.some((p) => {
            if (p.t === 'line') return (p.x1 === ex && p.y1 === ey) || (p.x2 === ex && p.y2 === ey)
            if (p.t === 'poly') return p.pts.some(([x, y]) => x === ex && y === ey)
            return false
          })
          expect({ kind, rot, i, touches }).toEqual({ kind, rot, i, touches: true })
        })
      }
    }
  })

  it('texts stay upright and the corner label fits the tile', () => {
    const t = circuitTilePrims('ammeter', 1).find((p) => p.t === 'text')
    expect(t && t.t === 'text' && t.text).toBe('A')
    const lp = circuitTileLabelPos()
    const box = circuitTextBox({ ...lp, size: CIRCUIT_TILE_LABEL_SIZE, text: 'X'.repeat(CIRCUIT_MAX_LABEL), anchor: 'start' })
    expect(box.x1).toBeLessThanOrEqual(CIRCUIT_TILE)
    expect(box.y0).toBeGreaterThanOrEqual(0)
  })
})

describe('circuit layout and pointer maths', () => {
  it('hit areas are large enough', () => {
    expect(CIRCUIT_TILE).toBeGreaterThanOrEqual(CIRCUIT_MIN_HIT)
    expect(CIRCUIT_MIN_HIT).toBeGreaterThanOrEqual(22)
  })

  it('board cells, tray slots and frame texts all lie inside the viewBox', () => {
    for (const [cols, rows, n] of [[4, 3, 9], [2, 2, 2], [6, 5, CIRCUIT_MAX_STOCK], [3, 4, 12]] as const) {
      const l = circuitLayout(cols, rows, n)
      const o = circuitCellOrigin(l, cols - 1, rows - 1)
      expect(circuitCellOrigin(l, 0, 0).x).toBeGreaterThanOrEqual(0)
      expect(o.x + CIRCUIT_TILE).toBeLessThanOrEqual(l.w)
      expect(o.y + CIRCUIT_TILE).toBeLessThanOrEqual(l.h)
      const last = circuitTrayOrigin(l, n - 1)
      expect(last.x + CIRCUIT_TILE).toBeLessThanOrEqual(l.w)
      expect(last.y + CIRCUIT_TILE).toBeLessThanOrEqual(l.h)
      expect(circuitTrayOrigin(l, 0).y).toBeGreaterThan(o.y + CIRCUIT_TILE)
      for (const t of circuitFrameTexts(l)) {
        const b = circuitTextBox(t)
        expect(b.x0).toBeGreaterThanOrEqual(0)
        expect(b.x1).toBeLessThanOrEqual(l.w)
        expect(b.y0).toBeGreaterThanOrEqual(0)
        expect(b.y1).toBeLessThanOrEqual(l.h)
        expect(t.size).toBe(CIRCUIT_LABEL_SIZE)
      }
    }
  })

  it('cell lookup, grab offset and drop cell use the tile centre', () => {
    const l = circuitLayout(4, 3, 6)
    const o = circuitCellOrigin(l, 2, 1)
    expect(circuitCellAt(l, { x: o.x + 5, y: o.y + 5 })).toEqual({ col: 2, row: 1 })
    expect(circuitCellAt(l, { x: o.x - 1, y: o.y + 5 })).toEqual({ col: 1, row: 1 })
    expect(circuitCellAt(l, { x: 0, y: 0 })).toBeNull()
    const tray = circuitTrayOrigin(l, 0)
    expect(circuitCellAt(l, { x: tray.x + 5, y: tray.y + 5 })).toBeNull()
    // grabbed at the tile corner: dropping with the tile centre over cell (2,1) lands there
    const off = circuitGrabOffset(tray, { x: tray.x + 3, y: tray.y + 3 })
    expect(off).toEqual({ x: 3, y: 3 })
    expect(circuitDropCell(l, { x: o.x + 3 + 2, y: o.y + 3 + 2 }, off)).toEqual({ col: 2, row: 1 })
    expect(circuitDropCell(l, { x: tray.x + 3, y: tray.y + 3 }, off)).toBeNull()
  })

  it('tap slop and arrow-key movement', () => {
    expect(circuitMoved({ x: 0, y: 0 }, { x: 2, y: 2 })).toBe(false)
    expect(circuitMoved({ x: 0, y: 0 }, { x: 8, y: 0 })).toBe(true)
    expect(circuitKeyMove('ArrowLeft', 0, 1, 4, 3)).toEqual({ col: 0, row: 1 })
    expect(circuitKeyMove('ArrowDown', 1, 2, 4, 3)).toEqual({ col: 1, row: 2 })
    expect(circuitKeyMove('ArrowRight', 1, 1, 4, 3)).toEqual({ col: 2, row: 1 })
    expect(circuitKeyMove('x', 1, 1, 4, 3)).toBeNull()
  })
})
