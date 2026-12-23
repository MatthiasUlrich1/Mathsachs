import { useState } from 'react'
import type { UserInput } from '../curriculum/types'
import {
  CS_DASHES,
  CS_FONT,
  CS_KINDS,
  CS_LABEL_FONT,
  CS_LINE_H,
  CS_W,
  csAssign,
  csBoxName,
  csEmptyInput,
  csEvaluate,
  csFeedback,
  csKey,
  csNames,
  csPlace,
  csRoute,
  csSentence,
  csToggleArrow,
  csToggleMark,
  csTouched,
  type CsBox,
  type CsInputValue,
  type CsKind,
  type CsPicture,
  type CsRelation,
  type CsSpec,
  type CsView,
} from '../lib/constitutionLogic'
import './ConstitutionScheme.css'

type ConstitutionValue = Extract<UserInput, { kind: 'constitution' }>

export interface ConstitutionSchemeProps extends CsView {
  value: ConstitutionValue
  onChange: (value: UserInput) => void
  instruction?: string
  disabled?: boolean
  /** After checking only: the solution for the marks and the feedback sentences. */
  evalSpec?: CsSpec
}

type State = 'right' | 'wrong' | 'missed' | null

const Sample: React.FC<{ styles: CsKind[]; kind: CsKind }> = ({ styles, kind }) => (
  <svg className="cs__sample" viewBox="0 0 34 10" aria-hidden="true">
    <line x1="1" y1="5" x2="26" y2="5" strokeDasharray={CS_DASHES[styles.indexOf(kind)] || undefined} />
    <polygon points="33,5 24,1 24,9" />
  </svg>
)

