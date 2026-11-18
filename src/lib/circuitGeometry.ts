/**
 * Geometry for the circuit builder widget (CircuitBuilder): a breadboard grid, a tray with the
 * available parts and the DIN-style symbols of the tiles. Tiles are 72 x 72 viewBox units; every
 * symbol is drawn for the orientation "ports west / east" and rotated in 90 degree steps about the
 * tile centre (texts stay upright). All lengths are viewBox units, never screen pixels.
 * The component, the print SVG and the tests build on the same primitives and constants.
 */
import { circuitSymbolLabel } from './physikSvg'

export type CircuitKind =
  | 'battery'
  | 'lamp'
  | 'switch'
  | 'button'
  | 'changeover'
  | 'resistor'
  | 'ammeter'
  | 'voltmeter'
  | 'buzzer'
  | 'motor'
  | 'led'
  | 'fuse'
  | 'wire'
  | 'corner'
  | 'tee'

export const CIRCUIT_KINDS: CircuitKind[] = [
  'battery',
  'lamp',
  'switch',
  'button',
  'changeover',
  'resistor',
  'ammeter',
  'voltmeter',
  'buzzer',
  'motor',
  'led',
  'fuse',
  'wire',
  'corner',
  'tee',
]

/** Parts the learner can switch by tapping. */
export const CIRCUIT_SWITCH_KINDS: CircuitKind[] = ['switch', 'button', 'changeover']
/** Pure conductors: no own behaviour. */
export const CIRCUIT_WIRE_KINDS: CircuitKind[] = ['wire', 'corner', 'tee']
/** Consumers that react to current (lamp lights, motor turns, bell rings ...). */
export const CIRCUIT_LOAD_KINDS: CircuitKind[] = ['lamp', 'buzzer', 'motor', 'led', 'resistor']

export const isSwitchKind = (k: CircuitKind): boolean => CIRCUIT_SWITCH_KINDS.includes(k)
export const isWireKind = (k: CircuitKind): boolean => CIRCUIT_WIRE_KINDS.includes(k)
export const isLoadKind = (k: CircuitKind): boolean => CIRCUIT_LOAD_KINDS.includes(k)

/** Short German names; the symbol labels shared with physikSvg are reused, not copied. */
export const CIRCUIT_KIND_NAMES: Record<CircuitKind, string> = {
  battery: circuitSymbolLabel('battery'),
  lamp: circuitSymbolLabel('lamp'),
  switch: 'Schalter',
  button: 'Taster',
  changeover: 'Umschalter (Wechselschalter)',
  resistor: circuitSymbolLabel('resistor'),
  ammeter: circuitSymbolLabel('ammeter'),
  voltmeter: circuitSymbolLabel('voltmeter'),
  buzzer: circuitSymbolLabel('buzzer'),
  motor: circuitSymbolLabel('motor'),
  led: 'Leuchtdiode (LED)',
  fuse: 'Sicherung',
  wire: 'Leitung (gerade)',
  corner: 'Leitung (Ecke)',
  tee: 'Leitung (T-Abzweig)',
}

/** Name including the switch position, e.g. "Schalter (offen)". */
export const circuitKindStateName = (kind: CircuitKind, on: boolean): string => {
  if (kind === 'switch') return circuitSymbolLabel(on ? 'switchClosed' : 'switchOpen')
  if (kind === 'button') return `Taster (${on ? 'gedrückt' : 'losgelassen'})`
  if (kind === 'changeover') return `Umschalter (Stellung ${on ? 'B' : 'A'})`
  return CIRCUIT_KIND_NAMES[kind]
}

// ---------------------------------------------------------------- ports

/** Sides of a tile: 0 = north, 1 = east, 2 = south, 3 = west. */
export const SIDE_NAMES = ['oben', 'rechts', 'unten', 'links'] as const
export const SIDE_DELTA: Array<{ dc: number; dr: number }> = [
  { dc: 0, dr: -1 },
  { dc: 1, dr: 0 },
  { dc: 0, dr: 1 },
  { dc: -1, dr: 0 },
]

