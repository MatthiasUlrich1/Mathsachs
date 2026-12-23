/**
 * Quellenwerkstatt (Geschichte): mark segments of a source (categories or evidence) or interpret numbered points of a
 * picture. Pure logic: validation, neutral start state, grading, summaries and the paper version.
 */

export type SaMode = 'text' | 'evidence' | 'image'
export type SaSourceKind = 'original' | 'translation' | 'example'

/** Evidence of a source; mandatory for every task. */
export interface SaSource {
  author: string
  title: string
  year: string | number
  /** Where it can be found (edition, archive, URL); for invented texts e.g. "erfundener Beispieltext". */
  reference: string
  kind: SaSourceKind
}

export interface SaSegmentInput {
  text: string
  /** mode 'text': label of one of the categories; no category = neutral (distractor). */
  category?: string
  /** mode 'evidence': this segment supports the statement. */
  evidence?: boolean
}

export interface SaTextSourceInput {
  source: SaSource
  segments: SaSegmentInput[]
}

export interface SaImageInput {
  /** Only /anatomy/, /maps/ or /history/. */
  src: string
  /** Describes what is seen; must not contain an interpretation. */
  alt: string
  attribution: string
  /** Pixel size (or aspect ratio) of the file; needed for the point distances. */
  width: number
  height: number
}

export interface SaPointInput {
  /** Percent of the picture width / height. */
  x: number
  y: number
  /** The right interpretation. */
  meaning: string
  /** Optional neutral description of the spot ("Mann mit Mütze") for screen readers and print. */
  detail?: string
}

export interface SaSegment {
  id: string
  /** Running number over all sources, also used on paper. */
  nr: number
  text: string
}

export interface SaTextSource {
  source: SaSource
  segments: SaSegment[]
}

export interface SaCategory {
  id: string
  label: string
  symbol: string
}

export interface SaPoint {
  id: string
  nr: number
  x: number
  y: number
  detail?: string
}

export interface SaMeaning {
  id: string
  label: string
}

export interface SaImage {
  src: string
  alt: string
  attribution: string
  width: number
  height: number
}

/** The solution; handed to the widget only after checking. */
export interface SaSpec {
  mode: SaMode
  /** text / evidence: segment id -> category id. Segments without entry are neutral. */
  targets: Record<string, string>
  /** image: point id -> meaning id. */
  links: Record<string, string>
  segmentCount: number
}

/** Everything the learner sees. */
export interface SaView {
  mode: SaMode
  sources: SaTextSource[]
  categories: SaCategory[]
  statement?: string
  context?: string
  imageSource?: SaSource
  image?: SaImage
  points: SaPoint[]
  meanings: SaMeaning[]
}

export interface SaInputValue {
  /** segment id -> category id */
  marks: Record<string, string>
  /** point id -> meaning id */
  links: Record<string, string>
}

export const SA_EVIDENCE: SaCategory = { id: 'e', label: 'Beleg', symbol: '★' }
export const SA_SYMBOLS = ['▲', '●', '■', '◆'] as const
export const SA_KIND_NOTE: Record<SaSourceKind, string> = { original: '', translation: 'übersetzt', example: 'erfundener Beispieltext' }
/** Smallest picture width of a phone; the points must be at least SA_POINT_GAP apart there. */
export const SA_PHONE_WIDTH = 343
export const SA_POINT_GAP = 44
const IMAGE_SRC = /^\/(anatomy|maps|history)\/[A-Za-z0-9_-][A-Za-z0-9_.-]*\.(png|jpe?g|svg|webp)$/i

export const saEmptyInput = (): SaInputValue => ({ marks: {}, links: {} })

export const saTouched = (v: Partial<SaInputValue>): boolean => Object.keys(v.marks ?? {}).length + Object.keys(v.links ?? {}).length > 0

const need = (v: unknown, what: string): string => {
  const s = String(v ?? '').trim()
  if (!s) throw new Error(`${what} fehlt`)
  return s
}
const norm = (s: string): string => s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim()
const contains = (hay: string, needle: string): boolean => ` ${norm(hay)} `.includes(` ${norm(needle)} `)
const unique = (values: string[], what: string): void => {
  if (new Set(values.map(norm)).size !== values.length) throw new Error(`${what} kommen doppelt vor`)
}

export function saCheckSource(source: SaSource | undefined): SaSource {
  if (!source) throw new Error('Quellenbeleg fehlt')
  if (!(source.kind in SA_KIND_NOTE)) throw new Error('Quellenbeleg: kind muss original, translation oder example sein')
  return {
    author: need(source.author, 'Quellenbeleg: Autor'),
    title: need(source.title, 'Quellenbeleg: Titel'),
    year: need(source.year, 'Quellenbeleg: Jahr'),
    reference: need(source.reference, 'Quellenbeleg: Fundstelle'),
    kind: source.kind,
  }
}

