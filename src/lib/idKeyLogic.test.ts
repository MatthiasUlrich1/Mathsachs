import { describe, expect, it } from 'vitest'
import {
  idkBuildSpec,
  idkChoose,
  idkCleanInput,
  idkEmptyInput,
  idkEvaluate,
  idkFeedback,
  idkKeyCtx,
  idkParseCoupletLines,
  idkParseTaxonLines,
  idkPickTaxon,
  idkPrintHtml,
  idkResolve,
  idkSummary,
  idkTapOrganism,
  idkTapSlot,
  idkTouched,
  idkUndo,
  idkWalk,
  type IdkBuildInput,
  type IdkInput,
  type IdkSide,
} from './idKeyLogic'
import { familyKey, soilKey, treeKey } from './idKeyFixtures'

const clone = <T,>(x: T): T => JSON.parse(JSON.stringify(x)) as T
const withTree = (fn: (k: IdkBuildInput) => void): IdkBuildInput => {
  const k = clone(treeKey)
  fn(k)
  return k
}
const walkInput = (...path: IdkSide[]): IdkInput => ({ ...idkEmptyInput(), path })

describe('idkBuildSpec: samples', () => {
  it('walk: the traits give exactly the path 1a, 2a, 3b', () => {
    const s = idkBuildSpec(treeKey)
    expect(s.solutionPath).toEqual(['a', 'a', 'b'])
    expect(s.solutionTaxon).toBe('ahorn')
    expect(s.slots).toEqual(['1b', '3a', '3b', '4a', '4b'])
  })
  it('result: Schnurfüßer = 1b, 3a, 4a', () => {
    const s = idkBuildSpec(soilKey)
    expect(s.solutionPath).toEqual(['b', 'a', 'a'])
  })
  it('build: five organisms, each trait set leads to its own end slot', () => {
    const s = idkBuildSpec(familyKey)
    expect(s.slotSolution).toEqual({ '1a': 'kreuz', '3a': 'schmetterling', '3b': 'lippen', '4a': 'korb', '4b': 'dolde' })
  })
  it('idkKeyCtx hides traits; descriptions only in build', () => {
    expect(JSON.stringify(idkKeyCtx(idkBuildSpec(treeKey)))).not.toMatch(/Lappenform: |traits|handtellergroß/)
    expect(idkKeyCtx(idkBuildSpec(familyKey)).taxa[0]!.description).toMatch(/Kreuz/)
  })
})

