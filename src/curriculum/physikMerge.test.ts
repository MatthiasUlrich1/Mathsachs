/**
 * Physik K6/K7: `X__neu`-Banken sind seit dem Merge (Freigabe durch den Nutzer, 03.12.2026) im Parent X gemischt.
 * Geprüft wird: keine `__neu`-Themen in der Gliederung, Rundenlänge, keine Dubletten je Runde, Anteil
 * alt/neu je >= 20 %, Legacy-IDs lösen auf den Parent auf.
 */
import { describe, expect, it } from 'vitest'
import { createRng } from '../lib/rng'
import { findTopicWithLegacy, legacyNeuIdToParent, normalizeLegacyTopicIds } from './mergeNeu'
import {
  listPhysikMergedIds,
  physikBlendSourcesOf,
  PHYSIK_NEU_BLEND_OVERRIDES,
  resolvePhysikGenerate,
} from './physikGenerators'
import { buildGymSachsenPhysikPack } from './physikGymPack'
import { hydratePackGrades } from './hydrate'
import { buildUniqueTaskRound, taskContentIds } from './uniqueRound'
import type { Task } from './types'

const SEEDS = Array.from({ length: 30 }, (_, i) => i + 1)
const POOL_SEEDS = 800

/** Dokumentierte Pool-Ausnahme: Merge-Themen, deren Unique-Pool < 10 ist (keine bekannt). */
const SHORT_ROUND_ALLOWED = new Set<string>()

/** K6/K7 ohne handgeschriebenen Parent (Fabrik-Fallback als „alter“ Teil des Mixes). */
const FACTORY_FALLBACK_IDS = ['ph-k6-lb2-volumen', 'ph-k6-lb2-dichtestoffe', 'ph-k7-lb1-feder']

const keyOf = (t: Task): string => {
  const d = t.dedupeKey?.trim()
  return d ? `d:${d}` : `f:${taskContentIds(t).join('|')}`
}

function poolKeys(gen: (rng: ReturnType<typeof createRng>) => Task): Set<string> {
  const s = new Set<string>()
  for (let i = 1; i <= POOL_SEEDS; i++) s.add(keyOf(gen(createRng(i))))
  return s
}

const grades67 = () =>
  buildGymSachsenPhysikPack().official.filter((g) => g.id === 'physik-klasse-6' || g.id === 'physik-klasse-7')

describe('Physik K6/K7 Merge: Gliederung und Legacy-IDs', () => {
  it('kein __neu-Thema in irgendeiner Physik-Klassenstufe', () => {
    for (const g of buildGymSachsenPhysikPack().official) {
      const ids = g.areas.flatMap((a) => a.topics.map((t) => t.id))
      expect(ids.filter((id) => id.includes('__neu')), g.id).toEqual([])
    }
  })

  it('63 Themen mischen Parent und frühere __neu-Bank (3 davon mit Fabrik-Fallback als „alt“)', () => {
    const merged = listPhysikMergedIds()
    expect(merged).toHaveLength(63)
    const factory = merged.filter((id) => physikBlendSourcesOf(id)!.oldIsFactoryFallback).sort()
    expect(factory).toEqual([...FACTORY_FALLBACK_IDS].sort())
    const packIds = new Set(grades67().flatMap((g) => g.areas.flatMap((a) => a.topics.map((t) => t.id))))
    for (const id of merged) expect(packIds.has(id), id).toBe(true)
    for (const id of Object.keys(PHYSIK_NEU_BLEND_OVERRIDES)) {
      expect(merged.includes(id), `Gewicht für unbekanntes Thema ${id}`).toBe(true)
    }
  })

  it('alte X__neu-IDs lösen auf X auf (findTopicWithLegacy, resolvePhysikGenerate, normalizeLegacyTopicIds)', async () => {
    const grades = await hydratePackGrades(buildGymSachsenPhysikPack())
    const k6 = grades.find((g) => g.id === 'physik-klasse-6')!
    for (const id of listPhysikMergedIds().filter((x) => x.startsWith('ph-k6-'))) {
      const hit = findTopicWithLegacy(k6.areas, `${id}__neu`)
      expect(hit?.topic.id, id).toBe(id)
      expect(legacyNeuIdToParent(`${id}__neu`)).toBe(id)
      expect(resolvePhysikGenerate(`${id}__neu`), id).toBe(resolvePhysikGenerate(id))
    }
    expect(normalizeLegacyTopicIds(['ph-k6-lb1-spiegel__neu', 'ph-k6-lb1-spiegel', 'ph-k7-lb2-ohm__neu'])).toEqual([
      'ph-k6-lb1-spiegel',
      'ph-k7-lb2-ohm',
    ])
  }, 30000)
})

describe('Physik K6/K7 Merge: Runden über 30 Seeds', () => {
  const ids = listPhysikMergedIds()

  it('Rundenlänge 10, keine doppelte contentId/dedupeKey je Runde', () => {
    for (const id of ids) {
      const gen = resolvePhysikGenerate(id)!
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
  })

  it('alt und neu haben im Schnitt je >= 20 % einer 10er-Runde', () => {
    const failures: string[] = []
    for (const id of ids) {
      const src = physikBlendSourcesOf(id)!
      const oldKeys = poolKeys(src.old)
      const neuKeys = poolKeys(src.neu)
      const gen = resolvePhysikGenerate(id)!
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
      const shareOld = nOld / total
      const shareNeu = nNeu / total
      if (shareOld < 0.2 || shareNeu < 0.2) {
        failures.push(`${id}: alt ${shareOld.toFixed(2)} / neu ${shareNeu.toFixed(2)} (Pool ${oldKeys.size}:${neuKeys.size})`)
      }
    }
    expect(failures).toEqual([])
  })

  it('keine Dubletten alt <-> neu: kein gemeinsamer dedupeKey / normalisierter Fragestamm (rein zufällige Zahlen-/Lösungsgleichheit wie 1500 g vs. 1500 mg zählt nicht; die Runde blockt sie ohnehin per numfact/ans)', () => {
    const report: string[] = []
    for (const id of ids) {
      const src = physikBlendSourcesOf(id)!
      const idsOf = (g: (r: ReturnType<typeof createRng>) => Task) => {
        const s = new Set<string>()
        for (let i = 1; i <= POOL_SEEDS; i++) {
          for (const c of taskContentIds(g(createRng(i)))) {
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
  })
})
