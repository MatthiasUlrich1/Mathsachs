/**
 * Geometry and logic for the ray diagram widget (RayDiagram): an optical bench with one
 * element (plane mirror, convex lens, concave mirror), an object arrow and a grid.
 * Grid coordinates are integers: x to the right (the element stands at x = 0), y up
 * (the optical axis is y = 0). All SVG lengths are viewBox units, never screen pixels.
 * The component and the print SVG both build on `rayBodyPrims`, so sizes live here once.
 */

export type RayElement = 'planeMirror' | 'convexLens' | 'concaveMirror'
export type RayKind = 'parallel' | 'focal' | 'central' | 'reflection'
export type RayMode = 'construct' | 'image'

export const RAY_ELEMENTS: RayElement[] = ['planeMirror', 'convexLens', 'concaveMirror']
export const RAY_KINDS: RayKind[] = ['parallel', 'focal', 'central', 'reflection']

export const RAY_ELEMENT_NAMES: Record<RayElement, string> = {
  planeMirror: 'Ebener Spiegel',
  convexLens: 'Sammellinse',
  concaveMirror: 'Hohlspiegel',
}

export const RAY_KIND_NAMES: Record<RayKind, string> = {
  parallel: 'Parallelstrahl',
  focal: 'Brennpunktstrahl',
  central: 'Mittelpunktstrahl',
  reflection: 'Reflexionsstrahl',
}

export interface GridPoint {
  x: number
  y: number
}

export interface SvgPoint {
  x: number
  y: number
}

export interface RaySpec {
  element: RayElement
  /** Distance of the object from the element in cells (object foot at x = -g). */
  objectDistance: number
  /** Object height in cells (tip at y = h). */
  objectHeight: number
  /** Focal length in cells (lens and concave mirror only). */
  focalLength?: number
  /** Rays the learner has to complete (construct mode); empty in image mode. */
  rays: RayKind[]
  /** Plane mirror: height of the point where each `reflection` ray meets the mirror. */
  hits?: number[]
  /** Plane mirror: draw the normal (Einfallslot) at every hit point. */
  showNormal?: boolean
}

// ---------------------------------------------------------------- constants (shared with the component)

/** Side of one grid cell. */
export const RAY_CELL = 28
export const RAY_HALF_COLS = 10
export const RAY_HALF_ROWS = 5
export const RAY_MARGIN = 28
export const RAY_VIEWBOX = {
  w: 2 * RAY_HALF_COLS * RAY_CELL + 2 * RAY_MARGIN,
  h: 2 * RAY_HALF_ROWS * RAY_CELL + 2 * RAY_MARGIN,
} as const
/** SVG position of the grid origin (element x axis crossing). */
export const RAY_ORIGIN: SvgPoint = {
  x: RAY_MARGIN + RAY_HALF_COLS * RAY_CELL,
  y: RAY_MARGIN + RAY_HALF_ROWS * RAY_CELL,
}

/** Visible handle radius and (invisible) hit radius; the hit radius must be at least 22. */
export const RAY_HANDLE_RADIUS = 9
export const RAY_HIT_RADIUS = 24
export const RAY_LABEL_SIZE = 14
export const RAY_NUMBER_SIZE = 14
/** Text-width estimate: characters x font size x this factor. */
export const RAY_CHAR_WIDTH = 0.6
/** Shortest drawn outgoing ray (cells); shorter pieces carry no direction. */
export const RAY_MIN_LEN = 2
export const RAY_DEFAULT_POINT_TOL = 1
export const RAY_DEFAULT_ANGLE_TOL = 6
export const RAY_MAX_POINT_TOL = 1.5
export const RAY_MAX_ANGLE_TOL = 15
/** Where the keyboard marker of the image mode starts (independent of the solution). */
export const RAY_IMAGE_KEY_START: GridPoint = { x: 0, y: 0 }

const EPS = 1e-9
const norm0 = (n: number) => (n === 0 ? 0 : n)
const rd = (n: number) => Math.round(n * 100) / 100
const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n))
const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b))

// ---------------------------------------------------------------- coordinates

export const rayToSvg = (g: GridPoint): SvgPoint => ({
  x: RAY_ORIGIN.x + g.x * RAY_CELL,
  y: RAY_ORIGIN.y - g.y * RAY_CELL,
})

