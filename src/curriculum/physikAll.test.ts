import { describe, expect, it } from 'vitest'
import { createRng } from '../lib/rng'
import { emptyInput } from './types'
import { buildGymSachsenPhysikPack } from './physikGymPack'
import { hydratePackGrades } from './hydrate'
import {
  isPlayablePhysikTopic,
  listPhysikGeneratorIds,
  resolvePhysikGenerate,
} from './physikGenerators'
import { isPlaceholderNeuTopic } from './placeholderNeuIds'

describe('Physik Gym generators (all grades)', () => {
  it('registers a generator for every topic in the pack', () => {
    const pack = buildGymSachsenPhysikPack()
    const ids = pack.official.flatMap((g) =>
      g.areas.flatMap((a) => a.topics.map((t) => t.id)),
    )
    const filled = ids.filter((id) => !isPlaceholderNeuTopic(id))
    expect(ids.length).toBeGreaterThan(150)
    for (const id of filled) {
      expect(isPlayablePhysikTopic(id), id).toBe(true)
      expect(resolvePhysikGenerate(id), id).toBeTypeOf('function')
    }
    expect(listPhysikGeneratorIds().length).toBeGreaterThanOrEqual(filled.length)
  })

  it('gives each Lernbereich about 5–9 practice topics (like Math)', () => {
    const pack = buildGymSachsenPhysikPack()
    for (const grade of pack.official) {
      for (const area of grade.areas) {
        const n = area.topics.filter(
          (t) => !isPlaceholderNeuTopic(t.id) && !t.id.endsWith('__neu'),
        ).length
        // Areas that only hold Neu placeholders may be empty of filled topics.
        if (n === 0) {
          expect(
            area.topics.every((t) => isPlaceholderNeuTopic(t.id)),
            `${grade.id}/${area.id}`,
          ).toBe(true)
          continue
        }
        expect(n, `${grade.id}/${area.id}`).toBeGreaterThanOrEqual(5)
        // v0.28.120 outlines can be slightly denser than the old 5–9 guideline.
        // Seit der Freigabe zählen alle Themen (früher blieben ungefüllte Neu-Platzhalter außen vor): bis 15.
        expect(n, `${grade.id}/${area.id}`).toBeLessThanOrEqual(15)
      }
    }
  })

  it('produces tasks whose sample answers pass check (40 seeds per topic)', () => {
    const ids = listPhysikGeneratorIds()
    for (const id of ids) {
      const generate = resolvePhysikGenerate(id)!
      for (let seed = 1; seed <= 40; seed++) {
        const task = generate(createRng(seed))
        expect(task.check(task.sampleAnswer), `${id} seed ${seed}`).toBe(true)
        const blank = emptyInput(task.interactive?.type ?? task.answerKind)
        if (JSON.stringify(blank) !== JSON.stringify(task.sampleAnswer)) {
          expect(task.check(blank), `${id} seed ${seed} blank`).toBe(false)
        }
      }
    }
  })

  it('hydrates the full pack: alle Physik-Themen K6–JGS 12 sind freigegeben und spielbar (Freigabe 03.12.2026)', async () => {
    const grades = await hydratePackGrades(buildGymSachsenPhysikPack())
    expect(grades.length).toBe(9)
    for (const grade of grades) {
      const topics = grade.areas.flatMap((a) => a.topics)
      expect(topics.length, grade.id).toBeGreaterThan(0)
      for (const t of topics) {
        expect(t.released, `${grade.id}/${t.id}`).toBe(true)
        expect(t.neu, `${grade.id}/${t.id}`).toBeFalsy()
        expect(t.outlineOnly, `${grade.id}/${t.id}`).toBeFalsy()
        expect(t.id.includes('__neu'), t.id).toBe(false)
      }
    }
    const k6 = grades.find((g) => g.id === 'physik-klasse-6')!
    for (const t of k6.areas.flatMap((a) => a.topics)) {
      if (t.id.startsWith('ph-k6-lb2-') && ['volumen', 'dichte', 'dichtestoffe', 'masse', 'geschwindigkeit', 'wegzeit', 'einheiten'].some((s) => t.id.endsWith(s))) {
        expect(t.tasksPerRound, t.id).toBe(10)
      }
    }
  })

  it('attaches Wissen (Fachwissen) to every hydrated Physik topic', async () => {
    const grades = await hydratePackGrades(buildGymSachsenPhysikPack())
    for (const grade of grades) {
      for (const topic of grade.areas.flatMap((a) => a.topics)) {
        expect(topic.fachwissen?.text.trim().length, `${grade.id}/${topic.id}`).toBeGreaterThan(40)
      }
    }
  })
})
