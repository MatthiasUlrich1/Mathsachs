/** Qualitätstest Biologie-Ergänzungspool, Gruppe Pflanzen (400 Seeds, 8 Runden zu 10 ohne Wiederholung). */
import { describe, expect, it } from 'vitest'
import { createRng } from '../lib/rng'
import { BIOLOGIE_ERG_PFLANZEN_TOPICS } from './biologieErgPflanzen'
import { bioNeuQualityIssues } from './biologieNeuQualityCheck'

describe('Biologie Ergänzungspool: Pflanzen', () => {
  it('13 Themen mit eindeutigen IDs', () => {
    expect(BIOLOGIE_ERG_PFLANZEN_TOPICS).toHaveLength(13)
    expect(new Set(BIOLOGIE_ERG_PFLANZEN_TOPICS.map((t) => t.id)).size).toBe(13)
  })
  for (const t of BIOLOGIE_ERG_PFLANZEN_TOPICS) {
    it(`${t.id}: Qualität`, () => {
      expect(bioNeuQualityIssues(t.id, t.generate, t.generate)).toEqual([])
    })
    it(`${t.id}: dedupeKey-Präfix bio:erg:${t.id.slice(8)}:`, () => {
      const prefix = `bio:erg:${t.id.slice('bio-erg-'.length)}:`
      for (let s = 1; s <= 400; s++) {
        expect(t.generate(createRng(s)).dedupeKey?.startsWith(prefix)).toBe(true)
      }
    })
  }
})
