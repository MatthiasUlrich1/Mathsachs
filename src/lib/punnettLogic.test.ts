import { describe, expect, it } from 'vitest'
import {
  PUNNETT_PRINT_FONT,
  punnettAppendToken,
  punnettBackspace,
  punnettBuildModel,
  punnettCombine,
  punnettDefaultPhenotype,
  punnettDisplayParts,
  punnettEditableSlots,
  punnettEvaluate,
  punnettGametesOf,
  punnettGenotypeCounts,
  punnettGetSlot,
  punnettNormalizeGamete,
  punnettNormalizeGenotype,
  punnettPaletteTokens,
  punnettPhenotypeCounts,
  punnettPrintLayout,
  punnettPrintSvg,
  punnettPrintTexts,
  punnettRatio,
  punnettSampleAnswer,
  punnettSetSlot,
  punnettSummary,
  punnettTextWidth,
  punnettTouched,
  type PunnettAnswer,
} from './punnettLogic'

const mono = punnettBuildModel('Aa', 'Aa')
const di = punnettBuildModel('AaBb', 'AaBb')
const xl = punnettBuildModel('XAXa', 'XaY', true)
const empty: PunnettAnswer = { cols: [], rows: [], cells: [] }

describe('punnettBuildModel: crosses', () => {
  it('monohybrid Aa x Aa gives 1 : 2 : 1', () => {
    expect(mono.size).toBe(2)
    expect(mono.cols).toEqual(['A', 'a'])
    expect(mono.rows).toEqual(['A', 'a'])
    expect(mono.cells).toEqual(['AA', 'Aa', 'Aa', 'aa'])
    expect(punnettGenotypeCounts(mono)).toEqual([
      { genotype: 'AA', count: 1 },
      { genotype: 'Aa', count: 2 },
      { genotype: 'aa', count: 1 },
    ])
  })

  it('keeps duplicate gametes of a homozygous parent (AA x Aa)', () => {
    const m = punnettBuildModel('AA', 'Aa')
    expect(m.cols).toEqual(['A', 'A'])
    expect(m.rows).toEqual(['A', 'a'])
    expect(m.cells).toEqual(['AA', 'AA', 'Aa', 'Aa'])
  })

  it('normalises the parent notation (aA, case order)', () => {
    expect(punnettBuildModel('aA', 'aa').genotype1).toBe('Aa')
    expect(punnettBuildModel('aa', 'Aa').cells).toEqual(['Aa', 'Aa', 'aa', 'aa'])
  })

  it('dihybrid AaBb x AaBb gives a 4 x 4 square with 9 : 3 : 3 : 1 phenotypes', () => {
    expect(di.size).toBe(4)
    expect(di.cols).toEqual(['AB', 'Ab', 'aB', 'ab'])
    expect(di.cells).toHaveLength(16)
    expect(di.cells[0]).toBe('AABB')
    expect(di.cells[6]).toBe('AaBb')
    expect(di.cells[5]).toBe('AAbb')
    expect(di.cells[15]).toBe('aabb')
    const counts = punnettPhenotypeCounts(di)
    expect(counts.map((c) => c.count).sort((a, b) => b - a)).toEqual([9, 3, 3, 1])
    expect(punnettRatio(counts.map((c) => c.count))).toBe('9 : 3 : 3 : 1')
    expect(punnettGenotypeCounts(di)).toHaveLength(9)
  })

  it('dihybrid test cross AaBb x aabb gives 1 : 1 : 1 : 1', () => {
    const m = punnettBuildModel('AaBb', 'aabb')
    expect(m.rows).toEqual(['ab', 'ab', 'ab', 'ab'])
    expect(punnettRatio(punnettPhenotypeCounts(m).map((c) => c.count))).toBe('1 : 1 : 1 : 1')
  })

  it('accepts the second parent with the loci in another order (AaBb x BbAa)', () => {
    const m = punnettBuildModel('AaBb', 'BbAa')
    expect(m.genotype2).toBe('AaBb')
  })

  it('phenotype ratio of Aa x Aa is 3 : 1 and a test cross 1 : 1', () => {
    expect(punnettRatio(punnettPhenotypeCounts(mono).map((c) => c.count))).toBe('3 : 1')
    expect(punnettPhenotypeCounts(mono).map((c) => c.phenotype)).toEqual(['A_', 'aa'])
    expect(punnettRatio(punnettPhenotypeCounts(punnettBuildModel('Aa', 'aa')).map((c) => c.count))).toBe('1 : 1')
  })

  it('intermediate inheritance: own phenotype mapping gives 1 : 2 : 1', () => {
    const counts = punnettPhenotypeCounts(punnettBuildModel('Rr', 'Rr'), (g) => g)
    expect(punnettRatio(counts.map((c) => c.count), false)).toBe('1 : 2 : 1')
    expect(punnettRatio(counts.map((c) => c.count))).toBe('2 : 1 : 1')
  })

  it('multiple alleles / blood groups (AB x Ao)', () => {
    const m = punnettBuildModel('AB', 'Ao')
    expect(m.cols).toEqual(['A', 'B'])
    expect(m.rows).toEqual(['A', 'o'])
    expect(m.cells).toEqual(['AA', 'AB', 'Ao', 'Bo'])
  })

  it('X-linked XAXa x XaY: daughters and sons', () => {
    expect(xl.size).toBe(2)
    expect(xl.cols).toEqual(['XA', 'Xa'])
    expect(xl.rows).toEqual(['Xa', 'Y'])
    expect(xl.cells).toEqual(['XAXa', 'XaXa', 'XAY', 'XaY'])
    expect(xl.sex1).toBe('f')
    expect(xl.sex2).toBe('m')
  })

  it('X-linked notation with caret and spaces, either parent first', () => {
    const m = punnettBuildModel('X^a Y', 'X^A X^a', true)
    expect(m.genotype1).toBe('XaY')
    expect(m.genotype2).toBe('XAXa')
    expect(m.cols).toEqual(['Xa', 'Y'])
    expect(m.cells).toEqual(['XAXa', 'XAY', 'XaXa', 'XaY'])
  })

  it('X-linked default phenotype keeps sexes apart', () => {
    expect(punnettDefaultPhenotype('XAXa', true)).toBe('XAX_')
    expect(punnettDefaultPhenotype('XaXa', true)).toBe('XaXa')
    expect(punnettDefaultPhenotype('XaY', true)).toBe('XaY')
    const counts = punnettPhenotypeCounts(xl)
    expect(counts.map((c) => c.count)).toEqual([1, 1, 1, 1])
  })

  it('rejects invalid crosses with a clear message', () => {
    expect(() => punnettBuildModel('Aa', '')).toThrow(/beide Eltern/)
    expect(() => punnettBuildModel('A', 'Aa')).toThrow(/punnettTask/)
    expect(() => punnettBuildModel('AaBbCc', 'AaBbCc')).toThrow(/ein oder zwei/)
    expect(() => punnettBuildModel('Aa', 'AaBb')).toThrow(/gleich viele/)
    expect(() => punnettBuildModel('AaAa', 'AaAa')).toThrow(/verschiedene Buchstaben/)
    expect(() => punnettBuildModel('AaBb', 'AaCc')).toThrow(/dieselben Merkmale/)
    expect(() => punnettBuildModel('Aa1', 'Aa1')).toThrow()
    expect(() => punnettBuildModel('Xx', 'Xx')).toThrow(/Chromosomen/)
    expect(() => punnettBuildModel('XAXa', 'XAXA', true)).toThrow(/Frau.*Mann/)
    expect(() => punnettBuildModel('XaY', 'XAY', true)).toThrow(/Frau.*Mann/)
    expect(() => punnettBuildModel('Aa', 'XaY', true)).toThrow(/X-chromosomal/)
    expect(() => punnettBuildModel('XAXb', 'XaY', true)).toThrow(/denselben Buchstaben/)
  })
})

