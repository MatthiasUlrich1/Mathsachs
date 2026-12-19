/**
 * Qualitätsprüfung Biologie-Ergänzungspool, Gruppe oekoevo: je Thema bioNeuQualityIssues über 400 Seeds mit den
 * Standardwerten (>= 13 Identitäten, MC <= 35 %, Rechnen <= 50 %, 8 Runden zu 10 ohne Wiederholung, Fachwissen >= 2 Sätze).
 */
import { describe, expect, it } from 'vitest'
import { createRng } from '../lib/rng'
import { BIOLOGIE_ERG_OEKOEVO_TOPICS } from './biologieErgOekoEvo'
import { bioNeuQualityIssues } from './biologieNeuQualityCheck'

describe('Biologie-Ergänzungspool Gruppe oekoevo', () => {
  it('hat 14 Themen mit eindeutigen IDs und gültigem Niveau', () => {
    expect(BIOLOGIE_ERG_OEKOEVO_TOPICS).toHaveLength(14)
    const ids = BIOLOGIE_ERG_OEKOEVO_TOPICS.map((t) => t.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const t of BIOLOGIE_ERG_OEKOEVO_TOPICS) {
      expect(t.id).toMatch(/^bio-erg-[a-z0-9-]+$/)
      expect(['hs', 'rs', 'gym', 'ost']).toContain(t.level)
      expect(t.title.trim()).not.toBe('')
    }
  })

  for (const t of BIOLOGIE_ERG_OEKOEVO_TOPICS) {
    it(`${t.id}: Qualitätsregeln und dedupeKey bio:erg:${t.id.replace('bio-erg-', '')}:`, () => {
      const issues = bioNeuQualityIssues(t.id, t.generate, t.generate)
      expect(issues).toEqual([])
      const prefix = `bio:erg:${t.id.replace('bio-erg-', '')}:`
      for (let seed = 1; seed <= 400; seed++) {
        const task = t.generate(createRng(seed))
        expect(task.dedupeKey?.startsWith(prefix), `${task.dedupeKey}`).toBe(true)
      }
    }, 120000)
  }
})
