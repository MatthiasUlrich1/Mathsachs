/**
 * Guard fuer den versteckten Physik-Ergaenzungspool (`physikErgaenzung.ts`), echte Registry (ohne Mocks).
 * Solange die Gruppen-Dateien leer sind, laufen nur die Registry-Pruefungen; sobald Inhalte existieren,
 * gelten fuer jedes Thema die Qualitaetsregeln (siehe physikErgChecks.ts). Die Sperr-Logik mit Fixtures
 * steht in physikErgSperre.test.ts.
 */
import { describe, expect, it } from 'vitest'
import { describeErgTopicQuality } from './physikErgChecks'
import { PHYSIK_ERG_GROUPS, PHYSIK_ERG_RELEASED_IDS, PHYSIK_ERG_TOPICS, resolvePhysikErgGenerate } from './physikErgaenzung'

describe('Physik-Ergaenzungspool: Registry', () => {
  it('elf Gruppen in fester Reihenfolge', () => {
    expect(PHYSIK_ERG_GROUPS.map((g) => g.key)).toEqual(['mech', 'elek', 'waerme', 'optik', 'schall', 'strahl', 'wahl', 'energie', 'ost10', 'ostmw', 'ostem'])
  })

  it('IDs eindeutig, mit Gruppen-Praefix, gueltiges level, Titel und Generator vorhanden', () => {
    const seen = new Set<string>()
    for (const g of PHYSIK_ERG_GROUPS)
      for (const t of g.topics) {
        expect(t.id.startsWith(`ph-erg-${g.key}-`), `${t.id}: Praefix ph-erg-${g.key}-`).toBe(true)
        expect(t.id, t.id).toMatch(/^ph-erg-[a-z0-9]+-[a-z0-9-]+$/)
        expect(seen.has(t.id), `${t.id} doppelt`).toBe(false)
        seen.add(t.id)
        expect(['hs', 'rs', 'gym', 'ost']).toContain(t.level)
        expect(t.title.trim(), t.id).not.toBe('')
        expect(resolvePhysikErgGenerate(t.id), t.id).toBe(t.generate)
      }
    expect(seen.size).toBe(PHYSIK_ERG_TOPICS.length)
  })

  it('Freigabe-Set enthaelt nur bekannte IDs (Nutzer-Freigabe)', () => {
    for (const id of PHYSIK_ERG_RELEASED_IDS) expect(resolvePhysikErgGenerate(id), id).toBeTypeOf('function')
  })
})

describeErgTopicQuality(PHYSIK_ERG_TOPICS)