describe('normalisation', () => {
  const ctx = { xLinked: false, locusSets: ['a'] }
  const dctx = { xLinked: false, locusSets: ['a', 'b'] }
  const xctx = { xLinked: true, locusSets: ['a'] }

  it('genotypes are order independent but case sensitive', () => {
    expect(punnettNormalizeGenotype('aA', ctx)).toBe('Aa')
    expect(punnettNormalizeGenotype(' A a ', ctx)).toBe('Aa')
    expect(punnettNormalizeGenotype('AA', ctx)).toBe('AA')
    expect(punnettNormalizeGenotype('aA', ctx)).not.toBe(punnettNormalizeGenotype('AA', ctx))
    expect(punnettNormalizeGenotype('Aa', ctx)).not.toBe(punnettNormalizeGenotype('aa', ctx))
  })

  it('dihybrid genotypes: loci in any order, alleles in any order', () => {
    expect(punnettNormalizeGenotype('BbAa', dctx)).toBe('AaBb')
    expect(punnettNormalizeGenotype('bBaA', dctx)).toBe('AaBb')
    expect(punnettNormalizeGenotype('aabB', dctx)).toBe('aaBb')
    expect(punnettNormalizeGenotype('Aa', dctx)).toBeNull()
    expect(punnettNormalizeGenotype('AaBbCc', dctx)).toBeNull()
  })

  it('rejects empty and non-letter input', () => {
    expect(punnettNormalizeGenotype('', ctx)).toBeNull()
    expect(punnettNormalizeGenotype('A1', ctx)).toBeNull()
    expect(punnettNormalizeGenotype('A', ctx)).toBeNull()
    expect(punnettNormalizeGamete('', ctx)).toBeNull()
    expect(punnettNormalizeGamete('Aa', ctx)).toBeNull()
  })

  it('gametes: dihybrid in any order, case sensitive', () => {
    expect(punnettNormalizeGamete('BA', dctx)).toBe('AB')
    expect(punnettNormalizeGamete('bA', dctx)).toBe('Ab')
    expect(punnettNormalizeGamete('Ba', dctx)).toBe('aB')
    expect(punnettNormalizeGamete('A', dctx)).toBeNull()
    expect(punnettNormalizeGamete('a', ctx)).toBe('a')
    expect(punnettNormalizeGamete('a', ctx)).not.toBe(punnettNormalizeGamete('A', ctx))
  })

  it('X-linked genotypes and gametes accept ^, spaces and any token order', () => {
    expect(punnettNormalizeGenotype('X^a X^A', xctx)).toBe('XAXa')
    expect(punnettNormalizeGenotype('XaXA', xctx)).toBe('XAXa')
    expect(punnettNormalizeGenotype('YXa', xctx)).toBe('XaY')
    expect(punnettNormalizeGenotype('XaY', xctx)).toBe('XaY')
    expect(punnettNormalizeGenotype('XaXaY', xctx)).toBeNull()
    expect(punnettNormalizeGenotype('YY', xctx)).toBeNull()
    expect(punnettNormalizeGenotype('Xa', xctx)).toBeNull()
    expect(punnettNormalizeGenotype('xAxa', xctx)).toBeNull()
    expect(punnettNormalizeGamete('X^A', xctx)).toBe('XA')
    expect(punnettNormalizeGamete('XA', xctx)).toBe('XA')
    expect(punnettNormalizeGamete('Y', xctx)).toBe('Y')
    expect(punnettNormalizeGamete('y', xctx)).toBeNull()
    expect(punnettNormalizeGamete('A', xctx)).toBeNull()
  })

  it('gametesOf and combine are consistent', () => {
    expect(punnettGametesOf('AaBb', false)).toEqual(['AB', 'Ab', 'aB', 'ab'])
    expect(punnettGametesOf('XaY', true)).toEqual(['Xa', 'Y'])
    expect(punnettCombine('Ab', 'aB', false)).toBe('AaBb')
    expect(punnettCombine('XA', 'Y', true)).toBe('XAY')
    expect(punnettCombine('Xa', 'XA', true)).toBe('XAXa')
  })
})