describe('idkBuildSpec: validation', () => {
  it('rejects a cycle / back reference to the root', () => {
    expect(() => idkBuildSpec(withTree((k) => { k.couplets[3]!.a = { text: 'x', value: 'herzförmig', goto: '1' } }))).toThrow(/Kreis/)
  })
  it('rejects a couplet reached twice (not a tree)', () => {
    expect(() => idkBuildSpec(withTree((k) => { k.couplets[1]!.b = { text: 'x', value: 'ungelappt', goto: '3' } }))).toThrow(/kein Baum/)
  })
  it('rejects an unreachable couplet', () => {
    const k = withTree((x) => {
      x.couplets[1]!.b = { text: 'x', value: 'ungelappt', taxon: 'linde' }
      x.couplets[3]!.a = { text: 'x', value: 'herzförmig', taxon: 'hainbuche' }
    })
    expect(() => idkBuildSpec(k)).toThrow(/unerreichbar|kein Baum|keinem Ende/)
  })
  it('rejects unknown targets, self references, taxon at two ends and missing taxon', () => {
    expect(() => idkBuildSpec(withTree((k) => { k.couplets[0]!.a = { text: 'x', value: 'einfach', goto: '9' } }))).toThrow(/unbekannter/)
    expect(() => idkBuildSpec(withTree((k) => { k.couplets[1]!.a = { text: 'x', value: 'gelappt', goto: '2' } }))).toThrow(/eigene/)
    expect(() => idkBuildSpec(withTree((k) => { k.couplets[3]!.b = { text: 'x', value: 'keilförmig', taxon: 'linde' } }))).toThrow(/Enden/)
    expect(() => idkBuildSpec(withTree((k) => { k.taxa.push({ id: 'x', label: 'Birke' }) }))).toThrow(/keinem Ende/)
    expect(() => idkBuildSpec(withTree((k) => { k.couplets[0]!.b = { text: 'x', value: 'gefiedert', taxon: 'nope' } }))).toThrow(/unbekannte Art/)
  })
  it('rejects a lead with both or none of goto / taxon and equal values', () => {
    expect(() => idkBuildSpec(withTree((k) => { k.couplets[0]!.b = { text: 'x', value: 'gefiedert' } }))).toThrow(/genau eines/)
    expect(() => idkBuildSpec(withTree((k) => { k.couplets[0]!.b = { text: 'x', value: 'einfach', taxon: 'esche' } }))).toThrow(/Wert/)
  })
  it('rejects ambiguous / missing specimen features', () => {
    expect(() => idkBuildSpec(withTree((k) => { delete k.taxa[0]!.traits!.Blattrand }))).toThrow(/Merkmal „Blattrand“ fehlt/)
    expect(() => idkBuildSpec(withTree((k) => { k.taxa[0]!.traits!.Blattrand = 'zackig' }))).toThrow(/passt zu keiner Aussage/)
    expect(() => idkBuildSpec(withTree((k) => { k.taxa[0]!.traits!.Farbe = 'grün' }))).toThrow(/kommt im Schlüssel nicht vor/)
  })
  it('rejects traits that lead to another taxon and a description that names the taxon', () => {
    expect(() => idkBuildSpec(withTree((k) => { k.taxa[0]!.traits!.Lappenform = 'rund' }))).toThrow(/führen zu „Stieleiche“/)
    expect(() => idkBuildSpec(withTree((k) => { k.taxa[0]!.description = 'Das Blatt des Spitzahorn.' }))).toThrow(/Namen/)
  })
  it('rejects a missing specimen, too short a path and bad images', () => {
    expect(() => idkBuildSpec(withTree((k) => { delete k.specimen }))).toThrow(/Fundstück/)
    expect(() => idkBuildSpec(withTree((k) => { k.specimen = 'esche'; k.taxa[1]!.traits = { Blattaufbau: 'gefiedert' }; k.taxa[1]!.description = 'Gefiedert.' }))).toThrow(/weniger als 2/)
    expect(() => idkBuildSpec(withTree((k) => { k.imageSrc = '/img/x.png'; k.imageAlt = 'a'; k.imageCredit = 'b' }))).toThrow(/anatomy/)
    expect(() => idkBuildSpec(withTree((k) => { k.imageSrc = '/anatomy/x.png' }))).toThrow(/Bildbeschreibung/)
    expect(idkBuildSpec(withTree((k) => { k.imageSrc = '/anatomy/x.png'; k.imageAlt = 'a'; k.imageCredit = 'b' })).imageSrc).toBe('/anatomy/x.png')
  })
  it('build: needs traits for all, no specimen, not too many ends', () => {
    expect(() => idkBuildSpec({ ...clone(familyKey), specimen: 'kreuz' })).toThrow(/kein einzelnes/)
    const k = clone(familyKey)
    delete k.taxa[1]!.traits
    expect(() => idkBuildSpec(k)).toThrow(/Merkmale/)
    const k2 = clone(familyKey)
    k2.taxa[1]!.traits = { Kronblätter: 'andere', Symmetrie: 'radiär', Blütenstand: 'Dolde' }
    expect(() => idkBuildSpec(k2)).toThrow(/eigenen Ende|führen zu/)
  })
  it('idkResolve names the problem', () => {
    const s = idkBuildSpec(treeKey)
    expect(() => idkResolve(s.couplets, {}, 'X')).toThrow(/X: Merkmal „Blattaufbau“ fehlt/)
  })
})

describe('walking and input', () => {
  const s = idkBuildSpec(treeKey)
  it('idkWalk follows the key and ignores entries after the end', () => {
    const w = idkWalk(s.couplets, ['a', 'a', 'b', 'a', 'b'])
    expect(w.steps).toHaveLength(3)
    expect(w.taxon).toBe('ahorn')
    expect(w.current).toBeNull()
    expect(idkWalk(s.couplets, ['a']).current!.id).toBe('2')
    expect(idkWalk(s.couplets, []).current!.id).toBe('1')
  })
  it('idkCleanInput cuts the path and drops unknown / duplicate organisms', () => {
    const c = idkCleanInput(idkBuildSpec(familyKey), { path: ['a', 'x' as IdkSide], taxon: 'nope', slots: { '1a': 'kreuz', '3a': 'kreuz', '9z': 'korb', '4a': 'korb' } })
    expect(c.taxon).toBeNull()
    expect(c.slots).toEqual({ '1a': 'kreuz', '4a': 'korb' })
  })
  it('untouched', () => {
    expect(idkTouched(idkEmptyInput())).toBe(false)
    expect(idkTouched(walkInput('a'))).toBe(true)
    expect(idkTouched({ ...idkEmptyInput(), taxon: 'x' })).toBe(true)
    expect(idkTouched({ ...idkEmptyInput(), slots: { '1a': 'x' } })).toBe(true)
  })
  it('choose, undo and end of path', () => {
    let input = idkEmptyInput()
    for (const side of ['a', 'a', 'b'] as IdkSide[]) input = idkChoose(idkKeyCtx(s), input, side).input
    expect(input.path).toEqual(['a', 'a', 'b'])
    expect(idkChoose(idkKeyCtx(s), input, 'a').input).toBe(input)
    expect(idkUndo(input).input.path).toEqual(['a', 'a'])
    expect(idkUndo(idkEmptyInput()).input.path).toEqual([])
    expect(idkChoose(idkKeyCtx(s), idkEmptyInput(), 'a').message).toMatch(/1a gewählt, weiter bei 2/)
  })
  it('start state is the same for every solution', () => {
    expect(idkEmptyInput()).toEqual({ path: [], taxon: null, slots: {} })
  })
})

