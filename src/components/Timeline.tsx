import { useRef, useState } from 'react'
import type { UserInput } from '../curriculum/types'
import {
  TL_DRAG_THRESHOLD,
  tlEmptyInput,
  tlEvaluate,
  tlFeedback,
  tlFormat,
  tlUnitWord,
  tlFraction,
  tlKeyYear,
  tlOrderedSpan,
  tlSnap,
  tlSpanTap,
  tlTicks,
  tlTouched,
  tlYearAt,
  type TlAxis,
  type TlCard,
  type TlInputValue,
  type TlMode,
  type TlSpec,
} from '../lib/timelineLogic'
import './Timeline.css'

type TimelineValue = Extract<UserInput, { kind: 'timeline' }>

export interface TimelineProps {
  mode: TlMode
  axis: TlAxis
  /** 'place': the event cards in supply order (no years). */
  cards?: TlCard[]
  /** 'duration': the marked period. */
  given?: { from: number; to: number; label?: string }
  value: TimelineValue
  onChange: (value: UserInput) => void
  instruction?: string
  disabled?: boolean
  /** After checking only: the solution for the marks and the feedback sentences. */
  evalSpec?: TlSpec
}

const SPAN_ENDS: TlCard[] = [
  { id: 'a', label: 'Anfang' },
  { id: 'b', label: 'Ende' },
]

/** CSS position on the axis: the axis is inset by --tl-inset on both sides. */
const at = (fraction: number): string =>
  `calc(var(--tl-inset) + (100% - 2 * var(--tl-inset)) * ${Math.round(fraction * 10000) / 10000})`

/**
 * Timeline board. Every card (or end of the period) has its own row above the axis, so cards never cover each other however
 * close their years are; a guide line leads from the card down to its year. Cards: tap + tap on the board, drag, or arrow keys
 * (Shift = big step, Delete = back to the supply). Rows never change their place in the DOM.
 */
