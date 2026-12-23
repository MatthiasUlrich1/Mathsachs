/**
 * Aufgabengenerator: draft schema, validation, draft→Task, storage, export.
 * Local-only — no PackTask / curriculum write.
 */
import {
  choicePickTask,
  coordinateClickTask,
  coordinateDrawTask,
  digitGridTask,
  dragDropSlotsTask,
  dragDropSortTask,
  fractionTask,
  multiSelectTask,
  numberLineTask,
  angleProtractorTask,
  rulerMeasureTask,
  meterReadTask,
  stopwatchTask,
  rayDiagramTask,
  circuitBuildTask,
  fractionModelTask,
  fractionWallTask,
  divideToolTask,
  ratioBarTask,
  numberLineMultiTask,
  treeDiagramTask,
  barChartTask,
  pieChartTask,
  curveDrawTask,
  foodWebTask,
  timelineTask,
  sourceAnalysisTask,
  historyMapTask,
  constitutionTask,
  idKeyTask,
  microscopeTask,
  sequenceTask,
  punnettTask,
  pedigreeTask,
  clockTask,
  symmetryDrawTask,
  paramSliderTask,
  textTask,
  valueTask,
  visualTask,
} from '../curriculum/taskHelpers'
import type { ClockTaskInput, SymmetryDrawTaskInput } from '../curriculum/taskHelpers'
import { symParseCells } from './symmetryDrawLogic'
import { cdParseFeatureLine, cdParsePointLines, type CdFeature } from './curveDrawLogic'
import { saParsePointLines, saParseSegmentLines, type SaSource, type SaSourceKind } from './sourceAnalysisLogic'
import type { HmBuildInput, HmMode } from './historyMapLogic'
import { CS_KINDS, type CsBuildInput, type CsKind, type CsMode, type CsSchemeInput } from './constitutionLogic'
import { tlParseDateText, tlParseEventLines, tlParseYear } from './timelineLogic'
import { fwParseEdgeLines, fwParseNodeLines, fwParseRoleLines } from './foodWebLogic'
import { PEDIGREE_MODES, pedigreeParsePartnerLines, pedigreeParsePersonLines, type InheritanceMode, type PedigreeAsk } from './pedigreeLogic'
import { idkParseCoupletLines, idkParseTaxonLines } from './idKeyLogic'
import { micParseNameList, micParseNumberList, micParsePartNames, type MicBuildInput, type MicSpecimen } from './microscopeLogic'
import { MIC_PART_IDS } from './microscopeGeometry'
import { seqNormalizeSequence, seqParseAsk, type SeqAlphabet, type SeqBuildInput, type SeqMutation } from './sequenceLogic'
import { parseNumber } from './num'
import type { MeterInstrument, MeterMode } from './meterGeometry'
import type { StopwatchAnimation, StopwatchMode, StopwatchResolution } from './stopwatchGeometry'
import type { RayElement, RayKind, RayMode } from './rayGeometry'
import { parseCircuitReference, parseCircuitRules, parseCircuitStock } from './circuitLogic'
import type { Task } from '../curriculum/types'
import { bundledPackById } from '../curriculum/install'
import {
  loadTaskRequestPacks,
  type TaskRequestPackOption,
} from '../legal/taskRequest'
import { isTopicVisible } from './topicVisibility'
import { getSvgTemplate, sanitizeSvg } from './svgTemplateRegistry'
import {
  emptyCoordinateScene,
  generateCoordinateSceneSvg,
  parseCoordinateScene,
  type CoordinateScene,
} from './coordinateScene'

export type { TaskRequestPackOption }

export type AuthoringTopicOption = { id: string; title: string }
export type AuthoringAreaOption = {
  id: string
  title: string
  topics: AuthoringTopicOption[]
}

/** Sentinel value in the Thema dropdown for a brand-new topic title. */
export const AUTHORING_NEW_TOPIC = '__new__'

/** Load Lehrpläne (reuse TaskRequest catalog). */
export async function loadAuthoringPacks(): Promise<TaskRequestPackOption[]> {
  return loadTaskRequestPacks()
}

/** Lernbereiche + Themen for a grade inside a pack (bundled outline). */
export async function loadAuthoringAreas(
  packId: string,
  gradeId: string,
  role?: unknown,
): Promise<AuthoringAreaOption[]> {
  const pack = await bundledPackById(packId.trim())
  const grade = pack?.official.find((g) => g.id === gradeId.trim())
  if (!grade) return []
  return grade.areas.flatMap((area) => {
    // Gesperrte Themen nur fuer Pruefer/Entwickler waehlbar; Lernbereiche, die dadurch leer werden, entfallen.
    const topics = area.topics
      .filter((t) => isTopicVisible(t, role))
      .map((t) => ({ id: t.id, title: t.title }))
    if (topics.length === 0 && area.topics.length > 0) return []
    return [{ id: area.id, title: area.title, topics }]
  })
}

export type AuthoringElementType =
  | 'value'
  | 'text'
  | 'fraction'
  | 'choicePick'
  | 'multiSelect'
  | 'numberLine'
  | 'numberLineThermometer'
  | 'dragDropSort'
  | 'dragDropSlots'
  | 'digitGrid'
  | 'coordinateClick'
  | 'coordinateDraw'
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
  | 'pairMatch'
  | 'clozeMulti'
  | 'iconBelong'
  | 'flashcardFlip'

export const AUTHORING_ELEMENT_OPTIONS: Array<{
  id: AuthoringElementType
  label: string
}> = [
  { id: 'value', label: 'Zahleneingabe' },
  { id: 'text', label: 'Textantwort' },
  { id: 'fraction', label: 'Bruch' },
  { id: 'choicePick', label: 'Einfachauswahl' },
  { id: 'multiSelect', label: 'Mehrfachauswahl' },
  { id: 'numberLine', label: 'Zahlengerade' },
  { id: 'numberLineThermometer', label: 'Thermometer' },
  { id: 'dragDropSort', label: 'Sortieren (Drag&Drop)' },
  { id: 'dragDropSlots', label: 'Zuordnen / Slots' },
  { id: 'pairMatch', label: 'Paare klicken (2 Spalten)' },
  { id: 'clozeMulti', label: 'Lückentext (mehrere Lücken)' },
  { id: 'iconBelong', label: 'Symbol-/Emoji-Auswahl' },
  { id: 'flashcardFlip', label: 'Karteikarte umdrehen' },
  { id: 'digitGrid', label: 'Zifferngitter' },
  { id: 'coordinateClick', label: 'Koordinaten klicken' },
  { id: 'coordinateDraw', label: 'Zeichnen im Koordinatensystem' },
  { id: 'paramSlider', label: 'Parameter-Slider (Funktionsgraph)' },
  { id: 'angleProtractor', label: 'Winkelmesser (Geodreieck)' },
  { id: 'rulerMeasure', label: 'Lineal (Strecke messen/abtragen)' },
  { id: 'meterRead', label: 'Zeigermessgerät (Amperemeter, Voltmeter, Kraftmesser, Thermometer)' },
  { id: 'stopwatch', label: 'Stoppuhr (ablesen, einstellen, live messen)' },
  { id: 'rayDiagram', label: 'Strahlengang (Spiegel, Sammellinse, Hohlspiegel)' },
  { id: 'circuitBuild', label: 'Schaltung aufbauen (Steckbrett mit Bauteilen)' },
  { id: 'fractionModel', label: 'Bruchmodell (Teile färben)' },
  { id: 'fractionWall', label: 'Bruchwand (gleichwertige Brüche / vergleichen)' },
  { id: 'divideTool', label: 'Teilwerkzeug (Ganze gerecht verteilen)' },
  { id: 'ratioBar', label: 'Verhältnisleiste (Felder färben / Menge aufteilen)' },
  { id: 'numberLineMulti', label: 'Zahlengerade mit mehreren Zahlen (ziehen)' },
  { id: 'treeDiagram', label: 'Baumdiagramm (Wahrscheinlichkeiten eintragen)' },
  { id: 'barChart', label: 'Säulendiagramm zeichnen (Balkenhöhen ziehen)' },
  { id: 'pieChart', label: 'Kreisdiagramm zeichnen (Sektorgrenzen ziehen)' },
  { id: 'curveDraw', label: 'Kurve zeichnen (freihand oder über Stützpunkte)' },
  { id: 'foodWeb', label: 'Nahrungsnetz (Pfeile zeichnen, Rollen zuordnen)' },
  { id: 'timeline', label: 'Zeitstrahl (Ereignisse legen, Zeitraum markieren, Dauer bestimmen)' },
  { id: 'sourceAnalysis', label: 'Quellenwerkstatt (Text markieren, Belege suchen, Bildpunkte deuten)' },
  { id: 'historyMap', label: 'Geschichtskarte (Gebiete antippen oder färben, Route legen, Stände vergleichen)' },
  { id: 'constitution', label: 'Verfassungsschema (Kästen füllen, Pfeile legen, Gewalten zuordnen, Schemata vergleichen)' },
  { id: 'punnett', label: 'Kreuzungsschema / Punnett-Quadrat (Gameten und Genotypen eintragen)' },
  { id: 'pedigree', label: 'Stammbaum-Analyse (Erbgang bestimmen, Genotypen wählen)' },
  { id: 'idKey', label: 'Bestimmungsschlüssel (Weg durch den Schlüssel, Art wählen, Lebewesen einordnen)' },
  { id: 'microscope', label: 'Mikroskop (Teile benennen, Vergrößerung einstellen oder berechnen, scharf stellen)' },
  { id: 'sequence', label: 'Sequenz-Editor (Gegenstrang, Transkription, Translation, Mutation)' },
  { id: 'clock', label: 'Uhr (Zeiger verschieben)' },
  { id: 'symmetryDraw', label: 'Symmetrische Figur ergänzen (Felder färben)' },
]

export type DraftStatus = 'draft' | 'submitted' | 'approved' | 'rejected'

export type VisualSpec = {
  mode: 'none' | 'template' | 'raw' | 'scene'
  templateId?: string
  params?: Record<string, string>
  svg?: string
  /** Graph editor scene (mode === 'scene'). */
  scene?: CoordinateScene
}

export type DraftAuthoringTask = {
  id: string
  status: DraftStatus
  authorRole: 'lehrer' | 'entwickler'
  createdAt: number
  updatedAt: number
  target: {
    packId: string
    gradeId: string
    areaId: string
    topicId: string
    topicTitle: string
  }
  display: {
    showUnit: boolean
    showVisual: boolean
    showSolutionVisual: boolean
    showExplanation: boolean
    showHint: boolean
  }
  element: {
    type: AuthoringElementType
    props: Record<string, unknown>
  }
  task: {
    question: string
    unit: string
    solution: string
    explanation: string
    hint: string
  }
  visual: VisualSpec
  solutionVisual: VisualSpec
  review?: { by?: string; at?: number; note?: string }
}

const STORAGE_KEY = 'tasktrophy.taskAuthoring.drafts.v1'

/** In-memory fallback when localStorage is missing (tests / SSR). */
let memoryStore: DraftAuthoringTask[] = []

export function newDraftId(): string {
  return `draft-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`
}

export function createEmptyDraft(
  authorRole: 'lehrer' | 'entwickler',
): DraftAuthoringTask {
  const now = Date.now()
  return {
    id: newDraftId(),
    status: 'draft',
    authorRole,
    createdAt: now,
    updatedAt: now,
    target: {
      packId: '',
      gradeId: '',
      areaId: '',
      topicId: '',
      topicTitle: '',
    },
    display: {
      showUnit: false,
      showVisual: false,
      showSolutionVisual: false,
      showExplanation: true,
      showHint: false,
    },
    element: {
      type: 'choicePick',
      props: {
        choices: ['A', 'B', 'C'],
        correct: 'A',
      },
    },
    task: {
      question: '',
      unit: '',
      solution: '',
      explanation: '',
      hint: '',
    },
    visual: { mode: 'none' },
    solutionVisual: { mode: 'none' },
  }
}

type AuthoringSlider = {
  id: string
  label: string
  min: number
  max: number
  step: number
  correct: number
}

function readAuthoringSliders(p: Record<string, unknown>): AuthoringSlider[] {
  if (Array.isArray(p.sliders) && p.sliders.length) {
    return p.sliders.map((r) => {
      const row = r as Record<string, unknown>
      return {
        id: String(row.id ?? 'p'),
        label: String(row.label ?? row.id ?? 'p'),
        min: Number(row.min ?? 0),
        max: Number(row.max ?? 10),
        step: Number(row.step ?? 1) || 1,
        correct: Number(row.correct ?? 0),
      }
    })
  }
  const id = String(p.paramId ?? 'm')
  return [
    {
      id,
      label: String(p.paramLabel ?? id),
      min: Number(p.min ?? 0),
      max: Number(p.max ?? 10),
      step: Number(p.step) || 1,
      correct: Number(p.correct),
    },
  ]
}

function readAuthoringPoints(
  p: Record<string, unknown>,
): Array<{ x: number; y: number }> {
  if (Array.isArray(p.points) && p.points.length) {
    return p.points
      .map((r) => {
        const row = r as Record<string, unknown>
        return { x: Number(row.x), y: Number(row.y) }
      })
      .filter((pt) => Number.isFinite(pt.x) && Number.isFinite(pt.y))
  }
  const x = Number(p.x)
  const y = Number(p.y)
  if (Number.isFinite(x) && Number.isFinite(y)) return [{ x, y }]
  return []
}

