/**
 * Pure logic of the history map widget (HistoryMap): build and validate a task, evaluate answers, feedback, protocol
 * summary and the print picture.
 *
 * Modes: 'select' (tap all areas / places that fit), 'color' (give areas one of 2 to 5 categories), 'route' (lay a way
 * through places in order) and 'compare' (two map states; mark or colour areas of the second one).
 *
 * Geometry is in map units. Marker and label sizes are given in screen pixels at the measured width of the map and are
 * shared by component, validation and tests. The learner input is `{ selected, colors, route }`; all empty = untouched.
 */
import { HISTORY_MAPS } from '../curriculum/historyMaps'
import type { HmMapData, HmPlace } from '../curriculum/historyMaps/types'

export type HmMode = 'select' | 'color' | 'route' | 'compare'
export type HmAsk = 'select' | 'color' | 'route'
export type HmKind = 'region' | 'place'

/** Smallest width the maps are designed for (375 px phone minus page padding). */
export const HM_MIN_WIDTH = 343
/** Radius of a place dot, hit radius around it and label size (screen px). */
export const HM_DOT_PX = 9
export const HM_HIT_PX = 22
export const HM_LABEL_PX = 11
/** Two places must be at least this far apart (px at HM_MIN_WIDTH) so their dots do not cover each other. */
export const HM_MIN_PLACE_PX = 2 * HM_DOT_PX
export const HM_MIN_CATEGORIES = 2
export const HM_MAX_CATEGORIES = 5
export const HM_MIN_STOPS = 3
export const HM_MAX_STOPS = 8
export const HM_MAX_PLACES = 16
/** Every category has a letter and a pattern, so colour is never the only mark. */
export const HM_CODES = ['A', 'B', 'C', 'D', 'E'] as const

export interface HmItem {
  id: string
  /** Real name; shown only when `HmView.names` or after checking. */
  name: string
  /** Number on the map (position order, independent of the solution). */
  nr: number
  x: number
  y: number
}

export interface HmCategory {
  id: string
  label: string
}

/** Everything the learner may see: no solution in here. */
export interface HmView {
  mode: HmMode
  ask: HmAsk
  kind: HmKind
  mapId: string
  /** 'compare': the earlier state, shown above / left and not clickable. */
  beforeId?: string
  /** Visible part of the map(s) in map units: [x, y, width, height]. */
  window: [number, number, number, number]
  items: HmItem[]
  categories: HmCategory[]
  names: boolean
  alt: string
}

export interface HmSpec {
  ask: HmAsk
  items: Array<{ id: string; name: string }>
  categories: HmCategory[]
  /** 'select': ids to mark. */
  targets: string[]
  /** 'color': category id per area that belongs to a category. */
  answers: Record<string, string>
  /** 'route': place ids in order. */
  route: string[]
}

export interface HmInputValue {
  selected: string[]
  colors: Record<string, string>
  route: string[]
}

export const hmEmptyInput = (): HmInputValue => ({ selected: [], colors: {}, route: [] })
export const hmTouched = (v: Partial<HmInputValue>): boolean =>
  !!(v.selected?.length || v.route?.length || Object.keys(v.colors ?? {}).length)

// ---------------------------------------------------------------------------
// Build and validation
// ---------------------------------------------------------------------------

/** A place from the gazetteer of the map (id) or an own one with coordinates (geographic maps only). */
export type HmPlaceInput = string | { id: string; name: string; lon: number; lat: number }

export interface HmBuildInput {
  mode: HmMode
  /** Map or map state id (see historyMaps). 'compare': the later state. */
  map: string
  /** 'compare': the earlier state. */
  before?: string
  /** Visible part: geographic maps [west, south, east, north] in degrees, historical states [x0, y0, x1, y1] in map units. */
  window?: [number, number, number, number]
  /** Candidate areas (default: all areas of the map). */
  regions?: string[]
  /** Candidate places ('select' / 'route', distractors included). */
  places?: HmPlaceInput[]
  /** 'select' / 'compare' without categories: ids to mark. */
  targets?: string[]
  /** 'color' / 'compare': 2 to 5 category names. */
  categories?: string[]
  /** Area ids per category name. */
  answers?: Record<string, string[]>
  /** 'route': place ids in order. */
  route?: string[]
  /** Show names on the map and in the list (default: only for routes, else neutral numbers). */
  names?: boolean
  /** Alternative text of the map; must not contain names of the solution. */
  alt?: string
}