export const Timeline: React.FC<TimelineProps> = ({ mode, axis, cards = [], given, value, onChange, instruction, disabled = false, evalSpec }) => {
  const trackRef = useRef<HTMLDivElement | null>(null)
  const drag = useRef<{ pointerId: number; id: string | null; x: number; y: number; moved: boolean } | null>(null)
  const swallowClick = useRef(false)
  const [selected, setSelected] = useState<string | null>(null)

  const editable = !disabled
  const input: TlInputValue = {
    positions: value.positions ?? tlEmptyInput().positions,
    span: value.span ?? tlEmptyInput().span,
    duration: value.duration ?? '',
  }
  const rows = mode === 'place' ? cards : mode === 'span' ? SPAN_ENDS : []
  const touched = tlTouched(input)
  const fb = disabled && evalSpec ? { ev: tlEvaluate(evalSpec, input), messages: tlFeedback(evalSpec, input) } : null

  const yearOf = (id: string): number | null => {
    if (mode === 'span') return input.span[id === 'a' ? 0 : 1]
    return input.positions[id] ?? null
  }
  const emit = (patch: Partial<TlInputValue>) => onChange({ kind: 'timeline', ...input, ...patch })
  const setYear = (id: string, year: number | null) => {
    if (!editable || yearOf(id) === year) return
    if (mode === 'span') {
      emit({ span: id === 'a' ? [year, input.span[1]] : [input.span[0], year] })
      return
    }
    const positions = { ...input.positions }
    if (year === null) delete positions[id]
    else positions[id] = year
    emit({ positions })
  }

  const yearAtPointer = (clientX: number): number => {
    const r = trackRef.current?.getBoundingClientRect()
    const left = r?.left ?? 0
    const width = r && r.width > 0 ? r.width : 100
    const inset = r && r.width > 0 ? parseFloat(getComputedStyle(trackRef.current!).getPropertyValue('--tl-inset')) || 0 : 0
    return tlYearAt(axis, (clientX - left - inset) / (width - 2 * inset))
  }

  /** Middle of the axis for cards, the matching end for the two ends of a period: never depends on the solution. */
  const parkOf = (id: string): number =>
    mode === 'span' ? (id === 'a' ? axis.min : axis.max) : tlYearAt(axis, 0.5)

  const onDown = (id: string | null) => (e: React.PointerEvent) => {
    if (!editable || drag.current) return
    swallowClick.current = false
    if (id === null && mode !== 'span') return
    if (id !== null) e.stopPropagation()
    drag.current = { pointerId: e.pointerId, id, x: e.clientX, y: e.clientY, moved: false }
  }

  const onMove = (e: React.PointerEvent) => {
    const d = drag.current
    if (!d || e.pointerId !== d.pointerId || !editable) return
    if (!d.moved) {
      if (Math.abs(e.clientX - d.x) < TL_DRAG_THRESHOLD) return
      d.moved = true
      try {
        // Capture on the board: it is stable, the rows stay where they are in the DOM.
        trackRef.current?.setPointerCapture?.(e.pointerId)
      } catch {
        /* synthetic pointers have nothing to capture */
      }
    }
    const year = yearAtPointer(e.clientX)
    if (d.id === null) {
      emit({ span: [yearAtPointer(d.x), year] })
      setSelected('b')
    } else {
      setYear(d.id, year)
      setSelected(d.id)
    }
  }

  const finish = (e: React.PointerEvent) => {
    if (!drag.current || e.pointerId !== drag.current.pointerId) return
    // The click that follows a drag must not place or toggle anything.
    swallowClick.current = drag.current.moved
    drag.current = null
  }

  const swallowed = (): boolean => {
    if (!swallowClick.current) return false
    swallowClick.current = false
    return true
  }

  const tapBoard = (e: React.MouseEvent) => {
    if (!editable || swallowed()) return
    const year = yearAtPointer(e.clientX)
    if (selected !== null && rows.some((r) => r.id === selected) && (mode === 'place' || yearOf(selected) !== null)) {
      setYear(selected, year)
      return
    }
    if (mode !== 'span') return
    const span = tlSpanTap(input.span, year, axis)
    setSelected(input.span[0] === null ? 'b' : null)
    emit({ span })
  }

  const tapCard = (id: string) => (e: React.MouseEvent) => {
    e.stopPropagation()
    if (!editable || swallowed()) return
    setSelected(selected === id ? null : id)
  }

  const onCardKey = (id: string) => (e: React.KeyboardEvent) => {
    if (!editable) return
    if (e.key === 'Escape') {
      setSelected(null)
      return
    }
    const next = tlKeyYear(axis, yearOf(id), e.key, e.shiftKey, parkOf(id))
    if (next === undefined) return
    e.preventDefault()
    setSelected(id)
    setYear(id, next)
  }

  const nudge = (key: string, big: boolean) => () => {
    if (!editable || selected === null) return
    const current = yearOf(selected)
    const next = tlKeyYear(axis, current, key, big, parkOf(selected))
    if (typeof next === 'number') setYear(selected, next)
  }

  const reset = () => {
    if (!editable || !touched) return
    setSelected(null)
    onChange({ kind: 'timeline', ...tlEmptyInput() })
  }

  const isDate = (axis.unit ?? 'year') !== 'year'
  const fmt = (v: number) => tlFormat(axis, v)

  const [spanA, spanB] = tlOrderedSpan(input.span)
  const selectedLabel = rows.find((r) => r.id === selected)?.label

  const solutionYear = (id: string): number | null => {
    if (!fb || !evalSpec) return null
    if (evalSpec.mode === 'place') return evalSpec.events.find((x) => x.id === id)?.at ?? null
    if (evalSpec.mode === 'span') return id === 'a' ? evalSpec.from : evalSpec.to
    return null
  }
  const rowRight = (id: string): boolean => {
    if (!fb || !evalSpec) return false
    if (evalSpec.mode === 'place') return fb.ev.parts[evalSpec.events.findIndex((x) => x.id === id)] === true
    const y = yearOf(id)
    return y !== null && fb.ev.parts[y === spanA ? 0 : 1] === true
  }
  // After checking, "Anfang" is compared with the end the learner put earlier.
  const rowSolution = (id: string): number | null => {
    if (mode !== 'span' || spanA === null || spanB === null || input.span[0]! <= input.span[1]!) return solutionYear(id)
    return solutionYear(id === 'a' ? 'b' : 'a')
  }

  // Room for any date, without telling the right one.
  const longestYear = [axis.min, axis.max].map(fmt).sort((a, b) => b.length - a.length)[0]!

  const bar = (from: number, to: number, kind: string) => {
    const f = tlFraction(axis, from)
    const t = tlFraction(axis, to)
    return (
      <span
        className={`timeline__bar timeline__bar--${kind}`}
        data-testid={`tl-bar-${kind}`}
        style={{ left: at(f), width: `calc((100% - 2 * var(--tl-inset)) * ${Math.round((t - f) * 10000) / 10000})` }}
      />
    )
  }

  return (
    <div className="timeline">
      {instruction && <p className="timeline__instruction">{instruction}</p>}
      {mode === 'duration' && given && (
        <p className="timeline__given">
          {given.label ? <strong>{given.label}: </strong> : null}
          von {fmt(given.from)} bis {fmt(given.to)}
        </p>
      )}
      <div
        ref={trackRef}
        className={`timeline__board${editable && mode !== 'duration' ? ' is-editable' : ''}${fb ? ' has-feedback' : ''}`}
        data-testid="tl-board"
        role="group"
        aria-label={mode === 'place' ? 'Zeitstrahl: Ereignisse einordnen' : mode === 'span' ? 'Zeitstrahl: Zeitraum markieren' : 'Zeitstrahl'}
        onClick={tapBoard}
        onPointerDown={onDown(null)}
        onPointerMove={onMove}
        onPointerUp={finish}
        onPointerCancel={finish}
        onLostPointerCapture={finish}
      >
        {rows.map((card) => {
          const year = yearOf(card.id)
          const right = rowSolution(card.id)
          const ok = fb ? rowRight(card.id) : false
          const placed = year !== null
          const fraction = placed ? tlFraction(axis, year) : 0
          // Guide lines run through the rows below (behind their cards); the axis block covers what is below its line.
          const below = { bottom: '-1000px' }
          return (
            <div key={card.id} className="timeline__row">
              <div className="timeline__sizer" aria-hidden="true" data-text={[card.label, longestYear, ...(fb ? [`richtig: ${longestYear}`] : [])].join('\n')} />
              {placed && <span className="timeline__guide" style={{ left: at(fraction), ...below }} />}
              {fb && right !== null && <span className="timeline__target" data-testid="tl-target" style={{ left: at(tlFraction(axis, tlSnap(axis, right))), ...below }} />}
              <button
                type="button"
                className={`timeline__card${placed ? ' is-placed' : ''}${selected === card.id && editable ? ' is-selected' : ''}${fb ? (ok ? ' is-right' : ' is-wrong') : ''}`}
                data-testid="tl-card"
                data-id={card.id}
                style={placed ? { left: `clamp(var(--tl-card) / 2, ${at(fraction)}, 100% - var(--tl-card) / 2)` } : undefined}
                disabled={disabled}
                aria-pressed={editable ? selected === card.id : undefined}
                aria-label={`${card.label}: ${placed ? fmt(year) : 'noch nicht gelegt'}${editable ? `. Pfeiltasten ändern ${isDate ? 'das Datum' : 'das Jahr'}, mit Umschalt in großen Schritten.` : ''}`}
                onPointerDown={onDown(card.id)}
                onClick={tapCard(card.id)}
                onKeyDown={onCardKey(card.id)}
              >
                <span className="timeline__label">{card.label}</span>
                {placed && <span className="timeline__year">{fmt(year)}</span>}
                {fb && right !== null && !ok && <span className="timeline__right">richtig: {fmt(right)}</span>}
              </button>
            </div>
          )
        })}
        <div className="timeline__axis">
          <span className="timeline__line" />
          {mode === 'span' && spanA !== null && spanB !== null && bar(spanA, spanB, 'own')}
          {fb && evalSpec?.mode === 'span' && bar(evalSpec.from, evalSpec.to, 'solution')}
          {mode === 'duration' && given && bar(given.from, given.to, 'given')}
          {tlTicks(axis).map((t) => (
            <span key={`${t.top}-${t.bottom}-${t.fraction}`} className="timeline__tick" style={{ left: at(t.fraction) }}>
              <span>{t.top}</span>
              <span className="timeline__era">{t.bottom}</span>
            </span>
          ))}
        </div>
      </div>
      {isDate && mode !== 'duration' && (
        <p className="timeline__range">
          Zeitstrahl von {fmt(axis.min)} bis {fmt(axis.max)}
        </p>
      )}
      {editable && mode !== 'duration' && (
        <div className="timeline__toolbar">
          <button type="button" data-testid="tl-earlier-big" className="timeline__tool" disabled={selected === null} aria-label="Viel früher" onClick={nudge('ArrowLeft', true)}>
            «
          </button>
          <button type="button" data-testid="tl-earlier" className="timeline__tool" disabled={selected === null} onClick={nudge('ArrowLeft', false)}>
            ‹ früher
          </button>
          <button type="button" data-testid="tl-later" className="timeline__tool" disabled={selected === null} onClick={nudge('ArrowRight', false)}>
            später ›
          </button>
          <button type="button" data-testid="tl-later-big" className="timeline__tool" disabled={selected === null} aria-label="Viel später" onClick={nudge('ArrowRight', true)}>
            »
          </button>
          <button type="button" data-testid="tl-reset" className="timeline__tool" disabled={!touched} onClick={reset}>
            Zurücksetzen
          </button>
        </div>
      )}
      {editable && mode !== 'duration' && (
        <p className="timeline__status" role="status" aria-live="polite">
          {selected !== null && selectedLabel
            ? `${selectedLabel}: ${yearOf(selected) === null ? 'Tippe auf den Zeitstrahl.' : fmt(yearOf(selected)!)}`
            : ''}
        </p>
      )}
      {mode === 'duration' && (
        <label className="timeline__answer">
          Dauer in {tlUnitWord(axis, true)}
          <input
            type="text"
            inputMode="numeric"
            autoComplete="off"
            data-testid="tl-duration"
            className={`timeline__input${fb ? (fb.ev.ok ? ' is-right' : ' is-wrong') : ''}`}
            value={input.duration}
            disabled={disabled}
            onChange={(e) => emit({ duration: e.target.value })}
          />
        </label>
      )}
      {fb && fb.messages.length > 0 && (
        <ul className="timeline__hints" data-testid="tl-hints">
          {fb.messages.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
      )}
    </div>
  )
}
