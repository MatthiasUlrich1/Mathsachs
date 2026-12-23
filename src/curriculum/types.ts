import type { Rng } from '../lib/rng'

export type AnswerKind = 'integer' | 'decimal' | 'fraction' | 'text'

/**
 * Fachliches Basiswissen (Rubrik „Wissen“ / „Fachwissen“).
 * Nur **reines Fachwissen**, das zur Lösung der *aktuellen* Frage beiträgt
 * (Fakten, Zusammenhänge, Merkmale) — kein Meta zu Bedienung, Wertung oder
 * Aufgabenablauf. Text ist eine eigene Formulierung (Fakten ohne Urheberrecht).
 * Quellenangaben verweisen auf weiterführende Literatur.
 *
 * Bevorzugt auf der `Task` setzen (fragebezogen). Topic-Level ist Fallback
 * (Curriculum-Browser / Themen ohne per-Task-Text).
 */
export interface Fachwissen {
  /** Reines Fachwissen zur Frage (typisch 2–5 Sätze). */
  text: string
  /**
   * Titel der zitierten Quelle, z. B. „Wikipedia: Bruchrechnung".
   * Wird in der Benutzeroberfläche als „Quelle" angezeigt.
   */
  quelle?: string
  /**
   * URL zu einer weiterführenden Quelle (z. B. Wikipedia CC BY-SA 4.0).
   * Der Link öffnet sich in einem neuen Tab.
   */
  url?: string
  /**
   * Optionales Erkundungs-Tafelbild (nicht bewertet) im Fachwissen-Panel.
   * Reine Daten: Board-ID aus `src/lib/exploreBoards.ts` plus optionale Startwerte je Regler-ID.
   */
  explore?: { boardId: string; params?: Record<string, number> }
}

