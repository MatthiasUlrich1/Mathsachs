import { describe, expect, it } from 'vitest'
import { BIOLOGIE_ERG_MENSCH_TOPICS } from './biologieErgMensch'
import { bioNeuQualityIssues } from './biologieNeuQualityCheck'
import { createRng } from '../lib/rng'

describe('Biologie-Ergänzungspool Gruppe Mensch', () => {
  it('enthält die 12 katalogisierten Themen', () => {
    expect(BIOLOGIE_ERG_MENSCH_TOPICS).toHaveLength(12)
    expect(new Set(BIOLOGIE_ERG_MENSCH_TOPICS.map((t) => t.id)).size).toBe(12)
  })

  for (const topic of BIOLOGIE_ERG_MENSCH_TOPICS) {
    it(`${topic.id}: Qualitätsprüfung (400 Seeds, 8 Runden à 10)`, () => {
      expect(bioNeuQualityIssues(topic.id, topic.generate, topic.generate)).toEqual([])
    })

    it(`${topic.id}: dedupeKey-Präfix bio:erg:`, () => {
      const slug = topic.id.replace(/^bio-erg-/, '')
      for (let seed = 1; seed <= 400; seed++) {
        const t = topic.generate(createRng(seed))
        expect(t.dedupeKey?.startsWith(`bio:erg:${slug}:`)).toBe(true)
      }
    })
  }
})