export function resolveVisualSvg(spec: VisualSpec): string | undefined {
  if (spec.mode === 'none') return undefined
  if (spec.mode === 'scene') {
    const scene = parseCoordinateScene(spec.scene) ?? emptyCoordinateScene()
    return generateCoordinateSceneSvg(scene)
  }
  if (spec.mode === 'raw') {
    const cleaned = sanitizeSvg(spec.svg ?? '')
    return cleaned || undefined
  }
  if (spec.mode === 'template' && spec.templateId) {
    const t = getSvgTemplate(spec.templateId)
    if (!t) return undefined
    try {
      return t.build(spec.params ?? {})
    } catch {
      return undefined
    }
  }
  return undefined
}

function linesToLabels(raw: unknown): string[] {
  if (Array.isArray(raw)) return raw.map(String).map((s) => s.trim()).filter(Boolean)
  return String(raw ?? '')
    .split(/\n|,/)
    .map((s) => s.trim())
    .filter(Boolean)
}

function parseItems(raw: unknown): Array<{ label: string; value: number }> {
  const lines = linesToLabels(raw)
  return lines.map((label, i) => ({ label, value: i + 1 }))
}

export function validateDraft(draft: DraftAuthoringTask): string[] {
  const errors: string[] = []
  if (!draft.task.question.trim()) errors.push('Frage fehlt.')
  if (!draft.task.solution.trim()) errors.push('Lösung fehlt.')
  if (!draft.target.packId.trim()) errors.push('Lehrplan wählen.')
  if (!draft.target.gradeId.trim()) errors.push('Klassenstufe wählen.')
  if (!draft.target.areaId.trim()) errors.push('Lernbereich wählen.')
  if (!draft.target.topicTitle.trim()) errors.push('Thema wählen oder neuen Titel eingeben.')
  if (draft.display.showExplanation && !draft.task.explanation.trim()) {
    errors.push('Erklärung fehlt (Checkbox aktiv).')
  }
  if (draft.display.showUnit && !draft.task.unit.trim()) {
    errors.push('Einheit fehlt (Checkbox aktiv).')
  }
  if (draft.display.showHint && !draft.task.hint.trim()) {
    errors.push('Hinweis fehlt (Checkbox aktiv).')
  }
  if (draft.display.showVisual && draft.visual.mode === 'none') {
    errors.push('Visual aktiv, aber kein Modus gewählt.')
  }
  if (draft.display.showSolutionVisual && draft.solutionVisual.mode === 'none') {
    errors.push('Lösungs-Visual aktiv, aber kein Modus gewählt.')
  }
  if (draft.display.showVisual && draft.visual.mode !== 'none') {
    if (!resolveVisualSvg(draft.visual)) errors.push('Visual-SVG konnte nicht erzeugt werden.')
  }
  if (draft.display.showSolutionVisual && draft.solutionVisual.mode !== 'none') {
    if (!resolveVisualSvg(draft.solutionVisual)) {
      errors.push('Lösungs-Visual-SVG konnte nicht erzeugt werden.')
    }
  }

  const p = draft.element.props
  switch (draft.element.type) {
    case 'value': {
      if (!Number.isFinite(Number(p.value))) errors.push('Zahlenwert ungültig.')
      break
    }
    case 'text': {
      if (linesToLabels(p.accepted).length === 0) errors.push('Akzeptierte Antworten fehlen.')
      break
    }
    case 'fraction': {
      if (!Number.isFinite(Number(p.num)) || !Number.isFinite(Number(p.den)) || Number(p.den) === 0) {
        errors.push('Bruch (Zähler/Nenner) ungültig.')
      }
      break
    }
    case 'choicePick': {
      const choices = linesToLabels(p.choices)
      if (choices.length < 2) errors.push('Mindestens 2 Antwortoptionen.')
      if (!String(p.correct ?? '').trim()) errors.push('Richtige Option fehlt.')
      break
    }
    case 'multiSelect': {
      if (linesToLabels(p.choices).length < 2) errors.push('Mindestens 2 Optionen.')
      if (linesToLabels(p.correct).length < 1) errors.push('Mindestens eine richtige Option.')
      break
    }
    case 'numberLine':
    case 'numberLineThermometer': {
      const min = Number(p.min)
      const max = Number(p.max)
      const step = Number(p.step)
      const value = Number(p.value)
      if (![min, max, step, value].every(Number.isFinite) || step <= 0 || min >= max) {
        errors.push('Zahlengerade: min/max/step/value ungültig.')
      }
      break
    }
    case 'dragDropSort': {
      const items = parseItems(p.items)
      if (items.length < 2) errors.push('Sortieren: mindestens 2 Elemente.')
      break
    }
    case 'dragDropSlots': {
      const items = parseItems(p.items)
      const slots = linesToLabels(p.correctSlots).map(Number)
      if (items.length < 1) errors.push('Slots: Elemente fehlen.')
      if (slots.length < 1 || slots.some((x) => !Number.isFinite(x))) {
        errors.push('Slots: korrekte Indizes (0-basiert, Komma) fehlen.')
      }
      break
    }
    case 'digitGrid': {
      if (![p.a, p.b, p.value].every((x) => Number.isFinite(Number(x)))) {
        errors.push('Zifferngitter: a, b, Ergebnis ungültig.')
      }
      break
    }
    case 'coordinateClick': {
      const pts = readAuthoringPoints(p)
      if (!pts.length) errors.push('Koordinaten: mindestens einen Punkt setzen.')
      for (const pt of pts) {
        if (!Number.isFinite(pt.x) || !Number.isFinite(pt.y)) {
          errors.push('Koordinaten: x/y ungültig.')
          break
        }
      }
      break
    }
    case 'coordinateDraw': {
      const scene = parseCoordinateScene(p.solutionScene)
      if (!scene || scene.objects.length === 0) {
        errors.push('Zeichnen: Musterlösung mit mindestens einem Objekt nötig.')
      }
      break
    }
    case 'paramSlider': {
      const sliders = readAuthoringSliders(p)
      if (!sliders.length) errors.push('Slider: mindestens ein Parameter.')
      for (const s of sliders) {
        if (!s.id.trim()) errors.push('Slider: Param-ID fehlt.')
        if (![s.min, s.max, s.correct, s.step].every(Number.isFinite)) {
          errors.push(`Slider „${s.id}“: Zahlen ungültig.`)
        }
      }
      break
    }
    case 'angleProtractor': {
      const angle = Number(p.angle)
      if (!Number.isInteger(angle) || angle < 1 || angle > 179) {
        errors.push('Winkelmesser: Winkel muss eine ganze Zahl von 1 bis 179 sein.')
      }
      if (p.mode !== 'measure' && p.mode !== 'draw') {
        errors.push('Winkelmesser: Modus „messen“ oder „zeichnen“ wählen.')
      }
      const tol = Number(p.tolerance ?? 1)
      if (!Number.isFinite(tol) || tol < 0) errors.push('Winkelmesser: Toleranz ungültig.')
      break
    }
    case 'rulerMeasure': {
      const len = Number(p.lengthCm)
      if (!Number.isFinite(len) || len < 0.5 || len > 12 || Math.abs(Math.round(len * 10) / 10 - len) > 1e-9) {
        errors.push('Lineal: Länge muss zwischen 0,5 und 12 cm liegen (Schritt 0,1).')
      }
      if (p.mode !== 'measure' && p.mode !== 'draw') {
        errors.push('Lineal: Modus „messen“ oder „abtragen“ wählen.')
      }
      const ang = Number(p.angle ?? 0)
      if (!Number.isFinite(ang) || Math.abs(ang) > 15) {
        errors.push('Lineal: Neigung muss zwischen −15° und 15° liegen.')
      }
      const tol = Number(p.tolerance ?? 0.1)
      if (!Number.isFinite(tol) || tol < 0) errors.push('Lineal: Toleranz ungültig.')
      break
    }
    case 'meterRead': {
      try {
        meterReadTask({
          question: draft.task.question,
          solution: draft.task.solution,
          explanation: draft.display.showExplanation ? draft.task.explanation : draft.task.solution,
          ...meterInputFromProps(p),
        })
      } catch (e) {
        errors.push(`Messgerät: ${e instanceof Error ? e.message.replace('meterReadTask: ', '') : String(e)}`)
      }
      break
    }
    case 'stopwatch': {
      try {
        stopwatchTask({
          question: draft.task.question,
          solution: draft.task.solution,
          explanation: draft.display.showExplanation ? draft.task.explanation : draft.task.solution,
          ...stopwatchInputFromProps(p),
        })
      } catch (e) {
        errors.push(`Stoppuhr: ${e instanceof Error ? e.message.replace('stopwatchTask: ', '') : String(e)}`)
      }
      break
    }
    case 'rayDiagram': {
      try {
        rayDiagramTask({
          question: draft.task.question,
          solution: draft.task.solution,
          explanation: draft.display.showExplanation ? draft.task.explanation : draft.task.solution,
          ...rayInputFromProps(p),
        })
      } catch (e) {
        errors.push(`Strahlengang: ${e instanceof Error ? e.message.replace('rayDiagramTask: ', '') : String(e)}`)
      }
      break
    }
    case 'circuitBuild': {
      try {
        circuitBuildTask({
          question: draft.task.question,
          solution: draft.task.solution,
          explanation: draft.display.showExplanation ? draft.task.explanation : draft.task.solution,
          ...circuitInputFromProps(p),
        })
      } catch (e) {
        errors.push(`Schaltung: ${e instanceof Error ? e.message.replace('circuitBuildTask: ', '') : String(e)}`)
      }
      break
    }
    case 'fractionWall': {
      if (p.mode !== 'equivalent' && p.mode !== 'compare') {
        errors.push('Bruchwand: Modus „gleichwertig“ oder „vergleichen“ wählen.')
        break
      }
      try {
        fractionWallTask({ question: 'q', solution: 's', explanation: 'e', ...wallInputFromProps(p) })
      } catch (e) {
        errors.push(
          `Bruchwand: Reihen (aufsteigend, 1–12, mit den Nennern der Brüche) und Brüche prüfen. (${e instanceof Error ? e.message : String(e)})`,
        )
      }
      break
    }
    case 'divideTool': {
      try {
        divideToolTask({ question: 'q', solution: 's', explanation: 'e', ...divideInputFromProps(p) })
      } catch (e) {
        errors.push(
          `Teilwerkzeug: Form, Anzahl der Ganzen (1–4) und Personen (2–6; die Ganzen dürfen nicht ohne Teilen aufgehen) prüfen. (${e instanceof Error ? e.message : String(e)})`,
        )
      }
      break
    }
    case 'numberLineMulti': {
      try {
        numberLineMultiTask({ question: 'q', solution: 's', explanation: 'e', ...numberLineMultiInputFromProps(p) })
      } catch (e) {
        errors.push(
          `Zahlengerade: Anfang < Ende, Schrittweite (Ende − Anfang ein Vielfaches), 2–5 Zahlen als „Anzeige = Wert“ je Zeile (Anzeige höchstens 7 Zeichen, Werte auf dem Raster, nicht an beschrifteten Strichen, alle verschieden) prüfen. (${e instanceof Error ? e.message : String(e)})`,
        )
      }
      break
    }
    case 'treeDiagram': {
      try {
        treeDiagramTask({ question: 'q', solution: 's', explanation: 'e', ...treeInputFromProps(p) })
      } catch (e) {
        errors.push(
          `Baumdiagramm: 1–2 Stufen mit je 2–3 Ergebnissen (Namen höchstens 6 Zeichen), für JEDEN Zweig ein Wert als „Nummer = Wert“ (Zweige 0, 1, … und 0.0, 0.1, … 1.0, …; Geschwister ergeben zusammen 1), mindestens ein Feld zum Ausfüllen. (${e instanceof Error ? e.message : String(e)})`,
        )
      }
      break
    }
    case 'barChart': {
      try {
        barChartTask({ question: 'q', solution: 's', explanation: 'e', ...barChartInputFromProps(p) })
      } catch (e) {
        errors.push(
          `Säulendiagramm: 2–6 Kategorien (höchstens 14 Zeichen) als „Name = Wert“ je Zeile, y-Achse bis zu einem Vielfachen der Schrittweite (2–20 Schritte), alle Werte Vielfache der Schrittweite, höchstens bis zum Achsenende und nicht alle 0. (${e instanceof Error ? e.message : String(e)})`,
        )
      }
      break
    }
    case 'curveDraw': {
      try {
        curveDrawTask({ question: 'q', solution: 's', explanation: 'e', ...curveDrawInputFromProps(p) })
      } catch (e) {
        errors.push(
          `Kurve zeichnen: Achsen mit Anfang, Ende und Schrittweite (2–24 Schritte), Punkte als „x = y“ je Zeile (x streng steigend, mindestens 2, im Bereich der Achsen), bei „nur Merkmale“ mindestens ein Merkmal je Zeile (z. B. „steigend 0-40“, „maximum 50 ±5“). (${e instanceof Error ? e.message : String(e)})`,
        )
      }
      break
    }
    case 'punnett': {
      try {
        punnettTask({ question: 'q', solution: 's', explanation: 'e', ...punnettInputFromProps(p) })
      } catch (e) {
        errors.push(
          `Kreuzungsschema: Eltern-Genotypen mit gleichen Merkmalen (Monohybrid „Aa“, Dihybrid „AaBb“ mit zwei verschiedenen Buchstaben; X-chromosomal „XAXa“ und „XaY“), vorgegebene Felder als Nummern ab 0 (Zeile für Zeile), Namen höchstens 12 Zeichen. (${e instanceof Error ? e.message : String(e)})`,
        )
      }
      break
    }
    case 'idKey': {
      try {
        idKeyTask({ question: 'q', solution: 's', explanation: 'e', ...idKeyInputFromProps(p) })
      } catch (e) {
        errors.push(
          `Bestimmungsschlüssel: Arten je Zeile als „Name | Merkmal = Wert; Merkmal = Wert | Beschreibung“ (Merkmale und Beschreibung für das Fundstück bzw. beim Einordnen für alle), Schlüssel je Aussage eine Zeile „1a | Merkmal = Wert | Text | Ziel“ (Ziel: Nummer oder Name der Art; 1a und 1b mit demselben Merkmal), Fundstück = Name der Art. (${e instanceof Error ? e.message : String(e)})`,
        )
      }
      break
    }
    case 'microscope': {
      try {
        microscopeTask({ question: 'q', solution: 's', explanation: 'e', ...microscopeInputFromProps(p) })
      } catch (e) {
        errors.push(
          `Mikroskop: Bauteile als Namen mit Komma (leer = alle zehn, mindestens drei; erlaubt Okular, Tubus, Objektivrevolver, Objektiv, Objekttisch, Blende, Lichtquelle, Stativ, Feintrieb, Grobtrieb), beim Einstellen ganze Zahlen für Okulare und Objektive (2 bis 4 Objektive) und die gesuchte Gesamtvergrößerung, beim Scharfstellen die scharfe Stellung (10 bis 100; bei starker Vergrößerung nur mit dem Feintrieb zu treffen). (${e instanceof Error ? e.message : String(e)})`,
        )
      }
      break
    }
    case 'sequence': {
      try {
        sequenceTask({ question: 'q', solution: 's', explanation: 'e', ...sequenceInputFromProps(p) })
      } catch (e) {
        errors.push(
          `Sequenz-Editor: DNA nur mit A, T, G, C (kein U), RNA nur mit A, U, G, C; Gegenstrang und Transkription 3 bis 36 Basen, Translation Länge durch 3 teilbar (Stoppcodon nur am Ende), Mutation 6 bis 36 Basen durch 3 teilbar, Position ab 1, genau ein Ereignis. (${e instanceof Error ? e.message : String(e)})`,
        )
      }
      break
    }
    case 'pedigree': {
      try {
        pedigreeTask({ question: 'q', solution: 's', explanation: 'e', ...pedigreeInputFromProps(p) })
      } catch (e) {
        errors.push(
          `Stammbaum: Personen je Zeile als „Id | m/w | Merkmal ja/nein | Vater | Mutter | Zusatz“ (Id wie „II-3“, Nummern je Generation von links ohne Lücke, Partner und Geschwister nebeneinander, Zusatz heterozygot/homozygot optional), der Erbgang muss zum Stammbaum passen und bei „Erbgang bestimmen“ eindeutig sein. (${e instanceof Error ? e.message : String(e)})`,
        )
      }
      break
    }
    case 'foodWeb': {
      try {
        foodWebTask({ question: 'q', solution: 's', explanation: 'e', ...foodWebInputFromProps(p) })
      } catch (e) {
        errors.push(
          `Nahrungsnetz: Lebewesen je Zeile als „Name | Zeile | Spalte“ (Name höchstens 16 Zeichen, Zeile ab 0 = unten, Spalte 0–4; bei einer Kette reichen die Namen), Pfeile je Zeile als „Gefressener > Fresser“, Rollen je Zeile als „Name = Produzent“ (dann für alle Lebewesen). (${e instanceof Error ? e.message : String(e)})`,
        )
      }
      break
    }
    case 'timeline': {
      try {
        timelineTask({ question: 'q', solution: 's', explanation: 'e', ...timelineInputFromProps(p) })
      } catch (e) {
        errors.push(
          `Zeitstrahl: Achse mit Anfang und Ende (z. B. „800 v. Chr.“, „-800“, „600“, bei Datumsachsen „28.06.1914“), Ereignisse je Zeile als „Name | Jahr | Toleranz“ (3–7), Zeitraum mit „von“ und „bis“. (${e instanceof Error ? e.message : String(e)})`,
        )
      }
      break
    }
    case 'historyMap': {
      try {
        historyMapTask({ question: 'q', solution: 's', explanation: 'e', ...historyMapInputFromProps(p) })
      } catch (e) {
        errors.push(
          `Geschichtskarte: Karten-ID, Gebiets- oder Orts-IDs durch Komma getrennt, Kategorien je Zeile als „Name: id, id“. (${e instanceof Error ? e.message : String(e)})`,
        )
      }
      break
    }
    case 'constitution': {
      try {
        constitutionTask({ question: 'q', solution: 's', explanation: 'e', ...constitutionInputFromProps(p) })
      } catch (e) {
        errors.push(
          `Verfassungsschema: Kästen je Zeile als „id | Name | Reihe | Spalte | Breite | Gruppe“ ("/" trennt lange Wörter), Pfeile als „von > nach | wählt | fehlt“, Kategorien durch Komma, Lösung als „id = Kategorie“. (${e instanceof Error ? e.message : String(e)})`,
        )
      }
      break
    }
    case 'sourceAnalysis': {
      try {
        sourceAnalysisTask({ question: 'q', solution: 's', explanation: 'e', ...sourceAnalysisInputFromProps(p) })
      } catch (e) {
        errors.push(
          `Quellenwerkstatt: Quellenbeleg (Autor, Titel, Jahr, Fundstelle) vollständig; Abschnitte je Zeile als „Text | Kategorie“ (bei Belegsuche „Text | x“); Bildpunkte je Zeile als „x | y | Deutung | Beschreibung“. (${e instanceof Error ? e.message : String(e)})`,
        )
      }
      break
    }
    case 'pieChart': {
      try {
        pieChartTask({ question: 'q', solution: 's', explanation: 'e', ...pieChartInputFromProps(p) })
      } catch (e) {
        errors.push(
          `Kreisdiagramm: 2–5 Kategorien (höchstens 14 Zeichen) als „Name = Prozent“ je Zeile, alle Prozentwerte größer als 0 und Vielfache der Schrittweite (1, 2, 4, 5 oder 10), zusammen genau 100, und nicht die gleichmäßige Startaufteilung. (${e instanceof Error ? e.message : String(e)})`,
        )
      }
      break
    }
    case 'clock': {
      try {
        clockTask({ question: 'q', solution: 's', explanation: 'e', ...clockInputFromProps(p) })
      } catch (e) {
        errors.push(
          `Uhr: Uhrzeit (nicht 12:00, Vielfaches der Schrittweite 1 oder 5) bzw. ein Winkel von mehr als 0 bis 180° mit passender Uhrzeit. (${e instanceof Error ? e.message : String(e)})`,
        )
      }
      break
    }
    case 'symmetryDraw': {
      try {
        symmetryDrawTask({ question: 'q', solution: 's', explanation: 'e', ...symmetryInputFromProps(p) })
      } catch (e) {
        errors.push(
          `Symmetrie: Gitter 4 bis 12 Spalten und Zeilen, vorgegebene Felder als „Spalte,Zeile“ (ab 0) auf einer Seite der Achse, Spiegelbild im Gitter und ohne Überschneidung. Die Achse liegt auf einer Gitterlinie (1 bis Größe − 1), die Diagonale braucht ein quadratisches Gitter. (${e instanceof Error ? e.message : String(e)})`,
        )
      }
      break
    }
    case 'ratioBar': {
      try {
        ratioBarTask({ question: 'q', solution: 's', explanation: 'e', ...ratioInputFromProps(p) })
      } catch (e) {
        errors.push(
          `Verhältnisleiste: Verhältnis (ganze Zahlen, Summe höchstens 12), Namen (höchstens 12 Zeichen), bei „Färben“ die Felder (4–12, ein Vielfaches der Summe) und bei „Aufteilen“ die Gesamtmenge (höchstens zwei Dezimalstellen, Anteile ohne Rest) prüfen. (${e instanceof Error ? e.message : String(e)})`,
        )
      }
      break
    }
    case 'fractionModel': {
      const num = Number(p.num)
      const den = Number(p.den)
      if (!Number.isInteger(den) || den < 2 || den > 12) {
        errors.push('Bruchmodell: Nenner muss eine ganze Zahl von 2 bis 12 sein.')
      }
      if (!Number.isInteger(num) || num < 1 || num > den) {
        errors.push('Bruchmodell: Zähler muss eine ganze Zahl von 1 bis zum Nenner sein.')
      }
      if (p.shape !== 'bar' && p.shape !== 'circle') {
        errors.push('Bruchmodell: Form „Streifen“ oder „Kreis“ wählen.')
      }
      break
    }
    case 'pairMatch':
    case 'clozeMulti':
    case 'iconBelong':
    case 'flashcardFlip':
      // Generator-heavy widgets — full authoring UI follows later; allow draft shell.
      break
  }
  return errors
}

