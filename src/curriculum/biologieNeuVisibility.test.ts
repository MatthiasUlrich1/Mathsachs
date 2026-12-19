/**
 * Fixture-Test der Neu-Mechanik nach dem Merge (unabhängig vom echten Content): Die Registry wird gemockt mit
 *  - einer `__neu`-Bank eines Themas (bi-k5-lb1-merkmale__neu → wird in den Parent gemischt),
 *  - einer Füllung eines bisher leeren Themas (bi-k6-lb1-bestimmung).
 * Prüft: kein `__neu`-Thema im Pack, Parent spielt Mischung, alte `__neu`-ID löst auf den Parent auf,
 * Füllung ist reguläres, für alle Rollen sichtbares Thema, ungefüllte Geschwister bleiben outlineOnly.
 */
import { describe, expect, it, vi } from 'vitest'

vi.mock('./biologieNeuFiles', async () => {
  const { textTask } = await import('./taskHelpers')
  const make = (tag: string): (() => never) =>
    ((rng: () => number) => {
      const i = Math.floor(rng() * 20)
      return textTask({
        question: `Fixture ${tag} Frage ${i}: Nenne den Begriff.`,
        accepted: [`b${i}`],
        solution: `b${i}`,
        explanation: `Der Begriff ist b${i}.`,
        dedupeKey: `bio:fixture:${tag}:${i}`,
        fachwissen: { text: 'Erster Satz. Zweiter Satz.', quelle: 'x', url: 'https://x.test' },
      })
    }) as never
  return {
    BIOLOGIE_NEU_FILES: [
      {
        label: 'Fixture',
        generators: {
          'bi-k5-lb1-merkmale__neu': make('copy'),
          'bi-k6-lb1-bestimmung': make('fill'),
        },
      },
    ],
  }
})

import { buildGymSachsenBiologiePack } from './biologieGymPack'
import { hydratePackGrades } from './hydrate'
import { resolveBiologieGenerate } from './biologieGenerators'
import { findTopicWithLegacy } from './mergeNeu'
import { buildUniqueTaskRound } from './uniqueRound'
import { createRng } from '../lib/rng'
import { filterGradeForRole, isTopicLocked, isTopicVisible } from '../lib/topicVisibility'

const COPY = 'bi-k5-lb1-merkmale__neu'
const PARENT = 'bi-k5-lb1-merkmale'
const FILL = 'bi-k6-lb1-bestimmung'
const STILL_EMPTY = 'bi-k6-lb1-familien'

describe('Biologie Neu-Mechanik (Fixture-Registry, nach dem Merge)', () => {
  it('Pack: keine __neu-Themen, Parent freigegeben und ohne Neu-Badge', () => {
    const pack = buildGymSachsenBiologiePack()
    const topics = pack.official.flatMap((g) => g.areas.flatMap((a) => a.topics))
    expect(topics.filter((t) => t.id.includes('__neu'))).toEqual([])
    const parent = topics.find((t) => t.id === PARENT)!
    expect(parent.released).toBe(true)
    expect(parent.neu).toBeFalsy()
  })

  it('Hydration: Parent spielt die Mischung, alte __neu-ID löst auf den Parent auf, für alle Rollen sichtbar', async () => {
    const grades = await hydratePackGrades(buildGymSachsenBiologiePack())
    const k5 = grades.find((g) => g.id === 'biologie-klasse-5')!
    const topics = k5.areas.flatMap((a) => a.topics)
    expect(topics.find((t) => t.id === COPY)).toBeUndefined()
    const parent = topics.find((t) => t.id === PARENT)!
    expect(parent.neu).toBeFalsy()
    expect(parent.released).toBe(true)
    expect(parent.outlineOnly).toBeFalsy()
    expect(findTopicWithLegacy(k5.areas, COPY)?.topic.id).toBe(PARENT)
    expect(resolveBiologieGenerate(COPY)).toBe(resolveBiologieGenerate(PARENT))
    // Die Mischung liefert (über viele Seeds) auch Fragen der Fixture-Bank.
    const questions = new Set(
      Array.from({ length: 40 }, (_, i) => parent.generate(createRng(i + 1)).question),
    )
    expect([...questions].some((q) => q.includes('Fixture copy'))).toBe(true)
    expect([...questions].some((q) => !q.includes('Fixture copy'))).toBe(true)
    expect(buildUniqueTaskRound(parent.generate, createRng(3), 10)).toHaveLength(10)
    expect(isTopicLocked(parent)).toBe(false)
    for (const role of ['schueler', 'lehrer', 'eltern', 'pruefer', 'entwickler', undefined]) {
      expect(isTopicVisible(parent, role)).toBe(true)
      expect(filterGradeForRole(k5, role).areas.flatMap((a) => a.topics.map((t) => t.id))).toContain(PARENT)
    }
  }, 30000)

  it('Füllung: reguläres, freigegebenes Thema; ungefüllte Geschwister bleiben outlineOnly', async () => {
    const grades = await hydratePackGrades(buildGymSachsenBiologiePack())
    const k6 = grades.find((g) => g.id === 'biologie-klasse-6')!
    const topics = k6.areas.flatMap((a) => a.topics)
    const fill = topics.find((t) => t.id === FILL)!
    expect(fill.outlineOnly).toBeFalsy()
    expect(fill.neu).toBeFalsy()
    expect(fill.released).toBe(true)
    expect(fill.generate(() => 0.1).question).toContain('Fixture fill')
    expect(isTopicVisible(fill, 'schueler')).toBe(true)
    const empty = topics.find((t) => t.id === STILL_EMPTY)!
    expect(empty.outlineOnly).toBe(true)
  }, 30000)
})
