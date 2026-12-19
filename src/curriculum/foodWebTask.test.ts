import { describe, expect, it } from 'vitest'
import { foodWebTask } from './taskHelpers'
import { emptyInput, gradeTask } from './types'
import { examAnswerAttempted } from '../exam/examAnswerAttempted'
import { fwBuildSpec } from '../lib/foodWebLogic'

const common = { solution: 's', explanation: 'e' }
const wiese = () =>
  foodWebTask({
    question: 'Zeichne die Nahrungskette einer Wiese.',
    variant: 'chain',
    nodes: [{ id: 'gras', label: 'Gras' }, { id: 'heu', label: 'Heuschrecke' }, { id: 'frosch', label: 'Frosch' }, { id: 'storch', label: 'Storch' }],
    ...common,
  })
const teich = () =>
  foodWebTask({
    question: 'Zeichne das Nahrungsnetz.',
    nodes: [
      { id: 'alge', label: 'Algen', level: 0, col: 0.5 },
      { id: 'pest', label: 'Wasserpest', level: 0, col: 3 },
      { id: 'floh', label: 'Wasserfloh', level: 1, col: 0.5 },
      { id: 'schn', label: 'Schlammschnecke', level: 1, col: 3 },
      { id: 'rot', label: 'Rotauge', level: 2, col: 1.5 },
      { id: 'hecht', label: 'Hecht', level: 3, col: 2.5 },
    ],
    edges: [['alge', 'floh'], ['pest', 'schn'], ['floh', 'rot'], ['schn', 'rot'], ['rot', 'hecht']],
    optionalEdges: [['alge', 'schn']],
    givenEdges: [['rot', 'hecht']],
    roles: { alge: 'producer', pest: 'producer', floh: 'consumer1', schn: 'consumer1', rot: 'consumer2', hecht: 'consumer3' },
    ...common,
  })

describe('foodWebTask', () => {
  it('wiring: type, answer kind, sample answer passes, instruction states the direction', () => {
    const t = wiese()
    expect(t.interactive?.type).toBe('foodWeb')
    expect(t.answerKind).toBe('text')
    expect(t.check(t.sampleAnswer)).toBe(true)
    expect(t.interactive?.props.instruction).toMatch(/vom Gefressenen zum Fresser/)
    expect(t.interactive?.props.instruction).toMatch(/Energieflusses/)
  })
  it('untouched or foreign input never passes', () => {
    const t = wiese()
    expect(t.check(emptyInput('foodWeb'))).toBe(false)
    expect(t.check({ kind: 'value', value: 'Gras' })).toBe(false)
    expect(examAnswerAttempted(t, emptyInput('foodWeb'))).toBe(false)
    expect(gradeTask(t, emptyInput('foodWeb')).fraction).toBe(0)
  })
  it('the question and the props do not carry the arrows; the cards carry no role', () => {
    const t = teich()
    const props = JSON.stringify({ ...t.interactive!.props, evalSpec: undefined })
    expect(props).not.toContain('"required"')
    expect(props).not.toContain('"roles"')
    expect(t.question).not.toMatch(/→|>/)
  })
  it('grade: partial credit and per-part flags; reversed counts as wrong', () => {
    const t = wiese()
    const g = gradeTask(t, { kind: 'foodWeb', edges: [['gras', 'heu'], ['frosch', 'heu']], roles: {} })
    expect(g.fraction).toBeCloseTo(0) // 1 right - 1 wrong (reversed) of 3
    expect(g.parts).toEqual([true, false, false])
    const g2 = gradeTask(t, { kind: 'foodWeb', edges: [['gras', 'heu'], ['heu', 'frosch']], roles: {} })
    expect(g2.fraction).toBeCloseTo(2 / 3)
    expect(gradeTask(t, t.sampleAnswer).fraction).toBe(1)
  })
  it('web with roles: given arrow is not part of the answer, optional is accepted, roles are required', () => {
    const t = teich()
    expect(t.sampleAnswer.kind === 'foodWeb' && t.sampleAnswer.edges).toHaveLength(4)
    expect(t.check(t.sampleAnswer)).toBe(true)
    const s = t.sampleAnswer as Extract<typeof t.sampleAnswer, { kind: 'foodWeb' }>
    expect(t.check({ ...s, edges: [...s.edges, ['alge', 'schn']] })).toBe(true)
    expect(t.check({ ...s, edges: [...s.edges, ['alge', 'hecht']] })).toBe(false)
    expect(t.check({ ...s, roles: { ...s.roles, hecht: 'consumer2' } })).toBe(false)
    expect(t.check({ ...s, roles: {} })).toBe(false)
    expect(t.interactive?.props.givenEdges).toEqual([['rot', 'hecht']])
    expect(t.interactive?.props.instruction).toMatch(/schon vorgegeben/)
    expect(t.interactive?.props.instruction).toMatch(/Rollen/)
  })
  it('roles only task', () => {
    const t = foodWebTask({
      question: 'Ordne die Rollen zu.',
      nodes: [{ id: 'a', label: 'Eiche', level: 0 }, { id: 'b', label: 'Raupe', level: 1 }, { id: 'c', label: 'Hallimasch', level: 2 }],
      roles: { a: 'producer', b: 'consumer1', c: 'decomposer' },
      ...common,
    })
    expect(t.interactive?.props.ask).toBe('roles')
    expect(t.check(t.sampleAnswer)).toBe(true)
    expect(t.check({ kind: 'foodWeb', edges: [], roles: { a: 'producer', b: 'consumer1', c: 'consumer1' } })).toBe(false)
  })
  it('the builder rejects layouts with overlapping cards (same errors as fwBuildSpec)', () => {
    expect(() => foodWebTask({ question: 'q', nodes: [{ id: 'a', label: 'A', level: 0, col: 1 }, { id: 'b', label: 'B', level: 0, col: 1.2 }], edges: [['a', 'b']], ...common })).toThrow(/überlappen/)
    expect(() => fwBuildSpec({ nodes: [], edges: [] })).toThrow()
  })
})
