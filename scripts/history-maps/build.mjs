/**
 * Builds the data modules in src/curriculum/historyMaps from the Wikimedia Commons SVGs listed in SOURCES.
 * Usage: node scripts/history-maps/build.mjs <folder with the downloaded SVGs, named as the keys of SOURCES>
 * The SVGs are read as data only (paths, polygons, fills, transforms); nothing else of them is copied.
 * See src/curriculum/historyMaps/README.md.
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { load, shapes } from './svg.mjs'

const here = path.dirname(fileURLToPath(import.meta.url))
const OUT = path.join(here, '../../src/curriculum/historyMaps')
const SRC = process.argv[2]
if (!SRC) throw new Error('Ordner mit den Quell-SVGs angeben')

const commons = (file) => 'https://commons.wikimedia.org/wiki/File:' + file.replace(/ /g, '_')
const src = (file, author, license) => ({ title: file, url: commons(file), author, license })
const SOURCES = {
  world: src('World location map (equirectangular 180).svg', 'TUBS', 'CC BY-SA 3.0'),
  med: src('Mediterranean Sea location map.svg', 'NordNordWest', 'CC BY-SA 3.0 de'),
  egypt: src('Egypt location map.svg', 'NordNordWest', 'CC BY-SA 3.0'),
  iraq: src('Iraq adm location map.svg', 'NordNordWest', 'CC BY-SA 3.0 de'),
  germany: src('Germany location map.svg', 'NordNordWest', 'CC BY-SA 3.0'),
  saxony: src('Saxony location map.svg', 'TUBS', 'CC BY-SA 3.0'),
  greece: src('Greece location map.svg', 'Lencer', 'CC BY-SA 3.0'),
  rome117: src('RomanEmpire 117.svg', 'ArdadN (en.wikipedia)', 'gemeinfrei'),
  franks: src('Frankish Empire 481 to 814-en.svg', 'Sémhur', 'CC BY-SA 3.0'),
  verdun: src('Vertrag von Verdun.svg', 'Furfur', 'CC BY-SA 4.0'),
  bund1815: src('German Confederation 1815.svg', 'maix, Alphathon', 'CC BY-SA 3.0'),
  eu1871: src('Blank map of Europe 1871.svg', 'JohnGold6000', 'CC BY-SA 4.0'),
  eu1914: src('Blank map of Europe 1914.svg', 'maix, Alphathon', 'CC BY-SA 3.0'),
  eu1929: src('Blank map of Europe 1929-1938.svg', 'maix, Alphathon', 'CC BY-SA 3.0'),
  eu1956: src('Blank map of Europe 1956-1990.svg', 'maix, Alphathon', 'CC BY-SA 3.0'),
  germany45: src('Map-Germany-1945.svg', '52 Pickup', 'CC BY-SA 2.5'),
}

const svg = (key) => {
  const doc = load(path.join(SRC, key + '.svg'))
  const root = doc.documentElement
  const vb = (root.getAttribute('viewBox') || `0 0 ${parseFloat(root.getAttribute('width'))} ${parseFloat(root.getAttribute('height'))}`).split(/[\s,]+/).map(Number)
  return { list: shapes(doc), vb }
}
const cache = {}
const get = (key) => (cache[key] ??= svg(key))

const WIDTH = 1440
const TOL = 1.1
const MIN_RING = 4

// ---------------------------------------------------------------- geometry
const dp = (pts, tol) => {
  if (pts.length < 3) return pts
  const keep = new Uint8Array(pts.length)
  keep[0] = keep[pts.length - 1] = 1
  const stack = [[0, pts.length - 1]]
  while (stack.length) {
    const [a, b] = stack.pop()
    const [ax, ay] = pts[a]
    const dx = pts[b][0] - ax
    const dy = pts[b][1] - ay
    const len = Math.hypot(dx, dy)
    let max = 0
    let at = -1
    for (let i = a + 1; i < b; i++) {
      const d = len < 1e-9 ? Math.hypot(pts[i][0] - ax, pts[i][1] - ay) : Math.abs(dy * (pts[i][0] - ax) - dx * (pts[i][1] - ay)) / len
      if (d > max) {
        max = d
        at = i
      }
    }
    if (max > tol) {
      keep[at] = 1
      stack.push([a, at], [at, b])
    }
  }
  return pts.filter((_, i) => keep[i])
}
/** Sutherland-Hodgman against the picture rectangle (with a small margin). */
const clipPolygon = (pts, w, h) => {
  let out = pts
  const edges = [
    [(p) => p[0] >= -3, (a, b) => [-3, a[1] + ((b[1] - a[1]) * (-3 - a[0])) / (b[0] - a[0])]],
    [(p) => p[0] <= w + 3, (a, b) => [w + 3, a[1] + ((b[1] - a[1]) * (w + 3 - a[0])) / (b[0] - a[0])]],
    [(p) => p[1] >= -3, (a, b) => [a[0] + ((b[0] - a[0]) * (-3 - a[1])) / (b[1] - a[1]), -3]],
    [(p) => p[1] <= h + 3, (a, b) => [a[0] + ((b[0] - a[0]) * (h + 3 - a[1])) / (b[1] - a[1]), h + 3]],
  ]
  for (const [inside, cut] of edges) {
    const input = out
    out = []
    for (let i = 0; i < input.length; i++) {
      const cur = input[i]
      const prev = input[(i + input.length - 1) % input.length]
      if (inside(cur)) {
        if (!inside(prev)) out.push(cut(prev, cur))
        out.push(cur)
      } else if (inside(prev)) out.push(cut(prev, cur))
    }
    if (!out.length) break
  }
  return out
}
const clipLine = (pts, w, h) => {
  const inside = (p) => p[0] >= -3 && p[0] <= w + 3 && p[1] >= -3 && p[1] <= h + 3
  const parts = []
  let cur = []
  for (const p of pts) {
    if (inside(p)) cur.push(p)
    else if (cur.length) {
      parts.push(cur)
      cur = []
    }
  }
  if (cur.length) parts.push(cur)
  return parts
}
const size = (pts) => {
  const xs = pts.map((p) => p[0])
  const ys = pts.map((p) => p[1])
  return Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys))
}
/** Integer, relative path data. */
const encode = (rings, closed) =>
  rings
    .map((r) => {
      let [px, py] = r[0].map(Math.round)
      let s = `M${px} ${py}`
      let rel = ''
      for (const p of r.slice(1)) {
        const [x, y] = p.map(Math.round)
        if (x === px && y === py) continue
        rel += `${rel ? ' ' : ''}${x - px} ${y - py}`
        px = x
        py = y
      }
      if (rel) s += 'l' + rel.replace(/ -/g, '-')
      return s + (closed ? 'z' : '')
    })
    .join('')