export function draftToTask(draft: DraftAuthoringTask): Task {
  const visualContent = draft.display.showVisual
    ? resolveVisualSvg(draft.visual)
    : undefined
  const solutionVisualContent = draft.display.showSolutionVisual
    ? resolveVisualSvg(draft.solutionVisual)
    : undefined
  const unit = draft.display.showUnit ? draft.task.unit.trim() || undefined : undefined
  const explanation = draft.display.showExplanation
    ? draft.task.explanation
    : draft.task.explanation || '—'
  const question = draft.task.question
  const solution = draft.task.solution
  const p = draft.element.props

  const withVisual = (task: Task): Task => ({
    ...task,
    ...(visualContent ? { visualContent } : {}),
    ...(solutionVisualContent ? { solutionVisualContent } : {}),
    ...(unit ? { unit } : {}),
  })

  switch (draft.element.type) {
    case 'value': {
      const value = Number(p.value)
      const answerKind = p.answerKind === 'decimal' ? 'decimal' : 'integer'
      return withVisual(
        valueTask({
          question,
          unit,
          answerKind,
          value,
          solution,
          explanation,
          eps: Number(p.eps) || undefined,
        }),
      )
    }
    case 'text':
      return withVisual(
        textTask({
          question,
          accepted: linesToLabels(p.accepted),
          solution,
          explanation,
        }),
      )
    case 'fraction':
      return withVisual(
        fractionTask({
          question,
          unit,
          value: { n: Number(p.num), d: Number(p.den) },
          solution,
          explanation,
          requireReduced: Boolean(p.requireReduced),
        }),
      )
    case 'choicePick':
      return withVisual(
        choicePickTask({
          question,
          choices: linesToLabels(p.choices),
          correct: String(p.correct).trim(),
          solution,
          explanation,
          visualContent,
          solutionVisualContent,
        }),
      )
    case 'multiSelect':
      return withVisual(
        multiSelectTask({
          question,
          choices: linesToLabels(p.choices),
          correct: linesToLabels(p.correct),
          solution,
          explanation,
          visualContent,
        }),
      )
    case 'numberLine':
    case 'numberLineThermometer':
      return withVisual(
        numberLineTask({
          question,
          min: Number(p.min),
          max: Number(p.max),
          step: Number(p.step),
          value: Number(p.value),
          solution,
          explanation,
          decimals: Number(p.decimals) || 0,
          variant:
            draft.element.type === 'numberLineThermometer' ? 'thermometer' : 'line',
        }),
      )
    case 'dragDropSort': {
      const items = parseItems(p.items)
      const correctOrder =
        linesToLabels(p.correctOrder).map(Number).filter(Number.isFinite).length ===
        items.length
          ? linesToLabels(p.correctOrder).map(Number)
          : items.map((_, i) => i)
      return withVisual(
        dragDropSortTask({
          question,
          items,
          correctOrder,
          solution,
          explanation,
        }),
      )
    }
    case 'dragDropSlots': {
      const items = parseItems(p.items)
      const correctSlots = linesToLabels(p.correctSlots).map(Number)
      return withVisual(
        dragDropSlotsTask({
          question,
          items,
          correctSlots,
          solution,
          explanation,
          instruction: String(p.instruction ?? 'Setze die Blöcke in die richtigen Plätze:'),
        }),
      )
    }
    case 'digitGrid':
      return withVisual(
        digitGridTask({
          question,
          a: Number(p.a),
          b: Number(p.b),
          operator: p.operator === '−' || p.operator === '-' ? '−' : '+',
          value: Number(p.value),
          solution,
          explanation,
        }),
      )
    case 'coordinateClick': {
      const pts = readAuthoringPoints(p)
      const first = pts[0] ?? { x: 0, y: 0 }
      return withVisual(
        coordinateClickTask({
          question,
          x: first.x,
          y: first.y,
          ...(pts.length > 1 ? { points: pts } : {}),
          solution:
            solution ||
            pts.map((pt) => `(${pt.x}|${pt.y})`).join(', '),
          explanation,
          visualContent,
        }),
      )
    }
    case 'coordinateDraw': {
      const solutionScene =
        parseCoordinateScene(p.solutionScene) ?? emptyCoordinateScene()
      return withVisual(
        coordinateDrawTask({
          question,
          solutionScene,
          solution,
          explanation,
          visualContent,
        }),
      )
    }
    case 'paramSlider': {
      const sliders = readAuthoringSliders(p)
      const previewRaw = String(p.preview ?? '')
      const preview =
        previewRaw === 'shadow' ||
        [
          'linear',
          'quadratic',
          'cubic',
          'sin',
          'cos',
          'tan',
          'exp',
          'ln',
          'abs',
          'reciprocal',
          'sqrt',
          'power',
        ].includes(previewRaw)
          ? (previewRaw as
              | 'linear'
              | 'quadratic'
              | 'cubic'
              | 'sin'
              | 'cos'
              | 'tan'
              | 'exp'
              | 'ln'
              | 'abs'
              | 'reciprocal'
              | 'sqrt'
              | 'power'
              | 'shadow')
          : undefined
      const correct: Record<string, number> = {}
      for (const s of sliders) correct[s.id] = s.correct
      return withVisual(
        paramSliderTask({
          question,
          params: sliders.map((s) => ({
            id: s.id,
            label: s.label,
            min: s.min,
            max: s.max,
            step: s.step,
          })),
          correct,
          solution,
          explanation,
          visualContent,
          preview,
        }),
      )
    }
    case 'angleProtractor':
      return withVisual(
        angleProtractorTask({
          question,
          mode: p.mode === 'draw' ? 'draw' : 'measure',
          angle: Number(p.angle),
          startAngle: Number(p.startAngle) || 0,
          tolerance: Number.isFinite(Number(p.tolerance)) ? Number(p.tolerance) : 1,
          solution,
          explanation,
        }),
      )
    case 'rulerMeasure':
      return withVisual(
        rulerMeasureTask({
          question,
          mode: p.mode === 'draw' ? 'draw' : 'measure',
          lengthCm: Number(p.lengthCm),
          angle: Number(p.angle) || 0,
          tolerance: Number.isFinite(Number(p.tolerance)) ? Number(p.tolerance) : 0.1,
          solution,
          explanation,
        }),
      )
    case 'meterRead':
      return withVisual(
        meterReadTask({
          question,
          solution,
          explanation: draft.display.showExplanation ? explanation : solution,
          ...meterInputFromProps(p),
        }),
      )
    case 'stopwatch':
      return withVisual(
        stopwatchTask({
          question,
          solution,
          explanation: draft.display.showExplanation ? explanation : solution,
          ...stopwatchInputFromProps(p),
        }),
      )
    case 'rayDiagram':
      return withVisual(
        rayDiagramTask({
          question,
          solution,
          explanation: draft.display.showExplanation ? explanation : solution,
          ...rayInputFromProps(p),
        }),
      )
    case 'circuitBuild':
      return withVisual(
        circuitBuildTask({
          question,
          solution,
          explanation: draft.display.showExplanation ? explanation : solution,
          ...circuitInputFromProps(p),
        }),
      )
    case 'fractionWall':
      return withVisual(
        fractionWallTask({ question, solution, explanation, ...wallInputFromProps(p) }),
      )
    case 'divideTool':
      return withVisual(divideToolTask({ question, solution, explanation, ...divideInputFromProps(p) }))
    case 'numberLineMulti':
      return withVisual(numberLineMultiTask({ question, solution, explanation, ...numberLineMultiInputFromProps(p) }))
    case 'treeDiagram':
      return withVisual(treeDiagramTask({ question, solution, explanation, ...treeInputFromProps(p) }))
    case 'barChart':
      return withVisual(barChartTask({ question, solution, explanation, ...barChartInputFromProps(p) }))
    case 'pieChart':
      return withVisual(pieChartTask({ question, solution, explanation, ...pieChartInputFromProps(p) }))
    case 'idKey':
      return withVisual(idKeyTask({ question, solution, explanation, ...idKeyInputFromProps(p) }))
    case 'microscope':
      return withVisual(microscopeTask({ question, solution, explanation, ...microscopeInputFromProps(p) }))
    case 'sequence':
      return withVisual(sequenceTask({ question, solution, explanation, ...sequenceInputFromProps(p) }))
    case 'foodWeb':
      return withVisual(foodWebTask({ question, solution, explanation, ...foodWebInputFromProps(p) }))
    case 'historyMap':
      return withVisual(historyMapTask({ question, solution, explanation, ...historyMapInputFromProps(p) }))
    case 'constitution':
      return withVisual(constitutionTask({ question, solution, explanation, ...constitutionInputFromProps(p) }))
    case 'sourceAnalysis':
      return withVisual(sourceAnalysisTask({ question, solution, explanation, ...sourceAnalysisInputFromProps(p) }))
    case 'timeline':
      return withVisual(timelineTask({ question, solution, explanation, ...timelineInputFromProps(p) }))
    case 'curveDraw':
      return withVisual(curveDrawTask({ question, solution, explanation, ...curveDrawInputFromProps(p) }))
    case 'pedigree':
      return withVisual(pedigreeTask({ question, solution, explanation, ...pedigreeInputFromProps(p) }))
    case 'punnett':
      return withVisual(punnettTask({ question, solution, explanation, ...punnettInputFromProps(p) }))
    case 'clock':
      return withVisual(clockTask({ question, solution, explanation, ...clockInputFromProps(p) }))
    case 'symmetryDraw':
      return withVisual(symmetryDrawTask({ question, solution, explanation, ...symmetryInputFromProps(p) }))
    case 'ratioBar':
      return withVisual(ratioBarTask({ question, solution, explanation, ...ratioInputFromProps(p) }))
    case 'fractionModel':
      return withVisual(
        fractionModelTask({
          question,
          shape: p.shape === 'circle' ? 'circle' : 'bar',
          target: { num: Number(p.num), den: Number(p.den) },
          allowEquivalent: p.allowEquivalent !== false,
          solution,
          explanation,
        }),
      )
    default: {
      // Exhaustiveness fallback
      return withVisual(
        visualTask({
          question,
          unit,
          answerKind: 'integer',
          value: 0,
          solution,
          explanation,
          visualContent: visualContent ?? '<svg xmlns="http://www.w3.org/2000/svg"/>',
        }),
      )
    }
  }
}

