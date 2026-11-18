import { useMemo, useRef, useState } from 'react'
import type { UserInput } from '../curriculum/types'
import {
  CIRCUIT_BOARD_TITLE,
  CIRCUIT_KIND_NAMES,
  CIRCUIT_LABEL_SIZE,
  CIRCUIT_LABEL_PAD,
  CIRCUIT_MARGIN,
  CIRCUIT_TILE,
  CIRCUIT_TILE_LABEL_SIZE,
  CIRCUIT_TRAY_TITLE,
  CIRCUIT_CHAR_WIDTH,
  circuitCellOrigin,
  circuitDropCell,
  circuitGhostOrigin,
  circuitGrabOffset,
  circuitKeyMove,
  circuitKindStateName,
  circuitLayout,
  circuitMoved,
  circuitPolyPath,
  circuitTileLabelPos,
  circuitTilePrims,
  circuitTrayOrigin,
  isSwitchKind,
  type CircuitKind,
  type CircuitPrim,
  type SvgPoint,
} from '../lib/circuitGeometry'
import {
  CIRCUIT_SHORT_MESSAGE,
  circuitShortInAnyPosition,
  simulateCircuit,
  type CircuitPlacement,
  type CircuitStockItem,
} from '../lib/circuitLogic'
import './CircuitBuilder.css'

type CircuitValue = Extract<UserInput, { kind: 'circuitBuild' }>

export interface CircuitBuilderProps {
  cols: number
  rows: number
  stock: CircuitStockItem[]
  value: CircuitValue
  onChange: (value: UserInput) => void
  /** Lamps light, motors turn ... while building (never shows the rules). Default true. */
  liveSim?: boolean
  instruction?: string
  disabled?: boolean
  /** Shown as "mögliche Lösung" once the widget is disabled (after checking). */
  reference?: CircuitPlacement[]
}

type Source = { from: 'tray'; id: string } | { from: 'board'; id: string }

interface DragState {
  pointerId: number
  source: Source
  offset: SvgPoint
  start: SvgPoint
  moved: boolean
}

