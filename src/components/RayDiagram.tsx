import { useMemo, useRef } from 'react'
import type { UserInput } from '../curriculum/types'
import {
  RAY_ELEMENT_NAMES,
  RAY_HANDLE_RADIUS,
  RAY_HIT_RADIUS,
  RAY_IMAGE_KEY_START,
  RAY_KIND_NAMES,
  RAY_VIEWBOX,
  rayBodyPrims,
  rayGrabOffset,
  rayHitPoints,
  rayKeyPoint,
  rayPointFromPointer,
  raySolutionPrims,
  rayStudentPrims,
  rayToSvg,
  samePoint,
  type GridPoint,
  type RayMode,
  type RayPrim,
  type RaySpec,
  type SvgPoint,
} from '../lib/rayGeometry'
import './RayDiagram.css'

type RayValue = Extract<UserInput, { kind: 'rayDiagram' }>

export interface RayDiagramProps extends RaySpec {
  mode: RayMode
  value: RayValue
  onChange: (value: UserInput) => void
  instruction?: string
  disabled?: boolean
}

const renderPrim = (p: RayPrim, i: number, extra = '') => {
  const className = `ray-diagram__${p.role}${extra}`
  switch (p.t) {
    case 'line':
      return <line key={i} className={className} x1={p.x1} y1={p.y1} x2={p.x2} y2={p.y2} pointerEvents="none" />
    case 'path':
      return <path key={i} className={`${className}${p.fill ? ' ray-diagram__filled' : ''}`} d={p.d} pointerEvents="none" />
    case 'circle':
      return <circle key={i} className={className} cx={p.cx} cy={p.cy} r={p.r} pointerEvents="none" />
    case 'text':
      return (
        <text key={i} className={className} x={p.x} y={p.y} fontSize={p.size} textAnchor={p.anchor} dominantBaseline="central" pointerEvents="none">
          {p.text}
        </text>
      )
  }
}

const fmt = (p: GridPoint) => `${p.x} | ${p.y}`.replace(/-/g, '−')

/**
 * Optical bench. construct: every requested ray has a handle that starts at its hit point on
 * the element; the learner drags it to the end of the outgoing ray (grid snap, arrow keys).
 * image: the learner clicks / drags a marker onto the image point. Pointer events only.
 */