const fail = (msg: string): never => {
  throw new Error(`historyMapTask: ${msg}`)
}

/** Data checks every map has to pass (Stand, attribution, sources, unique ids). */
export const hmCheckMap = (map: HmMapData): HmMapData => {
  if (!map.stand?.trim()) fail(`Karte "${map.id}" ohne Stand`)
  if (!map.attribution?.trim() || !map.sources?.length) fail(`Karte "${map.id}" ohne Attribution`)
  for (const list of [map.regions, map.places]) {
    const ids = list.map((e) => e.id)
    if (new Set(ids).size !== ids.length) fail(`Karte "${map.id}" mit doppelten IDs`)
  }
  return map
}

export const hmMap = (id: string): HmMapData => {
  const map = HISTORY_MAPS[id]
  if (!map) fail(`unbekannte Karte "${id}" (bekannt: ${Object.keys(HISTORY_MAPS).join(', ')})`)
  return hmCheckMap(map!)
}

export const hmProject = (map: HmMapData, lon: number, lat: number): [number, number] => {
  const g = map.geo ?? fail(`Karte "${map.id}" hat keine Längen und Breiten`)
  const k = map.width / ((g.east - g.west) * Math.cos(((map.lat0 ?? 0) * Math.PI) / 180))
  return [Math.round((lon - g.west) * k * Math.cos(((map.lat0 ?? 0) * Math.PI) / 180)), Math.round((g.north - lat) * k)]
}

const clampWindow = (map: HmMapData, x: number, y: number, w: number, h: number): [number, number, number, number] => {
  const cw = Math.min(w, map.width)
  const ch = Math.min(h, map.height)
  return [
    Math.round(Math.max(0, Math.min(x, map.width - cw))),
    Math.round(Math.max(0, Math.min(y, map.height - ch))),
    Math.round(cw),
    Math.round(ch),
  ]
}

/** Default crop for place tasks: all candidate places (never only the solution) with a margin. */
const windowAround = (map: HmMapData, pts: Array<{ x: number; y: number }>): [number, number, number, number] => {
  const xs = pts.map((p) => p.x)
  const ys = pts.map((p) => p.y)
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)]
  let w = Math.max((x1 - x0) * 1.3, map.width * 0.2)
  let h = Math.max((y1 - y0) * 1.3, map.height * 0.2)
  // keep a readable aspect ratio
  w = Math.max(w, h * 0.8)
  h = Math.max(h, w * 0.6)
  return clampWindow(map, (x0 + x1) / 2 - w / 2, (y0 + y1) / 2 - h / 2, w, h)
}

const byPosition = (row: number) => (a: { x: number; y: number }, b: { x: number; y: number }) =>
  Math.floor(a.y / row) - Math.floor(b.y / row) || a.x - b.x

const norm = (s: string) => s.toLocaleLowerCase('de')

