import { parseNumber } from '../lib/num'
import { drawStartDegrees } from '../lib/protractorGeometry'
import {
  RULER_DEFAULT_UNIT_PX,
  RULER_MAX_ANGLE,
  RULER_MAX_CM,
  RULER_MAX_UNIT_PX,
  RULER_MIN_CM,
  RULER_MIN_UNIT_PX,
  drawStartLength,
  roundCm,
} from '../lib/rulerGeometry'
import type { EditorTool } from '../components/CoordinateGraphEditor'
import {
  circlesOf,
  emptyCoordinateScene,
  hasCircle,
  pointNear,
  type CoordinateScene,
  type GraphObject,
} from '../lib/coordinateScene'
import {
  METER_NAMES,
  formatMeterNumber,
  meterDefaultTolerance,
  meterNumberMentioned,
  meterWithin,
  validateMeterTask,
  type MeterInstrument,
  type MeterMode,
  type MeterOtherScale,
  type MeterSpec,
} from '../lib/meterGeometry'
import {
  RAY_DEFAULT_ANGLE_TOL,
  RAY_DEFAULT_POINT_TOL,
  RAY_ELEMENT_NAMES,
  rayConstructCorrect,
  rayImageCorrect,
  rayImageDistance,
  rayImageGrid,
  raySampleEnd,
  validateRayTask,
  type RayElement,
  type RayKind,
  type RayMode,
  type RaySpec,
} from '../lib/rayGeometry'
import {
  STOPWATCH_DEFAULT_RESOLUTION,
  swDefaultTolerance,
  swFormatReading,
  swTimeMentioned,
  swWithin,
  validateStopwatchTask,
  type StopwatchAnimation,
  type StopwatchMode,
  type StopwatchResolution,
} from '../lib/stopwatchGeometry'
import type { Task, UserInput } from './types'

export interface AngleProtractorTaskInput {
  question: string
  /** measure: read off the drawn angle; draw: rotate the second leg to the target angle. */
  mode: 'measure' | 'draw'
  /** Target angle 1..179 (integer). */
  angle: number
  /** Rotation of the first leg in degrees (default 0). */
  startAngle?: number
  /** Accepted deviation in degrees (default 1). */
  tolerance?: number
  solution: string
  explanation: string
  instruction?: string
  dedupeKey?: string
}

/** Virtual Geodreieck: measure a drawn angle or draw an angle with the instrument. */
export const angleProtractorTask = (input: AngleProtractorTaskInput): Task => {
  const { mode, angle } = input
  if (!Number.isInteger(angle) || angle < 1 || angle > 179) {
    throw new Error(`angleProtractorTask: angle must be an integer 1..179, got ${angle}`)
  }
  const startAngle = input.startAngle ?? 0
  const tolerance = input.tolerance ?? 1
  const within = (got: number) => Math.abs(got - angle) <= tolerance + 1e-9
  return {
    question: input.question,
    unit: '°',
    answerKind: 'integer',
    solution: input.solution,
    explanation: input.explanation,
    ...(input.dedupeKey?.trim() ? { dedupeKey: input.dedupeKey.trim() } : {}),
    sampleAnswer: { kind: 'angleProtractor', degrees: angle, touched: true },
    interactive: {
      type: 'angleProtractor',
      props: {
        mode,
        angle,
        startAngle,
        tolerance,
        initialDegrees: mode === 'draw' ? drawStartDegrees(angle) : null,
        instruction:
          input.instruction ??
          (mode === 'measure'
            ? 'Miss den Winkel mit dem Geodreieck und trage die Gradzahl ein:'
            : 'Stelle den zweiten Schenkel mit dem Geodreieck auf den gesuchten Winkel ein:'),
      },
    },
    check: (answer: UserInput) => {
      if (answer.kind === 'angleProtractor') {
        return answer.touched && answer.degrees !== null && within(answer.degrees)
      }
      if (answer.kind === 'value') {
        const got = parseNumber(answer.value)
        return got !== null && within(got)
      }
      return false
    },
  }
}