/** Negative Jahreszahlen sind Jahre v. Chr. (kein "(-70)" in der Quellenangabe). */
export const saYear = (year: string | number): string => {
  const n = Number(year)
  return Number.isInteger(n) && n < 0 ? `${-n} v. Chr.` : String(year)
}

export const saSourceLine = (s: SaSource): string => `${s.author}: ${s.title} (${saYear(s.year)}). ${s.reference}`

/** `first` and optionally a second source; `categories` only in mode 'text'. */
export function saBuildText(
  mode: 'text' | 'evidence',
  inputs: SaTextSourceInput[],
  extra: { categories?: string[]; statement?: string; context?: string },
): { view: SaView; spec: SaSpec } {
  if (inputs.length < 1 || inputs.length > 2) throw new Error('Eine oder zwei Quellen angeben')
  let categories: SaCategory[] = [SA_EVIDENCE]
  if (mode === 'text') {
    const labels = (extra.categories ?? []).map((c) => need(c, 'Kategorie'))
    if (labels.length < 2 || labels.length > 4) throw new Error('2 bis 4 Kategorien angeben')
    unique(labels, 'Kategorien')
    categories = labels.map((label, i) => ({ id: `c${i + 1}`, label, symbol: SA_SYMBOLS[i]! }))
  }
  let nr = 0
  const targets: Record<string, string> = {}
  const sources = inputs.map((input) => {
    const source = saCheckSource(input.source)
    if (!input.segments?.length) throw new Error('Quelle ohne Abschnitte')
    const segments = input.segments.map((seg) => {
      nr += 1
      const id = `s${nr}`
      if (mode === 'text' && seg.category !== undefined && seg.category.trim()) {
        const cat = categories.find((c) => norm(c.label) === norm(seg.category!))
        if (!cat) throw new Error(`Unbekannte Kategorie „${seg.category}“`)
        targets[id] = cat.id
      }
      if (mode === 'evidence' && seg.evidence) targets[id] = SA_EVIDENCE.id
      return { id, nr, text: need(seg.text, 'Text eines Abschnitts') }
    })
    return { source, segments }
  })
  if (nr < 2 || nr > 16) throw new Error('2 bis 16 Abschnitte angeben')
  const count = (id: string) => Object.values(targets).filter((t) => t === id).length
  let statement: string | undefined
  if (mode === 'text') {
    for (const c of categories) {
      if (count(c.id) === 0) throw new Error(`Kategorie „${c.label}“ hat keinen Treffer`)
      if (count(c.id) * 2 > nr) throw new Error(`Kategorie „${c.label}“ trifft mehr als die Hälfte: alles so zu markieren brächte Punkte`)
    }
  } else {
    statement = need(extra.statement, 'Aussage bzw. Frage (statement)')
    const k = count(SA_EVIDENCE.id)
    if (k < 1 || k > 3) throw new Error('1 bis 3 Abschnitte als Beleg kennzeichnen')
    if (k === nr) throw new Error('Mindestens ein Abschnitt darf kein Beleg sein')
  }
  const context = extra.context?.trim()
  return {
    view: { mode, sources, categories, ...(statement ? { statement } : {}), ...(context ? { context } : {}), points: [], meanings: [] },
    spec: { mode, targets, links: {}, segmentCount: nr },
  }
}

