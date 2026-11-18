import { useMemo, useRef, useState } from 'react'
import type { UserInput } from '../curriculum/types'
import { parseNumber } from '../lib/num'
import {
  METER_HANDLE_RADIUS,
  METER_HIT_RADIUS,
  METER_NAMES,
  clampMeterValue,
  formatMeterNumber,
  isArcInstrument,
  meterBodyPrims,
  meterGrabOffset,
  meterHandlePoint,
  meterHitLine,
  meterKeyValue,
  meterLayout,
  meterPointerPrims,
  meterTickPath,
  meterValueFromPointer,
  type MeterInstrument,
  type MeterMode,
  type MeterOtherScale,
  type MeterPrim,
  type MeterSpec,
  type Point,
} from '../lib/meterGeometry'
import './MeterRead.css'

type MeterReadValue = Extract<UserInput, { kind: 'meterRead' }>

export interface MeterReadProps {
  mode: MeterMode
  instrument: MeterInstrument
  min: number
  max: number
  majorStep: number
  minorStep: number
  unit: string
  range?: string
  otherScale?: MeterOtherScale
  /** The reading: read mode shows the pointer here; set mode shows it on disabled/review. */
  target: number
  /** Set mode: where the instrument starts (default min); independent of the target. */
  startValue?: number
  value: MeterReadValue
  onChange: (value: UserInput) => void
  instruction?: string
  disabled?: boolean
}

const renderPrim = (p: MeterPrim, i: number, extraClass = '') => {
  const className = `meter-read__${p.role}${extraClass}`
  switch (p.t) {
    case 'rect':
      return <rect key={i} className={className} x={p.x} y={p.y} width={p.w} height={p.h} rx={p.rx} pointerEvents="none" />
    case 'path':
      return <path key={i} className={className} d={p.d} pointerEvents="none" />
    case 'line':
      return <line key={i} className={className} x1={p.x1} y1={p.y1} x2={p.x2} y2={p.y2} pointerEvents="none" />
    case 'circle':
      return <circle key={i} className={className} cx={p.cx} cy={p.cy} r={p.r} pointerEvents="none" />
  }
}

/**
 * Analog pointer instrument. read: the pointer is fixed, the learner types the value
 * (comma or point). set: the learner drags the pointer / marker / liquid column (or uses
 * the arrow keys on the handle); the value snaps to the smallest division. Pointer events
 * only; coordinates in SVG units.
 */