/** Simplified rings of the given shapes in output coordinates. `keepAll`: never drop the largest ring. */
const rings = (list, project, w, h, { closed = true, tol = TOL, minRing = MIN_RING, keepLargest = false } = {}) => {
  const all = []
  for (const s of list)
    for (const r of s.rings) {
      const pts = r.pts.map(project)
      if (closed) {
        const c = clipPolygon(pts, w, h)
        if (c.length >= 3) all.push(c)
      } else for (const part of clipLine(r.closed ? [...pts, pts[0]] : pts, w, h)) if (part.length > 1) all.push(part)
    }
  const big = all.filter((r) => size(r) >= minRing)
  if (!big.length && keepLargest && all.length) big.push(all.sort((a, b) => size(b) - size(a))[0])
  return big.map((r) => {
    const s = dp(r, tol)
    return closed && s.length < 3 ? r : s
  })
}
const pathOf = (list, project, w, h, opts = {}) => {
  const r = rings(list, project, w, h, opts)
  return r.length ? encode(r, opts.closed !== false) : ''
}

/** Label / tap point: the point of the largest ring farthest from its outline (coarse grid search). */
const labelPoint = (list) => {
  const area = (r) => Math.abs(r.reduce((a, p, i) => a + p[0] * r[(i + 1) % r.length][1] - r[(i + 1) % r.length][0] * p[1], 0)) / 2
  const ring = [...list].sort((a, b) => area(b) - area(a))[0]
  const xs = ring.map((p) => p[0])
  const ys = ring.map((p) => p[1])
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)]
  const inside = (x, y) => {
    let c = false
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const [ax, ay] = ring[i]
      const [bx, by] = ring[j]
      if (ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) c = !c
    }
    return c
  }
  const dist = (x, y) => {
    let m = 1e9
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const [ax, ay] = ring[j]
      const dx = ring[i][0] - ax
      const dy = ring[i][1] - ay
      const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1)))
      m = Math.min(m, Math.hypot(x - ax - t * dx, y - ay - t * dy))
    }
    return m
  }
  let best = [(x0 + x1) / 2, (y0 + y1) / 2, -1]
  for (let i = 1; i < 40; i++)
    for (let k = 1; k < 40; k++) {
      const x = x0 + ((x1 - x0) * i) / 40
      const y = y0 + ((y1 - y0) * k) / 40
      if (!inside(x, y)) continue
      const d = dist(x, y)
      if (d > best[2]) best = [x, y, d]
    }
  return [Math.round(best[0]), Math.round(best[1])]
}