function visualExportExpr(spec: VisualSpec): string | null {
  if (spec.mode === 'none') return null
  if (spec.mode === 'scene') {
    const scene = parseCoordinateScene(spec.scene) ?? emptyCoordinateScene()
    return `generateCoordinateSceneSvg(${JSON.stringify(scene)})`
  }
  if (spec.mode === 'template' && spec.templateId) {
    const t = getSvgTemplate(spec.templateId)
    if (t) return t.exportCall(spec.params ?? {})
  }
  if (spec.mode === 'raw' && spec.svg?.trim()) {
    return `\`${sanitizeSvg(spec.svg).replace(/`/g, '\\`')}\``
  }
  return null
}

export function exportGeneratorSnippet(draft: DraftAuthoringTask): string {
  const task = draftToTask(draft)
  const visualExpr = draft.display.showVisual ? visualExportExpr(draft.visual) : null
  const solutionVisualExpr = draft.display.showSolutionVisual
    ? visualExportExpr(draft.solutionVisual)
    : null
  const p = draft.element.props
  const q = JSON.stringify(draft.task.question)
  const sol = JSON.stringify(draft.task.solution)
  const expl = JSON.stringify(
    draft.display.showExplanation ? draft.task.explanation : draft.task.explanation || '—',
  )
  const unit = draft.display.showUnit ? JSON.stringify(draft.task.unit) : undefined

  let call = ''
  switch (draft.element.type) {
    case 'value':
      call = `valueTask({
  question: ${q},
  ${unit ? `unit: ${unit},` : ''}
  answerKind: ${JSON.stringify(p.answerKind === 'decimal' ? 'decimal' : 'integer')},
  value: ${Number(p.value)},
  solution: ${sol},
  explanation: ${expl},
})`
      break
    case 'text':
      call = `textTask({
  question: ${q},
  accepted: ${JSON.stringify(linesToLabels(p.accepted))},
  solution: ${sol},
  explanation: ${expl},
})`
      break
    case 'fraction':
      call = `fractionTask({
  question: ${q},
  ${unit ? `unit: ${unit},` : ''}
  value: { n: ${Number(p.num)}, d: ${Number(p.den)} },
  solution: ${sol},
  explanation: ${expl},
})`
      break
    case 'choicePick':
      call = `choicePickTask({
  question: ${q},
  choices: ${JSON.stringify(linesToLabels(p.choices))},
  correct: ${JSON.stringify(String(p.correct).trim())},
  solution: ${sol},
  explanation: ${expl},
  ${visualExpr ? `visualContent: ${visualExpr},` : ''}
  ${solutionVisualExpr ? `solutionVisualContent: ${solutionVisualExpr},` : ''}
})`
      break
    case 'multiSelect':
      call = `multiSelectTask({
  question: ${q},
  choices: ${JSON.stringify(linesToLabels(p.choices))},
  correct: ${JSON.stringify(linesToLabels(p.correct))},
  solution: ${sol},
  explanation: ${expl},
  ${visualExpr ? `visualContent: ${visualExpr},` : ''}
})`
      break
    case 'numberLine':
    case 'numberLineThermometer':
      call = `numberLineTask({
  question: ${q},
  min: ${Number(p.min)},
  max: ${Number(p.max)},
  step: ${Number(p.step)},
  value: ${Number(p.value)},
  solution: ${sol},
  explanation: ${expl},
  variant: ${JSON.stringify(
    draft.element.type === 'numberLineThermometer' ? 'thermometer' : 'line',
  )},
})`
      break
    case 'dragDropSort': {
      const items = parseItems(p.items)
      const correctOrder =
        linesToLabels(p.correctOrder).map(Number).filter(Number.isFinite).length ===
        items.length
          ? linesToLabels(p.correctOrder).map(Number)
          : items.map((_, i) => i)
      call = `dragDropSortTask({
  question: ${q},
  items: ${JSON.stringify(items)},
  correctOrder: ${JSON.stringify(correctOrder)},
  solution: ${sol},
  explanation: ${expl},
})`
      break
    }
    case 'dragDropSlots':
      call = `dragDropSlotsTask({
  question: ${q},
  items: ${JSON.stringify(parseItems(p.items))},
  correctSlots: ${JSON.stringify(linesToLabels(p.correctSlots).map(Number))},
  solution: ${sol},
  explanation: ${expl},
})`
      break
    case 'digitGrid':
      call = `digitGridTask({
  question: ${q},
  a: ${Number(p.a)},
  b: ${Number(p.b)},
  operator: ${JSON.stringify(p.operator === '−' || p.operator === '-' ? '−' : '+')},
  value: ${Number(p.value)},
  solution: ${sol},
  explanation: ${expl},
})`
      break
    case 'coordinateClick': {
      const pts = readAuthoringPoints(p)
      const first = pts[0] ?? { x: 0, y: 0 }
      const pointsPart =
        pts.length > 1 ? `points: ${JSON.stringify(pts)},` : ''
      call = `coordinateClickTask({
  question: ${q},
  x: ${first.x},
  y: ${first.y},
  ${pointsPart}
  solution: ${sol},
  explanation: ${expl},
  ${visualExpr ? `visualContent: ${visualExpr},` : ''}
})`
      break
    }
    case 'coordinateDraw': {
      const solutionScene =
        parseCoordinateScene(p.solutionScene) ?? emptyCoordinateScene()
      call = `coordinateDrawTask({
  question: ${q},
  solutionScene: ${JSON.stringify(solutionScene)},
  solution: ${sol},
  explanation: ${expl},
  ${visualExpr ? `visualContent: ${visualExpr},` : ''}
})`
      break
    }
    case 'angleProtractor':
      call = `angleProtractorTask({
  question: ${q},
  mode: ${JSON.stringify(p.mode === 'draw' ? 'draw' : 'measure')},
  angle: ${Number(p.angle)},
  startAngle: ${Number(p.startAngle) || 0},
  tolerance: ${Number.isFinite(Number(p.tolerance)) ? Number(p.tolerance) : 1},
  solution: ${sol},
  explanation: ${expl},
})`
      break
    case 'rulerMeasure':
      call = `rulerMeasureTask({
  question: ${q},
  mode: ${JSON.stringify(p.mode === 'draw' ? 'draw' : 'measure')},
  lengthCm: ${Number(p.lengthCm)},
  angle: ${Number(p.angle) || 0},
  tolerance: ${Number.isFinite(Number(p.tolerance)) ? Number(p.tolerance) : 0.1},
  solution: ${sol},
  explanation: ${expl},
})`
      break
    case 'meterRead': {
      const m = meterInputFromProps(p)
      const extra = [
        m.range ? `  range: ${JSON.stringify(m.range)},
` : '',
        m.otherScale ? `  otherScale: ${JSON.stringify(m.otherScale)},
` : '',
        m.mode === 'set' && m.startValue !== undefined && m.startValue !== m.min ? `  startValue: ${m.startValue},
` : '',
        m.tolerance !== undefined ? `  tolerance: ${m.tolerance},
` : '',
      ].join('')
      call = `meterReadTask({
  question: ${q},
  instrument: ${JSON.stringify(m.instrument)},
  mode: ${JSON.stringify(m.mode)},
  min: ${m.min},
  max: ${m.max},
  majorStep: ${m.majorStep},
  minorStep: ${m.minorStep},
  unit: ${JSON.stringify(m.unit)},
  value: ${m.value},
${extra}  solution: ${sol},
  explanation: ${expl},
})`
      break
    }
    case 'stopwatch': {
      const w = stopwatchInputFromProps(p)
      const extra = [
        w.resolution !== undefined && w.resolution !== 0.2 ? `  resolution: ${w.resolution},
` : '',
        'duration' in w ? `  duration: ${w.duration},
  animation: ${JSON.stringify(w.animation)},
` : `  value: ${(w as { value: number }).value},
`,
        w.tolerance !== undefined ? `  tolerance: ${w.tolerance},
` : '',
      ].join('')
      call = `stopwatchTask({
  question: ${q},
  mode: ${JSON.stringify(w.mode)},
${extra}  solution: ${sol},
  explanation: ${expl},
})`
      break
    }
    case 'rayDiagram': {
      const r = rayInputFromProps(p)
      const extra = [
        r.focalLength !== undefined ? `  focalLength: ${r.focalLength},
` : '',
        r.rays && r.rays.length ? `  rays: ${JSON.stringify(r.rays)},
` : '',
        r.hits && r.hits.length ? `  hits: ${JSON.stringify(r.hits)},
` : '',
        r.showNormal ? `  showNormal: true,
` : '',
        r.pointTolerance !== undefined ? `  pointTolerance: ${r.pointTolerance},
` : '',
        r.angleTolerance !== undefined ? `  angleTolerance: ${r.angleTolerance},
` : '',
      ].join('')
      call = `rayDiagramTask({
  question: ${q},
  element: ${JSON.stringify(r.element)},
  mode: ${JSON.stringify(r.mode)},
  objectDistance: ${r.objectDistance},
  objectHeight: ${r.objectHeight},
${extra}  solution: ${sol},
  explanation: ${expl},
})`
      break
    }
    case 'circuitBuild': {
      const c = circuitInputFromProps(p)
      const NL = String.fromCharCode(10)
      const lines = (items: unknown[]) => `[
${items.map((i) => `    ${JSON.stringify(i)},`).join(NL)}
  ]`
      const extra = [
        c.cols !== 4 ? `  cols: ${c.cols},
` : '',
        c.rows !== 3 ? `  rows: ${c.rows},
` : '',
        c.liveSim === false ? `  liveSim: false,
` : '',
      ].join('')
      call = `circuitBuildTask({
  question: ${q},
${extra}  stock: ${lines(c.stock)},
  requires: ${lines(c.requires)},
  reference: ${lines(c.reference)},
  solution: ${sol},
  explanation: ${expl},
})`
      break
    }
    case 'fractionWall': {
      const w = wallInputFromProps(p)
      const frac = (x: { num: number; den: number }) => `{ num: ${x.num}, den: ${x.den} }`
      call = `fractionWallTask({
  question: ${q},
  mode: ${JSON.stringify(w.mode)},
  rows: [${w.rows.join(', ')}],
  ${w.mode === 'compare' ? `a: ${frac(w.a)},\n  b: ${frac(w.b)},` : `target: ${frac(w.target)},`}
  solution: ${sol},
  explanation: ${expl},
})`
      break
    }
    case 'numberLineMulti': {
      const n = numberLineMultiInputFromProps(p)
      call = `numberLineMultiTask({
  question: ${q},
  min: ${n.min},
  max: ${n.max},
  step: ${n.step},
  items: ${JSON.stringify(n.items)},
${[n.snap, n.labelEvery].some((v) => v !== undefined) ? [n.snap !== undefined ? `  snap: ${n.snap},` : '', n.labelEvery !== undefined ? `  labelEvery: ${n.labelEvery},` : ''].filter(Boolean).join('\n') + '\n' : ''}  solution: ${sol},
  explanation: ${expl},
})`
      break
    }
    case 'treeDiagram': {
      const t = treeInputFromProps(p)
      call = `treeDiagramTask({
  question: ${q},
  levels: ${JSON.stringify(t.levels)},
  probabilities: ${JSON.stringify(t.probabilities)},
  blanks: ${JSON.stringify(t.blanks)},
${t.rootLabel ? `  rootLabel: ${JSON.stringify(t.rootLabel)},\n` : ''}  solution: ${sol},
  explanation: ${expl},
})`
      break
    }
    case 'clock': {
      const b = clockInputFromProps(p)
      call = `clockTask({
  question: ${q},
  mode: ${JSON.stringify(b.mode)},
${b.time ? `  time: ${JSON.stringify(b.time)},\n` : ''}${b.angle !== undefined ? `  angle: ${b.angle},\n` : ''}${b.exampleTime ? `  exampleTime: ${JSON.stringify(b.exampleTime)},\n` : ''}${b.angleTolerance !== undefined ? `  angleTolerance: ${b.angleTolerance},\n` : ''}${b.minuteSnap !== 5 ? `  minuteSnap: ${b.minuteSnap},\n` : ''}  solution: ${sol},
  explanation: ${expl},
})`
      break
    }
    case 'idKey': {
      const k = idKeyInputFromProps(p)
      call = `idKeyTask({
  question: ${q},
${k.mode !== 'walk' ? `  mode: ${JSON.stringify(k.mode)},\n` : ''}  couplets: ${JSON.stringify(k.couplets)},
  taxa: ${JSON.stringify(k.taxa)},
${k.specimen ? `  specimen: ${JSON.stringify(k.specimen)},\n` : ''}${k.imageSrc ? `  imageSrc: ${JSON.stringify(k.imageSrc)},\n  imageAlt: ${JSON.stringify(k.imageAlt)},\n  imageCredit: ${JSON.stringify(k.imageCredit)},\n` : ''}  solution: ${sol},
  explanation: ${expl},
})`
      break
    }
    case 'microscope': {
      const m = microscopeInputFromProps(p)
      const lines: string[] = []
      if (m.mode !== 'parts') lines.push(`  mode: ${JSON.stringify(m.mode)},`)
      if (m.mode === 'parts') {
        if (m.parts && m.parts.length !== MIC_PART_IDS.length) lines.push(`  parts: ${JSON.stringify(m.parts)},`)
        if (m.extraNames?.length) lines.push(`  extraNames: ${JSON.stringify(m.extraNames)},`)
      } else if (m.mode === 'magnify') {
        if (m.ask === 'compute') lines.push(`  ask: 'compute',`)
        if (m.eyepieces && JSON.stringify(m.eyepieces) !== '[10]') lines.push(`  eyepieces: ${JSON.stringify(m.eyepieces)},`)
        if (m.objectives && JSON.stringify(m.objectives) !== '[4,10,40]') lines.push(`  objectives: ${JSON.stringify(m.objectives)},`)
        if (m.ask === 'compute') lines.push(`  eyepiece: ${m.eyepiece},`, `  objective: ${m.objective},`)
        else lines.push(`  target: ${m.target},`)
      } else {
        if (m.specimen && m.specimen !== 'zwiebel') lines.push(`  specimen: ${JSON.stringify(m.specimen)},`)
        if (m.objective !== undefined && m.objective !== 10) lines.push(`  objective: ${m.objective},`)
        if (m.eyepiece !== undefined && m.eyepiece !== 10) lines.push(`  eyepiece: ${m.eyepiece},`)
        lines.push(`  focusAt: ${m.focusAt},`)
      }
      call = `microscopeTask({
  question: ${q},
${lines.length ? lines.join('\n') + '\n' : ''}  solution: ${sol},
  explanation: ${expl},
})`
      break
    }
    case 'sequence': {
      const s = sequenceInputFromProps(p)
      const lines: string[] = []
      if (s.mode !== 'complement') lines.push(`  mode: ${JSON.stringify(s.mode)},`)
      lines.push(`  sequence: ${JSON.stringify(s.sequence)},`)
      if (s.mode === 'complement' && s.orientation === 'reversed') lines.push(`  orientation: 'reversed',`)
      if (s.mode === 'transcribe' && s.given === 'coding') lines.push(`  given: 'coding',`)
      if (s.mode === 'mutate') {
        if (s.alphabet === 'dna') lines.push(`  alphabet: 'dna',`)
        lines.push(`  mutation: ${JSON.stringify(s.mutation)},`)
        if (s.ask && s.ask.length !== 3) lines.push(`  ask: ${JSON.stringify(s.ask)},`)
        if (s.showProteins) lines.push(`  showProteins: true,`)
      }
      if ((s.mode === 'translate' || s.mode === 'mutate') && s.reference && s.reference !== 'both') lines.push(`  reference: ${JSON.stringify(s.reference)},`)
      call = `sequenceTask({
  question: ${q},
${lines.join('\n')}
  solution: ${sol},
  explanation: ${expl},
})`
      break
    }
    case 'foodWeb': {
      const f = foodWebInputFromProps(p)
      call = `foodWebTask({
  question: ${q},
${f.variant === 'chain' ? `  variant: 'chain',\n` : ''}  nodes: ${JSON.stringify(f.nodes)},
${f.edges ? `  edges: ${JSON.stringify(f.edges)},\n` : ''}${f.optionalEdges.length ? `  optionalEdges: ${JSON.stringify(f.optionalEdges)},\n` : ''}${f.givenEdges.length ? `  givenEdges: ${JSON.stringify(f.givenEdges)},\n` : ''}${Object.keys(f.roles).length ? `  roles: ${JSON.stringify(f.roles)},\n` : ''}  solution: ${sol},
  explanation: ${expl},
})`
      break
    }
    case 'timeline': {
      const t = timelineInputFromProps(p)
      const body =
        t.mode === 'place'
          ? `  events: ${JSON.stringify(t.events)},\n`
          : `  from: ${JSON.stringify(t.from)},\n  to: ${JSON.stringify(t.to)},\n${t.tolerance !== undefined ? `  tolerance: ${t.tolerance},\n` : ''}${t.mode === 'duration' && t.label ? `  label: ${JSON.stringify(t.label)},\n` : ''}`
      call = `timelineTask({
  mode: '${t.mode}',
  question: ${q},
  axis: ${JSON.stringify(t.axis)},
${body}  solution: ${sol},
  explanation: ${expl},
})`
      break
    }
    case 'historyMap': {
      const t = historyMapInputFromProps(p)
      const extra = Object.entries(t)
        .filter(([key, v]) => key !== 'mode' && v !== undefined)
        .map(([key, v]) => `  ${key}: ${JSON.stringify(v)},\n`)
        .join('')
      call = `historyMapTask({
  mode: '${t.mode}',
  question: ${q},
${extra}  solution: ${sol},
  explanation: ${expl},
})`
      break
    }
    case 'constitution': {
      const t = constitutionInputFromProps(p)
      const extra = Object.entries(t)
        .filter(([key, v]) => key !== 'mode' && v !== undefined)
        .map(([key, v]) => `  ${key}: ${JSON.stringify(v)},\n`)
        .join('')
      call = `constitutionTask({
  mode: '${t.mode}',
  question: ${q},
${extra}  solution: ${sol},
  explanation: ${expl},
})`
      break
    }
    case 'sourceAnalysis': {
      const t = sourceAnalysisInputFromProps(p)
      const extra = Object.entries(t)
        .filter(([key, v]) => key !== 'mode' && v !== undefined)
        .map(([key, v]) => `  ${key}: ${JSON.stringify(v)},\n`)
        .join('')
      call = `sourceAnalysisTask({
  mode: '${t.mode}',
  question: ${q},
${extra}  solution: ${sol},
  explanation: ${expl},
})`
      break
    }
    case 'pieChart': {
      const b = pieChartInputFromProps(p)
      call = `pieChartTask({
  question: ${q},
  categories: ${JSON.stringify(b.categories)},
  percents: ${JSON.stringify(b.percents)},
${b.snapPercent !== 5 ? `  snapPercent: ${b.snapPercent},\n` : ''}${b.tolerance !== undefined ? `  tolerance: ${b.tolerance},\n` : ''}  solution: ${sol},
  explanation: ${expl},
})`
      break
    }
    case 'curveDraw': {
      const c = curveDrawInputFromProps(p)
      const axis = (a: typeof c.xAxis): string => `{ min: ${a.min}, max: ${a.max}, step: ${a.step}${a.label ? `, label: ${JSON.stringify(a.label)}` : ''} }`
      call = `curveDrawTask({
  question: ${q},
  xAxis: ${axis(c.xAxis)},
  yAxis: ${axis(c.yAxis)},
${c.target ? `  target: ${JSON.stringify(c.target)},\n` : `  sample: ${JSON.stringify(c.sample)},\n`}${c.features.length ? `  features: ${JSON.stringify(c.features)},\n` : ''}${c.tolerance ? `  tolerance: ${JSON.stringify(c.tolerance)},\n` : ''}${c.keyXs.length ? `  keyXs: ${JSON.stringify(c.keyXs)},\n` : ''}${c.coverage !== undefined ? `  coverage: ${c.coverage},\n` : ''}  solution: ${sol},
  explanation: ${expl},
})`
      break
    }
    case 'pedigree': {
      const g = pedigreeInputFromProps(p)
      call = `pedigreeTask({
  question: ${q},
  persons: ${JSON.stringify(g.persons)},
${g.partners.length ? `  partners: ${JSON.stringify(g.partners)},\n` : ''}  inheritance: ${JSON.stringify(g.inheritance)},
  ask: ${JSON.stringify(g.ask)},
${g.askPersons.length ? `  askPersons: ${JSON.stringify(g.askPersons)},\n` : ''}${g.reason ? '  reason: true,\n' : ''}${g.trait ? `  trait: ${JSON.stringify(g.trait)},\n` : ''}  solution: ${sol},
  explanation: ${expl},
})`
      break
    }
    case 'punnett': {
      const k = punnettInputFromProps(p)
      call = `punnettTask({
  question: ${q},
  parent1: ${JSON.stringify(k.parent1)},
  parent2: ${JSON.stringify(k.parent2)},
${k.xLinked ? '  xLinked: true,\n' : ''}${k.mode !== 'full' ? `  mode: ${JSON.stringify(k.mode)},\n` : ''}${k.givenCells.length ? `  givenCells: ${JSON.stringify(k.givenCells)},\n` : ''}${k.parentLabels ? `  parentLabels: ${JSON.stringify(k.parentLabels)},\n` : ''}  solution: ${sol},
  explanation: ${expl},
})`
      break
    }
    case 'barChart': {
      const b = barChartInputFromProps(p)
      call = `barChartTask({
  question: ${q},
  categories: ${JSON.stringify(b.categories)},
  data: ${JSON.stringify(b.data)},
  yMax: ${b.yMax},
  step: ${b.step},
${b.yLabel ? `  yLabel: ${JSON.stringify(b.yLabel)},\n` : ''}  solution: ${sol},
  explanation: ${expl},
})`
      break
    }
    case 'symmetryDraw': {
      const s = symmetryInputFromProps(p)
      call = `symmetryDrawTask({
  question: ${q},
  cols: ${s.cols},
  rows: ${s.rows},
  given: ${JSON.stringify(s.given)},
${s.axis ? `  axis: ${JSON.stringify(s.axis)},
` : ''}${s.point ? `  point: ${JSON.stringify(s.point)},
` : ''}  solution: ${sol},
  explanation: ${expl},
})`
      break
    }
    case 'ratioBar': {
      const r = ratioInputFromProps(p)
      const amountLines = r.mode === 'split' ? `total: ${r.total},\n  unit: ${JSON.stringify(r.unit)},` : `segments: ${r.segments},`
      call = `ratioBarTask({
  question: ${q},
  mode: ${JSON.stringify(r.mode)},
  ${amountLines}
  ratio: [${r.ratio[0]}, ${r.ratio[1]}],
  labels: [${JSON.stringify(r.labels[0])}, ${JSON.stringify(r.labels[1])}],
  solution: ${sol},
  explanation: ${expl},
})`
      break
    }
    case 'divideTool': {
      const d = divideInputFromProps(p)
      call = `divideToolTask({
  question: ${q},
  shape: ${JSON.stringify(d.shape)},
  count: ${d.count},
  persons: ${d.persons},
  objectName: ${JSON.stringify(d.objectName)},
  solution: ${sol},
  explanation: ${expl},
})`
      break
    }
    case 'fractionModel':
      call = `fractionModelTask({
  question: ${q},
  shape: ${JSON.stringify(p.shape === 'circle' ? 'circle' : 'bar')},
  target: { num: ${Number(p.num)}, den: ${Number(p.den)} },
  allowEquivalent: ${p.allowEquivalent !== false},
  solution: ${sol},
  explanation: ${expl},
})`
      break
    case 'paramSlider': {
      const sliders = readAuthoringSliders(p)
      const previewRaw = String(p.preview ?? '')
      const previewPart = previewRaw
        ? `preview: ${JSON.stringify(previewRaw)},`
        : ''
      call = `paramSliderTask({
  question: ${q},
  params: ${JSON.stringify(
    sliders.map((s) => ({
      id: s.id,
      label: s.label,
      min: s.min,
      max: s.max,
      step: s.step,
    })),
  )},
  correct: ${JSON.stringify(
    Object.fromEntries(sliders.map((s) => [s.id, s.correct])),
  )},
  solution: ${sol},
  explanation: ${expl},
  ${previewPart}
  ${visualExpr ? `visualContent: ${visualExpr},` : ''}
})`
      break
    }
    default:
      call = `/* unsupported type */`
  }

  const needsGeo =
    visualExpr?.includes('generate') ||
    solutionVisualExpr?.includes('generate') ||
    visualExpr?.includes('buildFunctionTemplateSvg') ||
    solutionVisualExpr?.includes('buildFunctionTemplateSvg')
  const needsPhysik =
    visualExpr?.includes('thermometerSvg') ||
    visualExpr?.includes('circuit') ||
    visualExpr?.includes('seriesParallel') ||
    solutionVisualExpr?.includes('thermometerSvg') ||
    solutionVisualExpr?.includes('circuit') ||
    solutionVisualExpr?.includes('seriesParallel')
  const needsFn =
    visualExpr?.includes('buildFunctionTemplateSvg') ||
    solutionVisualExpr?.includes('buildFunctionTemplateSvg')
  const needsScene =
    visualExpr?.includes('generateCoordinateSceneSvg') ||
    solutionVisualExpr?.includes('generateCoordinateSceneSvg') ||
    draft.element.type === 'coordinateDraw'

  return `// Aufgabengenerator-Export — ${draft.id}
// Ziel: ${draft.target.topicTitle || '(ohne Titel)'} / ${draft.target.topicId || '—'}
// Status: ${draft.status}
// sampleAnswer check: ${task.check(task.sampleAnswer) ? 'ok' : 'FAIL'}

${needsGeo ? `import { /* generate*Svg */ } from '../lib/geometrySvg'\n` : ''}${needsFn ? `import { buildFunctionTemplateSvg } from '../lib/functionGraph'\n` : ''}${needsScene ? `import { generateCoordinateSceneSvg } from '../lib/coordinateScene'\n` : ''}${needsPhysik ? `import { /* thermometerSvg, circuitSvg, … */ } from '../lib/physikSvg'\n` : ''}import { /* task helper */ } from './taskHelpers'

return ${call}
`
}

