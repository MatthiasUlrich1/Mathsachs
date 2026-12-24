import { useEffect, useId, useRef, useState } from 'react'
import type { UserInput } from '../curriculum/types'
import type { HmMapData, HmRegion } from '../curriculum/historyMaps/types'
import { fwArrow, type FwBox } from '../lib/foodWebLogic'
import {
  HM_CODES,
  HM_DOT_PX,
  HM_HIT_PX,
  HM_LABEL_PX,
  HM_MIN_WIDTH,
  hmEmptyInput,
  hmEvaluate,
  hmFeedback,
  hmLabelShifts,
  hmMap,
  hmTap,
  hmTouched,
  type HmInputValue,
  type HmSpec,
  type HmView,
} from '../lib/historyMapLogic'
import './HistoryMap.css'

type HistoryMapValue = Extract<UserInput, { kind: 'historyMap' }>

export interface HistoryMapProps extends HmView {
  value: HistoryMapValue
  onChange: (value: UserInput) => void
  instruction?: string
  disabled?: boolean
  /** After checking only: the solution for the marks and the feedback sentences. */
  evalSpec?: HmSpec
}

/** One hatch per category, so the areas differ without colour. */
const PATTERNS = ['M0 8L8 0', 'M4 3v2M3 4h2', 'M0 8L8 0M0 0L8 8', 'M0 4h8', 'M4 0v8']

const Patterns: React.FC<{ id: string; unit: number }> = ({ id, unit }) => (
  <defs>
    {PATTERNS.map((d, i) => (
      <pattern key={i} id={`${id}-c${i + 1}`} patternUnits="userSpaceOnUse" width="8" height="8" patternTransform={`scale(${unit})`}>
        <rect className={`hm__fill hm__fill--c${i + 1}`} width="8" height="8" />
        <path className={`hm__hatch hm__hatch--c${i + 1}`} d={d} />
      </pattern>
    ))}
  </defs>
)

