/**
 * Sperr-Logik des Physik-Ergaenzungspools mit Fixture-Themen (Gruppe Mech gemockt, siehe physikErgTestFixtures.ts).
 * Mapping-Eintraege werden in PHYSIK_PACK_TOPIC_MAPPINGS temporaer gesetzt und danach wiederhergestellt.
 */
import { afterAll, afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createRng } from '../lib/rng'
import { isTopicLocked } from '../lib/topicVisibility'
import { describeErgTopicQuality } from './physikErgChecks'
import { PHYSIK_ERG_RELEASED_IDS, PHYSIK_ERG_TOPICS } from './physikErgaenzung'
import { hydratePackGrades } from './hydrate'
import type { CurriculumPack, PackTopic } from './pack'
import type { PackTopicMapping } from './packMapping'
import {
  buildOberschuleRsPhysikPack,
  isPhysikPackTopicLocked,
  PHYSIK_PACK_TOPIC_MAPPINGS,
  resolvePhysikPackGenerate,
} from './physikLehrplanPacks'
import type { Task } from './types'

vi.mock('./physikErgMechTopics', async () => {
  const m = await import('./physikErgTestFixtures')
  return { PHYSIK_ERG_MECH_TOPICS: m.PHYSIK_ERG_FIXTURE_TOPICS }
})

const ERG_A = 'physik-erg:ph-erg-mech-fixture-a'
const ERG_B = 'physik-erg:ph-erg-mech-fixture-b'
const released = PHYSIK_ERG_RELEASED_IDS as Set<string>
const mappings = PHYSIK_PACK_TOPIC_MAPPINGS as Record<string, PackTopicMapping>
// Die Sperr-Logik wird vom Zustand "nichts freigegeben" aus geprueft; die echte Freigabeliste wird danach wiederhergestellt.
const releasedOriginal = [...released]
beforeEach(() => released.clear())
afterAll(() => {
  released.clear()
  for (const id of releasedOriginal) released.add(id)
})

const allTopics = (pack: CurriculumPack): PackTopic[] =>
  pack.official.flatMap((g) => g.areas.flatMap((a) => a.topics))

const placeholderId = (): string =>
  allTopics(buildOberschuleRsPhysikPack()).find((t) => !t.released && (mappings[t.id]?.sources ?? []).every((s) => s.startsWith('physik-erg:')))!.id
const masterTopic = (): { id: string; source: string } => {
  const t = allTopics(buildOberschuleRsPhysikPack()).find((x) => (mappings[x.id]?.sources.length ?? 0) === 1 && x.released)!
  return { id: t.id, source: mappings[t.id]!.sources[0]! }
}

const saved = new Map<string, PackTopicMapping | undefined>()
const setMapping = (id: string, m: PackTopicMapping) => {
  if (!saved.has(id)) saved.set(id, mappings[id])
  mappings[id] = m
}
afterEach(() => {
  for (const [id, m] of saved) {
    if (m) mappings[id] = m
    else delete mappings[id]
  }
  saved.clear()
  released.clear()
})

const ergShare = (gen: (rng: () => number) => Task, seeds = 200): number => {
  let erg = 0
  for (let s = 1; s <= seeds; s++) if (gen(createRng(s) as never).dedupeKey?.startsWith('ph:erg:')) erg++
  return erg / seeds
}

const hydratedTopic = async (pack: CurriculumPack, id: string) => {
  const grades = await hydratePackGrades(pack)
  return grades.flatMap((g) => g.areas.flatMap((a) => a.topics)).find((t) => t.id === id)!
}

describeErgTopicQuality(PHYSIK_ERG_TOPICS)

describe('Physik-Ergaenzung: Sperr-Logik', () => {
  it('reines Erg-Thema, nicht freigegeben: neu + released:false im Pack und hydriert, nicht sichtbar fuer normale Nutzer', async () => {
    const id = placeholderId()
    setMapping(id, { sources: [ERG_A] })
    expect(isPhysikPackTopicLocked(id)).toBe(true)
    const pack = buildOberschuleRsPhysikPack()
    const pt = allTopics(pack).find((t) => t.id === id)!
    expect(pt.neu).toBe(true)
    expect(pt.released).toBe(false)
    // Export-JSON traegt die Sperre.
    expect(JSON.parse(JSON.stringify(pt))).toMatchObject({ neu: true, released: false })
    const topic = await hydratedTopic(pack, id)
    expect(topic.neu).toBe(true)
    expect(topic.released).toBe(false)
    expect(topic.outlineOnly).toBeFalsy()
    expect(isTopicLocked(topic)).toBe(true)
    expect(ergShare(resolvePhysikPackGenerate(id)!)).toBe(1)
  }, 60000)

  it('reines Erg-Thema nach Freigabe: released, ohne neu', async () => {
    const id = placeholderId()
    setMapping(id, { sources: [ERG_A] })
    released.add('ph-erg-mech-fixture-a')
    expect(isPhysikPackTopicLocked(id)).toBe(false)
    const pack = buildOberschuleRsPhysikPack()
    const pt = allTopics(pack).find((t) => t.id === id)!
    expect(pt.neu).toBeUndefined()
    expect(pt.released).toBe(true)
    const topic = await hydratedTopic(pack, id)
    expect(topic.released).toBe(true)
    expect(topic.neu).toBeFalsy()
    expect(isTopicLocked(topic)).toBe(false)
  }, 60000)

  it('Mischthema: unfreigegebene Erg-Quellen werden nicht eingemischt, Thema bleibt freigegeben', async () => {
    const { id, source } = masterTopic()
    setMapping(id, { sources: [source, ERG_A] })
    expect(isPhysikPackTopicLocked(id)).toBe(false)
    const pack = buildOberschuleRsPhysikPack()
    expect(allTopics(pack).find((t) => t.id === id)!.released).toBe(true)
    const topic = await hydratedTopic(pack, id)
    expect(topic.released).toBe(true)
    expect(topic.neu).toBeFalsy()
    expect(ergShare(resolvePhysikPackGenerate(id)!)).toBe(0)
  }, 60000)

  it('Mischthema nach Freigabe: Erg-Quelle wird gleich gewichtet eingemischt; weights steuern den Anteil', () => {
    const { id, source } = masterTopic()
    released.add('ph-erg-mech-fixture-a')
    setMapping(id, { sources: [source, ERG_A] })
    const equal = ergShare(resolvePhysikPackGenerate(id)!, 400)
    expect(equal).toBeGreaterThan(0.35)
    expect(equal).toBeLessThan(0.65)
    setMapping(id, { sources: [source, ERG_A], weights: [1, 0] })
    expect(ergShare(resolvePhysikPackGenerate(id)!)).toBe(0)
    setMapping(id, { sources: [source, ERG_A], weights: [0, 1] })
    expect(ergShare(resolvePhysikPackGenerate(id)!)).toBe(1)
  })

  it('zwei unfreigegebene Erg-Quellen: Thema gesperrt, beide gemischt; eine freigegeben: nur diese aktiv, nicht gesperrt', () => {
    const id = placeholderId()
    setMapping(id, { sources: [ERG_A, ERG_B] })
    expect(isPhysikPackTopicLocked(id)).toBe(true)
    released.add('ph-erg-mech-fixture-b')
    expect(isPhysikPackTopicLocked(id)).toBe(false)
    const keys = new Set<string>()
    for (let s = 1; s <= 100; s++) keys.add(resolvePhysikPackGenerate(id)!(createRng(s) as never).dedupeKey!.split(':')[3]!)
    expect([...keys]).toEqual(['fixture-b'])
  })
})
