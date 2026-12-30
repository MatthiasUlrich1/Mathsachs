/** Kleine Baukasten-Funktionen für die Ergänzungsthemen „Frühzeit, Antike, Grundlagen“. */
import type { Rng } from '../lib/rng'
import { bioFw, classifySlotsTask, matchTermsTask, shuffleChoices, sortChronologyTask } from './biologieHelpers'
import type { GeschichteErgTopic } from './geschichteErgaenzung'
import { historyMapTask, type HistoryMapTaskInput } from './historyMapTaskHelpers'
import { sourceAnalysisTask, type SourceAnalysisTaskInput } from './sourceAnalysisTaskHelpers'
import { causeEffectTask, choicePickTask, multiSelectTask, textTask } from './taskHelpers'
import { timelineTask, type TimelineTaskInput } from './timelineTaskHelpers'
import type { Task, Topic } from './types'

type Build = (rng: Rng) => Task
/** [Schlüssel, Fachwissen (verrät die Lösung nicht), Aufgabe, gemeinsame Inhalte: höchstens eine je Runde] */
export type Item = [key: string, wissen: string, build: Build, shared?: string[]]

export function ergTopic(
  slug: string,
  title: string,
  level: GeschichteErgTopic['level'],
  page: string,
  items: Item[],
  /** Abweichende Belegseite je Aufgabenschlüssel. */
  pages: Record<string, string> = {},
): GeschichteErgTopic {
  const generate: Topic['generate'] = (rng) => {
    const [key, wissen, build, shared] = items[Math.floor(rng() * items.length)]!
    const dedupeKey = `ge:erg:${slug}:${key}`
    const seite = pages[key] ?? page
    const url = `https://de.wikipedia.org/wiki/${encodeURIComponent(seite.replace(/ /g, '_'))}`
    return { ...build(rng), dedupeKey, contentIds: [dedupeKey, ...(shared ?? []).map((s) => `ge:erg:${slug}:${s}`)], fachwissen: bioFw(wissen, `Wikipedia: ${seite}`, url) }
  }
  return { id: `ge-erg-${slug}`, title, level, generate }
}

const NO_FW = bioFw('')

export const mc = (question: string, correct: string, wrong: string[], explanation: string): Build => (rng) =>
  choicePickTask({ question, choices: shuffleChoices(rng, [correct, ...wrong], correct), correct, solution: correct, explanation })

export const multi = (question: string, correct: string[], wrong: string[], explanation: string): Build => (rng) =>
  multiSelectTask({
    question,
    choices: shuffleChoices(rng, [...correct, ...wrong], correct[0]!),
    correct,
    solution: correct.join('; '),
    explanation,
  })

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

/** Freie Eingabe; die erste Variante ist die Musterlösung. */
export const word = (question: string, accepted: string[], explanation: string): Build => () =>
  textTask({ question, accepted, solution: accepted[0]!, explanation })

export const timeline = (input: TimelineTaskInput): Build => () => timelineTask(input)
export const source = (input: SourceAnalysisTaskInput): Build => () => sourceAnalysisTask(input)
export const map = (input: HistoryMapTaskInput): Build => () => historyMapTask(input)

/** Selbst geschriebene Texte sind immer als erfunden gekennzeichnet. */
export const example = (title: string, year: number) => ({
  author: 'TaskTrophy',
  title,
  year,
  reference: 'erfundener Beispieltext',
  kind: 'example' as const,
})
