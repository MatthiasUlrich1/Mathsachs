import { useRef, useState } from 'react'
import type { UserInput } from '../curriculum/types'
import {
  FW_ARROW_HIT,
  FW_DRAG_THRESHOLD,
  FW_LABEL_FONT,
  FW_NOTE_FONT,
  FW_ROLE_FONT,
  FW_ROLE_LABEL,
  FW_ROLE_SHORT,
  FW_ROLES,
  fwArrow,
  fwCleanInput,
  fwEvaluate,
  fwFeedback,
  fwInitialUi,
  fwIsRole,
  fwLayout,
  fwNodeAt,
  fwPairOffset,
  fwRemoveEdge,
  fwTapNode,
  fwTapRole,
  fwTouched,
  type FwAsk,
  type FwEdge,
  type FwInput,
  type FwNode,
  type FwRole,
  type FwSpec,
  type FwStep,
  type FwUi,
} from '../lib/foodWebLogic'
import './FoodWeb.css'

type FoodWebValue = Extract<UserInput, { kind: 'foodWeb' }>

export interface FoodWebProps {
  /** Organism cards (levels / columns already resolved by `fwBuildSpec`). */
  nodes: FwNode[]
  /** Which questions are asked (default: arrows only). */
  ask?: FwAsk
  /** Arrows drawn from the start (fixed). */
  givenEdges?: FwEdge[]
  /** Role chips offered (default all five). */
  roleOptions?: FwRole[]
  value: FoodWebValue
  onChange: (value: UserInput) => void
  instruction?: string
  disabled?: boolean
  /** After checking only: the full spec (solution) for the marks, the dashed missing arrows and the feedback sentences. */
  evalSpec?: FwSpec
}

const lineKey = (e: readonly [string, string]) => `${e[0]}>${e[1]}`
const edgeLabel = (nodes: readonly FwNode[], e: readonly [string, string]) => {
  const n = (id: string) => nodes.find((x) => x.id === id)?.label ?? id
  return `${n(e[0])} wird von ${n(e[1])} gefressen`
}

/**
 * Food chain / food web board. Tap the eaten organism and then the eater (or drag from card to card, or use Tab + Enter) to draw
 * an arrow, tap an arrow to remove it. Roles: tap a card and then a role chip (or the chip first). All state transitions live
 * in `foodWebLogic` (pure and tested); this component only forwards events.
 */