/** Snaps a SVG point to the nearest grid point inside the field. */
export const raySnap = (p: SvgPoint): GridPoint => ({
  x: norm0(clamp(Math.round((p.x - RAY_ORIGIN.x) / RAY_CELL), -RAY_HALF_COLS, RAY_HALF_COLS)),
  y: norm0(clamp(Math.round((RAY_ORIGIN.y - p.y) / RAY_CELL), -RAY_HALF_ROWS, RAY_HALF_ROWS)),
})

export const rayInField = (g: GridPoint): boolean =>
  Number.isInteger(g.x) && Number.isInteger(g.y) && Math.abs(g.x) <= RAY_HALF_COLS && Math.abs(g.y) <= RAY_HALF_ROWS

/** Offset from the pointer to the centre of the grabbed handle (so it does not jump). */
export const rayGrabOffset = (handle: GridPoint, pointer: SvgPoint): SvgPoint => {
  const h = rayToSvg(handle)
  return { x: h.x - pointer.x, y: h.y - pointer.y }
}

export const rayPointFromPointer = (pointer: SvgPoint, offset: SvgPoint): GridPoint =>
  raySnap({ x: pointer.x + offset.x, y: pointer.y + offset.y })

/** Arrow keys move one cell; `current` null starts from `base`. Other keys return null. */
export const rayKeyPoint = (key: string, current: GridPoint | null, base: GridPoint): GridPoint | null => {
  const d: Record<string, GridPoint> = {
    ArrowLeft: { x: -1, y: 0 },
    ArrowRight: { x: 1, y: 0 },
    ArrowUp: { x: 0, y: 1 },
    ArrowDown: { x: 0, y: -1 },
  }
  const step = d[key]
  if (!step) return null
  const from = current ?? base
  return raySnap(rayToSvg({ x: from.x + step.x, y: from.y + step.y }))
}

export const samePoint = (a: GridPoint | null, b: GridPoint | null): boolean =>
  a === null || b === null ? a === b : a.x === b.x && a.y === b.y

// ---------------------------------------------------------------- optics

const hasFocus = (e: RayElement): boolean => e === 'convexLens' || e === 'concaveMirror'
const focal = (s: RaySpec): number => s.focalLength ?? Number.NaN

/** Top of the object arrow, in grid coordinates. */
export const rayObjectTip = (s: RaySpec): GridPoint => ({ x: -s.objectDistance, y: s.objectHeight })

/** Image distance b of the thin-lens / mirror equation 1/f = 1/g + 1/b (negative = virtual); null at g = f. */
export const rayImageDistance = (s: RaySpec): number | null => {
  if (!hasFocus(s.element)) return s.objectDistance
  const g = s.objectDistance
  const f = focal(s)
  if (!Number.isFinite(f) || Math.abs(g - f) < EPS) return null
  return (g * f) / (g - f)
}

/** Exact (possibly fractional) image position; null if there is none (g = f). */
export const rayImagePoint = (s: RaySpec): { x: number; y: number } | null => {
  const b = rayImageDistance(s)
  if (b === null) return null
  if (s.element === 'planeMirror') return { x: s.objectDistance, y: s.objectHeight }
  const y = (-s.objectHeight * b) / s.objectDistance
  return { x: s.element === 'convexLens' ? b : -b, y }
}

/** Grid point of the image for tasks (rounded; validated to be exact). */
export const rayImageGrid = (s: RaySpec): GridPoint | null => {
  const p = rayImagePoint(s)
  return p ? { x: norm0(Math.round(p.x)), y: norm0(Math.round(p.y)) } : null
}

/** Meeting points of the requested rays on the element (all on x = 0). */
export const rayHitPoints = (s: RaySpec): GridPoint[] => {
  let reflection = 0
  return s.rays.map((k): GridPoint => {
    if (k === 'parallel') return { x: 0, y: s.objectHeight }
    if (k === 'central') return { x: 0, y: 0 }
    if (k === 'focal') return { x: 0, y: (s.objectHeight * focal(s)) / (focal(s) - s.objectDistance) }
    return { x: 0, y: (s.hits ?? [])[reflection++] ?? Number.NaN }
  })
}