export interface RulerMeasureTaskInput {
  question: string
  /** measure: measure a segment; draw: drag a segment of the target length off the ruler. */
  mode: 'measure' | 'draw'
  /** Target length in cm, 0.5..12, step 0.1. */
  lengthCm: number
  /** Tilt of the segment in degrees (default 0). */
  angle?: number
  /** Accepted deviation in cm (default 0.1). */
  tolerance?: number
  /** SVG units per cm (default 40). */
  unitPx?: number
  solution: string
  explanation: string
  instruction?: string
  dedupeKey?: string
}

/** Virtual ruler: measure a drawn segment or draw a segment of a given length. */
export const rulerMeasureTask = (input: RulerMeasureTaskInput): Task => {
  const { mode, lengthCm } = input
  if (
    !Number.isFinite(lengthCm) ||
    lengthCm < RULER_MIN_CM ||
    lengthCm > RULER_MAX_CM ||
    Math.abs(roundCm(lengthCm) - lengthCm) > 1e-9
  ) {
    throw new Error(`rulerMeasureTask: lengthCm must be 0.5..12 in steps of 0.1, got ${lengthCm}`)
  }
  const angle = input.angle ?? 0
  if (!Number.isFinite(angle) || Math.abs(angle) > RULER_MAX_ANGLE) {
    throw new Error(`rulerMeasureTask: angle must be within +-${RULER_MAX_ANGLE}, got ${angle}`)
  }
  const unitPx = input.unitPx ?? RULER_DEFAULT_UNIT_PX
  if (!Number.isFinite(unitPx) || unitPx < RULER_MIN_UNIT_PX || unitPx > RULER_MAX_UNIT_PX) {
    throw new Error(
      `rulerMeasureTask: unitPx must be ${RULER_MIN_UNIT_PX}..${RULER_MAX_UNIT_PX}, got ${unitPx}`,
    )
  }
  const tolerance = input.tolerance ?? 0.1
  const within = (got: number) => Math.abs(got - lengthCm) <= tolerance + 1e-9
  return {
    question: input.question,
    unit: 'cm',
    answerKind: 'decimal',
    solution: input.solution,
    explanation: input.explanation,
    ...(input.dedupeKey?.trim() ? { dedupeKey: input.dedupeKey.trim() } : {}),
    sampleAnswer: { kind: 'rulerMeasure', length: lengthCm, touched: true },
    interactive: {
      type: 'rulerMeasure',
      props: {
        mode,
        lengthCm,
        angle,
        tolerance,
        unitPx,
        initialLength: mode === 'draw' ? drawStartLength(lengthCm) : null,
        instruction:
          input.instruction ??
          (mode === 'measure'
            ? 'Miss die Strecke mit dem Lineal und trage die Länge in cm ein:'
            : 'Ziehe den Endpunkt am Lineal auf die gesuchte Länge:'),
      },
    },
    check: (answer: UserInput) => {
      if (answer.kind === 'rulerMeasure') {
        return answer.touched && answer.length !== null && within(answer.length)
      }
      if (answer.kind === 'value') {
        const got = parseNumber(answer.value)
        return got !== null && within(got)
      }
      return false
    },
  }
}