export function loadDrafts(): DraftAuthoringTask[] {
  if (typeof localStorage === 'undefined') return [...memoryStore]
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as DraftAuthoringTask[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function saveDrafts(drafts: DraftAuthoringTask[]): void {
  memoryStore = [...drafts]
  if (typeof localStorage === 'undefined') return
  localStorage.setItem(STORAGE_KEY, JSON.stringify(drafts))
}

export function upsertDraft(draft: DraftAuthoringTask): DraftAuthoringTask[] {
  const list = loadDrafts()
  const next = { ...draft, updatedAt: Date.now() }
  const idx = list.findIndex((d) => d.id === next.id)
  if (idx >= 0) list[idx] = next
  else list.unshift(next)
  saveDrafts(list)
  return list
}

export function deleteDraft(id: string): DraftAuthoringTask[] {
  const list = loadDrafts().filter((d) => d.id !== id)
  saveDrafts(list)
  return list
}

/** "1, 2, 3, 4, 6" → [1, 2, 3, 4, 6] (NaN for unreadable entries, caught by validation). */
const parseWallRows = (v: unknown): number[] =>
  String(v ?? '')
    .split(/[\s,;]+/)
    .filter(Boolean)
    .map(Number)

const wallFractionOf = (p: Record<string, unknown>, a: string, b: string) => ({ num: Number(p[a]), den: Number(p[b]) })

/** Builds the meterReadTask input of an authoring draft (everything but question/solution/explanation). */
const meterInputFromProps = (p: Record<string, unknown>) => {
  const num = (x: unknown): number => (typeof x === 'number' ? x : (parseNumber(String(x ?? '')) ?? Number.NaN))
  const filled = (x: unknown) => String(x ?? '').trim() !== ''
  const range = String(p.range ?? '').trim()
  return {
    instrument: String(p.instrument ?? 'amperemeter') as MeterInstrument,
    mode: (p.mode === 'set' ? 'set' : 'read') as MeterMode,
    min: num(p.min),
    max: num(p.max),
    majorStep: num(p.majorStep),
    minorStep: num(p.minorStep),
    unit: String(p.unit ?? '').trim(),
    value: num(p.value),
    ...(filled(p.tolerance) ? { tolerance: num(p.tolerance) } : {}),
    ...(range ? { range } : {}),
    ...(filled(p.startValue) ? { startValue: num(p.startValue) } : {}),
    ...(filled(p.otherMax)
      ? { otherScale: { max: num(p.otherMax), majorStep: num(p.otherMajorStep), minorStep: num(p.otherMinorStep) } }
      : {}),
  }
}

/**
 * Builds the stopwatchTask input of an authoring draft (everything but question/solution/explanation).
 * Draft props are flat: mode, resolution, value (read/set), duration + animKind/distanceLabel/rolling/periods/labelA/labelB (measure), tolerance.
 */
const stopwatchInputFromProps = (p: Record<string, unknown>) => {
  const num = (x: unknown): number => (typeof x === 'number' ? x : (parseNumber(String(x ?? '')) ?? Number.NaN))
  const filled = (x: unknown) => String(x ?? '').trim() !== ''
  const mode: StopwatchMode = p.mode === 'set' ? 'set' : p.mode === 'measure' ? 'measure' : 'read'
  const kind = String(p.animKind ?? 'move') as StopwatchAnimation['kind']
  const distanceLabel = String(p.distanceLabel ?? '').trim()
  const rolling = ['ja', 'true', '1', 'x'].includes(String(p.rolling ?? '').trim().toLowerCase())
  const labelA = String(p.labelA ?? '').trim()
  const labelB = String(p.labelB ?? '').trim()
  const animation: StopwatchAnimation = {
    kind,
    ...(distanceLabel && (kind === 'move' || kind === 'fall') ? { distanceLabel } : {}),
    ...(kind === 'fall' && rolling ? { rolling: true } : {}),
    ...(kind === 'pendulum' ? { periods: num(p.periods) } : {}),
    ...(kind === 'signal' && (labelA || labelB) ? { labels: [labelA || 'Lichtblitz', labelB || 'Knall'] as [string, string] } : {}),
  }
  return {
    mode,
    resolution: (filled(p.resolution) ? num(p.resolution) : 0.2) as StopwatchResolution,
    ...(mode === 'measure' ? { duration: num(p.duration), animation } : { value: num(p.value) }),
    ...(filled(p.tolerance) ? { tolerance: num(p.tolerance) } : {}),
  }
}

/** Builds the rayDiagramTask input of an authoring draft (everything but question/solution/explanation). */
const rayInputFromProps = (p: Record<string, unknown>) => {
  const num = (x: unknown): number => (typeof x === 'number' ? x : (parseNumber(String(x ?? '')) ?? Number.NaN))
  const filled = (x: unknown) => String(x ?? '').trim() !== ''
  const words = (x: unknown) => String(x ?? '').split(/[\s,;]+/).filter(Boolean)
  const rays = words(p.rays) as RayKind[]
  const hits = words(p.hits).map(num)
  return {
    element: String(p.element ?? 'convexLens') as RayElement,
    mode: (p.mode === 'image' ? 'image' : 'construct') as RayMode,
    objectDistance: num(p.objectDistance),
    objectHeight: num(p.objectHeight),
    ...(filled(p.focalLength) ? { focalLength: num(p.focalLength) } : {}),
    ...(rays.length ? { rays } : {}),
    ...(hits.length ? { hits } : {}),
    ...(p.showNormal === true || p.showNormal === 'true' || String(p.showNormal) === 'ja' ? { showNormal: true } : {}),
    ...(filled(p.pointTolerance) ? { pointTolerance: num(p.pointTolerance) } : {}),
    ...(filled(p.angleTolerance) ? { angleTolerance: num(p.angleTolerance) } : {}),
  }
}

/** Builds the circuitBuildTask input of an authoring draft (text fields parsed; parse errors throw). */
const circuitInputFromProps = (p: Record<string, unknown>) => {
  const num = (x: unknown, fallback: number): number => (String(x ?? '').trim() === '' ? fallback : Number(String(x).trim()))
  return {
    cols: num(p.cols, 4),
    rows: num(p.rows, 3),
    stock: parseCircuitStock(String(p.stock ?? '')),
    requires: parseCircuitRules(String(p.requires ?? '')),
    reference: parseCircuitReference(String(p.reference ?? '')),
    ...(['nein', 'false', '0'].includes(String(p.liveSim ?? '').trim().toLowerCase()) ? { liveSim: false } : {}),
  }
}

/** Builds the fractionWallTask input of an authoring draft (validated beforehand). */
const wallInputFromProps = (p: Record<string, unknown>) => {
  const rows = parseWallRows(p.rows)
  return p.mode === 'compare'
    ? { mode: 'compare' as const, rows, a: wallFractionOf(p, 'aNum', 'aDen'), b: wallFractionOf(p, 'bNum', 'bDen') }
    : { mode: 'equivalent' as const, rows, target: wallFractionOf(p, 'num', 'den') }
}

/** Builds the divideToolTask input of an authoring draft (validated beforehand). */
const divideInputFromProps = (p: Record<string, unknown>) => ({
  shape: (p.shape === 'circle' ? 'circle' : 'bar') as 'bar' | 'circle',
  count: Number(p.count),
  persons: Number(p.persons),
  objectName: String(p.objectName ?? '').trim() || (p.shape === 'circle' ? 'Pizza' : 'Schokoriegel'),
})

/** Builds the symmetryDrawTask input of an authoring draft (validated beforehand). axisKind: vertical, horizontal, diagonal or point. */
const symmetryInputFromProps = (p: Record<string, unknown>): Pick<SymmetryDrawTaskInput, 'cols' | 'rows' | 'given' | 'axis' | 'point'> => {
  const kind = String(p.axisKind ?? 'vertical')
  const int = (v: unknown): number => Number(String(v ?? '').trim())
  return {
    cols: int(p.cols),
    rows: int(p.rows),
    given: symParseCells(p.given),
    ...(kind === 'point'
      ? { point: { x: int(p.pointX), y: int(p.pointY) } }
      : kind === 'diagonal'
        ? { axis: { kind: 'diagonal' as const } }
        : { axis: { kind: kind === 'horizontal' ? ('horizontal' as const) : ('vertical' as const), at: int(p.at) } }),
  }
}

/**
 * Builds the pedigreeTask input of an authoring draft (validated beforehand). Persons are lines "Id | m/w | ja/nein | Vater | Mutter | Zusatz",
 * partners lines "II-3 + II-4", `askPersons` ids separated by comma / space, `askKind` is mode | genotypes | both.
 */
const pedigreeInputFromProps = (p: Record<string, unknown>) => {
  const kind = p.askKind === 'genotypes' || p.askKind === 'both' ? p.askKind : 'mode'
  const ask: PedigreeAsk[] = kind === 'both' ? ['mode', 'genotypes'] : [kind]
  const inheritance = (PEDIGREE_MODES as readonly string[]).includes(String(p.inheritance)) ? (p.inheritance as InheritanceMode) : 'ar'
  const trait = String(p.trait ?? '').trim()
  return {
    persons: pedigreeParsePersonLines(String(p.persons ?? '')),
    partners: pedigreeParsePartnerLines(String(p.partners ?? '')),
    inheritance,
    ask,
    askPersons: ask.includes('genotypes') ? String(p.askPersons ?? '').split(/[\s,;]+/).filter(Boolean) : [],
    reason: ask.includes('mode') && p.reason === true,
    ...(trait ? { trait } : {}),
  }
}

/**
 * Builds the punnettTask input of an authoring draft (validated beforehand). `givenCells` are cell numbers from 0 (row by row),
 * separated by comma / space; `label1` / `label2` are optional parent names (both or none).
 */
const punnettInputFromProps = (p: Record<string, unknown>) => {
  const mode: 'gametes' | 'grid' | 'full' = p.mode === 'gametes' || p.mode === 'grid' ? p.mode : 'full'
  const given = String(p.givenCells ?? '')
    .split(/[\s,;]+/)
    .filter(Boolean)
    .map(Number)
  const l1 = String(p.label1 ?? '').trim()
  const l2 = String(p.label2 ?? '').trim()
  return {
    parent1: String(p.parent1 ?? '').trim(),
    parent2: String(p.parent2 ?? '').trim(),
    xLinked: p.xLinked === true,
    mode,
    givenCells: given,
    ...(l1 || l2 ? { parentLabels: [l1 || 'Elter 1', l2 || 'Elter 2'] as [string, string] } : {}),
  }
}

/** Builds the ratioBarTask input of an authoring draft (validated beforehand). */
const ratioInputFromProps = (p: Record<string, unknown>) => ({
  mode: (p.mode === 'split' ? 'split' : 'colour') as 'colour' | 'split',
  segments: Number(p.segments),
  ratio: [Number(p.ratioA), Number(p.ratioB)] as [number, number],
  labels: [String(p.labelA ?? '').trim(), String(p.labelB ?? '').trim()] as [string, string],
  total: Number(String(p.total ?? '').replace(',', '.')),
  unit: String(p.unit ?? '').trim(),
})

/** Builds the numberLineMultiTask input of an authoring draft (validated beforehand). One "label = value" per line. */
const numberLineMultiInputFromProps = (p: Record<string, unknown>) => {
  const num = (v: unknown): number => Number(String(v ?? '').trim().replace(',', '.'))
  const rawList = Array.isArray(p.items) ? p.items.map(String).join('\n') : String(p.items ?? '')
  const items = rawList
    .split(/\n|;/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line, index) => {
      const cut = line.lastIndexOf('=')
      return {
        id: `i${index + 1}`,
        label: (cut < 0 ? line : line.slice(0, cut)).trim(),
        value: cut < 0 ? Number.NaN : num(line.slice(cut + 1)),
      }
    })
  const optional = (v: unknown): number | undefined => (String(v ?? '').trim() === '' ? undefined : num(v))
  return {
    min: num(p.min),
    max: num(p.max),
    step: num(p.step),
    snap: optional(p.snap),
    labelEvery: optional(p.labelEvery),
    items,
  }
}

/** Builds the treeDiagramTask input of an authoring draft (validated beforehand). Lists are comma separated, values one "id = value" per line. */
const treeInputFromProps = (p: Record<string, unknown>) => {
  const list = (v: unknown): string[] =>
    String(v ?? '')
      .split(/[,;\n]/)
      .map((s) => s.trim())
      .filter(Boolean)
  const levels = [list(p.level1), list(p.level2)].filter((o) => o.length > 0).map((outcomes) => ({ outcomes }))
  const probabilities: Record<string, string> = {}
  for (const line of String(p.probabilities ?? '').split(/\n|;/)) {
    const cut = line.indexOf('=')
    if (cut > 0) probabilities[line.slice(0, cut).trim()] = line.slice(cut + 1).trim()
  }
  const rootLabel = String(p.rootLabel ?? '').trim()
  return {
    levels,
    probabilities,
    blanks: { branches: list(p.blankBranches), leaves: list(p.blankLeaves) },
    ...(rootLabel ? { rootLabel } : {}),
  }
}

/** Builds the barChartTask input of an authoring draft (validated beforehand). One "category = value" per line. */
const barChartInputFromProps = (p: Record<string, unknown>) => {
  const num = (v: unknown): number => Number(String(v ?? '').trim().replace(',', '.'))
  const rawList = Array.isArray(p.items) ? p.items.map(String).join('\n') : String(p.items ?? '')
  const rows = rawList
    .split(/\n|;/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const cut = line.lastIndexOf('=')
      return { name: (cut < 0 ? line : line.slice(0, cut)).trim(), value: cut < 0 ? Number.NaN : num(line.slice(cut + 1)) }
    })
  return {
    categories: rows.map((r) => r.name),
    data: rows.map((r) => r.value),
    yMax: num(p.yMax),
    step: num(p.step),
    yLabel: String(p.yLabel ?? '').trim(),
  }
}

