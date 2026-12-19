/**
 * Qualitätstest der Biologie-Neu-Banken (`<parent>__neu`-Banken und gefüllte leere Themen).
 * Seit dem Merge (Freigabe Nutzer 17.12.2026): `X__neu`-Banken stecken im Parent X (biologieMerge.test.ts),
 * gefüllte Themen sind reguläre freigegebene Themen. Die Qualität wird weiter je Bank geprüft.
 * Registrierung: `biologieNeuFiles.ts` (Record je Per-Klasse-Datei, siehe dort).
 * Je Datei einzeln prüfbar: `npx vitest run biologieNeuQuality -t "K5 Erg"`.
 *
 * Solange keine Datei registriert ist, laufen nur die Gerüst- und Negativkontroll-Tests.
 */
import { beforeAll, describe, expect, it } from 'vitest'
import { createRng } from '../lib/rng'
import {
  BIOLOGIE_K5_RELEASED_IDS,
  BIOLOGIE_K6_WAHL_RELEASED_IDS,
  BIOLOGIE_K6_WIRBELLOSE_RELEASED_IDS,
  buildBiologieGymOfficialGrades,
} from './biologieGymTopics'
import { biologieBlendSourcesOf, resolveBiologieGenerate } from './biologieGenerators'
import { withBioContentIds } from './biologieBank'
import { bioFw } from './biologieHelpers'
import { BIOLOGIE_NEU_FILES } from './biologieNeuFiles'
import {
  BIOLOGIE_NEU_GENERATORS,
  BIOLOGIE_NEU_MANAGED_IDS,
  biologieNeuParentId,
  isBiologieNeuCopy,
} from './biologieNeuTopics'
import { bioNeuQualityIssues } from './biologieNeuQualityCheck'
import { buildGymSachsenBiologiePack } from './biologieGymPack'
import { hydratePackGrades } from './hydrate'
import { sample } from './physikQualityHelpers'
import { choicePickTask, textTask } from './taskHelpers'
import type { Task, Topic } from './types'

/** Die vor dem Merge bereits freigegebenen Themen (Altbestand, 54). Fillings dürfen sie nie überschreiben. */
const PREVIOUSLY_RELEASED_IDS: readonly string[] = [
  ...BIOLOGIE_K5_RELEASED_IDS,
  ...BIOLOGIE_K6_WIRBELLOSE_RELEASED_IDS,
  ...BIOLOGIE_K6_WAHL_RELEASED_IDS,
]

const basePackTopics = () =>
  buildBiologieGymOfficialGrades().flatMap((g) => g.areas.flatMap((a) => a.topics))

