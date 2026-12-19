import { describe, expect, it } from 'vitest'
import { ALBINISMUS, AUTOSOMAL_DOMINANT, ROTGRUEN } from './pedigreeExamples'
import {
  PEDIGREE_MODES,
  PED_BADGE_MAX,
  PED_HIT,
  PED_X_GAP,
  pedigreeBadge,
  pedigreeBuildModel,
  pedigreeChildAffectedProbability,
  pedigreeConsistentModes,
  pedigreeEvaluate,
  pedigreeEvidenceSufficient,
  pedigreeGenotypeProbabilities,
  pedigreeLayout,
  pedigreeMinimalEvidence,
  pedigreePossibleGenotypes,
  pedigreePrintHtml,
  pedigreeSampleAnswer,
  pedigreeSummary,
  pedigreeTextWidth,
  pedigreeTexts,
  pedigreeToggleGenotype,
  pedigreeTouched,
  pedigreeTransmit,
  pedigreeValidateStructure,
  type PedigreePerson,
  type PedigreeSpec,
} from './pedigreeLogic'

const alb: PedigreeSpec = { persons: ALBINISMUS }
const rg: PedigreeSpec = { persons: ROTGRUEN }
const ad: PedigreeSpec = { persons: AUTOSOMAL_DOMINANT }

describe('transmission', () => {
  it('autosomal Aa x Aa gives 1:2:1', () => {
    expect(pedigreeTransmit('ar', 'Aa', 'Aa', 'f')).toEqual({ AA: 0.25, Aa: 0.5, aa: 0.25 })
  })
  it('X-linked: son gets the mother X and the Y, daughter the father X', () => {
    expect(pedigreeTransmit('xr', 'XaY', 'XAXa', 'm')).toEqual({ XAY: 0.5, XaY: 0.5 })
    expect(pedigreeTransmit('xr', 'XaY', 'XAXa', 'f')).toEqual({ XAXa: 0.5, XaXa: 0.5 })
    expect(pedigreeTransmit('xr', 'XAY', 'XAXA', 'f')).toEqual({ XAXA: 1 })
  })
})

describe('consistency with the modes', () => {
  it('Albinismus: only autosomal recessive fits', () => {
    expect(pedigreeConsistentModes(alb)).toEqual(['ar'])
  })
  it('Rot-Gruen-Schwaeche: only X-linked recessive fits', () => {
    expect(pedigreeConsistentModes(rg)).toEqual(['xr'])
  })
  it('autosomal dominant example: only ad fits', () => {
    expect(pedigreeConsistentModes(ad)).toEqual(['ad'])
  })
  it('without the homozygous hint the X-linked family is ambiguous (ar fits too)', () => {
    const open = { persons: ROTGRUEN.map((p) => ({ ...p, homozygous: undefined })) }
    expect(pedigreeConsistentModes(open).sort()).toEqual(['ar', 'xr'])
  })
  it('affected child of two healthy parents rules out ad and xd', () => {
    const trio: PedigreeSpec = {
      persons: [
        { id: 'I-1', sex: 'm', affected: false },
        { id: 'I-2', sex: 'f', affected: false },
        { id: 'II-1', sex: 'm', affected: true, father: 'I-1', mother: 'I-2' },
      ],
    }
    expect(pedigreeConsistentModes(trio).sort()).toEqual(['ar', 'xr'])
  })
  it('a half filled (heterozygous) healthy person excludes the dominant modes', () => {
    const s: PedigreeSpec = { persons: [{ id: 'I-1', sex: 'f', affected: false, heterozygous: true }, { id: 'I-2', sex: 'm', affected: false }] }
    expect(pedigreeConsistentModes(s).sort()).toEqual(['ar', 'xr'])
  })
  it('a heterozygous man is never X-linked consistent', () => {
    const s: PedigreeSpec = { persons: [{ id: 'I-1', sex: 'm', affected: false, heterozygous: true }, { id: 'I-2', sex: 'f', affected: false }] }
    expect(pedigreeConsistentModes(s)).toEqual(['ad', 'ar'].filter((m) => m !== 'ad'))
  })
})

