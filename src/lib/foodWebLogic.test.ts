import { describe, expect, it } from 'vitest'
import {
  FW_ARROW_HIT,
  FW_CARD_H,
  FW_CARD_W,
  FW_LABEL_FONT,
  FW_MAX_LABEL,
  FW_MIN_ARROW,
  FW_ROLES,
  FW_W,
  fwAddEdge,
  fwArrow,
  fwBlockingNodes,
  fwBuildSpec,
  fwCleanInput,
  fwEmptyInput,
  fwEvaluate,
  fwFeedback,
  fwFindCycle,
  fwInitialUi,
  fwIsLinearChain,
  fwLayout,
  fwNodeAt,
  fwOverlappingNodes,
  fwRemoveEdge,
  fwSegmentHitsBox,
  fwSummary,
  fwTapNode,
  fwTapRole,
  fwTextOverflows,
  fwTouched,
  foodWebPrintSvg,
  type FwInput,
  type FwSpec,
} from './foodWebLogic'

const chain = fwBuildSpec({
  variant: 'chain',
  nodes: [
    { id: 'gras', label: 'Gras' },
    { id: 'heu', label: 'Heuschrecke' },
    { id: 'frosch', label: 'Frosch' },
    { id: 'storch', label: 'Storch' },
  ],
})

const pond: FwSpec = fwBuildSpec({
  nodes: [
    { id: 'alge', label: 'Algen', level: 0, col: 0.5 },
    { id: 'wasserpest', label: 'Wasserpest', level: 0, col: 3 },
    { id: 'daphnie', label: 'Wasserfloh', level: 1, col: 0.5 },
    { id: 'schnecke', label: 'Schlammschnecke', level: 1, col: 3 },
    { id: 'rotauge', label: 'Rotauge', level: 2, col: 1.5 },
    { id: 'hecht', label: 'Hecht', level: 3, col: 2.5 },
  ],
  edges: [['alge', 'daphnie'], ['wasserpest', 'schnecke'], ['daphnie', 'rotauge'], ['schnecke', 'rotauge'], ['rotauge', 'hecht']],
  optionalEdges: [['alge', 'schnecke']],
  roles: { alge: 'producer', wasserpest: 'producer', daphnie: 'consumer1', schnecke: 'consumer1', rotauge: 'consumer2', hecht: 'consumer3' },
})

const input = (edges: Array<[string, string]>, roles: Record<string, string> = {}): FwInput => ({ edges, roles })