/** What the learner typed, depending on the input widget shown. */
export type UserInput =
  | { kind: 'value'; value: string }
  | { kind: 'fraction'; num: string; den: string }
  | { kind: 'numberLine'; value: number }
  | { kind: 'dragDropSort'; order: number[] }
  | { kind: 'dragDropSlots'; slots: Array<number | null>; result?: string }
  /** Image labeling: drag chips into fixed drop fields (optional leader lines). */
  | { kind: 'imageLabelSlots'; slots: Array<number | null> }
  | { kind: 'digitGrid'; digits: string[]; answerRows?: string[][] }
  | { kind: 'choicePick'; choice: string }
  | { kind: 'multiSelect'; selected: string[] }
  | { kind: 'coordinateClick'; x: number; y: number; points?: Array<{ x: number; y: number }> }
  | { kind: 'coordinateDraw'; scene: import('../lib/coordinateScene').CoordinateScene }
  /** Guided construction: drawing so far + index of the current step (steps.length = all done). */
  | {
      kind: 'constructionSteps'
      scene: import('../lib/coordinateScene').CoordinateScene
      stepIndex: number
    }
  | { kind: 'paramSlider'; values: Record<string, number> }
  /** Virtual Geodreieck: degrees measured/drawn; untouched = not attempted. */
  | { kind: 'angleProtractor'; degrees: number | null; touched: boolean }
  /** Virtual ruler: length in cm measured/drawn; untouched = not attempted. */
  | { kind: 'rulerMeasure'; length: number | null; touched: boolean }
  /** Pointer instrument (Amperemeter, Voltmeter, Kraftmesser, Thermometer): value read or set; untouched = not attempted. */
  | { kind: 'meterRead'; value: number | null; touched: boolean }
  /** Stopwatch (read / set / measure): total time in seconds; untouched or running = not attempted (null). */
  | { kind: 'stopwatch'; seconds: number | null; touched: boolean }
  /** Ray diagram: construct mode = end point per requested ray (null = not drawn); image mode = marked image point. */
  | { kind: 'rayDiagram'; ends: Array<{ x: number; y: number } | null>; point: { x: number; y: number } | null }
  /** Circuit builder: parts placed on the breadboard (cell, quarter turns, switch position); empty = untouched. */
  | { kind: 'circuitBuild'; tiles: Array<{ id: string; col: number; row: number; rot: number; on?: boolean }> }
  /** Fraction model: number of parts and the (0-based) indices of the shaded parts. */
  | { kind: 'fractionModel'; den: number; shaded: number[] }
  /** Fraction wall: selected tile runs from the left edge, per row. */
  | { kind: 'fractionWall'; selected: Array<{ row: number; count: number }> }
  /** Dividing tool: parts per whole and, per part, the person (0-based) who got it (`null` = not handed out). */
  | { kind: 'divideTool'; partsPerWhole: number; assignment: Array<number | null> }
  /** Ratio bar: field colours (colour mode) or the two typed shares (split mode, `parts` stays empty). */
  | { kind: 'ratioBar'; parts: Array<'A' | 'B' | null>; amounts?: [string, string] }
  /** Number line with several labels: id -> value of the placed labels (unplaced labels have no entry). */
  | { kind: 'numberLineMulti'; positions: Record<string, number> }
  /** Tree diagram: typed values of the blank branch fields and leaf (path) fields, keyed by edge/path id. */
  | { kind: 'treeDiagram'; branches: Record<string, string>; leaves: Record<string, string> }
  /** Bar chart: one height per category, `null` for a bar that was never moved. */
  | { kind: 'barChart'; values: Array<number | null> }
  /** Curve drawing: the drawn graph as polyline in data coordinates (empty = untouched); `anchors` are the support points of the Stützpunkte mode. */
  | { kind: 'curveDraw'; mode: 'draw' | 'points'; curve: Array<[number, number]>; anchors?: Array<[number, number]> }
  /** Food web: drawn arrows [eaten, eater] and assigned roles per node id; both empty = untouched. */
  | { kind: 'foodWeb'; edges: Array<[string, string]>; roles: Record<string, string> }
  /** Timeline: year per placed card, the two ends of a period and the typed duration (signed years, no year 0); all empty = untouched. */
  | { kind: 'timeline'; positions: Record<string, number>; span: [number | null, number | null]; duration: string }
  /** Quellenwerkstatt: category per marked segment id and meaning per picture point id; both empty = untouched. */
  | { kind: 'sourceAnalysis'; marks: Record<string, string>; links: Record<string, string> }
  /** Constitution scheme: chip per box, drawn arrows [from, to, kind], category per box, marked boxes / arrows; all empty = untouched. */
  | { kind: 'constitution'; placed: Record<string, string>; arrows: Array<[string, string, string]>; classes: Record<string, string>; marked: string[] }
  /** History map: marked areas / places, category per area, places of a route in order; all empty = untouched. */
  | { kind: 'historyMap'; selected: string[]; colors: Record<string, string>; route: string[] }
  /** Punnett square: typed gametes of the two axes (parent 1 = columns, parent 2 = rows) and the offspring genotypes row-major; '' = empty. */
  | { kind: 'punnett'; cols: string[]; rows: string[]; cells: string[] }
  /** Pedigree analysis: chosen mode of inheritance (null = none), marked person ids, selected genotypes per person id (no entry = none). */
  | { kind: 'pedigree'; mode: string | null; marked: string[]; genotypes: Record<string, string[]> }
  /** Dichotomous key: recorded walk path (a / b), picked taxon id and placed organisms per end slot; all empty = untouched. */
  | { kind: 'idKey'; path: Array<'a' | 'b'>; taxon: string | null; slots: Record<string, string> }
  /** Microscope: chip id placed per part id, chosen eyepiece / objective, typed total magnification, knob positions (null = untouched); all empty = untouched. */
  | { kind: 'microscope'; parts: Record<string, string>; eyepiece: number | null; objective: number | null; total: string; coarse: number | null; fine: number | null }
  /** Sequence editor: typed base / chosen amino acid per box ('' = empty), tapped base of a mutation ("o3" original / "m3" mutated), chosen type and consequence; all empty = untouched. */
  | { kind: 'sequence'; cells: string[]; mark: string | null; type: string | null; effect: string | null }
  /** Pie chart: the share (percent) of every sector, `null` while no boundary was moved. */
  | { kind: 'pieChart'; percents: number[] | null }
  /** Clock: hour 0..11 (0 = 12 o'clock) and minute 0..59 of the hands; `touched` is false until a hand was moved (the start shows 12:00). */
  | { kind: 'clock'; h: number; m: number; touched: boolean }
  /** Symmetry drawing: the coloured grid cells as "x,y" (column, row from 0); empty until a cell was tapped. */
  | { kind: 'symmetryDraw'; cells: string[] }
  | { kind: 'equationSteps'; ops: string[] }
  /** Two-column click pairing: leftId → rightId ('' = unpaired). */
  | { kind: 'pairMatch'; links: Record<string, string> }
  /** Several gaps in one cloze text. */
  | { kind: 'clozeMulti'; blanks: string[] }
  /** Icon/emoji card pick (same shape as choice, distinct widget). */
  | { kind: 'iconBelong'; choice: string }
  /** Flashcard: must flip, then tip answer. */
  | { kind: 'flashcardFlip'; flipped: boolean; answer: string }