/** Direction (not normalised) of the incident part of each ray: from the object tip to the hit point. */
export const rayIncidentDirs = (s: RaySpec): GridPoint[] => {
  const tip = rayObjectTip(s)
  return rayHitPoints(s).map((h) => ({ x: h.x - tip.x, y: h.y - tip.y }))
}

/** Expected direction of each ray after the element. */
export const rayExpectedDirs = (s: RaySpec): GridPoint[] => {
  const g = s.objectDistance
  const h = s.objectHeight
  const f = focal(s)
  const hits = rayHitPoints(s)
  return s.rays.map((k, i): GridPoint => {
    if (s.element === 'planeMirror') return { x: -g, y: hits[i]!.y - h }
    const mirror = s.element === 'concaveMirror'
    if (k === 'parallel') return mirror ? { x: -f, y: -h } : { x: f, y: -h }
    if (k === 'focal') return { x: mirror ? -1 : 1, y: 0 }
    return mirror ? { x: -g, y: -h } : { x: g, y: -h }
  })
}

const vecLen = (v: GridPoint) => Math.hypot(v.x, v.y)

/** Angle between two direction vectors in degrees (0..180). */
export const rayAngleBetween = (a: GridPoint, b: GridPoint): number => {
  const la = vecLen(a)
  const lb = vecLen(b)
  if (la < EPS || lb < EPS) return 180
  const c = clamp((a.x * b.x + a.y * b.y) / (la * lb), -1, 1)
  return (Math.acos(c) * 180) / Math.PI
}

/** Whether `end` is a correct end point of ray `k` (direction within the angle tolerance, long enough). */
export const rayEndCorrect = (s: RaySpec, k: number, end: GridPoint | null, angleTol: number): boolean => {
  if (!end) return false
  const hit = rayHitPoints(s)[k]
  const dir = rayExpectedDirs(s)[k]
  if (!hit || !dir) return false
  const v = { x: end.x - hit.x, y: end.y - hit.y }
  return vecLen(v) >= RAY_MIN_LEN - EPS && rayAngleBetween(v, dir) <= angleTol + EPS
}

export const rayConstructCorrect = (s: RaySpec, ends: Array<GridPoint | null>, angleTol: number): boolean =>
  s.rays.length > 0 && ends.length === s.rays.length && s.rays.every((_, k) => rayEndCorrect(s, k, ends[k] ?? null, angleTol))

export const rayImageCorrect = (s: RaySpec, point: GridPoint | null, tol: number): boolean => {
  if (!point) return false
  const img = rayImagePoint(s)
  return img !== null && Math.hypot(point.x - img.x, point.y - img.y) <= tol + EPS
}

/** The first exact grid point on the expected ray that is long enough and inside the field. */
export const raySampleEnd = (s: RaySpec, k: number): GridPoint | null => {
  const hit = rayHitPoints(s)[k]
  const dir = rayExpectedDirs(s)[k]
  if (!hit || !dir || !Number.isInteger(hit.y) || !Number.isInteger(dir.x) || !Number.isInteger(dir.y)) return null
  const g = gcd(dir.x, dir.y)
  if (g === 0) return null
  const p = { x: dir.x / g, y: dir.y / g }
  for (let m = 1; m <= 2 * RAY_HALF_COLS; m++) {
    const e = { x: hit.x + m * p.x, y: hit.y + m * p.y }
    if (!rayInField(e)) return null
    if (vecLen({ x: m * p.x, y: m * p.y }) >= RAY_MIN_LEN - EPS) return { x: norm0(e.x), y: norm0(e.y) }
  }
  return null
}

/** Where the expected ray leaves the field (for the solution display). */
export const rayFieldExit = (hit: GridPoint, dir: GridPoint): GridPoint => {
  let t = Infinity
  if (dir.x > EPS) t = Math.min(t, (RAY_HALF_COLS - hit.x) / dir.x)
  if (dir.x < -EPS) t = Math.min(t, (-RAY_HALF_COLS - hit.x) / dir.x)
  if (dir.y > EPS) t = Math.min(t, (RAY_HALF_ROWS - hit.y) / dir.y)
  if (dir.y < -EPS) t = Math.min(t, (-RAY_HALF_ROWS - hit.y) / dir.y)
  if (!Number.isFinite(t)) t = 0
  return { x: hit.x + t * dir.x, y: hit.y + t * dir.y }
}

