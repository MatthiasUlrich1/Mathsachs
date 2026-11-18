import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { RayDiagram, type RayDiagramProps } from './RayDiagram'
import { RAY_HIT_RADIUS, RAY_VIEWBOX, rayHitPoints, rayToSvg } from '../lib/rayGeometry'

// Static markup only (no DOM environment). Pointer maths lives in rayGeometry (rayGeometry.test.ts).
const blank: RayDiagramProps['value'] = { kind: 'rayDiagram', ends: [], point: null }

const base: RayDiagramProps = {
  mode: 'construct',
  element: 'convexLens',
  objectDistance: 4,
  objectHeight: 2,
  focalLength: 2,
  rays: ['parallel', 'central'],
  value: blank,
  onChange: () => {},
}

const render = (over: Partial<RayDiagramProps> = {}) => renderToStaticMarkup(createElement(RayDiagram, { ...base, ...over }))

describe('RayDiagram', () => {
  it('construct: group svg, viewBox, one focusable handle per ray resting on its hit point', () => {
    const html = render()
    expect(html).toContain('role="group"')
    expect(html).not.toContain('role="img"')
    expect(html).toContain(`viewBox="0 0 ${RAY_VIEWBOX.w} ${RAY_VIEWBOX.h}"`)
    expect(html).toContain('aria-label="Optische Bank mit Sammellinse: Strahlen vervollständigen"')
    expect(html.match(/data-testid="ray-handle"/g)?.length).toBe(2)
    const hit = rayToSvg(rayHitPoints({ ...base, rays: ['parallel', 'central'] })[0]!)
    expect(html).toContain(`cx="${hit.x}" cy="${hit.y}" r="${RAY_HIT_RADIUS}"`)
    expect(RAY_HIT_RADIUS).toBeGreaterThanOrEqual(22)
    expect(html).toContain('tabindex="0"')
    expect(html).toContain('noch nicht gesetzt')
    expect(html).toContain('>F<')
    expect(html).toContain("F&#x27;")
    expect(html).toContain('Sammellinse')
  })

  it('shows no solution before the task is closed: no student, solution or image drawing', () => {
    const html = render()
    expect(html).not.toContain('ray-diagram__student')
    expect(html).not.toContain('ray-diagram__solution')
    expect(html).not.toContain('ray-diagram__image')
  })

  it('start state does not depend on anything but the bench', () => {
    expect(render({ value: blank })).toBe(render({ value: { kind: 'rayDiagram', ends: [null, null], point: null } }))
  })

  it('draws the learner ray and moves the handle to the end point', () => {
    const html = render({ value: { kind: 'rayDiagram', ends: [{ x: 2, y: 0 }, null], point: null } })
    expect(html).toContain('ray-diagram__student')
    expect(html).toContain('ray-diagram__handle--placed')
    expect(html).toContain('bei 2 | 0')
    const e = rayToSvg({ x: 2, y: 0 })
    expect(html).toContain(`cx="${e.x}" cy="${e.y}"`)
  })

  it('disabled: default cursor class, solution rays, handles not focusable', () => {
    const html = render({ disabled: true })
    expect(html).toContain('ray-diagram__review')
    expect(html).toContain('ray-diagram__handle--disabled')
    expect(html).toContain('tabindex="-1"')
  })

  it('image: marker is unplaced at first, nothing announces the image position', () => {
    const html = render({ mode: 'image', rays: [] })
    expect(html).toContain('data-testid="ray-marker"')
    expect(html).toContain('Bildpunkt noch nicht gesetzt')
    expect(html).not.toContain('data-testid="ray-handle"')
    expect(html).not.toContain('<ol')
    expect(html).not.toContain('ray-diagram__image')
    const placed = render({ mode: 'image', rays: [], value: { kind: 'rayDiagram', ends: [], point: { x: 3, y: -1 } } })
    expect(placed).toContain('bei 3 | −1')
    expect(render({ mode: 'image', rays: [], disabled: true })).toContain('ray-diagram__image')
  })

  it('plane mirror with normals; numbered ray legend', () => {
    const html = render({ element: 'planeMirror', focalLength: undefined, objectDistance: 3, rays: ['reflection'], hits: [0], showNormal: true })
    expect(html).toContain('ray-diagram__normal')
    expect(html).toContain('Ebener Spiegel')
    expect(html).toContain('<li>Reflexionsstrahl</li>')
    expect(html).not.toContain('>F<')
  })

  it('concave mirror shows a single F', () => {
    const html = render({ element: 'concaveMirror', objectDistance: 6, objectHeight: 1, focalLength: 3, rays: ['parallel'] })
    expect(html.match(/>F</g)?.length).toBe(1)
    expect(html).toContain('Hohlspiegel')
  })

  it('only the dragging svg captures touch gestures (css) and has stable handlers', () => {
    expect(render()).toContain('class="ray-diagram__svg"')
  })
})