export interface MeterReadTaskInput {
  question: string
  /** amperemeter/voltmeter: arc scale; kraftmesser: vertical spring scale; thermometer: vertical scale with liquid column. */
  instrument: MeterInstrument
  /** read: fixed pointer, learner types the value; set: learner drags pointer/marker/column to the value. */
  mode: MeterMode
  min: number
  max: number
  /** Labelled (numbered) division; (max - min) must be a multiple of it. */
  majorStep: number
  /** Smallest division; set mode snaps to it. majorStep must be a multiple of it. */
  minorStep: number
  unit: string
  /** The reading (read: where the pointer stands; set: the value to dial in). On a minor tick (read: half ticks allowed). */
  value: number
  /** Accepted deviation (default: half a minor division). */
  tolerance?: number
  /** Printed range label, e.g. "Messbereich 0 … 3 A". */
  range?: string
  /** Second printed scale of a multi-range instrument (arc only, main scale must start at 0). */
  otherScale?: MeterOtherScale
  /** Set mode only: where the instrument starts (default min). Never derived from the solution. */
  startValue?: number
  solution: string
  explanation: string
  instruction?: string
  dedupeKey?: string
}

const meterInstructionFor = (instrument: MeterInstrument, mode: MeterMode): string => {
  if (mode === 'read') return `Lies den Wert am ${METER_NAMES[instrument]} ab und trage ihn ein:`
  if (instrument === 'thermometer') return 'Ziehe die Flüssigkeitssäule auf den gesuchten Wert (Pfeiltasten zum Feinjustieren):'
  if (instrument === 'kraftmesser') return 'Ziehe die Markierung auf den gesuchten Wert (Pfeiltasten zum Feinjustieren):'
  return 'Ziehe den Zeiger auf den gesuchten Wert (Pfeiltasten zum Feinjustieren):'
}

/**
 * Analog pointer instrument (Amperemeter, Voltmeter, Kraftmesser, Thermometer):
 * read a value off the scale or set the pointer/marker/column to a value.
 */
export const meterReadTask = (input: MeterReadTaskInput): Task => {
  const { instrument, mode, min, max, majorStep, minorStep, unit, value } = input
  const range = input.range?.trim() || undefined
  const tolerance = input.tolerance ?? meterDefaultTolerance({ minorStep })
  const startValue = mode === 'set' ? (input.startValue ?? min) : min
  const spec: MeterSpec = {
    instrument,
    min,
    max,
    majorStep,
    minorStep,
    unit,
    ...(range ? { range } : {}),
    ...(input.otherScale ? { otherScale: input.otherScale } : {}),
  }
  const errors = validateMeterTask({ ...spec, mode, value, tolerance, startValue })
  if (errors.length) throw new Error(`meterReadTask: ${errors.join(' ')}`)
  const instruction = input.instruction ?? meterInstructionFor(instrument, mode)
  // Solution and explanation must name the reading and agree with the tolerance.
  for (const [name, text] of [['solution', input.solution], ['explanation', input.explanation]] as const) {
    if (!meterNumberMentioned(text, value)) {
      throw new Error(`meterReadTask: ${name} must name the reading ${formatMeterNumber(value)} ${unit}, got "${text}"`)
    }
    for (const m of text.matchAll(/±\s*([\d.,]+)/g)) {
      const stated = parseNumber(m[1]!.replace(/[.,]$/, ''))
      if (stated !== null && Math.abs(stated - tolerance) > 1e-9) {
        throw new Error(`meterReadTask: ${name} states ±${m[1]} but the tolerance is ${tolerance}`)
      }
    }
  }
  if (mode === 'read') {
    for (const text of [input.question, instruction]) {
      if (meterNumberMentioned(text, value, unit)) throw new Error('meterReadTask: the question must not give away the reading')
    }
  }
  const within = (got: number) => meterWithin(got, value, tolerance)
  return {
    question: input.question,
    unit,
    answerKind: 'decimal',
    solution: input.solution,
    explanation: input.explanation,
    ...(input.dedupeKey?.trim() ? { dedupeKey: input.dedupeKey.trim() } : {}),
    sampleAnswer: { kind: 'meterRead', value, touched: true },
    interactive: {
      type: 'meterRead',
      props: {
        ...spec,
        mode,
        target: value,
        tolerance,
        startValue,
        initialValue: mode === 'set' ? startValue : null,
        instruction,
      },
    },
    check: (answer: UserInput) => {
      if (answer.kind === 'meterRead') {
        return answer.touched && answer.value !== null && within(answer.value)
      }
      if (answer.kind === 'value') {
        const got = parseNumber(answer.value)
        return got !== null && within(got)
      }
      return false
    },
  }
}