/** A blank input matching the widget for a given answer kind. */
export const emptyInput = (
  kind:
    | AnswerKind
    | InteractiveConfig['type'],
): UserInput => {
  if (kind === 'fraction') return { kind: 'fraction', num: '', den: '' }
  if (kind === 'numberLine') return { kind: 'numberLine', value: 0 }
  if (kind === 'dragDropSort') return { kind: 'dragDropSort', order: [] }
  if (kind === 'dragDropSlots') return { kind: 'dragDropSlots', slots: [] }
  if (kind === 'imageLabelSlots') return { kind: 'imageLabelSlots', slots: [] }
  if (kind === 'digitGrid') return { kind: 'digitGrid', digits: [] }
  // sourceQuote answers via choicePick; causeEffect via pairMatch.
  if (kind === 'choicePick' || kind === 'sourceQuote') return { kind: 'choicePick', choice: '' }
  if (kind === 'multiSelect') return { kind: 'multiSelect', selected: [] }
  if (kind === 'coordinateClick') return { kind: 'coordinateClick', x: 0, y: 0 }
  if (kind === 'coordinateDraw')
    return {
      kind: 'coordinateDraw',
      scene: { xRange: [-5, 5], yRange: [-5, 5], snap: 'half', objects: [] },
    }
  if (kind === 'constructionSteps')
    return {
      kind: 'constructionSteps',
      scene: { xRange: [-5, 5], yRange: [-5, 5], snap: 'half', objects: [] },
      stepIndex: 0,
    }
  if (kind === 'paramSlider') return { kind: 'paramSlider', values: {} }
  if (kind === 'angleProtractor') return { kind: 'angleProtractor', degrees: null, touched: false }
  if (kind === 'rulerMeasure') return { kind: 'rulerMeasure', length: null, touched: false }
  if (kind === 'meterRead') return { kind: 'meterRead', value: null, touched: false }
  if (kind === 'stopwatch') return { kind: 'stopwatch', seconds: null, touched: false }
  if (kind === 'rayDiagram') return { kind: 'rayDiagram', ends: [], point: null }
  if (kind === 'circuitBuild') return { kind: 'circuitBuild', tiles: [] }
  if (kind === 'fractionModel') return { kind: 'fractionModel', den: 4, shaded: [] }
  if (kind === 'fractionWall') return { kind: 'fractionWall', selected: [] }
  if (kind === 'divideTool') return { kind: 'divideTool', partsPerWhole: 1, assignment: [] }
  if (kind === 'ratioBar') return { kind: 'ratioBar', parts: [] }
  if (kind === 'numberLineMulti') return { kind: 'numberLineMulti', positions: {} }
  if (kind === 'treeDiagram') return { kind: 'treeDiagram', branches: {}, leaves: {} }
  if (kind === 'barChart') return { kind: 'barChart', values: [] }
  if (kind === 'punnett') return { kind: 'punnett', cols: [], rows: [], cells: [] }
  if (kind === 'pedigree') return { kind: 'pedigree', mode: null, marked: [], genotypes: {} }
  if (kind === 'idKey') return { kind: 'idKey', path: [], taxon: null, slots: {} }
  if (kind === 'microscope') return { kind: 'microscope', parts: {}, eyepiece: null, objective: null, total: '', coarse: null, fine: null }
  if (kind === 'sequence') return { kind: 'sequence', cells: [], mark: null, type: null, effect: null }
  if (kind === 'pieChart') return { kind: 'pieChart', percents: null }
  if (kind === 'curveDraw') return { kind: 'curveDraw', mode: 'draw', curve: [] }
  if (kind === 'foodWeb') return { kind: 'foodWeb', edges: [], roles: {} }
  if (kind === 'timeline') return { kind: 'timeline', positions: {}, span: [null, null], duration: '' }
  if (kind === 'sourceAnalysis') return { kind: 'sourceAnalysis', marks: {}, links: {} }
  if (kind === 'historyMap') return { kind: 'historyMap', selected: [], colors: {}, route: [] }
  if (kind === 'constitution') return { kind: 'constitution', placed: {}, arrows: [], classes: {}, marked: [] }
  if (kind === 'clock') return { kind: 'clock', h: 0, m: 0, touched: false }
  if (kind === 'symmetryDraw') return { kind: 'symmetryDraw', cells: [] }
  if (kind === 'equationSteps') return { kind: 'equationSteps', ops: [] }
  if (kind === 'pairMatch' || kind === 'causeEffect') return { kind: 'pairMatch', links: {} }
  if (kind === 'clozeMulti') return { kind: 'clozeMulti', blanks: [] }
  if (kind === 'iconBelong') return { kind: 'iconBelong', choice: '' }
  if (kind === 'flashcardFlip') return { kind: 'flashcardFlip', flipped: false, answer: '' }
  return { kind: 'value', value: '' }
}