export const hmBuild = (input: HmBuildInput): { view: HmView; spec: HmSpec } => {
  const { mode } = input
  if (!['select', 'color', 'route', 'compare'].includes(mode)) fail(`unbekannter Modus "${mode}"`)
  const map = hmMap(input.map)
  const before = mode === 'compare' ? hmMap(input.before ?? fail('compare braucht "before" (früherer Kartenstand)')) : undefined
  if (before && before.id === map.id) fail('compare braucht zwei verschiedene Kartenstände')
  const ask: HmAsk = mode === 'compare' ? (input.categories?.length ? 'color' : 'select') : mode
  const kind: HmKind = input.places?.length ? 'place' : 'region'
  if (kind === 'place' && (ask === 'color' || mode === 'compare')) fail(`"${mode}" arbeitet mit Gebieten, nicht mit Orten`)
  if (ask === 'route' && kind !== 'place') fail('route braucht "places"')

  let window: [number, number, number, number] | undefined
  if (input.window) {
    const [a, b, c, d] = input.window
    if (!(c > a) || !(d > b)) {
      fail('Ausschnitt "window" ist leer oder verkehrt herum')
    }
    const [x0, y0] = map.geo ? hmProject(map, a, d) : [a, b]
    const [x1, y1] = map.geo ? hmProject(map, c, b) : [c, d]
    window = clampWindow(map, x0, y0, x1 - x0, y1 - y0)
  }

  let found: Array<{ id: string; name: string; x: number; y: number }>
  if (kind === 'place') {
    const list = input.places!.map((p): HmPlace | { id: string; name: string; x: number; y: number } => {
      if (typeof p === 'string') return map.places.find((q) => q.id === p) ?? fail(`unbekannter Ort "${p}" auf Karte "${map.id}"`)
      const [x, y] = hmProject(map, p.lon, p.lat)
      if (x < 0 || y < 0 || x > map.width || y > map.height) fail(`Ort "${p.id}" liegt außerhalb der Karte`)
      return { id: p.id, name: p.name, x, y }
    })
    if (new Set(list.map((p) => p.id)).size !== list.length || new Set(list.map((p) => norm(p.name))).size !== list.length) fail('doppelte Orte')
    if (list.length < 3 || list.length > HM_MAX_PLACES) fail(`3 bis ${HM_MAX_PLACES} Orte angeben`)
    window ??= windowAround(map, list)
    const min = (HM_MIN_PLACE_PX * window[2]) / HM_MIN_WIDTH
    list.forEach((p, i) =>
      list.slice(i + 1).forEach((q) => {
        const d = Math.hypot(p.x - q.x, p.y - q.y)
        if (d === 0) fail(`doppelte Orte: "${p.name}" und "${q.name}" liegen aufeinander`)
        if (d < min) fail(`Orte "${p.name}" und "${q.name}" liegen zu dicht; kleineren Ausschnitt oder andere Karte wählen`)
      }),
    )
    found = list
  } else {
    if (!map.regions.length) fail(`Karte "${map.id}" hat keine Gebiete (Orte mit "places" angeben)`)
    const ids = input.regions ?? map.regions.map((r) => r.id)
    if (new Set(ids).size !== ids.length) fail('Gebiet doppelt angegeben')
    found = ids.map((id) => map.regions.find((r) => r.id === id) ?? fail(`unbekannte Gebiets-ID "${id}" auf Karte "${map.id}"`))
    if (found.length < 2) fail('mindestens 2 Gebiete zur Wahl')
    window ??= [0, 0, map.width, map.height]
  }
  const [wx, wy, ww, wh] = window!
  for (const p of found) if (p.x < wx || p.y < wy || p.x > wx + ww || p.y > wy + wh) fail(`"${p.name}" liegt außerhalb des Ausschnitts`)

  const items: HmItem[] = [...found].sort(byPosition(window![3] / 10)).map((p, i) => ({ id: p.id, name: p.name, nr: i + 1, x: p.x, y: p.y }))
  const has = (id: string) => items.some((i) => i.id === id) || fail(`"${id}" steht nicht zur Wahl (unbekannte Gebiets- oder Orts-ID)`)

  let targets: string[] = []
  const answers: Record<string, string> = {}
  let categories: HmCategory[] = []
  let route: string[] = []
  if (ask === 'select') {
    targets = input.targets ?? []
    if (!targets.length) fail('"targets" fehlt')
    if (new Set(targets).size !== targets.length) fail('Lösung enthält doppelte Einträge')
    targets.forEach(has)
    if (targets.length * 2 > items.length) fail('höchstens die Hälfte der Gebiete bzw. Orte darf richtig sein')
  } else if (ask === 'color') {
    const labels = (input.categories ?? []).map((c) => c.trim())
    if (labels.length < HM_MIN_CATEGORIES || labels.length > HM_MAX_CATEGORIES || labels.some((l) => !l)) fail('2 bis 5 Kategorien angeben')
    if (new Set(labels.map(norm)).size !== labels.length) fail('doppelte Kategorie')
    categories = labels.map((label, i) => ({ id: `c${i + 1}`, label }))
    const given = input.answers ?? {}
    for (const key of Object.keys(given)) if (!labels.includes(key)) fail(`Lösung nennt unbekannte Kategorie "${key}"`)
    for (const c of categories) {
      const ids = given[c.label] ?? []
      if (!ids.length) fail(`Kategorie "${c.label}" ohne Gebiet`)
      for (const id of ids) {
        has(id)
        if (answers[id]) fail(`Gebiet "${id}" steht in zwei Kategorien`)
        answers[id] = c.id
      }
    }
  } else {
    route = input.route ?? []
    if (route.length < HM_MIN_STOPS || route.length > HM_MAX_STOPS) fail(`Route mit ${HM_MIN_STOPS} bis ${HM_MAX_STOPS} Orten angeben`)
    if (new Set(route).size !== route.length) fail('doppelte Orte in der Route')
    route.forEach(has)
  }

  const stand = before ? `${before.stand} und ${map.stand}` : map.stand
  const alt = input.alt?.trim() || `Vereinfachte Karte: ${map.title}, Stand ${stand}`
  const solutionIds = [...targets, ...Object.keys(answers), ...route]
  for (const id of solutionIds) {
    const name = items.find((i) => i.id === id)!.name
    // The title of the map is allowed to name its region (e.g. "Europa").
    if (input.alt && norm(alt).includes(norm(name))) fail(`Alternativtext verrät die Lösung ("${name}")`)
  }

  return {
    view: {
      mode,
      ask,
      kind,
      mapId: map.id,
      ...(before ? { beforeId: before.id } : {}),
      window: window!,
      items,
      categories,
      names: input.names ?? ask === 'route',
      alt,
    },
    spec: { ask, items: items.map((i) => ({ id: i.id, name: i.name })), categories, targets: [...targets], answers, route: [...route] },
  }
}