/**
 * Port sides at rotation 0, in electrical order: two-pole parts (plus, minus) or (in, out);
 * changeover (common, throw A, throw B). The battery has its plus pole at the west side.
 */
export const CIRCUIT_PORTS: Record<CircuitKind, number[]> = {
  battery: [3, 1],
  lamp: [3, 1],
  switch: [3, 1],
  button: [3, 1],
  changeover: [3, 0, 2],
  resistor: [3, 1],
  ammeter: [3, 1],
  voltmeter: [3, 1],
  buzzer: [3, 1],
  motor: [3, 1],
  led: [3, 1],
  fuse: [3, 1],
  wire: [3, 1],
  corner: [0, 1],
  tee: [1, 2, 3],
}

export const circuitPortSide = (kind: CircuitKind, index: number, rot: number): number =>
  (CIRCUIT_PORTS[kind][index]! + ((rot % 4) + 4) % 4) % 4

// ---------------------------------------------------------------- tile primitives

/** Side of one tile. */
export const CIRCUIT_TILE = 72
const C = CIRCUIT_TILE / 2
export const CIRCUIT_MARGIN = 12
export const CIRCUIT_LABEL_SIZE = 14
export const CIRCUIT_SYMBOL_TEXT_SIZE = 20
export const CIRCUIT_TILE_LABEL_SIZE = 12
export const CIRCUIT_PLUS_SIZE = 12
/** Longest tile label (characters); it must fit the tile corner. */
export const CIRCUIT_MAX_LABEL = 3
/** Text-width estimate: characters x font size x this factor. */
export const CIRCUIT_CHAR_WIDTH = 0.6
/** Movement (viewBox units) below which a pointer gesture counts as a tap. */
export const CIRCUIT_TAP_SLOP = 6
/** Smallest hit size of a control; the tiles themselves are much larger. */
export const CIRCUIT_MIN_HIT = 22
/** Space between the corner label and the tile border. */
export const CIRCUIT_LABEL_PAD = 3

export type CircuitRole = 'lead' | 'body' | 'cross' | 'dot' | 'text' | 'blade' | 'light'

export type CircuitPrim =
  | { t: 'line'; role: CircuitRole; x1: number; y1: number; x2: number; y2: number }
  | { t: 'poly'; role: CircuitRole; pts: Array<[number, number]>; closed: boolean }
  | { t: 'circle'; role: CircuitRole; cx: number; cy: number; r: number }
  | { t: 'text'; role: CircuitRole; x: number; y: number; size: number; text: string; anchor: 'middle' | 'start' }

const ln = (role: CircuitRole, x1: number, y1: number, x2: number, y2: number): CircuitPrim => ({ t: 'line', role, x1, y1, x2, y2 })
const poly = (role: CircuitRole, pts: Array<[number, number]>, closed = false): CircuitPrim => ({ t: 'poly', role, pts, closed })
const circ = (role: CircuitRole, cx: number, cy: number, r: number): CircuitPrim => ({ t: 'circle', role, cx, cy, r })
const txt = (x: number, y: number, size: number, text: string): CircuitPrim => ({ t: 'text', role: 'text', x, y, size, text, anchor: 'middle' })

const SYMBOL_R = 18
const DOT_R = 3.5