describe('punnettEvaluate: full mode', () => {
  const sample = punnettSampleAnswer(mono)

  it('the sample answer is complete (fraction 1)', () => {
    const e = punnettEvaluate(mono, 'full', sample)
    expect(e.complete).toBe(true)
    expect(e.fraction).toBe(1)
    expect(e.parts).toHaveLength(2 + 2 + 4)
  })

  it('an empty answer never passes', () => {
    const e = punnettEvaluate(mono, 'full', empty)
    expect(e.complete).toBe(false)
    expect(e.fraction).toBe(0)
    expect(e.parts.every((p) => !p)).toBe(true)
  })

  it('accepts reordered notation inside a genotype (aA)', () => {
    const e = punnettEvaluate(mono, 'full', { ...sample, cells: ['AA', 'aA', 'aA', 'aa'] })
    expect(e.complete).toBe(true)
  })

  it('is case sensitive: "aa" instead of "Aa" is wrong', () => {
    const e = punnettEvaluate(mono, 'full', { ...sample, cells: ['AA', 'aa', 'Aa', 'aa'] })
    expect(e.complete).toBe(false)
    expect(e.cellOk).toEqual([true, false, true, true])
    expect(e.fraction).toBeCloseTo(7 / 8)
  })

  it('swapped columns are graded against the learner\'s own axes', () => {
    const swapped: PunnettAnswer = { cols: ['a', 'A'], rows: ['A', 'a'], cells: ['Aa', 'AA', 'aa', 'Aa'] }
    expect(punnettEvaluate(mono, 'full', swapped).complete).toBe(true)
    // the same cells under the original axes would be wrong
    const wrong: PunnettAnswer = { cols: ['A', 'a'], rows: ['A', 'a'], cells: ['Aa', 'AA', 'aa', 'Aa'] }
    expect(punnettEvaluate(mono, 'full', wrong).complete).toBe(false)
  })

  it('wrong gametes earn neither axis nor cell points', () => {
    const e = punnettEvaluate(mono, 'full', { cols: ['A', 'A'], rows: ['A', 'a'], cells: ['AA', 'AA', 'Aa', 'aa'] })
    expect(e.colOk).toEqual([true, false])
    // column 2 was typed "A" (a duplicate that is not available): its cells cannot be correct, the rest can
    expect(e.cellOk).toEqual([true, false, true, false])
    expect(e.complete).toBe(false)
  })

  it('a gamete of the wrong parent (a not possible) makes the dependent cells wrong', () => {
    const m = punnettBuildModel('AA', 'Aa')
    const e = punnettEvaluate(m, 'full', { cols: ['A', 'a'], rows: ['A', 'a'], cells: ['AA', 'Aa', 'Aa', 'aa'] })
    expect(e.colOk).toEqual([true, false])
    expect(e.cellOk[1]).toBe(false)
    expect(e.cellOk[3]).toBe(false)
  })

  it('multiset: homozygous parent needs both A written', () => {
    const m = punnettBuildModel('AA', 'Aa')
    const good = punnettEvaluate(m, 'full', { cols: ['A', 'A'], rows: ['a', 'A'], cells: ['Aa', 'Aa', 'AA', 'AA'] })
    expect(good.complete).toBe(true)
  })

  it('dihybrid: axes in another order, genotype order free', () => {
    const cols = ['ab', 'aB', 'Ab', 'AB']
    const rows = ['AB', 'Ab', 'aB', 'ab']
    const cells: string[] = []
    for (const r of rows) for (const c of cols) cells.push(punnettCombine(c, r, false))
    // write every genotype backwards (loci and alleles swapped)
    const typed = cells.map((g) => g.split('').reverse().join(''))
    const e = punnettEvaluate(di, 'full', { cols, rows, cells: typed })
    expect(e.complete).toBe(true)
  })

  it('X-linked full answer with caret notation', () => {
    const e = punnettEvaluate(xl, 'full', {
      cols: ['X^A', 'X^a'],
      rows: ['X^a', 'Y'],
      cells: ['X^A X^a', 'X^a X^a', 'X^A Y', 'X^a Y'],
    })
    expect(e.complete).toBe(true)
    // a son XaY must not be accepted where a daughter XaXa belongs
    const bad = punnettEvaluate(xl, 'full', { ...punnettSampleAnswer(xl), cells: ['XAXa', 'XaY', 'XAY', 'XaY'] })
    expect(bad.cellOk).toEqual([true, false, true, true])
  })

  it('short / sparse arrays count as empty', () => {
    const e = punnettEvaluate(mono, 'full', { cols: ['A'], rows: [], cells: [] })
    expect(e.fraction).toBeCloseTo(1 / 8)
  })
})