export interface RayDiagramTaskInput {
  question: string
  /** Element on the optical bench (the element stands at x = 0 of the grid). */
  element: RayElement
  /** construct: complete the outgoing rays; image: mark the image point. */
  mode: RayMode
  /** Object distance g in grid cells (1..10); the object foot is at x = -g. */
  objectDistance: number
  /** Object height in grid cells (1..5). */
  objectHeight: number
  /** Focal length in grid cells (lens and concave mirror; never equal to objectDistance). */
  focalLength?: number
  /** construct mode: rays to complete (lens/concave mirror: parallel, focal, central; plane mirror: reflection). */
  rays?: RayKind[]
  /** Plane mirror: height of the mirror point each reflection ray hits (same length as rays). */
  hits?: number[]
  /** Plane mirror: draw the normal at the hit points. */
  showNormal?: boolean
  /** image mode: accepted distance from the image in cells (default 1). */
  pointTolerance?: number
  /** construct mode: accepted direction error in degrees (default 6). */
  angleTolerance?: number
  solution: string
  explanation: string
  instruction?: string
  dedupeKey?: string
}

const rayInstructionFor = (element: RayElement, mode: RayMode): string => {
  if (mode === 'image') return 'Klicke auf den Bildpunkt der Pfeilspitze oder ziehe die Markierung dorthin (Pfeiltasten verschieben um ein Kästchen):'
  return element === 'planeMirror'
    ? 'Ziehe den Griff am Spiegel auf einen Rasterpunkt des reflektierten Strahls (Pfeiltasten verschieben, Entf setzt zurück):'
    : 'Ziehe jeden Griff am Element auf einen Rasterpunkt des Strahls hinter dem Element (Pfeiltasten verschieben, Entf setzt zurück):'
}

/**
 * Ray diagram on an optical bench: complete the rays behind a plane mirror, convex lens or
 * concave mirror (construct) or mark the image point (image). Checked geometrically.
 */
export const rayDiagramTask = (input: RayDiagramTaskInput): Task => {
  const { element, mode } = input
  const pointTolerance = input.pointTolerance ?? RAY_DEFAULT_POINT_TOL
  const angleTolerance = input.angleTolerance ?? RAY_DEFAULT_ANGLE_TOL
  const spec: RaySpec = {
    element,
    objectDistance: input.objectDistance,
    objectHeight: input.objectHeight,
    ...(input.focalLength !== undefined ? { focalLength: input.focalLength } : {}),
    rays: [...(input.rays ?? [])],
    ...(input.hits ? { hits: [...input.hits] } : {}),
    ...(input.showNormal ? { showNormal: true } : {}),
  }
  const errors = validateRayTask({ ...spec, mode, pointTolerance, angleTolerance })
  if (errors.length) throw new Error(`rayDiagramTask: ${errors.join(' ')}`)
  const instruction = input.instruction ?? rayInstructionFor(element, mode)
  const b = rayImageDistance(spec)!
  const img = rayImageGrid(spec)!
  const stated = mode === 'image' ? pointTolerance : angleTolerance
  for (const [name, text] of [['solution', input.solution], ['explanation', input.explanation]] as const) {
    if (mode === 'image' && !meterNumberMentioned(text, Math.abs(b))) {
      throw new Error(`rayDiagramTask: ${name} must name the image distance ${formatMeterNumber(Math.abs(b))}, got "${text}"`)
    }
    for (const m of text.matchAll(/±\s*([\d.,]+)/g)) {
      const v = parseNumber(m[1]!.replace(/[.,]$/, ''))
      if (v !== null && Math.abs(v - stated) > 1e-9) {
        throw new Error(`rayDiagramTask: ${name} states ±${m[1]} but the tolerance is ${stated}`)
      }
    }
  }
  if (mode === 'image') {
    for (const text of [input.question, instruction]) {
      if (/\(\s*[-−]?\d+\s*\|\s*[-−]?\d+\s*\)/.test(text)) throw new Error('rayDiagramTask: the question must not give away coordinates')
    }
  }
  const sampleEnds = spec.rays.map((_, k) => raySampleEnd(spec, k))
  return {
    question: input.question,
    answerKind: 'text',
    solution: input.solution,
    explanation: input.explanation,
    ...(input.dedupeKey?.trim() ? { dedupeKey: input.dedupeKey.trim() } : {}),
    sampleAnswer:
      mode === 'construct'
        ? { kind: 'rayDiagram', ends: sampleEnds, point: null }
        : { kind: 'rayDiagram', ends: [], point: img },
    interactive: {
      type: 'rayDiagram',
      props: {
        ...spec,
        mode,
        pointTolerance,
        angleTolerance,
        elementName: RAY_ELEMENT_NAMES[element],
        instruction,
      },
    },
    check: (answer: UserInput) => {
      if (answer.kind !== 'rayDiagram') return false
      return mode === 'construct'
        ? rayConstructCorrect(spec, answer.ends, angleTolerance)
        : rayImageCorrect(spec, answer.point, pointTolerance)
    },
  }
}