/**
 * Interactive component configuration for tasks.
 */
export interface InteractiveConfig {
  type:
    | 'numberLine'
    | 'dragDropSort'
    | 'dragDropSlots'
    | 'imageLabelSlots'
    | 'digitGrid'
    | 'choicePick'
    | 'multiSelect'
    | 'coordinateClick'
    | 'coordinateDraw'
    | 'constructionSteps'
    | 'paramSlider'
    | 'angleProtractor'
    | 'rulerMeasure'
    | 'meterRead'
    | 'stopwatch'
    | 'rayDiagram'
    | 'circuitBuild'
    | 'fractionModel'
    | 'fractionWall'
    | 'divideTool'
    | 'ratioBar'
    | 'numberLineMulti'
    | 'treeDiagram'
    | 'barChart'
    | 'pieChart'
    | 'curveDraw'
    | 'foodWeb'
    | 'timeline'
    | 'sourceAnalysis'
    | 'historyMap'
    | 'constitution'
    | 'punnett'
    | 'pedigree'
    | 'idKey'
    | 'microscope'
    | 'sequence'
    | 'clock'
    | 'symmetryDraw'
    | 'equationSteps'
    | 'pairMatch'
    | 'clozeMulti'
    | 'iconBelong'
    | 'flashcardFlip'
    | 'sourceQuote'
    | 'causeEffect'
  props: Record<string, any> // Component-specific props
}