describe('fwBuildSpec', () => {
  it('chain: arrangement independent of the flow order, consecutive arrows by default', () => {
    expect(chain.required).toEqual([['gras', 'heu'], ['heu', 'frosch'], ['frosch', 'storch']])
    // alphabetical: Frosch, Gras, Heuschrecke, Storch -> slots of FW_CHAIN_SLOTS[4]
    const pos = Object.fromEntries(chain.nodes.map((n) => [n.id, [n.col, n.level]]))
    expect(pos).toEqual({ frosch: [2, 0], gras: [0.5, 1], heu: [3.5, 1], storch: [2, 2] })
    const reversed = fwBuildSpec({ variant: 'chain', nodes: [...chain.nodes].reverse().map((n) => ({ id: n.id, label: n.label })) })
    expect(Object.fromEntries(reversed.nodes.map((n) => [n.id, [n.col, n.level]]))).toEqual(pos)
    expect(reversed.required[0]).toEqual(['storch', 'frosch'])
    expect(chain.ask).toBe('edges')
    expect(fwIsLinearChain(chain.required)).toBe(true)
  })
  it('every order of a chain of 2 to 5 cards fits the layout (no arrow over a third card, long enough)', () => {
    for (let n = 2; n <= 5; n++) {
      const ids = Array.from({ length: n }, (_, i) => `n${i}`)
      const perms = (a: string[]): string[][] => (a.length <= 1 ? [a] : a.flatMap((x, i) => perms([...a.slice(0, i), ...a.slice(i + 1)]).map((p) => [x, ...p])))
      for (const order of perms(ids)) {
        expect(() => fwBuildSpec({ variant: 'chain', nodes: order.map((id) => ({ id, label: `Tier ${id}` })) })).not.toThrow()
      }
      // all pairs, not only the consecutive ones (the learner may draw any arrow)
      const spec = fwBuildSpec({ variant: 'chain', nodes: ids.map((id, i) => ({ id, label: String.fromCharCode(65 + i).repeat(16) })) })
      const layout = fwLayout(spec.nodes)
      expect(fwOverlappingNodes(layout)).toEqual([])
      for (const a of ids) for (const b of ids) if (a !== b) expect(fwBlockingNodes(layout, a, b)).toEqual([])
    }
  })
  it('web with roles asks both', () => {
    expect(pond.ask).toBe('both')
    expect(pond.optional).toEqual([['alge', 'schnecke']])
    expect(fwIsLinearChain(pond.required)).toBe(false)
  })
  it('rejects unusable tasks with a message', () => {
    const n = [{ id: 'a', label: 'A', level: 0 }, { id: 'b', label: 'B', level: 1 }]
    expect(() => fwBuildSpec({ nodes: [n[0]!] })).toThrow()
    expect(() => fwBuildSpec({ nodes: n, edges: [['a', 'x']] })).toThrow(/unbekannt/)
    expect(() => fwBuildSpec({ nodes: n, edges: [['a', 'a']] })).toThrow(/sich selbst/)
    expect(() => fwBuildSpec({ nodes: n })).toThrow(/Weder/)
    expect(() => fwBuildSpec({ nodes: n, edges: [['a', 'b']], givenEdges: [['a', 'b']] })).toThrow(/nichts zu zeichnen/)
    expect(() => fwBuildSpec({ nodes: n, edges: [['a', 'b']], givenEdges: [['b', 'a']] })).toThrow(/nicht Teil/)
    expect(() => fwBuildSpec({ nodes: n, edges: [['a', 'b']], optionalEdges: [['a', 'b']] })).toThrow(/und Zusatz/)
    expect(() => fwBuildSpec({ nodes: n, roles: { a: 'producer' } })).toThrow(/jedes Lebewesen/)
    expect(() => fwBuildSpec({ nodes: [{ id: 'a', label: 'x'.repeat(FW_MAX_LABEL + 1), level: 0 }, n[1]!], edges: [['a', 'b']] })).toThrow(/Zeichen/)
    expect(() => fwBuildSpec({ nodes: [n[0]!, { id: 'b', label: 'a', level: 1 }], edges: [['a', 'b']] })).toThrow(/doppelt/)
    expect(() => fwBuildSpec({ nodes: [{ id: 'a', label: 'A' }, { id: 'b', label: 'B' }], edges: [['a', 'b']] })).toThrow(/Zeile/)
    expect(() => fwBuildSpec({ variant: 'chain', nodes: Array.from({ length: 6 }, (_, i) => ({ id: `n${i}`, label: `N${i}` })) })).toThrow()
  })
  it('rejects overlapping cards and arrows running over a third card', () => {
    const overlapping = [{ id: 'a', label: 'A', level: 0, col: 1 }, { id: 'b', label: 'B', level: 0, col: 1.5 }]
    expect(() => fwBuildSpec({ nodes: overlapping, edges: [['a', 'b']] })).toThrow(/überlappen/)
    const straight = [
      { id: 'a', label: 'A', level: 0, col: 2 },
      { id: 'm', label: 'M', level: 1, col: 2 },
      { id: 'b', label: 'B', level: 2, col: 2 },
    ]
    expect(() => fwBuildSpec({ nodes: straight, edges: [['a', 'b']] })).toThrow(/läuft über/)
    expect(() => fwBuildSpec({ nodes: straight.map((n, i) => (i === 1 ? { ...n, col: 0 } : n)), edges: [['a', 'b']] })).not.toThrow()
  })
})

