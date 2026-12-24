/**
 * Qualitätstest der Geschichte-Neu-Banken (`<parent>__neu`-Kopien und gefüllte leere Themen).
 * Registrierung: `geschichteNeuFiles.ts` (Record je Datei, siehe dort).
 * Je Datei einzeln prüfbar: `npx vitest run geschichteNeuQuality -t "K5 Erg A"`.
 *
 * Solange keine Datei registriert ist, laufen nur die Gerüst- und Negativkontroll-Tests.
 */
import { beforeAll, describe, expect, it } from 'vitest'
import { createRng } from '../lib/rng'
import { resolveGeschichteGenerate } from './geschichteGenerators'
import { buildGymSachsenGeschichtePack } from './geschichteGymPack'
import { buildGeschichteGymOfficialGrades } from './geschichteGymTopics'
import { GESCHICHTE_NEU_FILES } from './geschichteNeuFiles'
import { geschichteNeuQualityIssues, isDanglingQuestion } from './geschichteNeuQualityCheck'
import {
  GESCHICHTE_NEU_GENERATORS,
  geschichteNeuParentId,
  isGeschichteNeuCopy,
  withGeschichteNeuTopics,
} from './geschichteNeuTopics'
import { hydratePackGrades } from './hydrate'
import { sample } from './physikQualityHelpers'
import { isPlaceholderNeuTopic } from './placeholderNeuIds'
import { choicePickTask, textTask } from './taskHelpers'
import type { Task, Topic } from './types'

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
        expect(isPlaceholderNeuTopic(parent), `${id}: Parent ist leer, unter eigener ID füllen`).toBe(false)
      } else {
        expect(byId.has(id), `${id}: Thema fehlt im Outline`).toBe(true)
        expect(isPlaceholderNeuTopic(id), `${id}: Thema mit eigener Bank darf nicht überschrieben werden`).toBe(true)
        expect(byId.get(id)!.released, id).toBe(false)
      }
    }
  })

  it('Anbindung: Kopie direkt hinter dem Parent, Kopie und Füllung gesperrt mit Neu-Kennzeichen', () => {
    const gen: Topic['generate'] = () => textTask({ question: 'x', accepted: ['x'], solution: 'x', explanation: 'x' })
    const grades = buildGeschichteGymOfficialGrades()
    expect(withGeschichteNeuTopics(grades, {})).toEqual(grades)
    const fill = basePackTopics().find((t) => isPlaceholderNeuTopic(t.id))!.id
    const parent = 'ge-k6-lb2-mittelalter'
    const topics = withGeschichteNeuTopics(grades, { [`${parent}__neu`]: gen, [fill]: gen }).flatMap((g) =>
      g.areas.flatMap((a) => a.topics),
    )
    const at = topics.findIndex((t) => t.id === parent)
    expect(topics[at]!.released).toBe(true)
    expect(topics[at + 1]).toMatchObject({ id: `${parent}__neu`, neu: true, released: false })
    expect(topics.find((t) => t.id === fill)).toMatchObject({ neu: true, released: false })
    expect(topics.length).toBe(basePackTopics().length + 1)
  })

  it('Pack: jede Neu-Bank ist als gesperrtes Neu-Thema vorhanden', () => {
    const all = buildGymSachsenGeschichtePack().official.flatMap((g) => g.areas.flatMap((a) => a.topics))
    for (const id of Object.keys(GESCHICHTE_NEU_GENERATORS)) {
      expect(all.find((t) => t.id === id), `${id} fehlt im Pack`).toMatchObject({ neu: true, released: false })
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
      expect(resolveGeschichteGenerate(id), id).toBe(file.generators[id])
      expect(geschichteNeuQualityIssues(id, file.generators[id]!)).toEqual([])
    }
  })

  it('Kopien: Fragen der Bank disjunkt zum Parent-Generator (Frage + Lösung)', () => {
    for (const id of ids.filter(isGeschichteNeuCopy)) {
      const parentId = geschichteNeuParentId(id)
      const pair = (t: Task) => `${t.question}|${t.solution}`
      const mine = new Set(sample(`${id}#neu`, file.generators[id]!, 400).map(pair))
      const theirs = new Set(sample(`${parentId}#parent`, resolveGeschichteGenerate(parentId)!, 400).map(pair))
      expect([...mine].filter((x) => theirs.has(x)).slice(0, 5), `${id} wiederholt Aufgaben`).toEqual([])
    }
  })

  it('nach Hydration: gesperrt, mit Neu-Kennzeichen, spielbar', () => {
    for (const id of ids) {
      const t = hydrated.get(id)
      expect(t, `${id} fehlt in der Hydration`).toBeTruthy()
      expect(t!.released, id).toBe(false)
      expect(t!.neu, id).toBe(true)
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