// ---------------------------------------------------------------- drawing primitives

export type RayRole =
  | 'grid'
  | 'axis'
  | 'element'
  | 'hatch'
  | 'focus'
  | 'object'
  | 'incident'
  | 'normal'
  | 'label'
  | 'student'
  | 'solution'
  | 'image'

export type RayPrim =
  | { t: 'line'; role: RayRole; x1: number; y1: number; x2: number; y2: number }
  | { t: 'path'; role: RayRole; d: string; fill?: boolean }
  | { t: 'circle'; role: RayRole; cx: number; cy: number; r: number }
  | { t: 'text'; role: RayRole; x: number; y: number; text: string; size: number; anchor: 'start' | 'middle' | 'end' }

const FIELD = {
  left: RAY_ORIGIN.x - RAY_HALF_COLS * RAY_CELL,
  right: RAY_ORIGIN.x + RAY_HALF_COLS * RAY_CELL,
  top: RAY_ORIGIN.y - RAY_HALF_ROWS * RAY_CELL,
  bottom: RAY_ORIGIN.y + RAY_HALF_ROWS * RAY_CELL,
}

/** Small filled triangle pointing along (dx, dy) with its tip at (x, y), SVG units. */
export const rayArrowHead = (x: number, y: number, dx: number, dy: number, size = 9): string => {
  const l = Math.hypot(dx, dy) || 1
  const ux = dx / l
  const uy = dy / l
  const bx = x - ux * size
  const by = y - uy * size
  const px = -uy * (size * 0.45)
  const py = ux * (size * 0.45)
  return `M ${rd(x)} ${rd(y)} L ${rd(bx + px)} ${rd(by + py)} L ${rd(bx - px)} ${rd(by - py)} Z`
}

const line = (role: RayRole, a: SvgPoint, b: SvgPoint): RayPrim => ({ t: 'line', role, x1: rd(a.x), y1: rd(a.y), x2: rd(b.x), y2: rd(b.y) })

/** Label of the element, F markers, ray numbers etc. all use these texts. */
export const rayElementLabel = (s: RaySpec): string => RAY_ELEMENT_NAMES[s.element]

/** Everything of the bench that is given in the task (no student input, no solution). */
export const rayBodyPrims = (s: RaySpec): RayPrim[] => {
  const prims: RayPrim[] = []
  const o = RAY_ORIGIN
  // grid
  let grid = ''
  for (let i = -RAY_HALF_COLS; i <= RAY_HALF_COLS; i++) grid += `M ${o.x + i * RAY_CELL} ${FIELD.top} V ${FIELD.bottom} `
  for (let j = -RAY_HALF_ROWS; j <= RAY_HALF_ROWS; j++) grid += `M ${FIELD.left} ${o.y + j * RAY_CELL} H ${FIELD.right} `
  prims.push({ t: 'path', role: 'grid', d: grid.trim() })
  // optical axis
  prims.push(line('axis', { x: FIELD.left, y: o.y }, { x: FIELD.right, y: o.y }))
  // element
  prims.push(line('element', { x: o.x, y: FIELD.top }, { x: o.x, y: FIELD.bottom }))
  if (s.element === 'convexLens') {
    prims.push({ t: 'path', role: 'element', fill: true, d: rayArrowHead(o.x, FIELD.top, 0, -1, 12) })
    prims.push({ t: 'path', role: 'element', fill: true, d: rayArrowHead(o.x, FIELD.bottom, 0, 1, 12) })
  } else {
    let hatch = ''
    for (let y = FIELD.top; y < FIELD.bottom; y += RAY_CELL / 2) hatch += `M ${o.x} ${y} L ${o.x + 9} ${y + 9} `
    prims.push({ t: 'path', role: 'hatch', d: hatch.trim() })
  }
  prims.push({ t: 'text', role: 'label', x: o.x, y: RAY_MARGIN / 2, text: rayElementLabel(s), size: RAY_LABEL_SIZE, anchor: 'middle' })
  // focal points
  if (hasFocus(s.element) && Number.isFinite(focal(s))) {
    const f = focal(s)
    const marks: Array<[number, string]> = s.element === 'convexLens' ? [[-f, 'F'], [f, "F'"]] : [[-f, 'F']]
    for (const [gx, name] of marks) {
      const p = rayToSvg({ x: gx, y: 0 })
      prims.push({ t: 'circle', role: 'focus', cx: p.x, cy: p.y, r: 3.5 })
      prims.push({ t: 'text', role: 'label', x: p.x, y: p.y + 18, text: name, size: RAY_LABEL_SIZE, anchor: 'middle' })
    }
  }
  // object
  const foot = rayToSvg({ x: -s.objectDistance, y: 0 })
  const tip = rayToSvg(rayObjectTip(s))
  prims.push(line('object', foot, tip))
  prims.push({ t: 'path', role: 'object', fill: true, d: rayArrowHead(tip.x, tip.y, 0, -1, 11) })
  // incident parts of the requested rays (the part to be completed starts at the hit point)
  const hits = rayHitPoints(s)
  hits.forEach((h, k) => {
    const hp = rayToSvg(h)
    prims.push(line('incident', tip, hp))
    const mid = { x: (tip.x + hp.x) / 2, y: (tip.y + hp.y) / 2 }
    prims.push({ t: 'path', role: 'incident', fill: true, d: rayArrowHead(mid.x + (hp.x - tip.x) * 0.05, mid.y + (hp.y - tip.y) * 0.05, hp.x - tip.x, hp.y - tip.y, 9) })
    prims.push({ t: 'text', role: 'label', x: hp.x - 12, y: hp.y - 10, text: String(k + 1), size: RAY_NUMBER_SIZE, anchor: 'end' })
    if (s.element === 'planeMirror' && s.showNormal) {
      prims.push(line('normal', { x: o.x - 3 * RAY_CELL, y: hp.y }, { x: o.x, y: hp.y }))
    }
  })
  return prims
}