// ---------------------------------------------------------------------------
// Input, evaluation, feedback
// ---------------------------------------------------------------------------

/** Tap on an area or place. `category` = active category of 'color'. */
export const hmTap = (view: Pick<HmView, 'ask' | 'items'>, value: HmInputValue, id: string, category?: string): HmInputValue => {
  if (!view.items.some((i) => i.id === id)) return value
  if (view.ask === 'select') {
    const selected = value.selected.includes(id) ? value.selected.filter((s) => s !== id) : [...value.selected, id]
    return { ...value, selected }
  }
  if (view.ask === 'route') {
    const route = value.route.includes(id) ? value.route.filter((s) => s !== id) : [...value.route, id]
    return { ...value, route }
  }
  if (!category) return value
  const colors = { ...value.colors }
  if (colors[id] === category) delete colors[id]
  else colors[id] = category
  return { ...value, colors }
}

export interface HmPart {
  ok: boolean
  label: string
}
export interface HmEvaluation {
  ok: boolean
  fraction: number
  right: number
  wrong: number
  needed: number
  parts: HmPart[]
}

const lcs = (a: readonly string[], b: readonly string[]): number => {
  let row = new Array<number>(b.length + 1).fill(0)
  for (const x of a) {
    const next = [0]
    for (let j = 1; j <= b.length; j++) next[j] = x === b[j - 1] ? row[j - 1]! + 1 : Math.max(row[j]!, next[j - 1]!)
    row = next
  }
  return row[b.length]!
}

/**
 * Partial credit: right minus wrong marks, never below 0. Marking everything gives nothing.
 * Routes: stops in the right relative order count, every other tapped stop is subtracted.
 */
