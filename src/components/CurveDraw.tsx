import { useRef, useState } from 'react'
import type { UserInput } from '../curriculum/types'
import {
  CD_ANCHOR_R,
  CD_AXIS_FONT,
  CD_HIT_R,
  CD_POINT_FONT,
  CD_TICK_FONT,
  CD_TICK_X_Y,
  CD_TICK_Y_X,
  CD_VIEWBOX_H,
  CD_VIEWBOX_W,
  CD_X0,
  CD_X1,
  CD_X_TITLE_X,
  CD_X_TITLE_Y,
  CD_Y_BASE,
  CD_Y_TITLE_X,
  CD_Y_TITLE_Y,
  CD_Y_TOP,
  CD_DEFAULT_X_TOLERANCE,
  cdAddAnchor,
  cdBacktrack,
  cdCleanCurve,
  cdEvaluate,
  cdFormatNumber,
  cdInPlot,
  cdJoinStroke,
  cdKeyboardAnchor,
  cdLabelAnchorX,
  cdLabelledTicks,
  cdMissMarks,
  cdMoveAnchor,
  cdNearestAnchor,
  cdNudge,
  cdPchip,
  cdPolylinePoints,
  cdSortCurve,
  cdStrokeToCurve,
  cdSvgToX,
  cdSvgToY,
  cdTickValues,
  cdTouched,
  cdUncovered,
  cdXToSvg,
  cdYToSvg,
  type CdAxis,
  type CdBackground,
  type CdPoint,
  type CdSpec,
  type CdTolerance,
} from '../lib/curveDrawLogic'
import './CurveDraw.css'

type CurveDrawValue = Extract<UserInput, { kind: 'curveDraw' }>
type Mode = 'draw' | 'points'

export interface CurveDrawProps {
  xAxis: CdAxis
  yAxis: CdAxis
  /** x range the curve has to cover (default: the whole x axis). */
  domain?: [number, number]
  /** Given background curves / points. */
  background?: CdBackground
  /** Offered input styles (default both). */
  modes?: Mode[]
  value: CurveDrawValue
  onChange: (value: UserInput) => void
  instruction?: string
  disabled?: boolean
  /** After checking: reference curve to overlay (dashed). */
  reference?: CdPoint[]
  /** After checking: tolerance for the "outside the band" marks (only with a quantitative target). */
  tolerance?: CdTolerance
  xTolerance?: number
  /** After checking: spec for the list of unmet requirements (feature texts). */
  evalSpec?: CdSpec
}

/** Margin around the plot (viewBox units) in which a stroke may start. */
const CD_GRAB_PAD = 14
const MAX_HISTORY = 30

/**
 * Curve the learner draws: freehand (pointer / pen / finger) or through support points ("Punkte": tap to set, drag to move,
 * smooth monotone-preserving spline). Pointer events only. `value.curve` is empty while nothing was drawn.
 */