export const MeterRead: React.FC<MeterReadProps> = ({
  mode,
  instrument,
  min,
  max,
  majorStep,
  minorStep,
  unit,
  range,
  otherScale,
  target,
  startValue,
  value,
  onChange,
  instruction,
  disabled = false,
}) => {
  const svgRef = useRef<SVGSVGElement | null>(null)
  const drag = useRef<{ pointerId: number; offset: number } | null>(null)
  const spec: MeterSpec = useMemo(
    () => ({ instrument, min, max, majorStep, minorStep, unit, ...(range ? { range } : {}), ...(otherScale ? { otherScale } : {}) }),
    [instrument, min, max, majorStep, minorStep, unit, range, otherScale],
  )
  const layout = useMemo(() => meterLayout(spec), [spec])
  const body = useMemo(() => meterBodyPrims(spec), [spec])
  const [text, setText] = useState(
    mode === 'read' && value.value !== null ? String(value.value).replace('.', ',') : '',
  )

  const set = mode === 'set'
  const arc = isArcInstrument(instrument)
  const start = startValue ?? min
  // set: the learner's value (start until touched); read: the fixed reading.
  const shown = set ? clampMeterValue(spec, value.value ?? start) : clampMeterValue(spec, target)
  const handle = meterHandlePoint(spec, shown)
  const hit = meterHitLine(spec, shown)

  const toSvg = (e: React.PointerEvent): Point => {
    const r = svgRef.current?.getBoundingClientRect()
    const sx = r && r.width > 0 ? layout.viewBox.w / r.width : 1
    const sy = r && r.height > 0 ? layout.viewBox.h / r.height : 1
    const cx = Number.isFinite(e.clientX) ? e.clientX : 0
    const cy = Number.isFinite(e.clientY) ? e.clientY : 0
    return { x: (cx - (r?.left ?? 0)) * sx, y: (cy - (r?.top ?? 0)) * sy }
  }

  const emit = (v: number) => onChange({ kind: 'meterRead', value: v, touched: true })

  const onDown = (e: React.PointerEvent) => {
    if (disabled || !set || drag.current) return
    drag.current = { pointerId: e.pointerId, offset: meterGrabOffset(spec, toSvg(e), shown) }
    try {
      svgRef.current?.setPointerCapture?.(e.pointerId)
    } catch {
      /* synthetic pointers have nothing to capture */
    }
  }

  const onMove = (e: React.PointerEvent) => {
    const d = drag.current
    if (!d || disabled || e.pointerId !== d.pointerId) return
    const v = meterValueFromPointer(spec, toSvg(e), d.offset)
    if (v !== shown || !value.touched) emit(v)
  }

  const onUp = (e: React.PointerEvent) => {
    if (drag.current && e.pointerId === drag.current.pointerId) drag.current = null
  }

  const onKey = (e: React.KeyboardEvent) => {
    if (disabled || !set) return
    const next = meterKeyValue(spec, e.key, shown)
    if (next === null) return
    e.preventDefault()
    emit(next)
  }

  const onText = (raw: string) => {
    setText(raw)
    onChange({ kind: 'meterRead', value: parseNumber(raw), touched: true })
  }

  const name = METER_NAMES[instrument]
  const label = `${name}${range ? `, ${range}` : ''}${set ? ': Zeiger einstellen' : ': Wert ablesen'}`
  const tickMinor = meterTickPath(layout, false)
  const tickMajor = meterTickPath(layout, true)
  const solution = disabled && set ? meterPointerPrims(spec, target, false) : []

  return (
    <div className="meter-read">
      {instruction && <p className="meter-read__instruction">{instruction}</p>}
      <svg
        ref={svgRef}
        className={`meter-read__svg meter-read__svg--${arc ? 'arc' : 'linear'}${set ? ' meter-read__svg--set' : ''}`}
        viewBox={`0 0 ${layout.viewBox.w} ${layout.viewBox.h}`}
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
        <path className="meter-read__tick" d={tickMinor} pointerEvents="none" />
        <path className="meter-read__tick meter-read__tick--major" d={tickMajor} pointerEvents="none" />
        {layout.labels.map((l, i) => (
          <text
            key={i}
            className={`meter-read__text meter-read__text--${l.kind}`}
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
        {solution.map((p, i) => renderPrim(p, i, ' meter-read__solution'))}
        <g data-testid="meter-pointer" data-value={set ? shown : undefined}>
          {meterPointerPrims(spec, shown, set).map((p, i) => renderPrim(p, i))}
        </g>
        {set && (
          <>
            <line
              className={`meter-read__hit${disabled ? ' meter-read__hit--disabled' : ''}`}
              data-testid="meter-hit-line"
              x1={hit.x1}
              y1={hit.y1}
              x2={hit.x2}
              y2={hit.y2}
              strokeWidth={METER_HIT_RADIUS * 2}
              onPointerDown={onDown}
            />
            <g
              data-testid="meter-handle"
              className={`meter-read__handle${disabled ? ' meter-read__handle--disabled' : ''}`}
              tabIndex={disabled ? -1 : 0}
              role="slider"
              aria-label={`${name}: Wert einstellen`}
              aria-valuemin={min}
              aria-valuemax={max}
              aria-valuenow={shown}
              aria-valuetext={`${formatMeterNumber(shown)} ${unit}`}
              aria-disabled={disabled || undefined}
              onKeyDown={onKey}
            >
              <circle className="meter-read__handle-hit" cx={handle.x} cy={handle.y} r={METER_HIT_RADIUS} onPointerDown={onDown} />
              <circle className="meter-read__handle-dot" cx={handle.x} cy={handle.y} r={METER_HANDLE_RADIUS} pointerEvents="none" />
            </g>
          </>
        )}
      </svg>
      {mode === 'read' && (
        <label className="meter-read__answer">
          <input
            type="text"
            inputMode="decimal"
            autoComplete="off"
            aria-label={`Abgelesener Wert in ${unit}`}
            value={text}
            disabled={disabled}
            onChange={(e) => onText(e.target.value)}
          />
          <span aria-hidden="true">{unit}</span>
        </label>
      )}
    </div>
  )
}