export interface Task {
  /** Question text. Fractions are written inline as "a/b". */
  question: string
  /** Optional unit rendered next to the answer field, e.g. "cm²". */
  unit?: string
  answerKind: AnswerKind
  /** Canonical solution, shown in worksheet keys and after a mistake. */
  solution: string
  /** Task-specific, step-by-step explanation. */
  explanation: string
  /** Validate the learner's answer (all-or-nothing). */
  check: (input: UserInput) => boolean
  /**
   * Optional partial credit. When set, PracticeSession awards
   * `round(pointsPerTask * fraction)` and can highlight per-part results
   * (e.g. cloze blanks, pairMatch links). Defaults to check ? 1 : 0.
   */
  grade?: (input: UserInput) => TaskGrade
  /** The canonical correct input (used for answer keys and tests). */
  sampleAnswer: UserInput
  /** Optional SVG visual content (e.g., geometry diagrams). */
  visualContent?: string
  /**
   * Optional SVG shown after the answer is checked (Auflösung),
   * e.g. Schatten erst nach dem Prüfen einblenden.
   */
  solutionVisualContent?: string
  /** Optional interactive component configuration. */
  interactive?: InteractiveConfig
  /**
   * Question-specific Fachwissen (preferred in PracticeSession over topic.fachwissen).
   * Use for facts that change per generated task (e.g. Jahreszahl → Ereignis).
   */
  fachwissen?: Fachwissen
  /**
   * Optional round-dedupe identity. When set, practice rounds treat tasks with the
   * same key as duplicates even if question wording / answer format differs
   * (e.g. same year as tip-in vs. multiple-choice).
   */
  dedupeKey?: string
  /**
   * Content / fact identities for round uniqueness. If any id overlaps an earlier
   * task in the same round, the task is rejected — so the same fact cannot reappear
   * as MC, cloze, flashcard, or pairMatch.
   */
  contentIds?: string[]
}

/** Partial / full credit for a single attempt. */
export type TaskGrade = {
  /** Share of task points in [0, 1]. */
  fraction: number
  /** Per-part correctness (blanks, left-column pairs, …) for UI feedback. */
  parts?: boolean[]
}

/** Resolve grade from optional `task.grade`, else all-or-nothing `check`. */
export function gradeTask(task: Task, input: UserInput): TaskGrade {
  if (task.grade) return task.grade(input)
  return { fraction: task.check(input) ? 1 : 0 }
}

/** Integer points awarded for a graded attempt. */
export function awardPoints(pointsPerTask: number, grade: TaskGrade): number {
  if (grade.fraction <= 0) return 0
  if (grade.fraction >= 1) return pointsPerTask
  return Math.round(pointsPerTask * grade.fraction)
}

/** A single, selectable curriculum topic (Einzelthema). */
export interface Topic {
  id: string
  title: string
  /**
   * Strategy / answer-format tip. Never shown sticky under the question —
   * only inside the expandable Fachwissen panel (with or without fachwissen.text).
   * Never put formulas here that belong solely in `fachwissen.text`.
   */
  hint?: string
  pointsPerTask: number
  /**
   * Optional search keywords / synonyms (e.g. "Fläche", "m²", "Hektar").
   * Used by the topic search to broaden matches beyond the visible title.
   */
  keywords?: string[]
  source?: 'official' | 'lehrer'
  extraId?: string
  /** Official Lerninhalt without a practice generator yet. */
  outlineOnly?: boolean
  /**
   * Structure placeholder imported from a newer outline (no task content yet).
   * Shown with a „Neu“ badge in the curriculum browser.
   */
  neu?: boolean
  /**
   * Freigabe für Schüler/Eltern. false = vorbereitet, aber gesperrt
   * („Noch keine Aufgaben enthalten“), außer bei stiller Pack-Vorschau.
   */
  released?: boolean
  /**
   * Wenn gesetzt: Grafik-/Interactive-Unterthema zur Prüfung vor dem Merge
   * in die Haupt-ID (`reviewOf`). Bleibt gesperrt, bis manuell freigegeben/gemerged.
   */
  reviewOf?: string
  /** Stable numeric ID for Freigabe-Feedback (z. B. „ID 8545“). */
  contentId?: number
  /**
   * Tasks per practice round. Global default: 10 (all subjects).
   * Override only when the unique pool is smaller (or intentionally larger, max 30).
   */
  tasksPerRound?: number
  /**
   * Thema-Fallback für Rubrik „Wissen“ (Curriculum-Browser / wenn die Task
   * kein eigenes `fachwissen` hat). Standard: immer gesetzt
   * (authored oder per `ensureTopicFachwissen` / Hydrate-Default).
   */
  fachwissen?: Fachwissen
  /**
   * Opt-out: keine Wissens-Rubrik für dieses Thema.
   * Ohne dieses Flag gehört „Wissen“ zu jedem Thema in jedem Lehrplan.
   */
  excludeFachwissen?: boolean
  /**
   * Schwierigkeitsgrad: 1 = Basis, 2 = Standard, 3 = Erweiterung.
   * Gibt einen Hinweis auf die Komplexität der erzeugten Aufgaben.
   */
  difficulty?: 1 | 2 | 3
  generate: (rng: Rng) => Task
}