describe('punnettEvaluate: gametes and grid modes', () => {
  it('gametes: only axes count, cells are ignored', () => {
    const e = punnettEvaluate(mono, 'gametes', { cols: ['a', 'A'], rows: ['A', 'a'], cells: ['x', 'y', 'z', 'w'] })
    expect(e.parts).toHaveLength(4)
    expect(e.complete).toBe(true)
  })

  it('gametes: partial credit per slot', () => {
    const e = punnettEvaluate(mono, 'gametes', { cols: ['A', 'A'], rows: ['A', 'a'], cells: [] })
    expect(e.fraction).toBe(3 / 4)
    expect(e.complete).toBe(false)
  })

  it('gametes: dihybrid needs all four, as multiset', () => {
    const ok = punnettEvaluate(di, 'gametes', { cols: ['ab', 'AB', 'bA', 'Ba'], rows: ['AB', 'Ab', 'aB', 'ab'], cells: [] })
    expect(ok.complete).toBe(true)
    const bad = punnettEvaluate(di, 'gametes', { cols: ['AB', 'AB', 'aB', 'ab'], rows: ['AB', 'Ab', 'aB', 'ab'], cells: [] })
    expect(bad.fraction).toBe(7 / 8)
  })

  it('grid: axes are given and ignored, cells compared with the computed cross', () => {
    const e = punnettEvaluate(mono, 'grid', { cols: [], rows: [], cells: ['AA', 'Aa', 'aA', 'aa'] })
    expect(e.parts).toHaveLength(4)
    expect(e.complete).toBe(true)
    const wrong = punnettEvaluate(mono, 'grid', { cols: [], rows: [], cells: ['AA', 'Aa', 'AA', 'aa'] })
    expect(wrong.fraction).toBe(3 / 4)
  })

  it('grid: given cells are not graded and not counted', () => {
    const e = punnettEvaluate(mono, 'grid', { cols: [], rows: [], cells: ['', 'Aa', 'Aa', 'aa'] }, [0])
    expect(e.parts).toHaveLength(3)
    expect(e.complete).toBe(true)
  })

  it('grid: empty answer is 0', () => {
    expect(punnettEvaluate(di, 'grid', empty).fraction).toBe(0)
    expect(punnettEvaluate(di, 'grid', empty).parts).toHaveLength(16)
  })
})

