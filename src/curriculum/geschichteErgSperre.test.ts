/**
 * Sperr-Logik des Geschichte-Ergaenzungspools (analog biologieErgSperre.test.ts). Zwei Test-Themen per Mock; Mapping-Eintraege werden temporaer gesetzt und danach wiederhergestellt.
 */
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createRng, type Rng } from '../lib/rng'
import { isTopicLocked } from '../lib/topicVisibility'
import { GESCHICHTE_ERG_RELEASED_IDS, isGeschichteErgSource } from './geschichteErgaenzung'
import {
  buildOberschuleRsGeschichtePack,
  GESCHICHTE_PACK_TOPIC_MAPPINGS,
  isGeschichtePackTopicLocked,
  resolveGeschichtePackGenerate,
} from './geschichteLehrplanPacks'
import { hydratePackGrades } from './hydrate'
import type { CurriculumPack, PackTopic } from './pack'
import type { PackTopicMapping } from './packMapping'
import type { Task } from './types'

vi.mock('./geschichteErgaenzung', async (importActual) => {
  const actual = await importActual<typeof import('./geschichteErgaenzung')>()
  const { textTask } = await import('./taskHelpers')
  const released = new Set<string>()
  const fake = (slug: string) => (rng: () => number): Task => {
    const n = Math.floor(rng() * 1000)
    return {
      ...textTask({ question: `${slug} ${n}`, accepted: ['ok'], solution: 'ok', explanation: 'Test' }),
      dedupeKey: `ge:erg:${slug}:${n}`,
    }
  }
  const gens: Record<string, (rng: () => number) => Task> = { 'ge-erg-test-a': fake('test-a'), 'ge-erg-test-b': fake('test-b') }
  return {
    ...actual,
    GESCHICHTE_ERG_RELEASED_IDS: released,
    resolveGeschichteErgGenerate: (id: string) => gens[id],
    isGeschichteErgReleased: (id: string) => released.has(id),
  }
})

const ID_A = 'ge-erg-test-a'
const ID_B = 'ge-erg-test-b'
const ERG_A = `geschichte-erg:${ID_A}`
const ERG_B = `geschichte-erg:${ID_B}`
const released = GESCHICHTE_ERG_RELEASED_IDS as Set<string>
const mappings = GESCHICHTE_PACK_TOPIC_MAPPINGS as Record<string, PackTopicMapping>

const allTopics = (pack: CurriculumPack): PackTopic[] => pack.official.flatMap((g) => g.areas.flatMap((a) => a.topics))

const placeholderId = (): string =>
  allTopics(buildOberschuleRsGeschichtePack()).find((x) => mappings[x.id]!.sources.every(isGeschichteErgSource))!.id
const masterTopic = (): { id: string; source: string } => {
  const t = allTopics(buildOberschuleRsGeschichtePack()).find((x) => mappings[x.id]!.sources.length === 1 && !isGeschichteErgSource(mappings[x.id]!.sources[0]!))!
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

const ergShare = (gen: (rng: Rng) => Task, seeds = 200): number => {
  let erg = 0
  for (let s = 1; s <= seeds; s++) if (gen(createRng(s)).dedupeKey?.startsWith('ge:erg:')) erg++
  return erg / seeds
}
const hydratedTopic = async (pack: CurriculumPack, id: string) => {
  const grades = await hydratePackGrades(pack)
  return grades.flatMap((g) => g.areas.flatMap((a) => a.topics)).find((t) => t.id === id)!
}

describe('Geschichte-Ergaenzung: Sperr-Logik', () => {
  it('reines Erg-Thema, nicht freigegeben: neu + released:false im Pack und hydriert', async () => {
    const id = placeholderId()
    setMapping(id, { sources: [ERG_A] })
    expect(isGeschichtePackTopicLocked(id)).toBe(true)
    const pack = buildOberschuleRsGeschichtePack()
    expect(allTopics(pack).find((t) => t.id === id)).toMatchObject({ neu: true, released: false })
    const topic = await hydratedTopic(pack, id)
    expect(topic.neu).toBe(true)
    expect(topic.released).toBe(false)
    expect(topic.outlineOnly).toBeFalsy()
    expect(isTopicLocked(topic)).toBe(true)
    expect(ergShare(resolveGeschichtePackGenerate(id)!)).toBe(1)
  }, 60000)

  it('reines Erg-Thema nach Freigabe: released, ohne neu', async () => {
    const id = placeholderId()
    setMapping(id, { sources: [ERG_A] })
    released.add(ID_A)
    const pack = buildOberschuleRsGeschichtePack()
    const pt = allTopics(pack).find((t) => t.id === id)!
    expect(pt.neu).toBeUndefined()
    expect(pt.released).toBe(true)
    const topic = await hydratedTopic(pack, id)
    expect(topic.released).toBe(true)
    expect(isTopicLocked(topic)).toBe(false)
  }, 60000)

  it('Mischthema: unfreigegebene Erg-Quellen werden nicht eingemischt, Thema bleibt freigegeben', async () => {
    const { id, source } = masterTopic()
    setMapping(id, { sources: [source, ERG_A] })
    expect(isGeschichtePackTopicLocked(id)).toBe(false)
    const pack = buildOberschuleRsGeschichtePack()
    expect(allTopics(pack).find((t) => t.id === id)!.released).toBe(true)
    expect((await hydratedTopic(pack, id)).released).toBe(true)
    expect(ergShare(resolveGeschichtePackGenerate(id)!)).toBe(0)
  }, 60000)

  it('Mischthema nach Freigabe: Erg-Quelle wird eingemischt; weights steuern den Anteil', () => {
    const { id, source } = masterTopic()
    released.add(ID_A)
    setMapping(id, { sources: [source, ERG_A] })
    const equal = ergShare(resolveGeschichtePackGenerate(id)!, 400)
    expect(equal).toBeGreaterThan(0.35)
    expect(equal).toBeLessThan(0.65)
    setMapping(id, { sources: [source, ERG_A], weights: [1, 0] })
    expect(ergShare(resolveGeschichtePackGenerate(id)!)).toBe(0)
  })

  it('zwei Erg-Quellen: gesperrt, bis eine freigegeben ist; unbekannte ID loest nicht auf', () => {
    const id = placeholderId()
    setMapping(id, { sources: [ERG_A, ERG_B] })
    expect(isGeschichtePackTopicLocked(id)).toBe(true)
    released.add(ID_B)
    expect(isGeschichtePackTopicLocked(id)).toBe(false)
    for (let s = 1; s <= 50; s++)
      expect(resolveGeschichtePackGenerate(id)!(createRng(s)).dedupeKey!.startsWith('ge:erg:test-b:')).toBe(true)
    setMapping(id, { sources: ['geschichte-erg:ge-erg-gibt-es-nicht'] })
    expect(resolveGeschichtePackGenerate(id)).toBeUndefined()
  })
})