describe('layout sanity', () => {
  it('every card lies inside the viewBox and cards never overlap', () => {
    for (const spec of [chain, pond]) {
      const layout = fwLayout(spec.nodes)
      expect(layout.width).toBe(FW_W)
      for (const b of Object.values(layout.boxes)) {
        expect(b.x).toBeGreaterThanOrEqual(0)
        expect(b.x + b.w).toBeLessThanOrEqual(layout.width)
        expect(b.y).toBeGreaterThanOrEqual(0)
        expect(b.y + b.h).toBeLessThanOrEqual(layout.height)
        expect(b.w).toBeGreaterThanOrEqual(FW_CARD_W)
        expect(b.h).toBeGreaterThanOrEqual(FW_CARD_H)
      }
      expect(fwOverlappingNodes(layout)).toEqual([])
    }
  })
  it('automatic spreading keeps a full row of five and the lowest level at the bottom', () => {
    const spec = fwBuildSpec({
      nodes: [
        ...['a', 'b', 'c', 'd', 'e'].map((id) => ({ id, label: id.toUpperCase(), level: 0 })),
        { id: 'f', label: 'F', level: 1 },
      ],
      edges: [['c', 'f']],
    })
    const layout = fwLayout(spec.nodes)
    expect(fwOverlappingNodes(layout)).toEqual([])
    expect(layout.boxes.a!.cy).toBeGreaterThan(layout.boxes.f!.cy)
  })
  it('all texts of the longest allowed labels and every role text fit', () => {
    const labels = { a: 'W'.repeat(FW_MAX_LABEL), b: 'Hecht' }
    const layout = fwLayout([{ id: 'a', label: labels.a, level: 0, col: 0 }, { id: 'b', label: labels.b, level: 1, col: 4 }])
    expect(fwTextOverflows(layout, labels, true)).toEqual([])
    expect(FW_MAX_LABEL * FW_LABEL_FONT * 0.6).toBeLessThanOrEqual(FW_CARD_W - 8)
    expect(fwTextOverflows(layout, { a: 'x'.repeat(FW_MAX_LABEL + 4), b: 'b' }, false).length).toBeGreaterThan(0)
  })
  it('arrows are clipped to the cards, inside the viewBox and long enough to hit', () => {
    const layout = fwLayout(pond.nodes)
    for (const [a, b] of [...pond.required, ...pond.optional]) {
      const ar = fwArrow(layout, a, b)!
      expect(ar.length).toBeGreaterThanOrEqual(FW_MIN_ARROW)
      for (const [x, y] of [[ar.x1, ar.y1], [ar.x2, ar.y2], [ar.mx, ar.my]] as const) {
        expect(x).toBeGreaterThanOrEqual(0)
        expect(x).toBeLessThanOrEqual(layout.width)
        expect(y).toBeGreaterThanOrEqual(0)
        expect(y).toBeLessThanOrEqual(layout.height)
      }
      expect(fwBlockingNodes(layout, a, b)).toEqual([])
      for (const id of [a, b]) {
        const box = layout.boxes[id]!
        expect(fwSegmentHitsBox(ar.x1, ar.y1, ar.x2, ar.y2, { ...box, x: box.x + 1, y: box.y + 1, w: box.w - 2, h: box.h - 2 })).toBe(false)
      }
    }
    expect(FW_ARROW_HIT).toBeGreaterThanOrEqual(22)
  })
  it('the arrow of a pair of opposite arrows is shifted to its own side', () => {
    const layout = fwLayout(chain.nodes)
    const fwd = fwArrow(layout, 'gras', 'heu', 7)!
    const back = fwArrow(layout, 'heu', 'gras', 7)!
    expect(Math.abs(fwd.mx - back.mx) + Math.abs(fwd.my - back.my)).toBeGreaterThan(10)
  })
  it('hit test finds the card under a point', () => {
    const layout = fwLayout(chain.nodes)
    const b = layout.boxes.heu!
    expect(fwNodeAt(layout, b.cx, b.cy)).toBe('heu')
    expect(fwNodeAt(layout, 1, 1)).toBeNull()
  })
})

describe('graph helpers', () => {
  it('finds cycles', () => {
    expect(fwFindCycle([['a', 'b'], ['b', 'c']])).toBeNull()
    expect(fwFindCycle([['a', 'b'], ['b', 'c'], ['c', 'a']])).toEqual(['a', 'b', 'c', 'a'])
    expect(fwFindCycle([['a', 'b'], ['b', 'a']])).toEqual(['a', 'b', 'a'])
  })
})