describe('slots and input state', () => {
  it('lists editable slots in tab order', () => {
    expect(punnettEditableSlots(mono, 'full').map((s) => s.id)).toEqual(['c0', 'c1', 'r0', 'r1', 'g0', 'g1', 'g2', 'g3'])
    expect(punnettEditableSlots(mono, 'gametes').map((s) => s.id)).toEqual(['c0', 'c1', 'r0', 'r1'])
    expect(punnettEditableSlots(mono, 'grid', [1]).map((s) => s.id)).toEqual(['g0', 'g2', 'g3'])
    expect(punnettEditableSlots(di, 'full')).toHaveLength(4 + 4 + 16)
  })

  it('sets and gets slots without mutating', () => {
    const a = punnettSetSlot(empty, 'g2', 'Aa')
    expect(a.cells).toEqual(['', '', 'Aa'])
    expect(empty.cells).toEqual([])
    expect(punnettGetSlot(a, 'g2')).toBe('Aa')
    expect(punnettGetSlot(a, 'c1')).toBe('')
    const b = punnettSetSlot(a, 'c1', 'A')
    expect(b.cols).toEqual(['', 'A'])
    expect(b.cells).toEqual(['', '', 'Aa'])
    expect(punnettSetSlot(a, 'zz', 'x')).toBe(a)
  })

  it('appends tokens up to the limit and backspaces', () => {
    expect(punnettAppendToken('A', 'a', 2)).toBe('Aa')
    expect(punnettAppendToken('Aa', 'a', 2)).toBe('Aa')
    expect(punnettAppendToken('', 'XA', 8)).toBe('XA')
    expect(punnettBackspace('XAXa')).toBe('XAX')
    expect(punnettBackspace('')).toBe('')
  })

  it('touched / summary', () => {
    expect(punnettTouched(empty)).toBe(false)
    expect(punnettTouched({ cols: [''], rows: ['  '], cells: ['', ''] })).toBe(false)
    expect(punnettTouched({ cols: [], rows: [], cells: ['', 'a'] })).toBe(true)
    expect(punnettSummary(empty)).toBe('—')
    expect(punnettSummary({ cols: ['A', 'a'], rows: [], cells: ['AA', '', 'Aa'] })).toBe('Gameten oben: A, a; Raster: AA, ·, Aa')
  })

  it('palette tokens: alleles per locus, X-linked tokens', () => {
    expect(punnettPaletteTokens(mono)).toEqual(['A', 'a'])
    expect(punnettPaletteTokens(di)).toEqual(['A', 'a', 'B', 'b'])
    expect(punnettPaletteTokens(xl)).toEqual(['XA', 'Xa', 'Y'])
    expect(punnettPaletteTokens(punnettBuildModel('AB', 'Ao'))).toEqual(['A', 'B', 'o'])
  })

  it('display parts: superscript alleles only for X-linked', () => {
    expect(punnettDisplayParts('XAXa', true)).toEqual([{ text: 'X' }, { text: 'A', sup: true }, { text: 'X' }, { text: 'a', sup: true }])
    expect(punnettDisplayParts('XaY', true).slice(-1)[0]).toEqual({ text: 'Y' })
    expect(punnettDisplayParts('Aa', false)).toEqual([{ text: 'Aa' }])
  })
})

