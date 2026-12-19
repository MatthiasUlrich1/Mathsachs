import { useState, type KeyboardEvent, type ReactNode } from 'react'
import type { UserInput } from '../curriculum/types'
import { punnettDisplayParts } from '../lib/punnettLogic'
import {
  PEDIGREE_MODES,
  PEDIGREE_MODE_LABEL,
  PED_BADGE_DY,
  PED_FONT,
  PED_GEN_FONT,
  PED_HIT,
  PED_LABEL_DY,
  PED_PAD,
  PED_SYMBOL,
  pedigreeBadge,
  pedigreeBuildModel,
  pedigreeDescribe,
  pedigreeEvaluate,
  pedigreeFillOf,
  pedigreeGenotypeOptions,
  pedigreeGenotypeText,
  pedigreeLayout,
  pedigreeToggleGenotype,
  pedigreeToggleMarked,
  pedigreeValidateStructure,
  type InheritanceMode,
  type PedigreeAnswer,
  type PedigreeAsk,
  type PedigreeEval,
  type PedigreeModel,
  type PedigreePerson,
  pedigreeSymbolPaths,
} from '../lib/pedigreeLogic'
import './Pedigree.css'

type PedigreeValue = Extract<UserInput, { kind: 'pedigree' }>
type Tool = 'genotype' | 'mark'

export interface PedigreeProps {
  persons: PedigreePerson[]
  partners?: Array<[string, string]>
  ask: PedigreeAsk[]
  /** Persons whose genotype is asked (dashed ring, tap to choose). */
  askPersons?: string[]
  /** Also mark the persons that decide the mode. */
  reason?: boolean
  modeOptions?: InheritanceMode[]
  maxEvidence?: number
  /** Name of the trait for the legend. */
  trait?: string
  /** The mode shown to the learner when it is not asked (never the solution of a mode question). */
  givenInheritance?: InheritanceMode
  /** The true mode; honoured only when `disabled` (feedback state after the evaluation, never in exams / worksheets). */
  solutionInheritance?: InheritanceMode
  value: PedigreeValue
  onChange: (value: UserInput) => void
  instruction?: string
  disabled?: boolean
}

export interface PedigreeViewProps extends PedigreeProps {
  activeId: string | null
  onActive: (id: string | null) => void
  tool: Tool
  onTool: (tool: Tool) => void
}

/** Renders a genotype with superscript alleles for X-linked notation. */
const Notation = ({ text }: { text: string }) => (
  <>{punnettDisplayParts(text, text.includes('X')).map((p, i) => (p.sup ? <sup key={i}>{p.text}</sup> : <span key={i}>{p.text}</span>))}</>
)

const asMode = (m: string | null): InheritanceMode | null => (PEDIGREE_MODES as readonly string[]).includes(m ?? '') ? (m as InheritanceMode) : null

const defaultInstruction = (ask: PedigreeAsk[], reason: boolean, given: InheritanceMode | undefined): string => {
  const parts: string[] = []
  if (ask.includes('mode')) parts.push('Wähle den Erbgang.')
  if (reason) parts.push('Tippe im Stammbaum die Personen an, an denen du ihn erkennst.')
  if (ask.includes('genotypes')) parts.push(`${given ? `Erbgang: ${PEDIGREE_MODE_LABEL[given]}. ` : ''}Tippe die Personen mit gestricheltem Rahmen an und wähle alle Genotypen, die nach dem Stammbaum möglich sind.`)
  return parts.join(' ')
}

/**
 * Stateless view of the pedigree (all behaviour comes in through props). The tree is an SVG (`role="group"`); every selectable person is
 * a focusable button (Enter / Space) with a 44 x 44 hit area, and the asked persons are also listed as buttons below the tree.
 * Start state: nothing chosen, independent of the solution. The solution (right mode, possible genotypes, a sufficient evidence, marks)
 * appears only when `disabled` and `solutionInheritance` are both set.
 */