describe('fwEvaluate: arrows', () => {
  const sol = chain.required.map((e) => [...e] as [string, string])
  it('exact set is correct, order does not matter', () => {
    expect(fwEvaluate(chain, input([...sol].reverse())).ok).toBe(true)
    expect(fwEvaluate(chain, input(sol)).fraction).toBe(1)
  })
  it('untouched / empty never passes', () => {
    const ev = fwEvaluate(chain, fwEmptyInput())
    expect(ev.ok).toBe(false)
    expect(ev.fraction).toBe(0)
    expect(fwTouched(fwEmptyInput())).toBe(false)
  })
  it('a missing arrow fails with partial credit', () => {
    const ev = fwEvaluate(chain, input(sol.slice(0, 2)))
    expect(ev.ok).toBe(false)
    expect(ev.missing).toEqual([['frosch', 'storch']])
    expect(ev.fraction).toBeCloseTo(2 / 3)
    expect(ev.parts).toEqual([true, true, false])
  })
  it('a reversed arrow counts as wrong and is named in the hint', () => {
    const ev = fwEvaluate(chain, input([['heu', 'gras'], ...sol.slice(1)]))
    expect(ev.ok).toBe(false)
    expect(ev.reversed).toEqual([['heu', 'gras']])
    expect(ev.missing).toEqual([['gras', 'heu']])
    expect(ev.fraction).toBe(Math.max(0, (2 - 1) / 3))
    const msgs = fwFeedback(chain, input([['heu', 'gras'], ...sol.slice(1)]))
    expect(msgs[0]).toMatch(/falsche Richtung/)
    expect(msgs[0]).toMatch(/Gefressenen/)
  })
  it('an extra wrong arrow fails although all required are there; the score drops', () => {
    const ev = fwEvaluate(chain, input([...sol, ['gras', 'storch']]))
    expect(ev.ok).toBe(false)
    expect(ev.wrong).toEqual([['gras', 'storch']])
    expect(ev.fraction).toBeLessThan(1)
    expect(ev.fraction).toBeGreaterThan(0)
  })
  it('the score never goes below zero', () => {
    expect(fwEvaluate(chain, input([['storch', 'gras'], ['storch', 'heu'], ['frosch', 'gras']])).fraction).toBe(0)
  })
  it('unknown ids and self loops are ignored', () => {
    expect(fwEvaluate(chain, input([...sol, ['x', 'y'], ['gras', 'gras']])).ok).toBe(true)
    expect(fwCleanInput(chain, input([['x', 'y'], ['gras', 'gras'], ['gras', 'heu'], ['gras', 'heu']])).edges).toEqual([['gras', 'heu']])
  })
  it('optional arrows are allowed but not required (subset mode)', () => {
    const base = pond.required.map((e) => [...e] as [string, string])
    expect(fwEvaluate(pond, input(base, Object.fromEntries(Object.entries(pond.roles)))).ok).toBe(true)
    expect(fwEvaluate(pond, input([...base, ['alge', 'schnecke']], pond.roles)).ok).toBe(true)
    expect(fwEvaluate(pond, input([...base, ['alge', 'hecht']], pond.roles)).ok).toBe(false)
  })
  it('given arrows are part of the web but not part of the learner input', () => {
    const spec = fwBuildSpec({ variant: 'chain', nodes: [{ id: 'a', label: 'A' }, { id: 'b', label: 'B' }, { id: 'c', label: 'C' }], givenEdges: [['a', 'b']] })
    expect(fwEvaluate(spec, input([['b', 'c']])).ok).toBe(true)
    expect(fwEvaluate(spec, input([['a', 'b'], ['b', 'c']])).ok).toBe(true)
    expect(fwEvaluate(spec, input([])).ok).toBe(false)
    expect(fwEvaluate(spec, input([])).parts).toEqual([false])
  })
  it('detects a cycle in the learner arrows and names it', () => {
    const ev = fwEvaluate(chain, input([...sol, ['storch', 'gras']]))
    expect(ev.cycle).not.toBeNull()
    expect(fwFeedback(chain, input([...sol, ['storch', 'gras']])).some((m) => /im Kreis/.test(m))).toBe(true)
  })
})

describe('fwEvaluate: roles', () => {
  const full = pond.required.map((e) => [...e] as [string, string])
  it('all roles right plus all arrows is correct', () => {
    expect(fwEvaluate(pond, input(full, pond.roles)).ok).toBe(true)
  })
  it('a wrong role fails and is named; partial credit counts roles and arrows', () => {
    const roles = { ...pond.roles, hecht: 'consumer2' }
    const ev = fwEvaluate(pond, input(full, roles))
    expect(ev.ok).toBe(false)
    expect(ev.roleWrong).toEqual(['hecht'])
    expect(ev.fraction).toBeCloseTo(10 / 11)
    expect(fwFeedback(pond, input(full, roles))[0]).toMatch(/Hecht.*Konsument 3. Ordnung, nicht Konsument 2/)
  })
  it('missing roles are not an attempt and fail', () => {
    const ev = fwEvaluate(pond, input(full, {}))
    expect(ev.ok).toBe(false)
    expect(ev.roleWrong).toHaveLength(6)
  })
  it('roles-only task', () => {
    const spec = fwBuildSpec({
      nodes: [{ id: 'a', label: 'Gras', level: 0 }, { id: 'b', label: 'Hase', level: 1 }],
      roles: { a: 'producer', b: 'consumer1' },
    })
    expect(spec.ask).toBe('roles')
    expect(fwEvaluate(spec, input([], { a: 'producer', b: 'consumer1' })).ok).toBe(true)
    expect(fwEvaluate(spec, input([], { a: 'producer' })).fraction).toBe(0.5)
    expect(fwInitialUi(spec.ask).tool).toBe('roles')
  })
  it('the role list offers all five by default', () => {
    expect(pond.roleOptions).toEqual([...FW_ROLES])
  })
})

