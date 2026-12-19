import { describe, expect, it } from 'vitest'
import { SEQ_CODE } from './sequenceLogic'
import { SUN_C, SUN_RINGS, SUN_VIEW, sunPoint, sunSectors, sunTextBox } from './sequenceGeometry'

describe('code sun geometry', () => {
  const sectors = sunSectors('rna')
  it('has 4 + 16 + 64 + 64 sectors, 64 amino acid sectors with the standard code', () => {
    expect(sectors).toHaveLength(148)
    const aa = sectors.filter((s) => s.ring === 3)
    expect(aa).toHaveLength(64)
    for (const s of aa) expect(SEQ_CODE[s.codon], s.codon).toBe(s.text)
    expect(new Set(aa.map((s) => s.codon)).size).toBe(64)
    expect(sectors.filter((s) => s.ring === 0).map((s) => s.text)).toEqual(['U', 'C', 'A', 'G'])
    expect(sectors.filter((s) => s.ring === 1)).toHaveLength(16)
  })
  it('marks the start codon and the three stop codons', () => {
    expect(sectors.filter((s) => s.kind === 'start').map((s) => s.codon)).toEqual(['AUG'])
    expect(sectors.filter((s) => s.kind === 'stop').map((s) => s.codon).sort()).toEqual(['UAA', 'UAG', 'UGA'])
    expect(sectors.filter((s) => s.kind === 'stop').every((s) => s.text === 'Stop')).toBe(true)
  })
  it('DNA letters: T instead of U everywhere', () => {
    const dna = sunSectors('dna')
    expect(dna.some((s) => s.text === 'U' || s.codon.includes('U'))).toBe(false)
    expect(dna.filter((s) => s.kind === 'start').map((s) => s.codon)).toEqual(['ATG'])
  })
  it('every label fits in the viewBox and in its ring', () => {
    for (const s of sectors) {
      const { w, h } = sunTextBox(s)
      const half = Math.hypot(w / 2, h / 2)
      expect(s.x - half, s.codon + s.text).toBeGreaterThanOrEqual(0)
      expect(s.x + half).toBeLessThanOrEqual(SUN_VIEW)
      expect(s.y - half).toBeGreaterThanOrEqual(0)
      expect(s.y + half).toBeLessThanOrEqual(SUN_VIEW)
      const [r0, r1] = SUN_RINGS[s.ring]!
      // Radial text (amino acid ring): its length lies along the radius; base rings: horizontal letters, a single glyph.
      if (s.ring === 3) expect(w).toBeLessThanOrEqual(r1 - r0)
      else expect(Math.hypot(w, h) / 2).toBeLessThanOrEqual((r1 - r0) / 2 + 4)
    }
  })
  it('the rings stay inside the viewBox', () => {
    expect(SUN_RINGS[SUN_RINGS.length - 1]![1]).toBeLessThanOrEqual(SUN_C)
    const [x, y] = sunPoint(90, 100)
    expect(Math.round(x)).toBe(SUN_C + 100)
    expect(Math.round(y)).toBe(SUN_C)
  })
  it('amino acid text is never upside down', () => {
    for (const s of sectors.filter((x) => x.ring >= 2)) {
      const r = ((s.rotate % 360) + 360) % 360
      expect(r > 90 && r < 270).toBe(false)
    }
  })
})
