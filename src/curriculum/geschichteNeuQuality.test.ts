/**
 * Qualitätstest der Geschichte-Neu-Banken (`<parent>__neu`-Kopien und gefüllte leere Themen).
 * Registrierung: `geschichteNeuFiles.ts` (Record je Datei, siehe dort).
 * Je Datei einzeln prüfbar: `npx vitest run geschichteNeuQuality -t "K5 Erg A"`.
 *
 * Solange keine Datei registriert ist, laufen nur die Gerüst- und Negativkontroll-Tests.
 */
import { beforeAll, describe, expect, it } from 'vitest'
import { createRng } from '../lib/rng'
import { geschichteBlendSourcesOf, resolveGeschichteGenerate } from './geschichteGenerators'
import { buildGymSachsenGeschichtePack } from './geschichteGymPack'
import { buildGeschichteGymOfficialGrades } from './geschichteGymTopics'
import { GESCHICHTE_NEU_FILES } from './geschichteNeuFiles'
import { GESCHICHTE_K5_GENERATORS } from './geschichte5'
import { GESCHICHTE_K5_NEU_TOPIC_GENERATORS } from './geschichteK5NeuTopics'
import { GESCHICHTE_K6_GENERATORS } from './geschichte6'
import { GESCHICHTE_K6_REST_GENERATORS } from './geschichte6Rest'
import { GESCHICHTE_K7_GENERATORS } from './geschichte7'
import { GESCHICHTE_K8_GENERATORS } from './geschichte8'
import { GESCHICHTE_K9_GENERATORS } from './geschichte9'
import { GESCHICHTE_K10_GENERATORS } from './geschichte10'
import { GESCHICHTE_OBERSTUFE_GENERATORS } from './geschichteOberstufe'
import { GESCHICHTE_DENSE_GENERATORS } from './geschichteDense'
import { GESCHICHTE_DENSE_K6_LB23_GENERATORS } from './geschichteDenseK6Lb23'
import { GESCHICHTE_DENSE_UPPER_GENERATORS } from './geschichteDenseUpper'
import { geschichteNeuQualityIssues, isDanglingQuestion } from './geschichteNeuQualityCheck'
import {
  GESCHICHTE_NEU_GENERATORS,
  geschichteNeuParentId,
  isGeschichteNeuCopy,
  isGeschichteNeuFill,
} from './geschichteNeuTopics'
import { hydratePackGrades } from './hydrate'
import { sample } from './physikQualityHelpers'
import { choicePickTask, textTask } from './taskHelpers'
import type { Task, Topic } from './types'

/** Alle handgeschriebenen Alt-Generatoren (Füllungen dürfen keinen davon überschreiben). */
const OLD_GENERATOR_IDS = new Set(
  [
    GESCHICHTE_K5_GENERATORS,
    GESCHICHTE_K5_NEU_TOPIC_GENERATORS,
    GESCHICHTE_K6_GENERATORS,
    GESCHICHTE_K6_REST_GENERATORS,
    GESCHICHTE_K7_GENERATORS,
    GESCHICHTE_K8_GENERATORS,
    GESCHICHTE_K9_GENERATORS,
    GESCHICHTE_K10_GENERATORS,
    GESCHICHTE_OBERSTUFE_GENERATORS,
    GESCHICHTE_DENSE_GENERATORS,
    GESCHICHTE_DENSE_K6_LB23_GENERATORS,
    GESCHICHTE_DENSE_UPPER_GENERATORS,
  ].flatMap((record) => Object.keys(record)),
)

const basePackTopics = () =>
  buildGeschichteGymOfficialGrades().flatMap((g) => g.areas.flatMap((a) => a.topics))

