import { describe, expect, it, vi } from 'vitest'

const setters: Array<ReturnType<typeof vi.fn>> = []
// History state starts non-empty (as after some drawing); every setter is recorded.
vi.mock('react', async (importOriginal) => {
  const actual = await importOriginal<typeof import('react')>()
  return {
    ...actual,
    useRef: <T,>(v: T) => ({ current: v }),
    useState: <T,>(v: T) => {
      const set = vi.fn()
      setters.push(set)
      return [Array.isArray(v) ? ([{ kind: 'curveDraw', mode: 'draw', curve: [[0, 0], [1, 1]] }] as unknown as T) : v, set]
    },
  }
})

import { CurveDraw } from './CurveDraw'

const props = { xAxis: { min: 0, max: 4, step: 1 }, yAxis: { min: 0, max: 80, step: 10 }, onChange: () => {} }

describe('CurveDraw external reset', () => {
  it('clears history and selection when the value arrives empty without being emitted by the widget', () => {
    setters.length = 0
    CurveDraw({ ...props, value: { kind: 'curveDraw', mode: 'draw', curve: [] } })
    // useState order: live, selected, history -> selected and history are reset
    expect(setters[1]).toHaveBeenCalledWith(-1)
    expect(setters[2]).toHaveBeenCalledWith([])
  })
  it('does nothing while a curve exists', () => {
    setters.length = 0
    CurveDraw({ ...props, value: { kind: 'curveDraw', mode: 'draw', curve: [[0, 0], [4, 80]] } })
    expect(setters.every((s) => s.mock.calls.length === 0)).toBe(true)
  })
})
