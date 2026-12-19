/**
 * Biologie: `X__neu`-Banken sind seit dem Merge (Freigabe durch den Nutzer, 17.12.2026) im Parent X gemischt
 * (Vorbild: physikMerge.test.ts). Geprüft wird: keine `__neu`-Themen in der Gliederung, Rundenlänge, keine
 * Dubletten je Runde, Anteil alt/neu (kleinere Seite >= 25 % einer 10er-Runde, soweit der Pool es hergibt),
 * Legacy-IDs lösen auf den Parent auf.
 */
import { describe, expect, it } from 'vitest'
import { createRng } from '../lib/rng'
import {
  biologieBlendSourcesOf,
  BIOLOGIE_NEU_BLEND_OVERRIDES,
  listBiologieMergedIds,
  resolveBiologieGenerate,
} from './biologieGenerators'
import { buildGymSachsenBiologiePack } from './biologieGymPack'
import { BIOLOGIE_NEU_COPY_IDS, BIOLOGIE_NEU_MERGED_PARENT_IDS } from './biologieNeuTopics'
import { hydratePackGrades } from './hydrate'
import { findTopicWithLegacy, legacyNeuIdToParent, normalizeLegacyTopicIds } from './mergeNeu'
import { buildUniqueTaskRound, taskContentIds } from './uniqueRound'
import type { Task } from './types'

const SEEDS = Array.from({ length: 30 }, (_, i) => i + 1)
const POOL_SEEDS = 800
const MIN_SHARE = 0.25

/** Dokumentierte Pool-Ausnahme: Merge-Themen, deren Unique-Pool < 10 ist (keine bekannt; Runden bleiben voll). */
const SHORT_ROUND_ALLOWED = new Set<string>()

const keyOf = (t: Task): string => {
  const d = t.dedupeKey?.trim()
  return d ? `d:${d}` : `f:${taskContentIds(t).join('|')}`
}

function poolKeys(gen: (rng: ReturnType<typeof createRng>) => Task): Set<string> {
  const s = new Set<string>()
  for (let i = 1; i <= POOL_SEEDS; i++) s.add(keyOf(gen(createRng(i))))
  return s
}

const allTopics = () => buildGymSachsenBiologiePack().official.flatMap((g) => g.areas.flatMap((a) => a.topics))

describe('Biologie Merge: Gliederung und Legacy-IDs', () => {
  it('kein __neu-Thema in irgendeiner Biologie-Klassenstufe', () => {
    for (const g of buildGymSachsenBiologiePack().official) {
      const ids = g.areas.flatMap((a) => a.topics.map((t) => t.id))
      expect(ids.filter((id) => id.includes('__neu')), g.id).toEqual([])
    }
  })

  it('139 Themen mischen Parent und frühere __neu-Bank; Gewichte nur für bekannte Themen', () => {
    const merged = listBiologieMergedIds()
    expect(merged).toHaveLength(139)
    expect(merged.length).toBe(BIOLOGIE_NEU_COPY_IDS.length)
    expect([...merged].sort()).toEqual([...BIOLOGIE_NEU_MERGED_PARENT_IDS].sort())
    const packIds = new Set(allTopics().map((t) => t.id))
    for (const id of merged) expect(packIds.has(id), id).toBe(true)
    for (const id of Object.keys(BIOLOGIE_NEU_BLEND_OVERRIDES)) {
      expect(merged.includes(id), `Gewicht für unbekanntes Thema ${id}`).toBe(true)
    }
  })

  it('alte X__neu-IDs lösen auf X auf (findTopicWithLegacy, resolveBiologieGenerate, normalizeLegacyTopicIds)', async () => {
    const grades = await hydratePackGrades(buildGymSachsenBiologiePack())
    const k5 = grades.find((g) => g.id === 'biologie-klasse-5')!
    for (const id of listBiologieMergedIds().filter((x) => x.startsWith('bi-k5-'))) {
      const hit = findTopicWithLegacy(k5.areas, `${id}__neu`)
      expect(hit?.topic.id, id).toBe(id)
      expect(legacyNeuIdToParent(`${id}__neu`)).toBe(id)
    }
    for (const id of listBiologieMergedIds()) {
      expect(resolveBiologieGenerate(`${id}__neu`), id).toBe(resolveBiologieGenerate(id))
    }
    expect(
      normalizeLegacyTopicIds(['bi-k5-lb1-merkmale__neu', 'bi-k5-lb1-merkmale', 'bi-k8-lb1-sinne__neu']),
    ).toEqual(['bi-k5-lb1-merkmale', 'bi-k8-lb1-sinne'])
  }, 60000)

  it('alle Themen K5–LK12 hydratisiert: freigegeben, ohne Neu-Badge, nicht outlineOnly', async () => {
    const grades = await hydratePackGrades(buildGymSachsenBiologiePack())
    const topics = grades.flatMap((g) => g.areas.flatMap((a) => a.topics))
    expect(topics).toHaveLength(340)
    for (const t of topics) {
      expect(t.released, t.id).toBe(true)
      expect(t.neu, t.id).toBeFalsy()
      expect(t.outlineOnly, t.id).toBeFalsy()
    }
  }, 60000)
})