// ---------------------------------------------------------------- output
const LIMIT = 150_000
const emit = (file, name, data) => {
  // Bis 1918 gehört Island zu Dänemark und ist die größte Fläche: Nummer trotzdem auf Jütland setzen.
  if (['bund1815', 'europa1871'].includes(file)) for (const r of data.regions ?? []) if (r.id === 'daenemark') Object.assign(r, { x: 596, y: 599 })
  const clean = { land: '', focus: '', water: '', isles: '', rivers: '', lines: '', regions: [], places: [], ...data }
  const text = `// Generated by scripts/history-maps/build.mjs from Wikimedia Commons sources - do not edit by hand (see README.md).\nimport type { HmMapData } from './types'\n\nexport const ${name}: HmMapData = ${JSON.stringify(clean, null, 1).replace(/\{\n\s+"id": ("[^"]*"),\n\s+"name": ("[^"]*"),/g, '{ "id": $1, "name": $2,')}\n`
  fs.writeFileSync(path.join(OUT, file + '.ts'), text)
  console.log(file, Math.round(text.length / 1024) + ' kB', clean.regions.length, 'regions', clean.places.length, 'places', text.length > LIMIT ? 'TOO BIG' : '')
}
const attribution = (keys) =>
  'Kartengrundlage: ' + keys.map((k) => `„${SOURCES[k].title}“ von ${SOURCES[k].author} (${SOURCES[k].license})`).join(', ') + ', Wikimedia Commons; vereinfacht.'
const meta = (keys) => ({ sources: keys.map((k) => SOURCES[k]), attribution: attribution(keys) })

// ---------------------------------------------------------------- geo maps (equirectangular sources with known limits)
const places = JSON.parse(fs.readFileSync(path.join(here, 'places.json'), 'utf8'))
/** Geographic limits of the sources as stated on their file pages. */
const LIMITS = {
  world: { west: -180, east: 180, south: -90, north: 90 },
  med: { west: -7, east: 42.5, south: 29, north: 48 },
  egypt: { west: 24.2, east: 37.3, south: 21.3, north: 32.1 },
  iraq: { west: 38.4, east: 48.9, south: 28.4, north: 37.7 },
  germany: { west: 5.5, east: 15.5, south: 47.2, north: 55.1 },
  saxony: { west: 11.797, east: 15.101, south: 50.101, north: 51.721 },
  greece: { west: 19.1, east: 29.9, south: 34.6, north: 42 },
}
const toLonLat = (key) => {
  const [x, y, w, h] = get(key).vb
  const l = LIMITS[key]
  return ([a, b]) => [l.west + ((a - x) / w) * (l.east - l.west), l.north - ((b - y) / h) * (l.north - l.south)]
}
const frame = ({ west, east, south, north }, lat0) => {
  const c = Math.cos((lat0 * Math.PI) / 180)
  const k = WIDTH / ((east - west) * c)
  const height = Math.round((north - south) * k)
  const fromLonLat = ([lon, lat]) => [(lon - west) * c * k, (north - lat) * k]
  return { width: WIDTH, height, fromLonLat, from: (key) => { const f = toLonLat(key); return (p) => fromLonLat(f(p)) } }
}
const geoPlaces = (f) =>
  Object.entries(places)
    .map(([id, [name, lon, lat]]) => {
      const [x, y] = f.fromLonLat([lon, lat])
      return { id, name, x: Math.round(x), y: Math.round(y), lon, lat }
    })
    .filter((p) => p.x > 8 && p.y > 8 && p.x < f.width - 8 && p.y < f.height - 8)
