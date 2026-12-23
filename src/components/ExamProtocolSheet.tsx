import type { Task, UserInput } from '../curriculum/types'
import type { ResolvedExamTask } from '../exam/examCode'
import { bcFormatNumber, bcTouched } from '../lib/barChartLogic'
import { ckFormatTime, ckTouched } from '../lib/clockLogic'
import { cdCurveSummary } from '../lib/curveDrawLogic'
import { fwSummary } from '../lib/foodWebLogic'
import { tlSummary, type TlAxis, type TlCard } from '../lib/timelineLogic'
import { saSummary, type SaView } from '../lib/sourceAnalysisLogic'
import { hmSummary, type HmView } from '../lib/historyMapLogic'
import { csSummary, type CsView } from '../lib/constitutionLogic'
import { symCountText, symTouched } from '../lib/symmetryDrawLogic'
import { pcTouched } from '../lib/pieChartLogic'
import { treePathLabel, type TreeLevel } from '../lib/treeDiagramLogic'
import { punnettSummary } from '../lib/punnettLogic'
import { pedigreeSummary } from '../lib/pedigreeLogic'
import { idkSummary, type IdkCouplet } from '../lib/idKeyLogic'
import { micSummary, type MicChip, type MicMode } from '../lib/microscopeLogic'
import { seqSummary, type SeqMode } from '../lib/sequenceLogic'

export interface ExamTaskResult {
  resolved: ResolvedExamTask
  answer: UserInput
  correct: boolean
  earned: number
}

/** Display text of a number-line label (falls back to the id when the task is not known). */
const numberLineMultiLabel = (task: Task | undefined, id: string): string => {
  const items = task?.interactive?.type === 'numberLineMulti' ? (task.interactive.props.items as Array<{ id: string; label: string }> | undefined) : undefined
  return items?.find((i) => i.id === id)?.label ?? id
}