describe('interaction state machine', () => {
  const ui0 = fwInitialUi('both')
  it('tap source then target draws the arrow Gefressener -> Fresser', () => {
    const a = fwTapNode(chain, ui0, fwEmptyInput(), 'gras')
    expect(a.ui.selected).toBe('gras')
    expect(a.message).toMatch(/frisst/)
    const b = fwTapNode(chain, a.ui, a.input, 'heu')
    expect(b.input.edges).toEqual([['gras', 'heu']])
    expect(b.ui.selected).toBeNull()
  })
  it('tapping the selected card again deselects; duplicates and self loops are refused', () => {
    const a = fwTapNode(chain, ui0, fwEmptyInput(), 'gras')
    expect(fwTapNode(chain, a.ui, a.input, 'gras').ui.selected).toBeNull()
    const once = fwAddEdge(chain, fwEmptyInput(), 'gras', 'heu')
    expect(once.added).toBe(true)
    const twice = fwAddEdge(chain, once.input, 'gras', 'heu')
    expect(twice.added).toBe(false)
    expect(twice.input.edges).toHaveLength(1)
    expect(fwAddEdge(chain, fwEmptyInput(), 'gras', 'gras').added).toBe(false)
  })
  it('the opposite arrow is a separate arrow (a typical mistake stays visible)', () => {
    const s1 = fwAddEdge(chain, fwEmptyInput(), 'gras', 'heu')
    expect(fwAddEdge(chain, s1.input, 'heu', 'gras').input.edges).toHaveLength(2)
  })
  it('given arrows cannot be drawn again', () => {
    const spec = fwBuildSpec({ variant: 'chain', nodes: [{ id: 'a', label: 'A' }, { id: 'b', label: 'B' }, { id: 'c', label: 'C' }], givenEdges: [['a', 'b']] })
    expect(fwAddEdge(spec, fwEmptyInput(), 'a', 'b').added).toBe(false)
  })
  it('removing an arrow', () => {
    const s = fwAddEdge(chain, fwEmptyInput(), 'gras', 'heu')
    const r = fwRemoveEdge(chain, s.input, ['gras', 'heu'])
    expect(r.input.edges).toEqual([])
    expect(fwTouched(r.input)).toBe(false)
  })
  it('roles: node first then chip, chip first then several nodes, the same role clears', () => {
    const tool = { ...ui0, tool: 'roles' as const }
    const a = fwTapNode(pond, tool, fwEmptyInput(), 'alge')
    const b = fwTapRole(pond, a.ui, a.input, 'producer')
    expect(b.input.roles).toEqual({ alge: 'producer' })
    expect(b.ui.selected).toBeNull()
    const c = fwTapRole(pond, b.ui, b.input, 'producer')
    expect(c.ui.pendingRole).toBe('producer')
    const d = fwTapNode(pond, c.ui, c.input, 'wasserpest')
    expect(d.input.roles).toEqual({ alge: 'producer', wasserpest: 'producer' })
    expect(d.ui.pendingRole).toBe('producer')
    const e = fwTapNode(pond, d.ui, d.input, 'wasserpest')
    expect(e.input.roles).toEqual({ alge: 'producer' })
    expect(fwTapRole(pond, e.ui, e.input, 'producer').ui.pendingRole).toBeNull()
  })
})

describe('summary and print', () => {
  it('summary lists arrows and roles with names, dash when untouched', () => {
    expect(fwSummary(fwEmptyInput(), {})).toBe('—')
    expect(fwSummary(input([['gras', 'heu']], { gras: 'producer' }), { gras: 'Gras', heu: 'Heuschrecke' })).toBe('Pfeile: Gras → Heuschrecke | Rollen: Gras = Produzent')
  })
  it('print svg shows cards, no solution arrows and escapes names', () => {
    const svg = foodWebPrintSvg(chain.nodes)
    expect(svg).toContain('Heuschrecke')
    expect(svg).not.toContain('<polygon')
    expect(svg).not.toContain('var(--')
    expect(foodWebPrintSvg(chain.nodes, [['gras', 'heu']])).toContain('<polygon')
    const nodes = [{ id: 'a', label: 'A<b>&', level: 0, col: 1 }, { id: 'b', label: 'B', level: 0, col: 3 }]
    expect(foodWebPrintSvg(nodes)).toContain('A&lt;b&gt;&amp;')
  })
})
