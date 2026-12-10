import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { Stopwatch, type StopwatchProps } from './Stopwatch'
import { SW_HIT_RADIUS } from '../lib/stopwatchGeometry'

const blank = { kind: 'stopwatch', seconds: null, touched: false } as const
const base: StopwatchProps = { mode: 'read', resolution: 0.2, target: 12.4, value: blank, onChange: () => {} }
const render = (over: Partial<StopwatchProps> = {}) => renderToStaticMarkup(createElement(Stopwatch, { ...base, ...over }))

describe('Stopwatch', () => {
  it('read: group svg, hands, two decimal fields, no spoiler', () => {
    const html = render()
    expect(html).toContain('role="group"')
    expect(html).not.toContain('role="img"')
    expect(html).toContain('aria-label="Stoppuhr: Zeit ablesen"')
    expect(html).toContain('viewBox="0 0 400 420"')
    expect(html).toContain('inputMode="decimal"')
    expect(html).not.toContain('role="slider"')
    expect(html).not.toContain('12,4')
    expect(html).not.toContain('data-seconds')
  })
  it('read: shows typed value with comma', () => {
    const html = render({ value: { kind: 'stopwatch', seconds: 95.3, touched: true } })
    expect(html).toContain('value="35,3"')
  })
  it('set: two sliders at zero, independent of the target', () => {
    const a = render({ mode: 'set', target: 12.4 })
    const b = render({ mode: 'set', target: 95.2 })
    expect(a.match(/role="slider"/g)).toHaveLength(2)
    expect(a).toContain('stopwatch__svg--set')
    expect(a).toContain('data-seconds="0"')
    expect(a).toBe(b.replace(/solution/g, ''))
  })
  it('set: follows the learner, hit radius >= 22, disabled shows solution hands', () => {
    const html = render({ mode: 'set', value: { kind: 'stopwatch', seconds: 95.2, touched: true } })
    expect(html).toContain('aria-valuenow="35.2"')
    expect(html).toContain('aria-valuenow="1"')
    expect(html).toContain('aria-valuetext="1 Minute"')
    expect(html).toContain('Eingestellt: 1 min 35,2 s')
    expect(html).toContain(`r="${SW_HIT_RADIUS}"`)
    const d = render({ mode: 'set', disabled: true })
    expect(d).toContain('stopwatch__solution')
    expect(d).toContain('tabindex="-1"')
    expect(d).toContain('stopwatch__hit--disabled')
  })
  it('measure: animation, real buttons, idle display, reduced motion still has the play button', () => {
    const html = render({ mode: 'measure', target: 4, animation: { kind: 'move' }, reducedMotion: true })
    expect(html).toContain('data-testid="stopwatch-anim"')
    expect(html).toContain('data-phase="idle"')
    expect(html).toContain('>Ablauf abspielen</button>')
    expect(html).toContain('>Start</button>')
    expect(html).toContain('>Stop</button>')
    expect(html).toContain('>Zurücksetzen</button>')
    expect(html).toContain('00:00,00')
    expect(html).not.toContain('Tatsächliche Dauer')
    expect(html).not.toContain('Gemessen')
  })
  it('measure: stored result and review', () => {
    const html = render({ mode: 'measure', target: 4, animation: { kind: 'signal' }, value: { kind: 'stopwatch', seconds: 4.12, touched: true }, disabled: true })
    expect(html).toContain('00:04,12')
    expect(html).toContain('Gemessen: 4,12 s')
    expect(html).toContain('Tatsächliche Dauer: 4,00 s')
    expect(html).toContain('disabled')
  })
})