/** Render a learner's answer for the evaluation / protocol table. */
export const formatExamAnswer = (input: UserInput, task?: Task): string => {
  if (input.kind === 'fraction') {
    const num = input.num.trim()
    const den = input.den.trim()
    return num || den ? `${num || '?'}/${den || '?'}` : '—'
  }
  if (input.kind === 'numberLine') {
    return input.value.toString()
  }
  if (input.kind === 'dragDropSort') {
    return input.order.join(', ')
  }
  if (input.kind === 'dragDropSlots') {
    const slots = input.slots.map((s) => (s === null ? '—' : String(s))).join(' | ')
    return input.result != null && input.result.trim()
      ? `${slots} → ${input.result.trim()}`
      : slots
  }
  if (input.kind === 'imageLabelSlots') {
    return input.slots.map((s) => (s === null ? '—' : String(s))).join(' | ')
  }
  if (input.kind === 'digitGrid') {
    if (input.answerRows && input.answerRows.length > 0) {
      const parts = input.answerRows
        .map((row) => row.join('').replace(/\D/g, ''))
        .filter(Boolean)
      return parts.length ? parts.join(' | ') : '—'
    }
    const joined = input.digits.join('').replace(/\D/g, '')
    return joined || '—'
  }
  if (input.kind === 'choicePick') {
    return input.choice.trim() || '—'
  }
  if (input.kind === 'multiSelect') {
    return input.selected.length ? input.selected.join(', ') : '—'
  }
  if (input.kind === 'coordinateClick') {
    if (input.points && input.points.length > 0) {
      return input.points.map((p) => `(${p.x}|${p.y})`).join(', ')
    }
    if (!Number.isFinite(input.x) || !Number.isFinite(input.y)) return '—'
    return `(${input.x}|${input.y})`
  }
  if (input.kind === 'coordinateDraw' || input.kind === 'constructionSteps') {
    const n = input.scene.objects.filter((o) => !(o.kind === 'point' && o.fixed)).length
    return n ? `${n} Objekt${n === 1 ? '' : 'e'}` : '—'
  }
  if (input.kind === 'paramSlider') {
    const parts = Object.entries(input.values).map(([k, v]) => `${k}=${v}`)
    return parts.length ? parts.join(', ') : '—'
  }
  if (input.kind === 'angleProtractor') {
    return input.touched && input.degrees !== null ? `${input.degrees}°` : '—'
  }
  if (input.kind === 'rulerMeasure') {
    return input.touched && input.length !== null ? `${String(input.length).replace('.', ',')} cm` : '—'
  }
  if (input.kind === 'meterRead') {
    const unit = task?.unit ? ' ' + task.unit : ''
    return input.touched && input.value !== null ? String(input.value).replace('.', ',') + unit : '—'
  }
  if (input.kind === 'stopwatch') {
    return input.touched && input.seconds !== null ? String(input.seconds).replace('.', ',') + ' s' : '—'
  }
  if (input.kind === 'rayDiagram') {
    const fmtP = (p: { x: number; y: number }) => `(${p.x}|${p.y})`.replace(/-/g, '−')
    if (input.point) return `Bildpunkt ${fmtP(input.point)}`
    const set = input.ends.map((e, i) => (e ? `Strahl ${i + 1}: ${fmtP(e)}` : null)).filter(Boolean)
    return set.length ? set.join(', ') : '—'
  }
  if (input.kind === 'circuitBuild') {
    if (input.tiles.length === 0) return '—'
    const labelOf = (id: string) => {
      const item = (task?.interactive?.props.stock as Array<{ id: string; label?: string }> | undefined)?.find((s) => s.id === id)
      return item?.label ?? id
    }
    return `${input.tiles.length} Bauteile: ${input.tiles.map((t) => `${labelOf(t.id)} (${t.col + 1}|${t.row + 1}, ${t.rot * 90}°)`).join(', ')}`
  }
  if (input.kind === 'fractionModel') {
    return input.shaded.length > 0 ? `${input.shaded.length}/${input.den}` : '—'
  }
  if (input.kind === 'fractionWall') {
    return input.selected.length > 0 ? input.selected.map((s) => `${s.count}/${s.row}`).join(', ') : '—'
  }
  if (input.kind === 'divideTool') {
    const given = input.assignment.filter((v) => v !== null).length
    return given > 0 ? `${input.partsPerWhole} Teile pro Ganzes, ${given} von ${input.assignment.length} Teilen verteilt` : '—'
  }
  if (input.kind === 'ratioBar') {
    const [aText, bText] = input.amounts ?? ['', '']
    if (aText.trim() || bText.trim()) return `A: ${aText.trim() || '—'}, B: ${bText.trim() || '—'}`
    const a = input.parts.filter((v) => v === 'A').length
    const b = input.parts.filter((v) => v === 'B').length
    return a + b > 0 ? `Felder A: ${a}, Felder B: ${b}` : '—'
  }
  if (input.kind === 'numberLineMulti') {
    const placed = Object.entries(input.positions ?? {})
    return placed.length ? placed.map(([id, p]) => `${numberLineMultiLabel(task, id)}: ${String(p).replace('.', ',')}`).join('; ') : '—'
  }
  if (input.kind === 'treeDiagram') {
    const levels = task?.interactive?.type === 'treeDiagram' ? (task.interactive.props.levels as TreeLevel[] | undefined) : undefined
    const name = (id: string) => (levels ? treePathLabel(levels, id) : id)
    const rows = [
      ...Object.entries(input.branches ?? {}).filter(([, v]) => v.trim()).map(([id, v]) => `Zweig ${name(id)}: ${v.trim()}`),
      ...Object.entries(input.leaves ?? {}).filter(([, v]) => v.trim()).map(([id, v]) => `Pfad ${name(id)}: ${v.trim()}`),
    ]
    return rows.length ? rows.join('; ') : '—'
  }
  if (input.kind === 'barChart') {
    const cats = task?.interactive?.type === 'barChart' ? (task.interactive.props.categories as string[] | undefined) : undefined
    // Untouched bars of a chart that was started count as 0.
    return bcTouched(input.values) ? input.values.map((v, i) => `${cats?.[i] ?? `Balken ${i + 1}`}: ${bcFormatNumber(v ?? 0)}`).join('; ') : '—'
  }
  if (input.kind === 'foodWeb') {
    const nodes = task?.interactive?.type === 'foodWeb' ? (task.interactive.props.nodes as Array<{ id: string; label: string }> | undefined) : undefined
    return fwSummary(input, Object.fromEntries((nodes ?? []).map((n) => [n.id, n.label])))
  }
  if (input.kind === 'timeline') {
    const cards = task?.interactive?.type === 'timeline' ? (task.interactive.props.cards as TlCard[] | undefined) : undefined
    const axis = task?.interactive?.type === 'timeline' ? (task.interactive.props.axis as TlAxis | undefined) : undefined
    return tlSummary(input, cards ?? [], axis)
  }
  if (input.kind === 'historyMap') {
    return hmSummary(input, task?.interactive?.type === 'historyMap' ? (task.interactive.props as unknown as HmView) : undefined)
  }
  if (input.kind === 'constitution') {
    return csSummary(input, task?.interactive?.type === 'constitution' ? (task.interactive.props as unknown as CsView) : undefined)
  }
  if (input.kind === 'sourceAnalysis') {
    return saSummary(input, task?.interactive?.type === 'sourceAnalysis' ? (task.interactive.props as unknown as SaView) : undefined)
  }
  if (input.kind === 'curveDraw') {
    return cdCurveSummary(input.curve, input.mode, input.anchors?.length ?? 0)
  }
  if (input.kind === 'punnett') {
    return punnettSummary(input)
  }
  if (input.kind === 'pedigree') {
    return pedigreeSummary(input)
  }
  if (input.kind === 'idKey') {
    const props = task?.interactive?.type === 'idKey' ? task.interactive.props : undefined
    return idkSummary(input, {
      couplets: (props?.couplets as IdkCouplet[] | undefined) ?? [],
      taxa: (props?.taxa as Array<{ id: string; label: string }> | undefined) ?? [],
    })
  }
  if (input.kind === 'microscope') {
    const props = task?.interactive?.type === 'microscope' ? task.interactive.props : undefined
    return micSummary(input, {
      mode: props?.mode as MicMode | undefined,
      partIds: props?.partIds as string[] | undefined,
      chips: props?.chips as MicChip[] | undefined,
    })
  }
  if (input.kind === 'sequence') {
    const props = task?.interactive?.type === 'sequence' ? task.interactive.props : undefined
    return seqSummary(input, { mode: props?.mode as SeqMode | undefined })
  }
  if (input.kind === 'symmetryDraw') {
    return symTouched(input.cells) ? symCountText(input.cells.length) : '—'
  }
  if (input.kind === 'clock') {
    return ckTouched(input) ? `${ckFormatTime(input)} Uhr` : '—'
  }
  if (input.kind === 'pieChart') {
    if (!pcTouched(input.percents)) return '—'
    const cats = task?.interactive?.type === 'pieChart' ? (task.interactive.props.categories as string[] | undefined) : undefined
    return (input.percents ?? []).map((p, i) => `${cats?.[i] ?? `Sektor ${i + 1}`}: ${p} %`).join('; ')
  }
  if (input.kind === 'equationSteps') {
    return input.ops.length ? input.ops.join(' → ') : '—'
  }
  if (input.kind === 'pairMatch') {
    const parts = Object.entries(input.links)
      .filter(([, r]) => r)
      .map(([l, r]) => `${l}→${r}`)
    return parts.length ? parts.join('; ') : '—'
  }
  if (input.kind === 'clozeMulti') {
    return input.blanks.some((b) => b.trim())
      ? input.blanks.map((b) => b.trim() || '…').join(' | ')
      : '—'
  }
  if (input.kind === 'iconBelong') {
    return input.choice.trim() || '—'
  }
  if (input.kind === 'flashcardFlip') {
    if (!input.flipped) return '(nicht umgedreht)'
    return input.answer.trim() || '—'
  }
  return input.value.trim() || '—'
}

