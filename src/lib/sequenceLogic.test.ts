import { describe, expect, it } from 'vitest'
import {
  SEQ_AA_CHOICES,
  SEQ_CODE,
  SEQ_STOP_CODONS,
  seqAdvance,
  seqApplyMutation,
  seqBaseOf,
  seqBuildSpec,
  seqClassifyMutation,
  seqCodeTable,
  seqCodeTableHtml,
  seqCodonAa,
  seqCodons,
  seqComplement,
  seqEmptyInput,
  seqEvaluate,
  seqFeedback,
  seqFirstEmpty,
  seqKeyValue,
  seqNormalize,
  seqPickEffect,
  seqPickType,
  seqPrintHtml,
  seqReverseComplement,
  seqSetCell,
  seqSummary,
  seqToggleMark,
  seqTouched,
  seqTranscribe,
  seqTranslate,
} from './sequenceLogic'

/** The standard genetic code, written down independently of the table string in the source: amino acid -> its codons (mRNA). */
const STANDARD: Record<string, string[]> = {
  Phe: ['UUU', 'UUC'],
  Leu: ['UUA', 'UUG', 'CUU', 'CUC', 'CUA', 'CUG'],
  Ile: ['AUU', 'AUC', 'AUA'],
  Met: ['AUG'],
  Val: ['GUU', 'GUC', 'GUA', 'GUG'],
  Ser: ['UCU', 'UCC', 'UCA', 'UCG', 'AGU', 'AGC'],
  Pro: ['CCU', 'CCC', 'CCA', 'CCG'],
  Thr: ['ACU', 'ACC', 'ACA', 'ACG'],
  Ala: ['GCU', 'GCC', 'GCA', 'GCG'],
  Tyr: ['UAU', 'UAC'],
  Stop: ['UAA', 'UAG', 'UGA'],
  His: ['CAU', 'CAC'],
  Gln: ['CAA', 'CAG'],
  Asn: ['AAU', 'AAC'],
  Lys: ['AAA', 'AAG'],
  Asp: ['GAU', 'GAC'],
  Glu: ['GAA', 'GAG'],
  Cys: ['UGU', 'UGC'],
  Trp: ['UGG'],
  Arg: ['CGU', 'CGC', 'CGA', 'CGG', 'AGA', 'AGG'],
  Gly: ['GGU', 'GGC', 'GGA', 'GGG'],
}

describe('genetic code', () => {
  it('has exactly 64 codons and matches the standard table', () => {
    expect(Object.keys(SEQ_CODE)).toHaveLength(64)
    const listed = Object.values(STANDARD).flat()
    expect(listed).toHaveLength(64)
    expect(new Set(listed).size).toBe(64)
    for (const [aa, codons] of Object.entries(STANDARD)) for (const c of codons) expect(SEQ_CODE[c], c).toBe(aa)
  })
  it('degeneracy: 20 amino acids + Stop, Met and Trp have one codon, Leu / Ser / Arg six', () => {
    const counts: Record<string, number> = {}
    for (const aa of Object.values(SEQ_CODE)) counts[aa] = (counts[aa] ?? 0) + 1
    expect(Object.keys(counts).sort()).toEqual([...SEQ_AA_CHOICES].sort())
    expect(SEQ_AA_CHOICES).toHaveLength(21)
    expect([counts.Met, counts.Trp, counts.Leu, counts.Ser, counts.Arg, counts.Stop]).toEqual([1, 1, 6, 6, 6, 3])
  })
  it('start AUG = Met, stop codons UAA UAG UGA, T is read as U', () => {
    expect(SEQ_CODE.AUG).toBe('Met')
    expect(SEQ_STOP_CODONS).toEqual(['UAA', 'UAG', 'UGA'])
    expect(seqCodonAa('ATG')).toBe('Met')
    expect(seqCodonAa('atg')).toBe('Met')
    expect(seqCodonAa('AU')).toBeNull()
    expect(seqCodonAa('AXG')).toBeNull()
  })
  it('the code table has the same 64 codons in the letters of the alphabet', () => {
    const rna = seqCodeTable('rna').flatMap((r) => r.cells.flatMap((c) => c.codons))
    expect(rna).toHaveLength(64)
    for (const k of rna) expect(SEQ_CODE[k.codon]).toBe(k.aa)
    const dna = seqCodeTable('dna').flatMap((r) => r.cells.flatMap((c) => c.codons))
    expect(dna.every((k) => !k.codon.includes('U'))).toBe(true)
    expect(dna.map((k) => k.codon.replace(/T/g, 'U'))).toEqual(rna.map((k) => k.codon))
    expect(seqCodeTableHtml('rna')).toContain('AUG Met')
  })
})