export const hmEvaluate = (spec: HmSpec, value: Partial<HmInputValue>): HmEvaluation => {
  const known = new Set(spec.items.map((i) => i.id))
  const nameOf = (id: string) => spec.items.find((i) => i.id === id)?.name ?? id
  let right = 0
  let wrong = 0
  let needed = 0
  let parts: HmPart[] = []
  let everything = false
  let exact = false
  if (spec.ask === 'select') {
    const picked = [...new Set((value.selected ?? []).filter((id) => known.has(id)))]
    needed = spec.targets.length
    right = picked.filter((id) => spec.targets.includes(id)).length
    wrong = picked.length - right
    everything = picked.length === known.size
    exact = right === needed && wrong === 0
    parts = spec.targets.map((id) => ({ ok: picked.includes(id), label: nameOf(id) }))
  } else if (spec.ask === 'color') {
    const marks = Object.entries(value.colors ?? {}).filter(([id, c]) => known.has(id) && spec.categories.some((x) => x.id === c))
    needed = Object.keys(spec.answers).length
    right = marks.filter(([id, c]) => spec.answers[id] === c).length
    wrong = marks.length - right
    everything = marks.length === known.size && new Set(marks.map(([, c]) => c)).size === 1
    exact = right === needed && wrong === 0
    parts = Object.entries(spec.answers).map(([id, c]) => ({ ok: value.colors?.[id] === c, label: nameOf(id) }))
  } else {
    const got = (value.route ?? []).filter((id) => known.has(id))
    needed = spec.route.length
    right = lcs(got, spec.route)
    wrong = got.length - right
    exact = right === needed && wrong === 0
    parts = spec.route.map((id, i) => ({ ok: got[i] === id, label: `${i + 1}. ${nameOf(id)}` }))
  }
  const fraction = everything ? 0 : Math.max(0, right - wrong) / Math.max(1, needed)
  return { ok: exact && !everything, fraction, right, wrong, needed, parts }
}

export const hmFeedback = (spec: HmSpec, value: Partial<HmInputValue>): string[] => {
  const ev = hmEvaluate(spec, value)
  if (ev.ok) return ['Alles richtig.']
  const nameOf = (id: string) => spec.items.find((i) => i.id === id)?.name ?? id
  if (spec.ask === 'route') return [`Richtiger Weg: ${spec.route.map(nameOf).join(' → ')}.`]
  if (spec.ask === 'select') return [`${ev.right} von ${ev.needed} richtig, ${ev.wrong} falsch markiert.`, `Richtig sind: ${spec.targets.map(nameOf).join(', ')}.`]
  return [
    `${ev.right} von ${ev.needed} richtig, ${ev.wrong} falsch gefärbt.`,
    ...spec.categories.map(
      (c, i) => `${HM_CODES[i]} ${c.label}: ${Object.keys(spec.answers).filter((id) => spec.answers[id] === c.id).map(nameOf).join(', ')}.`,
    ),
  ]
}

/** Answer as one line for the exam protocol. */
export const hmSummary = (value: Partial<HmInputValue>, view?: Pick<HmView, 'ask' | 'items' | 'categories'>): string => {
  if (!hmTouched(value)) return '—'
  const nameOf = (id: string) => view?.items.find((i) => i.id === id)?.name ?? id
  if (value.route?.length) return value.route.map(nameOf).join(' → ')
  if (value.selected?.length) return value.selected.map(nameOf).join(', ')
  return Object.entries(value.colors ?? {})
    .map(([id, c]) => `${nameOf(id)}: ${view?.categories.find((x) => x.id === c)?.label ?? c}`)
    .join('; ')
}

// ---------------------------------------------------------------------------
// Print
// ---------------------------------------------------------------------------