/** Symbol of a part at rotation 0 (ports west / east; see CIRCUIT_PORTS for the exceptions). */
const basePrims = (kind: CircuitKind, on: boolean): CircuitPrim[] => {
  switch (kind) {
    case 'battery':
      return [
        ln('lead', 0, C, 30, C),
        ln('body', 30, 14, 30, 58),
        ln('body', 42, 24, 42, 48),
        ln('lead', 42, C, CIRCUIT_TILE, C),
        txt(22, 17, CIRCUIT_PLUS_SIZE, '+'),
      ]
    case 'lamp':
      return [
        ln('lead', 0, C, C - SYMBOL_R, C),
        circ('body', C, C, SYMBOL_R),
        ln('cross', C - 12.7, C - 12.7, C + 12.7, C + 12.7),
        ln('cross', C + 12.7, C - 12.7, C - 12.7, C + 12.7),
        ln('lead', C + SYMBOL_R, C, CIRCUIT_TILE, C),
      ]
    case 'switch':
      return [
        ln('lead', 0, C, 20, C),
        circ('dot', 20, C, DOT_R),
        ln('blade', 20, C, 50, on ? C : 16),
        circ('dot', 52, C, DOT_R),
        ln('lead', 52, C, CIRCUIT_TILE, C),
      ]
    case 'button': {
      const y = on ? 36 : 26
      return [
        ln('lead', 0, C, 20, C),
        circ('dot', 20, C, DOT_R),
        circ('dot', 52, C, DOT_R),
        ln('lead', 52, C, CIRCUIT_TILE, C),
        ln('blade', 20, y, 52, y),
        ln('blade', C, y, C, y - 12),
        ln('blade', 28, y - 12, 44, y - 12),
      ]
    }
    case 'changeover':
      return [
        ln('lead', 0, C, 18, C),
        circ('dot', 18, C, DOT_R),
        ln('lead', C, 0, C, 18),
        ln('lead', C, 18, 52, 18),
        circ('dot', 52, 18, DOT_R),
        ln('lead', C, CIRCUIT_TILE, C, 54),
        ln('lead', C, 54, 52, 54),
        circ('dot', 52, 54, DOT_R),
        ln('blade', 18, C, 52, on ? 54 : 18),
      ]
    case 'resistor':
      return [
        ln('lead', 0, C, 16, C),
        poly('body', [[16, 26], [56, 26], [56, 46], [16, 46]], true),
        ln('lead', 56, C, CIRCUIT_TILE, C),
      ]
    case 'ammeter':
    case 'voltmeter':
    case 'motor':
      return [
        ln('lead', 0, C, C - SYMBOL_R, C),
        circ('body', C, C, SYMBOL_R),
        txt(C, C + 1, CIRCUIT_SYMBOL_TEXT_SIZE, kind === 'ammeter' ? 'A' : kind === 'voltmeter' ? 'V' : 'M'),
        ln('lead', C + SYMBOL_R, C, CIRCUIT_TILE, C),
      ]
    case 'buzzer':
      return [
        ln('lead', 0, C, 16, C),
        poly('body', [[16, 20], [44, 20], [56, C], [44, 52], [16, 52]], true),
        ln('lead', 56, C, CIRCUIT_TILE, C),
      ]
    case 'led':
      return [
        ln('lead', 0, C, 24, C),
        poly('body', [[24, 22], [24, 50], [48, C]], true),
        ln('body', 48, 22, 48, 50),
        ln('lead', 48, C, CIRCUIT_TILE, C),
        ln('light', 36, 17, 46, 7),
        poly('light', [[40, 7], [46, 7], [46, 13]]),
        ln('light', 46, 19, 56, 9),
        poly('light', [[50, 9], [56, 9], [56, 15]]),
      ]
    case 'fuse':
      return [
        ln('lead', 0, C, 16, C),
        poly('body', [[16, 28], [56, 28], [56, 44], [16, 44]], true),
        ln('body', 16, C, 56, C),
        ln('lead', 56, C, CIRCUIT_TILE, C),
      ]
    case 'wire':
      return [ln('lead', 0, C, CIRCUIT_TILE, C)]
    case 'corner':
      return [poly('lead', [[C, 0], [C, C], [CIRCUIT_TILE, C]])]
    case 'tee':
      return [ln('lead', 0, C, CIRCUIT_TILE, C), ln('lead', C, C, C, CIRCUIT_TILE), circ('dot', C, C, DOT_R)]
  }
}

/** Rotates a point by `rot` quarter turns clockwise about the tile centre. */
export const circuitRotatePoint = (x: number, y: number, rot: number): [number, number] => {
  let px = x
  let py = y
  for (let i = 0; i < (((rot % 4) + 4) % 4); i++) {
    const dx = px - C
    const dy = py - C
    px = C - dy
    py = C + dx
  }
  return [px, py]
}

