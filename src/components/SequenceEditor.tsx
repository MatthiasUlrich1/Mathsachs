import { useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import type { UserInput } from '../curriculum/types'
import {
  SEQ_AA_CHOICES,
  SEQ_EFFECTS,
  SEQ_TYPES,
  SEQ_START_CODON,
  SEQ_STOP_CODONS,
  seqAdvance,
  seqBasesOf,
  seqBoxCount,
  seqCodeTable,
  seqCodons,
  seqEmptyInput,
  seqEvaluate,
  seqFeedback,
  seqFirstEmpty,
  seqKeyValue,
  seqNormalize,
  seqPickEffect,
  seqPickType,
  seqProteinText,
  seqSetCell,
  seqToggleMark,
  seqTouched,
  seqAminoName,
  type SeqAlphabet,
  type SeqAsk,
  type SeqGiven,
  type SeqInput,
  type SeqMode,
  type SeqOrientation,
  type SeqReference,
  type SeqSpec,
} from '../lib/sequenceLogic'
import { SUN_VIEW, sunSectors } from '../lib/sequenceGeometry'
import { SVG_COLOR } from '../lib/svgTokens'
import './SequenceEditor.css'

type SeqValue = Extract<UserInput, { kind: 'sequence' }>

export interface SequenceEditorProps {
  mode?: SeqMode
  /** The shown sequence: complement / transcribe the DNA strand, translate the mRNA, mutate the original. */
  sequence: string
  /** mutate: alphabet of the shown sequences. */
  alphabet?: SeqAlphabet
  orientation?: SeqOrientation
  given?: SeqGiven
  /** mutate: the mutated sequence. */
  mutated?: string
  ask?: SeqAsk[]
  showProteins?: boolean
  reference?: SeqReference
  /** mutate without the question for the position: the changed bases are marked from the start. */
  highlight?: { orig: number[]; mut: number[] }
  value: SeqValue
  onChange: (value: UserInput) => void
  instruction?: string
  disabled?: boolean
  /** After checking only: the full spec for marks, the right values and the feedback. */
  evalSpec?: SeqSpec
}

interface Ui {
  active: number | null
  ref: 'none' | 'sun' | 'table'
}

const RING_LABELS = ['1. Base', '2. Base', '3. Base', 'Aminosäure']

/** Code sun: four rings (1st, 2nd, 3rd base, amino acid), read from the inside out. Reference only, not interactive. */
export const CodeSun = ({ alphabet }: { alphabet: SeqAlphabet }) => {
  const sectors = sunSectors(alphabet)
  const stops = SEQ_STOP_CODONS.map((c) => (alphabet === 'dna' ? c.replace(/U/g, 'T') : c)).join(', ')
  const start = alphabet === 'dna' ? SEQ_START_CODON.replace(/U/g, 'T') : SEQ_START_CODON
  return (
    <figure className="seq__sun-fig">
      <svg
        className="seq__sun"
        viewBox={`0 0 ${SUN_VIEW} ${SUN_VIEW}`}
        role="img"
        aria-label={`Codesonne des genetischen Codes. Von innen nach außen: erste, zweite und dritte Base des Codons, dann die Aminosäure. Startcodon ${start}, Stoppcodons ${stops}. Dieselben Angaben stehen in der Codetabelle.`}
        data-testid="seq-sun"
      >
        {sectors.map((s, i) => (
          <g key={i} data-ring={s.ring} data-kind={s.kind}>
            <path
              d={s.path}
              className={`seq__sector seq__sector--${s.kind}`}
              fill={s.ring === 3 ? SVG_COLOR.surface : SVG_COLOR.paper}
              stroke={SVG_COLOR.ink}
              strokeWidth={s.ring === 3 ? 0.6 : 1}
            >
              {s.ring === 3 && (
                <title>
                  {s.codon}: {s.text}
                </title>
              )}
            </path>
            <text
              transform={`translate(${s.x} ${s.y}) rotate(${s.rotate})`}
              textAnchor="middle"
              dy={s.font * 0.35}
              fontSize={s.font}
              fontWeight={s.ring === 3 && s.kind === 'plain' ? 400 : 700}
              fill={SVG_COLOR.ink}
              pointerEvents="none"
            >
              {s.text}
            </text>
          </g>
        ))}
      </svg>
      <figcaption className="seq__sun-cap">
        Von innen nach außen lesen: {RING_LABELS.slice(0, 3).join(', ')}, dann die Aminosäure. Startcodon {start} (Met, gelb), Stoppcodons {stops} (Stop, rot getönt).
      </figcaption>
    </figure>
  )
}

/** The code table (same content as the sun): rows = first base, columns = second base, lines = third base. */
export const CodeTable = ({ alphabet }: { alphabet: SeqAlphabet }) => {
  const rows = seqCodeTable(alphabet)
  return (
    <div className="seq__table-wrap" data-testid="seq-table">
      <table className="seq__table">
        <caption>Codetabelle: Codon und Aminosäure ({alphabet === 'dna' ? 'mit T geschrieben' : 'mRNA'})</caption>
        <thead>
          <tr>
            <th scope="col">1. / 2. Base</th>
            {rows[0]!.cells.map((c) => (
              <th key={c.second} scope="col" aria-label={`2. Base ${c.second}`}>
                {c.second}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.first}>
              <th scope="row" aria-label={`1. Base ${r.first}`}>
                {r.first}
              </th>
              {r.cells.map((c) => (
                <td key={c.second}>
                  {c.codons.map((k) => (
                    <span key={k.codon} className={`seq__codon${k.aa === 'Stop' ? ' is-stop' : k.aa === 'Met' ? ' is-start' : ''}`}>
                      {k.codon} {k.aa}
                    </span>
                  ))}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

interface RowDef {
  id: string
  label: string
  /** Left / right end of the strand (5' / 3'); '' keeps the space. */
  ends: [string, string]
  /** Content of one group of boxes covering the indices [from, to). */
  content: (group: number, from: number, to: number) => ReactNode
  /** Extra class of the row. */
  cls?: string
}

const groupRanges = (count: number, per: number): Array<[number, number]> => {
  const out: Array<[number, number]> = []
  for (let i = 0; i < count; i += per) out.push([i, Math.min(count, i + per)])
  return out
}

const Strand = ({ label, count, rows }: { label: string; count: number; rows: RowDef[] }) => {
  const groups = groupRanges(count, 3)
  return (
    <div className="seq__strand" role="group" aria-label={label}>
      {groups.map(([from, to], g) => (
        <div key={g} className="seq__group" role="group" aria-label={`Basen ${from + 1} bis ${to}`}>
          {rows.map((r) => (
            <div key={r.id} className={`seq__row${r.cls ? ` ${r.cls}` : ''}`}>
              {g === 0 && <span className="seq__tag" aria-label={r.ends[0] ? `${r.ends[0]}-Ende` : undefined}>{r.ends[0]}</span>}
              {r.content(g, from, to)}
              {g === groups.length - 1 && <span className="seq__tag" aria-label={r.ends[1] ? `${r.ends[1]}-Ende` : undefined}>{r.ends[1]}</span>}
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}

/**
 * Sequence editor: base pairing (complement), transcription, translation with code sun / table and mutations.
 * Fill modes: a row of boxes per strand in groups of three (long sequences wrap); input by base chips (A, T/U, G, C), the keyboard or amino
 * acid chips. Mutate: tap the changed base, choose the type and the consequence. State transitions live in `sequenceLogic` (pure, tested).
 * Plain buttons, no pointer dragging.
 */
export const SequenceEditor: React.FC<SequenceEditorProps> = ({
  mode = 'complement',
  sequence,
  alphabet,
  orientation = 'aligned',
  given = 'template',
  mutated = '',
  ask = ['position', 'type', 'effect'],
  showProteins = false,
  reference = 'both',
  highlight,
  value,
  onChange,
  instruction,
  disabled = false,
  evalSpec,
}) => {
  const [ui, setUi] = useState<Ui>({ active: null, ref: 'none' })
  const [message, setMessage] = useState('')
  const cellRefs = useRef<Array<HTMLButtonElement | null>>([])
  const mutRefs = useRef<Record<string, HTMLButtonElement | null>>({})
  const editable = !disabled
  const input = seqNormalize(value)
  const touched = seqTouched(input)
  const seqAlphabet: SeqAlphabet = mode === 'mutate' ? (alphabet ?? 'rna') : mode === 'translate' ? 'rna' : 'dna'
  const count = seqBoxCount({ mode, sequence })
  const fb = disabled && evalSpec ? { ev: seqEvaluate(evalSpec, input), messages: seqFeedback(evalSpec, input) } : null

  const push = (next: SeqInput) => onChange({ kind: 'sequence', ...next })
  const reset = () => {
    if (!editable || !touched) return
    setUi({ ...ui, active: null })
    setMessage('Alles zurückgesetzt.')
    push(seqEmptyInput())
  }
  const focusCell = (i: number) => cellRefs.current[i]?.focus()

  // ----- fill modes -------------------------------------------------------
  const setCellValue = (index: number, v: string) => {
    const next = seqSetCell(input, index, v, count)
    const to = seqAdvance(next, index, count)
    setUi({ ...ui, active: to })
    if (next !== input) push(next)
    return to
  }
  const putFromChip = (v: string) => {
    if (!editable) return
    const at = ui.active ?? seqFirstEmpty(input, count)
    if (at === null) return
    setMessage(`Feld ${at + 1}: ${v}.`)
    setCellValue(at, v)
  }
  const clearActive = () => {
    if (!editable) return
    const at = ui.active
    if (at === null) return
    setMessage(`Feld ${at + 1} geleert.`)
    const next = seqSetCell(input, at, '', count)
    if (next !== input) push(next)
  }
  const onCellKey = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (!editable || e.ctrlKey || e.metaKey || e.altKey) return
    const move = (to: number) => {
      const t = Math.max(0, Math.min(count - 1, to))
      e.preventDefault()
      setUi({ ...ui, active: t })
      focusCell(t)
    }
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') return move(index + 1)
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') return move(index - 1)
    if (e.key === 'Home') return move(0)
    if (e.key === 'End') return move(count - 1)
    if (e.key === 'Backspace' || e.key === 'Delete') {
      e.preventDefault()
      const filled = (input.cells[index] ?? '') !== ''
      const next = seqSetCell(input, index, '', count)
      if (next !== input) push(next)
      if (e.key === 'Backspace' && !filled && index > 0) {
        setUi({ ...ui, active: index - 1 })
        focusCell(index - 1)
      } else setUi({ ...ui, active: index })
      return
    }
    const r = seqKeyValue(mode, e.key)
    if (!r) return
    e.preventDefault()
    if ('message' in r) {
      setMessage(r.message)
      return
    }
    setMessage(`Feld ${index + 1}: ${r.value}.`)
    const to = setCellValue(index, r.value)
    focusCell(to)
  }

  const startIndex = ui.active ?? Math.max(0, input.cells.findIndex((c) => c === ''))
  const cellStatus = (i: number): 'right' | 'wrong' | null => (fb ? (fb.ev.parts[i] ? 'right' : 'wrong') : null)
  const answerCell = (i: number, label: string) => {
    const v = input.cells[i] ?? ''
    const st = cellStatus(i)
    return (
      <button
        key={i}
        type="button"
        ref={(el) => {
          cellRefs.current[i] = el
        }}
        data-testid="seq-cell"
        data-index={i}
        data-mark={st ?? undefined}
        className={`seq__cell${ui.active === i && editable ? ' is-active' : ''}${v ? ' is-filled' : ''}${st ? ` is-${st}` : ''}${mode === 'translate' ? ' seq__cell--wide' : ''}`}
        tabIndex={i === Math.min(startIndex, count - 1) ? 0 : -1}
        disabled={!editable}
        aria-label={`${label}: ${v || 'leer'}`}
        aria-pressed={ui.active === i}
        onClick={() => {
          if (!editable) return
          setUi({ ...ui, active: i })
          setMessage(`Feld ${i + 1} gewählt.`)
        }}
        onKeyDown={(e) => onCellKey(e, i)}
      >
        {v}
      </button>
    )
  }
  const solRow = (from: number, to: number): ReactNode =>
    fb && evalSpec && fb.ev.wrong.some((k) => k >= from && k < to) ? (
      <div className="seq__row seq__row--soll" data-testid="seq-soll">
        {Array.from({ length: to - from }, (_, j) => {
          const k = from + j
          return fb.ev.parts[k] ? (
            <span key={k} className={`seq__soll${mode === 'translate' ? ' seq__soll--wide' : ''}`} />
          ) : (
            <span key={k} className={`seq__soll${mode === 'translate' ? ' seq__soll--wide' : ''}`} aria-label={`richtig: ${evalSpec.answer[k]}`}>
              {evalSpec.answer[k]}
            </span>
          )
        })}
      </div>
    ) : null
  const givenCells = (from: number, to: number) =>
    [...sequence.slice(from, to)].map((b, j) => (
      <span key={from + j} className="seq__base" data-testid="seq-given">
        {b}
      </span>
    ))

  const fillBody = (): ReactNode => {
    if (mode === 'translate') {
      const codons = seqCodons(sequence)
      const rows: RowDef[] = [
        { id: 'given', label: 'mRNA', ends: ["5'", "3'"], content: (_g, from, to) => givenCells(from, to) },
        {
          id: 'aa',
          label: 'Aminosäuren',
          ends: ['', ''],
          cls: 'seq__row--aa',
          content: (g) => answerCell(g, `Codon ${g + 1} (${codons[g]})`),
        },
      ]
      // Group = codon, so the answer rows are indexed by group; the soll row is added inside the group.
      return (
        <div className="seq__strand" role="group" aria-label="mRNA in Codons mit Aminosäuren">
          {groupRanges(sequence.length, 3).map(([from, to], g, all) => (
            <div key={g} className="seq__group" role="group" aria-label={`Codon ${g + 1}`}>
              {rows.map((r) => (
                <div key={r.id} className={`seq__row${r.cls ? ` ${r.cls}` : ''}`}>
                  {g === 0 && <span className="seq__tag">{r.ends[0]}</span>}
                  {r.content(g, from, to)}
                  {g === all.length - 1 && <span className="seq__tag">{r.ends[1]}</span>}
                </div>
              ))}
              {fb && evalSpec && !fb.ev.parts[g] && (
                <div className="seq__row seq__row--soll" data-testid="seq-soll">
                  <span className="seq__soll seq__soll--wide" aria-label={`richtig: ${evalSpec.answer[g]}`}>
                    {evalSpec.answer[g]}
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      )
    }
    const baseCell = (i: number, label: string) => answerCell(i, label)
    if (mode === 'complement' && orientation === 'reversed') {
      return (
        <>
          <Strand label="Vorgegebener Strang" count={count} rows={[{ id: 'given', label: 'Vorgabe', ends: ["5'", "3'"], content: (_g, from, to) => givenCells(from, to) }]} />
          <Strand
            label="Gegenstrang in seiner Leserichtung"
            count={count}
            rows={[
              {
                id: 'ans',
                label: 'Gegenstrang',
                ends: ["5'", "3'"],
                content: (_g, from, to) => (
                  <>
                    {Array.from({ length: to - from }, (_, j) => baseCell(from + j, `Gegenstrang, Base ${from + j + 1}`))}
                    {solRow(from, to)}
                  </>
                ),
              },
            ]}
          />
        </>
      )
    }
    const complementRow: RowDef[] =
      mode === 'complement'
        ? [
            { id: 'given', label: 'Vorgabe', ends: ["5'", "3'"], content: (_g, from, to) => givenCells(from, to) },
            {
              id: 'ans',
              label: 'Gegenstrang',
              ends: ["3'", "5'"],
              cls: 'seq__row--answer',
              content: (_g, from, to) => Array.from({ length: to - from }, (_, j) => baseCell(from + j, `Gegenstrang, Base ${from + j + 1} gegenüber ${sequence[from + j]}`)),
            },
          ]
        : [
            { id: 'given', label: 'Vorgabe', ends: given === 'coding' ? ["5'", "3'"] : ["3'", "5'"], content: (_g, from, to) => givenCells(from, to) },
            {
              id: 'ans',
              label: 'mRNA',
              ends: ["5'", "3'"],
              cls: 'seq__row--answer',
              content: (_g, from, to) => Array.from({ length: to - from }, (_, j) => baseCell(from + j, `mRNA, Base ${from + j + 1} gegenüber ${sequence[from + j]}`)),
            },
          ]
    const groups = groupRanges(count, 3)
    return (
      <div className="seq__strand" role="group" aria-label={mode === 'complement' ? 'DNA-Strang mit Gegenstrang' : given === 'coding' ? 'Codierender Strang mit mRNA' : 'Codogener Strang mit mRNA'}>
        {groups.map(([from, to], g) => (
          <div key={g} className="seq__group" role="group" aria-label={`Basen ${from + 1} bis ${to}`}>
            {complementRow.map((r) => (
              <div key={r.id} className={`seq__row${r.cls ? ` ${r.cls}` : ''}`}>
                {g === 0 && <span className="seq__tag">{r.ends[0]}</span>}
                {r.content(g, from, to)}
                {g === groups.length - 1 && <span className="seq__tag">{r.ends[1]}</span>}
              </div>
            ))}
            {solRow(from, to)}
          </div>
        ))}
      </div>
    )
  }

  // ----- mutate ------------------------------------------------------------
  const onMutKey = (e: KeyboardEvent<HTMLButtonElement>, row: 'o' | 'm', i: number) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return
    const len = (r: 'o' | 'm') => (r === 'o' ? sequence.length : mutated.length)
    let target: string | null = null
    if (e.key === 'ArrowRight') target = `${row}${Math.min(len(row) - 1, i + 1)}`
    else if (e.key === 'ArrowLeft') target = `${row}${Math.max(0, i - 1)}`
    else if (e.key === 'Home') target = `${row}0`
    else if (e.key === 'End') target = `${row}${len(row) - 1}`
    else if (e.key === 'ArrowDown' && row === 'o') target = `m${Math.min(len('m') - 1, i)}`
    else if (e.key === 'ArrowUp' && row === 'm') target = `o${Math.min(len('o') - 1, i)}`
    if (!target) return
    e.preventDefault()
    mutRefs.current[target]?.focus()
  }
  const tapMark = (mark: string) => {
    if (!editable) return
    const next = seqToggleMark(input, mark)
    setMessage(next.mark ? `Markiert: ${mark[0] === 'o' ? 'Original' : 'mutierte Sequenz'}, Base ${Number(mark.slice(1)) + 1}.` : 'Markierung entfernt.')
    push(next)
  }
  const askPos = ask.includes('position')
  const mutStrand = (row: 'o' | 'm', label: string, seq: string) => {
    const hl = highlight ? (row === 'o' ? highlight.orig : highlight.mut) : []
    const targets = fb && evalSpec ? (row === 'o' ? evalSpec.targets.orig : evalSpec.targets.mut) : []
    const protein = showProteins || fb ? seqProteinText(seq) : null
    return (
      <div className="seq__block">
        <p className="seq__block-label">
          {label} <span className="seq__block-dir">(5' → 3')</span>
        </p>
        <Strand
          label={label}
          count={seq.length}
          rows={[
            {
              id: row,
              label,
              ends: ["5'", "3'"],
              content: (_g, from, to) =>
                [...seq.slice(from, to)].map((b, j) => {
                  const i = from + j
                  const mark = `${row}${i}`
                  const sel = input.mark === mark
                  const st = fb && sel ? (fb.ev.parts[0] ? 'right' : 'wrong') : null
                  const cls = `seq__cell seq__cell--mut${sel ? ' is-active' : ''}${hl.includes(i) || targets.includes(i) ? ' is-change' : ''}${st ? ` is-${st}` : ''}`
                  if (!askPos) {
                    return (
                      <span key={i} className={cls.replace('seq__cell', 'seq__base')} data-testid="seq-given" data-change={hl.includes(i) ? 'true' : undefined}>
                        {b}
                      </span>
                    )
                  }
                  return (
                    <button
                      key={i}
                      type="button"
                      ref={(el) => {
                        mutRefs.current[mark] = el
                      }}
                      tabIndex={(input.mark ?? 'o0') === mark ? 0 : -1}
                      onKeyDown={(e) => onMutKey(e, row, i)}
                      data-testid="seq-mut-cell"
                      data-mark={st ?? undefined}
                      data-change={targets.includes(i) ? 'true' : undefined}
                      className={cls}
                      disabled={!editable}
                      aria-pressed={sel}
                      aria-label={`${label}, Base ${i + 1}: ${b}${sel ? ', markiert' : ''}`}
                      onClick={() => tapMark(mark)}
                    >
                      {b}
                    </button>
                  )
                }),
            },
          ]}
        />
        {protein !== null && (
          <p className="seq__protein" data-testid="seq-protein">
            Protein: {protein}
          </p>
        )}
      </div>
    )
  }
  const chipStatus = (picked: boolean, ok: boolean) => (fb && picked ? (ok ? 'right' : 'wrong') : null)
  const typeIdx = evalSpec ? evalSpec.ask.indexOf('type') : -1
  const effIdx = evalSpec ? evalSpec.ask.indexOf('effect') : -1
  const mutateBody = (
    <>
      {mutStrand('o', 'Original', sequence)}
      {mutStrand('m', 'Mutierte Sequenz', mutated)}
      {askPos && (
        <p className="seq__hint-line">{editable ? 'Tippe die Base an, an der sich die Sequenz verändert hat.' : ''}</p>
      )}
      {ask.includes('type') && (
        <div className="seq__chips" role="group" aria-label="Art der Mutation">
          {SEQ_TYPES.map((t) => {
            const st = chipStatus(input.type === t.id, typeIdx >= 0 && fb?.ev.parts[typeIdx] === true)
            return (
              <button
                key={t.id}
                type="button"
                data-testid="seq-type"
                data-mark={st ?? undefined}
                className={`seq__chip seq__chip--text${input.type === t.id ? ' is-selected' : ''}${st ? ` is-${st}` : ''}`}
                aria-pressed={input.type === t.id}
                disabled={!editable}
                onClick={() => {
                  setMessage(input.type === t.id ? 'Art der Mutation entfernt.' : `Art: ${t.label}.`)
                  push(seqPickType(input, t.id))
                }}
              >
                {t.label}
              </button>
            )
          })}
        </div>
      )}
      {ask.includes('effect') && (
        <div className="seq__chips" role="group" aria-label="Folge für das Protein">
          {SEQ_EFFECTS.map((t) => {
            const st = chipStatus(input.effect === t.id, effIdx >= 0 && fb?.ev.parts[effIdx] === true)
            return (
              <button
                key={t.id}
                type="button"
                data-testid="seq-effect"
                data-mark={st ?? undefined}
                className={`seq__chip seq__chip--text${input.effect === t.id ? ' is-selected' : ''}${st ? ` is-${st}` : ''}`}
                aria-pressed={input.effect === t.id}
                disabled={!editable}
                onClick={() => {
                  setMessage(input.effect === t.id ? 'Folge entfernt.' : `Folge: ${t.label}.`)
                  push(seqPickEffect(input, t.id))
                }}
              >
                {t.label}
              </button>
            )
          })}
        </div>
      )}
    </>
  )

  // ----- chips and reference ------------------------------------------------
  const fillChips =
    mode === 'translate' ? (
      <div className="seq__chips seq__chips--aa" role="group" aria-label="Aminosäuren">
        {SEQ_AA_CHOICES.map((aa) => (
          <button key={aa} type="button" data-testid="seq-chip" className="seq__chip" disabled={!editable} title={seqAminoName(aa)} aria-label={`${aa}: ${seqAminoName(aa)}`} onClick={() => putFromChip(aa)}>
            {aa}
          </button>
        ))}
        {editable && (
          <button type="button" data-testid="seq-clear" className="seq__chip seq__chip--text" onClick={clearActive} disabled={ui.active === null || (input.cells[ui.active] ?? '') === ''}>
            Feld leeren
          </button>
        )}
      </div>
    ) : mode !== 'mutate' ? (
      <div className="seq__chips" role="group" aria-label="Basen">
        {seqBasesOf(mode === 'transcribe' ? 'rna' : 'dna').map((b) => (
          <button key={b} type="button" data-testid="seq-chip" className="seq__chip" disabled={!editable} aria-label={`Base ${b}`} onClick={() => putFromChip(b)}>
            {b}
          </button>
        ))}
        {editable && (
          <button type="button" data-testid="seq-clear" className="seq__chip seq__chip--text" onClick={clearActive} disabled={ui.active === null || (input.cells[ui.active] ?? '') === ''}>
            Feld leeren
          </button>
        )}
      </div>
    ) : null

  const showRef = reference !== 'none' && (mode === 'translate' || (mode === 'mutate' && (ask.includes('effect') || showProteins)))
  const canSun = reference === 'both' || reference === 'sun'
  const canTable = reference === 'both' || reference === 'table'
  const refControls = showRef && (
    <div className="seq__toolbar" role="group" aria-label="Genetischer Code">
      {canSun && (
        <button type="button" data-testid="seq-ref-sun" className="seq__tool" aria-pressed={ui.ref === 'sun'} onClick={() => setUi({ ...ui, ref: ui.ref === 'sun' ? 'none' : 'sun' })}>
          Codesonne {ui.ref === 'sun' ? 'ausblenden' : 'anzeigen'}
        </button>
      )}
      {canTable && (
        <button type="button" data-testid="seq-ref-table" className="seq__tool" aria-pressed={ui.ref === 'table'} onClick={() => setUi({ ...ui, ref: ui.ref === 'table' ? 'none' : 'table' })}>
          Codetabelle {ui.ref === 'table' ? 'ausblenden' : 'anzeigen'}
        </button>
      )}
    </div>
  )

  const legend =
    mode === 'complement'
      ? orientation === 'reversed'
        ? "Schreibe den Gegenstrang in seiner eigenen Leserichtung von 5' nach 3'. Die Stränge laufen entgegengesetzt (antiparallel)."
        : "Der Gegenstrang liegt entgegengesetzt (antiparallel): Das 5'-Ende des oberen Strangs liegt über dem 3'-Ende des unteren."
      : mode === 'transcribe'
        ? given === 'coding'
          ? 'Die mRNA entspricht dem codierenden Strang, in der RNA steht U statt T.'
          : "Die mRNA wird am codogenen Strang gebildet und liest sich von 5' nach 3'; in der RNA steht U statt T."
        : mode === 'translate'
          ? "Die mRNA wird von 5' nach 3' in Dreiergruppen (Codons) gelesen. Wähle zu jedem Codon die Aminosäure."
          : ''

  return (
    <div className="seq" role="group" aria-label="Sequenz-Editor">
      {instruction && <p className="seq__instruction">{instruction}</p>}
      {legend && <p className="seq__legend">{legend}</p>}
      <div className="seq__body" data-testid="seq-body">
        {mode === 'mutate' ? mutateBody : fillBody()}
      </div>
      {editable && fillChips}
      {refControls}
      {showRef && ui.ref === 'sun' && <CodeSun alphabet={seqAlphabet} />}
      {showRef && ui.ref === 'table' && <CodeTable alphabet={seqAlphabet} />}
      {editable && (
        <div className="seq__toolbar">
          <button type="button" data-testid="seq-reset" className="seq__tool" onClick={reset} disabled={!touched}>
            Zurücksetzen
          </button>
        </div>
      )}
      <p className="seq__status" role="status" aria-live="polite" data-testid="seq-status">
        {editable ? message : ''}
      </p>
      {fb && fb.messages.length > 0 && (
        <ul className="seq__hints" data-testid="seq-hints">
          {fb.messages.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
      )}
    </div>
  )
}