export interface CompassArcTaskInput {
  question: string
  /** Given points (grid units, 1 unit = 1 cm); shown fixed and labelled. */
  points: Array<{ id: string; x: number; y: number; label: string }>
  /** Required arcs; radius in grid units. With sameRadius the radius value is not checked. */
  targets: Array<{ centerId: string; radius: number }>
  /** Accepted radius deviation in grid units (default 0.15). */
  radiusTolerance?: number
  /** All arcs share one radius (value free, e.g. perpendicular bisector). */
  sameRadius?: boolean
  /** With sameRadius: the common radius must be larger than this. */
  minRadius?: number
  solution: string
  explanation: string
  instruction?: string
  dedupeKey?: string
}

/** Center distance within which a drawn circle counts as "around" a point. */
const COMPASS_CENTER_TOL = 0.35

/**
 * Compass as a circle tool in the coordinate editor: the learner draws arcs around given points.
 * The check only looks at circles; given (fixed) points are ignored.
 */
export const compassArcTask = (input: CompassArcTaskInput): Task => {
  const { points, targets, sameRadius = false, minRadius = 0 } = input
  const tol = input.radiusTolerance ?? 0.15
  if (targets.length === 0) throw new Error('compassArcTask: at least one target needed')
  const centers = targets.map((t) => {
    const p = points.find((q) => q.id === t.centerId)
    if (!p) throw new Error(`compassArcTask: unknown centerId "${t.centerId}"`)
    return { x: p.x, y: p.y }
  })
  const sampleR = (i: number) => targets[i]!.radius
  if (sameRadius && !(sampleR(0) > minRadius)) {
    throw new Error('compassArcTask: with sameRadius, targets[0].radius must exceed minRadius')
  }

  const reach = Math.max(1, ...targets.map((t) => t.radius), sameRadius ? minRadius * 1.5 : 0)
  const xs = points.map((p) => p.x)
  const ys = points.map((p) => p.y)
  const range = (vals: number[]): [number, number] => [
    Math.floor(Math.min(...vals) - reach) - 1,
    Math.ceil(Math.max(...vals) + reach) + 1,
  ]
  const fixedPoints: GraphObject[] = points.map((p) => ({
    id: p.id,
    kind: 'point',
    x: p.x,
    y: p.y,
    label: p.label,
    fixed: true,
  }))
  const blank = emptyCoordinateScene({
    xRange: range(xs),
    yRange: range(ys),
    snap: 'half',
    objects: fixedPoints,
  })
  const solutionScene: CoordinateScene = {
    ...blank,
    objects: [
      ...fixedPoints,
      ...targets.map((_t, i): GraphObject => ({
        id: `sol-arc-${i}`,
        kind: 'circle',
        cx: centers[i]!.x,
        cy: centers[i]!.y,
        r: sampleR(i),
        color: '#c62828',
      })),
    ],
  }

  const checkScene = (scene: CoordinateScene): boolean => {
    const circles = circlesOf(scene)
    const around = (c: { x: number; y: number }) =>
      circles.filter((o) => pointNear({ x: o.cx, y: o.cy }, c, COMPASS_CENTER_TOL))
    // No arcs around points that are not targets.
    if (circles.some((o) => !centers.some((c) => pointNear({ x: o.cx, y: o.cy }, c, COMPASS_CENTER_TOL)))) {
      return false
    }
    if (sameRadius) {
      // One common radius r > minRadius that every target center has an arc for.
      return circles.some((cand) => {
        const r = cand.r
        return (
          r > minRadius &&
          centers.every((c) => around(c).some((o) => Math.abs(o.r - r) <= tol + 1e-9))
        )
      })
    }
    return targets.every((t, i) => hasCircle(scene, centers[i]!, t.radius, tol, COMPASS_CENTER_TOL))
  }

  return {
    question: input.question,
    answerKind: 'text',
    solution: input.solution,
    explanation: input.explanation,
    ...(input.dedupeKey?.trim() ? { dedupeKey: input.dedupeKey.trim() } : {}),
    sampleAnswer: { kind: 'coordinateDraw', scene: solutionScene },
    interactive: {
      type: 'coordinateDraw',
      props: {
        instruction:
          input.instruction ??
          'Zeichne mit dem Zirkel die gesuchten Kreisbögen: Einstichpunkt antippen, dann den Radius ziehen.',
        allowedTools: ['select', 'point', 'segment', 'circle', 'label', 'delete'],
        blankScene: blank,
        solutionScene,
      },
    },
    check: (answer: UserInput) =>
      answer.kind === 'coordinateDraw' && checkScene(answer.scene),
  }
}

