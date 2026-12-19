/**
 * Qualitätstest Biologie-Ergänzungspool, Gruppe ZelleGenetik (16 Themen):
 * 400 Seeds, Identitäten, MC/Rechen-Anteile, Runden zu 10 ohne Wiederholung, Fachwissen.
 */
import { describe, expect, it } from 'vitest'
import { createRng } from '../lib/rng'
import { BIOLOGIE_ERG_ZELLEGENETIK_TOPICS } from './biologieErgZelleGenetik'
import { bioNeuQualityIssues } from './biologieNeuQualityCheck'

describe('Biologie Erg zellegenetik', () => {
  it('16 Themen mit eindeutigen IDs und Niveau', () => {
    expect(BIOLOGIE_ERG_ZELLEGENETIK_TOPICS).toHaveLength(16)
    const ids = BIOLOGIE_ERG_ZELLEGENETIK_TOPICS.map((t) => t.id)
    expect(new Set(ids).size).toBe(16)
    for (const t of BIOLOGIE_ERG_ZELLEGENETIK_TOPICS) {
      expect(t.id.startsWith('bio-erg-')).toBe(true)
      expect(['hs', 'rs', 'gym']).toContain(t.level)
    }
  })

  for (const topic of BIOLOGIE_ERG_ZELLEGENETIK_TOPICS) {
    describe(topic.id, () => {
      it('besteht bioNeuQualityIssues (400 Seeds, 8 Runden zu 10)', () => {
        expect(bioNeuQualityIssues(topic.id, topic.generate, topic.generate)).toEqual([])
      }, 120000)

      it('dedupeKey mit Präfix bio:erg:<slug>:', () => {
        const slug = topic.id.replace(/^bio-erg-/, '')
        for (let seed = 1; seed <= 400; seed++) {
          const key = topic.generate(createRng(seed)).dedupeKey ?? ''
          expect(key.startsWith(`bio:erg:${slug}:`), `${topic.id}: ${key}`).toBe(true)
        }
      })
    })
  }
})
