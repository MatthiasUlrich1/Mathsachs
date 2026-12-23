import type { Task, UserInput } from '../curriculum/types'
import { bcTouched } from '../lib/barChartLogic'
import { cdTouched } from '../lib/curveDrawLogic'
import { fwTouched } from '../lib/foodWebLogic'
import { tlTouched } from '../lib/timelineLogic'
import { saTouched } from '../lib/sourceAnalysisLogic'
import { hmTouched } from '../lib/historyMapLogic'
import { csTouched } from '../lib/constitutionLogic'
import { ckTouched } from '../lib/clockLogic'
import { symTouched } from '../lib/symmetryDrawLogic'
import { pcTouched } from '../lib/pieChartLogic'
import { treeAnyInput } from '../lib/treeDiagramLogic'
import { punnettTouched } from '../lib/punnettLogic'
import { pedigreeTouched } from '../lib/pedigreeLogic'
import { idkTouched } from '../lib/idKeyLogic'
import { micTouched } from '../lib/microscopeLogic'
import { seqTouched } from '../lib/sequenceLogic'

/** True when the learner has entered something beyond the blank widget state. */
export function examAnswerAttempted(_task: Task, input: UserInput): boolean {
  switch (input.kind) {
    case 'value':
      return input.value.trim().length > 0
    case 'fraction':
      return input.num.trim().length > 0 || input.den.trim().length > 0
    case 'choicePick':
      return input.choice.trim().length > 0
    case 'multiSelect':
      return input.selected.length > 0
    case 'coordinateClick':
      return (
        Number.isFinite(input.x) && Number.isFinite(input.y)
      ) || (input.points?.length ?? 0) > 0
    case 'coordinateDraw':
    case 'constructionSteps':
      // Given (fixed) points do not count as an attempt.
      return input.scene.objects.some((o) => !(o.kind === 'point' && o.fixed))
    case 'digitGrid': {
      const cells = input.answerRows?.flat() ?? input.digits
      return cells.some((d) => String(d).trim().length > 0)
    }
    case 'dragDropSort':
      return input.order.length > 0
    case 'dragDropSlots':
      return (
        input.slots.some((s) => s !== null) ||
        Boolean(input.result && input.result.trim().length > 0)
      )
    case 'imageLabelSlots':
      return input.slots.some((s) => s !== null)
    case 'equationSteps':
      return input.ops.length > 0
    case 'pairMatch':
      return Object.values(input.links).some((v) => Boolean(v && v.trim()))
    case 'clozeMulti':
      return input.blanks.some((b) => b.trim().length > 0)
    case 'iconBelong':
      return input.choice.trim().length > 0
    case 'flashcardFlip':
      return input.flipped && input.answer.trim().length > 0
    case 'angleProtractor':
      // Start position must not score: only a moved/typed instrument counts.
      return input.touched && input.degrees !== null
    case 'rulerMeasure':
      return input.touched && input.length !== null
    case 'meterRead':
      // The resting/start needle alone is not an attempt.
      return input.touched && input.value !== null
    case 'stopwatch':
      // Untouched, reset or still running watches are not an attempt.
      return input.touched && input.seconds !== null
    case 'rayDiagram':
      // Resting handles (hit points) and an unplaced marker are not an attempt.
      return input.ends.some((e) => e !== null) || input.point !== null
    case 'circuitBuild':
      // An empty board is not an attempt; switch positions alone cannot exist without a placed part.
      return input.tiles.length > 0
    case 'fractionModel':
      // Only coloured parts count; the start number of parts alone is not an attempt.
      return input.shaded.length > 0
    case 'fractionWall':
      return input.selected.length > 0
    case 'divideTool':
      // Only handed-out parts count; the stepper alone is not an attempt.
      return input.assignment.some((v) => v !== null)
    case 'ratioBar':
      // Untouched = no coloured field and no typed amount (the split bar itself is given).
      return input.parts.some((v) => v !== null) || (input.amounts ?? []).some((s) => s.trim() !== '')
    case 'numberLineMulti':
      // Untouched = no label placed on the line (labels in the tray are not an answer).
      return Object.keys(input.positions ?? {}).length > 0
    case 'treeDiagram':
      // Untouched = every field empty.
      return treeAnyInput(input.branches, input.leaves)
    case 'symmetryDraw':
      // Untouched = no cell coloured.
      return symTouched(input.cells)
    case 'clock':
      // Untouched = no hand moved (12:00 at the start is not an answer).
      return ckTouched(input)
    case 'pieChart':
      // Untouched = no boundary moved (the equal start shares are not an answer).
      return pcTouched(input.percents)
    case 'barChart':
      // Untouched = no bar moved (bars at their start height are not an answer).
      return bcTouched(input.values)
    case 'foodWeb':
      // Untouched = no arrow drawn and no role assigned (the cards and fixed arrows are not an answer).
      return fwTouched(input)
    case 'timeline':
      // Untouched = no card placed, no end set, nothing typed.
      return tlTouched(input)
    case 'historyMap':
      // Untouched = nothing marked, coloured or laid.
      return hmTouched(input)
    case 'constitution':
      // Untouched = no box filled, no arrow drawn, nothing assigned or marked.
      return csTouched(input)
    case 'sourceAnalysis':
      // Untouched = nothing marked and no meaning assigned.
      return saTouched(input)
    case 'curveDraw':
      // Untouched = nothing drawn (an empty curve is not an answer).
      return cdTouched(input.curve)
    case 'punnett':
      // Untouched = every gamete and genotype field empty.
      return punnettTouched(input)
    case 'pedigree':
      // Untouched = no mode chosen, nothing marked, no genotype selected.
      return pedigreeTouched(input)
    case 'idKey':
      // Untouched = nothing walked, picked or placed.
      return idkTouched(input)
    case 'microscope':
      // Untouched = no name placed, no lens chosen, nothing typed, knobs never moved.
      return micTouched(input)
    case 'sequence':
      // Untouched = no box filled, no base marked, no type or consequence chosen.
      return seqTouched(input)
    case 'numberLine':
    case 'paramSlider':
      // Defaults look "filled" — only score when the caller locks the task (leave/submit).
      return false
    default:
      return false
  }
}

export function examTaskEarned(
  task: Task,
  input: UserInput,
  punkte: number,
  opts?: { requireAttempt?: boolean },
): number {
  if (opts?.requireAttempt !== false && !examAnswerAttempted(task, input)) return 0
  return task.check(input) ? punkte : 0
}
