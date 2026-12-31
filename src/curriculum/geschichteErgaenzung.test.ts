/**
 * Guard fuer den versteckten Geschichte-Ergaenzungspool (`geschichteErgaenzung.ts`), echte Registry (ohne Mocks):
 * Registry-Aufbau und Freigabe-Stand. Die Inhalte je Gruppe pruefen die Tests der Gruppen-Dateien.
 * Sperr-Logik: geschichteErgSperre.test.ts.
 */
import { describe, expect, it } from 'vitest'
import {
  GESCHICHTE_ERG_GROUPS,
  GESCHICHTE_ERG_RELEASED_IDS,
  GESCHICHTE_ERG_TOPICS,
  isGeschichteErgSource,
  resolveGeschichteErgGenerate,
} from './geschichteErgaenzung'

describe('Geschichte-Ergaenzungspool: Registry', () => {
  it('Gruppen-Schluessel eindeutig, Themen = Summe der Gruppen', () => {
    const keys = GESCHICHTE_ERG_GROUPS.map((g) => g.key)
    expect(new Set(keys).size).toBe(keys.length)
    expect(GESCHICHTE_ERG_TOPICS).toHaveLength(GESCHICHTE_ERG_GROUPS.reduce((n, g) => n + g.topics.length, 0))
  })

  it('IDs eindeutig mit Praefix ge-erg-, gueltiges level, Titel und Generator', () => {
    const seen = new Set<string>()
    for (const t of GESCHICHTE_ERG_TOPICS) {
      expect(t.id, t.id).toMatch(/^ge-erg-[a-z0-9]+(-[a-z0-9]+)*$/)
      expect(seen.has(t.id), `${t.id} doppelt`).toBe(false)
      seen.add(t.id)
      expect(['hs', 'rs', 'gym', 'ost']).toContain(t.level)
      expect(t.title.trim(), t.id).not.toBe('')
      expect(resolveGeschichteErgGenerate(t.id), t.id).toBe(t.generate)
    }
  })

  it('alle 65 Themen freigegeben (Nutzer, 31.12.2026); Quellpraefix geschichte-erg', () => {
    expect(GESCHICHTE_ERG_TOPICS).toHaveLength(65)
    expect([...GESCHICHTE_ERG_RELEASED_IDS].sort()).toEqual(GESCHICHTE_ERG_TOPICS.map((t) => t.id).sort())
    expect(isGeschichteErgSource('geschichte-erg:ge-erg-x')).toBe(true)
    expect(isGeschichteErgSource('geschichte-klasse-5:ge-k5-lb1-quellen')).toBe(false)
  })
})