describe('pairing, transcription, translation', () => {
  it('complement and reverse complement', () => {
    expect(seqComplement('ATGC')).toBe('TACG')
    expect(seqReverseComplement('ATGC')).toBe('GCAT')
    expect(seqReverseComplement(seqReverseComplement('GATTACA'))).toBe('GATTACA')
    for (const b of 'ATGC') expect(seqComplement(seqComplement(b))).toBe(b)
  })
  it('transcription of a template strand: A-U, T-A, G-C, C-G', () => {
    expect(seqTranscribe('TACGGATC')).toBe('AUGCCUAG')
  })
  it('translation stops at the first stop codon and ignores an incomplete end', () => {
    expect(seqTranslate('AUGGCUUAA')).toEqual(['Met', 'Ala', 'Stop'])
    expect(seqTranslate('AUGUAAGCU')).toEqual(['Met', 'Stop'])
    expect(seqTranslate('AUGGCUGC')).toEqual(['Met', 'Ala'])
    expect(seqTranslate('')).toEqual([])
    expect(seqCodons('AUGGCUGC')).toEqual(['AUG', 'GCU', 'GC'])
  })
  it('seqBaseOf follows the alphabet', () => {
    expect(seqBaseOf('t', 'dna')).toBe('T')
    expect(seqBaseOf('u', 'dna')).toBeNull()
    expect(seqBaseOf('U', 'rna')).toBe('U')
    expect(seqBaseOf('T', 'rna')).toBeNull()
  })
})

describe('mutation classification', () => {
  const orig = 'AUGGCUGAAUUC' // Met Ala Glu Phe
  it('substitution: silent, missense, nonsense', () => {
    expect(seqClassifyMutation(orig, 'AUGGCCGAAUUC')).toMatchObject({ kind: 'substitution', effect: 'silent', targets: { orig: [5], mut: [5] } })
    expect(seqClassifyMutation(orig, 'AUGGCUGACUUC')).toMatchObject({ kind: 'substitution', effect: 'missense', targets: { orig: [8], mut: [8] } })
    expect(seqClassifyMutation(orig, 'AUGGCUUCAUUC')).toBeNull() // two bases changed: no single event
    expect(seqClassifyMutation(orig, 'AUGGCUGAAUUG')).toMatchObject({ effect: 'missense' })
    expect(seqClassifyMutation('AUGGCUUAUUUC', 'AUGGCUUAAUUC')).toMatchObject({ kind: 'substitution', effect: 'nonsense' })
  })
  it('a lost stop codon has no effect label (not supported)', () => {
    expect(seqClassifyMutation('AUGUAA', 'AUGUAC')?.effect).toBeNull()
  })
  it('insertion and deletion: frameshift unless a multiple of three', () => {
    expect(seqClassifyMutation(orig, 'AUGGCUAGAAUUC')).toMatchObject({ kind: 'insertion', size: 1, effect: 'frameshift' })
    expect(seqClassifyMutation(orig, 'AUGGCGAAUUC')).toMatchObject({ kind: 'deletion', size: 1, effect: 'frameshift' })
    expect(seqClassifyMutation(orig, 'AUGGCUCCCGAAUUC')).toMatchObject({ kind: 'insertion', size: 3, effect: 'inframe' })
    expect(seqClassifyMutation(orig, 'AUGGAAUUC')).toMatchObject({ kind: 'deletion', size: 3, effect: 'inframe' })
  })
  it('indels in a run of equal bases have all equivalent places as targets', () => {
    // AAAG -> AAAAG: the inserted A could be at index 0..3 of the mutated sequence
    expect(seqClassifyMutation('AAAGCU', 'AAAAGCU')?.targets.mut).toEqual([0, 1, 2, 3])
    expect(seqClassifyMutation('AAAAGC', 'AAAGC')?.targets.orig).toEqual([0, 1, 2, 3])
    expect(seqClassifyMutation('AUGCCCGAA', 'AUGCCGAA')?.targets.orig).toEqual([3, 4, 5])
  })
  it('applyMutation and classifyMutation agree for every single event of a sequence', () => {
    const s = 'AUGGCUGAAUUC'
    for (let p = 0; p < s.length; p++) {
      for (const to of 'ACGU') {
        if (to === s[p]) continue
        const m = seqApplyMutation(s, { kind: 'substitution', position: p, to })
        expect(seqClassifyMutation(s, m)?.kind).toBe('substitution')
        expect(seqClassifyMutation(s, m)?.targets.mut).toEqual([p])
      }
      const del = seqApplyMutation(s, { kind: 'deletion', position: p, count: 1 })
      const info = seqClassifyMutation(s, del)!
      expect(info.kind).toBe('deletion')
      expect(info.targets.orig).toContain(p)
    }
    for (let p = 0; p <= s.length; p++) {
      const ins = seqApplyMutation(s, { kind: 'insertion', position: p, bases: 'G' })
      const info = seqClassifyMutation(s, ins)!
      expect(info.kind).toBe('insertion')
      expect(info.targets.mut).toContain(p)
    }
  })
})