describe('Biologie Neu-Registry (global)', () => {
  it('Labels eindeutig, keine ID doppelt registriert', () => {
    const labels = new Set<string>()
    const ids = new Set<string>()
    for (const f of BIOLOGIE_NEU_FILES) {
      expect(labels.has(f.label), `Label doppelt: ${f.label}`).toBe(false)
      labels.add(f.label)
      for (const id of Object.keys(f.generators)) {
        expect(ids.has(id), `ID doppelt registriert: ${id}`).toBe(false)
        ids.add(id)
      }
    }
    expect([...ids].sort()).toEqual([...BIOLOGIE_NEU_MANAGED_IDS].sort())
  })

  it('Kopien haben einen Parent im Outline, Füllungen sind existierende, bisher nicht freigegebene Themen', () => {
    const byId = new Map(basePackTopics().map((t) => [t.id, t]))
    const released = new Set<string>(PREVIOUSLY_RELEASED_IDS)
    for (const id of BIOLOGIE_NEU_MANAGED_IDS) {
      expect(id.startsWith('bi-'), id).toBe(true)
      if (isBiologieNeuCopy(id)) {
        const parent = biologieNeuParentId(id)
        expect(byId.has(parent), `${id}: Parent ${parent} fehlt im Outline`).toBe(true)
        expect(parent.endsWith('__neu'), `${id}: Kopie einer Kopie`).toBe(false)
      } else {
        expect(byId.has(id), `${id}: leeres Thema fehlt im Outline`).toBe(true)
        expect(released.has(id), `${id}: freigegebenes Thema darf nicht befüllt werden`).toBe(false)
      }
    }
  })

  it('bisher freigegebene Themen werden nie unter ihrer eigenen ID von der Registry überschrieben (nur per __neu-Mischung)', () => {
    for (const id of PREVIOUSLY_RELEASED_IDS) {
      expect(id in BIOLOGIE_NEU_GENERATORS, id).toBe(false)
    }
  })

  it('Pack: kein __neu-Thema; Füllungen und Parents der gemischten Banken sind regulär freigegeben', () => {
    const pack = buildGymSachsenBiologiePack()
    const all = pack.official.flatMap((g) => g.areas.flatMap((a) => a.topics))
    expect(all.filter((t) => t.id.includes('__neu'))).toEqual([])
    for (const id of BIOLOGIE_NEU_MANAGED_IDS) {
      const topicId = biologieNeuParentId(id)
      const t = all.find((x) => x.id === topicId)
      expect(t, `${topicId} fehlt im Pack`).toBeTruthy()
      expect(t!.released, topicId).toBe(true)
      expect(t!.neu, topicId).toBeFalsy()
    }
  })
})

describe('Biologie Neu-Qualität: Prüfer-Negativkontrolle', () => {
  const identity = (g: Topic['generate']) => withBioContentIds(g, 'bio:fixture')
  const goodItems = Array.from({ length: 20 }, (_, i) => i)
  const good: Topic['generate'] = (rng) => {
    const i = Math.floor(rng() * goodItems.length)
    return textTask({
      question: `Nenne den Fachbegriff Nummer ${i + 1} aus dem Testthema.`,
      accepted: [`begriff${i}`],
      solution: `begriff${i}`,
      explanation: `Der Fachbegriff Nummer ${i + 1} lautet begriff${i}.`,
      dedupeKey: `bio:fixture:t${i}`,
      fachwissen: bioFw(`Begriff ${i} steht für ein Testkonzept. Es wird in dieser Fixture nur zur Prüfung verwendet.`),
    })
  }

  it('gute Fixture besteht', () => {
    expect(bioNeuQualityIssues('fix-good', good, identity(good))).toEqual([])
  })

  it('zu kleiner Pool (< 13 Identitäten) und fehlende Runde schlagen an', () => {
    const tiny: Topic['generate'] = (rng) => {
      const i = Math.floor(rng() * 5)
      return good(() => i / 20 + 0.001)
    }
    const issues = bioNeuQualityIssues('fix-tiny', tiny, identity(tiny))
    expect(issues.some((m) => m.includes('verschiedene Identitäten'))).toBe(true)
    expect(issues.some((m) => m.includes('Runde'))).toBe(true)
  })

  it('MC-Anteil über 35 % schlägt an', () => {
    const mc: Topic['generate'] = (rng) => {
      const i = Math.floor(rng() * 20)
      return {
        ...choicePickTask({
          question: `Welche Antwort passt zu Nummer ${i}?`,
          choices: ['alpha', 'beta', 'gamma'],
          correct: 'alpha',
          solution: 'alpha',
          explanation: 'alpha ist richtig.',
          dedupeKey: `bio:fixture:mc${i}`,
          fachwissen: bioFw('Erster Satz zum Thema. Zweiter Satz zum Thema.'),
        }),
      }
    }
    const issues = bioNeuQualityIssues('fix-mc', mc, identity(mc))
    expect(issues.some((m) => m.includes('MC-Anteil'))).toBe(true)
  })

  it('falsches Präfix, fehlendes/kurzes Fachwissen und kaputte sampleAnswer schlagen an', () => {
    const bad: Topic['generate'] = (rng): Task => {
      const t = good(rng)
      return {
        ...t,
        dedupeKey: t.dedupeKey!.replace('bio:', 'xx:'),
        contentIds: undefined,
        fachwissen: { text: 'Nur ein Satz.', quelle: 'x', url: 'https://x.test' },
        sampleAnswer: { kind: 'value', value: 'ganz-falsch' },
      }
    }
    // resolved = roh (ohne bio:-Normalisierung), damit das Präfix-Problem sichtbar wird
    const issues = bioNeuQualityIssues('fix-bad', bad, bad)
    expect(issues.some((m) => m.includes('Präfix'))).toBe(true)
    expect(issues.some((m) => m.includes('Fachwissen < 2 Sätze'))).toBe(true)
    expect(issues.some((m) => m.includes('sampleAnswer'))).toBe(true)
  })
})

