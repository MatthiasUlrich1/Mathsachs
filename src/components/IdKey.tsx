import { useState } from 'react'
import type { UserInput } from '../curriculum/types'
import {
  idkChoose,
  idkEvaluate,
  idkFeedback,
  idkPathText,
  idkPickTaxon,
  idkTapOrganism,
  idkTapSlot,
  idkTargetText,
  idkTouched,
  idkUndo,
  idkWalk,
  idkCleanInput,
  idkSlotKey,
  IDK_SIDES,
  type IdkCouplet,
  type IdkInput,
  type IdkMode,
  type IdkSide,
  type IdkSpec,
  type IdkUi,
} from '../lib/idKeyLogic'
import './IdKey.css'

type IdKeyValue = Extract<UserInput, { kind: 'idKey' }>

export interface IdKeyProps {
  mode?: IdkMode
  couplets: IdkCouplet[]
  /** Taxa (id, name; `description` for the organisms of the build mode). */
  taxa: Array<{ id: string; label: string; description?: string }>
  /** Text about the specimen (walk, result). */
  specimenText?: string
  imageSrc?: string
  imageAlt?: string
  imageCredit?: string
  value: IdKeyValue
  onChange: (value: UserInput) => void
  instruction?: string
  disabled?: boolean
  /** After checking only: the full spec (traits, correct path) for the marks and the feedback. */
  evalSpec?: IdkSpec
}

/**
 * Dichotomous key. Walk: the learner decides a / b at every couplet, the trail is recorded, one step back is possible. Result: the
 * whole key is listed, the learner picks the final taxon. Build: the organisms are laid into the end slots of the listed key.
 * All state transitions live in `idKeyLogic` (pure and tested); this component only forwards events. Plain HTML buttons, no pointer drag.
 */