/** A curriculum topic area (Lernbereich). */
export interface TopicArea {
  id: string
  title: string
  ustd?: number
  topics: Topic[]
}

/**
 * A school year (Klassenstufe). Each grade lives in its own module and is
 * loaded on demand via the curriculum registry.
 */
export interface Grade {
  id: string
  title: string
  packId?: string
  areas: TopicArea[]
}

/**
 * Strip meta strategy sentences from post-answer explanations
 * („Achte auf…“, „Schau auf…“, „Merke:“, …). Those belong in Fachwissen/Tipp.
 * Keeps concrete calculation sentences (with digits / ≈ / =).
 */
export function stripStrategySpoilers(text: string): string {
  const raw = text.trim()
  if (!raw) return raw
  const sentences = raw.split(/(?<=[.!?])\s+/).filter(Boolean)
  const kept = sentences.filter((s) => {
    const t = s.trim()
    if (!t) return false
    const metaStart =
      /^(Achte\b|Schau auf\b|Tipp:|Merke:|Denk daran\b|Wichtig:|Vergiss nicht\b)/i.test(
        t,
      )
    if (!metaStart) return true
    // Keep if the sentence also carries the concrete result
    if (/[≈=]/.test(t) && /\d/.test(t)) return true
    return false
  })
  return kept.join(' ').replace(/\s{2,}/g, ' ').trim()
}

/**
 * True when a topic `hint` looks like a formula (belongs in Fachwissen, not
 * sticky under-task text). Used as a safety net while rendering.
 */
export function isFormulaLikeHint(hint: string): boolean {
  const t = hint.trim()
  if (!t) return false
  // Strategy / format tips that may contain "=" but are not formulas
  if (/Antwortformat|Schreibe Dividend|Gib <|Tippe oder|Antworte mit|1 Kästchen/.test(t)) {
    return false
  }
  return (
    /^(?:[A-Za-z|ρπ√μσλΔδ]\S{0,12}|Mittelwert|Winkelsumme|Relative Häufigkeit|Gesamtpreis|Spannweite|Anteil|Volumen|Neuer Wert|Bestand)\s*=/.test(
      t,
    ) ||
    /\b[VAUOGPZKmnabcfhρ]\s*=\s/.test(t) ||
    /aᵐ|π\s*·|√\(/.test(t) ||
    // Sum / equality rules belong in Fachwissen, not sticky under-task text
    /ergänzen sich zu\s*\d/i.test(t) ||
    /ergeben zusammen\s+\d/i.test(t) ||
    /zusammen\s+\d+\s*°/.test(t) ||
    /sind gleich groß\.?$/i.test(t)
  )
}