const renderPrim = (p: CircuitPrim, i: number) => {
  const className = `circuit-builder__${p.role}`
  switch (p.t) {
    case 'line':
      return <line key={i} className={className} x1={p.x1} y1={p.y1} x2={p.x2} y2={p.y2} pointerEvents="none" />
    case 'poly':
      return <path key={i} className={className} d={circuitPolyPath(p.pts, p.closed)} pointerEvents="none" />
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

interface GlyphProps {
  kind: CircuitKind
  rot: number
  on: boolean
  label?: string
  active: boolean
}

/** One tile's symbol with its corner label, in tile coordinates. */
const Glyph: React.FC<GlyphProps> = ({ kind, rot, on, label, active }) => {
  const lp = circuitTileLabelPos()
  const labelW = label ? label.length * CIRCUIT_TILE_LABEL_SIZE * CIRCUIT_CHAR_WIDTH + CIRCUIT_LABEL_PAD : 0
  return (
    <g className={`circuit-tile circuit-tile--${kind}${active ? ' circuit-tile--active' : ''}`} pointerEvents="none">
      {circuitTilePrims(kind, rot, on).map(renderPrim)}
      {label && (
        <>
          <rect className="circuit-builder__label-bg" x={0} y={0} width={labelW + CIRCUIT_LABEL_PAD} height={CIRCUIT_TILE_LABEL_SIZE + 2 * CIRCUIT_LABEL_PAD} />
          <text className="circuit-builder__tile-label" x={lp.x} y={lp.y} fontSize={CIRCUIT_TILE_LABEL_SIZE} dominantBaseline="central">
            {label}
          </text>
        </>
      )}
    </g>
  )
}

const ARROWS = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown']

/**
 * Breadboard with a parts tray. Parts are dragged from the tray onto the board (or tapped, then
 * the target cell is tapped), turned with R / the button, switched by tapping and removed by
 * dragging them back or with Entf. Pointer events only; the keyboard reaches every cell and part.
 */
export const CircuitBuilder: React.FC<CircuitBuilderProps> = ({
  cols,
  rows,
  stock,
  value,
  onChange,
  liveSim = true,
  instruction,
  disabled = false,
  reference,
}) => {
  const layout = useMemo(() => circuitLayout(cols, rows, stock.length), [cols, rows, stock.length])
  const svgRef = useRef<SVGSVGElement | null>(null)
  const drag = useRef<DragState | null>(null)
  const cellRefs = useRef(new Map<string, SVGGElement>())
  const trayRefs = useRef(new Map<string, SVGGElement>())
  const [selected, setSelected] = useState<string | null>(null)
  const [trayRot, setTrayRot] = useState<Record<string, number>>({})
  const [cursor, setCursor] = useState({ col: 0, row: 0 })
  const [trayCursor, setTrayCursor] = useState<string | null>(null)
  const [ghost, setGhost] = useState<{ id: string; origin: SvgPoint } | null>(null)

  const tiles = value.tiles
  const placedById = new Map(tiles.map((t) => [t.id, t]))
  const stockById = new Map(stock.map((s) => [s.id, s]))
  const cellTile = new Map(tiles.map((t) => [`${t.col},${t.row}`, t]))
  const sim = useMemo(() => (liveSim ? simulateCircuit(stock, tiles) : null), [liveSim, stock, tiles])
  const shortNow = useMemo(
    () => (disabled ? circuitShortInAnyPosition(stock, tiles) : Boolean(sim?.short)),
    [disabled, stock, tiles, sim],
  )
  const refSim = useMemo(() => (disabled && reference && liveSim ? simulateCircuit(stock, reference) : null), [disabled, reference, liveSim, stock])

  const order = (list: CircuitPlacement[]) => [...list].sort((a, b) => stock.findIndex((s) => s.id === a.id) - stock.findIndex((s) => s.id === b.id))
  const emit = (next: CircuitPlacement[]) => onChange({ kind: 'circuitBuild', tiles: order(next) })

  const toSvg = (e: { clientX: number; clientY: number }): SvgPoint => {
    const r = svgRef.current?.getBoundingClientRect()
    const sx = r && r.width > 0 ? layout.w / r.width : 1
    const sy = r && r.height > 0 ? layout.h / r.height : 1
    const cx = Number.isFinite(e.clientX) ? e.clientX : 0
    const cy = Number.isFinite(e.clientY) ? e.clientY : 0
    return { x: (cx - (r?.left ?? 0)) * sx, y: (cy - (r?.top ?? 0)) * sy }
  }

  const capture = (id: number) => {
    try {
      svgRef.current?.setPointerCapture?.(id)
    } catch {
      /* synthetic pointers have nothing to capture */
    }
  }

  // ---- state changes
  const place = (id: string, col: number, row: number) => {
    if (cellTile.has(`${col},${row}`) || placedById.has(id)) return
    emit([...tiles, { id, col, row, rot: trayRot[id] ?? 0 }])
    setSelected(null)
  }
  const move = (id: string, col: number, row: number) => {
    const cur = placedById.get(id)
    if (!cur || cellTile.has(`${col},${row}`)) return
    emit(tiles.map((t) => (t.id === id ? { ...t, col, row } : t)))
    setSelected(null)
  }
  const remove = (id: string) => {
    const cur = placedById.get(id)
    if (!cur) return
    setTrayRot((r) => ({ ...r, [id]: cur.rot }))
    emit(tiles.filter((t) => t.id !== id))
    if (selected === id) setSelected(null)
  }
  const rotate = (id: string) => {
    const cur = placedById.get(id)
    if (cur) emit(tiles.map((t) => (t.id === id ? { ...t, rot: (t.rot + 1) % 4 } : t)))
    else setTrayRot((r) => ({ ...r, [id]: ((r[id] ?? 0) + 1) % 4 }))
  }
  const toggle = (id: string) => {
    const cur = placedById.get(id)
    if (cur && isSwitchKind(stockById.get(id)!.kind)) emit(tiles.map((t) => (t.id === id ? { ...t, on: !t.on } : t)))
  }

  /** A tap on a part: select it; switches also change their position. */
  const tapTile = (id: string) => {
    const placed = placedById.has(id)
    if (placed && isSwitchKind(stockById.get(id)!.kind)) {
      toggle(id)
      setSelected(id)
      return
    }
    setSelected(selected === id ? null : id)
  }
  /** Activating a cell: put the selected part here, or tap the part that lies here. */
  const activateCell = (col: number, row: number) => {
    setCursor({ col, row })
    const t = cellTile.get(`${col},${row}`)
    if (t) {
      tapTile(t.id)
      return
    }
    if (!selected) return
    if (placedById.has(selected)) move(selected, col, row)
    else place(selected, col, row)
  }

  // ---- pointer gestures on parts
  const begin = (source: Source, origin: SvgPoint) => (e: React.PointerEvent) => {
    if (disabled || drag.current) return
    const start = toSvg(e)
    drag.current = { pointerId: e.pointerId, source, offset: circuitGrabOffset(origin, start), start, moved: false }
    capture(e.pointerId)
  }

  const onMove = (e: React.PointerEvent) => {
    const d = drag.current
    if (!d || disabled || e.pointerId !== d.pointerId) return
    const p = toSvg(e)
    if (!d.moved && circuitMoved(d.start, p)) d.moved = true
    if (d.moved) setGhost({ id: d.source.id, origin: circuitGhostOrigin(p, d.offset) })
  }

  const finish = (e: React.PointerEvent, cancelled: boolean) => {
    const d = drag.current
    if (!d || e.pointerId !== d.pointerId) return
    drag.current = null
    setGhost(null)
    if (cancelled || disabled) return
    const id = d.source.id
    if (!d.moved) {
      tapTile(id)
      return
    }
    const cell = circuitDropCell(layout, toSvg(e), d.offset)
    if (d.source.from === 'tray') {
      if (cell) place(id, cell.col, cell.row)
    } else if (cell) {
      const cur = placedById.get(id)
      if (cur && (cur.col !== cell.col || cur.row !== cell.row)) move(id, cell.col, cell.row)
    } else {
      // dragged off the board: back into the tray
      remove(id)
    }
  }

  // ---- keyboard
  const focusCell = (col: number, row: number) => {
    setCursor({ col, row })
    cellRefs.current.get(`${col},${row}`)?.focus()
  }

  const onCellKey = (col: number, row: number) => (e: React.KeyboardEvent) => {
    if (disabled) return
    const t = cellTile.get(`${col},${row}`)
    if (ARROWS.includes(e.key)) {
      e.preventDefault()
      const next = circuitKeyMove(e.key, col, row, cols, rows)
      if (next) focusCell(next.col, next.row)
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      activateCell(col, row)
    } else if (e.key === 'r' || e.key === 'R') {
      e.preventDefault()
      const target = t?.id ?? selected
      if (target) rotate(target)
    } else if (e.key === 'Delete' || e.key === 'Backspace') {
      e.preventDefault()
      if (t) remove(t.id)
      else setSelected(null)
    } else if (e.key === 'Escape') {
      setSelected(null)
    }
  }

  const unplaced = stock.filter((s) => !placedById.has(s.id))
  const trayStop = unplaced.some((s) => s.id === trayCursor) ? trayCursor : (unplaced[0]?.id ?? null)

  const onTrayKey = (id: string) => (e: React.KeyboardEvent) => {
    if (disabled) return
    const at = unplaced.findIndex((s) => s.id === id)
    if (ARROWS.includes(e.key)) {
      e.preventDefault()
      const step = e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 1
      const next = unplaced[Math.min(unplaced.length - 1, Math.max(0, at + step))]
      if (next) {
        setTrayCursor(next.id)
        trayRefs.current.get(next.id)?.focus()
      }
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      setSelected(selected === id ? null : id)
    } else if (e.key === 'r' || e.key === 'R') {
      e.preventDefault()
      rotate(id)
    } else if (e.key === 'Escape') {
      setSelected(null)
    }
  }

  const selectedItem = selected ? stockById.get(selected) : undefined
  const selectedPlaced = selected ? placedById.has(selected) : false
  const label = `Steckbrett mit ${cols} mal ${rows} Plätzen und ${stock.length} Bauteilen im Vorrat: Schaltung aufbauen`
  const boardH = layout.boardY + rows * CIRCUIT_TILE + CIRCUIT_MARGIN

  return (
    <div className="circuit-builder">
      {instruction && <p className="circuit-builder__instruction">{instruction}</p>}
      <svg
        ref={svgRef}
        className="circuit-builder__svg"
        viewBox={`0 0 ${layout.w} ${layout.h}`}
        role="group"
        aria-label={label}
        onPointerMove={onMove}
        onPointerUp={(e) => finish(e, false)}
        onPointerCancel={(e) => finish(e, true)}
        onLostPointerCapture={() => {
          drag.current = null
          setGhost(null)
        }}
      >
        <text className="circuit-builder__title" x={CIRCUIT_MARGIN} y={layout.boardTitleY} fontSize={CIRCUIT_LABEL_SIZE} dominantBaseline="central">
          {CIRCUIT_BOARD_TITLE}
        </text>
        {Array.from({ length: rows }, (_, row) =>
          Array.from({ length: cols }, (_, col) => {
            const o = circuitCellOrigin(layout, col, row)
            const t = cellTile.get(`${col},${row}`)
            const item = t ? stockById.get(t.id) : undefined
            const isSel = t ? selected === t.id : false
            const lifted = ghost && t && ghost.id === t.id
            const rovingStop = cursor.col === col && cursor.row === row
            const aria = item
              ? `${circuitKindStateName(item.kind, Boolean(t!.on))}${item.label ? ' ' + item.label : ''}, Spalte ${col + 1}, Zeile ${row + 1}, gedreht um ${t!.rot * 90} Grad${sim?.active[item.id] ? ', in Betrieb' : ''}. Eingabetaste wählt${isSwitchKind(item.kind) ? ' und schaltet um' : ''}, R dreht, Entf entfernt`
              : `Platz Spalte ${col + 1}, Zeile ${row + 1}: leer${selectedItem ? `. Eingabetaste setzt ${CIRCUIT_KIND_NAMES[selectedItem.kind]} hierher` : ''}`
            return (
              <g
                key={`${col},${row}`}
                ref={(el) => {
                  if (el) cellRefs.current.set(`${col},${row}`, el)
                  else cellRefs.current.delete(`${col},${row}`)
                }}
                data-testid="circuit-cell"
                className={`circuit-builder__cell${t ? ' circuit-builder__cell--filled' : ''}${isSel ? ' circuit-builder__cell--selected' : ''}${lifted ? ' circuit-builder__cell--lifted' : ''}${disabled ? ' circuit-builder__cell--disabled' : ''}`}
                transform={`translate(${o.x} ${o.y})`}
                role="button"
                tabIndex={disabled ? -1 : rovingStop ? 0 : -1}
                aria-label={aria}
                aria-pressed={t ? isSel : undefined}
                aria-disabled={disabled || undefined}
                onKeyDown={onCellKey(col, row)}
                onFocus={() => setCursor({ col, row })}
                onClick={t ? undefined : () => !disabled && activateCell(col, row)}
                onPointerDown={t ? begin({ from: 'board', id: t.id }, o) : undefined}
              >
                <rect className="circuit-builder__hit" width={CIRCUIT_TILE} height={CIRCUIT_TILE} />
                <rect className="circuit-builder__frame" x={2} y={2} width={CIRCUIT_TILE - 4} height={CIRCUIT_TILE - 4} />
                {t && item && <Glyph kind={item.kind} rot={t.rot} on={Boolean(t.on)} label={item.label} active={Boolean(sim?.active[item.id])} />}
              </g>
            )
          }),
        )}
        <text className="circuit-builder__title" x={CIRCUIT_MARGIN} y={layout.trayTitleY} fontSize={CIRCUIT_LABEL_SIZE} dominantBaseline="central">
          {CIRCUIT_TRAY_TITLE}
        </text>
        {stock.map((s, i) => {
          const o = circuitTrayOrigin(layout, i)
          const isPlaced = placedById.has(s.id)
          if (isPlaced) {
            return <rect key={s.id} className="circuit-builder__slot" x={o.x + 2} y={o.y + 2} width={CIRCUIT_TILE - 4} height={CIRCUIT_TILE - 4} aria-hidden="true" />
          }
          const isSel = selected === s.id
          const rot = trayRot[s.id] ?? 0
          return (
            <g
              key={s.id}
              ref={(el) => {
                if (el) trayRefs.current.set(s.id, el)
                else trayRefs.current.delete(s.id)
              }}
              data-testid="circuit-tray-tile"
              className={`circuit-builder__tray-tile${isSel ? ' circuit-builder__tray-tile--selected' : ''}${ghost?.id === s.id ? ' circuit-builder__tray-tile--lifted' : ''}${disabled ? ' circuit-builder__tray-tile--disabled' : ''}`}
              transform={`translate(${o.x} ${o.y})`}
              role="button"
              tabIndex={disabled ? -1 : trayStop === s.id ? 0 : -1}
              aria-label={`${CIRCUIT_KIND_NAMES[s.kind]}${s.label ? ' ' + s.label : ''}, im Vorrat${isSel ? ', gewählt' : ''}. Eingabetaste wählt, R dreht, Pfeiltasten wechseln das Bauteil`}
              aria-pressed={isSel}
              aria-disabled={disabled || undefined}
              onKeyDown={onTrayKey(s.id)}
              onFocus={() => setTrayCursor(s.id)}
              onPointerDown={begin({ from: 'tray', id: s.id }, o)}
            >
              <rect className="circuit-builder__hit" width={CIRCUIT_TILE} height={CIRCUIT_TILE} />
              <rect className="circuit-builder__frame" x={2} y={2} width={CIRCUIT_TILE - 4} height={CIRCUIT_TILE - 4} />
              <Glyph kind={s.kind} rot={rot} on={false} label={s.label} active={false} />
            </g>
          )
        })}
        {ghost &&
          (() => {
            const s = stockById.get(ghost.id)!
            const t = placedById.get(ghost.id)
            return (
              <g className="circuit-builder__ghost" transform={`translate(${ghost.origin.x} ${ghost.origin.y})`} pointerEvents="none">
                <rect className="circuit-builder__frame" x={2} y={2} width={CIRCUIT_TILE - 4} height={CIRCUIT_TILE - 4} />
                <Glyph kind={s.kind} rot={t ? t.rot : (trayRot[s.id] ?? 0)} on={Boolean(t?.on)} label={s.label} active={false} />
              </g>
            )
          })()}
      </svg>
      {!disabled && (
        <div className="circuit-builder__tools">
          <button type="button" className="circuit-builder__tool" disabled={!selected} onClick={() => selected && rotate(selected)}>
            Drehen (R)
          </button>
          <button
            type="button"
            className="circuit-builder__tool"
            disabled={!selectedPlaced || !selectedItem || !isSwitchKind(selectedItem.kind)}
            onClick={() => selected && toggle(selected)}
          >
            Umschalten
          </button>
          <button type="button" className="circuit-builder__tool" disabled={!selectedPlaced} onClick={() => selected && remove(selected)}>
            Entfernen (Entf)
          </button>
          <button type="button" className="circuit-builder__tool" disabled={tiles.length === 0} onClick={() => { setSelected(null); emit([]) }}>
            Alles zurück
          </button>
        </div>
      )}
      {shortNow && (
        <p className="circuit-builder__status circuit-builder__status--short" role="status">
          {CIRCUIT_SHORT_MESSAGE}
        </p>
      )}
      {disabled && reference && reference.length > 0 && (
        <div className="circuit-builder__reference">
          <p className="circuit-builder__reference-title">Mögliche Lösung</p>
          <svg
            className="circuit-builder__svg circuit-builder__svg--reference"
            viewBox={`0 0 ${layout.w} ${boardH}`}
            role="img"
            aria-label="Mögliche Lösung: Referenzschaltung auf dem Steckbrett"
          >
            {reference.map((t) => {
              const item = stockById.get(t.id)
              if (!item) return null
              const o = circuitCellOrigin(layout, t.col, t.row)
              return (
                <g key={t.id} transform={`translate(${o.x} ${o.y})`}>
                  <rect className="circuit-builder__frame" x={2} y={2} width={CIRCUIT_TILE - 4} height={CIRCUIT_TILE - 4} />
                  <Glyph kind={item.kind} rot={t.rot} on={Boolean(t.on)} label={item.label} active={Boolean(refSim?.active[item.id])} />
                </g>
              )
            })}
          </svg>
        </div>
      )}
    </div>
  )
}