/**
 * Builds the curveDrawTask input of an authoring draft (validated beforehand). `points` are "x = y" lines;
 * `checkMode` "features" uses them only as the sample curve and checks the feature lines (`features`, one per line).
 */
const curveDrawInputFromProps = (p: Record<string, unknown>) => {
  const num = (v: unknown): number => Number(String(v ?? '').trim().replace(',', '.'))
  const optNum = (v: unknown): number | undefined => (String(v ?? '').trim() === '' ? undefined : num(v))
  const axis = (prefix: 'x' | 'y') => {
    const label = String(p[`${prefix}Label`] ?? '').trim()
    return { min: num(p[`${prefix}Min`]), max: num(p[`${prefix}Max`]), step: num(p[`${prefix}Step`]), ...(label ? { label } : {}) }
  }
  const points = cdParsePointLines(String(p.points ?? ''))
  const featureLines = String(p.features ?? '').split('\n').map((l) => l.trim()).filter(Boolean)
  const features = featureLines.map((l) => cdParseFeatureLine(l)).filter((f): f is CdFeature => f !== null)
  if (features.length !== featureLines.length) throw new Error('Ein Merkmal wird nicht verstanden')
  if (points.some((pt) => !Number.isFinite(pt[0]) || !Number.isFinite(pt[1]))) throw new Error('Ein Punkt ist keine Zahl')
  const onlyFeatures = String(p.checkMode ?? 'target') === 'features'
  const abs = optNum(p.tolerance)
  const coveragePercent = optNum(p.coverage)
  const keyXs = String(p.keyXs ?? '')
    .split(/[;\n]|\s+/)
    .map((s) => s.trim())
    .filter(Boolean)
    .map(num)
  return {
    xAxis: axis('x'),
    yAxis: axis('y'),
    target: onlyFeatures ? undefined : { type: 'samples' as const, points },
    sample: points,
    features,
    ...(abs !== undefined ? { tolerance: { abs } } : {}),
    keyXs: onlyFeatures ? [] : keyXs,
    ...(coveragePercent !== undefined ? { coverage: coveragePercent / 100 } : {}),
  }
}