export const RayDiagram: React.FC<RayDiagramProps> = ({
  mode,
  value,
  onChange,
  instruction,
  disabled = false,
  ...specProps
}) => {
  const spec: RaySpec = useMemo(
    () => ({
      element: specProps.element,
      objectDistance: specProps.objectDistance,
      objectHeight: specProps.objectHeight,
      ...(specProps.focalLength !== undefined ? { focalLength: specProps.focalLength } : {}),
      rays: mode === 'construct' ? specProps.rays : [],
      ...(specProps.hits ? { hits: specProps.hits } : {}),
      ...(specProps.showNormal ? { showNormal: true } : {}),
    }),
    [specProps.element, specProps.objectDistance, specProps.objectHeight, specProps.focalLength, specProps.rays, specProps.hits, specProps.showNormal, mode],
  )
  const svgRef = useRef<SVGSVGElement | null>(null)
  const drag = useRef<{ pointerId: number; index: number; offset: SvgPoint } | null>(null)
  const body = useMemo(() => rayBodyPrims(spec), [spec])
  const hits = useMemo(() => rayHitPoints(spec), [spec])
  const construct = mode === 'construct'
  const ends: Array<GridPoint | null> = spec.rays.map((_, k) => value.ends[k] ?? null)
  const point = value.point
  const student = construct ? rayStudentPrims(spec, ends) : []
  const solution = disabled ? raySolutionPrims(spec, mode) : []

  const toSvg = (e: React.PointerEvent): SvgPoint => {
    const r = svgRef.current?.getBoundingClientRect()
    const sx = r && r.width > 0 ? RAY_VIEWBOX.w / r.width : 1
    const sy = r && r.height > 0 ? RAY_VIEWBOX.h / r.height : 1
    const cx = Number.isFinite(e.clientX) ? e.clientX : 0
    const cy = Number.isFinite(e.clientY) ? e.clientY : 0
    return { x: (cx - (r?.left ?? 0)) * sx, y: (cy - (r?.top ?? 0)) * sy }
  }

  const emitEnd = (k: number, p: GridPoint | null) => {
    const hit = hits[k]
    const next = spec.rays.map((_, i) => (i === k ? p : (ends[i] ?? null)))
    // a handle dragged back onto its hit point means "not drawn"
    if (p && hit && samePoint(p, hit)) next[k] = null
    onChange({ kind: 'rayDiagram', ends: next, point: null })
  }
  const emitPoint = (p: GridPoint) => onChange({ kind: 'rayDiagram', ends: [], point: p })

  const capture = (id: number) => {
    try {
      svgRef.current?.setPointerCapture?.(id)
    } catch {
      /* synthetic pointers have nothing to capture */
    }
  }

  const onHandleDown = (k: number) => (e: React.PointerEvent) => {
    if (disabled || !construct || drag.current) return
    const at = ends[k] ?? hits[k]!
    drag.current = { pointerId: e.pointerId, index: k, offset: rayGrabOffset(at, toSvg(e)) }
    capture(e.pointerId)
  }

  const onDown = (e: React.PointerEvent) => {
    if (disabled || construct || drag.current) return
    const p = toSvg(e)
    const offset = point && Math.hypot(rayToSvg(point).x - p.x, rayToSvg(point).y - p.y) <= RAY_HIT_RADIUS ? rayGrabOffset(point, p) : { x: 0, y: 0 }
    drag.current = { pointerId: e.pointerId, index: 0, offset }
    capture(e.pointerId)
    const g = rayPointFromPointer(p, offset)
    if (!samePoint(g, point)) emitPoint(g)
  }

  const onMove = (e: React.PointerEvent) => {
    const d = drag.current
    if (!d || disabled || e.pointerId !== d.pointerId) return
    const g = rayPointFromPointer(toSvg(e), d.offset)
    if (construct) {
      if (!samePoint(g, ends[d.index] ?? null) && !(ends[d.index] === null && samePoint(g, hits[d.index]!))) emitEnd(d.index, g)
    } else if (!samePoint(g, point)) emitPoint(g)
  }

  const onUp = (e: React.PointerEvent) => {
    if (drag.current && e.pointerId === drag.current.pointerId) drag.current = null
  }

  const onKey = (k: number) => (e: React.KeyboardEvent) => {
    if (disabled) return
    if (e.key === 'Delete' || e.key === 'Backspace') {
      e.preventDefault()
      if (construct) emitEnd(k, null)
      return
    }
    if (construct) {
      const next = rayKeyPoint(e.key, ends[k] ?? null, hits[k]!)
      if (!next) return
      e.preventDefault()
      emitEnd(k, next)
    } else {
      const next = rayKeyPoint(e.key, point, RAY_IMAGE_KEY_START)
      if (!next) return
      e.preventDefault()
      emitPoint(next)
    }
  }

  const label = `Optische Bank mit ${RAY_ELEMENT_NAMES[spec.element]}${construct ? ': Strahlen vervollständigen' : ': Bildpunkt markieren'}`

  return (
    <div className="ray-diagram">
      {instruction && <p className="ray-diagram__instruction">{instruction}</p>}
      <svg
        ref={svgRef}
        className="ray-diagram__svg"
        viewBox={`0 0 ${RAY_VIEWBOX.w} ${RAY_VIEWBOX.h}`}
        role="group"
        aria-label={label}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onLostPointerCapture={() => {
          drag.current = null
        }}
      >
        {body.map((p, i) => renderPrim(p, i))}
        {solution.map((p, i) => renderPrim(p, i, ' ray-diagram__review'))}
        {student.map((p, i) => renderPrim(p, i))}
        {construct &&
          spec.rays.map((kind, k) => {
            const at = rayToSvg(ends[k] ?? hits[k]!)
            const placed = ends[k] !== null
            return (
              <g
                key={k}
                data-testid="ray-handle"
                className={`ray-diagram__handle${placed ? ' ray-diagram__handle--placed' : ''}${disabled ? ' ray-diagram__handle--disabled' : ''}`}
                tabIndex={disabled ? -1 : 0}
                role="button"
                aria-label={`Strahl ${k + 1} (${RAY_KIND_NAMES[kind]}): Endpunkt${placed ? ` bei ${fmt(ends[k]!)}` : ' noch nicht gesetzt'}, Pfeiltasten verschieben, Entf setzt zurück`}
                aria-disabled={disabled || undefined}
                onKeyDown={onKey(k)}
              >
                <circle className="ray-diagram__handle-hit" cx={at.x} cy={at.y} r={RAY_HIT_RADIUS} onPointerDown={onHandleDown(k)} />
                <circle className="ray-diagram__handle-dot" cx={at.x} cy={at.y} r={RAY_HANDLE_RADIUS} pointerEvents="none" />
              </g>
            )
          })}
        {!construct && (
          <g
            data-testid="ray-marker"
            className={`ray-diagram__handle${point ? ' ray-diagram__handle--placed' : ''}${disabled ? ' ray-diagram__handle--disabled' : ''}`}
            tabIndex={disabled ? -1 : 0}
            role="button"
            aria-label={`Bildpunkt${point ? ` bei ${fmt(point)}` : ' noch nicht gesetzt'}, Klicken oder Pfeiltasten`}
            aria-disabled={disabled || undefined}
            onKeyDown={onKey(0)}
          >
            {point && (
              <>
                <circle className="ray-diagram__handle-hit" cx={rayToSvg(point).x} cy={rayToSvg(point).y} r={RAY_HIT_RADIUS} pointerEvents="none" />
                <circle className="ray-diagram__handle-dot" cx={rayToSvg(point).x} cy={rayToSvg(point).y} r={RAY_HANDLE_RADIUS} pointerEvents="none" />
              </>
            )}
          </g>
        )}
      </svg>
      {construct && (
        <ol className="ray-diagram__legend">
          {spec.rays.map((kind, k) => (
            <li key={k}>{RAY_KIND_NAMES[kind]}</li>
          ))}
        </ol>
      )}
    </div>
  )
}
