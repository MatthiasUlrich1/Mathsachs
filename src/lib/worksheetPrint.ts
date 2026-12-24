/**
 * Printable representation of a practice task for Übungsblätter.
 * Interactive widgets become static diagrams / paper prompts.
 */
import type { Task } from '../curriculum/types'
import type { ParamSliderSpec } from '../curriculum/taskHelpers'
import {
  emptyCoordinateScene,
  generateCoordinateSceneSvg,
  parseCoordinateScene,
  type CoordinateScene,
  type GraphObject,
} from './coordinateScene'
import {
  generateAngleSvg,
  generateCoordinateGridSvg,
  generateFractionBarSvg,
  generateFractionCircleSvg,
} from './geometrySvg'
import { lightShadowFromLampParam } from './physikSvg'
import { meterStaticSvg } from './meterSvg'
import { stopwatchAnimationSvg, stopwatchStaticSvg } from './stopwatchSvg'
import type { StopwatchAnimation, StopwatchResolution } from './stopwatchGeometry'
import { raySvgStatic } from './raySvg'
import { RAY_KIND_NAMES, type RayKind, type RaySpec } from './rayGeometry'
import { circuitSvgStatic } from './circuitSvg'
import type { CircuitStockItem } from './circuitLogic'
import type { MeterSpec } from './meterGeometry'
import { fractionWallPrintSvg } from './fractionWallLogic'
import { dividePrintSvg } from './divideToolLogic'
import { numberLineMultiPrintSvg, nlmDefaultLabelEvery } from './numberLineMultiLogic'
import { barChartPrintSvg, bcValidateAxis } from './barChartLogic'
import { clockPrintSvg } from './clockLogic'
import { foodWebPrintSvg, FW_ROLE_LABEL, type FwEdge, type FwNode, type FwRole } from './foodWebLogic'
import { saPrintParts, type SaView } from './sourceAnalysisLogic'
import { hmPrintParts, type HmView } from './historyMapLogic'
import { csPrintParts, type CsView } from './constitutionLogic'
import { timelinePrintSvg, tlUnitWord, type TlAxis, type TlCard, type TlMode } from './timelineLogic'
import { curveDrawPrintSvg, cdValidateAxis, cdValidateBackground, type CdAxis, type CdBackground } from './curveDrawLogic'
import { symmetryPrintSvg, symValidate, type SymAxis, type SymConfig, type SymPoint } from './symmetryDrawLogic'
import { pieChartPrintSvg, pcValidateAxis, PC_DEFAULT_SNAP } from './pieChartLogic'
import { treePrintSvg, type TreeBlanks, type TreeLevel } from './treeDiagramLogic'
import { punnettPrintSvg, type PunnettMode } from './punnettLogic'
import { pedigreePrintHtml, type InheritanceMode, type PedigreeAsk, type PedigreePerson } from './pedigreeLogic'
import { idkPrintHtml, type IdkCouplet, type IdkMode } from './idKeyLogic'
import { micPrintHtml, type MicAsk, type MicChip, type MicMode } from './microscopeLogic'
import { seqPrintHtml, type SeqAsk, type SeqMode, type SeqReference } from './sequenceLogic'
import { micPrintSvg } from './microscopeGeometry'
import { ratioBarPrintSvg, RATIO_MAX_SEGMENTS, RATIO_MIN_SEGMENTS } from './ratioBarLogic'

export type WorksheetPrintExtras = {
  /** SVG/HTML shown under the question (visualContent or static stand-in). */
  visualHtml?: string
  /** Paper-only hint (e.g. draw on the grid). */
  paperHint?: string
  /** Choice / multi-select options for □ lists. */
  options?: string[]
  /** Overrides the default answer blank line. */
  answerBlank?: string
}

const defaultBlank = (task: Task): string => {
  const unit = task.unit ? ` ${task.unit}` : ''
  if (task.answerKind === 'fraction') return `______ / ______${unit}`
  return `__________${unit}`
}

/**
 * Drag-drop / choice items may be plain strings or `{ label, value }` objects.
 * React cannot render objects as children — always coerce to printable text.
 */
export function printLabel(item: unknown): string {
  if (typeof item === 'string') return item
  if (typeof item === 'number' || typeof item === 'boolean') return String(item)
  if (item && typeof item === 'object' && 'label' in item) {
    const label = (item as { label: unknown }).label
    if (typeof label === 'string') return label
    if (typeof label === 'number' || typeof label === 'boolean') return String(label)
  }
  return ''
}

export function printLabels(items: unknown): string[] | undefined {
  if (!Array.isArray(items) || items.length === 0) return undefined
  const labels = items.map(printLabel).filter((s) => s.length > 0)
  return labels.length > 0 ? labels : undefined
}

function paramStartValues(params: ParamSliderSpec[]): Record<string, number> {
  const values: Record<string, number> = {}
  for (const p of params) {
    values[p.id] = p.start ?? p.min
  }
  return values
}

function paramAnswerBlank(params: ParamSliderSpec[]): string {
  return params.map((p) => `${p.label} = ______`).join('    ')
}

function staticParamPreview(
  preview: unknown,
  values: Record<string, number>,
  fixedShadowSide?: 'left' | 'right',
): string | undefined {
  if (preview === 'shadow') {
    const lamp = values.lamp
    if (lamp === undefined) return undefined
    return lightShadowFromLampParam(lamp, {
      fixedShadowSide,
      showLampCaption: false,
    })
  }
  // Function-family previews: empty axes so the solution curve is not spoiled.
  if (typeof preview === 'string' && preview.length > 0) {
    return generateCoordinateGridSvg({
      xRange: [-5, 5],
      yRange: [-6, 6],
      cellSize: 28,
    })
  }
  return undefined
}