/** What the learner has drawn: a segment from every hit point to its end. */
export const rayStudentPrims = (s: RaySpec, ends: Array<GridPoint | null>): RayPrim[] => {
  const hits = rayHitPoints(s)
  const prims: RayPrim[] = []
  ends.forEach((e, k) => {
    const h = hits[k]
    if (!e || !h) return
    prims.push(line('student', rayToSvg(h), rayToSvg(e)))
  })
  return prims
}

/** The expected rays and the image marker (only shown once the task is closed). */
export const raySolutionPrims = (s: RaySpec, mode: RayMode): RayPrim[] => {
  const prims: RayPrim[] = []
  if (mode === 'construct') {
    const hits = rayHitPoints(s)
    const dirs = rayExpectedDirs(s)
    hits.forEach((h, k) => {
      const d = dirs[k]!
      prims.push(line('solution', rayToSvg(h), rayToSvg(rayFieldExit(h, d))))
    })
    return prims
  }
  const img = rayImagePoint(s)
  if (img) {
    const p = rayToSvg(img)
    prims.push({ t: 'circle', role: 'image', cx: rd(p.x), cy: rd(p.y), r: RAY_HANDLE_RADIUS + 3 })
    prims.push({ t: 'path', role: 'image', d: `M ${rd(p.x - 6)} ${rd(p.y - 6)} L ${rd(p.x + 6)} ${rd(p.y + 6)} M ${rd(p.x - 6)} ${rd(p.y + 6)} L ${rd(p.x + 6)} ${rd(p.y - 6)}` })
  }
  return prims
}

/** Bounding box of a text primitive (width estimated from the character count). */
export const rayTextBox = (t: Extract<RayPrim, { t: 'text' }>): { x0: number; x1: number; y0: number; y1: number } => {
  const w = t.text.length * t.size * RAY_CHAR_WIDTH
  const x0 = t.anchor === 'middle' ? t.x - w / 2 : t.anchor === 'end' ? t.x - w : t.x
  return { x0, x1: x0 + w, y0: t.y - t.size / 2, y1: t.y + t.size / 2 }
}