describe('print drawing', () => {
  const specs = [
    { parent1: 'Aa', parent2: 'Aa' },
    { parent1: 'AaBb', parent2: 'AaBb' },
    { parent1: 'XAXa', parent2: 'XaY', xLinked: true },
    { parent1: 'XAXa', parent2: 'XaY', xLinked: true, parentLabels: ['Mutter', 'Vater'] as [string, string] },
    { parent1: 'AaBb', parent2: 'aabb', mode: 'grid' as const, givenCells: [0, 5] },
  ]

  it('every text fits the viewBox (characters x font x 0.6)', () => {
    for (const spec of specs) {
      const m = punnettBuildModel(spec.parent1, spec.parent2, spec.xLinked ?? false)
      const { width } = punnettPrintLayout(m.size)
      for (const t of punnettPrintTexts(spec)) {
        const w = punnettTextWidth(t.text, t.font)
        const left = t.anchor === 'start' ? t.x : t.x - w / 2
        const right = t.anchor === 'start' ? t.x + w : t.x + w / 2
        expect(left, t.text).toBeGreaterThanOrEqual(0)
        expect(right, t.text).toBeLessThanOrEqual(width)
      }
    }
  })

  it('genotypes fit their cell', () => {
    const m = punnettBuildModel('AaBb', 'AaBb')
    for (const g of m.cells) expect(punnettTextWidth(g, PUNNETT_PRINT_FONT)).toBeLessThanOrEqual(60)
  })

  it('draws parents, one box per cell and never the solution of asked fields', () => {
    const svg = punnettPrintSvg({ parent1: 'Aa', parent2: 'Aa' })
    expect(svg).toContain('viewBox="0 0')
    expect(svg).toContain('Elter 1 (oben): Aa')
    expect((svg.match(/<rect /g) ?? []).length).toBe(2 + 2 + 4)
    expect(svg).not.toContain('AA')
    expect(svg).not.toMatch(/>aa</)
  })

  it('grid mode prints the given gametes, full mode leaves the axes empty', () => {
    const grid = punnettPrintSvg({ parent1: 'Aa', parent2: 'Aa', mode: 'grid' })
    const full = punnettPrintSvg({ parent1: 'Aa', parent2: 'Aa', mode: 'full' })
    expect((grid.match(/<text /g) ?? []).length).toBe(2 + 4)
    expect((full.match(/<text /g) ?? []).length).toBe(2)
  })

  it('gametes mode draws no grid, given cells are printed', () => {
    const g = punnettPrintSvg({ parent1: 'Aa', parent2: 'Aa', mode: 'gametes' })
    expect((g.match(/<rect /g) ?? []).length).toBe(4)
    const withGiven = punnettPrintSvg({ parent1: 'Aa', parent2: 'Aa', mode: 'grid', givenCells: [0] })
    expect(withGiven).toContain('>AA<')
  })

  it('uses no colour literals', () => {
    for (const spec of specs) expect(punnettPrintSvg(spec)).not.toMatch(/#[0-9a-fA-F]{3,8}\b|rgb\(|fill="(white|black)"/)
  })

  it('X-linked print uses a raised tspan for the allele', () => {
    expect(punnettPrintSvg({ parent1: 'XAXa', parent2: 'XaY', xLinked: true })).toContain('<tspan font-size="11" dy="-5">A</tspan>')
  })
})
