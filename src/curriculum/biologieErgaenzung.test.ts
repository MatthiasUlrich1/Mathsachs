/**
 * Guard fuer den versteckten Biologie-Ergaenzungspool (`biologieErgaenzung.ts`), echte Registry (ohne Mocks):
 * Registry, Qualitaet je Thema (bioNeuQualityIssues, 400 Seeds), dedupeKey-Praefix `bio:erg:`, Abdeckung laut
 * Katalog `docs/lehrplan-mapping/biologie-ergaenzung-katalog.md` (Abschnitt C). Sperr-Logik: biologieErgSperre.test.ts.
 */
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { createRng } from '../lib/rng'
import {
  isBiologieErgSource,
  BIOLOGIE_ERG_GROUPS,
  BIOLOGIE_ERG_RELEASED_IDS,
  BIOLOGIE_ERG_TOPICS,
  resolveBiologieErgGenerate,
} from './biologieErgaenzung'
import { biologieSourceTopicId, BIOLOGIE_LEHRPLAN_PACK_BUILDERS, BIOLOGIE_PACK_TOPIC_MAPPINGS } from './biologieLehrplanPacks'
import { bioNeuQualityIssues } from './biologieNeuQualityCheck'

interface CatalogEntry {
  id: string
  level: string
  group: string
  targets: { packId: string; topicId: string }[]
}

function readCatalog(): CatalogEntry[] {
  const md = readFileSync(join(process.cwd(), 'docs/lehrplan-mapping/biologie-ergaenzung-katalog.md'), 'utf8')
  const start = md.indexOf('```json', md.indexOf('## C. Maschinenlesbare')) + 7
  return JSON.parse(md.slice(start, md.indexOf('```', start))) as CatalogEntry[]
}

describe('Biologie-Ergaenzungspool: Registry', () => {
  it('sechs Gruppen in fester Reihenfolge, 86 Themen', () => {
    expect(BIOLOGIE_ERG_GROUPS.map((g) => g.key)).toEqual(['tiere', 'pflanzen', 'zellegenetik', 'mensch', 'oekoevo', 'qp'])
    expect(BIOLOGIE_ERG_TOPICS).toHaveLength(86)
  })

  it('IDs eindeutig mit Praefix bio-erg-, gueltiges level, Titel und Generator vorhanden', () => {
    const seen = new Set<string>()
    for (const g of BIOLOGIE_ERG_GROUPS)
      for (const t of g.topics) {
        expect(t.id, t.id).toMatch(/^bio-erg-[a-z0-9]+(-[a-z0-9]+)*$/)
        expect(seen.has(t.id), `${t.id} doppelt`).toBe(false)
        seen.add(t.id)
        expect(['hs', 'rs', 'gym', 'ost']).toContain(t.level)
        expect(t.title.trim(), t.id).not.toBe('')
        expect(resolveBiologieErgGenerate(t.id), t.id).toBe(t.generate)
      }
    expect(seen.size).toBe(BIOLOGIE_ERG_TOPICS.length)
  })

  it('Freigabe-Set enthaelt nur bekannte IDs; alle 86 Themen freigegeben (19.12.2026)', () => {
    expect(BIOLOGIE_ERG_RELEASED_IDS.size).toBe(86)
    for (const t of BIOLOGIE_ERG_TOPICS) expect(BIOLOGIE_ERG_RELEASED_IDS.has(t.id), t.id).toBe(true)
    for (const id of BIOLOGIE_ERG_RELEASED_IDS) expect(resolveBiologieErgGenerate(id), id).toBeTypeOf('function')
  })
})

describe('Biologie-Ergaenzungspool: Katalog und Packs', () => {
  const catalog = readCatalog()
  const packTopicIds = new Map<string, Set<string>>()
  for (const b of BIOLOGIE_LEHRPLAN_PACK_BUILDERS)
    packTopicIds.set(b.id, new Set(b.build().official.flatMap((g) => g.areas.flatMap((a) => a.topics.map((t) => t.id)))))

  it('jedes Katalog-Thema existiert im Pool (Titel/level/Gruppe stimmen) und umgekehrt', () => {
    expect(catalog.map((c) => c.id).sort()).toEqual(BIOLOGIE_ERG_TOPICS.map((t) => t.id).sort())
    for (const c of catalog) {
      const g = BIOLOGIE_ERG_GROUPS.find((x) => x.key === c.group)!
      const t = g.topics.find((x) => x.id === c.id)
      expect(t, `${c.id} in Gruppe ${c.group}`).toBeDefined()
      expect(t!.level, c.id).toBe(c.level)
    }
  })

  it('jedes Katalog-Thema ist mindestens einmal in einem Pack referenziert, genau an den Katalog-Zielen', () => {
    const expected = new Set<string>()
    for (const c of catalog) for (const tg of c.targets) expected.add(`${tg.topicId}|biologie-erg:${c.id}`)
    const actual = new Set<string>()
    for (const [topicId, m] of Object.entries(BIOLOGIE_PACK_TOPIC_MAPPINGS))
      for (const s of m.sources.filter(isBiologieErgSource)) actual.add(`${topicId}|${s}`)
    expect([...expected].filter((x) => !actual.has(x))).toEqual([])
    expect([...actual].filter((x) => !expected.has(x))).toEqual([])
    for (const c of catalog) expect(c.targets.length, c.id).toBeGreaterThan(0)
  })

  it('alle 125 Platzhalter sind belegt; Zielthemen liegen in den Katalog-Packs', () => {
    const targets = new Map<string, Set<string>>()
    for (const c of catalog)
      for (const tg of c.targets) {
        expect(packTopicIds.get(tg.packId)?.has(tg.topicId), `${tg.packId}:${tg.topicId}`).toBe(true)
        ;(targets.get(tg.packId) ?? targets.set(tg.packId, new Set()).get(tg.packId)!).add(tg.topicId)
      }
    expect([...targets.values()].reduce((n, s) => n + s.size, 0)).toBe(125)
  })

  it('jedes Erg-Thema hoechstens einmal je Pack, alle Erg-Quellen loesen auf', () => {
    for (const [packId, ids] of packTopicIds) {
      const seen = new Set<string>()
      for (const id of ids)
        for (const s of BIOLOGIE_PACK_TOPIC_MAPPINGS[id]!.sources.filter(isBiologieErgSource)) {
          expect(resolveBiologieErgGenerate(biologieSourceTopicId(s)), `${packId}: ${s}`).toBeTypeOf('function')
          expect(seen.has(s), `${packId}: ${s} doppelt`).toBe(false)
          seen.add(s)
        }
    }
  })
})

describe.each(BIOLOGIE_ERG_TOPICS.map((t) => [t.id, t] as const))('Biologie-Ergaenzung Qualitaet %s', (id, topic) => {
  it('besteht bioNeuQualityIssues (400 Seeds, Runden zu 10)', () => {
    expect(bioNeuQualityIssues(id, topic.generate, topic.generate)).toEqual([])
  }, 60000)

  it('jeder dedupeKey hat das Praefix bio:erg:<slug>:', () => {
    const slug = id.replace(/^bio-erg-/, '')
    for (let s = 1; s <= 400; s++) {
      const key = topic.generate(createRng(s)).dedupeKey
      expect(key?.startsWith(`bio:erg:${slug}:`), `${id}: dedupeKey ${key}`).toBe(true)
    }
  })
})
