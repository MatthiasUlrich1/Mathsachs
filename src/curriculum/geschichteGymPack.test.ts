import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { hydratePackGrades } from './hydrate'
import { bundledPackById, installPack, resetCurriculumMemory } from './install'
import {
  GYM_SACHSEN_GESCHICHTE_PACK_ID,
  parseCurriculumPack,
  parseManifest,
} from './pack'
import { listVisibleGradeModules } from './registry'
import { buildGymSachsenGeschichtePack } from './geschichteGymPack'
import { allGeschichteTopicIds } from './geschichteGymTopics'
import { isPlayableGeschichteTopic, resolveGeschichteGenerate } from './geschichteGenerators'
import { isGeschichteNeuCopy } from './geschichteNeuTopics'
import { FILLED_NEU_TOPIC_IDS, isPlaceholderNeuTopic } from './placeholderNeuIds'

describe('Gymnasium Sachsen Geschichte pack', () => {
  it('builds Klassen 5–10 and Oberstufe Gk/Lk with K6 fully released', () => {
    const pack = buildGymSachsenGeschichtePack()
    expect(pack.id).toBe(GYM_SACHSEN_GESCHICHTE_PACK_ID)
    expect(pack.subject).toBe('Geschichte')
    expect(pack.version).toBe('1.20.0')
    expect(pack.official.map((g) => g.id)).toEqual([
      'geschichte-klasse-5',
      'geschichte-klasse-6',
      'geschichte-klasse-7',
      'geschichte-klasse-8',
      'geschichte-klasse-9',
      'geschichte-klasse-10',
      'geschichte-jgs-11-12-gk',
      'geschichte-jgs-11-lk',
      'geschichte-jgs-12-lk',
    ])
    const topics = pack.official.flatMap((g) => g.areas.flatMap((a) => a.topics))
    expect(topics.length).toBeGreaterThan(30)
    const k6 = pack.official.find((g) => g.id === 'geschichte-klasse-6')!
    const k6Topics = k6.areas.flatMap((a) => a.topics)
    expect(
      k6Topics
        .filter((t) => !isPlaceholderNeuTopic(t.id) && !isGeschichteNeuCopy(t.id))
        .every((t) => t.released === true),
    ).toBe(true)
    expect(
      k6Topics
        .filter((t) => isPlaceholderNeuTopic(t.id) || isGeschichteNeuCopy(t.id))
        .every((t) => t.released === false),
    ).toBe(true)
    const lb4 = k6.areas.find((a) => a.id === 'lb4')!
    expect(lb4.title).toMatch(/Durch die Zeiten/)
    expect(lb4.topics[0]!.title).toMatch(/Durch die Zeiten/)
    expect(lb4.topics[0]!.title).not.toMatch(/Längsschnitt/)
    const lockedElsewhere = topics.filter((t) => !t.id.startsWith('ge-k6-'))
    expect(lockedElsewhere.every((t) => t.released === false)).toBe(true)
    expect(pack.extras).toEqual([])
  })

  it('registers playable generators for all Lehrplan topics', () => {
    for (const id of allGeschichteTopicIds()) {
      expect(resolveGeschichteGenerate(id, 'Test'), id).toBeTypeOf('function')
      if (isPlaceholderNeuTopic(id)) continue
      expect(isPlayableGeschichteTopic(id), id).toBe(true)
    }
  })

  it('hydrates with released:false and real playable tasks (K5)', async () => {
    const grades = await hydratePackGrades(buildGymSachsenGeschichtePack())
    const k5 = grades.find((g) => g.id === 'geschichte-klasse-5')!
    const topics = k5.areas.flatMap((a) => a.topics)
    const filled = topics.filter((t) => !t.neu)
    const filledNeu = topics.filter((t) => t.neu && !t.outlineOnly && !isGeschichteNeuCopy(t.id))
    expect(topics.every((t) => t.released === false)).toBe(true)
    expect(filled.every((t) => !t.outlineOnly)).toBe(true)
    // Gefüllte Neu-Themen: spielbar für Entwickler, Badge bleibt, Freigabe ausstehend
    expect(filledNeu.length).toBe(FILLED_NEU_TOPIC_IDS.size)
    expect(filledNeu.map((t) => t.id).sort()).toEqual([...FILLED_NEU_TOPIC_IDS].sort())
    expect(filledNeu.every((t) => t.neu === true)).toBe(true)
    expect(filledNeu.every((t) => t.released === false)).toBe(true)
    expect(filledNeu.every((t) => !t.outlineOnly)).toBe(true)
    expect(filledNeu.every((t) => isPlayableGeschichteTopic(t.id))).toBe(true)
    const task = filledNeu[0]!.generate(() => 0.5)
    expect(task.question.length).toBeGreaterThan(10)
    expect(task.fachwissen?.text?.trim().length ?? 0).toBeGreaterThanOrEqual(80)
    expect(task.check(task.sampleAnswer)).toBe(true)
  }, 20_000)

  it('is bundled and appears after install', async () => {
    resetCurriculumMemory()
    const pack = await bundledPackById(GYM_SACHSEN_GESCHICHTE_PACK_ID)
    expect(pack?.id).toBe(GYM_SACHSEN_GESCHICHTE_PACK_ID)
    installPack(pack!)
    const visible = listVisibleGradeModules()
    expect(visible.map((m) => m.id)).toContain('geschichte-klasse-5')
  })

  it('matches exported curricula JSON and manifest', () => {
    const curriculaDir = join(process.cwd(), 'curricula')
    const file = parseCurriculumPack(
      JSON.parse(readFileSync(join(curriculaDir, 'gym-sachsen-geschichte.json'), 'utf8')),
    )
    const pack = buildGymSachsenGeschichtePack()
    expect(file?.version).toBe(pack.version)
    expect(file?.contentHash).toBe(pack.contentHash)
    const manifest = parseManifest(
      JSON.parse(readFileSync(join(curriculaDir, 'manifest.json'), 'utf8')),
    )
    expect(manifest?.packs.map((p) => p.id)).toContain(GYM_SACHSEN_GESCHICHTE_PACK_ID)
    expect(manifest?.packs.find((p) => p.id === GYM_SACHSEN_GESCHICHTE_PACK_ID)?.subject).toBe(
      'Geschichte',
    )
  })
})