// Check building blocks for construction steps (one home: lib/coordinateScene).
export {
  hasCircle,
  hasSegment,
  hasPointNear,
  hasLabel,
  hasAngleAt,
  hasRayIntersectionAt,
  hasPointOnRay,
} from '../lib/coordinateScene'

export interface ConstructionStep {
  /** Short task for this step, e.g. "Zeichne die Seite c = 5 cm, beginne bei A." */
  instruction: string
  allowedTools: EditorTool[]
  /** Checks only what this step adds (the scene still contains the earlier steps). */
  check: (scene: CoordinateScene) => boolean
}

export interface ConstructionStepsTaskInput {
  question: string
  /** Sketch with the given measurements, NOT to scale (SVG markup). */
  planFigureSvg: string
  /** Scene the learner starts with, e.g. point A (fixed) and a guide line. */
  startScene: CoordinateScene
  /** 2..5 steps, done in order. */
  steps: ConstructionStep[]
  /** Scene that passes every step; used as sampleAnswer (defaults to startScene). */
  solutionScene?: CoordinateScene
  solution: string
  explanation: string
  dedupeKey?: string
}

/** Do all step checks hold on this scene? (Exam / worksheet: all steps at once.) */
export const allConstructionStepsPass = (
  steps: readonly ConstructionStep[],
  scene: CoordinateScene,
): boolean => steps.every((s) => s.check(scene))

/**
 * Guided mode: the step index after "Schritt prüfen". It only moves forward by one,
 * and only when the current step passes, so steps cannot be skipped.
 * stepIndex === steps.length means every step is done.
 */