interface Props {
  user: string
  title: string
  results: ExamTaskResult[]
  totalPoints: number
  printedAt: string
}

/**
 * Printable Klausur evaluation (points + per-task outcome).
 * Shown only when printing — see `.exam-protocol-print` in App.css.
 */
export function ExamProtocolSheet({
  user,
  title,
  results,
  totalPoints,
  printedAt,
}: Props) {
  const earned = results.reduce((s, r) => s + r.earned, 0)
  const correctCount = results.filter((r) => r.correct).length
  const pct = totalPoints > 0 ? Math.round((earned / totalPoints) * 100) : 0

  return (
    <article className="sheet exam-protocol-print" aria-label="Klausurprotokoll">
      <header className="sheet__head">
        <h1>TaskTrophy — Klausurprotokoll</h1>
        <p>
          Schüler/in: <strong>{user}</strong> · Klausur: <strong>{title}</strong> ·
          erstellt am {printedAt}
        </p>
      </header>

      <div className="protocol-summary">
        <div className="protocol-summary__item">
          <span className="big">
            {earned}/{totalPoints}
          </span>
          <span className="muted small">Punkte</span>
        </div>
        <div className="protocol-summary__item">
          <span className="big">{pct}%</span>
          <span className="muted small">Erreicht</span>
        </div>
        <div className="protocol-summary__item">
          <span className="big">
            {correctCount}/{results.length}
          </span>
          <span className="muted small">richtige Aufgaben</span>
        </div>
      </div>

      <section className="protocol-area">
        <h3>Auswertung je Aufgabe</h3>
        <table className="protocol-table">
          <thead>
            <tr>
              <th>Nr.</th>
              <th>Thema</th>
              <th>Aufgabe</th>
              <th>Antwort</th>
              <th>Ergebnis</th>
              <th>Punkte</th>
            </tr>
          </thead>
          <tbody>
            {results.map((r, i) => (
              <tr key={i}>
                <td>{i + 1}</td>
                <td>{r.resolved.topicTitle || '—'}</td>
                <td>{r.resolved.task.question}</td>
                <td>
                  {formatExamAnswer(r.answer, r.resolved.task)}
                  {r.resolved.task.unit ? ` ${r.resolved.task.unit}` : ''}
                  {!r.correct
                    ? ` (richtig: ${r.resolved.task.solution}${
                        r.resolved.task.unit ? ` ${r.resolved.task.unit}` : ''
                      })`
                    : ''}
                </td>
                <td>{r.correct ? 'richtig' : 'falsch'}</td>
                <td>
                  {r.earned}/{r.resolved.punkte}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </article>
  )
}
