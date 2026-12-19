import { useId, useState, type KeyboardEvent } from 'react'
import type { UserInput } from '../curriculum/types'
import {
  MIC_BAR_H,
  MIC_BAR_Y,
  MIC_FONT,
  MIC_HEAD_FONT,
  MIC_HEAD_VIEW,
  MIC_HIT_R,
  MIC_LENS_W,
  MIC_MARKER_R,
  MIC_SHAPES,
  MIC_SLIDE_Y,
  MIC_SPECIMEN_NAMES,
  MIC_VIEW,
  MIC_VIEW_BOX,
  MIC_VIEW_R,
  micLensLength,
  micLensX,
  micNumbers,
  micOrderedParts,
  micSpecimenShapes,
  type MicFill,
  type MicShape,
  type MicSpecimen,
} from '../lib/microscopeGeometry'
import {
  MIC_COARSE_MAX,
  MIC_COARSE_STEP,
  MIC_FINE_MAX,
  MIC_FINE_MIN,
  MIC_FINE_STEP,
  micClearPart,
  micEmptyInput,
  micEmptyUi,
  micEvaluate,
  micEyepieceOf,
  micFeedback,
  micNormalize,
  micNudgeCoarse,
  micNudgeFine,
  micPickEyepiece,
  micPickObjective,
  micSetCoarse,
  micSetFine,
  micSetTotal,
  micTapChip,
  micTapPart,
  micTouched,
  micTurnRevolver,
  type MicAsk,
  type MicChip,
  type MicMode,
  type MicPartId,
  type MicSpec,
  type MicUi,
} from '../lib/microscopeLogic'
import { SVG_COLOR } from '../lib/svgTokens'
import './Microscope.css'

type MicValue = Extract<UserInput, { kind: 'microscope' }>

export interface MicroscopeProps {
  mode?: MicMode
  /** parts: the asked parts (markers) and the name chips. */
  partIds?: MicPartId[]
  chips?: MicChip[]
  /** magnify. */
  ask?: MicAsk
  eyepieces?: number[]
  objectives?: number[]
  target?: number
  /** magnify compute: the shown pair; focus: the objective in use and the eyepiece caption. */
  eyepiece?: number
  objective?: number
  /** focus: the slide and the blur for the knob positions (a closure, so the sharp position is not part of the props). */
  specimen?: MicSpecimen
  blurFor?: (coarse: number | null, fine: number | null) => number
  value: MicValue
  onChange: (value: UserInput) => void
  instruction?: string
  disabled?: boolean
  /** After checking only: the full spec for the marks and the feedback (names, product, sharp position). */
  evalSpec?: MicSpec
}

const FILL: Record<MicFill, string> = {
  none: 'none',
  surface: SVG_COLOR.surface,
  a: SVG_COLOR.fillA,
  b: SVG_COLOR.fillB,
  tick: SVG_COLOR.tick,
  highlight: SVG_COLOR.highlight,
  ink: SVG_COLOR.ink,
}

const Shape = ({ s, fill }: { s: MicShape; fill?: string }) => {
  const props = { ...s.attrs, fill: fill ?? FILL[s.fill], stroke: s.stroke === false ? 'none' : SVG_COLOR.ink, strokeWidth: 1.4 }
  return s.tag === 'rect' ? <rect {...props} /> : s.tag === 'circle' ? <circle {...props} /> : s.tag === 'ellipse' ? <ellipse {...props} /> : <path {...props} />
}

const onKey = (fn: () => void) => (e: KeyboardEvent) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault()
    fn()
  }
}

/**
 * Schematic light microscope. Parts: numbered markers on the drawing and a numbered list, name chips (tap part then name or name then part).
 * Magnify: eyepiece / objective chips and revolver buttons (choose) or a number field (compute). Focus: coarse and fine knob (sliders with
 * buttons) change the blur of a round field of view. State transitions live in `microscopeLogic` (pure, tested); this component forwards events.
 * Plain buttons and range inputs, no pointer dragging.
 */
