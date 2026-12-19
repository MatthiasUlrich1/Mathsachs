import { useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import type { UserInput } from '../curriculum/types'
import {
  defaultParentLabels,
  punnettAppendToken,
  punnettBackspace,
  punnettBuildModel,
  punnettCombine,
  punnettDisplayParts,
  punnettEditableSlots,
  punnettEvaluate,
  punnettGetSlot,
  punnettMaxChars,
  punnettNormalizeGamete,
  punnettPaletteTokens,
  punnettSetSlot,
  type PunnettAnswer,
  type PunnettEval,
  type PunnettMode,
  type PunnettModel,
  type PunnettSlot,
} from '../lib/punnettLogic'
import './Punnett.css'

type PunnettValue = Extract<UserInput, { kind: 'punnett' }>

export interface PunnettProps {
  /** Genotype of parent 1 (columns, top axis), e.g. "Aa", "AaBb", "XAXa". */
  parent1: string
  /** Genotype of parent 2 (rows, left axis). */
  parent2: string
  xLinked?: boolean
  /** `gametes` = only the axes, `grid` = axes given and cells to fill, `full` (default) = both. */
  mode?: PunnettMode
  /** Cells (row-major) shown filled and not asked. */
  givenCells?: number[]
  /** Names of the two parents (default "Elter 1" / "Elter 2", X-linked "Mutter" / "Vater"). */
  parentLabels?: [string, string]
  value: PunnettValue
  onChange: (value: UserInput) => void
  instruction?: string
  disabled?: boolean
  /** Feedback state after the answer was evaluated: marks every slot and shows the correct square (never in exams / worksheets). */
  showSolution?: boolean
}

export interface PunnettViewProps extends PunnettProps {
  /** Id of the slot the palette writes into ("c0", "r1", "g5"), `null` = the first empty slot. */
  activeId: string | null
  onActive: (id: string | null) => void
  /** Registers the input of a slot so Enter / arrows can move focus (optional, only the stateful wrapper uses it). */
  registerInput?: (id: string, el: HTMLInputElement | null) => void
  onNavigate?: (fromId: string, delta: number) => void
}

const PALETTE_LABEL = 'Eingabehilfe: Allele antippen oder ziehen'

/** Renders a canonical genotype / gamete with superscript alleles for X-linked notation. */
const Notation = ({ text, xLinked }: { text: string; xLinked: boolean }) => (
  <>
    {punnettDisplayParts(text, xLinked).map((p, i) => (p.sup ? <sup key={i}>{p.text}</sup> : <span key={i}>{p.text}</span>))}
  </>
)

const defaultInstruction = (mode: PunnettMode): string =>
  mode === 'gametes'
    ? 'Trage in die Felder ein, welche Keimzellen jeder Elter bildet. Jede Keimzelle bekommt ein Feld, auch wenn sich Keimzellen gleichen.'
    : mode === 'grid'
      ? 'Die Keimzellen sind gegeben. Trage in jedes Feld des Rasters den Genotyp des Nachkommen ein.'
      : 'Trage zuerst die Keimzellen an den Achsen ein, dann den Genotyp des Nachkommen in jedes Feld des Rasters.'

/**
 * Stateless view of the Punnett square (all behaviour comes in through props). The grid is plain HTML (CSS grid): every slot is a real
 * text input (keyboard, screen reader and touch keyboard work as usual; auto-capitalise is off because upper / lower case is the
 * point). The palette buttons write an allele into the active slot (tap) and can also be dragged onto a field (browser text drop).
 */
export function PunnettView({
  parent1,
  parent2,
  xLinked = false,
  mode = 'full',
  givenCells = [],
  parentLabels,
  value,
  onChange,
  instruction,
  disabled,
  showSolution,
  activeId,
  onActive,
  registerInput,
  onNavigate,
}: PunnettViewProps) {
  let model: PunnettModel
  try {
    model = punnettBuildModel(parent1, parent2, xLinked)
  } catch (e) {
    return (
      <div className="punnett" role="alert">
        Kreuzungsschema nicht darstellbar: {e instanceof Error ? e.message : String(e)}
      </div>
    )
  }
  const n = model.size
  const answer: PunnettAnswer = { cols: value.cols ?? [], rows: value.rows ?? [], cells: value.cells ?? [] }
  const labels = parentLabels ?? defaultParentLabels(model)
  const askAxes = mode !== 'grid'
  const askCells = mode !== 'gametes'
  const slots = punnettEditableSlots(model, mode, givenCells)
  const evalResult: PunnettEval | null = showSolution && disabled ? punnettEvaluate(model, mode, answer, givenCells) : null
  const tokens = punnettPaletteTokens(model)
  const set = (id: string, text: string) => onChange({ kind: 'punnett', ...punnettSetSlot(answer, id, text) })
  const maxFor = (slot: PunnettSlot) => punnettMaxChars(model, slot.kind === 'cell' ? 'genotype' : 'gamete')

  const targetSlot = (): PunnettSlot | undefined => {
    const active = slots.find((s) => s.id === activeId)
    if (active) return active
    return slots.find((s) => punnettGetSlot(answer, s.id).trim() === '') ?? slots[0]
  }
  const insert = (token: string) => {
    const s = targetSlot()
    if (!s) return
    onActive(s.id)
    set(s.id, punnettAppendToken(punnettGetSlot(answer, s.id), token, maxFor(s)))
  }
  const backspace = () => {
    const s = slots.find((x) => x.id === activeId)
    if (s) set(s.id, punnettBackspace(punnettGetSlot(answer, s.id)))
  }
  const clear = () => {
    const s = slots.find((x) => x.id === activeId)
    if (s) set(s.id, '')
  }

  const okOf = (slot: PunnettSlot): boolean | undefined =>
    !evalResult ? undefined : slot.kind === 'col' ? evalResult.colOk[slot.index] : slot.kind === 'row' ? evalResult.rowOk[slot.index] : evalResult.cellOk[slot.index]

  const keyNav = (id: string) => (e: KeyboardEvent<HTMLInputElement>) => {
    if (!onNavigate) return
    if (e.key === 'Enter' || e.key === 'ArrowDown') {
      e.preventDefault()
      onNavigate(id, 1)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      onNavigate(id, -1)
    }
  }

  const slotInput = (slot: PunnettSlot, label: string): ReactNode => {
    const ok = okOf(slot)
    const text = punnettGetSlot(answer, slot.id)
    return (
      <span className="punnett__slot" key={slot.id}>
        <input
          ref={(el) => registerInput?.(slot.id, el)}
          type="text"
          inputMode="text"
          autoCapitalize="off"
          autoCorrect="off"
          autoComplete="off"
          spellCheck={false}
          maxLength={maxFor(slot)}
          className={['punnett__input', activeId === slot.id ? 'punnett__input--active' : '', ok === true ? 'punnett__input--ok' : '', ok === false ? 'punnett__input--bad' : ''].filter(Boolean).join(' ')}
          data-testid={`punnett-${slot.id}`}
          aria-label={label}
          aria-invalid={ok === false ? true : undefined}
          value={text}
          disabled={disabled}
          onFocus={() => onActive(slot.id)}
          onChange={(e) => set(slot.id, e.target.value)}
          onKeyDown={keyNav(slot.id)}
        />
        {ok !== undefined && (
          <>
            <span className={`punnett__mark punnett__mark--${ok ? 'ok' : 'bad'}`} aria-hidden="true">
              {ok ? '✓' : '✗'}
            </span>
            <span className="visually-hidden">{ok ? 'richtig' : 'falsch'}</span>
          </>
        )}
      </span>
    )
  }

  const given = (text: string, label: string, key: string): ReactNode => (
    <span className="punnett__given" key={key} data-testid={`punnett-given-${key}`}>
      <span aria-hidden="true">
        <Notation text={text} xLinked={model.xLinked} />
      </span>
      <span className="visually-hidden">{`${label}: ${text}`}</span>
    </span>
  )

  const colLabel = (i: number) => `Keimzelle von ${labels[0]}, Spalte ${i + 1}`
  const rowLabel = (i: number) => `Keimzelle von ${labels[1]}, Zeile ${i + 1}`
  const cellLabel = (i: number) => `Genotyp des Nachkommen, Zeile ${Math.floor(i / n) + 1}, Spalte ${(i % n) + 1}`

  const axisSlot = (kind: 'col' | 'row', i: number): ReactNode => {
    const slot: PunnettSlot = { id: `${kind === 'col' ? 'c' : 'r'}${i}`, kind, index: i }
    return askAxes ? slotInput(slot, kind === 'col' ? colLabel(i) : rowLabel(i)) : given((kind === 'col' ? model.cols : model.rows)[i]!, kind === 'col' ? colLabel(i) : rowLabel(i), slot.id)
  }

  const cellNode = (i: number): ReactNode =>
    givenCells.includes(i) ? given(model.cells[i]!, cellLabel(i), `g${i}`) : slotInput({ id: `g${i}`, kind: 'cell', index: i }, cellLabel(i))

  // The correct square for the feedback state, built from the model (follows the learner's axis order if it is a valid permutation).
  const solutionCell = (r: number, c: number): string => {
    if (mode === 'grid') return model.cells[r * n + c]!
    const gc = punnettNormalizeGamete(answer.cols[c] ?? '', model)
    const gr = punnettNormalizeGamete(answer.rows[r] ?? '', model)
    return gc && gr && model.cols.includes(gc) && model.rows.includes(gr) ? punnettCombine(gc, gr, model.xLinked) : model.cells[r * n + c]!
  }

  const gridRows: ReactNode[] = []
  if (askCells) {
    const head: ReactNode[] = [<span key="corner" className="punnett__corner" aria-hidden="true" />]
    for (let c = 0; c < n; c++) head.push(axisSlot('col', c))
    gridRows.push(
      <div className="punnett__row" key="head">
        {head}
      </div>,
    )
    for (let r = 0; r < n; r++) {
      const row: ReactNode[] = [axisSlot('row', r)]
      for (let c = 0; c < n; c++) row.push(cellNode(r * n + c))
      gridRows.push(
        <div className="punnett__row" key={`r${r}`}>
          {row}
        </div>,
      )
    }
  }

  return (
    <div className="punnett" data-testid="punnett">
      <p className="punnett__instruction">{instruction ?? defaultInstruction(mode)}</p>
      <ul className="punnett__parents" aria-label="Eltern">
        <li>
          {labels[0]} (oben): <strong><Notation text={model.genotype1} xLinked={model.xLinked} /></strong>
        </li>
        <li>
          {labels[1]} (links): <strong><Notation text={model.genotype2} xLinked={model.xLinked} /></strong>
        </li>
      </ul>
      <div
        className={`punnett__square punnett__square--${n}`}
        role="group"
        aria-label={askCells ? `Kreuzungsschema ${n} mal ${n}` : 'Keimzellen der Eltern'}
        style={{ ['--punnett-n' as string]: n }}
      >
        {askCells ? (
          gridRows
        ) : (
          <>
            <div className="punnett__axis">
              <span className="punnett__axis-name">{labels[0]}</span>
              {Array.from({ length: n }, (_, c) => axisSlot('col', c))}
            </div>
            <div className="punnett__axis">
              <span className="punnett__axis-name">{labels[1]}</span>
              {Array.from({ length: n }, (_, r) => axisSlot('row', r))}
            </div>
          </>
        )}
      </div>
      {!disabled && (
        <div className="punnett__palette" role="group" aria-label={PALETTE_LABEL}>
          {tokens.map((t) => (
            <button
              key={t}
              type="button"
              className="punnett__chip"
              draggable
              data-testid={`punnett-chip-${t}`}
              aria-label={`${model.xLinked ? t.replace('X', 'X mit Allel ') : 'Allel ' + t} einfügen`}
              onMouseDown={(e) => e.preventDefault()}
              onDragStart={(e) => e.dataTransfer?.setData('text/plain', t)}
              onClick={() => insert(t)}
            >
              <Notation text={t} xLinked={model.xLinked} />
            </button>
          ))}
          <button type="button" className="punnett__chip punnett__chip--tool" data-testid="punnett-backspace" aria-label="Letztes Zeichen im aktiven Feld löschen" onMouseDown={(e) => e.preventDefault()} onClick={backspace}>
            ⌫
          </button>
          <button type="button" className="punnett__chip punnett__chip--tool" data-testid="punnett-clear" aria-label="Aktives Feld leeren" onMouseDown={(e) => e.preventDefault()} onClick={clear}>
            Leeren
          </button>
        </div>
      )}
      {evalResult && (
        <div className="punnett__solution" data-testid="punnett-solution">
          <p className="punnett__solution-title">Richtig wäre:</p>
          {askAxes && (
            <p className="punnett__solution-line">
              Keimzellen {labels[0]}: {model.cols.map((g, i) => <span key={i} className="punnett__solution-item"><Notation text={g} xLinked={model.xLinked} /></span>)}
              {' · '}
              {labels[1]}: {model.rows.map((g, i) => <span key={i} className="punnett__solution-item"><Notation text={g} xLinked={model.xLinked} /></span>)}
            </p>
          )}
          {askCells && (
            <div className="punnett__square punnett__square--solution" role="group" aria-label="Richtiges Kreuzungsschema" style={{ ['--punnett-n' as string]: n }}>
              <div className="punnett__row">
                <span className="punnett__corner" aria-hidden="true" />
                {model.cols.map((g, c) => (
                  <span key={c} className="punnett__given"><Notation text={g} xLinked={model.xLinked} /></span>
                ))}
              </div>
              {model.rows.map((g, r) => (
                <div className="punnett__row" key={r}>
                  <span className="punnett__given"><Notation text={g} xLinked={model.xLinked} /></span>
                  {model.cols.map((_, c) => (
                    <span key={c} className="punnett__given punnett__given--solution"><Notation text={solutionCell(r, c)} xLinked={model.xLinked} /></span>
                  ))}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

/** Stateful wrapper: remembers the active slot and moves focus on Enter / arrow keys (only on those key presses, never on typing). */
export function Punnett(props: PunnettProps) {
  const [activeId, setActiveId] = useState<string | null>(null)
  const inputs = useRef(new Map<string, HTMLInputElement>())
  const order = useMemo(() => {
    try {
      const m = punnettBuildModel(props.parent1, props.parent2, props.xLinked ?? false)
      return punnettEditableSlots(m, props.mode ?? 'full', props.givenCells ?? []).map((s) => s.id)
    } catch {
      return []
    }
  }, [props.parent1, props.parent2, props.xLinked, props.mode, props.givenCells])
  return (
    <PunnettView
      {...props}
      activeId={activeId}
      onActive={setActiveId}
      registerInput={(id, el) => {
        if (el) inputs.current.set(id, el)
        else inputs.current.delete(id)
      }}
      onNavigate={(from, delta) => {
        const at = order.indexOf(from)
        const next = order[at + delta]
        if (next) inputs.current.get(next)?.focus()
      }}
    />
  )
}
