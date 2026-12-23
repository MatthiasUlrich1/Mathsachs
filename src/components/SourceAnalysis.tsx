import { useState } from 'react'
import type { UserInput } from '../curriculum/types'
import {
  SA_KIND_NOTE,
  saEmptyInput,
  saEvaluate,
  saImageUrl,
  saSourceLine,
  saTouched,
  type SaInputValue,
  type SaSource,
  type SaSpec,
  type SaView,
} from '../lib/sourceAnalysisLogic'
import './SourceAnalysis.css'

type SourceAnalysisValue = Extract<UserInput, { kind: 'sourceAnalysis' }>

export interface SourceAnalysisProps extends SaView {
  value: SourceAnalysisValue
  onChange: (value: UserInput) => void
  instruction?: string
  disabled?: boolean
  /** After checking only: the solution for the feedback. */
  evalSpec?: SaSpec
}

const SourceHead: React.FC<{ source: SaSource; label?: string }> = ({ source, label }) => (
  <figcaption className="sa__head">
    {label && <strong className="sa__head-label">{label}</strong>}
    <span>{saSourceLine(source)}</span>
    {SA_KIND_NOTE[source.kind] && <span className="sa__note">{SA_KIND_NOTE[source.kind]}</span>}
  </figcaption>
)

export const SourceAnalysis: React.FC<SourceAnalysisProps> = ({
  mode,
  sources,
  categories,
  statement,
  context,
  imageSource,
  image,
  points,
  meanings,
  value,
  onChange,
  instruction,
  disabled = false,
  evalSpec,
}) => {
  const [category, setCategory] = useState<string | null>(null)
  const [point, setPoint] = useState<string | null>(null)
  const [meaning, setMeaning] = useState<string | null>(null)

  const editable = !disabled
  const input: SaInputValue = { marks: value.marks ?? {}, links: value.links ?? {} }
  const touched = saTouched(input)
  const fb = disabled && evalSpec ? { spec: evalSpec, ev: saEvaluate(evalSpec, input) } : null
  const active = categories.find((c) => c.id === category) ?? categories[0]

  const emit = (patch: Partial<SaInputValue>) => onChange({ kind: 'sourceAnalysis', ...input, ...patch })

  const toggle = (id: string) => {
    if (!editable || !active) return
    const marks = { ...input.marks }
    if (marks[id] === active.id) delete marks[id]
    else marks[id] = active.id
    emit({ marks })
  }

  /** Every meaning fits one point only: assigning it again moves it. */
  const assign = (pointId: string, meaningId: string) => {
    const links = Object.fromEntries(Object.entries(input.links).filter(([, m]) => m !== meaningId))
    links[pointId] = meaningId
    emit({ links })
    setPoint(null)
    setMeaning(null)
  }
  const tapPoint = (id: string) => {
    if (!editable) return
    if (meaning) assign(id, meaning)
    else setPoint(point === id ? null : id)
  }
  const tapMeaning = (id: string) => {
    if (!editable) return
    if (point) assign(point, id)
    else setMeaning(meaning === id ? null : id)
  }
  const unlink = (pointId: string) => {
    if (!editable) return
    const links = { ...input.links }
    delete links[pointId]
    emit({ links })
  }

  const reset = () => {
    if (!editable || !touched) return
    setPoint(null)
    setMeaning(null)
    onChange({ kind: 'sourceAnalysis', ...saEmptyInput() })
  }

  const catOf = (id: string | undefined) => categories.find((c) => c.id === id)
  const meaningLabel = (id: string | undefined) => meanings.find((m) => m.id === id)?.label

  return (
    <div className="sa">
      {instruction && <p className="sa__instruction">{instruction}</p>}
      {context && <p className="sa__context">{context}</p>}
      {statement && <p className="sa__statement">{statement}</p>}

      {mode === 'text' && (
        <div className="sa__categories" role="group" aria-label="Kategorie wählen">
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              className={`sa__category sa__mark--${c.id}${editable && active?.id === c.id ? ' is-active' : ''}`}
              data-testid="sa-category"
              data-id={c.id}
              aria-pressed={editable ? active?.id === c.id : undefined}
              disabled={disabled}
              onClick={() => setCategory(c.id)}
            >
              <span className="sa__symbol" aria-hidden="true">
                {c.symbol}
              </span>
              <span className="sa__underline">{c.label}</span>
            </button>
          ))}
        </div>
      )}

      {mode !== 'image' && (
        <div className={`sa__sources${sources.length > 1 ? ' sa__sources--two' : ''}`}>
          {sources.map((src, i) => (
            <figure key={i} className="sa__source">
              <SourceHead source={src.source} label={sources.length > 1 ? `Quelle ${i === 0 ? 'A' : 'B'}` : undefined} />
              <ol className="sa__segments">
                {src.segments.map((seg) => {
                  const own = catOf(input.marks[seg.id])
                  const target = fb?.spec.targets[seg.id]
                  const state = !fb ? null : own ? (own.id === target ? 'right' : 'wrong') : target ? 'missed' : null
                  const wanted = catOf(target)
                  const status =
                    state === 'right' ? '✓ richtig' : state === 'wrong' ? (wanted ? `✗ richtig: ${wanted.symbol} ${wanted.label}` : '✗ gehört nicht dazu') : state === 'missed' ? `fehlt: ${wanted!.symbol} ${wanted!.label}` : null
                  return (
                    <li key={seg.id}>
                      <button
                        type="button"
                        className={`sa__segment${own ? ` is-marked sa__mark--${own.id}` : ''}${state ? ` is-${state}` : ''}`}
                        data-testid="sa-segment"
                        data-id={seg.id}
                        aria-pressed={editable ? !!own : undefined}
                        disabled={disabled}
                        onClick={() => toggle(seg.id)}
                      >
                        <span className="sa__nr">{seg.nr}</span>
                        <span className="sa__body">
                          <span className="sa__underline">{seg.text}</span>
                          {own && (
                            <span className="sa__tag">
                              <span aria-hidden="true">{own.symbol} </span>
                              {own.label}
                            </span>
                          )}
                          {/* Platz freihalten, damit die Liste beim Markieren nicht springt. */}
                          {!own && editable && (
                            <span className="sa__tag" aria-hidden="true">
                              {'\u00a0'}
                            </span>
                          )}
                          {status && <span className="sa__status">{status}</span>}
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ol>
            </figure>
          ))}
        </div>
      )}

      {mode === 'image' && image && (
        <>
          <figure className="sa__figure" style={{ '--sa-ratio': image.width / image.height } as React.CSSProperties}>
            {imageSource && <SourceHead source={imageSource} />}
            <div className="sa__picture">
              <img className="sa__img" src={saImageUrl(image.src)} alt={image.alt} width={image.width} height={image.height} />
              {points.map((p) => {
                const ok = fb ? input.links[p.id] === fb.spec.links[p.id] : null
                return (
                  <button
                    key={p.id}
                    type="button"
                    className={`sa__point${input.links[p.id] ? ' is-linked' : ''}${point === p.id && editable ? ' is-selected' : ''}${ok === null ? '' : ok ? ' is-right' : ' is-wrong'}`}
                    data-testid="sa-point"
                    data-id={p.id}
                    style={{ left: `${p.x}%`, top: `${p.y}%` }}
                    aria-label={`Punkt ${p.nr}${p.detail ? `, ${p.detail}` : ''}: ${meaningLabel(input.links[p.id]) ?? 'noch ohne Deutung'}`}
                    aria-pressed={editable ? point === p.id : undefined}
                    disabled={disabled}
                    onClick={() => tapPoint(p.id)}
                  >
                    <span aria-hidden="true">{ok === null ? p.nr : ok ? `${p.nr}✓` : `${p.nr}✗`}</span>
                  </button>
                )
              })}
            </div>
            <p className="sa__credit">{image.attribution}</p>
          </figure>
          <ol className="sa__rows">
            {points.map((p) => {
              const own = meaningLabel(input.links[p.id])
              const ok = fb ? input.links[p.id] === fb.spec.links[p.id] : null
              return (
                <li key={p.id} className="sa__row">
                  <button
                    type="button"
                    className={`sa__slot${point === p.id && editable ? ' is-selected' : ''}${ok === null ? '' : ok ? ' is-right' : ' is-wrong'}`}
                    data-testid="sa-slot"
                    data-id={p.id}
                    disabled={disabled}
                    onClick={() => tapPoint(p.id)}
                  >
                    <span className="sa__nr">{p.nr}</span>
                    <span className="sa__body">
                      {own ?? <span className="sa__empty">noch ohne Deutung</span>}
                      {ok !== null && <span className="sa__status">{ok ? '✓ richtig' : `✗ richtig: ${meaningLabel(fb!.spec.links[p.id])}`}</span>}
                    </span>
                  </button>
                  {editable && own && (
                    <button type="button" className="sa__tool" data-testid="sa-unlink" data-id={p.id} aria-label={`Deutung von Punkt ${p.nr} entfernen`} onClick={() => unlink(p.id)}>
                      ✕
                    </button>
                  )}
                </li>
              )
            })}
          </ol>
          {editable && (
            <div className="sa__pool" role="group" aria-label="Deutungen">
              {meanings.map((m) => {
                const used = points.find((p) => input.links[p.id] === m.id)
                return (
                  <button
                    key={m.id}
                    type="button"
                    className={`sa__meaning${meaning === m.id ? ' is-selected' : ''}${used ? ' is-used' : ''}`}
                    data-testid="sa-meaning"
                    data-id={m.id}
                    aria-pressed={meaning === m.id}
                    onClick={() => tapMeaning(m.id)}
                  >
                    {m.label}
                    {used && <span className="sa__tag">bei Punkt {used.nr}</span>}
                  </button>
                )
              })}
            </div>
          )}
        </>
      )}

      {editable && (
        <button type="button" className="sa__tool" data-testid="sa-reset" disabled={!touched} onClick={reset}>
          Zurücksetzen
        </button>
      )}
      {fb && (
        <p className="sa__result" data-testid="sa-result">
          {mode === 'image'
            ? `${fb.ev.right} von ${fb.ev.parts.length} Punkten richtig gedeutet.`
            : `${fb.ev.right} von ${fb.ev.parts.length} richtig markiert, ${fb.ev.wrong} falsch.`}
        </p>
      )}
    </div>
  )
}