export const Microscope: React.FC<MicroscopeProps> = ({
  mode = 'parts',
  partIds = [],
  chips = [],
  ask = 'choose',
  eyepieces = [10],
  objectives = [4, 10, 40],
  target,
  eyepiece,
  objective,
  specimen = 'zwiebel',
  blurFor,
  value,
  onChange,
  instruction,
  disabled = false,
  evalSpec,
}) => {
  const [ui, setUi] = useState<MicUi>(micEmptyUi())
  const [message, setMessage] = useState('')
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
  const editable = !disabled
  const input = micNormalize(value)
  const touched = micTouched(input)
  const spec = { mode, partIds, chips, ask, eyepieces, objectives } as MicSpec
  const fb = disabled && evalSpec ? { ev: micEvaluate(evalSpec, input), messages: micFeedback(evalSpec, input) } : null

  const push = (next: typeof input) => onChange({ kind: 'microscope', ...next })
  const reset = () => {
    if (!editable || !touched) return
    setUi(micEmptyUi())
    setMessage('Alles zurückgesetzt.')
    push(micEmptyInput())
  }

  const body =
    mode === 'parts' ? (
      <PartsView
        {...{ spec, ui, setUi, setMessage, input, push, editable, fb, partIds, chips }}
        evalSpec={evalSpec}
      />
    ) : mode === 'magnify' ? (
      <MagnifyView {...{ ask, eyepieces, objectives, target, eyepiece, objective, input, push, editable, fb, setMessage }} />
    ) : (
      <FocusView {...{ uid, specimen, blurFor, objective: objective ?? 10, eyepiece: eyepiece ?? 10, input, push, editable, fb, setMessage }} />
    )

  return (
    <div className="mic" role="group" aria-label="Mikroskop">
      {instruction && <p className="mic__instruction">{instruction}</p>}
      {body}
      {editable && (
        <div className="mic__toolbar">
          <button type="button" data-testid="mic-reset" className="mic__tool" onClick={reset} disabled={!touched}>
            Zurücksetzen
          </button>
        </div>
      )}
      <p className="mic__status" role="status" aria-live="polite" data-testid="mic-status">
        {editable ? message : ''}
      </p>
      {fb && fb.messages.length > 0 && (
        <ul className="mic__hints" data-testid="mic-hints">
          {fb.messages.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
      )}
    </div>
  )
}

type Fb = { ev: ReturnType<typeof micEvaluate>; messages: string[] } | null
interface CommonProps {
  input: ReturnType<typeof micNormalize>
  push: (next: ReturnType<typeof micNormalize>) => void
  editable: boolean
  fb: Fb
  setMessage: (m: string) => void
}

// ---------------------------------------------------------------------------
// Parts
// ---------------------------------------------------------------------------

interface PartsProps extends CommonProps {
  spec: MicSpec
  ui: MicUi
  setUi: (u: MicUi) => void
  partIds: MicPartId[]
  chips: MicChip[]
  evalSpec?: MicSpec
}

const PartsView = ({ spec, ui, setUi, setMessage, input, push, editable, fb, partIds, chips, evalSpec }: PartsProps) => {
  const nums = micNumbers(partIds)
  const ordered = micOrderedParts(partIds)
  const name = (id: string | undefined) => chips.find((c) => c.id === id)?.label ?? ''
  const tapPart = (id: MicPartId) => {
    if (!editable) return
    const r = micTapPart(spec, ui, input, id)
    setUi(r.ui)
    setMessage(r.message)
    if (r.input !== input) push(r.input)
  }
  const tapChip = (id: string) => {
    if (!editable) return
    const r = micTapChip(spec, ui, input, id)
    setUi(r.ui)
    setMessage(r.message)
    if (r.input !== input) push(r.input)
  }
  const clear = () => {
    if (!editable || !ui.part) return
    push(micClearPart(input, ui.part))
    setMessage(`Name von Nr. ${nums[ui.part]} entfernt.`)
  }
  const stateOf = (id: MicPartId): 'right' | 'wrong' | null => (fb ? (input.parts[id] === id ? 'right' : 'wrong') : null)

  return (
    <>
      <svg
        className="mic__svg"
        viewBox={`0 0 ${MIC_VIEW.w} ${MIC_VIEW.h}`}
        role="group"
        aria-label="Lichtmikroskop mit nummerierten Teilen"
        data-testid="mic-drawing"
        preserveAspectRatio="xMidYMid meet"
      >
        {MIC_SHAPES.map((s, i) => (
          <Shape key={i} s={s} fill={s.part && s.part === ui.part ? SVG_COLOR.highlight : undefined} />
        ))}
        {ordered.map((p) => {
          const [mx, my] = p.marker
          const [ax, ay] = p.anchor
          const st = stateOf(p.id)
          const sel = ui.part === p.id
          return (
            <g
              key={p.id}
              className={`mic__marker${sel ? ' is-selected' : ''}${st ? ` is-${st}` : ''}${editable ? '' : ' is-locked'}`}
              role="button"
              tabIndex={-1}
              aria-label={`Teil ${nums[p.id]}`}
              data-testid="mic-marker"
              data-part={p.id}
              onClick={() => tapPart(p.id)}
              onKeyDown={onKey(() => tapPart(p.id))}
            >
              <line x1={mx} y1={my} x2={ax} y2={ay} className="mic__leader" />
              <circle cx={ax} cy={ay} r={3} className="mic__dot" />
              <circle cx={mx} cy={my} r={MIC_HIT_R} className="mic__hit" />
              <circle cx={mx} cy={my} r={MIC_MARKER_R} className="mic__disc" />
              <text x={mx} y={my + MIC_FONT * 0.35} textAnchor="middle" fontSize={MIC_FONT} className="mic__num-text">
                {nums[p.id]}
              </text>
            </g>
          )
        })}
      </svg>

      <ol className="mic__rows" aria-label="Nummern der Teile">
        {ordered.map((p) => {
          const placed = input.parts[p.id]
          const st = stateOf(p.id)
          return (
            <li key={p.id}>
              <button
                type="button"
                data-testid="mic-row"
                data-part={p.id}
                data-mark={st ?? undefined}
                className={`mic__row${ui.part === p.id ? ' is-selected' : ''}${st ? ` is-${st}` : ''}`}
                aria-pressed={ui.part === p.id}
                disabled={!editable}
                aria-label={`Nummer ${nums[p.id]}: ${placed ? name(placed) : 'noch ohne Namen'}${ui.chip ? `. Enter legt „${name(ui.chip)}“ hierher` : ''}`}
                onClick={() => tapPart(p.id)}
              >
                <span className="mic__num">{nums[p.id]}</span>
                <span className="mic__assigned">{placed ? name(placed) : 'Name wählen'}</span>
              </button>
              {fb && st === 'wrong' && evalSpec && (
                <span className="mic__note" data-testid="mic-note">
                  richtig: {p.name}
                </span>
              )}
            </li>
          )
        })}
      </ol>

      <div className="mic__chips" role="group" aria-label="Namen">
        {chips.map((c) => {
          const where = Object.entries(input.parts).find(([, id]) => id === c.id)?.[0]
          return (
            <button
              key={c.id}
              type="button"
              data-testid="mic-chip"
              data-chip={c.id}
              className={`mic__chip${ui.chip === c.id ? ' is-selected' : ''}${where ? ' is-placed' : ''}`}
              aria-pressed={ui.chip === c.id}
              disabled={!editable}
              onClick={() => tapChip(c.id)}
            >
              {c.label}
              {where && <span className="mic__where"> (Nr. {nums[where]})</span>}
            </button>
          )
        })}
      </div>
      {editable && ui.part && input.parts[ui.part] && (
        <div className="mic__toolbar">
          <button type="button" data-testid="mic-clear" className="mic__tool" onClick={clear}>
            Name von Nr. {nums[ui.part]} entfernen
          </button>
        </div>
      )}
    </>
  )
}

// ---------------------------------------------------------------------------
// Magnify
// ---------------------------------------------------------------------------

interface MagnifyProps extends CommonProps {
  ask: MicAsk
  eyepieces: number[]
  objectives: number[]
  target?: number
  eyepiece?: number
  objective?: number
}

const MagnifyView = ({ ask, eyepieces, objectives, target, eyepiece, objective, input, push, editable, fb, setMessage }: MagnifyProps) => {
  const compute = ask === 'compute'
  const shownEye = compute ? (eyepiece ?? null) : micEyepieceOf({ eyepieces }, input)
  const shownObj = compute ? (objective ?? null) : input.objective
  const n = objectives.length
  const pickE = (e: number) => {
    if (!editable) return
    setMessage(`Okular ${e}× eingesetzt.`)
    push(micPickEyepiece(input, e))
  }
  const pickO = (o: number) => {
    if (!editable) return
    setMessage(`Objektiv ${o}× eingerastet.`)
    push(micPickObjective(input, o))
  }
  const turn = (dir: 1 | -1) => {
    if (!editable) return
    const next = micTurnRevolver(objectives, input, dir)
    setMessage(`Revolver gedreht: Objektiv ${next.objective}× eingerastet.`)
    push(next)
  }
  const engaged = shownObj !== null ? objectives.indexOf(shownObj) : -1
  const barW = (n - 1) * 78 + MIC_LENS_W + 56
  const barX = MIC_HEAD_VIEW.w / 2 - barW / 2
  return (
    <>
      {!compute && target !== undefined && (
        <p className="mic__target" data-testid="mic-target">
          Gesucht: Gesamtvergrößerung <strong>{target}-fach</strong>
        </p>
      )}
      <svg
        className="mic__svg mic__svg--head"
        viewBox={`0 0 ${MIC_HEAD_VIEW.w} ${MIC_HEAD_VIEW.h}`}
        role="group"
        aria-label="Okular und Objektivrevolver"
        data-testid="mic-head"
      >
        <text x={MIC_HEAD_VIEW.w / 2} y={16} textAnchor="middle" fontSize={MIC_HEAD_FONT} className="mic__label">
          {shownEye !== null ? `Okular ${shownEye}×` : 'Okular: noch nicht gewählt'}
        </text>
        <rect x={MIC_HEAD_VIEW.w / 2 - 15} y={24} width={30} height={34} rx={3} fill={SVG_COLOR.fillA} stroke={SVG_COLOR.ink} strokeWidth={1.4} />
        <rect x={MIC_HEAD_VIEW.w / 2 - 10} y={58} width={20} height={MIC_BAR_Y - 58} fill={SVG_COLOR.surface} stroke={SVG_COLOR.ink} strokeWidth={1.4} />
        <rect x={barX} y={MIC_BAR_Y} width={barW} height={MIC_BAR_H} rx={6} fill={SVG_COLOR.surface} stroke={SVG_COLOR.ink} strokeWidth={1.4} />
        {objectives.map((o, i) => {
          const cx = micLensX(i, n)
          const len = micLensLength(o)
          const on = i === engaged
          return (
            <g key={o} data-testid="mic-lens" data-engaged={on ? 'true' : undefined}>
              {on && (
                <polygon
                  points={`${cx - 8},${MIC_BAR_Y + MIC_BAR_H + len} ${cx + 8},${MIC_BAR_Y + MIC_BAR_H + len} ${cx + 30},${MIC_SLIDE_Y} ${cx - 30},${MIC_SLIDE_Y}`}
                  fill={SVG_COLOR.highlight}
                  opacity={0.45}
                />
              )}
              <rect
                x={cx - MIC_LENS_W / 2}
                y={MIC_BAR_Y + MIC_BAR_H}
                width={MIC_LENS_W}
                height={len}
                rx={3}
                fill={on ? SVG_COLOR.fillB : SVG_COLOR.surface}
                stroke={SVG_COLOR.ink}
                strokeWidth={on ? 2.4 : 1.2}
              />
              <text x={cx} y={MIC_BAR_Y + MIC_BAR_H / 2 + MIC_HEAD_FONT * 0.35} textAnchor="middle" fontSize={MIC_HEAD_FONT} className="mic__label">
                {o}×
              </text>
            </g>
          )
        })}
        <rect x={barX - 6} y={MIC_SLIDE_Y} width={barW + 12} height={8} fill={SVG_COLOR.highlight} stroke={SVG_COLOR.ink} strokeWidth={1.2} />
        <text x={MIC_HEAD_VIEW.w / 2} y={MIC_SLIDE_Y + 26} textAnchor="middle" fontSize={MIC_HEAD_FONT} className="mic__label">
          Objekt
        </text>
      </svg>

      {compute ? (
        <label className="mic__field">
          <span className="mic__field-label">
            Okular {eyepiece}× · Objektiv {objective}× → Gesamtvergrößerung
          </span>
          <input
            type="text"
            inputMode="decimal"
            className="mic__input"
            data-testid="mic-total"
            autoComplete="off"
            value={input.total}
            disabled={!editable}
            aria-label="Gesamtvergrößerung"
            onChange={(e) => push(micSetTotal(input, e.target.value))}
          />
        </label>
      ) : (
        <>
          {eyepieces.length > 1 && (
            <div className="mic__chips" role="group" aria-label="Okular wählen">
              {eyepieces.map((e) => (
                <button
                  key={e}
                  type="button"
                  data-testid={`mic-eyepiece-${e}`}
                  className={`mic__chip${input.eyepiece === e ? ' is-selected' : ''}`}
                  aria-pressed={input.eyepiece === e}
                  disabled={!editable}
                  onClick={() => pickE(e)}
                >
                  Okular {e}×
                </button>
              ))}
            </div>
          )}
          <div className="mic__chips" role="group" aria-label="Objektiv wählen (Revolver)">
            <button type="button" data-testid="mic-turn-prev" className="mic__tool" disabled={!editable} onClick={() => turn(-1)} aria-label="Revolver nach links drehen">
              ⟲ Revolver
            </button>
            {objectives.map((o) => (
              <button
                key={o}
                type="button"
                data-testid={`mic-objective-${o}`}
                className={`mic__chip${input.objective === o ? ' is-selected' : ''}`}
                aria-pressed={input.objective === o}
                disabled={!editable}
                onClick={() => pickO(o)}
              >
                Objektiv {o}×
              </button>
            ))}
            <button type="button" data-testid="mic-turn-next" className="mic__tool" disabled={!editable} onClick={() => turn(1)} aria-label="Revolver nach rechts drehen">
              Revolver ⟳
            </button>
          </div>
        </>
      )}
      {fb && !compute && (
        <p className={`mic__result ${fb.ev.ok ? 'is-right' : 'is-wrong'}`} data-testid="mic-result" data-mark={fb.ev.ok ? 'right' : 'wrong'}>
          {fb.ev.ok ? 'Richtig eingestellt.' : 'Die Gesamtvergrößerung stimmt nicht.'}
        </p>
      )}
      {fb && compute && (
        <p className={`mic__result ${fb.ev.ok ? 'is-right' : 'is-wrong'}`} data-testid="mic-result" data-mark={fb.ev.ok ? 'right' : 'wrong'}>
          {fb.ev.ok ? 'Richtig berechnet.' : 'Die Zahl stimmt nicht.'}
        </p>
      )}
    </>
  )
}

// ---------------------------------------------------------------------------
// Focus
// ---------------------------------------------------------------------------

interface FocusProps extends CommonProps {
  uid: string
  specimen: MicSpecimen
  blurFor?: (coarse: number | null, fine: number | null) => number
  objective: number
  eyepiece: number
}

const FocusView = ({ uid, specimen, blurFor, objective, eyepiece, input, push, editable, fb, setMessage }: FocusProps) => {
  const sigma = blurFor ? blurFor(input.coarse, input.fine) : 0
  const shapes = micSpecimenShapes(specimen, objective)
  const filterId = `mic-blur-${uid}`
  const clipId = `mic-clip-${uid}`
  const coarse = input.coarse ?? 0
  const fine = input.fine ?? 0
  const sigmaText = Math.round(sigma * 100) / 100
  return (
    <>
      <p className="mic__caption" data-testid="mic-caption">
        {MIC_SPECIMEN_NAMES[specimen]} · Okular {eyepiece}× · Objektiv {objective}× · {eyepiece * objective}-fach
      </p>
      <svg
        className="mic__svg mic__svg--view"
        viewBox={`0 0 ${MIC_VIEW_BOX} ${MIC_VIEW_BOX}`}
        role="group"
        aria-label="Blick durchs Mikroskop"
        data-testid="mic-view"
        data-sigma={sigmaText}
      >
        <defs>
          <clipPath id={clipId}>
            <circle cx={MIC_VIEW_BOX / 2} cy={MIC_VIEW_BOX / 2} r={MIC_VIEW_R} />
          </clipPath>
          <filter id={filterId} filterUnits="userSpaceOnUse" x={-60} y={-60} width={MIC_VIEW_BOX + 120} height={MIC_VIEW_BOX + 120}>
            <feGaussianBlur stdDeviation={sigma} />
          </filter>
        </defs>
        <circle cx={MIC_VIEW_BOX / 2} cy={MIC_VIEW_BOX / 2} r={MIC_VIEW_R} fill={SVG_COLOR.paper} />
        <g clipPath={`url(#${clipId})`}>
          <g filter={sigma > 0 ? `url(#${filterId})` : undefined}>
            <rect x={-40} y={-40} width={MIC_VIEW_BOX + 80} height={MIC_VIEW_BOX + 80} fill={SVG_COLOR.paper} />
            {shapes.map((s, i) => (
              <Shape key={i} s={s} />
            ))}
          </g>
        </g>
        <circle cx={MIC_VIEW_BOX / 2} cy={MIC_VIEW_BOX / 2} r={MIC_VIEW_R} fill="none" stroke={SVG_COLOR.ink} strokeWidth={4} />
      </svg>

      <div className="mic__knobs">
        <Knob
          label="Grobtrieb"
          testId="coarse"
          min={0}
          max={MIC_COARSE_MAX}
          step={MIC_COARSE_STEP}
          value={coarse}
          editable={editable}
          onSet={(v) => {
            push(micSetCoarse(input, v))
            setMessage(`Grobtrieb auf ${Math.round(v / MIC_COARSE_STEP) * MIC_COARSE_STEP} gestellt.`)
          }}
          onNudge={(d) => {
            const next = micNudgeCoarse(input, d)
            push(next)
            setMessage(`Grobtrieb auf ${next.coarse} gestellt.`)
          }}
          lower="Tisch anheben"
          higher="Tisch absenken"
        />
        <Knob
          label="Feintrieb"
          testId="fine"
          min={MIC_FINE_MIN}
          max={MIC_FINE_MAX}
          step={MIC_FINE_STEP}
          value={fine}
          editable={editable}
          onSet={(v) => {
            push(micSetFine(input, v))
            setMessage(`Feintrieb auf ${v} gestellt.`)
          }}
          onNudge={(d) => {
            const next = micNudgeFine(input, d)
            push(next)
            setMessage(`Feintrieb auf ${next.fine} gestellt.`)
          }}
          lower="Tisch etwas anheben"
          higher="Tisch etwas absenken"
        />
      </div>
      {fb && (
        <p className={`mic__result ${fb.ev.ok ? 'is-right' : 'is-wrong'}`} data-testid="mic-result" data-mark={fb.ev.ok ? 'right' : 'wrong'}>
          {fb.ev.ok ? 'Das Bild ist scharf.' : 'Das Bild ist nicht scharf.'}
        </p>
      )}
    </>
  )
}

interface KnobProps {
  label: string
  testId: string
  min: number
  max: number
  step: number
  value: number
  editable: boolean
  lower: string
  higher: string
  onSet: (v: number) => void
  onNudge: (dir: 1 | -1) => void
}

const Knob = ({ label, testId, min, max, step, value, editable, lower, higher, onSet, onNudge }: KnobProps) => (
  <div className="mic__knob" role="group" aria-label={label}>
    <span className="mic__knob-label">
      {label}: <strong data-testid={`mic-${testId}-value`}>{value}</strong>
    </span>
    <div className="mic__knob-row">
      <button type="button" data-testid={`mic-${testId}-down`} className="mic__tool mic__step" disabled={!editable || value <= min} aria-label={`${label}: ${lower}`} onClick={() => onNudge(-1)}>
        −
      </button>
      <input
        type="range"
        className="mic__range"
        data-testid={`mic-${testId}-range`}
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={!editable}
        aria-label={label}
        aria-valuetext={`${value}`}
        onChange={(e) => onSet(Number(e.target.value))}
      />
      <button type="button" data-testid={`mic-${testId}-up`} className="mic__tool mic__step" disabled={!editable || value >= max} aria-label={`${label}: ${higher}`} onClick={() => onNudge(1)}>
        +
      </button>
    </div>
  </div>
)