describe('seqBuildSpec', () => {
  it('complement: aligned and reversed', () => {
    expect(seqBuildSpec({ mode: 'complement', sequence: 'ATG CCT' }).answer.join('')).toBe('TACGGA')
    expect(seqBuildSpec({ mode: 'complement', sequence: 'ATGCCT', orientation: 'reversed' }).answer.join('')).toBe('AGGCAT')
  })
  it('transcribe: template and coding strand', () => {
    expect(seqBuildSpec({ mode: 'transcribe', sequence: 'TACGGA' }).answer.join('')).toBe('AUGCCU')
    expect(seqBuildSpec({ mode: 'transcribe', sequence: 'ATGCCT', given: 'coding' }).answer.join('')).toBe('AUGCCU')
  })
  it('translate', () => {
    expect(seqBuildSpec({ mode: 'translate', sequence: 'AUG GCU UAA' }).answer).toEqual(['Met', 'Ala', 'Stop'])
  })
  it('rejects unusable input', () => {
    expect(() => seqBuildSpec({ mode: 'complement', sequence: 'AUG' })).toThrow(/kein U/)
    expect(() => seqBuildSpec({ mode: 'translate', sequence: 'ATG' })).toThrow(/T, sondern U/)
    expect(() => seqBuildSpec({ mode: 'complement', sequence: 'AT' })).toThrow()
    expect(() => seqBuildSpec({ mode: 'complement', sequence: 'A'.repeat(37) })).toThrow()
    expect(() => seqBuildSpec({ mode: 'translate', sequence: 'AUGGC' })).toThrow(/teilbar/)
    expect(() => seqBuildSpec({ mode: 'translate', sequence: 'AUGUAAGCU' })).toThrow(/Stoppcodon/)
    expect(() => seqBuildSpec({ mode: 'translate', sequence: 'AUG' })).toThrow()
    expect(() => seqBuildSpec({ mode: 'mutate', sequence: 'AUGGCUGAA' })).toThrow(/Mutation fehlt/)
    expect(() => seqBuildSpec({ mode: 'mutate', sequence: 'AUGGCUGAA', mutation: { kind: 'substitution', position: 3, to: 'G' } })).toThrow(/gleiche Base/)
    expect(() => seqBuildSpec({ mode: 'mutate', sequence: 'AUGGCUGAA', mutation: { kind: 'substitution', position: 20, to: 'A' } })).toThrow()
    expect(() => seqBuildSpec({ mode: 'mutate', sequence: 'AUGGCUGAA', mutation: { kind: 'deletion', position: 8, count: 2 } })).toThrow()
    // a lost stop codon, an in-frame insertion that creates a stop
    expect(() => seqBuildSpec({ mode: 'mutate', sequence: 'AUGGCUUAA', mutation: { kind: 'substitution', position: 8, to: 'C' } })).toThrow(/Stoppcodon/)
    expect(() => seqBuildSpec({ mode: 'mutate', sequence: 'AUGGCUGAA', mutation: { kind: 'insertion', position: 3, bases: 'UAA' } })).toThrow(/vorzeitiges/)
    expect(() => seqBuildSpec({ mode: 'mutate', sequence: 'AUGUAAGAA', mutation: { kind: 'substitution', position: 4, to: 'G' } })).toThrow(/vor dem Ende/)
    expect(() => seqBuildSpec({ mode: 'mutate', sequence: 'AUGGCUGAA', mutation: { kind: 'substitution', position: 4, to: 'A' }, ask: [] as never })).not.toThrow()
  })
  it('mutate: derives mutated sequence, effect and targets', () => {
    const s = seqBuildSpec({ mode: 'mutate', sequence: 'AUGGCUGAAUUC', mutation: { kind: 'substitution', position: 7, to: 'C' } })
    expect(s.mutated).toBe('AUGGCUGCAUUC')
    expect(s).toMatchObject({ mutation: 'substitution', effect: 'missense', ask: ['position', 'type', 'effect'], showProteins: false })
    const f = seqBuildSpec({ mode: 'mutate', sequence: 'AUGGCUGAAUUC', mutation: { kind: 'deletion', position: 4, count: 1 }, ask: ['type', 'effect'] })
    expect(f.mutated).toBe('AUGGUGAAUUC')
    expect(f).toMatchObject({ mutation: 'deletion', effect: 'frameshift', ask: ['type', 'effect'] })
  })
})

