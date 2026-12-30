import { textTask } from './taskHelpers'
import { allGeschichteTopicIds } from './geschichteGymTopics'
import { GESCHICHTE_NEU_GENERATORS } from './geschichteNeuTopics'
import {
  blendGenerators,
  legacyNeuIdToParent,
  NEU_ID_SUFFIX,
  type NeuBlendWeights,
} from './mergeNeu'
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
import type { Topic } from './types'

/** Alle spielbaren Geschichte-Generatoren (K5–12, alle freigegeben). */
const GESCHICHTE_ALL_GENERATORS: Record<string, Topic['generate']> = {
  ...GESCHICHTE_K5_GENERATORS,
  ...GESCHICHTE_K5_NEU_TOPIC_GENERATORS,
  ...GESCHICHTE_K6_GENERATORS,
  ...GESCHICHTE_K6_REST_GENERATORS,
  ...GESCHICHTE_K7_GENERATORS,
  ...GESCHICHTE_K8_GENERATORS,
  ...GESCHICHTE_K9_GENERATORS,
  ...GESCHICHTE_K10_GENERATORS,
  ...GESCHICHTE_OBERSTUFE_GENERATORS,
  ...GESCHICHTE_DENSE_GENERATORS,
  ...GESCHICHTE_DENSE_K6_LB23_GENERATORS,
  ...GESCHICHTE_DENSE_UPPER_GENERATORS,
  // Neu-Banken bisher leerer Themen (unter eigener ID); `__neu`-Kopien werden unten eingemischt.
  ...Object.fromEntries(
    Object.entries(GESCHICHTE_NEU_GENERATORS).filter(([id]) => !id.endsWith(NEU_ID_SUFFIX)),
  ),
}

/**
 * Gewichte alt:neu je Parent-ID. Standard 1:1; nur eintragen, wo sonst eine Seite unter 25 %
 * einer 10er-Runde fällt (Messung: geschichteMergeShares.test.ts).
 */
export const GESCHICHTE_NEU_BLEND_OVERRIDES: Readonly<Record<string, NeuBlendWeights>> = {}

export const DEFAULT_GESCHICHTE_BLEND_WEIGHTS: NeuBlendWeights = { old: 1, neu: 1 }

/** Oberstufe: Die älteren Banken sind sachlich geprüft, aber leichter; die neuen Aufgaben kommen doppelt so oft. */
const OBERSTUFE_BLEND_WEIGHTS: NeuBlendWeights = { old: 1, neu: 2 }

export function geschichteBlendWeights(parentId: string): NeuBlendWeights {
  const override = GESCHICHTE_NEU_BLEND_OVERRIDES[parentId]
  if (override) return override
  return /^ge-(gk|lk)/.test(parentId) ? OBERSTUFE_BLEND_WEIGHTS : DEFAULT_GESCHICHTE_BLEND_WEIGHTS
}

export interface GeschichteBlendSources {
  /** Bisheriger Parent-Generator. */
  old: Topic['generate']
  /** Frühere `X__neu`-Bank. */
  neu: Topic['generate']
  weights: NeuBlendWeights
}

const BLEND_SOURCES = new Map<string, GeschichteBlendSources>()

/** Ursprüngliche Quellen eines gemergten Themas (für Pool-/Anteils-Messungen in Tests). */
export function geschichteBlendSourcesOf(parentId: string): GeschichteBlendSources | undefined {
  return BLEND_SOURCES.get(parentId)
}

/** Parent-IDs, die aus Parent-Generator + `__neu`-Bank gemischt werden. */
export function listGeschichteMergedIds(): string[] {
  return [...BLEND_SOURCES.keys()]
}

// `X__neu`-Banken sind keine Themen mehr; sie fließen in den Parent X (Merge, Freigabe Nutzer 30.12.2026).
for (const [copyId, neu] of Object.entries(GESCHICHTE_NEU_GENERATORS)) {
  if (!copyId.endsWith(NEU_ID_SUFFIX)) continue
  const parentId = legacyNeuIdToParent(copyId)
  const old = GESCHICHTE_ALL_GENERATORS[parentId]
  if (!old) throw new Error(`geschichteGenerators: Parent „${parentId}“ der Neu-Bank „${copyId}“ hat keinen Generator`)
  const weights = geschichteBlendWeights(parentId)
  GESCHICHTE_ALL_GENERATORS[parentId] = blendGenerators([
    { gen: old, weight: weights.old },
    { gen: neu, weight: weights.neu },
  ])
  BLEND_SOURCES.set(parentId, { old, neu, weights })
}

/** Platzhalter-Generator bis echte Geschichtsaufgaben vorliegen. */
function stubGenerate(title: string): Topic['generate'] {
  return () =>
    textTask({
      question: `Thema „${title}“ (Geschichte · Gymnasium Sachsen) — Übungsaufgaben folgen. Tippe „ok“.`,
      accepted: ['ok', '—', '-'],
      solution: 'ok',
      explanation:
        'Der Lehrplan ist vorbereitet, die Aufgabengeneratoren sind noch in Arbeit.',
    })
}

const STUBS: Record<string, Topic['generate']> = Object.fromEntries(
  allGeschichteTopicIds()
    .filter((id) => !GESCHICHTE_ALL_GENERATORS[id])
    .map((id) => [id, stubGenerate(id)]),
)

export function geschichteStubForTitle(title: string): Topic['generate'] {
  return stubGenerate(title)
}

export function resolveGeschichteGenerate(
  topicId: string,
  title?: string,
): Topic['generate'] | undefined {
  if (!topicId.startsWith('ge-')) return undefined
  // Alte `X__neu`-IDs (Klausur-Codes, Challenges, Lernstand) laufen auf den Parent X.
  const id = legacyNeuIdToParent(topicId)
  const real = GESCHICHTE_ALL_GENERATORS[id]
  if (real) return real
  if (STUBS[id]) return STUBS[id]
  if (title) return stubGenerate(title)
  return undefined
}

export function isGeschichteTopic(topicId: string): boolean {
  return topicId.startsWith('ge-')
}

export function isPlayableGeschichteTopic(topicId: string): boolean {
  return Boolean(GESCHICHTE_ALL_GENERATORS[legacyNeuIdToParent(topicId)])
}
