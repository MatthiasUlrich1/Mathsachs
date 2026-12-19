/**
 * Sperr-Logik des Biologie-Ergaenzungspools (analog physikErgSperre.test.ts). Echte Erg-Themen als Quellen;
 * Mapping-Eintraege werden in BIOLOGIE_PACK_TOPIC_MAPPINGS temporaer gesetzt und danach wiederhergestellt.
 */
import { afterAll, afterEach, beforeEach, describe, expect, it } from 'vitest'
import { createRng } from '../lib/rng'
import { isTopicLocked } from '../lib/topicVisibility'
import { BIOLOGIE_ERG_RELEASED_IDS, BIOLOGIE_ERG_TOPICS } from './biologieErgaenzung'
import {
  BIOLOGIE_PACK_TOPIC_MAPPINGS,
  buildOberschuleRsBiologiePack,
  isBiologiePackTopicLocked,
  resolveBiologiePackGenerate,
} from './biologieLehrplanPacks'
import { hydratePackGrades } from './hydrate'
import type { CurriculumPack, PackTopic } from './pack'
import type { PackTopicMapping } from './packMapping'
import type { Task } from './types'

const ID_A = BIOLOGIE_ERG_TOPICS[0]!.id
const ID_B = BIOLOGIE_ERG_TOPICS[1]!.id
const ERG_A = `biologie-erg:${ID_A}`
const ERG_B = `biologie-erg:${ID_B}`
const released = BIOLOGIE_ERG_RELEASED_IDS as Set<string>
const mappings = BIOLOGIE_PACK_TOPIC_MAPPINGS as Record<string, PackTopicMapping>
const releasedOriginal = [...released]
beforeEach(() => released.clear())
afterAll(() => {
  released.clear()
  for (const id of releasedOriginal) released.add(id)
})

const allTopics = (pack: CurriculumPack): PackTopic[] => pack.official.flatMap((g) => g.areas.flatMap((a) => a.topics))
const isErg = (s: string) => s.startsWith('biologie-erg:')

const pureErgId = (): string => {
  const t = allTopics(buildOberschuleRsBiologiePack()).find((x) => (mappings[x.id]?.sources ?? []).length > 0 && mappings[x.id]!.sources.every(isErg))
  return t!.id
}
const masterTopic = (): { id: string; source: string } => {
  const t = allTopics(buildOberschuleRsBiologiePack()).find(
    (x) => (mappings[x.id]?.sources.length ?? 0) === 1 && !isErg(mappings[x.id]!.sources[0]!),
  )!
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
  for (let s = 1; s <= seeds; s++) if (gen(createRng(s) as never).dedupeKey?.startsWith('bio:erg:')) erg++
  return erg / seeds
}
const hydratedTopic = async (pack: CurriculumPack, id: string) => {
  const grades = await hydratePackGrades(pack)
  return grades.flatMap((g) => g.areas.flatMap((a) => a.topics)).find((t) => t.id === id)!
}

describe('Biologie-Ergaenzung: Sperr-Logik', () => {
  it('reales Mapping: alle Erg-Themen gesperrt, solange nichts freigegeben ist (reine Erg-Themen neu/released:false)', async () => {
    const pack = buildOberschuleRsBiologiePack()
    const locked = allTopics(pack).filter((t) => (mappings[t.id]?.sources ?? []).length > 0 && mappings[t.id]!.sources.every(isErg))
    expect(locked.length).toBeGreaterThan(0)
    for (const t of locked) {
      expect(t.neu, t.id).toBe(true)
      expect(t.released, t.id).toBe(false)
    }
  })

  it('reines Erg-Thema, nicht freigegeben: neu + released:false im Pack und hydriert, nicht sichtbar fuer normale Nutzer', async () => {
    const id = pureErgId()
    setMapping(id, { sources: [ERG_A] })
    expect(isBiologiePackTopicLocked(id)).toBe(true)
    const pack = buildOberschuleRsBiologiePack()
    const pt = allTopics(pack).find((t) => t.id === id)!
    expect(pt.neu).toBe(true)
    expect(pt.released).toBe(false)
    expect(JSON.parse(JSON.stringify(pt))).toMatchObject({ neu: true, released: false })
    const topic = await hydratedTopic(pack, id)
    expect(topic.neu).toBe(true)
    expect(topic.released).toBe(false)
    expect(topic.outlineOnly).toBeFalsy()
    expect(isTopicLocked(topic)).toBe(true)
    expect(ergShare(resolveBiologiePackGenerate(id)!)).toBe(1)
  }, 60000)

  it('reines Erg-Thema nach Freigabe: released, ohne neu', async () => {
    const id = pureErgId()
    setMapping(id, { sources: [ERG_A] })
    released.add(ID_A)
    expect(isBiologiePackTopicLocked(id)).toBe(false)
    const pack = buildOberschuleRsBiologiePack()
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
    expect(isBiologiePackTopicLocked(id)).toBe(false)
    const pack = buildOberschuleRsBiologiePack()
    expect(allTopics(pack).find((t) => t.id === id)!.released).toBe(true)
    const topic = await hydratedTopic(pack, id)
    expect(topic.released).toBe(true)
    expect(topic.neu).toBeFalsy()
    expect(ergShare(resolveBiologiePackGenerate(id)!)).toBe(0)
  }, 60000)

  it('Mischthema nach Freigabe: Erg-Quelle wird gleich gewichtet eingemischt; weights steuern den Anteil', () => {
    const { id, source } = masterTopic()
    released.add(ID_A)
    setMapping(id, { sources: [source, ERG_A] })
    const equal = ergShare(resolveBiologiePackGenerate(id)!, 400)
    expect(equal).toBeGreaterThan(0.35)
    expect(equal).toBeLessThan(0.65)
    setMapping(id, { sources: [source, ERG_A], weights: [1, 0] })
    expect(ergShare(resolveBiologiePackGenerate(id)!)).toBe(0)
    setMapping(id, { sources: [source, ERG_A], weights: [0, 1] })
    expect(ergShare(resolveBiologiePackGenerate(id)!)).toBe(1)
  })

  it('zwei unfreigegebene Erg-Quellen: Thema gesperrt; eine freigegeben: nur diese aktiv, nicht gesperrt', () => {
    const id = pureErgId()
    setMapping(id, { sources: [ERG_A, ERG_B] })
    expect(isBiologiePackTopicLocked(id)).toBe(true)
    released.add(ID_B)
    expect(isBiologiePackTopicLocked(id)).toBe(false)
    const slugB = ID_B.replace(/^bio-erg-/, '')
    for (let s = 1; s <= 100; s++)
      expect(resolveBiologiePackGenerate(id)!(createRng(s) as never).dedupeKey!.startsWith(`bio:erg:${slugB}:`)).toBe(true)
  })

  it('unbekannte Erg-ID loest nicht auf (wird nie still als Quelle akzeptiert)', () => {
    const id = pureErgId()
    setMapping(id, { sources: ['biologie-erg:bio-erg-gibt-es-nicht'] })
    expect(resolveBiologiePackGenerate(id)).toBeUndefined()
  })
})