export const HistoryMap: React.FC<HistoryMapProps> = ({
  mode,
  ask,
  kind,
  mapId,
  beforeId,
  window: view,
  items,
  categories,
  names,
  alt,
  value,
  onChange,
  instruction,
  disabled = false,
  evalSpec,
}) => {
  const uid = useId().replace(/:/g, '')
  const boardRef = useRef<HTMLDivElement | null>(null)
  const [width, setWidth] = useState(HM_MIN_WIDTH)
  const [active, setActive] = useState<string | null>(null)
  const [message, setMessage] = useState('')

  useEffect(() => {
    const el = boardRef.current
    if (!el) return
    const measure = () => {
      const w = el.getBoundingClientRect().width
      if (w > 0) setWidth(w)
    }
    measure()
    if (typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const map = hmMap(mapId)
  const before = beforeId ? hmMap(beforeId) : undefined
  const [vx, vy, vw, vh] = view
  /** Map units per screen pixel. */
  const unit = vw / width
  const editable = !disabled
  const input: HmInputValue = { selected: value.selected ?? [], colors: value.colors ?? {}, route: value.route ?? [] }
  const touched = hmTouched(input)
  const category = categories.find((c) => c.id === active) ?? categories[0]
  const fb = disabled && evalSpec ? { spec: evalSpec, ev: hmEvaluate(evalSpec, input), messages: hmFeedback(evalSpec, input) } : null

  const codeOf = (c: string | undefined) => HM_CODES[categories.findIndex((x) => x.id === c)]
  const labelOf = (id: string) => {
    const item = items.find((i) => i.id === id)!
    if (names || fb) return item.name
    return `${kind === 'place' ? 'Ort' : 'Gebiet'} ${item.nr}`
  }
  const isMarked = (id: string) => (ask === 'select' ? input.selected.includes(id) : ask === 'route' ? input.route.includes(id) : !!input.colors[id])
  /** Only after checking: how one area / place went. */
  const stateOf = (id: string): 'right' | 'wrong' | 'missed' | null => {
    if (!fb) return null
    const wanted = ask === 'select' ? fb.spec.targets.includes(id) : ask === 'route' ? fb.spec.route.includes(id) : !!fb.spec.answers[id]
    if (!isMarked(id)) return wanted ? 'missed' : null
    if (ask === 'color') return fb.spec.answers[id] === input.colors[id] ? 'right' : 'wrong'
    if (ask === 'route') return wanted && input.route.indexOf(id) === fb.spec.route.indexOf(id) ? 'right' : 'wrong'
    return wanted ? 'right' : 'wrong'
  }
  const describe = (id: string): string => {
    const state = stateOf(id)
    const own =
      ask === 'route'
        ? input.route.includes(id)
          ? `Station ${input.route.indexOf(id) + 1}`
          : ''
        : ask === 'color'
          ? input.colors[id]
            ? `${codeOf(input.colors[id])} ${categories.find((c) => c.id === input.colors[id])?.label}`
            : ''
          : input.selected.includes(id)
            ? 'markiert'
            : ''
    let after = ''
    if (fb && state) {
      if (ask === 'route') {
        const at = fb.spec.route.indexOf(id)
        after = state === 'right' ? '✓ richtig' : at >= 0 ? `✗ richtig: Station ${at + 1}` : '✗ gehört nicht zum Weg'
      } else if (ask === 'color') {
        const want = fb.spec.answers[id]
        const wanted = want ? `${codeOf(want)} ${categories.find((c) => c.id === want)?.label}` : 'bleibt leer'
        after = state === 'right' ? '✓ richtig' : `${state === 'wrong' ? '✗' : 'fehlt'}: ${wanted}`
      } else after = state === 'right' ? '✓ richtig' : state === 'wrong' ? '✗ falsch' : 'fehlt'
    }
    return [own, after].filter(Boolean).join(' · ')
  }

  const emit = (next: HmInputValue) => onChange({ kind: 'historyMap', ...next })
  const tap = (id: string) => {
    if (!editable) return
    const next = hmTap({ ask, items }, input, id, category?.id)
    if (next === input) return
    emit(next)
    const on = ask === 'select' ? next.selected.includes(id) : ask === 'route' ? next.route.includes(id) : !!next.colors[id]
    setMessage(
      `${labelOf(id)}: ${on ? (ask === 'route' ? `Station ${next.route.indexOf(id) + 1}` : ask === 'color' ? category?.label : 'markiert') : 'Markierung entfernt'}.`,
    )
  }
  const reset = () => {
    if (!editable || !touched) return
    setMessage('Alles zurückgesetzt.')
    emit(hmEmptyInput())
  }

  /** Places: the nearest dot within the hit radius, so close neighbours never steal a tap. */
  const tapPlace = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!editable || kind !== 'place') return
    const r = e.currentTarget.getBoundingClientRect()
    if (!(r.width > 0)) return
    const x = vx + ((e.clientX - r.left) / r.width) * vw
    const y = vy + ((e.clientY - r.top) / r.height) * vh
    let best: string | null = null
    let dist = (HM_HIT_PX * vw) / r.width
    for (const i of items) {
      const d = Math.hypot(i.x - x, i.y - y)
      if (d <= dist) {
        best = i.id
        dist = d
      }
    }
    if (best) tap(best)
  }

  const boxes: Record<string, FwBox> = Object.fromEntries(
    items.map((i) => {
      const s = HM_DOT_PX * 2
      const cx = i.x / unit
      const cy = i.y / unit
      return [i.id, { id: i.id, cx, cy, x: cx - s / 2, y: cy - s / 2, w: s, h: s }]
    }),
  )
  const arrows = (route: string[], cls: string) =>
    route.slice(1).map((to, i) => {
      const a = fwArrow({ width: 0, height: 0, boxes }, route[i]!, to)
      if (!a || a.length === 0) return null
      return (
        <g key={`${cls}-${route[i]}-${to}`} className={`hm__arrow ${cls}`} data-testid={cls} transform={`scale(${unit})`} pointerEvents="none">
          <line x1={a.x1} y1={a.y1} x2={a.x2} y2={a.y2} />
          <polygon points={a.head} />
        </g>
      )
    })

  const itemIds = new Set(items.map((i) => i.id))

  /** Labels give way to each other. The size does not depend on the input, so nothing jumps while tapping. */
  const textBox = (x: number, y: number, text: string) => ({ x: x / unit, y: y / unit, w: text.length * HM_LABEL_PX * 0.62, h: HM_LABEL_PX * 1.25 })
  const anchorOf = (x: number) => (x - vx < vw * 0.18 ? 'start' : x - vx > vw * 0.82 ? 'end' : 'middle')
  const showNames = names || !!fb
  const shifts: Record<string, [number, number]> = {}
  if (kind === 'region') {
    const labels = items.map((i) => textBox(i.x, i.y - HM_LABEL_PX * 0.36 * unit, `${i.nr}${ask === 'color' ? ' A' : ''}`))
    hmLabelShifts(labels, () => [4, 7, 10, 13].flatMap((d): [number, number][] => [[0, -d], [0, d], [-d, 0], [d, 0], [-d, -d], [d, -d], [-d, d], [d, d]])).forEach((s, k) => (shifts[items[k]!.id] = s))
  } else if (showNames) {
    const labels = items.map((i) => {
      const box = textBox(i.x, i.y + (HM_DOT_PX + HM_LABEL_PX * 0.64) * unit, i.name)
      const anchor = anchorOf(i.x)
      return { ...box, x: box.x + (anchor === 'start' ? box.w / 2 : anchor === 'end' ? -box.w / 2 : 0) }
    })
    const dots = Object.values(boxes).map((b) => ({ x: b.cx, y: b.cy, w: b.w, h: b.h }))
    const up = -2 * (HM_DOT_PX + HM_LABEL_PX * 0.64)
    const inside = (l: { x: number; w: number }, dx: number) => l.x + dx - l.w / 2 >= vx / unit && l.x + dx + l.w / 2 <= (vx + vw) / unit
    hmLabelShifts(
      labels,
      (l) =>
        ([[0, up], [l.w / 2 + HM_DOT_PX + 3, up / 2], [-l.w / 2 - HM_DOT_PX - 3, up / 2], [l.w / 2, 0], [-l.w / 2, 0], [l.w / 2, up], [-l.w / 2, up]] as [number, number][]).filter(([dx]) => inside(l, dx)),
      dots,
    ).forEach((s, k) => (shifts[items[k]!.id] = s))
  }
  const shiftX = (id: string) => (shifts[id]?.[0] ?? 0) * unit
  const shiftY = (id: string) => (shifts[id]?.[1] ?? 0) * unit

  const region = (r: HmRegion, interactive: boolean) => {
    const clickable = interactive && kind === 'region' && itemIds.has(r.id)
    const colour = clickable ? input.colors[r.id] : undefined
    const n = colour ? categories.findIndex((c) => c.id === colour) + 1 : 0
    const state = clickable ? stateOf(r.id) : null
    const marked = clickable && ask === 'select' && input.selected.includes(r.id)
    return (
      <path
        key={r.id}
        className={`hm__region${clickable ? ' is-open' : ''}${marked ? ' is-marked' : ''}${state ? ` is-${state}` : ''}`}
        d={r.d}
        style={n > 0 ? { fill: `url(#${uid}-c${n})` } : undefined}
        data-testid={clickable ? 'hm-region' : undefined}
        data-id={clickable ? r.id : undefined}
        onClick={clickable && editable ? () => tap(r.id) : undefined}
      />
    )
  }

  const picture = (m: HmMapData, interactive: boolean) => (
    <svg
      className={`hm__svg${interactive && editable ? ' is-editable' : ''}`}
      viewBox={view.join(' ')}
      role="group"
      aria-label={interactive ? alt : `Vergleichskarte: ${m.title}, Stand ${m.stand}`}
      onClick={interactive ? tapPlace : undefined}
      data-testid={interactive ? 'hm-map' : 'hm-map-before'}
    >
      <Patterns id={uid} unit={unit} />
      <rect className={m.background === 'land' ? 'hm__land' : 'hm__water'} x={vx} y={vy} width={vw} height={vh} />
      <path className="hm__land hm__coast" d={m.land} />
      {m.regions.filter((r) => !r.top).map((r) => region(r, interactive))}
      <path className="hm__water" d={m.water} pointerEvents="none" />
      <path className="hm__land" d={m.isles} pointerEvents="none" />
      <path className="hm__focus" d={m.focus} />
      <path className="hm__river" d={m.rivers} pointerEvents="none" />
      <path className="hm__line" d={m.lines} pointerEvents="none" />
      {m.regions.filter((r) => r.top).map((r) => region(r, interactive))}
      {interactive &&
        items.map((i) => {
          const state = stateOf(i.id)
          const station = ask === 'route' ? input.route.indexOf(i.id) + 1 : 0
          const code = ask === 'color' && input.colors[i.id] ? ` ${codeOf(input.colors[i.id])}` : ''
          const mark = state === 'right' ? ' ✓' : state === 'wrong' ? ' ✗' : state === 'missed' ? ' !' : ''
          if (kind === 'place') {
            return (
              <g key={i.id} className={`hm__place${isMarked(i.id) ? ' is-marked' : ''}${state ? ` is-${state}` : ''}`} data-testid="hm-place" data-id={i.id}>
                <circle cx={i.x} cy={i.y} r={HM_DOT_PX * unit} />
                <text x={i.x} y={i.y + HM_LABEL_PX * 0.36 * unit} textAnchor="middle" fontSize={HM_LABEL_PX * unit}>
                  {station > 0 ? station : i.nr}
                </text>
                {(names || fb || mark) && (
                  <text
                    className="hm__name"
                    x={i.x + shiftX(i.id)}
                    y={i.y + (HM_DOT_PX + HM_LABEL_PX) * unit + shiftY(i.id)}
                    textAnchor={anchorOf(i.x)}
                    fontSize={HM_LABEL_PX * unit}
                  >
                    {`${names || fb ? (station > 0 && !names ? i.nr : i.name) : ''}${mark}`}
                  </text>
                )}
              </g>
            )
          }
          return (
            <text key={i.id} className="hm__label" x={i.x + shiftX(i.id)} y={i.y + shiftY(i.id)} textAnchor="middle" fontSize={HM_LABEL_PX * unit} pointerEvents="none">
              {`${i.nr}${code}${isMarked(i.id) && ask === 'select' && !state ? ' ●' : ''}${mark}`}
            </text>
          )
        })}
      {/* above the markers: a name below a dot would otherwise hide the arrow head */}
      {interactive && fb && ask === 'route' && arrows(fb.spec.route, 'hm-arrow-solution')}
      {interactive && ask === 'route' && arrows(input.route, 'hm-arrow')}
    </svg>
  )

  /** A crop that only shows the sectors of Berlin gets its own title. */
  const titleOf = (m: HmMapData) => (items.length > 0 && items.every((i) => i.id.startsWith('berlin-')) ? 'Berlin in vier Sektoren' : m.title)

  const figure = (m: HmMapData, interactive: boolean, label?: string) => (
    <figure className="hm__figure">
      <figcaption className="hm__head">
        <strong>{label ? `${label}: ${titleOf(m)}` : titleOf(m)}</strong>
        <span>Stand: {m.stand}</span>
        <span className="hm__note">vereinfachte Karte</span>
      </figcaption>
      <div className="hm__board" ref={interactive ? boardRef : undefined} style={{ '--hm-ratio': vw / vh } as React.CSSProperties}>
        {picture(m, interactive)}
      </div>
    </figure>
  )

  return (
    <div className="hm">
      {instruction && <p className="hm__instruction">{instruction}</p>}
      {ask === 'color' && (
        <div className="hm__categories" role="group" aria-label="Kategorie wählen">
          {categories.map((c, i) => (
            <button
              key={c.id}
              type="button"
              className={`hm__category${editable && category?.id === c.id ? ' is-active' : ''}`}
              data-testid="hm-category"
              data-id={c.id}
              aria-pressed={editable ? category?.id === c.id : undefined}
              disabled={disabled}
              onClick={() => setActive(c.id)}
            >
              <svg className="hm__swatch" viewBox="0 0 16 16" aria-hidden="true">
                <Patterns id={`${uid}-s${i}`} unit={1} />
                <rect width="16" height="16" fill={`url(#${uid}-s${i}-c${i + 1})`} />
              </svg>
              <span>
                <b>{HM_CODES[i]}</b> {c.label}
              </span>
            </button>
          ))}
        </div>
      )}
      <div className={`hm__maps${before ? ' hm__maps--two' : ''}`}>
        {before && figure(before, false, 'Vorher')}
        {figure(map, true, before ? 'Nachher' : undefined)}
      </div>
      <ul className="hm__list" aria-label={kind === 'place' ? 'Orte' : 'Gebiete'}>
        {items.map((i) => {
          const state = stateOf(i.id)
          const text = describe(i.id)
          return (
            <li key={i.id}>
              <button
                type="button"
                className={`hm__item${isMarked(i.id) ? ' is-marked' : ''}${state ? ` is-${state}` : ''}`}
                data-testid="hm-item"
                data-id={i.id}
                aria-pressed={editable ? isMarked(i.id) : undefined}
                disabled={disabled}
                onClick={() => tap(i.id)}
              >
                <span className="hm__nr">{i.nr}</span>
                <span className="hm__body">
                  <span>{labelOf(i.id)}</span>
                  {text && <span className="hm__status">{text}</span>}
                </span>
              </button>
            </li>
          )
        })}
      </ul>
      {editable && (
        <button type="button" className="hm__tool" data-testid="hm-reset" disabled={!touched} onClick={reset}>
          Zurücksetzen
        </button>
      )}
      <p className="hm__status-line" role="status" aria-live="polite" data-testid="hm-status">
        {editable ? message : ''}
      </p>
      {fb && (
        <ul className="hm__hints" data-testid="hm-hints">
          {fb.messages.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
      )}
      <p className="hm__credit">
        {before && mode === 'compare' && before.attribution !== map.attribution ? `${before.attribution} ${map.attribution}` : map.attribution}
      </p>
    </div>
  )
}
