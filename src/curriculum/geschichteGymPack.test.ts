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
import { allGeschichteTopicIds, GESCHICHTE_RELEASED_IDS } from './geschichteGymTopics'
import { isPlayableGeschichteTopic, resolveGeschichteGenerate } from './geschichteGenerators'
import { createRng } from '../lib/rng'

describe('Gymnasium Sachsen Geschichte pack', () => {
  it('builds Klassen 5–10 and Oberstufe Gk/Lk, all topics released (Nutzer-Freigabe 30.12.2026), no __neu topics', () => {
    const pack = buildGymSachsenGeschichtePack()
    expect(pack.id).toBe(GYM_SACHSEN_GESCHICHTE_PACK_ID)
    expect(pack.subject).toBe('Geschichte')
    expect(pack.version).toBe('2.0.1')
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
    expect(topics.length).toBe(328)
    expect(topics.filter((t) => t.id.includes('__neu') || t.neu === true)).toEqual([])
    expect(topics.filter((t) => t.released !== true)).toEqual([])
    expect(topics.map((t) => t.id).sort()).toEqual([...GESCHICHTE_RELEASED_IDS].sort())
    const k6 = pack.official.find((g) => g.id === 'geschichte-klasse-6')!
    const k6Topics = k6.areas.flatMap((a) => a.topics)
    expect(k6Topics.every((t) => t.released === true)).toBe(true)
    const lb4 = k6.areas.find((a) => a.id === 'lb4')!
    expect(lb4.title).toMatch(/Durch die Zeiten/)
    expect(lb4.topics[0]!.title).toMatch(/Durch die Zeiten/)
    expect(lb4.topics[0]!.title).not.toMatch(/Längsschnitt/)
    expect(pack.extras).toEqual([])
  })

  it('registers playable generators for all Lehrplan topics', () => {
    for (const id of allGeschichteTopicIds()) {
      expect(resolveGeschichteGenerate(id, 'Test'), id).toBeTypeOf('function')
      expect(isPlayableGeschichteTopic(id), id).toBe(true)
    }
  })

  it('hydrates all topics released with real tasks, never the „Übungsaufgaben folgen“ stub', async () => {
    const grades = await hydratePackGrades(buildGymSachsenGeschichtePack())
    const topics = grades.flatMap((g) => g.areas.flatMap((a) => a.topics))
    expect(topics).toHaveLength(328)
    expect(topics.filter((t) => t.neu || t.outlineOnly || t.released === false).map((t) => t.id)).toEqual([])
    for (const topic of topics) {
      expect(isPlayableGeschichteTopic(topic.id), topic.id).toBe(true)
      for (let seed = 1; seed <= 20; seed++) {
        const task = topic.generate(createRng(seed))
        expect(task.question, `${topic.id} seed ${seed}`).not.toMatch(/Übungsaufgaben folgen/)
        expect(task.question.trim().length, topic.id).toBeGreaterThan(8)
        expect(task.check(task.sampleAnswer), `${topic.id} seed ${seed}`).toBe(true)
      }
      expect(topic.generate(createRng(1)).fachwissen?.text?.trim().length ?? 0, topic.id).toBeGreaterThanOrEqual(40)
    }
  }, 60_000)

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