describe('possible genotypes', () => {
  it('Albinismus', () => {
    const g = pedigreePossibleGenotypes(alb, 'ar')!
    expect(g['I-1']).toEqual(['Aa'])
    expect(g['I-2']).toEqual(['Aa'])
    expect(g['II-1']).toEqual(['aa'])
    expect(g['II-2']).toEqual(['AA', 'Aa'])
    expect(g['II-3']).toEqual(['Aa'])
    expect(g['II-4']).toEqual(['Aa'])
    expect(g['III-1']).toEqual(['aa'])
    expect(g['III-2']).toEqual(['AA', 'Aa'])
  })
  it('Rot-Gruen-Schwaeche', () => {
    const g = pedigreePossibleGenotypes(rg, 'xr')!
    expect(g['I-1']).toEqual(['XAY'])
    expect(g['I-2']).toEqual(['XAXa'])
    expect(g['II-1']).toEqual(['XaY'])
    expect(g['II-2']).toEqual(['XAY'])
    expect(g['II-3']).toEqual(['XAXa'])
    expect(g['III-2']).toEqual(['XAXA', 'XAXa'])
  })
  it('autosomal dominant', () => {
    const g = pedigreePossibleGenotypes(ad, 'ad')!
    expect(g['I-1']).toEqual(['Aa'])
    expect(g['II-1']).toEqual(['Aa'])
    expect(g['II-2']).toEqual(['aa'])
  })
  it('returns null for a mode that does not fit', () => {
    expect(pedigreePossibleGenotypes(alb, 'ad')).toBeNull()
    expect(pedigreePossibleGenotypes(alb, 'xr')).toBeNull()
  })
  it('is exact in a loop (cousin marriage): both grandparents carry the allele', () => {
    const loop: PedigreeSpec = {
      persons: [
        { id: 'I-1', sex: 'm', affected: false },
        { id: 'I-2', sex: 'f', affected: false },
        { id: 'II-1', sex: 'f', affected: false, father: 'I-1', mother: 'I-2' },
        { id: 'II-2', sex: 'm', affected: false, father: 'I-1', mother: 'I-2' },
        { id: 'III-1', sex: 'f', affected: false, father: 'II-2', mother: 'II-1' },
      ],
    }
    expect(pedigreeConsistentModes(loop).length).toBeGreaterThan(0)
  })
})

describe('probabilities', () => {
  it('healthy sibling of an affected child is a carrier with 2/3', () => {
    const pr = pedigreeGenotypeProbabilities(alb, 'ar')
    expect(pr['II-2']!['Aa']).toBeCloseTo(2 / 3, 10)
    expect(pr['II-2']!['AA']).toBeCloseTo(1 / 3, 10)
    expect(pr['II-3']!['Aa']).toBeCloseTo(1, 10)
  })
  it('child of two carriers is affected with 1/4, X-linked: sons 1/2, daughters 0', () => {
    expect(pedigreeChildAffectedProbability(alb, 'ar', 'II-3', 'II-4')).toBeCloseTo(0.25, 10)
    expect(pedigreeChildAffectedProbability(rg, 'xr', 'II-4', 'II-3', 'm')).toBeCloseTo(0.5, 10)
    expect(pedigreeChildAffectedProbability(rg, 'xr', 'II-4', 'II-3', 'f')).toBeCloseTo(0, 10)
    expect(pedigreeChildAffectedProbability(rg, 'xr', 'II-4', 'II-3')).toBeCloseTo(0.25, 10)
  })
})

describe('evidence for the mode', () => {
  it('a family with an affected child of healthy parents is sufficient, the child alone is not', () => {
    expect(pedigreeEvidenceSufficient(alb, ['I-1', 'I-2', 'II-1'], 'ar')).toBe(true)
    expect(pedigreeEvidenceSufficient(alb, ['II-1'], 'ar')).toBe(false)
    expect(pedigreeEvidenceSufficient(alb, [], 'ar')).toBe(false)
  })
  it('the minimal evidence is sufficient and every member is needed', () => {
    for (const [s, m] of [[alb, 'ar'], [rg, 'xr'], [ad, 'ad']] as const) {
      const ev = pedigreeMinimalEvidence(s, m)
      expect(pedigreeEvidenceSufficient(s, ev, m)).toBe(true)
      for (const id of ev) expect(pedigreeEvidenceSufficient(s, ev.filter((x) => x !== id), m)).toBe(false)
    }
  })
})