describe('Biologie Merge: Runden über 30 Seeds', () => {
  const ids = listBiologieMergedIds()

  it('Rundenlänge 10, keine doppelte contentId/dedupeKey je Runde', () => {
    for (const id of ids) {
      const gen = resolveBiologieGenerate(id)!
      for (const seed of SEEDS) {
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
  }, 120000)

  it('alt und neu haben im Schnitt je >= 25 % einer 10er-Runde (Grenze: Pool/10 bei sehr kleinem Pool)', () => {
    const failures: string[] = []
    for (const id of ids) {
      const src = biologieBlendSourcesOf(id)!
      const oldKeys = poolKeys(src.old)
      const neuKeys = poolKeys(src.neu)
      const gen = resolveBiologieGenerate(id)!
      let nOld = 0
      let nNeu = 0
      let total = 0
      for (const seed of SEEDS) {
        for (const t of buildUniqueTaskRound(gen, createRng(seed), 10)) {
          total++
          const k = keyOf(t)
          if (oldKeys.has(k)) nOld++
          else if (neuKeys.has(k)) nNeu++
        }
      }
      // Ein Pool mit nur n Aufgaben kann höchstens n/10 einer Runde stellen.
      const minOld = Math.min(MIN_SHARE, oldKeys.size / 10) - 0.005
      const minNeu = Math.min(MIN_SHARE, neuKeys.size / 10) - 0.005
      const shareOld = nOld / total
      const shareNeu = nNeu / total
      if (shareOld < minOld || shareNeu < minNeu) {
        failures.push(`${id}: alt ${shareOld.toFixed(2)} / neu ${shareNeu.toFixed(2)} (Pool ${oldKeys.size}:${neuKeys.size})`)
      }
    }
    expect(failures).toEqual([])
  }, 300000)

  it('keine Dubletten alt <-> neu: kein gemeinsamer dedupeKey / normalisierter Fragestamm', () => {
    const report: string[] = []
    for (const id of ids) {
      const src = biologieBlendSourcesOf(id)!
      const idsOf = (g: (r: ReturnType<typeof createRng>) => Task) => {
        const s = new Set<string>()
        for (let i = 1; i <= POOL_SEEDS; i++) {
          for (const c of taskContentIds(g(createRng(i)))) {
            // Generische Mehrfachauswahl-Fragen („Welche Aussagen zu … stimmen?“) mit je anderen Aussagen
            // in alt und neu sind keine Dubletten; die Runde blockt denselben Stamm ohnehin.
            if (/^stem:welche aussagen/.test(c)) continue
            if (/^(stem|dedupe):/.test(c)) s.add(c)
          }
        }
        return s
      }
      const a = idsOf(src.old)
      const b = idsOf(src.neu)
      const both = [...a].filter((x) => b.has(x))
      if (both.length) report.push(`${id}: ${both.slice(0, 2).join(' | ')}`)
    }
    expect(report).toEqual([])
  }, 300000)
})
