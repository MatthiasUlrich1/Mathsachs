import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { anatomySrcCandidates } from '../lib/resolveAnatomySrc'
import {
  computeEdgeShift,
  computeMaxWidths,
  computeNudges,
  type LayoutBox,
} from '../lib/imageLabelLayout'
import type { BlockDragFrom } from './blockSlotPointer'
import { useBlockSlotPointer } from './useBlockSlotPointer'
import './ImageLabelSlots.css'

export type ImageLabelSlot = {
  id: string
  /** Drop-field centre as % of image box. */
  x: number
  y: number
  /** Leader tip on the region as % of image box. */
  targetX: number
  targetY: number
}

export interface ImageLabelSlotsProps {
  imageSrc: string
  imageAlt?: string
  attribution: string
  /** Draw SVG leader lines (default true). Set false if the image already has them. */
  drawLeaders?: boolean
  items: Array<{ label: string }>
  slots: ImageLabelSlot[]
  /** Slot contents: item index or null. */
  value: Array<number | null>
  onChange: (slots: Array<number | null>) => void
  instruction?: string
  disabled?: boolean
  /** Per-slot correctness after check. */
  partResults?: boolean[]
}

/**
 * Image labeling: drag or tap answer chips into fixed drop fields.
 * Mobile: Pointer Events + ghost + tap-select then tap-frame.
 */