describe('evaluation', () => {
  const comp = seqBuildSpec({ mode: 'complement', sequence: 'ATGCCT' })
  it('untouched is not an answer, partial grade = correct boxes / boxes', () => {
    expect(seqTouched(seqEmptyInput())).toBe(false)
    expect(seqEvaluate(comp, seqEmptyInput())).toMatchObject({ ok: false, fraction: 0 })
    const half = { ...seqEmptyInput(), cells: ['T', 'A', 'C', '', 'C', 'X'] }
    expect(seqEvaluate(comp, half)).toMatchObject({ ok: false, fraction: 0.5, parts: [true, true, true, false, false, false], wrong: [3, 4, 5] })
    expect(seqEvaluate(comp, { ...seqEmptyInput(), cells: [...comp.answer] })).toMatchObject({ ok: true, fraction: 1 })
    expect(seqEvaluate(comp, { ...seqEmptyInput(), cells: ['t', 'a', 'c', 'g', 'g', 'a'] }).ok).toBe(true)
  })
  it('translate compares canonical amino acids', () => {
    const t = seqBuildSpec({ mode: 'translate', sequence: 'AUGGCUUAA' })
    expect(seqEvaluate(t, { ...seqEmptyInput(), cells: ['met', 'Ala', 'stop'] }).ok).toBe(true)
    expect(seqEvaluate(t, { ...seqEmptyInput(), cells: ['Met', 'Gly', ''] }).fraction).toBeCloseTo(1 / 3)
  })
  it('mutate: position (either row where it counts), type, effect', () => {
    const m = seqBuildSpec({ mode: 'mutate', sequence: 'AUGGCUGAAUUC', mutation: { kind: 'substitution', position: 7, to: 'C' } })
    const ok = { ...seqEmptyInput(), mark: 'm7', type: 'substitution', effect: 'missense' }
    expect(seqEvaluate(m, ok)).toMatchObject({ ok: true, fraction: 1, parts: [true, true, true] })
    expect(seqEvaluate(m, { ...ok, mark: 'o7' }).ok).toBe(true)
    expect(seqEvaluate(m, { ...ok, mark: 'm6', effect: 'silent' })).toMatchObject({ ok: false, parts: [false, true, false] })
    expect(seqEvaluate(m, seqEmptyInput()).fraction).toBe(0)
    const del = seqBuildSpec({ mode: 'mutate', sequence: 'AUGGCUGAAUUC', mutation: { kind: 'deletion', position: 4, count: 1 } })
    expect(seqEvaluate(del, { ...seqEmptyInput(), mark: 'o4', type: 'deletion', effect: 'frameshift' }).ok).toBe(true)
    expect(seqEvaluate(del, { ...seqEmptyInput(), mark: 'm4', type: 'deletion', effect: 'frameshift' }).parts[0]).toBe(false)
    const onlyType = seqBuildSpec({ mode: 'mutate', sequence: 'AUGGCUGAAUUC', mutation: { kind: 'insertion', position: 3, bases: 'A' }, ask: ['type'] })
    expect(seqEvaluate(onlyType, { ...seqEmptyInput(), type: 'insertion' })).toMatchObject({ ok: true, parts: [true] })
  })
  it('feedback names the wrong boxes with the right base', () => {
    const msgs = seqFeedback(comp, { ...seqEmptyInput(), cells: ['T', 'A', 'G'] })
    expect(msgs[0]).toBe('Base 3: G ist falsch, zu G gehört C (A–T, G–C).')
    expect(msgs).toHaveLength(4)
    const m = seqBuildSpec({ mode: 'mutate', sequence: 'AUGGCUGAAUUC', mutation: { kind: 'substitution', position: 7, to: 'C' } })
    expect(seqFeedback(m, seqEmptyInput()).join(' ')).toContain('Met–Ala–Glu–Phe')
    expect(seqFeedback(m, { ...seqEmptyInput(), mark: 'm7', type: 'substitution', effect: 'missense' })).toEqual([])
  })
})