/**
 * Builds the idKeyTask input of an authoring draft (validated beforehand). Taxa: lines "Name | Merkmal = Wert; ... | Beschreibung" (ids t1, t2, ...);
 * key: one lead per line "1a | Merkmal = Wert | Text | Ziel" (Ziel = Nummer oder Name der Art); the specimen is given by the name of its taxon.
 */
const idKeyInputFromProps = (p: Record<string, unknown>) => {
  const taxa = idkParseTaxonLines(String(p.taxa ?? ''))
  const couplets = idkParseCoupletLines(String(p.couplets ?? ''), taxa)
  const mode = p.mode === 'result' || p.mode === 'build' ? p.mode : ('walk' as const)
  const specName = String(p.specimen ?? '').trim()
  const specimen = specName === '' ? undefined : taxa.find((t) => t.label.toLowerCase() === specName.toLowerCase())?.id
  if (specName !== '' && !specimen) throw new Error(`Fundstück „${specName}“ ist keine Art der Liste`)
  const src = String(p.imageSrc ?? '').trim()
  return {
    mode: mode as 'walk' | 'result' | 'build',
    couplets,
    taxa,
    ...(specimen ? { specimen } : {}),
    ...(src ? { imageSrc: src, imageAlt: String(p.imageAlt ?? '').trim(), imageCredit: String(p.imageCredit ?? '').trim() } : {}),
  }
}

/**
 * Builds the microscopeTask input of an authoring draft (validated beforehand). Parts: names separated by commas (empty = all ten); lists of
 * numbers for eyepieces and objectives; the requested total (choose) or the shown pair (compute); the sharp position (focus).
 */
const microscopeInputFromProps = (p: Record<string, unknown>): MicBuildInput & { mode: 'parts' | 'magnify' | 'focus' } => {
  const mode = p.mode === 'magnify' || p.mode === 'focus' ? p.mode : ('parts' as const)
  const num = (v: unknown): number | undefined => {
    const t = String(v ?? '').trim()
    return t === '' ? undefined : Number(t.replace(',', '.'))
  }
  if (mode === 'parts') {
    const extra = micParseNameList(String(p.extraNames ?? ''))
    return { mode: 'parts' as const, parts: micParsePartNames(String(p.parts ?? '')), ...(extra.length ? { extraNames: extra } : {}) }
  }
  if (mode === 'magnify') {
    const ask = p.ask === 'compute' ? ('compute' as const) : ('choose' as const)
    const eyepieces = micParseNumberList(String(p.eyepieces ?? '10'))
    const objectives = micParseNumberList(String(p.objectives ?? '4, 10, 40'))
    return { mode: 'magnify' as const, ask, eyepieces, objectives, ...(ask === 'compute' ? { eyepiece: num(p.eyepiece), objective: num(p.objective) } : { target: num(p.target) }) }
  }
  const spec: MicSpecimen = p.specimen === 'elodea' || p.specimen === 'wangenzellen' ? p.specimen : 'zwiebel'
  return { mode: 'focus' as const, specimen: spec, objective: num(p.objective) ?? 10, eyepiece: num(p.eyepiece) ?? 10, focusAt: num(p.focusAt) }
}

/**
 * Builds the sequenceTask input of an authoring draft (validated beforehand). The mutation position is typed from 1 (the n-th base);
 * the asked items as "Position, Art, Folge" (empty = all three).
 */
