import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { UserInput } from '../curriculum/types'
import {
  SW_ANIM_VIEWBOX,
  SW_CENTER,
  SW_HANDLE_RADIUS,
  SW_HIT_RADIUS,
  SW_SUB_CENTER,
  SW_VIEWBOX,
  swAngleOf,
  swAnimState,
  swAnimationPrims,
  swCompose,
  swDialBodyPrims,
  swDialLayout,
  swFormatDigital,
  swFormatReading,
  swFormatSeconds,
  swGrabOffset,
  swHandPrims,
  swHands,
  swKeyMinutes,
  swKeySeconds,
  swMinuteHandle,
  swMinutesFromAngle,
  swPoint,
  swSecondHandle,
  swSecondsFromAngle,
  swSplit,
  type Point,
  type StopwatchAnimation,
  type StopwatchMode,
  type StopwatchResolution,
  type SwPrim,
} from '../lib/stopwatchGeometry'
import {
  realClock,
  swParseReadAnswer,
  swReadFields,
  watchAnswerSeconds,
  watchIdle,
  watchReset,
  watchSeconds,
  watchStart,
  watchStop,
  watchStoppedAt,
  watchSyncWithValue,
  type StopwatchClock,
  type WatchState,
} from '../lib/stopwatchLogic'
import './Stopwatch.css'

type StopwatchValue = Extract<UserInput, { kind: 'stopwatch' }>

export interface StopwatchProps {
  mode: StopwatchMode
  /** Smallest division of the second dial (0.2 s or 0.1 s). */
  resolution: StopwatchResolution
  /** read / set: the time on the watch (read: shown by the hands); measure: the true duration of the process. */
  target: number
  /** measure: the process next to the watch. */
  animation?: StopwatchAnimation
  value: StopwatchValue
  onChange: (value: UserInput) => void
  instruction?: string
  disabled?: boolean
  /** Time / frame source; tests inject a fake clock. */
  clock?: StopwatchClock
  /** Overrides the prefers-reduced-motion media query (tests). */
  reducedMotion?: boolean
}

const blank: StopwatchValue = { kind: 'stopwatch', seconds: null, touched: false }

const renderPrim = (p: SwPrim, i: number, extraClass = '') => {
  const className = `stopwatch__${p.role}${extraClass}`
  switch (p.t) {
    case 'rect':
      return <rect key={i} className={className} x={p.x} y={p.y} width={p.w} height={p.h} rx={p.rx} pointerEvents="none" />
    case 'path':
      return <path key={i} className={className} d={p.d} pointerEvents="none" />
    case 'line':
      return <line key={i} className={className} x1={p.x1} y1={p.y1} x2={p.x2} y2={p.y2} pointerEvents="none" />
    case 'circle':
      return <circle key={i} className={className} cx={p.cx} cy={p.cy} r={p.r} pointerEvents="none" />
    case 'text':
      return (
        <text
          key={i}
          className={className}
          x={p.x}
          y={p.y}
          fontSize={p.size}
          textAnchor={p.anchor}
          dominantBaseline="central"
          pointerEvents="none"
        >
          {p.text}
        </text>
      )
  }
}

const ANIM_LABELS: Record<StopwatchAnimation['kind'], (a: StopwatchAnimation) => string> = {
  move: () => 'Ablauf: Ein Wagen fährt von der Startmarke zur Zielmarke',
  fall: (a) => (a.rolling ? 'Ablauf: Eine Kugel rollt eine Rampe hinab' : 'Ablauf: Eine Kugel fällt von der Startmarke zum Boden'),
  pendulum: () => 'Ablauf: Ein Pendel schwingt',
  signal: () => 'Ablauf: Ein Lichtblitz und ein Knall',
}