describe('Geschichte Neu-Registry (global)', () => {
  it('Labels eindeutig, keine ID doppelt registriert', () => {
    const labels = new Set<string>()
    const ids = new Set<string>()
    for (const f of GESCHICHTE_NEU_FILES) {
      expect(labels.has(f.label), `Label doppelt: ${f.label}`).toBe(false)
      labels.add(f.label)
      for (const id of Object.keys(f.generators)) {
        expect(ids.has(id), `ID doppelt registriert: ${id}`).toBe(false)
        ids.add(id)
      }
    }
    expect([...ids].sort()).toEqual(Object.keys(GESCHICHTE_NEU_GENERATORS).sort())
  })

  it('Kopien haben einen Parent im Outline, Füllungen sind leere Themen', () => {
    const byId = new Map(basePackTopics().map((t) => [t.id, t]))
    for (const id of Object.keys(GESCHICHTE_NEU_GENERATORS)) {
      expect(id.startsWith('ge-'), id).toBe(true)
      if (isGeschichteNeuCopy(id)) {
        const parent = geschichteNeuParentId(id)
        expect(byId.has(parent), `${id}: Parent ${parent} fehlt im Outline`).toBe(true)
        expect(isGeschichteNeuFill(parent), `${id}: Parent ist leer, unter eigener ID füllen`).toBe(false)
      } else {
        expect(byId.has(id), `${id}: Thema fehlt im Outline`).toBe(true)
        expect(OLD_GENERATOR_IDS.has(id), `${id}: Thema mit eigener Bank darf nicht überschrieben werden`).toBe(false)
        expect(byId.get(id)!.released, id).toBe(true)
      }
    }
  })

  it('Pack: Füllungen und gemischte Parents sind freigegeben, keine __neu-Themen', () => {
    const all = buildGymSachsenGeschichtePack().official.flatMap((g) => g.areas.flatMap((a) => a.topics))
    const byId = new Map(all.map((t) => [t.id, t]))
    for (const id of Object.keys(GESCHICHTE_NEU_GENERATORS)) {
      const topicId = geschichteNeuParentId(id)
      expect(byId.get(topicId), `${topicId} fehlt im Pack`).toMatchObject({ released: true })
      expect(byId.get(topicId)!.neu, topicId).toBeFalsy()
      if (isGeschichteNeuCopy(id)) expect(byId.has(id), id).toBe(false)
    }
  })
})

describe('Geschichte Neu-Qualität: Prüfer-Negativkontrolle', () => {
  const fw = {
    text: 'Die Fixture steht für ein erfundenes Testkonzept. Sie wird ausschließlich zur Prüfung verwendet.',
    quelle: 'Test',
    url: 'https://example.test',
  }
  const good: Topic['generate'] = (rng) => {
    const i = Math.floor(rng() * 20)
    return textTask({
      question: `Nenne den Fachbegriff Nummer ${i + 1} aus dem Testthema.`,
      accepted: [`begriff${i}`],
      solution: `begriff${i}`,
      explanation: `Der Fachbegriff Nummer ${i + 1} lautet begriff${i}.`,
      dedupeKey: `ge:fixture:t${i}`,
      fachwissen: fw,
    })
  }

  it('gute Fixture besteht (bis auf die Interaktionsarten)', () => {
    expect(geschichteNeuQualityIssues('fix-good', good, { minKinds: 1 })).toEqual([])
    expect(geschichteNeuQualityIssues('fix-good', good).join()).toContain('Interaktionsarten')
  })

  it('zu kleiner Pool und fehlende Runde schlagen an', () => {
    const tiny: Topic['generate'] = (rng) => {
      const i = Math.floor(rng() * 5)
      return good(() => i / 20 + 0.001)
    }
    const issues = geschichteNeuQualityIssues('fix-tiny', tiny)
    expect(issues.some((m) => m.includes('verschiedene Identitäten'))).toBe(true)
    expect(issues.some((m) => m.includes('Runde'))).toBe(true)
  })

  it('Auswahl-Anteil über 35 % schlägt an', () => {
    const mc: Topic['generate'] = (rng) => {
      const i = Math.floor(rng() * 20)
      return choicePickTask({
        question: `Welche Antwort passt zu Nummer ${i}?`,
        choices: ['alpha', 'beta', 'gamma'],
        correct: 'alpha',
        solution: 'alpha',
        explanation: 'alpha ist richtig.',
        dedupeKey: `ge:fixture:mc${i}`,
        fachwissen: fw,
      })
    }
    expect(geschichteNeuQualityIssues('fix-mc', mc).some((m) => m.includes('Auswahl-Anteil'))).toBe(true)
  })

  it('Frage ohne Bezug wird erkannt, Bezug in der Frage ist in Ordnung', () => {
    expect(isDanglingQuestion('Wie heißt diese Glaubensgemeinschaft?')).toBe(true)
    expect(isDanglingQuestion('In welcher Berliner Straße fand dieser Protest statt?')).toBe(true)
    expect(isDanglingQuestion('Der Staat verlieh Müttern ein Abzeichen. Wie nannte man diese Auszeichnung?')).toBe(false)
    expect(isDanglingQuestion('Wie hieß dieses Gesetz, mit dem die USA Kriegsmaterial verliehen?')).toBe(false)
  })

  it('falsches Präfix, Füllsatz, fachfremder Satz und kaputte sampleAnswer schlagen an', () => {
    const bad: Topic['generate'] = (rng): Task => {
      const t = good(rng)
      return {
        ...t,
        dedupeKey: t.dedupeKey!.replace('ge:', 'xx:'),
        contentIds: undefined,
        fachwissen: {
          ...fw,
          text: 'So lassen sich Ursachen, Folgen und Deutungen einordnen. Biologische Merkmale lassen sich am Bau erkennen.',
        },
        sampleAnswer: { kind: 'value', value: 'ganz-falsch' },
      }
    }
    const issues = geschichteNeuQualityIssues('fix-bad', bad)
    for (const part of ['Präfix', 'Füllsatz', 'fachfremder Satz', 'sampleAnswer']) {
      expect(issues.some((m) => m.includes(part)), part).toBe(true)
    }
  })
})

