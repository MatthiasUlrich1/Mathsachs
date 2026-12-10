import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { curveDrawTask, cdSamplesFromFunction } from '../curriculum/taskHelpers'
import { TaskInteractive } from './TaskMedia'

const task = curveDrawTask({
  question: 'q',
  xAxis: { min: 0, max: 4, step: 1 },
  yAxis: { min: 0, max: 80, step: 10 },
  target: { type: 'samples', points: cdSamplesFromFunction((t) => 5 * t * t, 0, 4, 17) },
  solution: 's',
  explanation: 'e',
})
const wrong = { kind: 'curveDraw' as const, mode: 'draw' as const, curve: [[0, 0], [4, 0]] as Array<[number, number]> }
const html = (extra: Record<string, unknown>) =>
  renderToStaticMarkup(createElement(TaskInteractive, { task, value: wrong, onChange: () => {}, ...extra }))

describe('curveDraw reference overlay is gated by the feedback state', () => {
  it('exam / worksheet / locked without evaluation: no reference, no legend', () => {
    for (const extra of [{}, { disabled: true }, { allAtOnce: true }]) {
      const h = html(extra)
      expect(h).not.toContain('cd-reference')
      expect(h).not.toContain('Sollkurve')
    }
  })
  it('only after evaluation (disabled + showSolution) the reference is shown', () => {
    expect(html({ disabled: true, showSolution: true })).toContain('Sollkurve')
    expect(html({ showSolution: true })).not.toContain('Sollkurve')
  })
})