function staticCoordinateClickSvg(props: Record<string, unknown>): string {
  const xRange = (props.xRange as [number, number] | undefined) ?? [-5, 8]
  const yRange = (props.yRange as [number, number] | undefined) ?? [-5, 8]
  const cellSize = Number(props.cellSize) || 32
  const markers = (props.markers as
    | Array<{ x: number; y: number; label?: string; color?: string }>
    | undefined) ?? []
  const guide = props.guide as
    | { from: { x: number; y: number }; to: { x: number; y: number } }
    | undefined

  const objects: GraphObject[] = []
  markers.forEach((m, i) => {
    objects.push({
      id: `m${i}`,
      kind: 'point',
      x: m.x,
      y: m.y,
      label: m.label,
      color: m.color ?? '#1565c0',
    })
  })
  if (guide) {
    objects.push({
      id: 'guide',
      kind: 'segment',
      x1: guide.from.x,
      y1: guide.from.y,
      x2: guide.to.x,
      y2: guide.to.y,
      color: '#94a3b8',
    })
  }

  if (objects.length === 0) {
    return generateCoordinateGridSvg({ xRange, yRange, cellSize })
  }
  return generateCoordinateSceneSvg({
    xRange,
    yRange,
    cellSize,
    snap: 'integer',
    objects,
  })
}

function digitBoxes(n: number): string {
  return Array.from({ length: Math.max(0, n) }, () => '□').join(' ')
}

/**
 * Build static print extras for one task.
 * Prefer `visualContent`; otherwise derive a paper-suitable diagram from the interactive.
 */
/** Bare segment with end ticks (40 units per cm), no length label. */
function rulerSegmentSvg(lengthCm: number, angleDeg: number): string {
  const u = 40
  const a = (angleDeg * Math.PI) / 180
  const dx = lengthCm * u * Math.cos(a)
  const dy = -lengthCm * u * Math.sin(a)
  const pad = 12
  const w = Math.ceil(Math.abs(dx) + 2 * pad)
  const h = Math.ceil(Math.abs(dy) + 2 * pad)
  const x1 = pad
  const y1 = dy < 0 ? pad - dy : pad
  const x2 = x1 + dx
  const y2 = y1 + dy
  const nx = Math.sin(a) * 6
  const ny = Math.cos(a) * 6
  const f = (n: number) => n.toFixed(1)
  const tick = (x: number, y: number) =>
    `<line x1="${f(x - nx)}" y1="${f(y - ny)}" x2="${f(x + nx)}" y2="${f(y + ny)}"/>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="100%" style="max-width:${w}px" role="img" aria-label="Strecke"><g stroke="#111" stroke-width="2" stroke-linecap="round"><line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}"/>${tick(x1, y1)}${tick(x2, y2)}</g></svg>`
}