describe('idkEvaluate walk', () => {
  const s = idkBuildSpec(treeKey)
  it('correct path is ok', () => {
    const ev = idkEvaluate(s, walkInput('a', 'a', 'b'))
    expect(ev.ok).toBe(true)
    expect(ev.fraction).toBe(1)
    expect(ev.parts).toEqual([true, true, true])
  })
  it('wrong at the last step: 2/3, first wrong marked', () => {
    const ev = idkEvaluate(s, walkInput('a', 'a', 'a'))
    expect(ev.ok).toBe(false)
    expect(ev.fraction).toBeCloseTo(2 / 3)
    expect(ev.firstWrong).toBe(2)
  })
  it('wrong at the root: later steps do not count', () => {
    const ev = idkEvaluate(s, walkInput('b'))
    expect(ev.fraction).toBe(0)
    expect(ev.firstWrong).toBe(0)
    expect(idkEvaluate(s, walkInput('a', 'b', 'a')).fraction).toBeCloseTo(1 / 3)
  })
  it('incomplete path is not ok, partial credit, no wrong mark', () => {
    const ev = idkEvaluate(s, walkInput('a', 'a'))
    expect(ev.ok).toBe(false)
    expect(ev.incomplete).toBe(true)
    expect(ev.firstWrong).toBe(-1)
    expect(ev.fraction).toBeCloseTo(2 / 3)
  })
  it('untouched fails with 0', () => {
    const ev = idkEvaluate(s, idkEmptyInput())
    expect(ev.ok).toBe(false)
    expect(ev.fraction).toBe(0)
  })
  it('feedback names the wrong couplet and the right path', () => {
    const f = idkFeedback(s, walkInput('a', 'b', 'a')).join(' ')
    expect(f).toMatch(/Schlüsselnummer 2 war die Entscheidung falsch/)
    expect(f).toMatch(/gelappt/)
    expect(f).toMatch(/Richtiger Weg: 1a → 2a → 3b → Spitzahorn/)
    expect(idkFeedback(s, walkInput('a', 'a', 'b'))).toEqual([])
    expect(idkFeedback(s, walkInput('a')).join(' ')).toMatch(/noch nicht zu Ende/)
  })
})

describe('idkEvaluate result and build', () => {
  it('result is 0 or 1', () => {
    const s = idkBuildSpec(soilKey)
    expect(idkEvaluate(s, { ...idkEmptyInput(), taxon: 'schnur' })).toMatchObject({ ok: true, fraction: 1 })
    expect(idkEvaluate(s, { ...idkEmptyInput(), taxon: 'hundert' })).toMatchObject({ ok: false, fraction: 0 })
    expect(idkEvaluate(s, idkEmptyInput()).ok).toBe(false)
    expect(idkFeedback(s, { ...idkEmptyInput(), taxon: 'hundert' })[0]).toMatch(/Richtig ist „Schnurfüßer“ \(Weg 1b → 3a → 4a\)/)
    expect(idkPickTaxon(idkKeyCtx(s), { ...idkEmptyInput(), taxon: 'schnur' }, 'schnur').input.taxon).toBeNull()
  })
  it('build gives partial credit per slot', () => {
    const s = idkBuildSpec(familyKey)
    expect(idkEvaluate(s, { ...idkEmptyInput(), slots: { ...s.slotSolution } }).ok).toBe(true)
    const part = idkEvaluate(s, { ...idkEmptyInput(), slots: { '1a': 'kreuz', '3a': 'lippen', '3b': 'schmetterling' } })
    expect(part.ok).toBe(false)
    expect(part.fraction).toBeCloseTo(1 / 5)
    expect(part.slotWrong).toEqual(['3a', '3b', '4a', '4b'])
    expect(idkFeedback(s, { ...idkEmptyInput(), slots: { '3a': 'lippen' } }).join(' ')).toMatch(/Platz 1a ist leer/)
  })
  it('build interaction: select, place (moves an organism), take back', () => {
    const s = idkBuildSpec(familyKey)
    const ctx = idkKeyCtx(s)
    let ui = { selected: null as string | null }
    let input = idkEmptyInput()
    expect(idkTapSlot(ctx, ui, input, '1a').message).toMatch(/zuerst/)
    let step = idkTapOrganism(ctx, ui, input, 'kreuz')
    ui = step.ui
    step = idkTapSlot(ctx, ui, input, '1a')
    input = step.input
    ui = step.ui
    expect(input.slots).toEqual({ '1a': 'kreuz' })
    expect(ui.selected).toBeNull()
    ui = idkTapOrganism(ctx, ui, input, 'kreuz').ui
    input = idkTapSlot(ctx, ui, input, '3a').input
    expect(input.slots).toEqual({ '3a': 'kreuz' })
    input = idkTapSlot(ctx, { selected: null }, input, '3a').input
    expect(input.slots).toEqual({})
    expect(idkTapOrganism(ctx, { selected: 'kreuz' }, input, 'kreuz').ui.selected).toBeNull()
  })
})