export const advanceConstructionStep = (
  steps: readonly ConstructionStep[],
  scene: CoordinateScene,
  stepIndex: number,
): number => {
  const step = steps[stepIndex]
  return step && step.check(scene) ? stepIndex + 1 : stepIndex
}

/**
 * Guided construction in steps (Planfigur + canvas + "Schritt n von N").
 * The task check needs every step check to hold on the final scene.
 */
export const constructionStepsTask = (input: ConstructionStepsTaskInput): Task => {
  const { steps, startScene } = input
  if (steps.length < 2 || steps.length > 5) {
    throw new Error(`constructionStepsTask: 2..5 steps needed, got ${steps.length}`)
  }
  return {
    question: input.question,
    answerKind: 'text',
    solution: input.solution,
    explanation: input.explanation,
    ...(input.dedupeKey?.trim() ? { dedupeKey: input.dedupeKey.trim() } : {}),
    sampleAnswer: {
      kind: 'constructionSteps',
      scene: input.solutionScene ?? startScene,
      stepIndex: steps.length,
    },
    interactive: {
      type: 'constructionSteps',
      props: {
        planFigureSvg: input.planFigureSvg,
        blankScene: startScene,
        steps,
      },
    },
    check: (answer: UserInput) =>
      answer.kind === 'constructionSteps' && allConstructionStepsPass(steps, answer.scene),
  }
}

export interface StopwatchTaskInput {
  question: string
  /**
   * read: the hands show `value`, the learner types minutes (optional) and seconds.
   * set: the learner drags the second hand (and the minute hand) to `value`.
   * measure: the learner times the animated process `animation` with a live watch (true time = `duration`).
   */
  mode: StopwatchMode
  /** Smallest division of the second dial: 0.2 (1/5 s, default) or 0.1 (1/10 s). */
  resolution?: StopwatchResolution
  /** read / set: the time on the watch in seconds (0 < value < 1800); read: on a tick or half-way between two, set: on a tick. */
  value?: number
  /** measure: the true duration of the process in seconds (1,5 to 120). */
  duration?: number
  /** measure: the process next to the watch (move / fall (rolling?) / pendulum (periods) / signal). */
  animation?: StopwatchAnimation
  /** Accepted deviation in seconds (read / set: half a division; measure: 0,3 s for human reaction). */
  tolerance?: number
  solution: string
  explanation: string
  instruction?: string
  dedupeKey?: string
}

const stopwatchInstructionFor = (mode: StopwatchMode, animation?: StopwatchAnimation): string => {
  if (mode === 'read') return 'Lies die Zeit an der Stoppuhr ab (Minuten und Sekunden) und trage sie ein:'
  if (mode === 'set') return 'Ziehe den Sekundenzeiger (und bei Bedarf den Minutenzeiger) auf die gesuchte Zeit (Pfeiltasten zum Feinjustieren):'
  switch (animation?.kind) {
    case 'move':
      return 'Starte die Stoppuhr, wenn der Wagen die Startmarke erreicht, und stoppe sie an der Zielmarke:'
    case 'fall':
      return animation.rolling
        ? 'Starte die Stoppuhr, wenn die Kugel losrollt, und stoppe sie am Ende der Rampe:'
        : 'Starte die Stoppuhr, wenn die Kugel losgelassen wird, und stoppe sie, wenn sie unten ankommt:'
    case 'pendulum':
      return `Starte die Stoppuhr in der Startlage und stoppe sie nach ${animation.periods} vollen Schwingungen, wenn das Pendel wieder in der Startlage ist:`
    default:
      return 'Starte die Stoppuhr beim Lichtblitz und stoppe sie beim Knall:'
  }
}