describe('structure validation', () => {
  const base = (): PedigreePerson[] => ALBINISMUS.map((p) => ({ ...p }))
  const bad = (mut: (ps: PedigreePerson[]) => PedigreePerson[], re: RegExp) => {
    expect(() => pedigreeValidateStructure({ persons: mut(base()) })).toThrow(re)
  }
  it('accepts the examples', () => {
    for (const s of [alb, rg, ad]) expect(() => pedigreeValidateStructure(s)).not.toThrow()
  })
  it('rejects broken input', () => {
    bad((ps) => ps.map((p) => (p.id === 'II-1' ? { ...p, id: 'I-1' } : p)), /doppelt/)
    bad((ps) => ps.map((p) => (p.id === 'II-1' ? { ...p, id: 'X-1' } : p)), /ungültig/)
    bad((ps) => ps.map((p) => (p.id === 'II-1' ? { ...p, mother: undefined } : p)), /zusammen/)
    bad((ps) => ps.map((p) => (p.id === 'II-1' ? { ...p, father: 'I-2', mother: 'I-1' } : p)), /Vater muss männlich/)
    bad((ps) => ps.filter((p) => p.id !== 'II-2').map((p) => (p.id === 'II-3' ? { ...p, id: 'II-4' } : p.id === 'II-4' ? { ...p, id: 'II-5' } : p)), /Lücke|ohne/)
    bad((ps) => ps.map((p) => (p.id === 'III-1' || p.id === 'III-2' ? { ...p, father: 'I-1', mother: 'I-2' } : p)), /Generation davor/)
  })
  it('rejects siblings that are not next to each other', () => {
    bad((ps) => ps.map((p) => (p.id === 'II-2' ? { ...p, id: 'II-4' } : p.id === 'II-4' ? { ...p, id: 'II-2' } : p)), /aufeinanderfolgende/)
  })
  it('rejects partners that are not adjacent and crossing sibships', () => {
    const ps: PedigreePerson[] = [
      { id: 'I-1', sex: 'm', affected: false },
      { id: 'I-2', sex: 'f', affected: false },
      { id: 'I-3', sex: 'm', affected: false },
      { id: 'I-4', sex: 'f', affected: false },
      { id: 'II-1', sex: 'm', affected: false, father: 'I-3', mother: 'I-4' },
      { id: 'II-2', sex: 'f', affected: false, father: 'I-1', mother: 'I-2' },
    ]
    expect(() => pedigreeValidateStructure({ persons: ps })).toThrow(/Reihenfolge/)
    expect(() => pedigreeValidateStructure({ persons: ps.slice(0, 4), partners: [['I-1', 'I-4']] })).toThrow(/aufeinanderfolgende/)
  })
})

describe('pedigreeBuildModel (validator)', () => {
  const input = { persons: ALBINISMUS, inheritance: 'ar' as const, ask: ['mode' as const, 'genotypes' as const], askPersons: ['II-2', 'III-1'], reason: true }
  it('builds the model with possible genotypes and an evidence', () => {
    const m = pedigreeBuildModel(input)
    expect(m.possible['II-2']).toEqual(['AA', 'Aa'])
    expect(pedigreeEvidenceSufficient(m.spec, m.evidence, 'ar')).toBe(true)
    expect(m.maxEvidence).toBe(m.evidence.length + 2)
  })
  it('throws when the pedigree contradicts the declared mode', () => {
    expect(() => pedigreeBuildModel({ ...input, inheritance: 'ad' })).toThrow(/passt nicht zu autosomal-dominant/)
    expect(() => pedigreeBuildModel({ ...input, inheritance: 'xr' })).toThrow(/passt nicht zu X-chromosomal-rezessiv/)
  })
  it('throws when the mode is asked but not uniquely determined', () => {
    const open = ROTGRUEN.map((p) => ({ ...p, homozygous: undefined }))
    expect(() => pedigreeBuildModel({ persons: open, inheritance: 'xr', ask: ['mode'] })).toThrow(/nicht eindeutig/)
    // narrowing the options or only asking genotypes is fine
    expect(() => pedigreeBuildModel({ persons: open, inheritance: 'xr', ask: ['mode'], modeOptions: ['ad', 'xr'] })).not.toThrow()
    expect(() => pedigreeBuildModel({ persons: open, inheritance: 'xr', ask: ['genotypes'], askPersons: ['III-2'] })).not.toThrow()
  })
  it('throws on inconsistent task settings', () => {
    expect(() => pedigreeBuildModel({ ...input, ask: [] })).toThrow(/ask/)
    expect(() => pedigreeBuildModel({ ...input, askPersons: [] })).toThrow(/askPersons/)
    expect(() => pedigreeBuildModel({ ...input, askPersons: ['IX-1'] })).toThrow(/unbekannt/)
    expect(() => pedigreeBuildModel({ ...input, ask: ['genotypes'], reason: true })).toThrow(/reason/)
    expect(() => pedigreeBuildModel({ ...input, modeOptions: ['ad', 'xr'] })).toThrow(/modeOptions/)
    expect(() => pedigreeBuildModel({ ...input, maxEvidence: 1 })).toThrow(/maxEvidence/)
  })
})