export function saBuildImage(input: {
  source: SaSource
  image: SaImageInput
  points: SaPointInput[]
  distractors?: string[]
  context?: string
}): { view: SaView; spec: SaSpec } {
  const source = saCheckSource(input.source)
  const img = input.image
  if (!img) throw new Error('Bild fehlt')
  if (!IMAGE_SRC.test(img.src)) throw new Error('Das Bild muss aus /anatomy/, /maps/ oder /history/ stammen')
  const alt = need(img.alt, 'Alternativtext des Bildes')
  const attribution = need(img.attribution, 'Bildnachweis (attribution)')
  const { width, height } = img
  if (!(width > 0) || !(height > 0)) throw new Error('Breite und Höhe des Bildes angeben')
  const raw = input.points ?? []
  if (raw.length < 2 || raw.length > 6) throw new Error('2 bis 6 Bildpunkte angeben')
  const boxHeight = (SA_PHONE_WIDTH * height) / width
  const px = raw.map((p) => ({ x: (p.x / 100) * SA_PHONE_WIDTH, y: (p.y / 100) * boxHeight }))
  const half = SA_POINT_GAP / 2
  px.forEach((p, i) => {
    if (!(p.x >= half && p.x <= SA_PHONE_WIDTH - half && p.y >= half && p.y <= boxHeight - half)) {
      throw new Error(`Bildpunkt ${i + 1} liegt zu nah am Rand oder außerhalb des Bildes`)
    }
    for (let j = 0; j < i; j++) {
      if (Math.hypot(p.x - px[j]!.x, p.y - px[j]!.y) < SA_POINT_GAP) {
        throw new Error(`Bildpunkte ${j + 1} und ${i + 1} liegen bei ${SA_PHONE_WIDTH} px Bildbreite näher als ${SA_POINT_GAP} px`)
      }
    }
  })
  const right = raw.map((p) => need(p.meaning, 'Deutung eines Bildpunkts'))
  const all = [...right, ...(input.distractors ?? []).map((d) => d.trim()).filter(Boolean)]
  unique(all, 'Deutungen')
  for (const meaning of all) {
    if (contains(alt, meaning)) throw new Error(`Der Alternativtext verrät die Deutung „${meaning}“`)
    if (raw.some((p) => p.detail && contains(p.detail, meaning))) throw new Error(`Eine Punktbeschreibung verrät die Deutung „${meaning}“`)
  }
  // Numbers follow the position (top to bottom, left to right), never the authoring order.
  const order = raw.map((_, i) => i).sort((a, b) => raw[a]!.y - raw[b]!.y || raw[a]!.x - raw[b]!.x)
  const supply = [...all].sort((a, b) => a.localeCompare(b, 'de'))
  if (order.every((i, n) => supply[n] === right[i])) supply.push(supply.shift()!)
  const meanings = supply.map((label, i) => ({ id: `m${i + 1}`, label }))
  const points: SaPoint[] = order.map((i, n) => {
    const p = raw[i]!
    return { id: `p${n + 1}`, nr: n + 1, x: p.x, y: p.y, ...(p.detail?.trim() ? { detail: p.detail.trim() } : {}) }
  })
  const links = Object.fromEntries(order.map((i, n) => [`p${n + 1}`, meanings.find((m) => m.label === right[i])!.id]))
  const context = input.context?.trim()
  return {
    view: {
      mode: 'image',
      sources: [],
      categories: [],
      imageSource: source,
      image: { src: img.src, alt, attribution, width, height },
      points,
      meanings,
      ...(context ? { context } : {}),
    },
    spec: { mode: 'image', targets: {}, links, segmentCount: 0 },
  }
}

export interface SaEvaluation {
  ok: boolean
  fraction: number
  /** One entry per expected mark / point. */
  parts: boolean[]
  right: number
  wrong: number
}

export function saEvaluate(spec: SaSpec, input: Partial<SaInputValue>): SaEvaluation {
  if (spec.mode === 'image') {
    const links = input.links ?? {}
    const parts = Object.entries(spec.links).map(([id, m]) => links[id] === m)
    const right = parts.filter(Boolean).length
    const wrong = Object.entries(links).filter(([id, m]) => spec.links[id] !== m).length
    return { ok: right === parts.length && wrong === 0, fraction: parts.length ? right / parts.length : 0, parts, right, wrong }
  }
  const marks = input.marks ?? {}
  const wanted = Object.entries(spec.targets)
  const parts = wanted.map(([id, c]) => marks[id] === c)
  const right = parts.filter(Boolean).length
  const marked = Object.keys(marks).length
  const wrong = Object.entries(marks).filter(([id, c]) => spec.targets[id] !== c).length
  // Marking everything is no answer when some segments are neutral.
  const everything = marked >= spec.segmentCount && wanted.length < spec.segmentCount
  const fraction = everything || !wanted.length ? 0 : Math.max(0, right - wrong) / wanted.length
  return { ok: right === wanted.length && wrong === 0, fraction, parts, right, wrong }
}

/** The fully correct answer. */
export const saSolutionInput = (spec: SaSpec): SaInputValue => ({ marks: { ...spec.targets }, links: { ...spec.links } })

export function saSummary(input: Partial<SaInputValue>, view?: Partial<SaView>): string {
  if (!saTouched(input)) return '—'
  if (view?.mode === 'image') {
    return (view.points ?? [])
      .filter((p) => input.links?.[p.id])
      .map((p) => `${p.nr}: ${view.meanings?.find((m) => m.id === input.links![p.id])?.label ?? '?'}`)
      .join('; ')
  }
  return Object.entries(input.marks ?? {})
    .sort(([a], [b]) => Number(a.slice(1)) - Number(b.slice(1)))
    .map(([id, c]) => `Abschnitt ${id.slice(1)}: ${view?.categories?.find((x) => x.id === c)?.label ?? c}`)
    .join('; ')
}