/** Bounding box of any primitive (SVG units); paths are parsed from their absolute coordinates. */
export const rayPrimBounds = (p: RayPrim): { x0: number; y0: number; x1: number; y1: number } => {
  switch (p.t) {
    case 'line':
      return { x0: Math.min(p.x1, p.x2), y0: Math.min(p.y1, p.y2), x1: Math.max(p.x1, p.x2), y1: Math.max(p.y1, p.y2) }
    case 'circle':
      return { x0: p.cx - p.r, y0: p.cy - p.r, x1: p.cx + p.r, y1: p.cy + p.r }
    case 'text': {
      const b = rayTextBox(p)
      return { x0: b.x0, y0: b.y0, x1: b.x1, y1: b.y1 }
    }
    case 'path': {
      const xs: number[] = []
      const ys: number[] = []
      // Only absolute M/L/V/H/Z commands are used; V and H carry one coordinate.
      let cmd = ''
      let x = 0
      let y = 0
      const tokens = p.d.match(/[MLVHZ]|-?\d+(?:\.\d+)?/g) ?? []
      for (let i = 0; i < tokens.length; i++) {
        const tk = tokens[i]!
        if (/[MLVHZ]/.test(tk)) {
          cmd = tk
          continue
        }
        if (cmd === 'V') y = Number(tk)
        else if (cmd === 'H') x = Number(tk)
        else {
          x = Number(tk)
          y = Number(tokens[++i])
        }
        xs.push(x)
        ys.push(y)
      }
      if (!xs.length) return { x0: 0, y0: 0, x1: 0, y1: 0 }
      return { x0: Math.min(...xs), y0: Math.min(...ys), x1: Math.max(...xs), y1: Math.max(...ys) }
    }
  }
}

// ---------------------------------------------------------------- validation

const isInt = (n: unknown): n is number => typeof n === 'number' && Number.isInteger(n)
const nearInt = (n: number): boolean => Math.abs(n - Math.round(n)) < 1e-6

/** Static validation of the bench and its rays; returns human-readable errors (empty = valid). */
export const validateRaySpec = (s: RaySpec): string[] => {
  const errors: string[] = []
  if (!RAY_ELEMENTS.includes(s.element)) return ['Element unbekannt.']
  const g = s.objectDistance
  const h = s.objectHeight
  if (!isInt(g) || g < 1 || g > RAY_HALF_COLS) errors.push(`Gegenstandsweite muss eine ganze Zahl von 1 bis ${RAY_HALF_COLS} sein.`)
  if (!isInt(h) || h < 1 || h > RAY_HALF_ROWS) errors.push(`Gegenstandshöhe muss eine ganze Zahl von 1 bis ${RAY_HALF_ROWS} sein.`)
  if (hasFocus(s.element)) {
    const f = s.focalLength
    if (!isInt(f) || f < 1 || f > RAY_HALF_COLS) errors.push(`Brennweite muss eine ganze Zahl von 1 bis ${RAY_HALF_COLS} sein.`)
    else if (g === f) errors.push('Gegenstand im Brennpunkt: das Bild liegt im Unendlichen.')
  } else if (s.focalLength !== undefined) {
    errors.push('Ein ebener Spiegel hat keine Brennweite.')
  }
  if (errors.length) return errors
  const lens = s.element !== 'planeMirror'
  const allowed: RayKind[] = lens ? ['parallel', 'focal', 'central'] : ['reflection']
  if (s.rays.length > 3) errors.push('Höchstens drei Strahlen.')
  for (const k of s.rays) if (!allowed.includes(k)) errors.push(`Strahl „${RAY_KIND_NAMES[k] ?? k}“ passt nicht zu ${RAY_ELEMENT_NAMES[s.element]}.`)
  if (lens && new Set(s.rays).size !== s.rays.length) errors.push('Jede Strahlart höchstens einmal.')
  if (lens && (s.hits?.length ?? 0) > 0) errors.push('Auftreffhöhen gibt es nur beim ebenen Spiegel.')
  if (!lens) {
    const hits = s.hits ?? []
    if (hits.length !== s.rays.length) errors.push('Jeder Reflexionsstrahl braucht eine Auftreffhöhe.')
    else {
      if (hits.some((y) => !isInt(y) || Math.abs(y) > RAY_HALF_ROWS)) errors.push(`Auftreffhöhe: ganze Zahl von -${RAY_HALF_ROWS} bis ${RAY_HALF_ROWS}.`)
      if (new Set(hits).size !== hits.length) errors.push('Auftreffpunkte müssen verschieden sein.')
      if (hits.some((y) => y === h)) errors.push('Auftreffhöhe darf nicht der Höhe der Lichtquelle entsprechen (senkrechter Einfall).')
    }
  } else if (s.showNormal) {
    errors.push('Das Einfallslot gibt es nur beim ebenen Spiegel.')
  }
  if (errors.length) return errors
  // hit points of focal rays must lie on the element grid
  const hitsPts = rayHitPoints(s)
  hitsPts.forEach((p, k) => {
    if (!Number.isFinite(p.y) || !nearInt(p.y)) errors.push(`Strahl ${k + 1}: Auftreffpunkt liegt nicht auf einem Rasterpunkt.`)
    else if (Math.abs(p.y) > RAY_HALF_ROWS) errors.push(`Strahl ${k + 1}: Auftreffpunkt liegt außerhalb des Elements.`)
  })
  if (new Set(hitsPts.map((p) => rd(p.y))).size !== hitsPts.length) errors.push('Zwei Strahlen treffen im selben Punkt auf.')
  if (errors.length) return errors
  s.rays.forEach((_, k) => {
    if (!raySampleEnd(s, k)) errors.push(`Strahl ${k + 1}: kein Endpunkt auf dem Raster erreichbar.`)
  })
  // the image (if any) must be an exact grid point inside the field
  const img = rayImagePoint(s)
  if (!img) errors.push('Kein Bild.')
  else if (!nearInt(img.x) || !nearInt(img.y)) errors.push('Das Bild liegt nicht auf einem Rasterpunkt.')
  else if (!rayInField(rayImageGrid(s)!)) errors.push('Das Bild liegt außerhalb des Rasters.')
  // text must fit
  for (const p of rayBodyPrims(s)) {
    if (p.t !== 'text') continue
    const b = rayTextBox(p)
    if (b.x0 < 0 || b.x1 > RAY_VIEWBOX.w || b.y0 < 0 || b.y1 > RAY_VIEWBOX.h) errors.push(`Text „${p.text}“ passt nicht in die Anzeige.`)
  }
  return errors
}