describe.each(GESCHICHTE_NEU_FILES.map((f) => [f.label, f] as const))('Geschichte Neu-Qualität %s', (_label, file) => {
  const ids = Object.keys(file.generators)
  let hydrated: Map<string, { released?: boolean; neu?: boolean; outlineOnly?: boolean }>

  beforeAll(async () => {
    const grades = await hydratePackGrades(buildGymSachsenGeschichtePack())
    hydrated = new Map()
    for (const g of grades) for (const a of g.areas) for (const t of a.topics) hydrated.set(t.id, t)
  })

  it('Generator aufgelöst (kein Stub), qualitativ in Ordnung', () => {
    for (const id of ids) {
      // Füllung: direkt aufgelöst; Kopie: als Neu-Seite der Mischung im Parent.
      const wired = isGeschichteNeuCopy(id)
        ? geschichteBlendSourcesOf(geschichteNeuParentId(id))?.neu
        : resolveGeschichteGenerate(id)
      expect(wired, id).toBe(file.generators[id])
      expect(geschichteNeuQualityIssues(id, file.generators[id]!)).toEqual([])
    }
  })

  it('Kopien: Fragen der Bank disjunkt zum Parent-Generator (Frage + Lösung)', () => {
    for (const id of ids.filter(isGeschichteNeuCopy)) {
      const parentId = geschichteNeuParentId(id)
      const pair = (t: Task) => `${t.question}|${t.solution}`
      const mine = new Set(sample(`${id}#neu`, file.generators[id]!, 400).map(pair))
      const theirs = new Set(sample(`${parentId}#parent`, geschichteBlendSourcesOf(parentId)!.old, 400).map(pair))
      expect([...mine].filter((x) => theirs.has(x)).slice(0, 5), `${id} wiederholt Aufgaben`).toEqual([])
    }
  })

  it('nach Hydration: freigegeben, ohne Neu-Kennzeichen, spielbar', () => {
    for (const id of ids) {
      const t = hydrated.get(geschichteNeuParentId(id))
      expect(t, `${id} fehlt in der Hydration`).toBeTruthy()
      expect(t!.released, id).toBe(true)
      expect(t!.neu, id).toBeFalsy()
      expect(t!.outlineOnly, id).toBeFalsy()
    }
  })

  it('Rng-Determinismus: gleicher Seed, gleiche Aufgabe', () => {
    for (const id of ids) {
      const gen = file.generators[id]!
      expect(gen(createRng(7)).question, id).toBe(gen(createRng(7)).question)
    }
  })
})