/** Relative URL, so the picture also loads in the desktop app (base './'). */
export const saImageUrl = (src: string): string => (src.startsWith('/') ? `.${src}` : src)

const esc = (s: string): string => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const letter = (i: number): string => String.fromCharCode(65 + i)

const printHead = (s: SaSource): string => {
  const note = SA_KIND_NOTE[s.kind]
  return `<p style="margin:0 0 4px;font-size:0.85em">${esc(saSourceLine(s))}${note ? ` <strong>[${note}]</strong>` : ''}</p>`
}

/** Paper version: numbered segments or numbered points; never the solution. */
export function saPrintParts(view: SaView): { html: string; paperHint: string; answerBlank: string } {
  const context = view.context ? `<p style="margin:0 0 6px"><em>${esc(view.context)}</em></p>` : ''
  if (view.mode === 'image' && view.image) {
    const dots = view.points
      .map(
        (p) =>
          `<span style="position:absolute;left:${p.x}%;top:${p.y}%;width:22px;height:22px;margin:-12px 0 0 -12px;border:2px solid currentColor;border-radius:50%;background:Canvas;text-align:center;line-height:22px;font-weight:700;-webkit-print-color-adjust:exact;print-color-adjust:exact">${p.nr}</span>`,
      )
      .join('')
    const rows = view.points.map((p) => `<li>Punkt ${p.nr}${p.detail ? ` (${esc(p.detail)})` : ''}: ______</li>`).join('')
    const pool = view.meanings.map((m, i) => `<li><strong>${letter(i)}</strong> ${esc(m.label)}</li>`).join('')
    return {
      html: `${context}${view.imageSource ? printHead(view.imageSource) : ''}<div style="position:relative;display:inline-block;max-width:420px;width:100%"><img src="${esc(saImageUrl(view.image.src))}" alt="${esc(view.image.alt)}" style="display:block;width:100%">${dots}</div><p style="margin:2px 0;font-size:0.75em">${esc(view.image.attribution)}</p><ul style="list-style:none;padding:0">${rows}</ul><ul style="list-style:none;padding:0">${pool}</ul>`,
      paperHint: 'Schreibe zu jedem Punkt den Buchstaben der passenden Deutung. Jede Deutung passt höchstens einmal.',
      answerBlank: '',
    }
  }
  const texts = view.sources
    .map((src, i) => {
      const title = view.sources.length > 1 ? `<p style="margin:6px 0 2px"><strong>Quelle ${letter(i)}</strong></p>` : ''
      const items = src.segments.map((s) => `<p style="margin:0 0 8px;line-height:1.8">[${s.nr}] ${esc(s.text)}</p>`).join('')
      return `${title}${printHead(src.source)}${items}`
    })
    .join('')
  if (view.mode === 'evidence') {
    return {
      html: `${context}<p style="margin:0 0 6px"><strong>${esc(view.statement ?? '')}</strong></p>${texts}`,
      paperHint: 'Unterstreiche die Abschnitte, die das belegen, und notiere ihre Nummern.',
      answerBlank: 'Belege: Abschnitt ______',
    }
  }
  const legend = view.categories.map((c) => `${c.symbol} ${c.label}`).join(', ')
  return {
    html: `${context}${texts}`,
    paperHint: `Schreibe vor jeden passenden Abschnitt das Zeichen der Kategorie: ${legend}. Nicht jeder Abschnitt gehört zu einer Kategorie.`,
    answerBlank: '',
  }
}

/** Authoring: "Text | Kategorie" per line; in mode 'evidence' any mark after the bar ("x", "Beleg") counts. */
export function saParseSegmentLines(text: string, mode: 'text' | 'evidence'): SaSegmentInput[] {
  return text
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
    .map((line) => {
      const cut = line.lastIndexOf('|')
      const body = (cut < 0 ? line : line.slice(0, cut)).trim()
      const tag = cut < 0 ? '' : line.slice(cut + 1).trim()
      if (!tag) return { text: body }
      return mode === 'evidence' ? { text: body, evidence: true } : { text: body, category: tag }
    })
}

/** Authoring: "x | y | Deutung | Beschreibung (optional)" per line. */
export function saParsePointLines(text: string): SaPointInput[] {
  return text
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
    .map((line) => {
      const [x = '', y = '', meaning = '', detail = ''] = line.split('|').map((s) => s.trim())
      const num = (s: string) => (s ? Number(s.replace(',', '.')) : Number.NaN)
      return { x: num(x), y: num(y), meaning, ...(detail ? { detail } : {}) }
    })
}