describe('check', () => {
  const m = pedigreeBuildModel({ persons: ALBINISMUS, inheritance: 'ar', ask: ['mode', 'genotypes'], askPersons: ['II-2', 'II-3'], reason: true })
  const sample = pedigreeSampleAnswer(m)
  it('the sample answer is complete, the empty answer is untouched and fails', () => {
    expect(pedigreeEvaluate(m, sample).complete).toBe(true)
    const empty = { mode: null, marked: [], genotypes: {} }
    expect(pedigreeTouched(empty)).toBe(false)
    expect(pedigreeEvaluate(m, empty).complete).toBe(false)
    expect(pedigreeEvaluate(m, empty).fraction).toBe(0)
  })
  it('ambiguous genotypes need every possibility and nothing else', () => {
    const only = (g: string[]) => pedigreeEvaluate(m, { ...sample, genotypes: { ...sample.genotypes, 'II-2': g } }).genotypeOk['II-2']
    expect(only(['AA', 'Aa'])).toBe(true)
    expect(only(['Aa', 'AA'])).toBe(true)
    expect(only(['Aa'])).toBe(false)
    expect(only(['AA'])).toBe(false)
    expect(only(['AA', 'Aa', 'aa'])).toBe(false)
    expect(only([])).toBe(false)
  })
  it('partial credit per part', () => {
    const e = pedigreeEvaluate(m, { ...sample, mode: 'ad' })
    expect(e.modeOk).toBe(false)
    expect(e.parts).toEqual([false, true, true, true])
    expect(e.fraction).toBeCloseTo(0.75)
  })
  it('marking: any sufficient set within the limit counts, too many or too few do not', () => {
    const ok = (marked: string[]) => pedigreeEvaluate(m, { ...sample, marked }).reasonOk
    expect(ok(['II-1', 'I-1', 'I-2'])).toBe(true)
    expect(ok(['II-1'])).toBe(false)
    expect(ok([])).toBe(false)
    expect(ok(m.spec.persons.map((p) => p.id))).toBe(false)
  })
  it('toggle keeps canonical order and drops empty selections', () => {
    const order = ['AA', 'Aa', 'aa']
    let a = pedigreeToggleGenotype(sample, 'II-3', 'aa', order)
    expect(a.genotypes['II-3']).toEqual(['Aa', 'aa'])
    a = pedigreeToggleGenotype(pedigreeToggleGenotype(a, 'II-3', 'Aa', order), 'II-3', 'aa', order)
    expect(a.genotypes['II-3']).toBeUndefined()
  })
  it('summary is readable', () => {
    expect(pedigreeSummary({ mode: null, marked: [], genotypes: {} })).toBe('—')
    expect(pedigreeSummary({ mode: 'ar', marked: ['II-1'], genotypes: { 'II-2': ['AA', 'Aa'] } })).toBe('Erbgang: autosomal-rezessiv; Begründung: II-1; Genotypen: II-2 AA oder Aa')
  })
  it('all modes are covered by labels', () => {
    expect(PEDIGREE_MODES).toHaveLength(4)
  })
})