export function PedigreeView({
  persons,
  partners,
  ask,
  askPersons = [],
  reason = false,
  modeOptions,
  maxEvidence,
  trait = 'Merkmal',
  givenInheritance,
  solutionInheritance,
  value,
  onChange,
  instruction,
  disabled,
  activeId,
  onActive,
  tool: toolProp,
  onTool,
}: PedigreeViewProps) {
  let layout: ReturnType<typeof pedigreeLayout>
  try {
    pedigreeValidateStructure({ persons, partners })
    layout = pedigreeLayout({ persons, partners })
  } catch (e) {
    return (
      <div className="pedigree" role="alert">
        Stammbaum nicht darstellbar: {e instanceof Error ? e.message : String(e)}
      </div>
    )
  }
  const askMode = ask.includes('mode')
  const options = modeOptions ?? [...PEDIGREE_MODES]
  const answer: PedigreeAnswer = { mode: value.mode ?? null, marked: value.marked ?? [], genotypes: value.genotypes ?? {} }
  const hasGenotypes = askPersons.length > 0
  const tool: Tool = !reason ? 'genotype' : !hasGenotypes ? 'mark' : toolProp
  const effMode: InheritanceMode | null = givenInheritance ?? asMode(answer.mode)

  // Feedback state: the model (with the true mode) exists only after the evaluation.
  let model: PedigreeModel | null = null
  if (disabled && solutionInheritance) {
    try {
      model = pedigreeBuildModel({ persons, partners, inheritance: solutionInheritance, ask, askPersons, reason, modeOptions, maxEvidence })
    } catch {
      model = null
    }
  }
  const result: PedigreeEval | null = model ? pedigreeEvaluate(model, answer) : null

  const emit = (next: PedigreeAnswer) => onChange({ kind: 'pedigree', ...next })
  const selectable = (id: string): boolean => !disabled && (tool === 'mark' ? true : askPersons.includes(id))
  const activate = (id: string) => {
    if (!selectable(id)) return
    if (tool === 'mark') emit(pedigreeToggleMarked(answer, id))
    else onActive(activeId === id ? null : id)
  }
  const keyActivate = (id: string) => (e: KeyboardEvent<SVGGElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      activate(id)
    }
  }
  const chooseMode = (m: InheritanceMode) => {
    if (m === answer.mode) return
    // The genotype notation depends on the mode: choices made under another mode no longer apply.
    emit({ ...answer, mode: m, genotypes: {} })
  }

  const activePerson = persons.find((p) => p.id === activeId)
  const badgeOf = (id: string): string => pedigreeBadge(answer.genotypes[id] ?? [])

  const personNode = (p: PedigreePerson): ReactNode => {
    const pos = layout.positions[p.id]!
    const sel = selectable(p.id)
    const asked = askPersons.includes(p.id)
    const ringClass = [
      result && asked ? (result.genotypeOk[p.id] ? 'pedigree__ring--ok' : 'pedigree__ring--bad') : '',
      !result && activeId === p.id && tool === 'genotype' ? 'pedigree__ring--active' : '',
      answer.marked.includes(p.id) ? 'pedigree__ring--marked' : '',
      model?.reason && model.evidence.includes(p.id) ? 'pedigree__ring--evidence' : '',
      asked && tool === 'genotype' ? 'pedigree__ring--ask' : '',
    ]
      .filter(Boolean)
      .join(' ')
    const sym = pedigreeSymbolPaths(p.sex, pos.x, pos.y, pedigreeFillOf(p))
    const ring = pedigreeSymbolPaths(p.sex, pos.x, pos.y, 'none', PED_SYMBOL + 8).outline
    const pressed = tool === 'mark' ? answer.marked.includes(p.id) : activeId === p.id
    const label = `${pedigreeDescribe(p, trait)}${tool === 'mark' ? (pressed ? ', markiert' : ', zum Markieren antippen') : asked ? `, Genotyp wählen${(answer.genotypes[p.id] ?? []).length ? `, gewählt ${pedigreeGenotypeText(answer.genotypes[p.id]!)}` : ''}` : ''}`
    const badge = badgeOf(p.id)
    return (
      <g
        key={p.id}
        className={['pedigree__person', sel ? 'pedigree__person--selectable' : ''].filter(Boolean).join(' ')}
        data-testid={`pedigree-person-${p.id}`}
        {...(sel ? { role: 'button', tabIndex: 0, 'aria-pressed': pressed, 'aria-label': label, onClick: () => activate(p.id), onKeyDown: keyActivate(p.id) } : {})}
      >
        {sel && <rect className="pedigree__hit" x={pos.x - PED_HIT / 2} y={pos.y - PED_HIT / 2} width={PED_HIT} height={PED_HIT} />}
        {sel && <path className="pedigree__focus" d={pedigreeSymbolPaths(p.sex, pos.x, pos.y, 'none', PED_SYMBOL + 16).outline} />}
        {ringClass && <path className={`pedigree__ring ${ringClass}`} d={ring} />}
        <path className="pedigree__sym" d={sym.outline} />
        {sym.fill && <path className="pedigree__fill" d={sym.fill} />}
        <text className="pedigree__label" x={pos.x} y={pos.y + PED_LABEL_DY} textAnchor="middle" fontSize={PED_FONT}>
          {p.id}
        </text>
        {badge && (
          <text className="pedigree__badge" x={pos.x} y={pos.y + PED_BADGE_DY} textAnchor="middle" fontSize={PED_FONT}>
            {badge}
          </text>
        )}
      </g>
    )
  }

  const lines: ReactNode[] = []
  for (const c of layout.couples) {
    lines.push(<path key={`p-${c.father}`} className="pedigree__line" d={`M${c.x1} ${c.y}H${c.x2}`} />)
    if (c.children.length) {
      const xs = c.children.map((id) => layout.positions[id]!.x)
      lines.push(
        <path
          key={`s-${c.father}`}
          className="pedigree__line"
          d={`M${c.midX} ${c.y}V${c.barY}M${Math.min(c.midX, ...xs)} ${c.barY}H${Math.max(c.midX, ...xs)}${c.children.map((id) => `M${layout.positions[id]!.x} ${c.barY}V${layout.positions[id]!.y - PED_SYMBOL / 2}`).join('')}`}
        />,
      )
    }
  }
  const anyCarrier = persons.some((p) => p.heterozygous && !p.affected)
  const maxMarks = model?.maxEvidence ?? maxEvidence
  const genotypeChoices = activePerson && effMode ? pedigreeGenotypeOptions(effMode, activePerson.sex) : []

  return (
    <div className="pedigree" data-testid="pedigree">
      <p className="pedigree__instruction">{instruction ?? defaultInstruction(ask, reason, givenInheritance)}</p>
      <p className="pedigree__legend">
        Quadrat = männlich, Kreis = weiblich, ausgefüllt = {trait}
        {anyCarrier ? ', halb ausgefüllt = heterozygot (Überträger)' : ''}. Römische Zahlen = Generationen.
      </p>
      <div className="pedigree__scroll">
        <svg
          className="pedigree__svg"
          viewBox={`0 0 ${layout.width} ${layout.height}`}
          width={layout.width}
          height={layout.height}
          role="group"
          aria-label={`Stammbaum mit ${persons.length} Personen in ${layout.rows.length} Generationen`}
          style={{ width: layout.width, maxWidth: 'none' }}
        >
          {layout.rows.map((r) => (
            <text key={r.gen} className="pedigree__gen" x={PED_PAD} y={r.y + 5} fontSize={PED_GEN_FONT}>
              {r.roman}
            </text>
          ))}
          {lines}
          {persons.map(personNode)}
        </svg>
      </div>
      <ul className="visually-hidden" aria-label="Personen des Stammbaums">
        {persons.map((p) => (
          <li key={p.id}>{pedigreeDescribe(p, trait)}</li>
        ))}
      </ul>

      {givenInheritance && !askMode && (
        <p className="pedigree__given">
          Erbgang: <strong>{PEDIGREE_MODE_LABEL[givenInheritance]}</strong>
        </p>
      )}

      {askMode && (
        <fieldset className="pedigree__modes" disabled={disabled} data-testid="pedigree-modes">
          <legend>Erbgang</legend>
          {options.map((m) => (
            <label key={m} className={['pedigree__mode', answer.mode === m ? 'pedigree__mode--on' : '', result && answer.mode === m ? (result.modeOk ? 'pedigree__mode--ok' : 'pedigree__mode--bad') : ''].filter(Boolean).join(' ')}>
              <input type="radio" name="pedigree-mode" value={m} checked={answer.mode === m} onChange={() => chooseMode(m)} data-testid={`pedigree-mode-${m}`} />
              <span>{PEDIGREE_MODE_LABEL[m]}</span>
              {result && answer.mode === m && (
                <>
                  <span className={`pedigree__mark pedigree__mark--${result.modeOk ? 'ok' : 'bad'}`} aria-hidden="true">
                    {result.modeOk ? '✓' : '✗'}
                  </span>
                  <span className="visually-hidden">{result.modeOk ? 'richtig' : 'falsch'}</span>
                </>
              )}
            </label>
          ))}
        </fieldset>
      )}

      {reason && hasGenotypes && !disabled && (
        <div className="pedigree__tools" role="group" aria-label="Was bewirkt das Antippen einer Person?">
          <button type="button" className="pedigree__btn" aria-pressed={tool === 'genotype'} onClick={() => onTool('genotype')} data-testid="pedigree-tool-genotype">
            Genotyp wählen
          </button>
          <button type="button" className="pedigree__btn" aria-pressed={tool === 'mark'} onClick={() => onTool('mark')} data-testid="pedigree-tool-mark">
            Begründung markieren
          </button>
        </div>
      )}

      {reason && (
        <p className="pedigree__marks" data-testid="pedigree-marks" aria-live="polite">
          Markiert: {answer.marked.length ? answer.marked.join(', ') : 'noch keine Person'}
          {maxMarks ? ` (höchstens ${maxMarks})` : ''}
          {result && (
            <>
              {' '}
              <span className={`pedigree__mark pedigree__mark--${result.reasonOk ? 'ok' : 'bad'}`} aria-hidden="true">
                {result.reasonOk ? '✓' : '✗'}
              </span>
              <span className="visually-hidden">{result.reasonOk ? 'richtig' : 'falsch'}</span>
            </>
          )}
        </p>
      )}

      {hasGenotypes && (
        <div className="pedigree__genotypes" role="group" aria-label="Genotypen der markierten Personen">
          <ul className="pedigree__answers">
            {askPersons.map((id) => {
              const sel = answer.genotypes[id] ?? []
              const ok = result?.genotypeOk[id]
              return (
                <li key={id}>
                  <button
                    type="button"
                    className={['pedigree__btn', 'pedigree__btn--person', ok === true ? 'pedigree__btn--ok' : '', ok === false ? 'pedigree__btn--bad' : ''].filter(Boolean).join(' ')}
                    aria-pressed={activeId === id}
                    disabled={disabled}
                    data-testid={`pedigree-pick-${id}`}
                    onClick={() => {
                      onActive(activeId === id ? null : id)
                      if (reason) onTool('genotype')
                    }}
                  >
                    {id}: {sel.length ? sel.map((g, i) => <span key={g}>{i ? ' oder ' : ''}<Notation text={g} /></span>) : '—'}
                    {ok !== undefined && (
                      <>
                        {' '}
                        <span className={`pedigree__mark pedigree__mark--${ok ? 'ok' : 'bad'}`} aria-hidden="true">
                          {ok ? '✓' : '✗'}
                        </span>
                        <span className="visually-hidden">{ok ? 'richtig' : 'falsch'}</span>
                      </>
                    )}
                  </button>
                </li>
              )
            })}
          </ul>
          {!disabled && (
            <div className="pedigree__chips" data-testid="pedigree-chips" aria-live="polite">
              {!activePerson ? (
                <p className="pedigree__hint">Wähle eine Person (im Stammbaum oder in der Liste), dann ihre möglichen Genotypen.</p>
              ) : !effMode ? (
                <p className="pedigree__hint">Wähle zuerst den Erbgang.</p>
              ) : (
                <>
                  <p className="pedigree__hint">
                    {activePerson.id}: alle möglichen Genotypen antippen (mehrere sind erlaubt).
                  </p>
                  {genotypeChoices.map((g) => (
                    <button
                      key={g}
                      type="button"
                      className="pedigree__chip"
                      aria-pressed={(answer.genotypes[activePerson.id] ?? []).includes(g)}
                      data-testid={`pedigree-chip-${g}`}
                      onClick={() => emit(pedigreeToggleGenotype(answer, activePerson.id, g, genotypeChoices))}
                    >
                      <Notation text={g} />
                    </button>
                  ))}
                  <button type="button" className="pedigree__chip pedigree__chip--tool" data-testid="pedigree-clear" onClick={() => emit({ ...answer, genotypes: Object.fromEntries(Object.entries(answer.genotypes).filter(([k]) => k !== activePerson.id)) })}>
                    Leeren
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      )}

      {model && result && (
        <div className="pedigree__solution" data-testid="pedigree-solution">
          <p className="pedigree__solution-title">Richtig wäre:</p>
          {model.askMode && <p className="pedigree__solution-line">Erbgang: {PEDIGREE_MODE_LABEL[model.inheritance]}</p>}
          {model.reason && <p className="pedigree__solution-line">Entscheidend zum Beispiel: {model.evidence.join(', ')} (gestrichelt umrandet)</p>}
          {model.askPersons.map((id) => (
            <p key={id} className="pedigree__solution-line">
              {id}:{' '}
              {model.possible[id]!.map((g, i) => (
                <span key={g}>
                  {i ? ' oder ' : ''}
                  <Notation text={g} />
                </span>
              ))}
            </p>
          ))}
        </div>
      )}
    </div>
  )
}

/** Stateful wrapper: remembers the selected person and the tap tool. */
export function Pedigree(props: PedigreeProps) {
  const [activeId, setActiveId] = useState<string | null>(null)
  const [tool, setTool] = useState<Tool>('genotype')
  return <PedigreeView {...props} activeId={activeId} onActive={setActiveId} tool={tool} onTool={setTool} />
}