/** Follows the prefers-reduced-motion media query (default false until mounted). */
const useReducedMotion = (override?: boolean): boolean => {
  const [mq, setMq] = useState(false)
  useEffect(() => {
    if (override !== undefined || typeof window === 'undefined' || !window.matchMedia) return
    const m = window.matchMedia('(prefers-reduced-motion: reduce)')
    setMq(m.matches)
    const on = (e: MediaQueryListEvent) => setMq(e.matches)
    m.addEventListener?.('change', on)
    return () => m.removeEventListener?.('change', on)
  }, [override])
  return override ?? mq
}

/**
 * Stopwatch with a 0..60 s dial and a 0..30 min sub-dial.
 *   read: hands show the time, the learner types minutes (optional) and seconds (comma or point).
 *   set: the learner drags the second hand (snaps to the division) and the minute hand (whole minutes);
 *        arrow keys on the focused hand handle.
 *   measure: a live watch (Start / Stop / Reset buttons) next to an animated process; the stopped
 *        time is the answer. The process loops, or plays on demand with reduced motion.
 */
export const Stopwatch: React.FC<StopwatchProps> = ({
  mode,
  resolution,
  target,
  animation,
  value,
  onChange,
  instruction,
  disabled = false,
  clock = realClock,
  reducedMotion,
}) => {
  const svgRef = useRef<SVGSVGElement | null>(null)
  const drag = useRef<{ pointerId: number; hand: 'second' | 'minute'; offset: number } | null>(null)
  const layout = useMemo(() => swDialLayout(resolution), [resolution])
  const body = useMemo(() => swDialBodyPrims(), [])
  const reduced = useReducedMotion(reducedMotion)
  const set = mode === 'set'
  const read = mode === 'read'
  const measure = mode === 'measure'

  // ---- read mode fields
  const [fields, setFields] = useState(() => swReadFields(read ? value.seconds : null, true))

  // ---- measure mode state
  const [watch, setWatch] = useState<WatchState>(() => (measure && value.seconds !== null ? watchStoppedAt(value.seconds) : watchIdle()))
  const [now, setNow] = useState(0)
  const [play, setPlay] = useState<{ start: number; loop: boolean } | null>(null)

  const duration = target
  const anim = animation
  const animState = measure && anim && play ? swAnimState((now - play.start) / 1000, duration, play.loop) : { phase: 'idle' as const, t: 0 }
  const needsFrames =
    measure && !!anim && (watch.status === 'running' || (play !== null && (play.loop || animState.phase === 'playing')))

  useEffect(() => {
    if (!needsFrames) return
    let alive = true
    let handle = 0
    const frame = (t: number) => {
      if (!alive) return
      setNow(t)
      handle = clock.request(frame)
    }
    handle = clock.request(frame)
    return () => {
      alive = false
      clock.cancel(handle)
    }
  }, [needsFrames, clock])

  // Autoplay (looping) unless the learner prefers reduced motion; then "Ablauf abspielen" plays once.
  useEffect(() => {
    if (!measure || disabled) return
    if (reduced) {
      setPlay((p) => (p && p.loop ? null : p))
      return
    }
    const t = clock.now()
    setNow(t)
    setPlay({ start: t, loop: true })
  }, [measure, disabled, reduced, clock])

  // The answer was reset from outside (e.g. a retry): the internal clock starts again from zero.
  useEffect(() => {
    if (measure) setWatch((w) => watchSyncWithValue(w, value.seconds, value.touched))
  }, [measure, value.seconds, value.touched])

  const onPlay = useCallback(() => {
    const t = clock.now()
    setNow(t)
    setPlay({ start: t, loop: !reduced })
  }, [clock, reduced])

  const onStart = () => {
    if (disabled || watch.status === 'running') return
    const t = clock.now()
    setNow(t)
    setWatch(watchStart(watch, t))
    // Running = not finished: a stale earlier reading is not an answer.
    if (value.seconds !== null) onChange(blank)
  }

  const onStop = () => {
    if (disabled || watch.status !== 'running') return
    const t = clock.now()
    const next = watchStop(watch, t)
    setNow(t)
    setWatch(next)
    onChange({ kind: 'stopwatch', seconds: watchAnswerSeconds(next, t), touched: true })
  }

  const onReset = () => {
    if (disabled) return
    setWatch(watchReset())
    onChange(blank)
  }

  // ---- hands
  const cur = value.seconds !== null ? swSplit(value.seconds) : { minutes: 0, seconds: 0 }
  const latest = useRef(cur)
  latest.current = cur
  const liveSeconds = measure ? watchSeconds(watch, now) : 0
  const total = read ? target : measure ? liveSeconds : swCompose(cur.minutes, cur.seconds)
  const handPrims = set ? swHandPrims(cur.seconds, swCompose(cur.minutes, 0)) : swHandPrims(total)
  const secHandle = swSecondHandle(cur.seconds)
  const minHandle = swMinuteHandle(cur.minutes)

  const toSvg = (e: React.PointerEvent): Point => {
    const r = svgRef.current?.getBoundingClientRect()
    const sx = r && r.width > 0 ? SW_VIEWBOX.w / r.width : 1
    const sy = r && r.height > 0 ? SW_VIEWBOX.h / r.height : 1
    const cx = Number.isFinite(e.clientX) ? e.clientX : 0
    const cy = Number.isFinite(e.clientY) ? e.clientY : 0
    return { x: (cx - (r?.left ?? 0)) * sx, y: (cy - (r?.top ?? 0)) * sy }
  }

  const emit = (minutes: number, seconds: number) => {
    latest.current = { minutes, seconds }
    onChange({ kind: 'stopwatch', seconds: swCompose(minutes, seconds), touched: true })
  }

  const onDown = (e: React.PointerEvent, hand: 'second' | 'minute') => {
    if (disabled || !set || drag.current) return
    const centre = hand === 'second' ? SW_CENTER : SW_SUB_CENTER
    const deg = hand === 'second' ? (latest.current.seconds / 60) * 360 : latest.current.minutes * 12
    drag.current = { pointerId: e.pointerId, hand, offset: swGrabOffset(centre, toSvg(e), deg) }
    try {
      svgRef.current?.setPointerCapture?.(e.pointerId)
    } catch {
      /* synthetic pointers have nothing to capture */
    }
  }

  const onMove = (e: React.PointerEvent) => {
    const d = drag.current
    if (!d || disabled || e.pointerId !== d.pointerId) return
    const p = toSvg(e)
    if (d.hand === 'second') {
      const s = swSecondsFromAngle(resolution, swAngleOf(SW_CENTER, p), d.offset)
      if (s !== latest.current.seconds || !value.touched) emit(latest.current.minutes, s)
    } else {
      const m = swMinutesFromAngle(swAngleOf(SW_SUB_CENTER, p), d.offset)
      if (m !== latest.current.minutes || !value.touched) emit(m, latest.current.seconds)
    }
  }

  const onUp = (e: React.PointerEvent) => {
    if (drag.current && e.pointerId === drag.current.pointerId) drag.current = null
  }

  const onKeySecond = (e: React.KeyboardEvent) => {
    if (disabled || !set) return
    const next = swKeySeconds(resolution, e.key, latest.current.seconds)
    if (next === null) return
    e.preventDefault()
    emit(latest.current.minutes, next)
  }

  const onKeyMinute = (e: React.KeyboardEvent) => {
    if (disabled || !set) return
    const next = swKeyMinutes(e.key, latest.current.minutes)
    if (next === null) return
    e.preventDefault()
    emit(next, latest.current.seconds)
  }

  const onField = (kind: 'minutes' | 'seconds', raw: string) => {
    const next = { ...fields, [kind]: raw }
    setFields(next)
    onChange({ kind: 'stopwatch', seconds: swParseReadAnswer(next.minutes, next.seconds), touched: true })
  }

  const label = `Stoppuhr${read ? ': Zeit ablesen' : set ? ': Zeiger einstellen' : ''}`
  const solutionHands = disabled && set ? swHands(target) : null

  const dial = (
    <svg
      ref={svgRef}
      className={`stopwatch__svg${set ? ' stopwatch__svg--set' : ''}${measure ? ' stopwatch__svg--small' : ''}`}
      viewBox={`0 0 ${SW_VIEWBOX.w} ${SW_VIEWBOX.h}`}
      role="group"
      aria-label={label}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
      onLostPointerCapture={() => {
        drag.current = null
      }}
    >
      {body.map((p, i) => renderPrim(p, i))}
      <path className="stopwatch__tick" d={layout.ticksMinor} pointerEvents="none" />
      <path className="stopwatch__tick stopwatch__tick--second" d={layout.ticksSecond} pointerEvents="none" />
      <path className="stopwatch__tick stopwatch__tick--five" d={layout.ticksFive} pointerEvents="none" />
      <path className="stopwatch__tick stopwatch__tick--sub" d={layout.subTicks} pointerEvents="none" />
      <path className="stopwatch__tick stopwatch__tick--subFive" d={layout.subTicksFive} pointerEvents="none" />
      {layout.labels.map((l, i) => (
        <text
          key={i}
          className={`stopwatch__text stopwatch__text--${l.kind}`}
          x={l.x}
          y={l.y}
          fontSize={l.size}
          textAnchor={l.anchor}
          dominantBaseline="central"
          pointerEvents="none"
        >
          {l.text}
        </text>
      ))}
      {solutionHands && (
        <g className="stopwatch__solution" pointerEvents="none">
          <line x1={solutionHands.second.tail.x} y1={solutionHands.second.tail.y} x2={solutionHands.second.tip.x} y2={solutionHands.second.tip.y} />
          <line x1={solutionHands.minute.tail.x} y1={solutionHands.minute.tail.y} x2={solutionHands.minute.tip.x} y2={solutionHands.minute.tip.y} />
        </g>
      )}
      <g data-testid="stopwatch-hands" data-seconds={set ? swCompose(cur.minutes, cur.seconds) : undefined}>
        {handPrims.map((p, i) => renderPrim(p, i))}
      </g>
      {set && (
        <>
          <line
            className={`stopwatch__hit${disabled ? ' stopwatch__hit--disabled' : ''}`}
            data-testid="stopwatch-hit-line"
            x1={swPoint(SW_CENTER, 60, (cur.seconds / 60) * 360).x}
            y1={swPoint(SW_CENTER, 60, (cur.seconds / 60) * 360).y}
            x2={secHandle.x}
            y2={secHandle.y}
            strokeWidth={SW_HIT_RADIUS * 2}
            onPointerDown={(e) => onDown(e, 'second')}
          />
          <g
            data-testid="stopwatch-second-handle"
            className={`stopwatch__handle${disabled ? ' stopwatch__handle--disabled' : ''}`}
            tabIndex={disabled ? -1 : 0}
            role="slider"
            aria-label="Sekundenzeiger einstellen"
            aria-valuemin={0}
            aria-valuemax={60}
            aria-valuenow={cur.seconds}
            aria-valuetext={`${swFormatSeconds(cur.seconds, 1)} Sekunden`}
            aria-disabled={disabled || undefined}
            onKeyDown={onKeySecond}
          >
            <circle className="stopwatch__handle-hit" cx={secHandle.x} cy={secHandle.y} r={SW_HIT_RADIUS} onPointerDown={(e) => onDown(e, 'second')} />
            <circle className="stopwatch__handle-dot" cx={secHandle.x} cy={secHandle.y} r={SW_HANDLE_RADIUS} pointerEvents="none" />
          </g>
          <g
            data-testid="stopwatch-minute-handle"
            className={`stopwatch__handle${disabled ? ' stopwatch__handle--disabled' : ''}`}
            tabIndex={disabled ? -1 : 0}
            role="slider"
            aria-label="Minutenzeiger einstellen"
            aria-valuemin={0}
            aria-valuemax={29}
            aria-valuenow={cur.minutes}
            aria-valuetext={`${cur.minutes} ${cur.minutes === 1 ? 'Minute' : 'Minuten'}`}
            aria-disabled={disabled || undefined}
            onKeyDown={onKeyMinute}
          >
            <circle className="stopwatch__handle-hit" cx={minHandle.x} cy={minHandle.y} r={SW_HIT_RADIUS} onPointerDown={(e) => onDown(e, 'minute')} />
            <circle className="stopwatch__handle-dot stopwatch__handle-dot--minute" cx={minHandle.x} cy={minHandle.y} r={SW_HANDLE_RADIUS - 2} pointerEvents="none" />
          </g>
        </>
      )}
    </svg>
  )

  const animPrims = measure && anim ? swAnimationPrims(anim, duration, animState) : []
  const running = watch.status === 'running'
  const hasResult = watch.status === 'stopped'

  return (
    <div className={`stopwatch stopwatch--${mode}`}>
      {instruction && <p className="stopwatch__instruction">{instruction}</p>}
      {measure && anim && (
        <svg
          className="stopwatch__anim"
          data-testid="stopwatch-anim"
          data-phase={animState.phase}
          viewBox={`0 0 ${SW_ANIM_VIEWBOX.w} ${SW_ANIM_VIEWBOX.h}`}
          role="group"
          aria-label={ANIM_LABELS[anim.kind](anim)}
        >
          {animPrims.map((p, i) => renderPrim(p, i))}
        </svg>
      )}
      {measure && anim && (
        <button type="button" className="stopwatch__btn stopwatch__btn--play" onClick={onPlay}>
          Ablauf abspielen
        </button>
      )}
      {dial}
      {measure && (
        <>
          <div className="stopwatch__display" role="timer" aria-label="Stoppuhr-Anzeige" data-testid="stopwatch-display">
            {swFormatDigital(liveSeconds)}
          </div>
          <div className="stopwatch__buttons">
            <button type="button" className="stopwatch__btn stopwatch__btn--start" disabled={disabled || running} onClick={onStart}>
              Start
            </button>
            <button type="button" className="stopwatch__btn stopwatch__btn--stop" disabled={disabled || !running} onClick={onStop}>
              Stop
            </button>
            <button type="button" className="stopwatch__btn stopwatch__btn--reset" disabled={disabled || watch.status === 'idle'} onClick={onReset}>
              Zurücksetzen
            </button>
          </div>
          {hasResult && value.seconds !== null && <p className="stopwatch__result">Gemessen: {swFormatSeconds(value.seconds)} s</p>}
          {disabled && <p className="stopwatch__truth">Tatsächliche Dauer: {swFormatSeconds(duration)} s</p>}
        </>
      )}
      {set && (
        <p className="stopwatch__readout" data-testid="stopwatch-readout">
          Eingestellt: {swFormatReading(swCompose(cur.minutes, cur.seconds))}
        </p>
      )}
      {read && (
        <div className="stopwatch__answer">
          <label>
            <input
              type="text"
              inputMode="numeric"
              autoComplete="off"
              aria-label="Abgelesene Minuten (leer = 0)"
              value={fields.minutes}
              disabled={disabled}
              onChange={(e) => onField('minutes', e.target.value)}
            />
            <span aria-hidden="true">min</span>
          </label>
          <label>
            <input
              type="text"
              inputMode="decimal"
              autoComplete="off"
              aria-label="Abgelesene Sekunden"
              value={fields.seconds}
              disabled={disabled}
              onChange={(e) => onField('seconds', e.target.value)}
            />
            <span aria-hidden="true">s</span>
          </label>
        </div>
      )}
    </div>
  )
}