describe('summary, print, parsing', () => {
  const s = idkBuildSpec(treeKey)
  it('summary', () => {
    const ctx = idkKeyCtx(s)
    expect(idkSummary(idkEmptyInput(), ctx)).toBe('—')
    expect(idkSummary(walkInput('a', 'a', 'b'), ctx)).toBe('Weg: 1a → 2a → 3b (Spitzahorn)')
    expect(idkSummary(walkInput('a'), ctx)).toBe('Weg: 1a (nicht zu Ende)')
    expect(idkSummary({ ...idkEmptyInput(), taxon: 'esche' }, ctx)).toBe('Art: Esche')
    expect(idkSummary({ ...idkEmptyInput(), slots: { '1a': 'esche' } }, ctx)).toBe('Plätze: 1a = Esche')
  })
  it('print: numbered key, specimen text, no traits; build hides taxon names at the ends', () => {
    const html = idkPrintHtml(idkKeyCtx(s), { mode: 'walk', specimenText: 'Ein <Blatt>' })
    expect(html).toContain('<ol')
    expect(html).toContain('Ein &lt;Blatt&gt;')
    expect(html).toContain('weiter bei 2')
    expect(html).not.toMatch(/gefiedert|traits/)
    const b = idkPrintHtml(idkKeyCtx(idkBuildSpec(familyKey)), { mode: 'build' })
    expect(b).toContain('______')
    expect(b).toContain('Lebewesen')
    expect(b).not.toMatch(/→ <em>Kreuzblütler/)
  })
  it('print: optional image with alt text and credit', () => {
    const html = idkPrintHtml(idkKeyCtx(s), { mode: 'walk', imageSrc: '/anatomy/a.png', imageAlt: 'Blatt', imageCredit: 'Quelle' })
    expect(html).toContain('<img src="/anatomy/a.png" alt="Blatt"')
    expect(html).toContain('Quelle')
  })
  it('parses taxa and couplets lines and builds the same key', () => {
    const taxa = idkParseTaxonLines('Spitzahorn | Blattaufbau = einfach; Blattrand = gelappt; Lappenform = spitz | Ein Blatt.\nEsche\nStieleiche\nWinterlinde\nHainbuche')
    expect(taxa[0]).toMatchObject({ id: 't1', traits: { Lappenform: 'spitz' }, description: 'Ein Blatt.' })
    const couplets = idkParseCoupletLines(
      '1a | Blattaufbau = einfach | Ungeteilt | 2\n1b | Blattaufbau = gefiedert | Gefiedert | Esche\n2a | Blattrand = gelappt | Gelappt | 3\n2b | Blattrand = ungelappt | Nicht | 4\n3a | Lappenform = rund | Rund | Stieleiche\n3b | Lappenform = spitz | Spitz | Spitzahorn\n4a | Blattgrund = herzförmig | Herz | Winterlinde\n4b | Blattgrund = keilförmig | Keil | Hainbuche',
      taxa,
    )
    expect(couplets).toHaveLength(4)
    expect(couplets[0]!.b).toMatchObject({ taxon: 't2', value: 'gefiedert' })
    expect(idkBuildSpec({ couplets, taxa, specimen: 't1' }).solutionPath).toEqual(['a', 'a', 'b'])
  })
  it('parse errors', () => {
    const taxa = idkParseTaxonLines('A\nB')
    expect(() => idkParseCoupletLines('x | a = b | t | 2', taxa)).toThrow(/Nummer/)
    expect(() => idkParseCoupletLines('1a | a b | t | 2', taxa)).toThrow(/Merkmal = Wert/)
    expect(() => idkParseCoupletLines('1a | a = b | t | Zebra', taxa)).toThrow(/weder/)
    expect(() => idkParseCoupletLines('1a | a = b | t | 2', taxa)).toThrow(/fehlt b/)
    expect(() => idkParseTaxonLines('A | kaputt')).toThrow(/Merkmal = Wert/)
  })
})