describe('editing transitions', () => {
  it('setCell pads, ignores out of range and returns the same object when nothing changes', () => {
    const a = seqSetCell(seqEmptyInput(), 2, 'A', 4)
    expect(a.cells).toEqual(['', '', 'A', ''])
    expect(seqSetCell(a, 2, 'A', 4)).toBe(a)
    expect(seqSetCell(a, 4, 'A', 4)).toBe(a)
    expect(seqSetCell(a, -1, 'A', 4)).toBe(a)
  })
  it('first empty and advance', () => {
    const a = seqSetCell(seqEmptyInput(), 0, 'A', 4)
    expect(seqFirstEmpty(a, 4)).toBe(1)
    expect(seqFirstEmpty(seqEmptyInput(), 0)).toBeNull()
    expect(seqAdvance(a, 0, 4)).toBe(1)
    expect(seqAdvance(seqSetCell(a, 1, 'T', 4), 0, 4)).toBe(2)
    expect(seqAdvance(a, 3, 4)).toBe(3)
  })
  it('key values per mode', () => {
    expect(seqKeyValue('complement', 'a')).toEqual({ value: 'A' })
    expect(seqKeyValue('complement', 'u')).toMatchObject({ message: expect.stringContaining('kein U') })
    expect(seqKeyValue('complement', 'x')).toMatchObject({ message: expect.any(String) })
    expect(seqKeyValue('complement', 'ArrowLeft')).toBeNull()
    expect(seqKeyValue('complement', '1')).toBeNull()
    expect(seqKeyValue('transcribe', 'U')).toEqual({ value: 'U' })
    expect(seqKeyValue('transcribe', 't')).toMatchObject({ message: expect.stringContaining('kein T') })
    expect(seqKeyValue('translate', 'm')).toEqual({ value: 'Met' })
    expect(seqKeyValue('translate', '*')).toEqual({ value: 'Stop' })
    expect(seqKeyValue('translate', 'b')).toMatchObject({ message: expect.any(String) })
    expect(seqKeyValue('mutate', 'a')).toBeNull()
  })
  it('toggles', () => {
    const a = seqToggleMark(seqEmptyInput(), 'm3')
    expect(a.mark).toBe('m3')
    expect(seqToggleMark(a, 'm3').mark).toBeNull()
    expect(seqPickType(seqEmptyInput(), 'deletion').type).toBe('deletion')
    expect(seqPickType(seqPickType(seqEmptyInput(), 'deletion'), 'deletion').type).toBeNull()
    expect(seqPickEffect(seqEmptyInput(), 'silent').effect).toBe('silent')
    expect(seqNormalize(undefined)).toEqual(seqEmptyInput())
  })
})

describe('summary and print', () => {
  it('summary: dash when untouched, groups of three, amino acids, mutation', () => {
    expect(seqSummary(seqEmptyInput())).toBe('—')
    expect(seqSummary({ ...seqEmptyInput(), cells: ['T', 'A', 'C', 'G', '', 'A'] })).toBe('TAC G_A')
    expect(seqSummary({ ...seqEmptyInput(), cells: ['Met', '', 'Stop'] }, { mode: 'translate' })).toBe('Met–––Stop')
    expect(seqSummary({ ...seqEmptyInput(), mark: 'm7', type: 'substitution', effect: 'silent' }, { mode: 'mutate' })).toBe('Markiert: Mutiert, Base 8 | Art: Substitution | Folge: stumm')
  })
  it('print: blank boxes and the code table, never the answer', () => {
    const c = seqPrintHtml({ mode: 'complement', sequence: 'ATGCCT' })
    expect(c).toContain('Gegenstrang')
    expect(c.match(/&nbsp;/g)).toHaveLength(6)
    const t = seqPrintHtml({ mode: 'translate', sequence: 'AUGGCUUAA' })
    expect(t).toContain('AUG Met')
    expect(t).toContain('Codetabelle')
    expect(t).not.toMatch(/<br><span[^>]*>(Met|Ala)/)
    const m = seqPrintHtml({ mode: 'mutate', sequence: 'AUGGCUGAA', mutated: 'AUGGCCGAA' })
    expect(m).toContain('Substitution')
    expect(m).toContain('Leserasterverschiebung')
  })
})
