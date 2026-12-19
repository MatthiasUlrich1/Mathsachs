import { describe, expect, it } from 'vitest'
import { createRng } from '../lib/rng'
import { BIOLOGIE_ERG_QP_TOPICS } from './biologieErgQp'
import { bioNeuQualityIssues } from './biologieNeuQualityCheck'

describe('Biologie-Ergänzungspool Gruppe qp', () => {
  it('enthält die 16 Themen des Katalogs mit eindeutigen IDs', () => {
    expect(BIOLOGIE_ERG_QP_TOPICS).toHaveLength(16)
    expect(new Set(BIOLOGIE_ERG_QP_TOPICS.map((t) => t.id)).size).toBe(16)
    for (const t of BIOLOGIE_ERG_QP_TOPICS) {
      expect(t.id.startsWith('bio-erg-qp-')).toBe(true)
      expect(t.level).toBe('ost')
    }
  })

  describe.each(BIOLOGIE_ERG_QP_TOPICS.map((t) => [t.id, t] as const))('%s', (_id, topic) => {
    it('besteht die Qualitätsprüfung (400 Seeds, 8 Runden à 10)', () => {
      expect(bioNeuQualityIssues(topic.id, topic.generate, topic.generate)).toEqual([])
    })

    it('nutzt dedupeKey-Präfix bio:erg:<slug>:', () => {
      const slug = topic.id.replace(/^bio-erg-/, '')
      for (let s = 1; s <= 400; s++) {
        const t = topic.generate(createRng(s))
        expect(t.dedupeKey?.startsWith(`bio:erg:${slug}:`)).toBe(true)
      }
    })
  })
})