export const ConstitutionScheme: React.FC<ConstitutionSchemeProps> = ({
  mode,
  ask,
  picture,
  before,
  chips,
  kinds,
  styles,
  categories,
  items,
  value,
  onChange,
  instruction,
  disabled = false,
  evalSpec,
}) => {
  const [chip, setChip] = useState<string | null>(null)
  const [box, setBox] = useState<string | null>(null)
  const [start, setStart] = useState<string | null>(null)
  const [activeKind, setKind] = useState<CsKind | null>(null)
  const [activeCategory, setCategory] = useState<string | null>(null)
  const [message, setMessage] = useState('')

  const editable = !disabled
  const input: CsInputValue = { placed: value.placed ?? {}, arrows: value.arrows ?? [], classes: value.classes ?? {}, marked: value.marked ?? [] }
  const touched = csTouched(input)
  const kind = activeKind ?? kinds[0]
  const category = categories.find((c) => c.id === activeCategory) ?? categories[0]
  const fb = disabled && evalSpec ? { spec: evalSpec, ev: csEvaluate(evalSpec, input), messages: csFeedback(evalSpec, input) } : null
  const names = csNames(picture)
  const arrowItems = ask === 'mark' && items.some((i) => i.includes('>'))
  const chipOf = (id: string | undefined) => chips.find((c) => c.id === id)
  const boxOf = (id: string) => picture.boxes.find((b) => b.id === id)!
  const nameOf = (id: string) => csBoxName(boxOf(id))
  const relationName = (key: string) => {
    const rel = picture.relations.find((r) => csKey(r) === key)!
    return csSentence(names, rel)
  }

  const emit = (next: CsInputValue) => onChange({ kind: 'constitution', ...next })

  const stateOf = (id: string): State => {
    if (!fb) return null
    if (ask === 'place') {
      if (!(id in fb.spec.answers)) return null
      const got = input.placed[id]
      return !got ? 'missed' : got === fb.spec.answers[id] ? 'right' : 'wrong'
    }
    if (ask === 'classify') {
      if (!(id in fb.spec.answers)) return null
      const got = input.classes[id]
      return !got ? 'missed' : got === fb.spec.answers[id] ? 'right' : 'wrong'
    }
    if (ask === 'mark') {
      const wanted = fb.spec.targets.includes(id)
      if (!input.marked.includes(id)) return wanted ? 'missed' : null
      return wanted ? 'right' : 'wrong'
    }
    return null
  }

  const interactiveBox = (id: string): boolean => (ask === 'arrows' ? true : arrowItems ? false : items.includes(id))

  const tapBox = (id: string) => {
    if (!editable || !interactiveBox(id)) return
    if (ask === 'place') {
      const active = chip
      if (active) {
        emit(csPlace(input, id, active))
        setMessage(`${chipOf(active)!.text} in ${nameOf(id)} gesetzt.`)
        setChip(null)
        setBox(null)
      } else if (input.placed[id]) {
        emit(csPlace(input, id, null))
        setMessage(`${nameOf(id)} geleert.`)
        setBox(null)
      } else {
        setBox(box === id ? null : id)
        setMessage(box === id ? 'Auswahl aufgehoben.' : `${nameOf(id)} gewählt. Jetzt einen Begriff antippen.`)
      }
      return
    }
    if (ask === 'arrows') {
      if (!start) {
        setStart(id)
        setMessage(`Start: ${nameOf(id)}. Jetzt den Zielkasten wählen.`)
        return
      }
      setStart(null)
      if (start === id) {
        setMessage('Start aufgehoben.')
        return
      }
      const rel: CsRelation = { from: start, to: id, kind: kind! }
      if (picture.relations.some((r) => csKey(r) === csKey(rel))) {
        setMessage('Dieser Pfeil ist schon vorgegeben.')
        return
      }
      const next = csToggleArrow(input, start, id, kind!)
      emit(next)
      setMessage(`${csSentence(names, rel)}: ${next.arrows.length > input.arrows.length ? 'gezeichnet' : 'entfernt'}.`)
      return
    }
    if (ask === 'classify') {
      const next = csAssign(input, id, category!.id)
      emit(next)
      setMessage(`${nameOf(id)}: ${next.classes[id] ? category!.label : 'Zuordnung entfernt'}.`)
      return
    }
    const next = csToggleMark(input, id)
    emit(next)
    setMessage(`${nameOf(id)}: ${next.marked.includes(id) ? 'markiert' : 'Markierung entfernt'}.`)
  }

  const tapChip = (id: string) => {
    if (!editable) return
    if (box) {
      emit(csPlace(input, box, id))
      setMessage(`${chipOf(id)!.text} in ${nameOf(box)} gesetzt.`)
      setBox(null)
      setChip(null)
      return
    }
    setChip(chip === id ? null : id)
    setMessage(chip === id ? 'Auswahl aufgehoben.' : `${chipOf(id)!.text} gewählt. Jetzt einen Kasten antippen.`)
  }

  const removeArrow = ([from, to, k]: [string, string, string]) => {
    if (!editable) return
    emit(csToggleArrow(input, from, to, k))
    setMessage('Pfeil entfernt.')
  }

  const reset = () => {
    if (!editable || !touched) return
    setChip(null)
    setBox(null)
    setStart(null)
    setMessage('Alles zurückgesetzt.')
    emit(csEmptyInput())
  }

  const onKey = (run: () => void) => (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      run()
    } else if (e.key === 'Escape') {
      setChip(null)
      setBox(null)
      setStart(null)
      setMessage('Auswahl aufgehoben.')
    }
  }

  /** Text of a box on screen and in the list: own answer and, after checking, the verdict. */
  const describe = (id: string): string => {
    const state = stateOf(id)
    const parts: string[] = []
    if (ask === 'place') parts.push(chipOf(input.placed[id])?.text ?? 'leer')
    else if (ask === 'classify') {
      const c = categories.find((x) => x.id === input.classes[id])
      if (c) parts.push(`${c.code} ${c.label}`)
    } else if (ask === 'mark' && input.marked.includes(id)) parts.push('markiert')
    else if (ask === 'arrows' && start === id) parts.push('Start')
    if (fb && state) {
      if (state === 'right') parts.push('✓ richtig')
      else if (ask === 'place') parts.push(`${state === 'wrong' ? '✗' : 'fehlt'}: ${chipOf(fb.spec.answers[id])?.text}`)
      else if (ask === 'classify') parts.push(`${state === 'wrong' ? '✗' : 'fehlt'}: ${categories.find((c) => c.id === fb.spec.answers[id])?.label}`)
      else parts.push(state === 'wrong' ? '✗ falsch' : 'fehlt')
    }
    return parts.join(' · ')
  }

  const boxNode = (b: CsBox, live: boolean) => {
    const clickable = live && editable && interactiveBox(b.id)
    const state = live ? stateOf(b.id) : null
    const placed = live && b.blank ? chipOf(input.placed[b.id]) : undefined
    const selected = live && (box === b.id || start === b.id)
    const marked = live && ask === 'mark' && input.marked.includes(b.id)
    const lines = b.blank ? (placed?.lines ?? []) : b.lines
    const status = live && (ask === 'classify' || (ask === 'mark' && !arrowItems))
    const code = ask === 'classify' ? categories.find((c) => c.id === input.classes[b.id])?.code : marked ? '●' : undefined
    const verdict = state === 'right' ? '✓' : state === 'wrong' ? '✗' : state === 'missed' ? '!' : ''
    const textH = status ? b.h - 12 : b.h
    const top = b.y + textH / 2 - ((lines.length - 1) * CS_LINE_H) / 2 + CS_FONT * 0.36
    const cls = `cs__box${b.blank ? ' is-blank' : ''}${placed ? ' is-filled' : ''}${selected ? ' is-selected' : ''}${marked ? ' is-marked' : ''}${state ? ` is-${state}` : ''}${clickable ? ' is-open' : ''}`
    return (
      <g
        key={b.id}
        className={cls}
        data-testid={live ? 'cs-box' : 'cs-box-before'}
        data-id={b.id}
        {...(clickable
          ? {
              role: 'button',
              tabIndex: 0,
              'aria-label': [csBoxName(b), describe(b.id)].filter(Boolean).join(', '),
              'aria-pressed': selected || marked,
              onClick: () => tapBox(b.id),
              onKeyDown: onKey(() => tapBox(b.id)),
            }
          : {})}
      >
        <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={b.group ? 16 : 4} />
        {lines.map((l, i) => (
          <text key={i} x={b.x + b.w / 2} y={top + i * CS_LINE_H} textAnchor="middle" fontSize={CS_FONT}>
            {l}
          </text>
        ))}
        {b.blank && !placed && (
          <text className="cs__empty" x={b.x + b.w / 2} y={b.y + b.h / 2 + 5} textAnchor="middle" fontSize={15}>
            {b.nr}
          </text>
        )}
        {status && (code || verdict) && (
          <text className="cs__code" x={b.x + b.w / 2} y={b.y + b.h - 5} textAnchor="middle" fontSize={CS_FONT}>
            {[code, verdict].filter(Boolean).join(' ')}
          </text>
        )}
        {!status && verdict && (
          <text className="cs__code" x={b.x + b.w - 2} y={b.y + 9} textAnchor="end" fontSize={10}>
            {verdict}
          </text>
        )}
      </g>
    )
  }

  const board = (p: CsPicture, live: boolean) => {
    // Fixed arrows first, so they keep their place whatever the learner draws.
    type Drawn = CsRelation & { look: 'given' | 'own' | 'missing'; state?: State }
    const relations: Drawn[] = p.relations.map((r) => ({ ...r, look: 'given' }))
    if (live && ask === 'arrows') {
      for (const [from, to, k] of input.arrows) {
        if (!p.boxes.some((b) => b.id === from) || !p.boxes.some((b) => b.id === to) || !(k in CS_KINDS)) continue
        const rel = { from, to, kind: k as CsKind }
        const state: State = fb ? (fb.spec.missing.some((m) => csKey(m) === csKey(rel)) ? 'right' : 'wrong') : null
        relations.push({ ...rel, look: 'own', state })
      }
      if (fb) {
        const drawn = new Set(input.arrows.map(([from, to, k]) => csKey({ from, to, kind: k })))
        for (const m of fb.spec.missing) if (!drawn.has(csKey(m))) relations.push({ ...m, look: 'missing' })
      }
    }
    const routes = csRoute(p, relations)
    const lineState = (r: Drawn): State => (live && arrowItems && r.look === 'given' ? stateOf(csKey(r)) : (r.state ?? null))
    const classesOf = (r: Drawn) => {
      const state = lineState(r)
      return `cs__arrow cs__arrow--${r.look}${state ? ` is-${state}` : ''}${live && arrowItems && input.marked.includes(csKey(r)) ? ' is-marked' : ''}`
    }
    return (
      <svg className="cs__svg" viewBox={`0 0 ${CS_W} ${p.height}`} role="group" aria-label={live ? p.alt : `Vergleichsschema: ${p.title}, ${p.year}`} data-testid={live ? 'cs-scheme' : 'cs-scheme-before'}>
        {routes.map((route, i) => {
          const r = relations[i]!
          return (
            <g key={`${r.look}-${csKey(r)}`} className={classesOf(r)} data-testid={`cs-arrow-${r.look}`} data-edge={csKey(r)} role="img" aria-label={csSentence(csNames(p), r)}>
              <polyline points={route.points.map((q) => q.join(',')).join(' ')} strokeDasharray={CS_DASHES[styles.indexOf(r.kind)] || undefined} />
              <polygon points={route.head} />
            </g>
          )
        })}
        {p.boxes.map((b) => boxNode(b, live))}
        {/* labels above everything: they were placed where no box and no other line is */}
        {routes.map((route, i) => {
          const r = relations[i]!
          const state = lineState(r)
          return (
            <g key={`l-${r.look}-${csKey(r)}`} className={`${classesOf(r)} cs__label`} aria-hidden="true">
              <rect x={route.label.x} y={route.label.y} width={route.label.w} height={route.label.h} rx={3} />
              <text x={route.label.x + route.label.w / 2} y={route.label.y + route.label.h - 3} textAnchor="middle" fontSize={CS_LABEL_FONT}>
                {route.label.text}
              </text>
              {state && state !== 'missed' && (
                <text className="cs__verdict" x={route.label.x + route.label.w + 1} y={route.label.y + route.label.h - 2} fontSize={12}>
                  {state === 'right' ? '✓' : '✗'}
                </text>
              )}
            </g>
          )
        })}
      </svg>
    )
  }

  const figure = (p: CsPicture, live: boolean, label?: string) => (
    <figure className="cs__figure">
      <figcaption className="cs__head">
        <strong>{label ? `${label}: ${p.title}` : p.title}</strong>
        <span>{p.year}</span>
        <span className="cs__note">vereinfachtes Schema</span>
      </figcaption>
      {board(p, live)}
    </figure>
  )

  const row = (id: string, nr: number, title: string, text: string, pressed: boolean, state: State) => (
    <li key={id}>
      <button
        type="button"
        className={`cs__item${pressed ? ' is-marked' : ''}${state ? ` is-${state}` : ''}`}
        data-testid="cs-item"
        data-id={id}
        aria-pressed={editable ? pressed : undefined}
        disabled={disabled}
        onClick={() => {
          if (!arrowItems) return tapBox(id)
          const next = csToggleMark(input, id)
          emit(next)
          setMessage(`${title}: ${next.marked.includes(id) ? 'markiert' : 'Markierung entfernt'}.`)
        }}
      >
        <span className="cs__nr">{nr}</span>
        <span className="cs__body">
          <span>{title}</span>
          {text && <span className="cs__status">{text}</span>}
        </span>
      </button>
    </li>
  )

  const listItems = ask === 'arrows' ? picture.boxes.map((b) => b.id) : items

  return (
    <div className="cs">
      {instruction && <p className="cs__instruction">{instruction}</p>}
      {styles.length > 0 && (
        <ul className="cs__legend" aria-label="Pfeilarten">
          {styles.map((k) => (
            <li key={k}>
              <Sample styles={styles} kind={k} />
              <span>
                {CS_KINDS[k].word} ({CS_KINDS[k].code})
              </span>
            </li>
          ))}
        </ul>
      )}
      {ask === 'arrows' && editable && (
        <div className="cs__chips" role="group" aria-label="Pfeilart wählen">
          {kinds.map((k) => (
            <button key={k} type="button" className={`cs__chip${kind === k ? ' is-active' : ''}`} data-testid="cs-kind" data-id={k} aria-pressed={kind === k} onClick={() => setKind(k)}>
              <Sample styles={styles} kind={k} />
              {CS_KINDS[k].word}
            </button>
          ))}
        </div>
      )}
      {ask === 'classify' && (
        <div className="cs__chips" role="group" aria-label="Kategorie wählen">
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              className={`cs__chip${editable && category?.id === c.id ? ' is-active' : ''}`}
              data-testid="cs-category"
              data-id={c.id}
              aria-pressed={editable ? category?.id === c.id : undefined}
              disabled={disabled}
              onClick={() => setCategory(c.id)}
            >
              <b>{c.code}</b> {c.label}
            </button>
          ))}
        </div>
      )}
      {ask === 'place' && editable && (
        <div className="cs__chips" role="group" aria-label="Begriffe">
          {chips.map((c) => {
            const used = Object.values(input.placed).includes(c.id)
            return (
              <button key={c.id} type="button" className={`cs__chip${chip === c.id ? ' is-active' : ''}${used ? ' is-used' : ''}`} data-testid="cs-chip" data-id={c.id} aria-pressed={chip === c.id} onClick={() => tapChip(c.id)}>
                {c.text}
                {used && <span className="cs__used"> (gesetzt)</span>}
              </button>
            )
          })}
        </div>
      )}
      <div className={`cs__figures${before ? ' cs__figures--two' : ''}`} data-mode={mode}>
        {before && figure(before, false, 'Vorher')}
        {figure(picture, true, before ? 'Nachher' : undefined)}
      </div>
      <ul className="cs__list" aria-label={arrowItems ? 'Beziehungen' : 'Kästen'}>
        {listItems.map((id, i) =>
          arrowItems
            ? row(id, i + 1, relationName(id), describe(id), input.marked.includes(id), stateOf(id))
            : row(
                id,
                boxOf(id).nr,
                nameOf(id),
                describe(id),
                ask === 'mark' ? input.marked.includes(id) : ask === 'classify' ? !!input.classes[id] : ask === 'place' ? box === id || !!input.placed[id] : start === id,
                stateOf(id),
              ),
        )}
      </ul>
      {ask === 'arrows' && input.arrows.length > 0 && (
        <ul className="cs__list cs__list--arrows" aria-label="Deine Pfeile">
          {input.arrows.map((a) => {
            const rel = { from: a[0], to: a[1], kind: a[2] }
            const state: State = fb ? (fb.spec.missing.some((m) => csKey(m) === csKey(rel)) ? 'right' : 'wrong') : null
            return (
              <li key={csKey(rel)}>
                <button type="button" className={`cs__item${state ? ` is-${state}` : ''}`} data-testid="cs-own" disabled={disabled} onClick={() => removeArrow(a)}>
                  <span className="cs__body">
                    <span>{csSentence(names, rel)}</span>
                    <span className="cs__status">{editable ? 'Entfernen' : state === 'right' ? '✓ richtig' : state === 'wrong' ? '✗ falsch' : ''}</span>
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      )}
      {editable && (
        <button type="button" className="cs__tool" data-testid="cs-reset" disabled={!touched} onClick={reset}>
          Zurücksetzen
        </button>
      )}
      <p className="cs__status-line" role="status" aria-live="polite" data-testid="cs-status">
        {editable ? message : ''}
      </p>
      {fb && (
        <ul className="cs__hints" data-testid="cs-hints">
          {fb.messages.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
      )}
    </div>
  )
}