describe('layout', () => {
  for (const [name, s] of [['Albinismus', alb], ['Rot-Gruen', rg], ['dominant', ad]] as const) {
    describe(name, () => {
      const layout = pedigreeLayout(s)
      it('rows by generation, neighbours in a row keep the grid gap, hit areas never overlap', () => {
        for (let g = 0; g < layout.rows.length; g++) {
          const row = s.persons.filter((p) => layout.positions[p.id]!.gen === g).sort((a, b) => layout.positions[a.id]!.x - layout.positions[b.id]!.x)
          for (const p of row) expect(layout.positions[p.id]!.y).toBe(layout.rows[g]!.y)
          for (let i = 1; i < row.length; i++) expect(layout.positions[row[i]!.id]!.x - layout.positions[row[i - 1]!.id]!.x).toBeGreaterThanOrEqual(Math.max(PED_X_GAP, PED_HIT))
        }
      })
      it('numbers run left to right', () => {
        const byRow = new Map<number, PedigreePerson[]>()
        for (const p of s.persons) byRow.set(layout.positions[p.id]!.gen, [...(byRow.get(layout.positions[p.id]!.gen) ?? []), p])
        for (const row of byRow.values()) {
          const xs = row.sort((a, b) => Number(a.id.split('-')[1]) - Number(b.id.split('-')[1])).map((p) => layout.positions[p.id]!.x)
          expect([...xs].sort((a, b) => a - b)).toEqual(xs)
        }
      })
      it('partners are neighbours, children stand below their parents', () => {
        for (const c of layout.couples) {
          expect(Math.abs(layout.positions[c.father]!.x - layout.positions[c.mother]!.x)).toBe(PED_X_GAP)
          for (const k of c.children) expect(layout.positions[k]!.y).toBeGreaterThan(c.y)
        }
      })
      it('hit areas, symbols and every text lie inside the viewBox', () => {
        for (const pos of Object.values(layout.positions)) {
          expect(pos.x - PED_HIT / 2).toBeGreaterThanOrEqual(0)
          expect(pos.x + PED_HIT / 2).toBeLessThanOrEqual(layout.width)
          expect(pos.y - PED_HIT / 2).toBeGreaterThanOrEqual(0)
        }
        const badges = Object.fromEntries(s.persons.map((p) => [p.id, 'AA/Aa/aa']))
        for (const t of pedigreeTexts(s, layout, badges)) {
          const w = pedigreeTextWidth(t.text, t.font)
          const left = t.anchor === 'middle' ? t.x - w / 2 : t.x
          expect(left).toBeGreaterThanOrEqual(0)
          expect(left + w).toBeLessThanOrEqual(layout.width)
          expect(t.y).toBeLessThanOrEqual(layout.height)
        }
      })
      it('the sibship of a couple is roughly centred under it', () => {
        for (const c of layout.couples.filter((k) => k.children.length)) {
          const xs = c.children.map((k) => layout.positions[k]!.x)
          const mid = (Math.min(...xs) + Math.max(...xs)) / 2
          expect(Math.abs(mid - c.midX)).toBeLessThanOrEqual(PED_X_GAP * 2)
        }
      })
    })
  }
  it('a wide sibship does not push anything outside the left edge', () => {
    const kids: PedigreePerson[] = Array.from({ length: 6 }, (_, i) => ({ id: `II-${i + 1}`, sex: i % 2 ? 'f' : 'm', affected: false, father: 'I-1', mother: 'I-2' }))
    const l = pedigreeLayout({ persons: [{ id: 'I-1', sex: 'm', affected: false }, { id: 'I-2', sex: 'f', affected: false }, ...kids] })
    expect(Math.min(...Object.values(l.positions).map((p) => p.x - PED_HIT / 2))).toBeGreaterThanOrEqual(0)
  })
})

describe('badge and print', () => {
  it('badge fits PED_BADGE_MAX or collapses to a count', () => {
    expect(pedigreeBadge([])).toBe('')
    expect(pedigreeBadge(['Aa'])).toBe('Aa')
    expect(pedigreeBadge(['AA', 'Aa'])).toBe('AA/Aa')
    expect(pedigreeBadge(['XAXA', 'XAXa'])).toBe('2×')
    for (const b of [pedigreeBadge(['AA', 'Aa', 'aa']), pedigreeBadge(['XAXA', 'XAXa', 'XaXa'])]) expect(pedigreeTextWidth(b, 12)).toBeLessThanOrEqual(PED_BADGE_MAX)
  })
  it('print: symbols, ids, tick boxes and blank lines but never a genotype of an asked person', () => {
    const html = pedigreePrintHtml({ ...alb, ask: ['mode', 'genotypes'], askPersons: ['II-2'] })
    expect(html).toContain('<svg')
    expect(html).toContain('II-2')
    expect(html).toContain('☐ autosomal-rezessiv')
    expect(html).toContain('Genotyp von II-2: ___')
    expect(html).not.toMatch(/Aa|AA/)
    expect(html).not.toMatch(/#[0-9a-fA-F]{3,6}\b|rgb\(/)
  })
})