/** Symbol primitives of a part in tile coordinates (0..72), rotated; `on` = switch position. */
export const circuitTilePrims = (kind: CircuitKind, rot: number, on = false): CircuitPrim[] =>
  basePrims(kind, on).map((p): CircuitPrim => {
    switch (p.t) {
      case 'line': {
        const [x1, y1] = circuitRotatePoint(p.x1, p.y1, rot)
        const [x2, y2] = circuitRotatePoint(p.x2, p.y2, rot)
        return { ...p, x1, y1, x2, y2 }
      }
      case 'poly':
        return { ...p, pts: p.pts.map(([x, y]) => circuitRotatePoint(x, y, rot)) }
      case 'circle': {
        const [cx, cy] = circuitRotatePoint(p.cx, p.cy, rot)
        return { ...p, cx, cy }
      }
      case 'text': {
        const [x, y] = circuitRotatePoint(p.x, p.y, rot)
        return { ...p, x, y }
      }
    }
  })

export const circuitPolyPath = (pts: Array<[number, number]>, closed: boolean): string =>
  pts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x} ${y}`).join(' ') + (closed ? ' Z' : '')

export interface TextBox {
  x0: number
  x1: number
  y0: number
  y1: number
}

export const circuitTextBox = (t: { x: number; y: number; size: number; text: string; anchor: 'middle' | 'start' | 'end' }): TextBox => {
  const w = t.text.length * t.size * CIRCUIT_CHAR_WIDTH
  const x0 = t.anchor === 'middle' ? t.x - w / 2 : t.anchor === 'end' ? t.x - w : t.x
  return { x0, x1: x0 + w, y0: t.y - t.size / 2, y1: t.y + t.size / 2 }
}

/** Bounding box of a primitive in tile coordinates. */
export const circuitPrimBounds = (p: CircuitPrim): TextBox => {
  switch (p.t) {
    case 'line':
      return { x0: Math.min(p.x1, p.x2), x1: Math.max(p.x1, p.x2), y0: Math.min(p.y1, p.y2), y1: Math.max(p.y1, p.y2) }
    case 'poly': {
      const xs = p.pts.map((q) => q[0])
      const ys = p.pts.map((q) => q[1])
      return { x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys) }
    }
    case 'circle':
      return { x0: p.cx - p.r, x1: p.cx + p.r, y0: p.cy - p.r, y1: p.cy + p.r }
    case 'text':
      return circuitTextBox(p)
  }
}

/** Where the corner label of a tile sits (tile coordinates, text anchored at its start). */
export const circuitTileLabelPos = (): { x: number; y: number } => ({
  x: CIRCUIT_LABEL_PAD,
  y: CIRCUIT_LABEL_PAD + CIRCUIT_TILE_LABEL_SIZE / 2,
})

// ---------------------------------------------------------------- layout

export interface CircuitLayout {
  w: number
  h: number
  cols: number
  rows: number
  boardX: number
  boardY: number
  boardTitleY: number
  trayX: number
  trayY: number
  trayTitleY: number
  trayCols: number
  trayRows: number
  stockCount: number
}

export const CIRCUIT_BOARD_TITLE = 'Steckbrett'
export const CIRCUIT_TRAY_TITLE = 'Vorrat'
export const CIRCUIT_MIN_COLS = 2
export const CIRCUIT_MAX_COLS = 6
export const CIRCUIT_MIN_ROWS = 2
export const CIRCUIT_MAX_ROWS = 5
export const CIRCUIT_MAX_STOCK = 18
export const CIRCUIT_MAX_SWITCHES = 6
export const CIRCUIT_DEFAULT_COLS = 4
export const CIRCUIT_DEFAULT_ROWS = 3

export const circuitLayout = (cols: number, rows: number, stockCount: number): CircuitLayout => {
  const trayCols = Math.max(cols, stockCount > 8 ? 6 : 4)
  const trayRows = Math.max(1, Math.ceil(stockCount / trayCols))
  const w = trayCols * CIRCUIT_TILE + 2 * CIRCUIT_MARGIN
  const boardTitleY = CIRCUIT_MARGIN + CIRCUIT_LABEL_SIZE / 2
  const boardY = boardTitleY + CIRCUIT_LABEL_SIZE
  const trayTitleY = boardY + rows * CIRCUIT_TILE + CIRCUIT_MARGIN + CIRCUIT_LABEL_SIZE / 2
  const trayY = trayTitleY + CIRCUIT_LABEL_SIZE
  return {
    w,
    h: trayY + trayRows * CIRCUIT_TILE + CIRCUIT_MARGIN,
    cols,
    rows,
    boardX: (w - cols * CIRCUIT_TILE) / 2,
    boardY,
    boardTitleY,
    trayX: CIRCUIT_MARGIN,
    trayY,
    trayTitleY,
    trayCols,
    trayRows,
    stockCount,
  }
}

export interface SvgPoint {
  x: number
  y: number
}

export const circuitCellOrigin = (l: CircuitLayout, col: number, row: number): SvgPoint => ({
  x: l.boardX + col * CIRCUIT_TILE,
  y: l.boardY + row * CIRCUIT_TILE,
})

export const circuitTrayOrigin = (l: CircuitLayout, index: number): SvgPoint => ({
  x: l.trayX + (index % l.trayCols) * CIRCUIT_TILE,
  y: l.trayY + Math.floor(index / l.trayCols) * CIRCUIT_TILE,
})

/** Cell under an svg point, or null outside the board. */
export const circuitCellAt = (l: CircuitLayout, p: SvgPoint): { col: number; row: number } | null => {
  const col = Math.floor((p.x - l.boardX) / CIRCUIT_TILE)
  const row = Math.floor((p.y - l.boardY) / CIRCUIT_TILE)
  return col >= 0 && col < l.cols && row >= 0 && row < l.rows ? { col, row } : null
}

/** Grab offset: pointer position relative to the tile origin when the gesture starts. */
export const circuitGrabOffset = (origin: SvgPoint, pointer: SvgPoint): SvgPoint => ({ x: pointer.x - origin.x, y: pointer.y - origin.y })

/** Top-left of the dragged tile for a pointer position (the tile keeps its grab offset). */
export const circuitGhostOrigin = (pointer: SvgPoint, offset: SvgPoint): SvgPoint => ({ x: pointer.x - offset.x, y: pointer.y - offset.y })

/** Cell a dragged tile would land in: the cell under the tile centre. */
export const circuitDropCell = (l: CircuitLayout, pointer: SvgPoint, offset: SvgPoint): { col: number; row: number } | null => {
  const g = circuitGhostOrigin(pointer, offset)
  return circuitCellAt(l, { x: g.x + CIRCUIT_TILE / 2, y: g.y + CIRCUIT_TILE / 2 })
}

export const circuitMoved = (a: SvgPoint, b: SvgPoint): boolean => Math.hypot(a.x - b.x, a.y - b.y) > CIRCUIT_TAP_SLOP

/** Arrow-key movement of the board cursor, clamped to the board. */
export const circuitKeyMove = (key: string, col: number, row: number, cols: number, rows: number): { col: number; row: number } | null => {
  const d = key === 'ArrowLeft' ? [-1, 0] : key === 'ArrowRight' ? [1, 0] : key === 'ArrowUp' ? [0, -1] : key === 'ArrowDown' ? [0, 1] : null
  if (!d) return null
  return { col: Math.min(cols - 1, Math.max(0, col + d[0]!)), row: Math.min(rows - 1, Math.max(0, row + d[1]!)) }
}

/** All texts of the widget frame with their positions (for the fit test and the print svg). */
export const circuitFrameTexts = (l: CircuitLayout): Array<{ x: number; y: number; size: number; text: string; anchor: 'start' }> => [
  { x: CIRCUIT_MARGIN, y: l.boardTitleY, size: CIRCUIT_LABEL_SIZE, text: CIRCUIT_BOARD_TITLE, anchor: 'start' },
  { x: CIRCUIT_MARGIN, y: l.trayTitleY, size: CIRCUIT_LABEL_SIZE, text: CIRCUIT_TRAY_TITLE, anchor: 'start' },
]