export interface RayTaskCheckInput extends RaySpec {
  mode: RayMode
  /** Image mode: accepted distance in cells. */
  pointTolerance: number
  /** Construct mode: accepted direction error in degrees. */
  angleTolerance: number
}

/** Validation of a whole task: bench, mode, tolerances and neutral states. */
export const validateRayTask = (t: RayTaskCheckInput): string[] => {
  if (t.mode !== 'construct' && t.mode !== 'image') return ['Modus „construct“ oder „image“ wählen.']
  const errors = validateRaySpec(t)
  if (errors.length) return errors
  if (!Number.isFinite(t.pointTolerance) || t.pointTolerance <= 0 || t.pointTolerance > RAY_MAX_POINT_TOL) {
    errors.push(`Punkttoleranz muss zwischen 0 und ${RAY_MAX_POINT_TOL} Kästchen liegen.`)
  }
  if (!Number.isFinite(t.angleTolerance) || t.angleTolerance <= 0 || t.angleTolerance > RAY_MAX_ANGLE_TOL) {
    errors.push(`Winkeltoleranz muss zwischen 0 und ${RAY_MAX_ANGLE_TOL}° liegen.`)
  }
  if (errors.length) return errors
  if (t.mode === 'construct') {
    if (t.rays.length === 0) return ['Im Konstruktionsmodus mindestens einen Strahl angeben.']
    // Going straight on (not bending at the element) must not pass, except where that is the law.
    const inc = rayIncidentDirs(t)
    t.rays.forEach((k, i) => {
      const straightIsRight = t.element === 'convexLens' && k === 'central'
      if (!straightIsRight && rayAngleBetween(inc[i]!, rayExpectedDirs(t)[i]!) <= t.angleTolerance + 1) {
        errors.push(`Strahl ${i + 1}: der ungebrochene Strahl wäre schon richtig (Winkelunterschied zu klein).`)
      }
    })
  } else {
    if (t.rays.length > 0 || (t.hits?.length ?? 0) > 0) errors.push('Im Bildmodus keine Strahlen angeben.')
    if (rayImageCorrect(t, RAY_IMAGE_KEY_START, t.pointTolerance)) errors.push('Startzustand des Markers entspricht schon der Lösung.')
    const tip = rayObjectTip(t)
    if (rayImageCorrect(t, tip, t.pointTolerance)) errors.push('Der Gegenstand selbst wäre als Bild richtig (Toleranz zu groß).')
  }
  return errors
}