const esc = (s: string): string => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** Black and white map with numbers to solve on paper (never the solution). */
export const hmPrintSvg = (view: HmView, mapId: string, interactive = true): string => {
  const map = hmMap(mapId)
  const [x, y, w, h] = view.window
  const u = w / 600
  const path = (d: string, style: string) => (d ? `<path d="${d}" style="${style}"/>` : '')
  const region = (top: boolean) =>
    map.regions
      .filter((r) => !!r.top === top)
      .map((r) => path(r.d, `fill:white;stroke:black;stroke-width:${0.8 * u}`))
      .join('')
  const water = 'fill:silver;stroke:none'
  let body =
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" style="${map.background === 'land' ? 'fill:white' : water}"/>` +
    path(map.land, `fill:whitesmoke;stroke:whitesmoke;stroke-width:${0.5 * u}`) +
    region(false) +
    path(map.water, water) +
    path(map.isles, 'fill:whitesmoke') +
    path(map.focus, `fill:white;stroke:black;stroke-width:${1.2 * u}`) +
    path(map.rivers, `fill:none;stroke:gray;stroke-width:${0.8 * u}`) +
    path(map.lines, `fill:none;stroke:dimgray;stroke-width:${0.6 * u}`) +
    region(true)
  const items = view.kind === 'place' ? view.items : view.items.filter((i) => map.regions.some((r) => r.id === i.id))
  for (const i of items) {
    // the earlier state of a comparison carries no numbers: it has its own areas
    if (!interactive) break
    const place = view.kind === 'place' ? `<circle cx="${i.x}" cy="${i.y}" r="${9 * u}" style="fill:white;stroke:black;stroke-width:${1.5 * u}"/>` : ''
    body += `${place}<text x="${i.x}" y="${i.y + 4 * u}" text-anchor="middle" font-size="${11 * u}" style="fill:black;stroke:white;stroke-width:${2.5 * u};paint-order:stroke">${i.nr}</text>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${w} ${h}" width="100%" style="max-width:170mm;display:block;margin:4mm 0" role="img" aria-label="${esc(view.alt)}">${body}</svg>`
}

export const hmPrintParts = (view: HmView): { html: string; paperHint: string; answerBlank: string } => {
  const map = hmMap(view.mapId)
  const caption = (m: HmMapData) => `<div><strong>${esc(m.title)}</strong>, Stand ${esc(m.stand)} (vereinfachte Karte)</div>`
  const before = view.beforeId ? hmMap(view.beforeId) : undefined
  const list = view.items.map((i) => `${i.nr}${view.names ? ` ${esc(i.name)}` : ''}`)
  const legend = view.categories.length ? `<div>${view.categories.map((c, i) => `${HM_CODES[i]} = ${esc(c.label)}`).join('; ')}</div>` : ''
  const html =
    (before ? caption(before) + hmPrintSvg(view, before.id, false) : '') +
    caption(map) +
    hmPrintSvg(view, map.id) +
    (view.names ? `<div>${list.join(' · ')}</div>` : '') +
    legend +
    `<div style="font-size:8pt">${esc([before, map].filter(Boolean).map((m) => m!.attribution).join(' '))}</div>`
  const paperHint =
    view.ask === 'route'
      ? 'Verbinde die Orte in der richtigen Reihenfolge mit Pfeilen.'
      : view.ask === 'color'
        ? `Schreibe den Kennbuchstaben (${view.categories.map((_, i) => HM_CODES[i]).join(', ')}) in jedes passende Gebiet${view.mode === 'compare' ? ' der zweiten Karte' : ''}.`
        : `Kreise die Nummern aller passenden ${view.kind === 'place' ? 'Orte' : 'Gebiete'} ein${view.mode === 'compare' ? ' (zweite Karte)' : ''}.`
  const answerBlank = view.ask === 'route' ? 'Reihenfolge: ______ → ______ → ______' : view.ask === 'select' ? 'Nummern: ______________' : ''
  return { html, paperHint, answerBlank }
}

/** A label to place: its centre and size, all in screen pixels. */
export interface HmLabelBox {
  x: number
  y: number
  w: number
  h: number
}

const hmOverlap = (a: HmLabelBox, b: HmLabelBox): number =>
  Math.max(0, (a.w + b.w) / 2 - Math.abs(a.x - b.x)) * Math.max(0, (a.h + b.h) / 2 - Math.abs(a.y - b.y))

/**
 * Moves labels that would cover each other: every label takes the first of its shifts that is free,
 * else the one with the least overlap. Labels without a conflict stay where they are.
 */
export function hmLabelShifts(labels: HmLabelBox[], shifts: (label: HmLabelBox) => [number, number][], fixed: HmLabelBox[] = []): [number, number][] {
  const at = (l: HmLabelBox, [dx, dy]: [number, number]): HmLabelBox => ({ ...l, x: l.x + dx, y: l.y + dy })
  const out = labels.map((): [number, number] => [0, 0])
  labels.forEach((l, i) => {
    const others = [...fixed, ...labels.flatMap((o, j) => (j === i ? [] : [at(o, out[j]!)]))]
    const cost = (s: [number, number]) => others.reduce((sum, o) => sum + hmOverlap(at(l, s), o), 0)
    if (cost([0, 0]) === 0) return
    let best = cost([0, 0])
    for (const s of shifts(l)) {
      const c = cost(s)
      if (c < best) {
        best = c
        out[i] = s
      }
      if (c === 0) return
    }
  })
  return out
}