export const IdKey: React.FC<IdKeyProps> = ({
  mode = 'walk',
  couplets,
  taxa,
  specimenText,
  imageSrc,
  imageAlt,
  imageCredit,
  value,
  onChange,
  instruction,
  disabled = false,
  evalSpec,
}) => {
  const [ui, setUi] = useState<IdkUi>({ selected: null })
  const [message, setMessage] = useState('')
  const editable = !disabled
  const ctx = { couplets, taxa }
  const input: IdkInput = { path: value.path ?? [], taxon: value.taxon ?? null, slots: value.slots ?? {} }
  const touched = idkTouched(input)
  const walk = idkWalk(couplets, input.path)
  const name = (id: string | null | undefined) => taxa.find((t) => t.id === id)?.label ?? ''
  const fb = disabled && evalSpec ? { ev: idkEvaluate(evalSpec, input), messages: idkFeedback(evalSpec, input), clean: idkCleanInput(evalSpec, input) } : null

  const push = (next: IdkInput) => onChange({ kind: 'idKey', path: next.path, taxon: next.taxon, slots: next.slots })
  const choose = (side: IdkSide) => {
    if (!editable) return
    const r = idkChoose(ctx, input, side)
    setMessage(r.message)
    if (r.input !== input) push(r.input)
  }
  const undo = () => {
    if (!editable) return
    const r = idkUndo(input)
    setMessage(r.message)
    if (r.input !== input) push(r.input)
  }
  const reset = () => {
    if (!editable || !touched) return
    setUi({ selected: null })
    setMessage('Alles zurückgesetzt.')
    push({ path: [], taxon: null, slots: {} })
  }
  const pick = (id: string) => {
    if (!editable) return
    const r = idkPickTaxon(ctx, input, id)
    setMessage(r.message)
    push(r.input)
  }
  const tapOrganism = (id: string) => {
    if (!editable) return
    const r = idkTapOrganism(ctx, ui, input, id)
    setUi(r.ui)
    setMessage(r.message)
  }
  const tapSlot = (slot: string) => {
    if (!editable) return
    const r = idkTapSlot(ctx, ui, input, slot)
    setUi(r.ui)
    setMessage(r.message)
    if (r.input !== input) push(r.input)
  }

  const leadLine = (c: IdkCouplet, side: IdkSide, hideTaxa: boolean) => {
    const l = c[side]
    return (
      <>
        <span className="id-key__ab">{c.id + side}</span> <span className="id-key__text">{l.text}</span>{' '}
        <span className="id-key__goto">→ {idkTargetText(l, taxa, hideTaxa)}</span>
      </>
    )
  }

  const markOf = (i: number): 'ok' | 'wrong' | 'void' | null => {
    if (!fb || mode !== 'walk') return null
    if (fb.ev.firstWrong < 0) return i < fb.ev.parts.length && fb.ev.parts[i] ? 'ok' : null
    return i < fb.ev.firstWrong ? 'ok' : i === fb.ev.firstWrong ? 'wrong' : 'void'
  }

  const keyList = (
    <ol className="id-key__list" aria-label="Bestimmungsschlüssel">
      {couplets.map((c) => (
        <li key={c.id} className="id-key__couplet">
          <strong className="id-key__num">{c.id}</strong>
          <div className="id-key__leads">
            {IDK_SIDES.map((side) => {
              const l = c[side]
              const slot = idkSlotKey(c.id, side)
              const isEnd = l.taxon !== undefined
              if (mode === 'build' && isEnd) {
                const placed = input.slots[slot]
                const state = fb ? (fb.ev.slotWrong.includes(slot) ? ' is-wrong' : ' is-right') : ''
                return (
                  <div key={side} className="id-key__lead">
                    <span className="id-key__ab">{c.id + side}</span> <span className="id-key__text">{l.text}</span>{' '}
                    <button
                      type="button"
                      data-testid="idk-slot"
                      data-slot={slot}
                      className={`id-key__slot${placed ? ' is-filled' : ''}${ui.selected ? ' is-target' : ''}${state}`}
                      disabled={!editable}
                      aria-label={`Platz ${slot}: ${placed ? name(placed) : 'leer'}${ui.selected ? `. Enter legt „${name(ui.selected)}“ hierher` : placed ? '. Enter nimmt ihn wieder heraus' : ''}`}
                      onClick={() => tapSlot(slot)}
                    >
                      → {placed ? name(placed) : 'hierher'}
                    </button>
                    {fb && fb.ev.slotWrong.includes(slot) && (
                      <span className="id-key__note" data-testid="idk-slot-note">
                        richtig: {name(evalSpec!.slotSolution[slot])}
                      </span>
                    )}
                  </div>
                )
              }
              return (
                <div key={side} className="id-key__lead">
                  {leadLine(c, side, false)}
                </div>
              )
            })}
          </div>
        </li>
      ))}
    </ol>
  )

  return (
    <div className="id-key" role="group" aria-label="Bestimmungsschlüssel">
      {instruction && <p className="id-key__instruction">{instruction}</p>}

      {mode !== 'build' && (imageSrc || specimenText) && (
        <figure className="id-key__specimen">
          {imageSrc && <img className="id-key__img" src={imageSrc} alt={imageAlt ?? ''} />}
          {imageSrc && imageCredit && <figcaption className="id-key__credit">{imageCredit}</figcaption>}
          {specimenText && (
            <p className="id-key__desc" data-testid="idk-specimen">
              <strong>Fundstück:</strong> {specimenText}
            </p>
          )}
        </figure>
      )}

      {mode === 'build' && (
        <div className="id-key__organisms" role="group" aria-label="Lebewesen zum Einordnen">
          {taxa.map((t) => {
            const where = Object.entries(input.slots).find(([, id]) => id === t.id)?.[0]
            return (
              <button
                key={t.id}
                type="button"
                data-testid="idk-organism"
                data-id={t.id}
                className={`id-key__organism${ui.selected === t.id ? ' is-selected' : ''}${where ? ' is-placed' : ''}`}
                aria-pressed={ui.selected === t.id}
                disabled={!editable}
                onClick={() => tapOrganism(t.id)}
              >
                <strong>{t.label}</strong>
                {where && <span className="id-key__where"> (Platz {where})</span>}
                {t.description && <span className="id-key__orgdesc">{t.description}</span>}
              </button>
            )
          })}
        </div>
      )}

      {mode === 'walk' ? (
        <>
          {walk.steps.length > 0 && (
            <ol className="id-key__trail" data-testid="idk-trail" aria-label="Bisheriger Bestimmungsweg">
              {walk.steps.map((s, i) => {
                const mark = markOf(i)
                return (
                  <li key={`${s.couplet.id}${s.side}`} className={`id-key__step${mark ? ` is-${mark}` : ''}`} data-testid="idk-step" data-mark={mark ?? undefined}>
                    {leadLine(s.couplet, s.side, false)}
                    {mark === 'ok' && <span className="id-key__mark"> (richtig)</span>}
                    {mark === 'wrong' && <span className="id-key__mark"> (falsch)</span>}
                    {mark === 'void' && <span className="id-key__mark"> (falscher Ast)</span>}
                  </li>
                )
              })}
            </ol>
          )}
          {walk.current && editable && (
            <div className="id-key__current" role="group" aria-label={`Schlüsselnummer ${walk.current.id}`} data-testid="idk-current">
              <p className="id-key__heading">Schlüsselnummer {walk.current.id}</p>
              {IDK_SIDES.map((side) => (
                <button key={side} type="button" data-testid={`idk-choose-${side}`} className="id-key__choice" onClick={() => choose(side)}>
                  {leadLine(walk.current!, side, false)}
                </button>
              ))}
            </div>
          )}
          {walk.taxon && (
            <p className="id-key__result" data-testid="idk-result">
              Ergebnis: <strong>{name(walk.taxon)}</strong>
            </p>
          )}
        </>
      ) : (
        keyList
      )}

      {mode === 'result' && (
        <div className="id-key__chips" role="group" aria-label="Art wählen">
          {taxa.map((t) => (
            <button
              key={t.id}
              type="button"
              data-testid={`idk-taxon-${t.id}`}
              className={`id-key__chip${input.taxon === t.id ? ' is-active' : ''}${fb && input.taxon === t.id ? (fb.ev.ok ? ' is-right' : ' is-wrong') : ''}`}
              aria-pressed={input.taxon === t.id}
              disabled={!editable}
              onClick={() => pick(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>
      )}

      {editable && (
        <div className="id-key__toolbar">
          {mode === 'walk' && (
            <button type="button" data-testid="idk-undo" className="id-key__tool" onClick={undo} disabled={input.path.length === 0}>
              Einen Schritt zurück
            </button>
          )}
          <button type="button" data-testid="idk-reset" className="id-key__tool" onClick={reset} disabled={!touched}>
            {mode === 'walk' ? 'Neu beginnen' : 'Zurücksetzen'}
          </button>
        </div>
      )}

      <p className="id-key__status" role="status" aria-live="polite" data-testid="idk-status">
        {editable ? message : ''}
      </p>

      {fb && evalSpec && mode === 'walk' && !fb.ev.ok && (
        <p className="id-key__legend" data-testid="idk-legend">
          Richtiger Weg: {idkPathText(idkWalk(couplets, evalSpec.solutionPath).steps)} → {name(evalSpec.solutionTaxon)}
        </p>
      )}
      {fb && fb.messages.length > 0 && (
        <ul className="id-key__hints" data-testid="idk-hints">
          {fb.messages.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
      )}
    </div>
  )
}