const sequenceInputFromProps = (p: Record<string, unknown>): SeqBuildInput & { mode: NonNullable<SeqBuildInput['mode']> } => {
  const mode = p.mode === 'transcribe' || p.mode === 'translate' || p.mode === 'mutate' ? p.mode : ('complement' as const)
  const rawSequence = String(p.sequence ?? '')
  const reference = p.reference === 'sun' || p.reference === 'table' || p.reference === 'none' ? p.reference : ('both' as const)
  const sequence = seqNormalizeSequence(rawSequence, mode === 'translate' ? 'rna' : mode === 'mutate' && p.alphabet !== 'dna' ? 'rna' : 'dna') ?? rawSequence
  if (mode === 'complement') return { mode, sequence, ...(p.orientation === 'reversed' ? { orientation: 'reversed' as const } : {}) }
  if (mode === 'transcribe') return { mode, sequence, ...(p.given === 'coding' ? { given: 'coding' as const } : {}) }
  if (mode === 'translate') return { mode, sequence, reference }
  const alphabet: SeqAlphabet = p.alphabet === 'dna' ? 'dna' : 'rna'
  const num = (v: unknown): number => Number(String(v ?? '').trim().replace(',', '.'))
  const position = num(p.mutPosition) - 1
  const kind: SeqMutation['kind'] = p.mutKind === 'insertion' || p.mutKind === 'deletion' ? p.mutKind : 'substitution'
  const bases = seqNormalizeSequence(String(p.mutBases ?? ''), alphabet) ?? ''
  const mutation: SeqMutation =
    kind === 'substitution' ? { kind, position, to: bases } : kind === 'insertion' ? { kind, position, bases } : { kind, position, count: num(p.mutCount) }
  return { mode, sequence, alphabet, mutation, ask: seqParseAsk(String(p.ask ?? '')), showProteins: p.showProteins === true || p.showProteins === 'yes', reference }
}

/**
 * Builds the foodWebTask input of an authoring draft (validated beforehand). Organisms are lines "Name | Zeile | Spalte" with the ids n1, n2, ...;
 * arrows are lines "Gefressener > Fresser", roles lines "Name = Produzent". Without arrows a chain takes the order of the organisms.
 */
const foodWebInputFromProps = (p: Record<string, unknown>) => {
  const nodes = fwParseNodeLines(String(p.nodes ?? ''))
  const edges = fwParseEdgeLines(String(p.edges ?? ''), nodes)
  return {
    variant: (p.variant === 'chain' ? 'chain' : 'web') as 'chain' | 'web',
    nodes,
    ...(edges.length ? { edges } : {}),
    optionalEdges: fwParseEdgeLines(String(p.optionalEdges ?? ''), nodes),
    givenEdges: fwParseEdgeLines(String(p.givenEdges ?? ''), nodes),
    roles: fwParseRoleLines(String(p.roles ?? ''), nodes),
  }
}

/** Builds the timelineTask input of an authoring draft (validated beforehand); years as "753 v. Chr.", "-753" or "476". */
const timelineInputFromProps = (p: Record<string, unknown>) => {
  const text = (v: unknown): string => String(v ?? '').trim()
  const whole = (v: unknown): number | undefined => (text(v) ? Number(text(v).replace(',', '.')) : undefined)
  const dates = p.unit === 'date'
  const when = (v: unknown): number | string => (dates ? tlParseDateText(text(v)) : tlParseYear(text(v)))
  const axis = dates
    ? {
        unit: 'date' as const,
        min: tlParseDateText(text(p.min)),
        max: tlParseDateText(text(p.max)),
        ...(p.dateStep === 'month' ? { step: 'month' as const } : {}),
      }
    : {
        min: tlParseYear(text(p.min)),
        max: tlParseYear(text(p.max)),
        ...(whole(p.step) !== undefined ? { step: whole(p.step) } : {}),
        ...(whole(p.tickStep) !== undefined ? { tickStep: whole(p.tickStep) } : {}),
      }
  const mode = p.mode === 'span' || p.mode === 'duration' ? p.mode : 'place'
  if (mode === 'place') return { mode: 'place' as const, axis, events: tlParseEventLines(text(p.events), dates) }
  const period = {
    axis,
    from: when(p.from),
    to: when(p.to),
    ...(whole(p.tolerance) !== undefined ? { tolerance: whole(p.tolerance) } : {}),
  }
  return mode === 'span' ? { mode: 'span' as const, ...period } : { mode: 'duration' as const, ...period, ...(text(p.label) ? { label: text(p.label) } : {}) }
}

/** Builds the sourceAnalysisTask input of an authoring draft (validated beforehand). */
const sourceAnalysisInputFromProps = (p: Record<string, unknown>) => {
  const text = (v: unknown): string => String(v ?? '').trim()
  const lines = (v: unknown): string[] =>
    (Array.isArray(v) ? v.map(String) : text(v).split('\n')).map((l) => l.trim()).filter(Boolean)
  const source = (suffix: string): SaSource => ({
    author: text(p[`author${suffix}`]),
    title: text(p[`title${suffix}`]),
    year: text(p[`year${suffix}`]),
    reference: text(p[`reference${suffix}`]),
    kind: (text(p[`kind${suffix}`]) || 'original') as SaSourceKind,
  })
  const context = text(p.context) ? { context: text(p.context) } : {}
  if (p.mode === 'image') {
    return {
      mode: 'image' as const,
      source: source(''),
      ...context,
      image: {
        src: text(p.imageSrc),
        alt: text(p.imageAlt),
        attribution: text(p.imageCredit),
        width: Number(text(p.imageWidth)),
        height: Number(text(p.imageHeight)),
      },
      points: saParsePointLines(lines(p.points).join('\n')),
      ...(lines(p.distractors).length ? { distractors: lines(p.distractors) } : {}),
    }
  }
  const mode = p.mode === 'evidence' ? ('evidence' as const) : ('text' as const)
  const segments = saParseSegmentLines(lines(p.segments).join('\n'), mode)
  const second = lines(p.segments2).length
    ? { second: { source: source('2'), segments: saParseSegmentLines(lines(p.segments2).join('\n'), mode) } }
    : {}
  const base = { source: source(''), ...context, segments, ...second }
  return mode === 'text'
    ? { mode, categories: lines(p.categories), ...base }
    : { mode, statement: text(p.statement), ...base }
}

/** Builds the constitutionTask input of an authoring draft. Boxes "id | Name | Reihe | Spalte | Breite | Gruppe", arrows "von > nach | art | fehlt". */
const constitutionInputFromProps = (p: Record<string, unknown>): CsBuildInput => {
  const text = (v: unknown): string => String(v ?? '').trim()
  const rows = (v: unknown): string[] =>
    text(v)
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean)
  const list = (v: unknown): string[] =>
    text(v)
      .split(/[\n,;]+/)
      .map((s) => s.trim())
      .filter(Boolean)
  const pairs = (v: unknown): Array<[string, string]> =>
    rows(v).map((l) => {
      const cut = l.indexOf('=')
      return [(cut < 0 ? l : l.slice(0, cut)).trim(), cut < 0 ? '' : l.slice(cut + 1).trim()]
    })
  const scheme = (suffix: string): CsSchemeInput => ({
    title: text(p[`title${suffix}`]),
    year: text(p[`year${suffix}`]),
    boxes: rows(p[`boxes${suffix}`]).map((l) => {
      // "|" separates the fields, so a line break inside the name is written as "/".
      const [id = '', label = '', row = '', col = '', span = '', group = ''] = l.split('|').map((s) => s.trim())
      return {
        id,
        label: label.replace(/\//g, '|'),
        row: row === '' ? Number.NaN : Number(row),
        col: col === '' ? Number.NaN : Number(col.replace(',', '.')),
        ...(span ? { span: Number(span.replace(',', '.')) } : {}),
        ...(group.toLowerCase() === 'gruppe' ? { group: true } : {}),
      }
    }),
    relations: rows(p[`relations${suffix}`]).map((l) => {
      const [ends = '', kind = '', missing = ''] = l.split('|').map((s) => s.trim())
      const [from = '', to = ''] = ends.split('>').map((s) => s.trim())
      const found = Object.entries(CS_KINDS).find(([key, k]) => key === kind || k.word === kind)
      return { from, to, kind: (found?.[0] ?? kind) as CsKind, ...(missing.toLowerCase() === 'fehlt' ? { missing: true } : {}) }
    }),
  })
  const mode = (text(p.mode) || 'place') as CsMode
  const answers = pairs(p.answers)
  const categories = list(p.categories)
  return {
    mode,
    scheme: scheme(''),
    ...(mode === 'compare' ? { before: scheme('Before') } : {}),
    ...(mode === 'place' && list(p.blanks).length ? { blanks: list(p.blanks) } : {}),
    ...(mode === 'place' && list(p.distractors).length ? { distractors: rows(p.distractors).map((d) => d.replace(/\//g, '|')) } : {}),
    ...(mode === 'arrows' && list(p.kinds).length
      ? { kinds: list(p.kinds).map((k) => (Object.entries(CS_KINDS).find(([key, x]) => key === k || x.word === k)?.[0] ?? k) as CsKind) }
      : {}),
    ...((mode === 'classify' || mode === 'compare') && categories.length ? { categories, answers: Object.fromEntries(answers) } : {}),
    ...(mode === 'compare' && !categories.length ? { targets: list(p.targets) } : {}),
  }
}

/** Builds the historyMapTask input of an authoring draft. Ids comma separated; categories one per line as "Name: id, id". */
const historyMapInputFromProps = (p: Record<string, unknown>): HmBuildInput => {
  const text = (v: unknown): string => String(v ?? '').trim()
  const ids = (v: unknown): string[] =>
    text(v)
      .split(/[\n,;]+/)
      .map((s) => s.trim())
      .filter(Boolean)
  const mode = (text(p.mode) || 'select') as HmMode
  const rows = text(p.categories)
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
    .map((l) => {
      const cut = l.indexOf(':')
      return [(cut < 0 ? l : l.slice(0, cut)).trim(), ids(cut < 0 ? '' : l.slice(cut + 1))] as const
    })
  const window = ids(p.window).map(Number)
  const colour = mode === 'color' || (mode === 'compare' && rows.length > 0)
  return {
    mode,
    map: text(p.map),
    ...(mode === 'compare' ? { before: text(p.before) } : {}),
    ...(window.length === 4 ? { window: window as [number, number, number, number] } : {}),
    ...(ids(p.regions).length ? { regions: ids(p.regions) } : {}),
    ...(ids(p.places).length ? { places: ids(p.places) } : {}),
    ...(colour ? { categories: rows.map(([n]) => n), answers: Object.fromEntries(rows) } : {}),
    ...(mode === 'route' ? { route: ids(p.route) } : !colour ? { targets: ids(p.targets) } : {}),
    ...(text(p.alt) ? { alt: text(p.alt) } : {}),
  }
}

/** Builds the pieChartTask input of an authoring draft (validated beforehand). One "category = percent" per line. */
const pieChartInputFromProps = (p: Record<string, unknown>) => {
  const num = (v: unknown): number => Number(String(v ?? '').trim().replace(',', '.'))
  const rawList = Array.isArray(p.items) ? p.items.map(String).join('\n') : String(p.items ?? '')
  const rows = rawList
    .split(/\n|;/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const cut = line.lastIndexOf('=')
      return { name: (cut < 0 ? line : line.slice(0, cut)).trim(), value: cut < 0 ? Number.NaN : num(line.slice(cut + 1).replace('%', '')) }
    })
  const snapRaw = String(p.snapPercent ?? '').trim()
  const tolRaw = String(p.tolerance ?? '').trim()
  return {
    categories: rows.map((r) => r.name),
    percents: rows.map((r) => r.value),
    snapPercent: snapRaw === '' ? 5 : num(snapRaw),
    ...(tolRaw === '' ? {} : { tolerance: num(tolRaw) }),
  }
}

/** Reads "7:25" (also "7.25" or "7,25") into a clock time; null when it is not a time. */
const parseClockTime = (v: unknown): { h: number; m: number } | null => {
  const mt = /^\s*(\d{1,2})\s*[:.,]\s*(\d{1,2})\s*(?:Uhr)?\s*$/i.exec(String(v ?? ''))
  return mt ? { h: Number(mt[1]), m: Number(mt[2]) } : null
}

/** Builds the clockTask input of an authoring draft (validated beforehand). */
const clockInputFromProps = (p: Record<string, unknown>): Pick<ClockTaskInput, 'mode' | 'time' | 'angle' | 'exampleTime' | 'angleTolerance'> & { minuteSnap: number } => {
  const num = (v: unknown): number => Number(String(v ?? '').trim().replace(',', '.'))
  const snapRaw = String(p.minuteSnap ?? '').trim()
  const tolRaw = String(p.tolerance ?? '').trim()
  const mode = p.mode === 'angle' ? ('angle' as const) : ('setTime' as const)
  const example = String(p.exampleTime ?? '').trim() === '' ? null : parseClockTime(p.exampleTime)
  return {
    mode,
    ...(mode === 'setTime' ? { time: parseClockTime(p.time) ?? { h: Number.NaN, m: Number.NaN } } : { angle: num(p.angle) }),
    ...(mode === 'angle' && example ? { exampleTime: example } : {}),
    ...(mode === 'angle' && tolRaw !== '' ? { angleTolerance: num(tolRaw) } : {}),
    minuteSnap: snapRaw === '' ? 5 : num(snapRaw),
  }
}