export function worksheetPrintExtras(task: Task): WorksheetPrintExtras {
  const interactive = task.interactive
  const fromVisual = task.visualContent?.trim()
    ? { visualHtml: task.visualContent }
    : {}

  if (!interactive) {
    return {
      ...fromVisual,
      answerBlank: defaultBlank(task),
    }
  }

  const props = interactive.props ?? {}
  const instruction =
    typeof props.instruction === 'string' && props.instruction.trim()
      ? props.instruction.trim()
      : undefined

  switch (interactive.type) {
    case 'coordinateClick': {
      const visualHtml =
        fromVisual.visualHtml ?? staticCoordinateClickSvg(props)
      const maxPoints = Number(props.maxPoints ?? 1)
      const blank =
        maxPoints > 1
          ? Array.from({ length: maxPoints }, () => '(______|______)').join(
              '  ',
            )
          : '(______|______)'
      return {
        visualHtml,
        paperHint:
          instruction ??
          'Markiere den gesuchten Punkt im Koordinatensystem (oder trage die Koordinaten ein).',
        answerBlank: blank,
      }
    }

    case 'coordinateDraw': {
      const blank =
        parseCoordinateScene(props.blankScene) ??
        emptyCoordinateScene({
          xRange: (props.solutionScene as CoordinateScene | undefined)?.xRange,
          yRange: (props.solutionScene as CoordinateScene | undefined)?.yRange,
        })
      return {
        visualHtml: fromVisual.visualHtml ?? generateCoordinateSceneSvg(blank),
        paperHint:
          instruction ??
          'Zeichne die gesuchte Figur ins Koordinatensystem.',
      }
    }

    case 'constructionSteps': {
      // All steps at once: Planfigur, then the start scene to draw in.
      const blank = parseCoordinateScene(props.blankScene) ?? emptyCoordinateScene()
      const steps = (Array.isArray(props.steps) ? props.steps : []) as Array<{ instruction?: string }>
      const plan = typeof props.planFigureSvg === 'string' ? props.planFigureSvg : ''
      const list = steps
        .map((s, i) => `${i + 1}. ${s.instruction ?? ''}`.trim())
        .join(' ')
      return {
        visualHtml:
          fromVisual.visualHtml ??
          `<div>${plan}</div><div>${generateCoordinateSceneSvg(blank)}</div>`,
        paperHint: list || 'Konstruiere die Figur Schritt für Schritt.',
      }
    }

    case 'paramSlider': {
      const params = (props.params ?? []) as ParamSliderSpec[]
      const starts = paramStartValues(params)
      const previewSvg =
        fromVisual.visualHtml ??
        staticParamPreview(props.preview, starts, props.fixedShadowSide)
      return {
        visualHtml: previewSvg,
        paperHint:
          instruction ??
          'Stelle die Parameter ein bzw. zeichne passend zum Diagramm.',
        answerBlank: params.length
          ? paramAnswerBlank(params)
          : defaultBlank(task),
      }
    }

    case 'angleProtractor': {
      const measure = props.mode !== 'draw'
      const startAngle = Number(props.startAngle ?? 0)
      const angle = Number(props.angle)
      // Measure: the angle without any degree label. Draw: only the first leg.
      const visualHtml =
        fromVisual.visualHtml ??
        (measure && Number.isFinite(angle)
          ? generateAngleSvg({ angle, label: '', startAngle })
          : undefined)
      return {
        visualHtml,
        paperHint:
          instruction ??
          (measure
            ? 'Miss den Winkel mit dem Geodreieck und trage die Gradzahl ein.'
            : 'Zeichne den Winkel mit dem Geodreieck.'),
        answerBlank: '__________ °',
      }
    }

    case 'rulerMeasure': {
      const measure = props.mode !== 'draw'
      const lengthCm = Number(props.lengthCm)
      const angle = Number(props.angle ?? 0)
      // Measure: the bare segment (no length label). Draw: only the answer field.
      const visualHtml =
        fromVisual.visualHtml ??
        (measure && Number.isFinite(lengthCm) ? rulerSegmentSvg(lengthCm, angle) : undefined)
      return {
        visualHtml,
        paperHint:
          instruction ??
          (measure
            ? 'Miss die Strecke mit dem Lineal und trage die Länge in cm ein.'
            : 'Zeichne die Strecke mit dem Lineal.'),
        answerBlank: '__________ cm',
      }
    }

    case 'meterRead': {
      // Read: scale with the pointer. Set: the empty scale, the learner draws the pointer in.
      const read = props.mode !== 'set'
      const unit = String(props.unit ?? '')
      let visualHtml: string | undefined = fromVisual.visualHtml
      if (!visualHtml) {
        try {
          visualHtml = meterStaticSvg(props as MeterSpec, read ? Number(props.target) : null)
        } catch {
          visualHtml = undefined
        }
      }
      return {
        visualHtml,
        paperHint:
          instruction ??
          (read
            ? 'Lies den Wert am Messgerät ab und trage ihn ein.'
            : 'Zeichne den Zeiger (die Markierung) auf den gesuchten Wert.'),
        answerBlank: read ? `__________ ${unit}` : '',
      }
    }

    case 'stopwatch': {
      // read: dial with the hands. set: the empty dial (the learner draws the hands). measure: the process as a still picture.
      const pm = props.mode === 'set' ? 'set' : props.mode === 'measure' ? 'measure' : 'read'
      const res: StopwatchResolution = props.resolution === 0.1 ? 0.1 : 0.2
      let visualHtml: string | undefined = fromVisual.visualHtml
      if (!visualHtml) {
        try {
          visualHtml =
            pm === 'measure'
              ? stopwatchAnimationSvg(props.animation as StopwatchAnimation, Number(props.target))
              : stopwatchStaticSvg(res, pm === 'read' ? Number(props.target) : null)
        } catch {
          visualHtml = undefined
        }
      }
      return {
        visualHtml,
        paperHint:
          instruction ??
          (pm === 'read'
            ? 'Lies die Zeit an der Stoppuhr ab und trage sie ein.'
            : pm === 'set'
              ? 'Zeichne Sekunden- und Minutenzeiger so ein, dass die Stoppuhr die gesuchte Zeit zeigt.'
              : 'Miss die Dauer des Ablaufs mit einer Stoppuhr und trage sie ein.'),
        answerBlank: pm === 'read' ? '______ min   __________ s' : pm === 'measure' ? '__________ s' : '',
      }
    }

    case 'rayDiagram': {
      // The bench with element, object, focal points and the given incident rays; never the solution.
      const construct = props.mode !== 'image'
      let visualHtml: string | undefined = fromVisual.visualHtml
      if (!visualHtml) {
        try {
          visualHtml = raySvgStatic({ ...(props as RaySpec), rays: construct ? ((props.rays as RayKind[]) ?? []) : [] })
        } catch {
          visualHtml = undefined
        }
      }
      const names = construct ? ((props.rays as RayKind[]) ?? []).map((k, i) => `${i + 1} ${RAY_KIND_NAMES[k]}`).join(', ') : ''
      return {
        visualHtml,
        paperHint: construct
          ? `Zeichne mit dem Lineal den Verlauf der Strahlen hinter dem Element (${names}).`
          : 'Markiere den Bildpunkt mit einem Kreuz.',
        answerBlank: '',
      }
    }

    case 'circuitBuild': {
      // Paper: the empty breadboard and the parts as Schaltzeichen to draw with; never the solution.
      let visualHtml: string | undefined = fromVisual.visualHtml
      if (!visualHtml) {
        try {
          visualHtml = circuitSvgStatic({
            cols: Number(props.cols),
            rows: Number(props.rows),
            stock: (props.stock as CircuitStockItem[]) ?? [],
          })
        } catch {
          visualHtml = undefined
        }
      }
      return {
        visualHtml,
        paperHint: 'Zeichne die Schaltung mit den Schaltzeichen aus dem Vorrat in das Raster. Benutze nur Bauteile aus dem Vorrat; jedes Bauteil höchstens einmal.',
        answerBlank: '',
      }
    }

    case 'fractionModel': {
      // Paper: the empty model divided into the target's number of parts, to be shaded.
      const target = (props.target ?? {}) as { num?: number; den?: number }
      const den = Number(target.den)
      const circle = props.shape === 'circle'
      const emptyModel =
        Number.isInteger(den) && den >= 1
          ? circle
            ? generateFractionCircleSvg({ numerator: 0, denominator: den })
            : generateFractionBarSvg({ numerator: 0, denominator: den })
          : ''
      // A reference figure (e.g. the bar to expand/reduce) comes first, then the empty model to shade.
      const visualHtml = [fromVisual.visualHtml, emptyModel].filter(Boolean).join('') || undefined
      return {
        visualHtml,
        // The on-screen instruction mentions the stepper, which does not exist on paper.
        paperHint: fromVisual.visualHtml
          ? 'Färbe im leeren Modell darunter die passenden Teile (siehe Aufgabe).'
          : 'Färbe im Modell die passenden Teile.',
        answerBlank: '',
      }
    }

    case 'fractionWall': {
      // Paper: the empty wall (equivalent: the reference row already shaded) to colour in.
      const rows = Array.isArray(props.rows) ? props.rows.map(Number).filter((r) => Number.isInteger(r) && r >= 1) : []
      const target = (props.target ?? undefined) as { num?: number; den?: number } | undefined
      const reference =
        props.mode !== 'compare' && target && Number.isInteger(target.num) && Number.isInteger(target.den)
          ? { num: Number(target.num), den: Number(target.den) }
          : undefined
      const wall = rows.length ? fractionWallPrintSvg(rows, reference) : ''
      // A reference figure from the task (visualContent) comes first, then the empty wall.
      const visualHtml = [fromVisual.visualHtml, wall].filter(Boolean).join('') || undefined
      return {
        visualHtml,
        // The on-screen instruction mentions tapping and the slider, which do not exist on paper.
        paperHint:
          props.mode === 'compare'
            ? 'Färbe in der Bruchwand den größeren Bruch: von links bis zum Ende seines Teils.'
            : 'Färbe in jeder Reihe von links so viele Teile, wie genauso lang sind wie die gefärbte Reihe.',
        answerBlank: '',
      }
    }

    case 'divideTool': {
      // Paper: the undivided wholes and the people to divide and distribute on, plus a typed answer field.
      const count = Number(props.count)
      const persons = Number(props.persons)
      const shape = props.shape === 'circle' ? 'circle' : 'bar'
      const drawing =
        Number.isInteger(count) && count >= 1 && Number.isInteger(persons) && persons >= 2
          ? dividePrintSvg(shape, count, persons)
          : ''
      // A reference figure from the task (visualContent) comes first, then the drawing to work on.
      const visualHtml = [fromVisual.visualHtml, drawing].filter(Boolean).join('') || undefined
      const objectName = typeof props.objectName === 'string' && props.objectName.trim() ? props.objectName.trim() : shape === 'circle' ? 'Pizza' : 'Schokoriegel'
      return {
        visualHtml,
        // The on-screen instruction mentions the stepper and tapping, which do not exist on paper.
        paperHint: 'Teile jedes Ganze in gleich große Teile. Zeichne die Schnitte ein und verteile die Teile, indem du sie den Kindern zuschreibst.',
        answerBlank: `Jedes Kind bekommt __________ ${objectName}`,
      }
    }

    case 'ratioBar': {
      // Paper: colour mode = empty bar + legend to colour in; split mode = the divided bar and two typed fields.
      const split = props.mode === 'split'
      const ratio = props.ratio as [number, number] | undefined
      const labels = (Array.isArray(props.labels) ? props.labels.map(String) : ['erster Teil', 'zweiter Teil']) as [string, string]
      const segments = Number(props.segments)
      const total = Number(props.total)
      const unit = typeof props.unit === 'string' ? props.unit.trim() : ''
      const valid =
        Array.isArray(ratio) &&
        Number.isInteger(segments) &&
        segments >= (split ? 2 : RATIO_MIN_SEGMENTS) &&
        segments <= RATIO_MAX_SEGMENTS &&
        (!split || Number.isFinite(total))
      const drawing = valid
        ? ratioBarPrintSvg(split ? 'split' : 'colour', segments, labels, ratio, split ? { value: total, unit } : undefined)
        : ''
      // A reference figure from the task (visualContent) comes first, then the bar to work on.
      const visualHtml = [fromVisual.visualHtml, drawing].filter(Boolean).join('') || undefined
      const unitText = unit ? ` ${unit}` : ''
      return split
        ? {
            visualHtml,
            paperHint: 'Schreibe in die beiden Felder, wie viel zu A und wie viel zu B gehört.',
            answerBlank: `A (${labels[0]}): __________${unitText}     B (${labels[1]}): __________${unitText}`,
          }
        : {
            visualHtml,
            // The on-screen instruction mentions tapping, which does not exist on paper.
            paperHint: 'Färbe die Felder mit zwei Farben: eine Farbe für A, eine für B. Färbe alle Felder.',
            answerBlank: 'Gefärbt: __________ Felder A und __________ Felder B',
          }
    }

    case 'numberLineMulti': {
      // Paper: the line with ticks, the labels listed beside it (the on-screen instruction talks about dragging).
      const min = Number(props.min)
      const max = Number(props.max)
      const step = Number(props.step)
      const valid = Number.isFinite(min) && Number.isFinite(max) && Number.isFinite(step) && max > min && step > 0
      const labelEvery = Number(props.labelEvery) >= 1 ? Number(props.labelEvery) : valid ? nlmDefaultLabelEvery(min, max, step) : 1
      const items = (props.items as Array<{ id?: string; label?: string }> | undefined) ?? []
      const order = Array.isArray(props.order) ? (props.order as string[]) : items.map((i) => String(i.id))
      const labels = order
        .map((id) => items.find((i) => String(i.id) === id)?.label)
        .filter((l): l is string => typeof l === 'string' && l !== '')
      const drawing = valid ? numberLineMultiPrintSvg(min, max, step, labelEvery) : ''
      const visualHtml = [fromVisual.visualHtml, drawing].filter(Boolean).join('') || undefined
      return {
        visualHtml,
        paperHint: `Trage ein: ${labels.join(', ')}`,
        answerBlank: 'Zeichne für jede Zahl einen Strich auf der Zahlengeraden und schreibe die Zahl darüber.',
      }
    }

    case 'treeDiagram': {
      // Paper: the tree with "___" at each blank field and the given values printed (typing hints stay on screen).
      const levels = (Array.isArray(props.levels) ? props.levels : []) as TreeLevel[]
      const blanks: TreeBlanks = {
        branches: Array.isArray(props.blankBranches) ? (props.blankBranches as string[]) : [],
        leaves: Array.isArray(props.blankLeaves) ? (props.blankLeaves as string[]) : [],
      }
      const given = (props.given ?? {}) as Record<string, string>
      const drawing = levels.length >= 1 && levels.length <= 2 ? treePrintSvg(levels, given, blanks, typeof props.rootLabel === 'string' ? props.rootLabel : '') : ''
      const visualHtml = [fromVisual.visualHtml, drawing].filter(Boolean).join('') || undefined
      return {
        visualHtml,
        paperHint: 'Schreibe die gesuchten Wahrscheinlichkeiten auf die Linien (___) und an das Ende der Pfade.',
        answerBlank: '',
      }
    }

    case 'punnett': {
      // Paper: the empty square (parents, empty axis / cell boxes where the learner writes, given gametes / cells); never the solution.
      const pmode: PunnettMode = props.mode === 'gametes' || props.mode === 'grid' ? props.mode : 'full'
      let drawing = ''
      try {
        drawing = punnettPrintSvg({
          parent1: String(props.parent1 ?? ''),
          parent2: String(props.parent2 ?? ''),
          xLinked: props.xLinked === true,
          mode: pmode,
          givenCells: props.givenCells as number[] | undefined,
          parentLabels: props.parentLabels as [string, string] | undefined,
        })
      } catch {
        drawing = ''
      }
      const visualHtml = [fromVisual.visualHtml, drawing].filter(Boolean).join('') || undefined
      return {
        visualHtml,
        paperHint:
          instruction ??
          (pmode === 'gametes'
            ? 'Schreibe die Keimzellen der Eltern in die Kästchen an den Achsen.'
            : pmode === 'grid'
              ? 'Schreibe den Genotyp der Nachkommen in jedes Feld des Rasters.'
              : 'Schreibe zuerst die Keimzellen an die Achsen, dann den Genotyp der Nachkommen in jedes Feld.'),
        answerBlank: '',
      }
    }

    case 'idKey': {
      // Paper: the whole key as a numbered list (plus specimen text / organism list) and a blank line for the path.
      const imode: IdkMode = props.mode === 'result' || props.mode === 'build' ? props.mode : 'walk'
      const couplets = Array.isArray(props.couplets) ? (props.couplets as IdkCouplet[]) : []
      const taxa = Array.isArray(props.taxa) ? (props.taxa as Array<{ id: string; label: string; description?: string }>) : []
      let drawing = ''
      try {
        drawing =
          couplets.length > 0
            ? idkPrintHtml(
                { couplets, taxa },
                {
                  mode: imode,
                  specimenText: typeof props.specimenText === 'string' ? props.specimenText : undefined,
                  imageSrc: typeof props.imageSrc === 'string' ? props.imageSrc : undefined,
                  imageAlt: typeof props.imageAlt === 'string' ? props.imageAlt : undefined,
                  imageCredit: typeof props.imageCredit === 'string' ? props.imageCredit : undefined,
                },
              )
            : ''
      } catch {
        drawing = ''
      }
      const visualHtml = [fromVisual.visualHtml, drawing].filter(Boolean).join('') || undefined
      return {
        visualHtml,
        paperHint:
          imode === 'walk'
            ? 'Arbeite den Schlüssel von Nummer 1 an durch und schreibe deinen Weg auf (z. B. 1b → 3a …).'
            : imode === 'result'
              ? 'Arbeite den Schlüssel durch und schreibe die Art auf, bei der du ankommst.'
              : 'Bestimme jedes Lebewesen und schreibe seinen Namen in die Lücke am passenden Ende des Schlüssels.',
        answerBlank: imode === 'walk' ? 'Weg: ______ → ______ → ______ → ______   Ergebnis: __________' : imode === 'result' ? 'Ergebnis: __________' : '',
      }
    }

    case 'microscope': {
      // Paper: the blank numbered microscope with the name bank (parts) / the magnification table; never names next to the numbers or the sharp position.
      const mmode: MicMode = props.mode === 'magnify' || props.mode === 'focus' ? props.mode : 'parts'
      const mask: MicAsk = props.ask === 'compute' ? 'compute' : 'choose'
      let drawing = ''
      try {
        drawing = micPrintHtml(
          {
            mode: mmode,
            ask: mask,
            partIds: (props.partIds ?? []) as string[],
            chips: (props.chips ?? []) as MicChip[],
            eyepieces: props.eyepieces as number[] | undefined,
            objectives: props.objectives as number[] | undefined,
            target: typeof props.target === 'number' ? props.target : undefined,
            eyepiece: typeof props.eyepiece === 'number' ? props.eyepiece : undefined,
            objective: typeof props.objective === 'number' ? props.objective : undefined,
          },
          micPrintSvg,
        )
      } catch {
        drawing = ''
      }
      const visualHtml = [fromVisual.visualHtml, drawing].filter(Boolean).join('') || undefined
      return {
        visualHtml,
        paperHint:
          mmode === 'parts'
            ? 'Schreibe zu jeder Nummer den passenden Namen aus der Liste.'
            : mmode === 'magnify'
              ? mask === 'compute'
                ? 'Berechne die Gesamtvergrößerung und trage sie in die Tabelle ein.'
                : 'Trage in die Tabelle ein, welches Okular und welches Objektiv du einstellst.'
              : 'Stelle am Mikroskop das Präparat scharf und beschreibe die Reihenfolge deiner Handgriffe mit Grob- und Feintrieb.',
        answerBlank: mmode === 'focus' ? 'Ablauf: ____________________________________________' : '',
      }
    }

    case 'sequence': {
      // Paper: the given strand in boxes, blank boxes for the answer and the code table; never the expected bases, amino acids or the type of mutation.
      const qmode: SeqMode = props.mode === 'transcribe' || props.mode === 'translate' || props.mode === 'mutate' ? props.mode : 'complement'
      let drawing = ''
      try {
        drawing = seqPrintHtml({
          mode: qmode,
          sequence: typeof props.sequence === 'string' ? props.sequence : '',
          alphabet: props.alphabet === 'dna' ? 'dna' : undefined,
          orientation: props.orientation === 'reversed' ? 'reversed' : 'aligned',
          given: props.given === 'coding' ? 'coding' : 'template',
          mutated: typeof props.mutated === 'string' ? props.mutated : undefined,
          ask: Array.isArray(props.ask) ? (props.ask as SeqAsk[]) : undefined,
          reference: props.reference as SeqReference | undefined,
        })
      } catch {
        drawing = ''
      }
      const visualHtml = [fromVisual.visualHtml, drawing].filter(Boolean).join('') || undefined
      return {
        visualHtml,
        paperHint:
          qmode === 'complement'
            ? props.orientation === 'reversed'
              ? "Schreibe den Gegenstrang in sein Kästchenfeld, von 5' nach 3'."
              : 'Schreibe zu jeder Base die gepaarte Base in das Kästchen darunter.'
            : qmode === 'transcribe'
              ? 'Schreibe die mRNA in die Kästchen, Base für Base (in der RNA steht U statt T).'
              : qmode === 'translate'
                ? 'Schreibe unter jedes Codon die Aminosäure; die Codetabelle hilft dir.'
                : 'Vergleiche die beiden Sequenzen und trage die Antworten in die Zeilen ein.',
        answerBlank: '',
      }
    }

    case 'pedigree': {
      // Paper: the empty pedigree (ring around the persons whose genotype is asked), tick boxes for the mode, blank lines for the genotypes.
      const pask = (Array.isArray(props.ask) ? props.ask : []) as PedigreeAsk[]
      let drawing = ''
      try {
        drawing = pedigreePrintHtml({
          persons: (props.persons ?? []) as PedigreePerson[],
          partners: props.partners as Array<[string, string]> | undefined,
          ask: pask,
          askPersons: props.askPersons as string[] | undefined,
          modeOptions: props.modeOptions as InheritanceMode[] | undefined,
          trait: typeof props.trait === 'string' ? props.trait : undefined,
        })
      } catch {
        drawing = ''
      }
      const visualHtml = [fromVisual.visualHtml, drawing].filter(Boolean).join('') || undefined
      return {
        visualHtml,
        paperHint: instruction ?? (props.reason === true ? 'Kreuze den Erbgang an und umrande im Stammbaum die Personen, an denen du ihn erkennst.' : 'Bearbeite den Stammbaum mit Bleistift.'),
        answerBlank: '',
      }
    }

    case 'foodWeb': {
      // Paper: the organism cards (and the fixed arrows) to draw the arrows into; the role options are listed in the hint.
      const nodes = Array.isArray(props.nodes) ? (props.nodes as FwNode[]) : []
      const given = Array.isArray(props.givenEdges) ? (props.givenEdges as FwEdge[]) : []
      const ask = props.ask === 'roles' ? 'roles' : props.ask === 'both' ? 'both' : 'edges'
      let drawing = ''
      try {
        drawing = nodes.length > 0 ? foodWebPrintSvg(nodes, given) : ''
      } catch {
        drawing = ''
      }
      const visualHtml = [fromVisual.visualHtml, drawing].filter(Boolean).join('') || undefined
      const options = (Array.isArray(props.roleOptions) ? (props.roleOptions as FwRole[]) : []).map((r) => FW_ROLE_LABEL[r]).filter(Boolean)
      const arrowHint = 'Zeichne die Pfeile mit Bleistift: Ein Pfeil zeigt vom Gefressenen zum Fresser (Richtung des Energieflusses).'
      const roleHint = `Schreibe die Rolle unter jedes Lebewesen${options.length ? ` (${options.join(', ')})` : ''}.`
      return {
        visualHtml,
        paperHint: ask === 'edges' ? arrowHint : ask === 'roles' ? roleHint : `${arrowHint} ${roleHint}`,
        answerBlank: '',
      }
    }

    case 'timeline': {
      // Paper: the axis (with the cards to mark, or the marked period); never the solution.
      const axis = props.axis as TlAxis | undefined
      const mode: TlMode = props.mode === 'span' ? 'span' : props.mode === 'duration' ? 'duration' : 'place'
      const given = props.given as { from: number; to: number; label?: string } | undefined
      let drawing = ''
      try {
        drawing = axis ? timelinePrintSvg({ axis, mode, cards: props.cards as TlCard[] | undefined, from: given?.from, to: given?.to, label: given?.label }) : ''
      } catch {
        drawing = ''
      }
      const visualHtml = [fromVisual.visualHtml, drawing].filter(Boolean).join('') || undefined
      return {
        visualHtml,
        paperHint:
          mode === 'place'
            ? 'Markiere für jede Karte den Zeitpunkt mit einem Strich am Zeitstrahl, schreibe den Buchstaben dazu und notiere die Zeitangabe.'
            : mode === 'span'
              ? 'Markiere den Zeitraum farbig am Zeitstrahl und beschrifte Anfang und Ende mit der Zeitangabe.'
              : axis && (axis.unit ?? 'year') !== 'year'
                ? `Berechne, wie viele ${tlUnitWord(axis)} zwischen Anfang und Ende liegen.`
                : `Berechne, wie viele Jahre der markierte Zeitraum dauert.${axis && axis.min < 0 ? ' Ein Jahr 0 gibt es nicht.' : ''}`,
        answerBlank: mode === 'duration' ? `Dauer: ______ ${tlUnitWord(axis)}` : '',
      }
    }

    case 'historyMap': {
      // Paper: black and white map with numbers; never the solution.
      let parts: ReturnType<typeof hmPrintParts> | undefined
      try {
        parts = hmPrintParts(props as unknown as HmView)
      } catch {
        parts = undefined
      }
      return {
        visualHtml: [fromVisual.visualHtml, parts?.html].filter(Boolean).join('') || undefined,
        paperHint: parts?.paperHint,
        answerBlank: parts?.answerBlank ?? '',
      }
    }

    case 'constitution': {
      // Paper: black and white scheme with empty boxes / without the missing arrows; never the solution.
      let parts: ReturnType<typeof csPrintParts> | undefined
      try {
        parts = csPrintParts(props as unknown as CsView)
      } catch {
        parts = undefined
      }
      return {
        visualHtml: [fromVisual.visualHtml, parts?.html].filter(Boolean).join('') || undefined,
        paperHint: parts?.paperHint,
        answerBlank: parts?.answerBlank ?? '',
      }
    }

    case 'sourceAnalysis': {
      // Paper: numbered segments or numbered picture points; never the solution.
      let parts: ReturnType<typeof saPrintParts> | undefined
      try {
        parts = saPrintParts(props as unknown as SaView)
      } catch {
        parts = undefined
      }
      return {
        visualHtml: [fromVisual.visualHtml, parts?.html].filter(Boolean).join('') || undefined,
        paperHint: parts?.paperHint,
        answerBlank: parts?.answerBlank ?? '',
      }
    }

    case 'curveDraw': {
      // Paper: the empty coordinate system (grid, numbers, axis titles, given points / curves) to draw the curve into.
      const xAxis = props.xAxis as CdAxis
      const yAxis = props.yAxis as CdAxis
      const background = props.background as CdBackground | undefined
      let valid = true
      try {
        cdValidateAxis(xAxis, 'xAxis')
        cdValidateAxis(yAxis, 'yAxis')
        cdValidateBackground(background, xAxis, yAxis)
      } catch {
        valid = false
      }
      const drawing = valid ? curveDrawPrintSvg(xAxis, yAxis, background) : ''
      const visualHtml = [fromVisual.visualHtml, drawing].filter(Boolean).join('') || undefined
      return {
        visualHtml,
        paperHint: 'Zeichne die Kurve mit Bleistift in das Koordinatensystem. Zeichne von links nach rechts, durch alle wichtigen Punkte.',
        answerBlank: '',
      }
    }

    case 'barChart': {
      // Paper: the data table (visualContent) first, then the empty axes to draw the bars into.
      const categories = Array.isArray(props.categories) ? (props.categories as string[]) : []
      const yMax = Number(props.yMax)
      const step = Number(props.step)
      const yLabel = typeof props.yLabel === 'string' ? props.yLabel : ''
      let valid = true
      try {
        bcValidateAxis(categories, yMax, step, yLabel)
      } catch {
        valid = false
      }
      const drawing = valid ? barChartPrintSvg(categories, yMax, step, yLabel) : ''
      const visualHtml = [fromVisual.visualHtml, drawing].filter(Boolean).join('') || undefined
      return {
        visualHtml,
        paperHint: 'Zeichne zu jeder Kategorie einen Balken in das Achsenkreuz. Die Höhe liest du aus den Angaben oben ab.',
        answerBlank: '',
      }
    }

    case 'pieChart': {
      // Paper: the data table (visualContent) first, then the empty circle with its percent scale to draw the sectors into.
      const categories = Array.isArray(props.categories) ? (props.categories as string[]) : []
      let valid = true
      try {
        pcValidateAxis(categories, props.snapPercent === undefined ? PC_DEFAULT_SNAP : Number(props.snapPercent))
      } catch {
        valid = false
      }
      const drawing = valid ? pieChartPrintSvg(categories) : ''
      const visualHtml = [fromVisual.visualHtml, drawing].filter(Boolean).join('') || undefined
      return {
        visualHtml,
        paperHint: 'Zeichne die Sektoren mit dem Geodreieck in den Kreis. Der Kreis hat 100 Teile; markiert sind 5er-Schritte (1 % entspricht 3,6 Grad). Male jeden Sektor in der Farbe seines Kästchens aus.',
        answerBlank: '',
      }
    }

    case 'symmetryDraw': {
      // Paper: the given data (visualContent) first, then the grid with the given cells shaded and the axis or centre drawn.
      const config: SymConfig = {
        cols: Number(props.cols),
        rows: Number(props.rows),
        given: Array.isArray(props.given) ? props.given.map(String) : [],
        axis: props.axis as SymAxis | undefined,
        point: props.point as SymPoint | undefined,
      }
      let drawing = ''
      try {
        symValidate(config)
        drawing = symmetryPrintSvg(config)
      } catch {
        drawing = ''
      }
      const visualHtml = [fromVisual.visualHtml, drawing].filter(Boolean).join('') || undefined
      return {
        visualHtml,
        // The on-screen instruction mentions tapping, which does not exist on paper.
        paperHint: 'Färbe die Felder, die das Spiegelbild der grauen Figur bilden.',
        answerBlank: '',
      }
    }

    case 'clock': {
      if (props.mode === 'angle') {
        // Paper: the learner writes a fitting time; the question already names the angle.
        return {
          ...fromVisual,
          paperHint: 'Schreibe eine passende Uhrzeit auf. Stell dir die Zeiger auf dem Zifferblatt vor; ein Zahlenschritt entspricht 30 Grad.',
          answerBlank: '__________ Uhr',
        }
      }
      // Paper: the given data (visualContent) first, then the empty clock face to draw the hands into.
      const visualHtml = [fromVisual.visualHtml, clockPrintSvg()].filter(Boolean).join('')
      return {
        visualHtml,
        paperHint: 'Zeichne die Zeiger in das Zifferblatt ein: den kurzen Stundenzeiger und den langen Minutenzeiger.',
        answerBlank: '',
      }
    }

    case 'choicePick': {
      const choices = printLabels(props.choices)
      return {
        ...fromVisual,
        paperHint: instruction ?? 'Kreuze die richtige Antwort an.',
        options: choices,
        answerBlank: '□',
      }
    }

    case 'multiSelect': {
      const choices = printLabels(props.choices)
      return {
        ...fromVisual,
        paperHint: instruction ?? 'Kreuze alle zutreffenden Antworten an.',
        options: choices,
        answerBlank: '□',
      }
    }

    case 'dragDropSort': {
      const items = printLabels(props.items) ?? []
      return {
        ...fromVisual,
        paperHint:
          instruction ??
          'Nummeriere die Elemente in der richtigen Reihenfolge.',
        options: items.length ? items : undefined,
        answerBlank: items.map((_, i) => `${i + 1}. ______`).join('  '),
      }
    }

    case 'dragDropSlots': {
      const items = printLabels(props.items) ?? []
      const slotLabels = printLabels(props.slotLabels)
      const slotCount = Number(props.slotCount ?? 0)
      const worksheet = props.worksheet as
        | { given?: string; lineHint?: string }
        | undefined
      const given = worksheet?.given
        ? `Gegeben: ${worksheet.given}`
        : undefined
      const slotsLine = slotLabels?.length
        ? `Begriffe: ${slotLabels.join(' · ')}`
        : undefined
      return {
        ...fromVisual,
        paperHint:
          [instruction, given, slotsLine, worksheet?.lineHint]
            .filter(Boolean)
            .join(' ') ||
          'Ordne die Bausteine den Plätzen zu (auf Papier notieren).',
        options: items.length ? items : undefined,
        answerBlank:
          slotCount > 0
            ? Array.from({ length: slotCount }, (_, i) =>
                slotLabels?.[i]
                  ? `${slotLabels[i]}: ______`
                  : '______',
              ).join(' | ')
            : defaultBlank(task),
      }
    }

    case 'imageLabelSlots': {
      const items = printLabels(props.items) ?? []
      const slotCount = Number(
        props.slotCount ??
          (Array.isArray(props.slots) ? props.slots.length : 0),
      )
      const attr =
        typeof props.attribution === 'string' && props.attribution.trim()
          ? `Quelle: ${props.attribution.trim()}`
          : undefined
      return {
        ...fromVisual,
        paperHint:
          [instruction, attr, 'Beschrifte die nummerierten Felder an der Abbildung.']
            .filter(Boolean)
            .join(' '),
        options: items.length ? items : undefined,
        answerBlank:
          slotCount > 0
            ? Array.from({ length: slotCount }, (_, i) => `${i + 1}: ______`).join(
                ' | ',
              )
            : defaultBlank(task),
      }
    }

    case 'digitGrid': {
      const lengths = props.answerRowLengths as number[] | undefined
      const len = Number(props.answerLength ?? 4)
      const blank = lengths?.length
        ? lengths.map((n) => digitBoxes(n)).join('   ')
        : digitBoxes(len)
      return {
        ...fromVisual,
        paperHint: instruction ?? 'Trage die Ziffern in die Kästchen ein.',
        answerBlank: blank,
      }
    }

    case 'numberLine': {
      return {
        ...fromVisual,
        paperHint:
          instruction ??
          (props.variant === 'thermometer'
            ? 'Markiere die Temperatur auf dem Thermometer bzw. trage den Wert ein.'
            : 'Markiere den Wert auf dem Zahlenstrahl bzw. trage ihn ein.'),
        answerBlank: defaultBlank(task),
      }
    }

    case 'equationSteps': {
      const start = props.start as
        | { left: string; right: string }
        | undefined
      const given =
        start && typeof start.left === 'string' && typeof start.right === 'string'
          ? `${start.left} = ${start.right}`
          : undefined
      return {
        ...fromVisual,
        paperHint: given
          ? `Ausgangspunkt: ${given}. Notiere die Äquivalenzumformungen.`
          : 'Notiere die Äquivalenzumformungen Schritt für Schritt.',
        answerBlank: 'x = ______',
      }
    }

    case 'pairMatch': {
      const left = printLabels(
        (props.left as Array<{ label?: string; id?: string }> | undefined)?.map(
          (x) => x.label ?? x.id ?? '',
        ),
      )
      const right = printLabels(
        (props.right as Array<{ label?: string; id?: string }> | undefined)?.map(
          (x) => x.label ?? x.id ?? '',
        ),
      )
      return {
        ...fromVisual,
        paperHint:
          instruction ??
          'Ordne links und rechts zu (auf Papier: Begriff → Erklärung).',
        options: [...(left ?? []), ...(right ?? [])].filter(Boolean),
        answerBlank: (left ?? []).map((l) => `${l} → ______`).join(' | '),
      }
    }

    case 'causeEffect': {
      const left = printLabels(
        (props.left as Array<{ label?: string; id?: string }> | undefined)?.map(
          (x) => x.label ?? x.id ?? '',
        ),
      )
      const right = printLabels(
        (props.right as Array<{ label?: string; id?: string }> | undefined)?.map(
          (x) => x.label ?? x.id ?? '',
        ),
      )
      return {
        ...fromVisual,
        paperHint:
          instruction ??
          'Ordne Ursache und Wirkung zu (auf Papier: Ursache → Wirkung).',
        options: [...(left ?? []), ...(right ?? [])].filter(Boolean),
        answerBlank: (left ?? []).map((l) => `${l} → ______`).join(' | '),
      }
    }

    case 'sourceQuote': {
      const quote = String(props.sourceText ?? '')
      const choices = printLabels(props.choices as string[] | undefined)
      return {
        ...fromVisual,
        paperHint: quote
          ? `Quelle: „${quote.slice(0, 180)}${quote.length > 180 ? '…' : ''}“ — ${instruction ?? 'Deutung wählen.'}`
          : (instruction ?? 'Lies die Quelle und wähle die Deutung.'),
        options: choices,
        answerBlank: 'Deutung: ______',
      }
    }

    case 'clozeMulti': {
      const segments = (props.segments ?? []) as string[]
      const n = Number(props.blankCount ?? Math.max(0, segments.length - 1))
      const preview = segments
        .map((s, i) => (i < n ? `${s}______` : s))
        .join('')
      return {
        ...fromVisual,
        paperHint: instruction ?? 'Fülle alle Lücken aus.',
        answerBlank: preview || Array.from({ length: n }, () => '______').join(' | '),
      }
    }

    case 'iconBelong': {
      const opts = (props.options ?? []) as Array<{ label?: string; icon?: string }>
      const labels = opts.map((o) =>
        [o.icon, o.label].filter(Boolean).join(' ').trim(),
      )
      return {
        ...fromVisual,
        paperHint: instruction ?? 'Kreuze das passende Symbol / die passende Option an.',
        options: labels,
        answerBlank: '□',
      }
    }

    case 'flashcardFlip': {
      return {
        ...fromVisual,
        paperHint:
          instruction ??
          `Karte: „${String(props.front ?? '')}“. Schreibe die passende Antwort.`,
        answerBlank: '______',
      }
    }

    default:
      return {
        ...fromVisual,
        paperHint: instruction,
        answerBlank: defaultBlank(task),
      }
  }
}
