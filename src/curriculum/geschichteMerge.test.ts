/**
 * Geschichte: `X__neu`-Banken sind seit dem Merge (Freigabe durch den Nutzer, 30.12.2026) im Parent X gemischt
 * (Vorbild: biologieMerge.test.ts). Geprüft wird: keine `__neu`-Themen in der Gliederung, Legacy-IDs,
 * Freigabe aller Themen, Rundenlänge und keine Dubletten je Runde. Anteil alt/neu:
 * geschichteMergeShares.test.ts; Dubletten alt<->neu: geschichteMergeDuplicates.test.ts.
 */
import { describe, expect, it } from 'vitest'
import { createRng } from '../lib/rng'
import {
  GESCHICHTE_NEU_BLEND_OVERRIDES,
  listGeschichteMergedIds,
  resolveGeschichteGenerate,
} from './geschichteGenerators'
import { buildGymSachsenGeschichtePack } from './geschichteGymPack'
import { MERGE_SEEDS } from './geschichteMergeHelpers'
import { GESCHICHTE_NEU_COPY_IDS, GESCHICHTE_NEU_MERGED_PARENT_IDS } from './geschichteNeuTopics'
import { hydratePackGrades } from './hydrate'
import { findTopicWithLegacy, legacyNeuIdToParent, normalizeLegacyTopicIds } from './mergeNeu'
import { buildUniqueTaskRound, taskContentIds } from './uniqueRound'

/** Dokumentierte Pool-Ausnahme: Merge-Themen, deren Unique-Pool < 10 ist (keine bekannt; Runden bleiben voll). */
const SHORT_ROUND_ALLOWED = new Set<string>()

const allTopics = () => buildGymSachsenGeschichtePack().official.flatMap((g) => g.areas.flatMap((a) => a.topics))

describe('Geschichte Merge: Gliederung und Legacy-IDs', () => {
  it('kein __neu-Thema in irgendeiner Geschichte-Klassenstufe', () => {
    for (const g of buildGymSachsenGeschichtePack().official) {
      const ids = g.areas.flatMap((a) => a.topics.map((t) => t.id))
      expect(ids.filter((id) => id.includes('__neu')), g.id).toEqual([])
    }
  })

  it('155 Themen mischen Parent und frühere __neu-Bank; Gewichte nur für bekannte Themen', () => {
    const merged = listGeschichteMergedIds()
    expect(merged).toHaveLength(155)
    expect(merged.length).toBe(GESCHICHTE_NEU_COPY_IDS.length)
    expect([...merged].sort()).toEqual([...GESCHICHTE_NEU_MERGED_PARENT_IDS].sort())
    const packIds = new Set(allTopics().map((t) => t.id))
    for (const id of merged) expect(packIds.has(id), id).toBe(true)
    for (const id of Object.keys(GESCHICHTE_NEU_BLEND_OVERRIDES)) {
      expect(merged.includes(id), `Gewicht für unbekanntes Thema ${id}`).toBe(true)
    }
  })

  it('alte X__neu-IDs lösen auf X auf (findTopicWithLegacy, resolveGeschichteGenerate, normalizeLegacyTopicIds)', async () => {
    const grades = await hydratePackGrades(buildGymSachsenGeschichtePack())
    for (const id of listGeschichteMergedIds()) {
      const hit = grades.map((g) => findTopicWithLegacy(g.areas, `${id}__neu`)).find(Boolean)
      expect(hit?.topic.id, id).toBe(id)
      expect(legacyNeuIdToParent(`${id}__neu`)).toBe(id)
      expect(resolveGeschichteGenerate(`${id}__neu`), id).toBe(resolveGeschichteGenerate(id))
      // Hydration (App) und Resolver liefern dieselbe Mischung.
      for (const seed of MERGE_SEEDS.slice(0, 6)) {
        expect(hit!.topic.generate(createRng(seed)).question, `${id} seed ${seed}`).toBe(
          resolveGeschichteGenerate(id)!(createRng(seed)).question,
        )
      }
    }
    expect(
      normalizeLegacyTopicIds(['ge-k5-lb1-quellen__neu', 'ge-k5-lb1-quellen', 'ge-k6-lb2-mittelalter__neu']),
    ).toEqual(['ge-k5-lb1-quellen', 'ge-k6-lb2-mittelalter'])
  }, 60000)

  it('alle Themen K5–LK12 hydratisiert: freigegeben, ohne Neu-Badge, nicht outlineOnly', async () => {
    const grades = await hydratePackGrades(buildGymSachsenGeschichtePack())
    const topics = grades.flatMap((g) => g.areas.flatMap((a) => a.topics))
    expect(topics).toHaveLength(328)
    for (const t of topics) {
      expect(t.released, t.id).toBe(true)
      expect(t.neu, t.id).toBeFalsy()
      expect(t.outlineOnly, t.id).toBeFalsy()
    }
  }, 60000)
})

describe('Geschichte Merge: Runden über 30 Seeds', () => {
  it('Rundenlänge 10, keine doppelte contentId/dedupeKey je Runde', () => {
    for (const id of listGeschichteMergedIds()) {
      const gen = resolveGeschichteGenerate(id)!
      for (const seed of MERGE_SEEDS) {
        const round = buildUniqueTaskRound(gen, createRng(seed), 10)
        if (!SHORT_ROUND_ALLOWED.has(id)) expect(round.length, `${id} seed ${seed}`).toBe(10)
        const seen = new Set<string>()
        for (const t of round) {
          for (const cid of taskContentIds(t)) {
            expect(seen.has(cid), `${id} seed ${seed}: doppelte Identität ${cid}`).toBe(false)
          }
          for (const cid of taskContentIds(t)) seen.add(cid)
        }
      }
    }
  }, 300000)
})