const worldLand = () => get('world').list.filter((s) => s.ids.includes('Land_1_'))
const blueLines = (key) => get(key).list.filter((s) => s.stroke && /#(0978AB|84BCD5)/i.test(s.stroke) && (!s.fill || s.fill === 'none'))

function geo({ file, name, id, title, limits, lat0, riverKeys = [], tol, minRing, note, extra = {} }) {
  const f = frame(limits, lat0)
  const keys = ['world', ...riverKeys]
  const land = pathOf(worldLand(), f.from('world'), f.width, f.height, { tol: tol ?? TOL, minRing: minRing ?? MIN_RING })
  const rivers = riverKeys.map((k) => pathOf(blueLines(k), f.from(k), f.width, f.height, { closed: false, tol: 1.6, minRing: 25 })).join('')
  emit(file, name, {
    id, title, stand: 'heutige Küstenlinien (Topografie)', width: f.width, height: f.height, geo: limits, lat0,
    land, rivers, places: geoPlaces(f), ...meta(keys),
    checkedAgainst: 'Küsten aus den Commons-Positionskarten mit deren angegebenen Kartengrenzen; Ortskoordinaten aus der Wikipedia (Stand 12/2026).',
    simplification: note ?? `Ausschnitt ${limits.west}° bis ${limits.east}° Länge, ${limits.south}° bis ${limits.north}° Breite, Plattkarte mit Bezugsbreite ${lat0}°; Linien mit Douglas-Peucker vereinfacht, sehr kleine Inseln entfallen.`,
    ...extra,
  })
}

geo({ file: 'mittelmeer', name: 'mittelmeer', id: 'mittelmeer', title: 'Mittelmeerraum und Alter Orient', limits: { west: -11, east: 50, south: 20, north: 48 }, lat0: 36, riverKeys: ['med', 'egypt', 'iraq'] })
geo({ file: 'vorderasien', name: 'vorderasien', id: 'vorderasien', title: 'Vom Mittelmeer bis zum Indus', limits: { west: 18, east: 80, south: 20, north: 48 }, lat0: 34, riverKeys: ['med', 'egypt', 'iraq'] })
geo({ file: 'europa', name: 'europa', id: 'europa', title: 'Europa', limits: { west: -12, east: 45, south: 34, north: 71 }, lat0: 52, tol: 1.2 })

{
  const limits = { west: 2, east: 25, south: 44.5, north: 56 }
  const f = frame(limits, 50.5)
  const sax = get('saxony').list.filter((s) => s.ids.at(-1) === 'Saxony')
  emit('mitteleuropa', 'mitteleuropa', {
    id: 'mitteleuropa', title: 'Mitteleuropa mit Sachsen', stand: 'heutige Küstenlinien; Sachsen in heutigen Grenzen', width: f.width, height: f.height, geo: limits, lat0: 50.5,
    land: pathOf(worldLand(), f.from('world'), f.width, f.height),
    focus: pathOf(sax, f.from('saxony'), f.width, f.height),
    rivers: pathOf(blueLines('germany'), f.from('germany'), f.width, f.height, { closed: false, tol: 1.6, minRing: 30 }),
    places: geoPlaces(f), ...meta(['world', 'germany', 'saxony']),
    checkedAgainst: 'Commons-Positionskarten mit angegebenen Kartengrenzen; Ortskoordinaten aus der Wikipedia (Stand 12/2026).',
    simplification: 'Plattkarte, Bezugsbreite 50,5°; Flüsse nur im Bereich der Deutschlandkarte; Linien mit Douglas-Peucker vereinfacht.',
  })
}
{
  const limits = LIMITS.saxony
  const f = frame(limits, 51)
  const list = get('saxony').list
  emit('sachsen', 'sachsen', {
    id: 'sachsen', title: 'Sachsen', stand: 'heutige Landesgrenze', width: f.width, height: f.height, geo: limits, lat0: 51,
    land: pathOf(worldLand(), f.from('world'), f.width, f.height),
    focus: pathOf(list.filter((s) => s.ids.at(-1) === 'Saxony'), f.from('saxony'), f.width, f.height),
    rivers: pathOf(list.filter((s) => s.ids.includes('Rivers')), f.from('saxony'), f.width, f.height, { closed: false }),
    places: geoPlaces(f), ...meta(['world', 'saxony']),
    checkedAgainst: 'Commons-Positionskarte Sachsen mit angegebenen Kartengrenzen; Ortskoordinaten aus der Wikipedia (Stand 12/2026).',
    simplification: 'Kreisgrenzen weggelassen; Linien mit Douglas-Peucker vereinfacht.',
  })
}
{
  const limits = LIMITS.greece
  const f = frame(limits, 38.3)
  const land = get('greece').list.filter((s) => /#(fefee9|e0e0e0)/i.test(s.fill || ''))
  emit('griechenland', 'griechenland', {
    id: 'griechenland', title: 'Griechenland und Ägäis', stand: 'heutige Küstenlinien', width: f.width, height: f.height, geo: limits, lat0: 38.3,
    land: pathOf(land, f.from('greece'), f.width, f.height), places: geoPlaces(f), ...meta(['greece']),
    checkedAgainst: 'Commons-Positionskarte Griechenland mit angegebenen Kartengrenzen; Ortskoordinaten aus der Wikipedia (Stand 12/2026).',
    simplification: 'Heutige Staatsgrenzen weggelassen; Linien mit Douglas-Peucker vereinfacht, sehr kleine Inseln entfallen.',
  })
}
geo({ file: 'welt', name: 'welt', id: 'welt', title: 'Welt (vereinfacht)', limits: { west: -170, east: 180, south: -56, north: 78 }, lat0: 0, tol: 1.2, minRing: 5, note: 'Ohne Antarktis und Arktis, ohne Staatsgrenzen; Ausschnitt 170° West bis 180° Ost; Plattkarte; stark vereinfacht.' })

// ---------------------------------------------------------------- area maps (own coordinates of the historical source maps)
/**
 * window = [x0, y0, x1, y1] in source coordinates. regions: [id, name, [source shape indexes], top?].
 * Layers are lists of source shape indexes (or a filter).
 */
function areas({ file, name, id, title, stand, key, window: win, background = 'water', regions, land, water, isles, rivers, lines, checkedAgainst, simplification, tol }) {
  const list = get(key).list
  const [x0, y0, x1, y1] = win
  const k = WIDTH / (x1 - x0)
  const w = WIDTH
  const h = Math.round((y1 - y0) * k)
  const project = ([a, b]) => [(a - x0) * k, (b - y0) * k]
  const pick = (sel) => (!sel ? [] : typeof sel === 'function' ? list.filter(sel) : sel.map((i) => list[i] ?? (() => { throw new Error(`${file}: shape ${i}`) })()))
  const used = new Set()
  const out = regions.map(([rid, rname, idx, top]) => {
    idx.forEach((i) => used.add(i))
    const r = rings(pick(idx), project, w, h, { keepLargest: true, tol: tol ?? TOL })
    if (!r.length) throw new Error(`${file}: Gebiet ${rid} liegt außerhalb`)
    const [x, y] = labelPoint(r)
    return { id: rid, name: rname, x, y, ...(top ? { top: true } : {}), d: encode(r, true) }
  })
  // numbering order: top to bottom, left to right - independent of any solution
  out.sort((a, b) => Math.floor(a.y / 120) - Math.floor(b.y / 120) || a.x - b.x)
  const layer = (sel, opts) => pathOf(typeof sel === 'function' ? pick(sel) : pick(sel), project, w, h, { tol: tol ?? TOL, ...opts })
  emit(file, name, {
    id, title, stand, width: w, height: h, background,
    land: land ? layer(typeof land === 'function' ? (s, i) => land(s, i) && !used.has(i) : land) : '',
    water: water ? layer(water) : '',
    isles: isles ? layer(isles) : '',
    rivers: rivers ? layer(rivers, { closed: false, minRing: 25, tol: 1.6 }) : '',
    lines: lines ? layer(lines, { closed: false, minRing: 8 }) : '',
    regions: out, ...meta([key]), checkedAgainst, simplification,
  })
}
const others = (s, i) => !/Large masses of water/.test(s.ids.join('/')) && s.rings.some((r) => r.pts.length > 3)
const lakes = (s) => /Large masses of water/.test(s.ids.join('/'))

const EUROPE = [1950, 600, 8250, 7000]

areas({
  file: 'bund1815', name: 'europa1815', id: 'europa-1815', title: 'Europa und der Deutsche Bund', stand: '1815 (nach dem Wiener Kongress)', key: 'bund1815', window: EUROPE, land: others, water: lakes,
  regions: [
    ['preussen', 'Preußen (im Deutschen Bund)', [105]], ['preussen-ausserhalb', 'Preußen (außerhalb des Bundes)', [14]],
    ['oesterreich', 'Österreich (im Deutschen Bund)', [107]], ['oesterreich-ausserhalb', 'Österreich (außerhalb des Bundes)', [46, 104]],
    ['bayern', 'Bayern', [67]], ['wuerttemberg', 'Württemberg', [84]], ['baden', 'Baden', [85]], ['sachsen', 'Sachsen', [74]], ['hannover', 'Hannover', [56]],
    ['mecklenburg', 'Mecklenburg', [63]], ['holstein', 'Holstein', [55]], ['oldenburg', 'Oldenburg', [82]], ['luxemburg', 'Luxemburg', [79]],
    ['frankreich', 'Frankreich', [5]], ['niederlande', 'Niederlande', [61]], ['schweiz', 'Schweiz', [60]], ['spanien', 'Spanien', [3]], ['portugal', 'Portugal', [2]],
    ['daenemark', 'Dänemark', [102]], ['russland', 'Russland', [11]], ['grossbritannien', 'Großbritannien und Irland', [33, 34]], ['schweden-norwegen', 'Schweden und Norwegen', [31, 103]],
  ],
  checkedAgainst: 'Commons „Deutscher Bund.svg“ (ziegelbrenner, CC BY-SA 3.0), Bundesgrenze und Staaten (Sichtprüfung).',
  simplification: 'Kleinere Bundesstaaten sind nicht einzeln wählbar (nur als Fläche des Bundes ohne Namen); italienische Staaten ohne eigene Gebiete.',
})
areas({
  file: 'europa1871', name: 'europa1871', id: 'europa-1871', title: 'Europa', stand: '1871', key: 'eu1871', window: EUROPE, land: others, water: lakes,
  regions: [
    ['deutschland', 'Deutsches Kaiserreich', [59]], ['frankreich', 'Frankreich', [12]], ['oesterreich-ungarn', 'Österreich-Ungarn', [8]], ['russland', 'Russisches Reich', [16]],
    ['grossbritannien', 'Großbritannien und Irland', [29]], ['italien', 'Italien', [13]], ['spanien', 'Spanien', [10]], ['portugal', 'Portugal', [9]], ['schweiz', 'Schweiz', [39]],
    ['belgien', 'Belgien', [42]], ['niederlande', 'Niederlande', [43]], ['daenemark', 'Dänemark', [48]], ['schweden', 'Schweden', [27]], ['norwegen', 'Norwegen', [49]],
    ['osmanisches-reich', 'Osmanisches Reich', [0]], ['griechenland', 'Griechenland', [2]], ['serbien', 'Serbien', [47]], ['rumaenien', 'Rumänien', [52]],
  ],
  checkedAgainst: 'Grenzverlauf des Kaiserreichs mit Commons „Deutsches Reich (1871-1918)-de.svg“ (ziegelbrenner, CC BY-SA 3.0) verglichen (Sichtprüfung).',
  simplification: 'Kleinststaaten weggelassen; Kongresspolen gehört zum Russischen Reich. Schweden und Norwegen waren in einer Union; Rumänien und Serbien standen bis 1878 formell unter osmanischer Oberhoheit; Montenegro ist kein eigenes Gebiet.',
})
areas({
  file: 'europa1914', name: 'europa1914', id: 'europa-1914', title: 'Europa', stand: '1914 (Kriegsbeginn)', key: 'eu1914', window: EUROPE, land: others, water: lakes,
  regions: [
    ['deutschland', 'Deutsches Reich', [13]], ['oesterreich-ungarn', 'Österreich-Ungarn', [19]], ['frankreich', 'Frankreich', [27]], ['grossbritannien', 'Großbritannien und Irland', [32, 17]],
    ['russland', 'Russisches Reich', [10, 12]], ['italien', 'Italien', [9]], ['osmanisches-reich', 'Osmanisches Reich', [16]], ['serbien', 'Serbien', [30]], ['montenegro', 'Montenegro', [40]],
    ['bulgarien', 'Bulgarien', [21]], ['rumaenien', 'Rumänien', [20]], ['griechenland', 'Griechenland', [11]], ['albanien', 'Albanien', [22]], ['belgien', 'Belgien', [8]], ['luxemburg', 'Luxemburg', [26]],
    ['niederlande', 'Niederlande', [29]], ['schweiz', 'Schweiz', [18]], ['spanien', 'Spanien', [2, 4]], ['portugal', 'Portugal', [1]], ['daenemark', 'Dänemark', [37]], ['schweden', 'Schweden', [14]], ['norwegen', 'Norwegen', [15]],
  ],
  checkedAgainst: 'Commons „Map Europe alliances 1914-en.svg“ (historicair u. a., CC BY-SA 2.5), Staaten und Grenzen.',
  simplification: 'Überseegebiete fehlen; Finnland ist als Teil des Russischen Reiches, Irland als Teil des Vereinigten Königreichs zusammengefasst.',
})
areas({
  file: 'europa1929', name: 'europa1929', id: 'europa-1929', title: 'Europa', stand: '1929 (Grenzen 1929 bis 1938)', key: 'eu1929', window: EUROPE, land: others, water: lakes,
  regions: [
    ['deutschland', 'Deutsches Reich', [15]], ['polen', 'Polen', [12]], ['tschechoslowakei', 'Tschechoslowakei', [22]], ['oesterreich', 'Österreich', [21]], ['ungarn', 'Ungarn', [44]],
    ['jugoslawien', 'Jugoslawien', [34]], ['rumaenien', 'Rumänien', [25]], ['bulgarien', 'Bulgarien', [26]], ['sowjetunion', 'Sowjetunion', [11]], ['litauen', 'Litauen', [23]], ['lettland', 'Lettland', [24]],
    ['estland', 'Estland', [28]], ['finnland', 'Finnland', [14]], ['danzig', 'Freie Stadt Danzig', [42]], ['schweden', 'Schweden', [16]], ['norwegen', 'Norwegen', [17]], ['daenemark', 'Dänemark', [49]],
    ['frankreich', 'Frankreich', [31]], ['belgien', 'Belgien', [10]], ['niederlande', 'Niederlande', [33]], ['luxemburg', 'Luxemburg', [30]], ['schweiz', 'Schweiz', [20]], ['italien', 'Italien', [50]],
    ['grossbritannien', 'Großbritannien', [37, 36]], ['irland', 'Irland', [19]], ['spanien', 'Spanien', [4]], ['portugal', 'Portugal', [6]], ['griechenland', 'Griechenland', [13]], ['albanien', 'Albanien', [27]], ['tuerkei', 'Türkei', [18]], ['saargebiet', 'Saargebiet', [46]],
  ],
  checkedAgainst: 'Commons „Europe in 1923.jpg“ (Bacon’s Standard Map of Europe, gemeinfrei), Staaten und Grenzen (Sichtprüfung).',
  simplification: 'Kleinststaaten weggelassen; Überseegebiete fehlen.',
})
areas({
  file: 'europa1956', name: 'europa1956', id: 'europa-1956', title: 'Europa', stand: '1956 bis 1990', key: 'eu1956', window: EUROPE, land: others, water: lakes,
  regions: [
    ['brd', 'Bundesrepublik Deutschland', [14]], ['ddr', 'DDR', [45]], ['polen', 'Polen', [9]], ['tschechoslowakei', 'Tschechoslowakei', [21]], ['ungarn', 'Ungarn', [22]], ['rumaenien', 'Rumänien', [23]],
    ['bulgarien', 'Bulgarien', [24]], ['albanien', 'Albanien', [25]], ['sowjetunion', 'Sowjetunion', [8]], ['jugoslawien', 'Jugoslawien', [33]], ['oesterreich', 'Österreich', [20]], ['schweiz', 'Schweiz', [19]],
    ['frankreich', 'Frankreich', [30]], ['grossbritannien', 'Großbritannien', [35, 34]], ['irland', 'Irland', [18]], ['italien', 'Italien', [7]], ['belgien', 'Belgien', [6]], ['niederlande', 'Niederlande', [32]], ['luxemburg', 'Luxemburg', [29]],
    ['daenemark', 'Dänemark', [42]], ['norwegen', 'Norwegen', [16]], ['schweden', 'Schweden', [15]], ['finnland', 'Finnland', [13]], ['island', 'Island', [0]], ['portugal', 'Portugal', [1]], ['spanien', 'Spanien', [3]], ['griechenland', 'Griechenland', [10]], ['tuerkei', 'Türkei', [17]],
  ],
  checkedAgainst: 'Commons „Cold war europe military alliances map en.png“ (CC BY-SA 3.0), Staaten und Grenzen (Sichtprüfung); West-Berlin ist kein eigenes Gebiet.',
  simplification: 'USA und Kanada liegen außerhalb der Karte; Kleinststaaten weggelassen.',
})
areas({
  file: 'deutschland1945', name: 'deutschland1945', id: 'deutschland-1945', title: 'Deutschland in Besatzungszonen', stand: '1945 bis 1949 (Zonengrenzen Stand 1947)', key: 'germany45', window: [0, 0, 3492, 2966], land: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14], water: [15], tol: 1.2,
  regions: [
    ['amerikanisch', 'Amerikanische Zone', [16]], ['britisch', 'Britische Zone', [17]], ['franzoesisch', 'Französische Zone', [18]], ['sowjetisch', 'Sowjetische Zone', [19]],
    ['berlin-sowjetisch', 'Berlin: sowjetischer Sektor', [20], true], ['berlin-amerikanisch', 'Berlin: amerikanischer Sektor', [21], true], ['berlin-britisch', 'Berlin: britischer Sektor', [22], true], ['berlin-franzoesisch', 'Berlin: französischer Sektor', [23], true],
    ['saarland', 'Saargebiet', [24], true], ['oestlich-polen', 'Ostgebiete unter polnischer Verwaltung', [25], true], ['koenigsberg', 'Gebiet unter sowjetischer Verwaltung (Königsberg)', [26], true],
  ],
  checkedAgainst: 'Commons „Deutschland Besatzungszonen - 1945 1946.svg“ (52 Pickup, CC BY-SA 3.0), Zonenzuordnung (Sichtprüfung).',
  simplification: 'Länder innerhalb der Zonen nicht dargestellt; Berliner Sektoren sehr klein (Listenzeile oder Kartenausschnitt nutzen).',
})
areas({
  file: 'verdun843', name: 'reichsteilung843', id: 'reichsteilung-843', title: 'Teilung des Frankenreichs (Vertrag von Verdun)', stand: '843', key: 'verdun', window: [140, 40, 890, 860], background: 'land', water: (s) => (s.fill || '').toUpperCase() === '#D8F2FE',
  rivers: (s) => /Flüsse/.test(s.ids.join('/')) && !/kleine/.test(s.ids.join('/')),
  lines: (s) => /Küsten/.test(s.ids.join('/')),
  regions: [['west', 'Westfrankenreich (Karl der Kahle)', [26]], ['mitte', 'Mittelreich (Lothar I.)', [3, 9, 15, 16, 17, 74, 0]], ['ost', 'Ostfrankenreich (Ludwig der Deutsche)', [2]]],
  checkedAgainst: 'Commons „Treaty of Verdun.svg“ (Christoph S., Wolpertinger, CC BY-SA 3.0), Aufteilung (Sichtprüfung).',
  simplification: 'Gradnetz weggelassen; schraffiertes Gebiet unklarer Zugehörigkeit ist nicht wählbar; Kirchenstaat zum Mittelreich gezählt wie in der Vorlage (Oberhoheit).',
})
areas({
  file: 'frankenreich', name: 'frankenreich814', id: 'frankenreich-481-814', title: 'Ausdehnung des Frankenreichs', stand: '481 bis 814 (Erwerbungen nach Zeitabschnitten)', key: 'franks', window: [190, 90, 1420, 1205],
  land: (s) => (s.fill || '').toLowerCase() === '#e0dbb7',
  regions: [
    ['bis-481', 'Gebiet A', [30]], ['bis-511', 'Gebiet B', [25, 26, 27]], ['bis-614', 'Gebiet C', [19, 20, 21, 22, 23, 24]],
    ['bis-768', 'Gebiet D', [16, 17, 18]], ['bis-814', 'Gebiet E', [11, 12, 13, 14, 15]], ['abhaengig', 'Gebiet F', [7, 8, 9, 10]],
  ],
  checkedAgainst: 'Commons „Growth of Frankish Power, 481-814.jpg“ (W. R. Shepherd, Historical Atlas, 1911, gemeinfrei), die Vorlage der Datei (Sichtprüfung).',
  simplification: 'Beschriftungen, Flüsse und Schlachtorte weggelassen; Gebiete nach Erwerbszeit zusammengefasst.',
})
{
  const R = [
    ['italia', 'Italia', [35]], ['alpes', 'Alpenprovinzen', [39, 40]], ['cyprus', 'Cyprus', [189], true], ['sicilia', 'Sicilia', [111], true], ['sardinia', 'Sardinia', [58], true], ['corsica', 'Corsica', [57], true], ['narbonensis', 'Gallia Narbonensis', [43]], ['aquitania', 'Aquitania', [44]],
    ['lugdunensis', 'Gallia Lugdunensis', [42]], ['belgica', 'Belgica', [38]], ['germania', 'Germania (inferior und superior)', [36, 37]], ['britannia', 'Britannia', [119], true], ['tarraconensis', 'Hispania Tarraconensis', [45]],
    ['baetica', 'Hispania Baetica', [50]], ['lusitania', 'Lusitania', [46]], ['mauretania', 'Mauretania', [20, 21]], ['africa', 'Africa Proconsularis', [19]], ['cyrene', 'Creta et Cyrenaica', [12]], ['aegyptus', 'Aegyptus', [11]],
    ['arabia', 'Arabia Petraea', [10]], ['iudaea', 'Iudaea', [4]], ['syria', 'Syria', [9]], ['mesopotamia', 'Mesopotamia und Assyria', [8, 7]], ['armenia', 'Armenia', [6]], ['cappadocia', 'Cappadocia', [13]], ['cilicia', 'Cilicia', [14]],
    ['galatia', 'Galatia', [15]], ['lycia', 'Lycia et Pamphylia', [16]], ['asia', 'Asia', [17]], ['bithynia', 'Bithynia et Pontus', [27]], ['thracia', 'Thracia', [28]], ['macedonia', 'Macedonia', [25]], ['achaia', 'Achaia und Epirus', [22, 26]],
    ['moesia', 'Moesia', [23, 30]], ['dacia', 'Dacia', [29]], ['dalmatia', 'Dalmatia', [32]], ['pannonia', 'Pannonia', [24, 31]], ['noricum', 'Noricum', [33]], ['raetia', 'Raetia', [34]],
  ]
  areas({
    file: 'rom117', name: 'roemischesReich117', id: 'roemisches-reich-117', title: 'Römisches Reich mit Provinzen', stand: '117 n. Chr. (größte Ausdehnung unter Trajan)', key: 'rome117', window: [-10, 100, 2190, 1600], background: 'land',
    water: (s) => ['st18', 'st31', 'st32'].includes(s.cls.trim()),
    rivers: (s) => ['st10', 'st29', 'st30', 'st16', 'st17'].includes(s.cls.trim()),
    regions: R, tol: 1.2,
    // land outside the empire that the source paints above the sea (Ireland and others)
    isles: (s, i) => i > 51 && (s.fill || '').toUpperCase() === '#EEF4D7',
    checkedAgainst: 'Commons „Roman Empire Trajan 117AD.png“ (Tataryn, CC BY-SA 3.0), Ausdehnung und Provinzen (Sichtprüfung).',
    simplification: 'Provinzgrenzen stark vereinfacht; Klientelstaaten, Städte und Beschriftungen weggelassen; kleine Provinzen zusammengefasst.',
  })
}
