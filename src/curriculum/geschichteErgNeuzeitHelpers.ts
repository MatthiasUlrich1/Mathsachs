/**
 * Gemeinsame Bauhilfen der Ergänzungsgruppe „neuzeit“ (geschichteErgNeuzeit*.ts).
 * Belege: docs/lehrplan-mapping/geschichte-belege-erg-neuzeit.md.
 */
import type { Rng } from '../lib/rng'
import { bioFw, classifySlotsTask, matchTermsTask, shuffleChoices, sortChronologyTask } from './biologieHelpers'
import { sourceAnalysisTask, type SourceAnalysisTaskInput } from './sourceAnalysisTaskHelpers'
import { causeEffectTask, choicePickTask, multiSelectTask, sourceQuoteTask, textTask } from './taskHelpers'
import { timelineTask, type TimelineTaskInput } from './timelineTaskHelpers'
import type { Task, Topic } from './types'

export type Build = (rng: Rng) => Task
/** [Schlüssel, Fachwissen (verrät die Lösung nicht), Aufgabe, gemeinsame Fakt-ID] */
export type Item = [key: string, wissen: string, build: Build, fact?: string]

/** Wikipedia-Artikelname oder [Bezeichnung, Adresse] einer anderen Seite. */
export type Quelle = string | [label: string, url: string]

const quelle = (q: Quelle): [string, string] =>
  typeof q === 'string'
    ? [`Wikipedia: ${q}`, `https://de.wikipedia.org/wiki/${encodeURIComponent(q.replace(/ /g, '_'))}`]
    : q

/** `quellen` ordnet jedem Aufgaben-Schlüssel die inhaltlich passende Seite zu; `page` gilt als Ersatz. */
export function ergTopic(slug: string, page: string, items: Item[], quellen: Record<string, Quelle> = {}): Topic['generate'] {
  return (rng) => {
    const [key, wissen, build, fact] = items[Math.floor(rng() * items.length)]!
    const dedupeKey = `ge:erg:${slug}:${key}`
    const [label, url] = quelle(quellen[key] ?? page)
    return {
      ...build(rng),
      dedupeKey,
      contentIds: fact ? [dedupeKey, `ge:erg:${slug}:fakt:${fact}`] : [dedupeKey],
      fachwissen: bioFw(wissen, label, url),
    }
  }
}

const NO_FW = bioFw('')

export const mc = (question: string, correct: string, wrong: string[], explanation: string): Build => (rng) =>
  choicePickTask({ question, choices: shuffleChoices(rng, [correct, ...wrong], correct), correct, solution: correct, explanation })

export const multi = (question: string, correct: string[], wrong: string[], explanation: string): Build => () =>
  multiSelectTask({ question, choices: [...correct, ...wrong], correct, solution: correct.join('; '), explanation })

export const match = (question: string, pairs: [string, string][], distractor: string, explanation: string): Build => (rng) =>
  matchTermsTask(rng, {
    question,
    terms: pairs.map((p) => p[0]),
    meanings: pairs.map((p) => p[1]),
    distractor,
    solution: pairs.map((p) => `${p[0]} → ${p[1]}`).join('; '),
    explanation,
    fachwissen: NO_FW,
  })

/** Jeder Eintrag: [Aussage, Index der Gruppe]. */
export const classify = (question: string, groups: string[], entries: [string, number][], explanation: string): Build => (rng) =>
  classifySlotsTask(rng, {
    question,
    slotLabels: groups,
    itemLabels: entries.map((e) => e[0]),
    correctSlots: entries.map((e) => e[1]),
    solution: groups.map((g, i) => `${g}: ${entries.filter((e) => e[1] === i).map((e) => e[0]).join(', ')}`).join('; '),
    explanation,
    fachwissen: NO_FW,
  })

/** `labels` in der richtigen Reihenfolge. */
export const sort = (question: string, labels: string[], explanation: string): Build => (rng) =>
  sortChronologyTask(rng, { question, labels, solution: labels.join(' → '), explanation, fachwissen: NO_FW })

export const cause = (question: string, pairs: [string, string][], explanation: string): Build => (rng) => {
  const right = shuffleChoices(rng, pairs.map((p) => p[1]), pairs[0]![1])
  return causeEffectTask({
    question,
    left: pairs.map((p, i) => ({ id: `u${i}`, label: p[0] })),
    right: right.map((label) => ({ id: `w${pairs.findIndex((p) => p[1] === label)}`, label })),
    correctLinks: Object.fromEntries(pairs.map((_, i) => [`u${i}`, `w${i}`])),
    solution: pairs.map((p) => `${p[0]} → ${p[1]}`).join('; '),
    explanation,
  })
}

export const quote = (
  question: string,
  text: string,
  attribution: string,
  correct: string,
  wrong: string[],
  explanation: string,
): Build => (rng) =>
  sourceQuoteTask({
    question,
    sourceText: text,
    attribution,
    choices: shuffleChoices(rng, [correct, ...wrong], correct),
    correct,
    solution: correct,
    explanation,
  })

export const text = (question: string, accepted: string[], solution: string, explanation: string): Build => () =>
  textTask({ question, accepted, solution, explanation })

export const timeline = (input: TimelineTaskInput): Build => () => timelineTask(input)
export const source = (input: SourceAnalysisTaskInput): Build => () => sourceAnalysisTask(input)

/** Selbst geschriebene Texte sind immer als erfunden gekennzeichnet. */
export const example = (title: string) => ({
  author: 'TaskTrophy',
  title,
  year: 2026,
  reference: 'erfundener Beispieltext',
  kind: 'example' as const,
})