export const ImageLabelSlots: React.FC<ImageLabelSlotsProps> = ({
  imageSrc,
  imageAlt = '',
  attribution,
  drawLeaders = true,
  items,
  slots,
  value,
  onChange,
  instruction,
  disabled = false,
  partResults,
}) => {
  const srcCandidates = useMemo(
    () => anatomySrcCandidates(imageSrc),
    [imageSrc],
  )
  const [srcIndex, setSrcIndex] = useState(0)
  const [imgFailed, setImgFailed] = useState(false)
  const resolvedSrc = srcCandidates[srcIndex] ?? ''
  /**
   * Natural aspect ratio of the loaded image. The stage uses exactly this
   * ratio, so the % coordinates of fields and leaders refer to the rendered
   * image content box at every width (no letterboxing).
   */
  const [ratio, setRatio] = useState<number | null>(null)
  const imgRef = useRef<HTMLImageElement | null>(null)

  const readRatio = useCallback((img: HTMLImageElement | null) => {
    if (img && img.naturalWidth > 0 && img.naturalHeight > 0) {
      setRatio(img.naturalWidth / img.naturalHeight)
    }
  }, [])

  useEffect(() => {
    setSrcIndex(0)
    setImgFailed(false)
    setRatio(null)
  }, [imageSrc, srcCandidates])

  const stageRef = useRef<HTMLDivElement | null>(null)

  /**
   * Lay out the fields inside the image box (see lib/imageLabelLayout):
   * 1. filled fields that would touch a same-row neighbour get a max width
   *    (one-line ellipsis, full term stays in title),
   * 2. every field is shifted back inside the stage at the edges (--ils-dx),
   * 3. what still overlaps is nudged vertically by a few px (--ils-dy).
   * Empty fields are only obstacles: their size and position never change.
   * Only max-width/transform of absolutely positioned fields change, so the
   * stage size (ResizeObserver) is unaffected and there is no feedback loop.
   */
  const layoutSlots = useCallback(() => {
    const stage = stageRef.current
    if (!stage) return
    const sw = stage.clientWidth
    const sh = stage.clientHeight
    if (!sw || !sh) return
    const els = Array.from(
      stage.querySelectorAll<HTMLElement>('[data-ils-slot]'),
    )
    els.forEach((el) => {
      el.removeAttribute('data-ils-tight')
      el.style.removeProperty('--ils-mw')
    })
    const natural: LayoutBox[] = els.map((el) => ({
      cx: ((parseFloat(el.style.left) || 0) / 100) * sw,
      cy: ((parseFloat(el.style.top) || 0) / 100) * sh,
      w: Math.ceil(el.getBoundingClientRect().width),
      h: Math.ceil(el.getBoundingClientRect().height),
      fixed: !el.classList.contains('filled'),
      // Shrink by at most ~28 %: the rest is solved by a vertical nudge, so
      // long terms stay readable (two lines, hyphenated) instead of "Ta…".
      minW: Math.round(el.getBoundingClientRect().width * 0.72),
    }))
    const maxW = computeMaxWidths(natural, sw)
    els.forEach((el, i) => {
      const m = maxW[i]!
      if (Number.isFinite(m)) {
        el.style.setProperty('--ils-mw', `${m}px`)
        el.setAttribute('data-ils-tight', '')
      }
    })
    const final: LayoutBox[] = natural.map((b, i) => ({
      ...b,
      w: Math.ceil(els[i]!.getBoundingClientRect().width),
      h: Math.ceil(els[i]!.getBoundingClientRect().height),
    }))
    const { dy } = computeNudges(final, sw, sh)
    els.forEach((el, i) => {
      const b = final[i]!
      // Round towards the stage interior so sub-pixel rounding never leaves
      // the field (or its clear button) 1px outside.
      const shift = computeEdgeShift(b.cx, b.w, sw)
      el.style.setProperty(
        '--ils-dx',
        `${shift < 0 ? Math.floor(shift) : Math.ceil(shift)}px`,
      )
      el.style.setProperty('--ils-dy', `${dy[i]!}px`)
    })
  }, [])

  useLayoutEffect(() => {
    layoutSlots()
  })

  useEffect(() => {
    const stage = stageRef.current
    if (!stage || typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(() => layoutSlots())
    ro.observe(stage)
    return () => ro.disconnect()
  }, [layoutSlots])

  useEffect(() => {
    // Cached images may already be complete before onLoad is attached.
    if (imgRef.current?.complete) readRatio(imgRef.current)
  }, [resolvedSrc, readRatio])

  const onImgError = useCallback(() => {
    setSrcIndex((i) => {
      if (i + 1 < srcCandidates.length) return i + 1
      setImgFailed(true)
      return i
    })
  }, [srcCandidates.length])
  const used = new Set(value.filter((s): s is number => s !== null))
  const poolIndices = items.map((_, i) => i).filter((i) => !used.has(i))

  const placeInSlot = useCallback(
    (slotIdx: number, itemIdx: number, fromSlot?: number) => {
      if (disabled) return
      const next = [...value]
      const prev = next[slotIdx]
      if (fromSlot !== undefined) {
        next[fromSlot] = prev ?? null
      }
      next[slotIdx] = itemIdx
      onChange(next)
    },
    [disabled, value, onChange],
  )

  const returnToPool = useCallback(
    (slotIdx: number) => {
      if (disabled) return
      const next = [...value]
      next[slotIdx] = null
      onChange(next)
    },
    [disabled, value, onChange],
  )

  const onDropOnSlot = useCallback(
    (state: BlockDragFrom, slotIdx: number) => {
      if (disabled) return
      if (state.from === 'pool') {
        placeInSlot(slotIdx, state.itemIdx)
      } else if (state.from === 'slot' && state.slotIdx !== slotIdx) {
        const next = [...value]
        const a = next[state.slotIdx] ?? null
        const b = next[slotIdx] ?? null
        next[state.slotIdx] = b
        next[slotIdx] = a
        onChange(next)
      }
    },
    [disabled, value, onChange, placeInSlot],
  )

  const onDropOnPool = useCallback(
    (state: BlockDragFrom) => {
      if (state.from === 'slot') returnToPool(state.slotIdx)
    },
    [returnToPool],
  )

  const getLabel = useCallback(
    (state: BlockDragFrom) => {
      if (state.from === 'pool') return items[state.itemIdx]?.label ?? ''
      const itemIdx = value[state.slotIdx]
      return itemIdx != null ? (items[itemIdx]?.label ?? '') : ''
    },
    [items, value],
  )

  const {
    overSlot,
    overPool,
    ghost,
    status,
    beginPointer,
    onSlotActivate,
    setGhostNode,
    isSelected,
    isDragging,
  } = useBlockSlotPointer({
    slotAttr: 'data-ils-slot',
    poolAttr: 'data-ils-pool',
    disabled,
    getLabel,
    onDropOnSlot,
    onDropOnPool,
  })

  return (
    <div className="image-label-slots">
      {instruction && (
        <p className="image-label-slots__instruction">{instruction}</p>
      )}
      {!disabled && (
        <p className="image-label-slots__hint">
          Ziehen oder tippen: Block wählen, dann Feld antippen.
        </p>
      )}

      <figure className="image-label-slots__figure">
        <div
          ref={stageRef}
          className="image-label-slots__stage"
          style={ratio ? { aspectRatio: String(ratio) } : undefined}
          data-ils-ratio={ratio ? ratio.toFixed(4) : undefined}
        >
          {imgFailed ? (
            <div className="image-label-slots__missing" role="alert">
              Schema-Bild konnte nicht geladen werden. Bitte App aktualisieren
              oder Aufgabe melden.
            </div>
          ) : (
            <img
              ref={imgRef}
              className="image-label-slots__img"
              src={resolvedSrc}
              alt={imageAlt || 'Schema zum Beschriften'}
              draggable={false}
              decoding="async"
              onError={onImgError}
              onLoad={(e) => {
                setImgFailed(false)
                readRatio(e.currentTarget)
              }}
            />
          )}

          {drawLeaders && (
            <svg
              className="image-label-slots__leaders"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden
            >
              {slots.map((s) => (
                <g key={`line-${s.id}`}>
                  <line
                    x1={s.x}
                    y1={s.y}
                    x2={s.targetX}
                    y2={s.targetY}
                    className="image-label-slots__leader-halo"
                  />
                  <line
                    x1={s.x}
                    y1={s.y}
                    x2={s.targetX}
                    y2={s.targetY}
                    className="image-label-slots__leader-line"
                  />
                </g>
              ))}
            </svg>
          )}

          {drawLeaders &&
            slots.map((s) => (
              <span
                key={`dot-${s.id}`}
                className="image-label-slots__leader-dot"
                style={{ left: `${s.targetX}%`, top: `${s.targetY}%` }}
                aria-hidden
              />
            ))}

          {slots.map((s, slotIdx) => {
            const itemIdx = value[slotIdx] ?? null
            const filled = itemIdx !== null
            const label = filled ? items[itemIdx]?.label : ''
            const result = partResults?.[slotIdx]
            const resultClass =
              result === true
                ? 'image-label-slots__slot--ok'
                : result === false
                  ? 'image-label-slots__slot--bad'
                  : ''
            const slotState: BlockDragFrom = { from: 'slot', slotIdx }
            return (
              <div
                key={s.id}
                data-ils-slot={slotIdx}
                className={`image-label-slots__slot ${filled ? 'filled' : ''} ${
                  overSlot === slotIdx ? 'drag-over' : ''
                } ${isSelected(slotState) ? 'selected' : ''} ${resultClass}`}
                style={{ left: `${s.x}%`, top: `${s.y}%` }}
                aria-label={`Beschriftungsfeld ${slotIdx + 1}${result === true ? ': richtig' : result === false ? ': falsch' : ''}`}
                onClick={() => onSlotActivate(slotIdx)}
                role="button"
                tabIndex={disabled ? -1 : 0}
                onKeyDown={(e) => {
                  if (disabled) return
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    onSlotActivate(slotIdx)
                  }
                }}
              >
                {filled ? (
                  <div
                    className={`image-label-slots__chip in-slot ${
                      isDragging(slotState) ? 'dragging' : ''
                    } ${isSelected(slotState) ? 'selected' : ''}`}
                    onPointerDown={(e) => beginPointer(e, slotState)}
                  >
                    <span className="image-label-slots__handle" aria-hidden>
                      ≡
                    </span>
                    <span className="image-label-slots__label" title={label}>
                      {label}
                    </span>
                    {!disabled && (
                      <button
                        type="button"
                        className="image-label-slots__clear"
                        aria-label="Zurück in den Vorrat"
                        onPointerDown={(e) => e.stopPropagation()}
                        onClick={(e) => {
                          e.stopPropagation()
                          returnToPool(slotIdx)
                        }}
                      >
                        ×
                      </button>
                    )}
                  </div>
                ) : (
                  <span className="image-label-slots__placeholder">
                    {slotIdx + 1}
                  </span>
                )}
              </div>
            )
          })}
        </div>
        <figcaption className="image-label-slots__attr">{attribution}</figcaption>
      </figure>

      <div
        className={`image-label-slots__pool ${overPool ? 'drag-over' : ''}`}
        data-ils-pool
        aria-label="Block-Vorrat"
      >
        {poolIndices.map((itemIdx) => {
          const state: BlockDragFrom = { from: 'pool', itemIdx }
          return (
            <div
              key={`pool-${itemIdx}`}
              className={`image-label-slots__chip ${
                isDragging(state) ? 'dragging' : ''
              } ${isSelected(state) ? 'selected' : ''}`}
              onPointerDown={(e) => beginPointer(e, state)}
            >
              <span className="image-label-slots__handle" aria-hidden>
                ≡
              </span>
              <span>{items[itemIdx]!.label}</span>
            </div>
          )
        })}
        {poolIndices.length === 0 && (
          <span className="image-label-slots__pool-empty">Alle Blöcke gesetzt</span>
        )}
      </div>

      {status && <p className="image-label-slots__status">{status}</p>}

      {ghost &&
        createPortal(
          <div
            ref={setGhostNode}
            className="image-label-slots__ghost"
            style={{ left: ghost.x, top: ghost.y }}
            aria-hidden
          >
            {ghost.label}
          </div>,
          document.body,
        )}
    </div>
  )
}