export const FoodWeb: React.FC<FoodWebProps> = ({
  nodes,
  ask = 'edges',
  givenEdges = [],
  roleOptions,
  value,
  onChange,
  instruction,
  disabled = false,
  evalSpec,
}) => {
  const svgRef = useRef<SVGSVGElement | null>(null)
  const activePointer = useRef<number | null>(null)
  const press = useRef<{ id: string; x: number; y: number } | null>(null)
  const dragging = useRef(false)
  const swallowClick = useRef(false)
  const [ui, setUi] = useState<FwUi>(() => fwInitialUi(ask))
  const [rubber, setRubber] = useState<{ x: number; y: number } | null>(null)
  const [message, setMessage] = useState('')

  const spec = { nodes, given: givenEdges }
  const layout = fwLayout(nodes)
  const chips = roleOptions && roleOptions.length > 0 ? roleOptions : [...FW_ROLES]
  const input: FwInput = { edges: value.edges ?? [], roles: value.roles ?? {} }
  const touched = fwTouched(input)
  const askRoles = ask !== 'edges'
  const askEdges = ask !== 'roles'
  const tool = ask === 'roles' ? 'roles' : ask === 'edges' ? 'edges' : ui.tool
  const editable = !disabled
  const fb = disabled && evalSpec ? { ev: fwEvaluate(evalSpec, input), messages: fwFeedback(evalSpec, input), clean: fwCleanInput(evalSpec, input) } : null

  const apply = (step: FwStep) => {
    setUi(step.ui)
    setMessage(step.message)
    if (step.input !== input) onChange({ kind: 'foodWeb', edges: step.input.edges, roles: step.input.roles })
  }

  const toSvg = (e: React.PointerEvent): [number, number] => {
    const r = svgRef.current?.getBoundingClientRect()
    const sx = r && r.width > 0 ? layout.width / r.width : 1
    const sy = r && r.height > 0 ? layout.height / r.height : 1
    const cx = Number.isFinite(e.clientX) ? e.clientX : 0
    const cy = Number.isFinite(e.clientY) ? e.clientY : 0
    return [(cx - (r?.left ?? 0)) * sx, (cy - (r?.top ?? 0)) * sy]
  }

  const onNodeDown = (id: string) => (e: React.PointerEvent) => {
    if (!editable) return
    // A click that was swallowed after a drag may never reach a card: it must not eat this tap.
    swallowClick.current = false
    if (tool !== 'edges' || activePointer.current !== null) return
    const [x, y] = toSvg(e)
    activePointer.current = e.pointerId
    press.current = { id, x, y }
    dragging.current = false
  }

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerId !== activePointer.current || !press.current) return
    const [x, y] = toSvg(e)
    if (!dragging.current) {
      if (Math.hypot(x - press.current.x, y - press.current.y) < FW_DRAG_THRESHOLD) return
      dragging.current = true
      try {
        // Capture on the svg: it never moves in the DOM, the cards stay where they are while dragging.
        svgRef.current?.setPointerCapture?.(e.pointerId)
      } catch {
        /* synthetic pointers have nothing to capture */
      }
      setUi({ ...ui, tool: 'edges', selected: press.current.id })
    }
    setRubber({ x, y })
  }

  const finish = (e: React.PointerEvent) => {
    if (e.pointerId !== activePointer.current) return
    const start = press.current
    const wasDragging = dragging.current
    activePointer.current = null
    press.current = null
    dragging.current = false
    setRubber(null)
    if (!start || !wasDragging) return
    // The click that follows a drag must not select the card under the pointer.
    swallowClick.current = true
    if (disabled) return
    const [x, y] = toSvg(e)
    const target = fwNodeAt(layout, x, y)
    if (target && target !== start.id) {
      apply(fwTapNode(spec, { tool: 'edges', selected: start.id, pendingRole: null }, input, target))
    } else {
      setUi({ ...ui, selected: null })
      setMessage('Kein Pfeil gezeichnet: Lasse auf einem anderen Lebewesen los.')
    }
  }

  const cancel = (e: React.PointerEvent) => {
    if (e.pointerId !== activePointer.current) return
    activePointer.current = null
    press.current = null
    dragging.current = false
    setRubber(null)
    setUi({ ...ui, selected: null })
  }

  const tapNode = (id: string) => {
    if (!editable) return
    if (swallowClick.current) {
      swallowClick.current = false
      return
    }
    apply(fwTapNode(spec, { ...ui, tool }, input, id))
  }

  const onNodeKey = (id: string) => (e: React.KeyboardEvent) => {
    if (!editable) return
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      apply(fwTapNode(spec, { ...ui, tool }, input, id))
    } else if (e.key === 'Escape') {
      setUi({ ...ui, selected: null, pendingRole: null })
      setMessage('Auswahl aufgehoben.')
    }
  }

  const removeEdge = (edge: FwEdge) => {
    if (!editable) return
    apply(fwRemoveEdge(spec, input, edge))
  }

  const onEdgeKey = (edge: FwEdge) => (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ' || e.key === 'Delete' || e.key === 'Backspace') {
      e.preventDefault()
      removeEdge(edge)
    }
  }

  const switchTool = (t: 'edges' | 'roles') => {
    if (!editable || t === tool) return
    setUi({ tool: t, selected: null, pendingRole: null })
    setMessage('')
  }

  const reset = () => {
    if (!editable || !touched) return
    setUi({ ...ui, selected: null, pendingRole: null })
    setMessage('Alles zurückgesetzt.')
    onChange({ kind: 'foodWeb', edges: [], roles: {} })
  }

  const allEdges: FwEdge[] = [...givenEdges, ...input.edges.filter((e) => !givenEdges.some((g) => g[0] === e[0] && g[1] === e[1]))]
  const wrongKeys = new Set((fb?.ev.wrong ?? []).map(lineKey))
  const missing = fb?.ev.missing ?? []
  const roleNote = (id: string) => (fb && fb.ev.roleWrong.includes(id) ? FW_ROLE_SHORT[evalSpec!.roles[id]!] : null)

  const drawArrow = (edge: FwEdge, kind: 'given' | 'drawn' | 'missing') => {
    const arrow = fwArrow(layout, edge[0], edge[1], fwPairOffset([...allEdges, ...missing], edge))
    if (!arrow || arrow.length === 0) return null
    const wrong = kind === 'drawn' && wrongKeys.has(lineKey(edge))
    const cls = `food-web__edge food-web__edge--${kind}${wrong ? ' is-wrong' : ''}`
    const label = kind === 'missing' ? `Fehlender Pfeil: ${edgeLabel(nodes, edge)}` : `${kind === 'given' ? 'Vorgegebener Pfeil' : 'Pfeil'}: ${edgeLabel(nodes, edge)}`
    const removable = kind === 'drawn' && editable
    return (
      <g
        key={`${kind}-${lineKey(edge)}`}
        className={cls}
        data-testid={`fw-edge-${kind}`}
        data-edge={lineKey(edge)}
        {...(removable
          ? { role: 'button', tabIndex: 0, 'aria-label': `${label}. Entfernen mit Enter oder Entf.`, onClick: () => removeEdge(edge), onKeyDown: onEdgeKey(edge) }
          : { role: 'img', 'aria-label': label })}
      >
        <line className="food-web__line" x1={arrow.x1} y1={arrow.y1} x2={arrow.x2} y2={arrow.y2} />
        <polygon className="food-web__head" points={arrow.head} />
        {removable && <line className="food-web__hit" data-testid="fw-edge-hit" x1={arrow.x1} y1={arrow.y1} x2={arrow.x2} y2={arrow.y2} strokeWidth={FW_ARROW_HIT} />}
        {wrong && (
          <path
            className="food-web__cross"
            data-testid="fw-cross"
            d={`M${arrow.mx - 6} ${arrow.my - 6}L${arrow.mx + 6} ${arrow.my + 6}M${arrow.mx + 6} ${arrow.my - 6}L${arrow.mx - 6} ${arrow.my + 6}`}
          />
        )}
      </g>
    )
  }

  const source = rubber && ui.selected ? layout.boxes[ui.selected] : null

  return (
    <div className="food-web">
      {instruction && <p className="food-web__instruction">{instruction}</p>}
      {editable && (
        <div className="food-web__toolbar">
          {askEdges && askRoles && (
            <>
              <button type="button" data-testid="fw-tool-edges" className={`food-web__tool${tool === 'edges' ? ' is-active' : ''}`} aria-pressed={tool === 'edges'} onClick={() => switchTool('edges')}>
                Pfeile
              </button>
              <button type="button" data-testid="fw-tool-roles" className={`food-web__tool${tool === 'roles' ? ' is-active' : ''}`} aria-pressed={tool === 'roles'} onClick={() => switchTool('roles')}>
                Rollen
              </button>
            </>
          )}
          <button type="button" data-testid="fw-reset" className="food-web__tool" onClick={reset} disabled={!touched}>
            Zurücksetzen
          </button>
        </div>
      )}
      <div className="food-web__scroll">
      <svg
        ref={svgRef}
        className="food-web__svg"
        viewBox={`0 0 ${layout.width} ${layout.height}`}
        role="group"
        aria-label={askEdges ? 'Nahrungsnetz: Pfeile zeichnen' : 'Nahrungsnetz: Rollen zuordnen'}
        aria-disabled={disabled || undefined}
        onPointerMove={onMove}
        onPointerUp={finish}
        onPointerCancel={cancel}
        onLostPointerCapture={cancel}
      >
        {missing.map((e) => drawArrow(e, 'missing'))}
        {allEdges.map((e) => drawArrow(e, givenEdges.some((g) => g[0] === e[0] && g[1] === e[1]) ? 'given' : 'drawn'))}
        {nodes.map((node) => {
          const b = layout.boxes[node.id]!
          const role = input.roles[node.id]
          const roleText = askRoles ? (role && fwIsRole(role) ? FW_ROLE_SHORT[role] : 'Rolle wählen') : ''
          const selected = ui.selected === node.id
          const note = roleNote(node.id)
          const wrongRole = !!note
          return (
            <g
              key={node.id}
              className={`food-web__node${selected ? ' is-selected' : ''}${wrongRole ? ' is-wrong' : ''}${editable ? '' : ' is-disabled'}`}
              data-testid="fw-node"
              data-id={node.id}
              role="button"
              tabIndex={editable ? 0 : -1}
              aria-pressed={selected}
              aria-label={`${node.label}${role && fwIsRole(role) ? `, Rolle: ${FW_ROLE_LABEL[role]}` : ''}${
                tool === 'edges' ? (selected ? ', als Gefressener gewählt, Enter wählt ein Lebewesen, das es frisst' : ', Enter wählt als Gefressenen oder als Fresser') : ', Enter wählt für die Rollenzuordnung'
              }`}
              onPointerDown={onNodeDown(node.id)}
              onClick={() => tapNode(node.id)}
              onKeyDown={onNodeKey(node.id)}
            >
              <rect className="food-web__card" x={b.x} y={b.y} width={b.w} height={b.h} rx={8} />
              <text className="food-web__label" x={b.cx} y={askRoles ? b.cy - 3 : b.cy + FW_LABEL_FONT * 0.35} textAnchor="middle" fontSize={FW_LABEL_FONT}>
                {node.label}
              </text>
              {askRoles && (
                <text className={`food-web__role${role ? '' : ' is-empty'}`} x={b.cx} y={b.cy + 13} textAnchor="middle" fontSize={FW_ROLE_FONT}>
                  {roleText}
                </text>
              )}
              {note && (
                <text className="food-web__note" data-testid="fw-role-note" x={b.cx} y={b.y + b.h + 14} textAnchor="middle" fontSize={FW_NOTE_FONT}>
                  {`richtig: ${note}`}
                </text>
              )}
            </g>
          )
        })}
        {rubber && source && <line className="food-web__rubber" data-testid="fw-rubber" x1={source.cx} y1={source.cy} x2={rubber.x} y2={rubber.y} pointerEvents="none" />}
      </svg>
      </div>
      {askRoles && editable && tool === 'roles' && (
        <div className="food-web__chips" role="group" aria-label="Rollen">
          {chips.map((r) => (
            <button
              key={r}
              type="button"
              data-testid={`fw-chip-${r}`}
              className={`food-web__chip${ui.pendingRole === r ? ' is-active' : ''}`}
              aria-pressed={ui.pendingRole === r}
              onClick={() => apply(fwTapRole(spec, { ...ui, tool }, input, r))}
            >
              {FW_ROLE_LABEL[r]}
            </button>
          ))}
        </div>
      )}
      <p className="food-web__status" role="status" aria-live="polite" data-testid="fw-status">
        {editable ? message : ''}
      </p>
      {fb && evalSpec && (
        <p className="food-web__legend" data-testid="fw-legend">
          {missing.length > 0 ? 'Gestrichelt: fehlende Pfeile. ' : ''}
          {fb.ev.wrong.length > 0 ? 'Mit × markiert: Pfeile, die nicht stimmen. ' : ''}
          {fb.ev.roleWrong.length > 0 ? 'Unter der Karte: die richtige Rolle.' : ''}
        </p>
      )}
      {fb && fb.messages.length > 0 && (
        <ul className="food-web__hints" data-testid="fw-hints">
          {fb.messages.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
      )}
    </div>
  )
}