/**
 * Stopwatch: read the time off an analog stopwatch (0..60 s dial, 0..30 min sub-dial),
 * dial a time in with the hands, or time an animated process with a live watch.
 * Physik Zeitmessung; never rebuild it as a valueTask with the time in the text.
 *
 * measure mode only measures. A follow-up quantity (speed, g, ...) is a separate valueTask:
 *
 *   stopwatchTask({
 *     question: 'Miss, wie lange der Wagen für die 20 m braucht.',
 *     mode: 'measure',
 *     duration: 4,
 *     animation: { kind: 'move', distanceLabel: 's = 20 m' },
 *     solution: '4 s (±0,3 s)',
 *     explanation: 'Der Wagen braucht 4 s; die Reaktionszeit beim Start und Stopp erklärt die Toleranz von ±0,3 s.',
 *   })
 *   valueTask({ question: 'Der Wagen legt 20 m in 4 s zurück. Berechne v in m/s.', answerKind: 'decimal', value: 5, unit: 'm/s', ... })
 *
 *   stopwatchTask({ mode: 'read', resolution: 0.2, value: 12.4, ... })   // reading 12,4 s
 *   stopwatchTask({ mode: 'set', resolution: 0.1, value: 95.3, ... })    // dial in 1 min 35,3 s
 *
 * Measure timing: the learner presses Start and Stop; the elapsed clock time (performance.now),
 * rounded to 0,01 s, is the answer. It counts if it is within `tolerance` (default 0,3 s) of `duration`.
 */
export const stopwatchTask = (input: StopwatchTaskInput): Task => {
  const { mode } = input
  const resolution = input.resolution ?? STOPWATCH_DEFAULT_RESOLUTION
  const tolerance = input.tolerance ?? swDefaultTolerance(mode, resolution)
  const measure = mode === 'measure'
  const animation = measure ? input.animation : undefined
  const errors = validateStopwatchTask({
    mode,
    resolution,
    tolerance,
    ...(measure ? { duration: input.duration, animation } : { value: input.value }),
  })
  if (errors.length) throw new Error(`stopwatchTask: ${errors.join(' ')}`)
  const time = (measure ? input.duration : input.value) as number
  const instruction = input.instruction ?? stopwatchInstructionFor(mode, animation)
  // Solution and explanation must name the time and agree with the tolerance.
  for (const [name, text] of [['solution', input.solution], ['explanation', input.explanation]] as const) {
    if (!swTimeMentioned(text, time, meterNumberMentioned)) {
      throw new Error(`stopwatchTask: ${name} must name the time ${swFormatReading(time)}, got "${text}"`)
    }
    for (const m of text.matchAll(/±\s*([\d.,]+)/g)) {
      const stated = parseNumber(m[1]!.replace(/[.,]$/, ''))
      if (stated !== null && Math.abs(stated - tolerance) > 1e-9) {
        throw new Error(`stopwatchTask: ${name} states ±${m[1]} but the tolerance is ${tolerance}`)
      }
    }
  }
  if (mode !== 'set') {
    for (const text of [input.question, instruction]) {
      if (swTimeMentioned(text, time, (t, x) => meterNumberMentioned(t, x, 's'))) {
        throw new Error('stopwatchTask: the question must not give away the time')
      }
    }
  }
  const within = (got: number) => swWithin(got, time, tolerance)
  return {
    question: input.question,
    unit: 's',
    answerKind: 'decimal',
    solution: input.solution,
    explanation: input.explanation,
    ...(input.dedupeKey?.trim() ? { dedupeKey: input.dedupeKey.trim() } : {}),
    sampleAnswer: { kind: 'stopwatch', seconds: time, touched: true },
    interactive: {
      type: 'stopwatch',
      props: {
        mode,
        resolution,
        target: time,
        tolerance,
        instruction,
        ...(animation ? { animation } : {}),
      },
    },
    check: (answer: UserInput) => {
      if (answer.kind === 'stopwatch') return answer.touched && answer.seconds !== null && within(answer.seconds)
      if (answer.kind === 'value' && !measure) {
        const got = parseNumber(answer.value)
        return got !== null && within(got)
      }
      return false
    },
  }
}