describe.each(BIOLOGIE_NEU_FILES.map((f) => [f.label, f] as const))('Biologie Neu-Qualität %s', (_label, file) => {
  const ids = Object.keys(file.generators)
  let hydrated: Map<string, { released?: boolean; neu?: boolean; outlineOnly?: boolean }>

  beforeAll(async () => {
    const grades = await hydratePackGrades(buildGymSachsenBiologiePack())
    hydrated = new Map()
    for (const g of grades) for (const a of g.areas) for (const t of a.topics) hydrated.set(t.id, t)
  })

  it('Generator aufgelöst (kein Stub), qualitativ in Ordnung', () => {
    for (const id of ids) {
      const raw = file.generators[id]!
      expect(raw, id).toBeTypeOf('function')
      // Kopie: die Bank allein (wie früher als Thema gespielt); Füllung: das Thema selbst.
      const resolved = isBiologieNeuCopy(id)
        ? biologieBlendSourcesOf(biologieNeuParentId(id))?.neu
        : resolveBiologieGenerate(id)
      expect(resolved, id).toBeTypeOf('function')
      expect(bioNeuQualityIssues(id, raw, resolved!)).toEqual([])
    }
  })

  it('Kopien: Fragen der Bank disjunkt zum bisherigen Parent-Generator (Frage + Lösung)', () => {
    for (const id of ids.filter(isBiologieNeuCopy)) {
      const parentId = biologieNeuParentId(id)
      const sources = biologieBlendSourcesOf(parentId)
      expect(sources, parentId).toBeTruthy()
      const parentGen = sources!.old
      const pair = (t: Task) => `${t.question}|${t.solution}`
      const mine = new Set(sample(`${id}#neu`, sources!.neu, 400).map(pair))
      const theirs = new Set(sample(`${parentId}#parent`, parentGen, 400).map(pair))
      const overlap = [...mine].filter((x) => theirs.has(x))
      expect(overlap.slice(0, 5), `${id} wiederholt Aufgaben von ${parentId}`).toEqual([])
    }
  })

  it('nach Hydration: Thema (bzw. Parent der Bank) freigegeben, ohne Neu-Badge, spielbar; kein __neu-Thema', () => {
    for (const id of ids) {
      const topicId = biologieNeuParentId(id)
      const t = hydrated.get(topicId)
      expect(t, `${topicId} fehlt in der Hydration`).toBeTruthy()
      expect(hydrated.has(`${topicId}__neu`), `${topicId}__neu darf kein Thema mehr sein`).toBe(false)
      expect(t!.released, topicId).toBe(true)
      expect(t!.neu, topicId).toBeFalsy()
      expect(t!.outlineOnly, topicId).toBeFalsy()
    }
  })

  it('Rng-Determinismus: gleicher Seed, gleiche Aufgabe', () => {
    for (const id of ids) {
      const gen = resolveBiologieGenerate(biologieNeuParentId(id))!
      expect(gen(createRng(7)).question, id).toBe(gen(createRng(7)).question)
    }
  })
})