export const CurveDraw: React.FC<CurveDrawProps> = ({
  xAxis,
  yAxis,
  domain,
  background,
  modes,
  value,
  onChange,
  instruction,
  disabled = false,
  reference,
  tolerance,
  xTolerance = CD_DEFAULT_X_TOLERANCE,
  evalSpec,
}) => {
  const svgRef = useRef<SVGSVGElement | null>(null)
  const activePointer = useRef<number | null>(null)
  const stroke = useRef<Array<[number, number]> | null>(null)
  const drag = useRef<{ index: number; dx: number; dy: number } | null>(null)
  const [live, setLive] = useState<Array<[number, number]> | null>(null)
  const [selected, setSelected] = useState<number>(-1)
  const [history, setHistory] = useState<CurveDrawValue[]>([])
  const emitted = useRef<UserInput | null>(null)

  const offered: Mode[] = modes && modes.length > 0 ? modes : ['draw', 'points']
  const mode: Mode = offered.includes(value.mode) ? value.mode : offered[0]!
  const curve: CdPoint[] = cdCleanCurve(value.curve)
  const anchors: CdPoint[] = mode === 'points' ? cdSortCurve(cdCleanCurve(value.anchors)) : []
  const dom: [number, number] = domain ?? [xAxis.min, xAxis.max]
  const touched = cdTouched(curve)
  // The value was reset from outside (not by our own emit): forget undo history and selection.
  if (!touched && value !== emitted.current && (history.length > 0 || selected >= 0)) {
    setHistory([])
    setSelected(-1)
  }
  const selectedIndex = selected >= 0 && selected < anchors.length ? selected : -1

  const send = (v: UserInput) => {
    emitted.current = v
    onChange(v)
  }

  const emit = (next: Partial<CurveDrawValue>, record = true) => {
    if (record) setHistory([...history.slice(-(MAX_HISTORY - 1)), { ...value, mode, curve, anchors }])
    send({ kind: 'curveDraw', mode, curve, ...(anchors.length ? { anchors } : {}), ...next })
  }

  const emitAnchors = (list: CdPoint[], record = true) =>
    emit({ mode: 'points', anchors: list, curve: list.length > 0 ? cdPchip(list) : [] }, record)

  const toSvg = (e: React.PointerEvent): [number, number] => {
    const r = svgRef.current?.getBoundingClientRect()
    const sx = r && r.width > 0 ? CD_VIEWBOX_W / r.width : 1
    const sy = r && r.height > 0 ? CD_VIEWBOX_H / r.height : 1
    const cx = Number.isFinite(e.clientX) ? e.clientX : 0
    const cy = Number.isFinite(e.clientY) ? e.clientY : 0
    return [(cx - (r?.left ?? 0)) * sx, (cy - (r?.top ?? 0)) * sy]
  }

  const capture = (e: React.PointerEvent) => {
    try {
      // Capture on the svg: it never moves in the DOM.
      svgRef.current?.setPointerCapture?.(e.pointerId)
    } catch {
      /* synthetic pointers have nothing to capture */
    }
  }

  const onPlotDown = (e: React.PointerEvent) => {
    if (disabled || activePointer.current !== null) return
    activePointer.current = e.pointerId
    capture(e)
    const [sx, sy] = toSvg(e)
    if (mode === 'draw') {
      stroke.current = [[sx, sy]]
      setLive([[sx, sy]])
      return
    }
    // Support points: tap near a point grabs it, a tap elsewhere sets a new one (and can be dragged right away).
    const hit = cdNearestAnchor(anchors, sx, sy, xAxis, yAxis)
    if (hit >= 0) {
      drag.current = { index: hit, dx: cdXToSvg(anchors[hit]![0], xAxis) - sx, dy: cdYToSvg(anchors[hit]![1], yAxis) - sy }
      setSelected(hit)
      return
    }
    const p: CdPoint = [cdSvgToX(sx, xAxis), cdSvgToY(sy, yAxis)]
    const next = cdAddAnchor(anchors, p, xAxis)
    const index = next.findIndex((a) => a[0] === p[0] && a[1] === p[1])
    if (index < 0) {
      activePointer.current = null
      return
    }
    drag.current = { index, dx: 0, dy: 0 }
    setSelected(index)
    emitAnchors(next)
  }

  const onAnchorDown = (index: number) => (e: React.PointerEvent) => {
    if (disabled || activePointer.current !== null) return
    e.stopPropagation()
    activePointer.current = e.pointerId
    capture(e)
    const [sx, sy] = toSvg(e)
    // Keep the grab offset: the point does not jump under the finger.
    drag.current = { index, dx: cdXToSvg(anchors[index]![0], xAxis) - sx, dy: cdYToSvg(anchors[index]![1], yAxis) - sy }
    setSelected(index)
    setHistory([...history.slice(-(MAX_HISTORY - 1)), { ...value, mode, curve, anchors }])
  }

  const onMove = (e: React.PointerEvent) => {
    if (disabled || e.pointerId !== activePointer.current) return
    const [sx, sy] = toSvg(e)
    if (stroke.current) {
      stroke.current.push([sx, sy])
      setLive([...stroke.current])
      return
    }
    const g = drag.current
    if (g) {
      const p: CdPoint = [cdSvgToX(sx + g.dx, xAxis), cdSvgToY(sy + g.dy, yAxis)]
      emitAnchors(cdMoveAnchor(anchors, g.index, p, xAxis, yAxis), false)
    }
  }

  const finish = (e: React.PointerEvent) => {
    if (e.pointerId !== activePointer.current) return
    activePointer.current = null
    drag.current = null
    const raw = stroke.current
    stroke.current = null
    setLive(null)
    if (raw && !disabled) {
      const fresh = cdStrokeToCurve(raw, xAxis, yAxis)
      if (fresh.length >= 2) {
        const joined = cdJoinStroke(curve, fresh, xAxis, yAxis)
        // A stroke that is not a continuation replaces the curve, and so do support points of an earlier input.
        emit({ mode: 'draw', curve: joined, anchors: [] })
      }
    }
  }

  const onAnchorKey = (index: number) => (e: React.KeyboardEvent) => {
    if (disabled) return
    const dx = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    const dy = e.key === 'ArrowUp' ? 1 : e.key === 'ArrowDown' ? -1 : 0
    if (dx || dy) {
      e.preventDefault()
      const moved = cdNudge(anchors[index]!, dx, dy, e.shiftKey, xAxis, yAxis)
      emitAnchors(cdMoveAnchor(anchors, index, moved, xAxis, yAxis))
    } else if (e.key === 'Delete' || e.key === 'Backspace') {
      e.preventDefault()
      removeSelected(index)
    }
  }

  const removeSelected = (index = selectedIndex) => {
    if (disabled || index < 0) return
    const next = anchors.filter((_, i) => i !== index)
    setSelected(Math.min(index, next.length - 1))
    emitAnchors(next)
  }

  const addByKeyboard = () => {
    if (disabled) return
    const p = cdKeyboardAnchor(anchors, selectedIndex, xAxis, yAxis)
    const next = cdAddAnchor(anchors, p, xAxis)
    setSelected(next.findIndex((a) => a[0] === p[0] && a[1] === p[1]))
    emitAnchors(next)
  }

  const undo = () => {
    const prev = history[history.length - 1]
    if (!prev || disabled) return
    setHistory(history.slice(0, -1))
    setSelected(-1)
    send(prev)
  }

  const clear = () => {
    if (disabled || !touched) return
    setSelected(-1)
    emit({ curve: [], anchors: [] })
  }

  const switchMode = (m: Mode) => {
    if (disabled || m === mode) return
    send({ kind: 'curveDraw', mode: m, curve, ...(m === 'points' && value.anchors?.length ? { anchors: cdSortCurve(cdCleanCurve(value.anchors)) } : {}) })
  }

  const xTicks = cdTickValues(xAxis)
  const yTicks = cdTickValues(yAxis)
  const xLabelled = new Set(cdLabelledTicks(xAxis))
  const yLabelled = new Set(cdLabelledTicks(yAxis))
  const backwards = cdBacktrack(curve) > 0.02 * (dom[1] - dom[0])
  const showReference = disabled && !!reference && reference.length > 1
  const misses = showReference && touched && tolerance ? cdMissMarks(reference, curve, yAxis, tolerance, dom, xTolerance) : []
  const gaps = disabled && touched && showReference ? cdUncovered(curve, dom) : []
  const sortedCurve = cdSortCurve(curve)

  const feedback = showReference && touched && evalSpec ? cdEvaluate(evalSpec, curve) : null
  const hints = feedback && !feedback.ok ? feedback.messages : []

  const status = !touched
    ? ''
    : backwards
      ? 'Achtung: Die Kurve läuft an einer Stelle zurück. Ein Graph darf zu jedem x-Wert nur einen y-Wert haben, zeichne von links nach rechts.'
      : `Gezeichnet: x von ${cdFormatNumber(Math.round(sortedCurve[0]![0] * 100) / 100)} bis ${cdFormatNumber(Math.round(sortedCurve[sortedCurve.length - 1]![0] * 100) / 100)}`

  return (
    <div className="curve-draw">
      {instruction && <p className="curve-draw__instruction">{instruction}</p>}
      {!disabled && (
        <div className="curve-draw__toolbar">
          {offered.length > 1 &&
            offered.map((m) => (
              <button
                key={m}
                type="button"
                data-testid={`cd-mode-${m}`}
                className={`curve-draw__tool${mode === m ? ' is-active' : ''}`}
                aria-pressed={mode === m}
                onClick={() => switchMode(m)}
              >
                {m === 'draw' ? 'Zeichnen' : 'Punkte'}
              </button>
            ))}
          {offered.includes('points') && (
            <span className={`curve-draw__point-tools${mode === 'points' ? '' : ' is-reserved'}`} aria-hidden={mode === 'points' ? undefined : true}>
              <button type="button" data-testid="cd-add" className="curve-draw__tool" tabIndex={mode === 'points' ? 0 : -1} onClick={addByKeyboard} disabled={mode !== 'points' || anchors.length >= 14}>
                Punkt hinzufügen
              </button>
              <button type="button" data-testid="cd-remove" className="curve-draw__tool" tabIndex={mode === 'points' ? 0 : -1} onClick={() => removeSelected()} disabled={mode !== 'points' || selectedIndex < 0}>
                Punkt entfernen
              </button>
            </span>
          )}
          <button type="button" data-testid="cd-undo" className="curve-draw__tool" onClick={undo} disabled={history.length === 0}>
            Rückgängig
          </button>
          <button type="button" data-testid="cd-clear" className="curve-draw__tool" onClick={clear} disabled={!touched}>
            Löschen
          </button>
        </div>
      )}
      <svg
        ref={svgRef}
        className="curve-draw__svg"
        viewBox={`0 0 ${CD_VIEWBOX_W} ${CD_VIEWBOX_H}`}
        role="group"
        aria-label="Koordinatensystem: Kurve zeichnen"
        aria-disabled={disabled || undefined}
        onPointerMove={onMove}
        onPointerUp={finish}
        onPointerCancel={finish}
        onLostPointerCapture={finish}
      >
        {xTicks.map((v) => {
          const sx = cdXToSvg(v, xAxis)
          return (
            <g key={`x${v}`}>
              <line className={v === xAxis.min ? 'curve-draw__axis' : 'curve-draw__grid'} x1={sx} y1={CD_Y_TOP} x2={sx} y2={CD_Y_BASE} />
              {xLabelled.has(v) && (
                <text className="curve-draw__num" x={sx} y={CD_TICK_X_Y} textAnchor="middle" fontSize={CD_TICK_FONT}>
                  {cdFormatNumber(v)}
                </text>
              )}
            </g>
          )
        })}
        {yTicks.map((v) => {
          const sy = cdYToSvg(v, yAxis)
          return (
            <g key={`y${v}`}>
              <line className={v === yAxis.min ? 'curve-draw__axis' : 'curve-draw__grid'} x1={CD_X0} y1={sy} x2={CD_X1} y2={sy} />
              {yLabelled.has(v) && (
                <text className="curve-draw__num" x={CD_TICK_Y_X} y={sy + 4} textAnchor="end" fontSize={CD_TICK_FONT}>
                  {cdFormatNumber(v)}
                </text>
              )}
            </g>
          )
        })}
        {xAxis.label && (
          <text className="curve-draw__title" x={CD_X_TITLE_X} y={CD_X_TITLE_Y} textAnchor="end" fontSize={CD_AXIS_FONT}>
            {xAxis.label}
          </text>
        )}
        {yAxis.label && (
          <text className="curve-draw__title" x={CD_Y_TITLE_X} y={CD_Y_TITLE_Y} fontSize={CD_AXIS_FONT}>
            {yAxis.label}
          </text>
        )}
        {(background?.curves ?? []).map((c, i) => {
          const last = c.points[c.points.length - 1]
          return (
            <g key={`bc${i}`} pointerEvents="none">
              <polyline className={`curve-draw__given${c.dashed ? ' curve-draw__given--dashed' : ''}`} points={cdPolylinePoints(c.points, xAxis, yAxis)} />
              {c.label && last && (
                <text className="curve-draw__label" x={cdLabelAnchorX(cdXToSvg(last[0], xAxis), c.label)} y={cdYToSvg(last[1], yAxis) - 8} fontSize={CD_POINT_FONT}>
                  {c.label}
                </text>
              )}
            </g>
          )
        })}
        {(background?.points ?? []).map((p, i) => (
          <g key={`bp${i}`} pointerEvents="none">
            <circle className="curve-draw__given-point" cx={cdXToSvg(p.x, xAxis)} cy={cdYToSvg(p.y, yAxis)} r={CD_ANCHOR_R - 1} />
            {p.label && (
              <text className="curve-draw__label" x={cdLabelAnchorX(cdXToSvg(p.x, xAxis) + 9, p.label)} y={cdYToSvg(p.y, yAxis) - 8} fontSize={CD_POINT_FONT}>
                {p.label}
              </text>
            )}
          </g>
        ))}
        {/* The drawing area: only here the page does not scroll. A little larger than the plot, so that a stroke
            may start on (or just beside) an axis; the values are clamped to the axes. */}
        <rect
          className="curve-draw__plot"
          data-testid="cd-plot"
          x={CD_X0 - CD_GRAB_PAD}
          y={CD_Y_TOP - CD_GRAB_PAD}
          width={CD_X1 - CD_X0 + 2 * CD_GRAB_PAD}
          height={CD_Y_BASE - CD_Y_TOP + 2 * CD_GRAB_PAD}
          onPointerDown={onPlotDown}
        />
        {gaps.map(([a, b]) => (
          <rect
            key={`gap${a}`}
            className="curve-draw__gap"
            data-testid="cd-gap"
            x={cdXToSvg(a, xAxis)}
            y={CD_Y_TOP}
            width={Math.max(0, cdXToSvg(b, xAxis) - cdXToSvg(a, xAxis))}
            height={CD_Y_BASE - CD_Y_TOP}
            pointerEvents="none"
          />
        ))}
        {showReference && (
          <polyline className="curve-draw__reference" data-testid="cd-reference" points={cdPolylinePoints(reference!, xAxis, yAxis)} pointerEvents="none" />
        )}
        {touched && <polyline className="curve-draw__curve" data-testid="cd-curve" points={cdPolylinePoints(curve, xAxis, yAxis)} pointerEvents="none" />}
        {live && live.length > 1 && (
          <polyline
            className="curve-draw__curve curve-draw__curve--live"
            points={live.filter(([lx, ly]) => cdInPlot(lx, ly)).map(([lx, ly]) => `${Math.round(lx * 10) / 10},${Math.round(ly * 10) / 10}`).join(' ')}
            pointerEvents="none"
          />
        )}
        {misses.map((m) => {
          const cx = cdXToSvg(m.x, xAxis)
          const cy = cdYToSvg(m.y, yAxis)
          return (
            <path key={`miss${m.x}`} className="curve-draw__miss" data-testid="cd-miss" d={`M${cx - 6} ${cy - 6}L${cx + 6} ${cy + 6}M${cx + 6} ${cy - 6}L${cx - 6} ${cy + 6}`} pointerEvents="none" />
          )
        })}
        {mode === 'points' &&
          anchors.map((a, i) => {
            const cx = cdXToSvg(a[0], xAxis)
            const cy = cdYToSvg(a[1], yAxis)
            return (
              <g
                key={`a${i}`}
                data-testid="cd-anchor"
                data-index={i}
                className={`curve-draw__anchor${selectedIndex === i ? ' is-selected' : ''}`}
                tabIndex={disabled ? -1 : 0}
                role="slider"
                aria-label={`Stützpunkt ${i + 1}`}
                aria-orientation="vertical"
                aria-valuemin={yAxis.min}
                aria-valuemax={yAxis.max}
                aria-valuenow={a[1]}
                aria-valuetext={`x = ${cdFormatNumber(Math.round(a[0] * 100) / 100)}, y = ${cdFormatNumber(Math.round(a[1] * 100) / 100)}`}
                onPointerDown={onAnchorDown(i)}
                onKeyDown={onAnchorKey(i)}
                onFocus={() => setSelected(i)}
              >
                <circle className="curve-draw__anchor-dot" cx={cx} cy={cy} r={CD_ANCHOR_R} />
                <circle className="curve-draw__hit" data-testid="cd-hit" cx={cx} cy={cy} r={CD_HIT_R} />
              </g>
            )
          })}
      </svg>
      <p className="curve-draw__status" role="status" aria-live="polite" data-testid="cd-status">
        {status}
      </p>
      {showReference && (
        <p className="curve-draw__legend" data-testid="cd-legend">
          Gestrichelt: Sollkurve.
          {misses.length > 0 ? ` Mit × markiert: ${misses.length} Stellen, an denen deine Kurve zu weit davon entfernt ist.` : ''}
          {gaps.length > 0 ? ' Schraffiert: Bereich, den deine Kurve nicht abdeckt.' : ''}
        </p>
      )}
      {hints.length > 0 && (
        <ul className="curve-draw__hints" data-testid="cd-hints">
          {hints.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
      )}
    </div>
  )
}
