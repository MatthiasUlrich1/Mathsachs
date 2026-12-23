import { isValidElement, type ReactElement, type ReactNode } from 'react'
import { describe, expect, it, vi } from 'vitest'
import type { UserInput } from '../curriculum/types'

// No DOM environment: plain hooks so the element tree can be inspected and the handlers called directly.
const state = vi.hoisted(() => ({ slots: [] as unknown[], i: 0 }))
vi.mock('react', async (importOriginal) => {
  const actual = await importOriginal<typeof import('react')>()
  return {
    ...actual,
    useState: (initial: unknown) => {
      const i = state.i++
      if (!(i in state.slots)) state.slots[i] = initial
      return [state.slots[i], (v: unknown) => (state.slots[i] = v)]
    },
  }
})

import { SourceAnalysis } from './SourceAnalysis'
import { sourceAnalysisTask } from '../curriculum/sourceAnalysisTaskHelpers'
import { saEmptyInput, type SaView } from '../lib/sourceAnalysisLogic'
import { imageFixture, textFixture } from '../lib/sourceAnalysisFixtures'

type Value = Extract<UserInput, { kind: 'sourceAnalysis' }>
type El = ReactElement<Record<string, unknown>>
const collect = (node: ReactNode, out: El[] = []): El[] => {
  if (Array.isArray(node)) node.forEach((n) => collect(n, out))
  else if (isValidElement(node)) {
    const el = node as El
    out.push(el)
    collect(el.props.children as ReactNode, out)
  }
  return out
}

const harness = (view: SaView) => {
  state.slots = []
  const api = {
    value: { kind: 'sourceAnalysis', ...saEmptyInput() } as Value,
    click(testid: string, id?: string) {
      state.i = 0
      const tree = collect(SourceAnalysis({ ...view, value: api.value, onChange: (v) => (api.value = v as Value) }) as ReactNode)
      const el = tree.find((e) => e.props['data-testid'] === testid && (!id || e.props['data-id'] === id))!
      ;(el.props.onClick as () => void)()
    },
  }
  return api
}

describe('SourceAnalysis text', () => {
  const view = sourceAnalysisTask(textFixture).interactive!.props as unknown as SaView
  it('first category is active; tapping marks, tapping again removes, switching re-marks', () => {
    const h = harness(view)
    h.click('sa-segment', 's2')
    expect(h.value.marks).toEqual({ s2: 'c1' })
    h.click('sa-category', 'c2')
    h.click('sa-segment', 's2')
    expect(h.value.marks).toEqual({ s2: 'c2' })
    h.click('sa-segment', 's2')
    expect(h.value.marks).toEqual({})
    h.click('sa-segment', 's3')
    h.click('sa-reset')
    expect(h.value.marks).toEqual({})
  })
})

describe('SourceAnalysis image', () => {
  const view = sourceAnalysisTask(imageFixture).interactive!.props as unknown as SaView
  it('point then meaning, meaning then point, one point per meaning, remove', () => {
    const h = harness(view)
    h.click('sa-point', 'p1')
    h.click('sa-meaning', 'm1')
    expect(h.value.links).toEqual({ p1: 'm1' })
    h.click('sa-meaning', 'm2')
    h.click('sa-slot', 'p2')
    expect(h.value.links).toEqual({ p1: 'm1', p2: 'm2' })
    h.click('sa-point', 'p3')
    h.click('sa-meaning', 'm1')
    expect(h.value.links).toEqual({ p2: 'm2', p3: 'm1' })
    h.click('sa-unlink', 'p3')
    expect(h.value.links).toEqual({ p2: 'm2' })
  })
})
