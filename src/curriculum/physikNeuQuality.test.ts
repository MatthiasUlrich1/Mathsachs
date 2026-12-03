/**
 * Qualitätstest der Physik-Neu-Banken (K6/K7 mit `X__neu`-Banken, die seit dem Merge im Parent X stecken; K8–K10 und JGS 11/12 GK/LK
 * für ehemals leere Themen), je Neu-Datei einzeln prüfbar. Alle Themen sind seit 03.12.2026 freigegeben (Nutzer-Freigabe):
 *   npx vitest run physikNeuQuality -t "K6 LB1"   (Labels: K6/K7 LB1..LB4, LBW; K8/K9 LB1..LB4, LBW; K10 LB1N, LB1..LB5, LBW; J11GK LB1..LB5, LBW; J12GK LB1..LB4, LBW)
 *
 * Leistungskurs: Labels J11LK LB1..LB11, LBW und J12LK LB1, LB2, LB4..LB7, LBW. -t ist ein Teilstring-Filter;
 * „J11LK LB1“ träfe auch LB10 und LB11. Deshalb immer mit Doppelpunkt filtern (jeder Testname enthält „<Label>:“):
 *   npx vitest run physikNeuQuality -t "J11LK LB1:"    npx vitest run physikNeuQuality -t "J12LK LBW:"
 *
 * Solange eine Datei nur ein leeres Gerüst ist, sind ihre Tests erwartbar rot.
 */
import { beforeAll, describe, expect, it } from 'vitest'
import { createRng } from '../lib/rng'
import { gapQualityIssues } from './gapQuality'
import { hydratePackGrades } from './hydrate'
import {
  PHYSIK_HAND_WRITTEN_GENERATORS,
  PHYSIK_NEU_GENERATORS,
  PHYSIK_NEU_MANAGED_IDS,
  isPhysikNeuFilled,
  physikBlendSourcesOf,
  resolvePhysikGenerate,
} from './physikGenerators'
import { PHYSIK_K6_LB1_NEU_GENERATORS, PHYSIK_K6_LB1_NEU_TOPIC_IDS } from './physikK6Lb1NeuTopics'
import { PHYSIK_K6_LB2_NEU_GENERATORS, PHYSIK_K6_LB2_NEU_TOPIC_IDS } from './physikK6Lb2NeuTopics'
import { PHYSIK_K6_LB3_NEU_GENERATORS, PHYSIK_K6_LB3_NEU_TOPIC_IDS } from './physikK6Lb3NeuTopics'
import { PHYSIK_K6_LB4_NEU_GENERATORS, PHYSIK_K6_LB4_NEU_TOPIC_IDS } from './physikK6Lb4NeuTopics'
import { PHYSIK_K6_LBW_NEU_GENERATORS, PHYSIK_K6_LBW_NEU_TOPIC_IDS } from './physikK6LbwNeuTopics'
import { PHYSIK_K7_LB1_NEU_GENERATORS, PHYSIK_K7_LB1_NEU_TOPIC_IDS } from './physikK7Lb1NeuTopics'
import { PHYSIK_K7_LB2_NEU_GENERATORS, PHYSIK_K7_LB2_NEU_TOPIC_IDS } from './physikK7Lb2NeuTopics'
import { PHYSIK_K7_LB3_NEU_GENERATORS, PHYSIK_K7_LB3_NEU_TOPIC_IDS } from './physikK7Lb3NeuTopics'
import { PHYSIK_K7_LBW_NEU_GENERATORS, PHYSIK_K7_LBW_NEU_TOPIC_IDS } from './physikK7LbwNeuTopics'
import { PHYSIK_K8_LB1_NEU_GENERATORS, PHYSIK_K8_LB1_NEU_TOPIC_IDS } from './physikK8Lb1NeuTopics'
import { PHYSIK_K8_LB2_NEU_GENERATORS, PHYSIK_K8_LB2_NEU_TOPIC_IDS } from './physikK8Lb2NeuTopics'
import { PHYSIK_K8_LB3_NEU_GENERATORS, PHYSIK_K8_LB3_NEU_TOPIC_IDS } from './physikK8Lb3NeuTopics'
import { PHYSIK_K8_LB4_NEU_GENERATORS, PHYSIK_K8_LB4_NEU_TOPIC_IDS } from './physikK8Lb4NeuTopics'
import { PHYSIK_K8_LBW_NEU_GENERATORS, PHYSIK_K8_LBW_NEU_TOPIC_IDS } from './physikK8LbwNeuTopics'
import { PHYSIK_K9_LB1_NEU_GENERATORS, PHYSIK_K9_LB1_NEU_TOPIC_IDS } from './physikK9Lb1NeuTopics'
import { PHYSIK_K9_LB2_NEU_GENERATORS, PHYSIK_K9_LB2_NEU_TOPIC_IDS } from './physikK9Lb2NeuTopics'
import { PHYSIK_K9_LB3_NEU_GENERATORS, PHYSIK_K9_LB3_NEU_TOPIC_IDS } from './physikK9Lb3NeuTopics'
import { PHYSIK_K9_LB4_NEU_GENERATORS, PHYSIK_K9_LB4_NEU_TOPIC_IDS } from './physikK9Lb4NeuTopics'
import { PHYSIK_K9_LBW_NEU_GENERATORS, PHYSIK_K9_LBW_NEU_TOPIC_IDS } from './physikK9LbwNeuTopics'
import { PHYSIK_K10_LB1N_NEU_GENERATORS, PHYSIK_K10_LB1N_NEU_TOPIC_IDS } from './physikK10Lb1nNeuTopics'
import { PHYSIK_K10_LB1_NEU_GENERATORS, PHYSIK_K10_LB1_NEU_TOPIC_IDS } from './physikK10Lb1NeuTopics'
import { PHYSIK_K10_LB2_NEU_GENERATORS, PHYSIK_K10_LB2_NEU_TOPIC_IDS } from './physikK10Lb2NeuTopics'
import { PHYSIK_K10_LB3_NEU_GENERATORS, PHYSIK_K10_LB3_NEU_TOPIC_IDS } from './physikK10Lb3NeuTopics'
import { PHYSIK_K10_LB4_NEU_GENERATORS, PHYSIK_K10_LB4_NEU_TOPIC_IDS } from './physikK10Lb4NeuTopics'
import { PHYSIK_K10_LB5_NEU_GENERATORS, PHYSIK_K10_LB5_NEU_TOPIC_IDS } from './physikK10Lb5NeuTopics'
import { PHYSIK_K10_LBW_NEU_GENERATORS, PHYSIK_K10_LBW_NEU_TOPIC_IDS } from './physikK10LbwNeuTopics'
import { PHYSIK_J11GK_LB1_NEU_GENERATORS, PHYSIK_J11GK_LB1_NEU_TOPIC_IDS } from './physikJ11gkLb1NeuTopics'
import { PHYSIK_J11GK_LB2_NEU_GENERATORS, PHYSIK_J11GK_LB2_NEU_TOPIC_IDS } from './physikJ11gkLb2NeuTopics'
import { PHYSIK_J11GK_LB3_NEU_GENERATORS, PHYSIK_J11GK_LB3_NEU_TOPIC_IDS } from './physikJ11gkLb3NeuTopics'
import { PHYSIK_J11GK_LB4_NEU_GENERATORS, PHYSIK_J11GK_LB4_NEU_TOPIC_IDS } from './physikJ11gkLb4NeuTopics'
import { PHYSIK_J11GK_LB5_NEU_GENERATORS, PHYSIK_J11GK_LB5_NEU_TOPIC_IDS } from './physikJ11gkLb5NeuTopics'
import { PHYSIK_J11GK_LBW_NEU_GENERATORS, PHYSIK_J11GK_LBW_NEU_TOPIC_IDS } from './physikJ11gkLbwNeuTopics'
import { PHYSIK_J12GK_LB1_NEU_GENERATORS, PHYSIK_J12GK_LB1_NEU_TOPIC_IDS } from './physikJ12gkLb1NeuTopics'
import { PHYSIK_J12GK_LB2_NEU_GENERATORS, PHYSIK_J12GK_LB2_NEU_TOPIC_IDS } from './physikJ12gkLb2NeuTopics'
import { PHYSIK_J12GK_LB3_NEU_GENERATORS, PHYSIK_J12GK_LB3_NEU_TOPIC_IDS } from './physikJ12gkLb3NeuTopics'
import { PHYSIK_J12GK_LB4_NEU_GENERATORS, PHYSIK_J12GK_LB4_NEU_TOPIC_IDS } from './physikJ12gkLb4NeuTopics'
import { PHYSIK_J12GK_LBW_NEU_GENERATORS, PHYSIK_J12GK_LBW_NEU_TOPIC_IDS } from './physikJ12gkLbwNeuTopics'
import { PHYSIK_J11LK_LB1_NEU_GENERATORS, PHYSIK_J11LK_LB1_NEU_TOPIC_IDS } from './physikJ11lkLb1NeuTopics'
import { PHYSIK_J11LK_LB2_NEU_GENERATORS, PHYSIK_J11LK_LB2_NEU_TOPIC_IDS } from './physikJ11lkLb2NeuTopics'
import { PHYSIK_J11LK_LB3_NEU_GENERATORS, PHYSIK_J11LK_LB3_NEU_TOPIC_IDS } from './physikJ11lkLb3NeuTopics'
import { PHYSIK_J11LK_LB4_NEU_GENERATORS, PHYSIK_J11LK_LB4_NEU_TOPIC_IDS } from './physikJ11lkLb4NeuTopics'
import { PHYSIK_J11LK_LB5_NEU_GENERATORS, PHYSIK_J11LK_LB5_NEU_TOPIC_IDS } from './physikJ11lkLb5NeuTopics'
import { PHYSIK_J11LK_LB6_NEU_GENERATORS, PHYSIK_J11LK_LB6_NEU_TOPIC_IDS } from './physikJ11lkLb6NeuTopics'
import { PHYSIK_J11LK_LB7_NEU_GENERATORS, PHYSIK_J11LK_LB7_NEU_TOPIC_IDS } from './physikJ11lkLb7NeuTopics'
import { PHYSIK_J11LK_LB8_NEU_GENERATORS, PHYSIK_J11LK_LB8_NEU_TOPIC_IDS } from './physikJ11lkLb8NeuTopics'
import { PHYSIK_J11LK_LB9_NEU_GENERATORS, PHYSIK_J11LK_LB9_NEU_TOPIC_IDS } from './physikJ11lkLb9NeuTopics'
import { PHYSIK_J11LK_LB10_NEU_GENERATORS, PHYSIK_J11LK_LB10_NEU_TOPIC_IDS } from './physikJ11lkLb10NeuTopics'
import { PHYSIK_J11LK_LB11_NEU_GENERATORS, PHYSIK_J11LK_LB11_NEU_TOPIC_IDS } from './physikJ11lkLb11NeuTopics'
import { PHYSIK_J11LK_LBW_NEU_GENERATORS, PHYSIK_J11LK_LBW_NEU_TOPIC_IDS } from './physikJ11lkLbwNeuTopics'
import { PHYSIK_J12LK_LB1_NEU_GENERATORS, PHYSIK_J12LK_LB1_NEU_TOPIC_IDS } from './physikJ12lkLb1NeuTopics'
import { PHYSIK_J12LK_LB2_NEU_GENERATORS, PHYSIK_J12LK_LB2_NEU_TOPIC_IDS } from './physikJ12lkLb2NeuTopics'
import { PHYSIK_J12LK_LB4_NEU_GENERATORS, PHYSIK_J12LK_LB4_NEU_TOPIC_IDS } from './physikJ12lkLb4NeuTopics'
import { PHYSIK_J12LK_LB5_NEU_GENERATORS, PHYSIK_J12LK_LB5_NEU_TOPIC_IDS } from './physikJ12lkLb5NeuTopics'
import { PHYSIK_J12LK_LB6_NEU_GENERATORS, PHYSIK_J12LK_LB6_NEU_TOPIC_IDS } from './physikJ12lkLb6NeuTopics'
import { PHYSIK_J12LK_LB7_NEU_GENERATORS, PHYSIK_J12LK_LB7_NEU_TOPIC_IDS } from './physikJ12lkLb7NeuTopics'
import { PHYSIK_J12LK_LBW_NEU_GENERATORS, PHYSIK_J12LK_LBW_NEU_TOPIC_IDS } from './physikJ12lkLbwNeuTopics'
import { buildGymSachsenPhysikPack } from './physikGymPack'
import { buildUniqueTaskRound, normalizeTaskText, taskContentIds, taskFingerprint } from './uniqueRound'
import type { Task, Topic } from './types'

interface NeuFile {
  label: string
  ids: readonly string[]
  generators: Record<string, Topic['generate']>
}

const FILES: NeuFile[] = [
  { label: 'K6 LB1', ids: PHYSIK_K6_LB1_NEU_TOPIC_IDS, generators: PHYSIK_K6_LB1_NEU_GENERATORS },
  { label: 'K6 LB2', ids: PHYSIK_K6_LB2_NEU_TOPIC_IDS, generators: PHYSIK_K6_LB2_NEU_GENERATORS },
  { label: 'K6 LB3', ids: PHYSIK_K6_LB3_NEU_TOPIC_IDS, generators: PHYSIK_K6_LB3_NEU_GENERATORS },
  { label: 'K6 LB4', ids: PHYSIK_K6_LB4_NEU_TOPIC_IDS, generators: PHYSIK_K6_LB4_NEU_GENERATORS },
  { label: 'K6 LBW', ids: PHYSIK_K6_LBW_NEU_TOPIC_IDS, generators: PHYSIK_K6_LBW_NEU_GENERATORS },
  { label: 'K7 LB1', ids: PHYSIK_K7_LB1_NEU_TOPIC_IDS, generators: PHYSIK_K7_LB1_NEU_GENERATORS },
  { label: 'K7 LB2', ids: PHYSIK_K7_LB2_NEU_TOPIC_IDS, generators: PHYSIK_K7_LB2_NEU_GENERATORS },
  { label: 'K7 LB3', ids: PHYSIK_K7_LB3_NEU_TOPIC_IDS, generators: PHYSIK_K7_LB3_NEU_GENERATORS },
  { label: 'K7 LBW', ids: PHYSIK_K7_LBW_NEU_TOPIC_IDS, generators: PHYSIK_K7_LBW_NEU_GENERATORS },
  { label: 'K8 LB1', ids: PHYSIK_K8_LB1_NEU_TOPIC_IDS, generators: PHYSIK_K8_LB1_NEU_GENERATORS },
  { label: 'K8 LB2', ids: PHYSIK_K8_LB2_NEU_TOPIC_IDS, generators: PHYSIK_K8_LB2_NEU_GENERATORS },
  { label: 'K8 LB3', ids: PHYSIK_K8_LB3_NEU_TOPIC_IDS, generators: PHYSIK_K8_LB3_NEU_GENERATORS },
  { label: 'K8 LB4', ids: PHYSIK_K8_LB4_NEU_TOPIC_IDS, generators: PHYSIK_K8_LB4_NEU_GENERATORS },
  { label: 'K8 LBW', ids: PHYSIK_K8_LBW_NEU_TOPIC_IDS, generators: PHYSIK_K8_LBW_NEU_GENERATORS },
  { label: 'K9 LB1', ids: PHYSIK_K9_LB1_NEU_TOPIC_IDS, generators: PHYSIK_K9_LB1_NEU_GENERATORS },
  { label: 'K9 LB2', ids: PHYSIK_K9_LB2_NEU_TOPIC_IDS, generators: PHYSIK_K9_LB2_NEU_GENERATORS },
  { label: 'K9 LB3', ids: PHYSIK_K9_LB3_NEU_TOPIC_IDS, generators: PHYSIK_K9_LB3_NEU_GENERATORS },
  { label: 'K9 LB4', ids: PHYSIK_K9_LB4_NEU_TOPIC_IDS, generators: PHYSIK_K9_LB4_NEU_GENERATORS },
  { label: 'K9 LBW', ids: PHYSIK_K9_LBW_NEU_TOPIC_IDS, generators: PHYSIK_K9_LBW_NEU_GENERATORS },
  { label: 'K10 LB1N', ids: PHYSIK_K10_LB1N_NEU_TOPIC_IDS, generators: PHYSIK_K10_LB1N_NEU_GENERATORS },
  { label: 'K10 LB1', ids: PHYSIK_K10_LB1_NEU_TOPIC_IDS, generators: PHYSIK_K10_LB1_NEU_GENERATORS },
  { label: 'K10 LB2', ids: PHYSIK_K10_LB2_NEU_TOPIC_IDS, generators: PHYSIK_K10_LB2_NEU_GENERATORS },
  { label: 'K10 LB3', ids: PHYSIK_K10_LB3_NEU_TOPIC_IDS, generators: PHYSIK_K10_LB3_NEU_GENERATORS },
  { label: 'K10 LB4', ids: PHYSIK_K10_LB4_NEU_TOPIC_IDS, generators: PHYSIK_K10_LB4_NEU_GENERATORS },
  { label: 'K10 LB5', ids: PHYSIK_K10_LB5_NEU_TOPIC_IDS, generators: PHYSIK_K10_LB5_NEU_GENERATORS },
  { label: 'K10 LBW', ids: PHYSIK_K10_LBW_NEU_TOPIC_IDS, generators: PHYSIK_K10_LBW_NEU_GENERATORS },
  { label: 'J11GK LB1', ids: PHYSIK_J11GK_LB1_NEU_TOPIC_IDS, generators: PHYSIK_J11GK_LB1_NEU_GENERATORS },
  { label: 'J11GK LB2', ids: PHYSIK_J11GK_LB2_NEU_TOPIC_IDS, generators: PHYSIK_J11GK_LB2_NEU_GENERATORS },
  { label: 'J11GK LB3', ids: PHYSIK_J11GK_LB3_NEU_TOPIC_IDS, generators: PHYSIK_J11GK_LB3_NEU_GENERATORS },
  { label: 'J11GK LB4', ids: PHYSIK_J11GK_LB4_NEU_TOPIC_IDS, generators: PHYSIK_J11GK_LB4_NEU_GENERATORS },
  { label: 'J11GK LB5', ids: PHYSIK_J11GK_LB5_NEU_TOPIC_IDS, generators: PHYSIK_J11GK_LB5_NEU_GENERATORS },
  { label: 'J11GK LBW', ids: PHYSIK_J11GK_LBW_NEU_TOPIC_IDS, generators: PHYSIK_J11GK_LBW_NEU_GENERATORS },
  { label: 'J12GK LB1', ids: PHYSIK_J12GK_LB1_NEU_TOPIC_IDS, generators: PHYSIK_J12GK_LB1_NEU_GENERATORS },
  { label: 'J12GK LB2', ids: PHYSIK_J12GK_LB2_NEU_TOPIC_IDS, generators: PHYSIK_J12GK_LB2_NEU_GENERATORS },
  { label: 'J12GK LB3', ids: PHYSIK_J12GK_LB3_NEU_TOPIC_IDS, generators: PHYSIK_J12GK_LB3_NEU_GENERATORS },
  { label: 'J12GK LB4', ids: PHYSIK_J12GK_LB4_NEU_TOPIC_IDS, generators: PHYSIK_J12GK_LB4_NEU_GENERATORS },
  { label: 'J12GK LBW', ids: PHYSIK_J12GK_LBW_NEU_TOPIC_IDS, generators: PHYSIK_J12GK_LBW_NEU_GENERATORS },
  { label: 'J11LK LB1', ids: PHYSIK_J11LK_LB1_NEU_TOPIC_IDS, generators: PHYSIK_J11LK_LB1_NEU_GENERATORS },
  { label: 'J11LK LB2', ids: PHYSIK_J11LK_LB2_NEU_TOPIC_IDS, generators: PHYSIK_J11LK_LB2_NEU_GENERATORS },
  { label: 'J11LK LB3', ids: PHYSIK_J11LK_LB3_NEU_TOPIC_IDS, generators: PHYSIK_J11LK_LB3_NEU_GENERATORS },
  { label: 'J11LK LB4', ids: PHYSIK_J11LK_LB4_NEU_TOPIC_IDS, generators: PHYSIK_J11LK_LB4_NEU_GENERATORS },
  { label: 'J11LK LB5', ids: PHYSIK_J11LK_LB5_NEU_TOPIC_IDS, generators: PHYSIK_J11LK_LB5_NEU_GENERATORS },
  { label: 'J11LK LB6', ids: PHYSIK_J11LK_LB6_NEU_TOPIC_IDS, generators: PHYSIK_J11LK_LB6_NEU_GENERATORS },
  { label: 'J11LK LB7', ids: PHYSIK_J11LK_LB7_NEU_TOPIC_IDS, generators: PHYSIK_J11LK_LB7_NEU_GENERATORS },
  { label: 'J11LK LB8', ids: PHYSIK_J11LK_LB8_NEU_TOPIC_IDS, generators: PHYSIK_J11LK_LB8_NEU_GENERATORS },
  { label: 'J11LK LB9', ids: PHYSIK_J11LK_LB9_NEU_TOPIC_IDS, generators: PHYSIK_J11LK_LB9_NEU_GENERATORS },
  { label: 'J11LK LB10', ids: PHYSIK_J11LK_LB10_NEU_TOPIC_IDS, generators: PHYSIK_J11LK_LB10_NEU_GENERATORS },
  { label: 'J11LK LB11', ids: PHYSIK_J11LK_LB11_NEU_TOPIC_IDS, generators: PHYSIK_J11LK_LB11_NEU_GENERATORS },
  { label: 'J11LK LBW', ids: PHYSIK_J11LK_LBW_NEU_TOPIC_IDS, generators: PHYSIK_J11LK_LBW_NEU_GENERATORS },
  { label: 'J12LK LB1', ids: PHYSIK_J12LK_LB1_NEU_TOPIC_IDS, generators: PHYSIK_J12LK_LB1_NEU_GENERATORS },
  { label: 'J12LK LB2', ids: PHYSIK_J12LK_LB2_NEU_TOPIC_IDS, generators: PHYSIK_J12LK_LB2_NEU_GENERATORS },
  { label: 'J12LK LB4', ids: PHYSIK_J12LK_LB4_NEU_TOPIC_IDS, generators: PHYSIK_J12LK_LB4_NEU_GENERATORS },
  { label: 'J12LK LB5', ids: PHYSIK_J12LK_LB5_NEU_TOPIC_IDS, generators: PHYSIK_J12LK_LB5_NEU_GENERATORS },
  { label: 'J12LK LB6', ids: PHYSIK_J12LK_LB6_NEU_TOPIC_IDS, generators: PHYSIK_J12LK_LB6_NEU_GENERATORS },
  { label: 'J12LK LB7', ids: PHYSIK_J12LK_LB7_NEU_TOPIC_IDS, generators: PHYSIK_J12LK_LB7_NEU_GENERATORS },
  { label: 'J12LK LBW', ids: PHYSIK_J12LK_LBW_NEU_TOPIC_IDS, generators: PHYSIK_J12LK_LBW_NEU_GENERATORS },
]

const ROUND_SEEDS = [1, 2, 3, 4, 5, 6, 7, 8]
const POOL_SEEDS = 300
const DISJOINT_SEEDS = 300
const MAX_TF_SHARE = 0.2
const MAX_GAP_SHARE = 0.2
const MIN_UNIQUE = 10

const TF_LABELS = new Set([
  'richtig',
  'falsch',
  'wahr',
  'unwahr',
  'stimmt',
  'stimmt nicht',
  'ja',
  'nein',
])

/** Generische Fallback-Distraktoren aus physikTopicFactory, die fachlich nicht überall passen. */
const FOREIGN_DISTRACTORS: Array<{ text: string; allowedIdPattern?: RegExp }> = [
  { text: 'nur die Farbe des Messgeräts' },
  { text: 'nur die Gerätefarbe notieren' },
  { text: 'ob die Formel stimmt' },
  { text: 'nur den Mittelwert' },
  { text: 'Formeln ohne Werte raten' },
  { text: 'Kurzschluss erzeugen', allowedIdPattern: /^ph-k6-lb4-|^ph-k7-lb2-|schaltung|klingel/ },
  { text: 'Sicherungen überbrücken', allowedIdPattern: /^ph-k6-lb4-|^ph-k7-lb2-|schaltung|klingel/ },
  { text: 'Dämmung entfernen', allowedIdPattern: /daemm/ },
]

const META_WORDS = /lehrplan/i

const pickChoices = (task: Task): string[] => {
  const raw = (task.interactive?.props as { choices?: unknown } | undefined)?.choices
  if (!Array.isArray(raw)) return []
  return raw.map((c) =>
    typeof c === 'string' ? c : String((c as { label?: string; id?: string }).label ?? (c as { id?: string }).id ?? ''),
  )
}

const isTrueFalse = (task: Task): boolean => {
  if (task.interactive?.type !== 'choicePick') return false
  const choices = pickChoices(task).map((c) => c.trim().toLowerCase())
  return choices.length > 0 && choices.every((c) => TF_LABELS.has(c))
}

const isGap = (task: Task): boolean => task.interactive?.type === 'clozeMulti'

const sentenceCount = (text: string): number => (text.match(/[.!?](?:\s|$)/g) ?? []).length

const keyOf = (task: Task): string => {
  const dk = task.dedupeKey?.trim()
  if (dk) return `dedupe:${dk}`
  const ids = (task.contentIds ?? []).map((c) => c.trim()).filter(Boolean)
  if (ids.length) return `content:${ids.sort().join('+')}`
  return taskFingerprint(task)
}

/** Alle fachlich relevanten Texte einer Aufgabe (für Meta-/Distraktor-Prüfung). */
const textsOf = (task: Task): string[] => {
  const props = (task.interactive?.props ?? {}) as Record<string, unknown>
  const segments = Array.isArray(props.segments) ? (props.segments as string[]) : []
  return [
    task.question,
    task.explanation,
    task.fachwissen?.text ?? '',
    String(task.solution ?? ''),
    ...pickChoices(task),
    ...segments,
  ]
}

const sampleCache = new Map<string, Task[]>()
function sample(id: string, generate: Topic['generate'], seeds: number): Task[] {
  const cacheKey = `${id}:${seeds}`
  let out = sampleCache.get(cacheKey)
  if (!out) {
    out = Array.from({ length: seeds }, (_, i) => generate(createRng(i + 1)))
    sampleCache.set(cacheKey, out)
  }
  return out
}

function uniqueTasks(tasks: Task[]): Task[] {
  const seen = new Set<string>()
  const out: Task[] = []
  for (const t of tasks) {
    const k = keyOf(t)
    if (seen.has(k)) continue
    seen.add(k)
    out.push(t)
  }
  return out
}

/** dedupeKeys/contentIds + normalisierte Fragen einer Aufgabenmenge. */
function identitySet(tasks: Task[]): Set<string> {
  const s = new Set<string>()
  for (const t of tasks) {
    for (const id of taskContentIds(t)) {
      if (id.startsWith('dedupe:') || id.startsWith('content:')) s.add(id)
    }
    const q = normalizeTaskText(t.question ?? '')
    if (q) s.add(`q:${q}`)
  }
  return s
}

function intersect(a: Set<string>, b: Set<string>): string[] {
  const out: string[] = []
  for (const x of a) if (b.has(x)) out.push(x)
  return out
}

/**
 * Lernbereich laut Gliederung („<Jahrgang>/<Lernbereichs-ID>“), unabhängig vom ID-Präfix.
 * Beispiel: ph-j11lk-lb3-kraft liegt im Lernbereich lb2 „Kräfte“, ph-j11lk-lb3p-messen im Praktikum lb3.
 */
let lernbereichIndex: Map<string, string> | undefined
function lernbereichOf(id: string): string | undefined {
  if (!lernbereichIndex) {
    lernbereichIndex = new Map()
    for (const g of buildGymSachsenPhysikPack().official) {
      for (const a of g.areas) for (const t of a.topics) lernbereichIndex.set(t.id, `${g.id}/${a.id}`)
    }
  }
  return lernbereichIndex.get(id)
}

/** Handgeschriebene Themen desselben Lernbereichs (Zuordnung über die Gliederung). */
function handWrittenSiblings(id: string): string[] {
  const lb = lernbereichOf(id)
  expect(lb, `${id} fehlt in der Gliederung`).toBeTruthy()
  return Object.keys(PHYSIK_HAND_WRITTEN_GENERATORS).filter((h) => lernbereichOf(h) === lb)
}

/** Altes Verfahren (ID-Präfix), nur noch als Regressionsvergleich für K6–GK. */
function handWrittenSiblingsByPrefix(id: string): string[] {
  const lbPrefix = id.match(/^ph-(k\d+|j1[12](gk|lk))-lb[wn\d]+-/)![0]
  return Object.keys(PHYSIK_HAND_WRITTEN_GENERATORS).filter((h) => h.startsWith(lbPrefix))
}

const normTitle = (s: string): string =>
  s
    .toLowerCase()
    .replace(/\s*\(.*?\)/g, '')
    .replace(/[^\p{L}\p{N}=·]+/gu, ' ')
    .trim()

const titleOfId = (id: string): string => {
  for (const g of buildGymSachsenPhysikPack().official) {
    for (const a of g.areas) for (const t of a.topics) if (t.id === id) return t.title
  }
  return ''
}

/**
 * Grundkurs-Neu-Dateien, die fachlich oder per Dateiname (gleiches Suffix) zum jeweiligen LK-Lernbereich gehören.
 * Dazu kommen automatisch alle GK-Neu-Themen derselben JGS mit gleichem Titel (ohne Klammerzusatz).
 * J12LK LB7 (Thermodynamik) hat kein Grundkurs-Gegenstück.
 */
const LK_GK_COUNTERPARTS: Record<string, string[]> = {
  'J11LK LB1': ['J11GK LB1'],
  'J11LK LB2': ['J11GK LB2'],
  'J11LK LB3': ['J11GK LB2', 'J11GK LB3'],
  'J11LK LB4': ['J11GK LBW'],
  'J11LK LB5': ['J11GK LB1', 'J11GK LB2', 'J11GK LB4'],
  'J11LK LB6': ['J11GK LBW'],
  'J11LK LB7': ['J11GK LB3', 'J11GK LB4'],
  'J11LK LB8': ['J11GK LB3', 'J11GK LB4'],
  'J11LK LB9': ['J11GK LB4'],
  'J11LK LB10': ['J11GK LB5'],
  'J11LK LB11': ['J11GK LB3'],
  'J11LK LBW': ['J11GK LBW'],
  'J12LK LB1': ['J12GK LB1', 'J12GK LB2'],
  'J12LK LB2': ['J12GK LB1', 'J12GK LB2'],
  'J12LK LB4': ['J12GK LB3', 'J12GK LB4'],
  'J12LK LB5': ['J12GK LB4'],
  'J12LK LB6': ['J12GK LB4'],
  'J12LK LB7': [],
  'J12LK LBW': ['J12GK LBW'],
}

const LK_FILES = (): NeuFile[] => FILES.filter((f) => /^J1[12]LK /.test(f.label))

describe('Physik Neu-Gerüst (global)', () => {
  it('Neu-Records überschreiben keinen handgeschriebenen Generator', () => {
    const clash = Object.keys(PHYSIK_NEU_GENERATORS).filter(
      (id) => id in PHYSIK_HAND_WRITTEN_GENERATORS,
    )
    expect(clash).toEqual([])
  })

  it('jede Datei liefert nur Generatoren für ihre eigenen IDs, ohne Doppelungen', () => {
    const seen = new Set<string>()
    for (const f of FILES) {
      for (const id of Object.keys(f.generators)) {
        expect(f.ids, `${f.label}: ${id} nicht in *_NEU_TOPIC_IDS`).toContain(id)
      }
      for (const id of f.ids) {
        expect(seen.has(id), `ID doppelt: ${id}`).toBe(false)
        seen.add(id)
      }
    }
    expect([...seen].sort()).toEqual([...PHYSIK_NEU_MANAGED_IDS].sort())
  })

  it('K6/K7: 63 Parents mit __neu-Bank, kein __neu-Thema mehr in der Gliederung, alle Themen freigegeben', () => {
    const pack = buildGymSachsenPhysikPack()
    const topics = pack.official
      .filter((g) => g.id === 'physik-klasse-6' || g.id === 'physik-klasse-7')
      .flatMap((g) => g.areas.flatMap((a) => a.topics))
    expect(topics.filter((t) => t.id.includes('__neu'))).toEqual([])
    expect(topics.every((t) => t.released === true && !t.neu)).toBe(true)
    const managed = new Set(PHYSIK_NEU_MANAGED_IDS)
    const parents = PHYSIK_NEU_MANAGED_IDS.filter((id) => id.endsWith('__neu')).map((id) => id.replace(/__neu$/, ''))
    expect(parents).toHaveLength(63)
    const packIds = new Set(topics.map((t) => t.id))
    for (const id of parents) {
      expect(packIds.has(id), `Parent ${id} fehlt`).toBe(true)
      expect(managed.has(`${id}__neu`)).toBe(true)
      expect(physikBlendSourcesOf(id), `${id}: kein Mix aus Parent und __neu-Bank`).toBeTruthy()
    }
    // Übrige verwaltete IDs (ehemals leere K6/K7-Themen) sind existierende, freigegebene Themen.
    const allPackIds = new Set(
      pack.official.flatMap((g) => g.areas.flatMap((ar) => ar.topics.map((t) => t.id))),
    )
    for (const id of PHYSIK_NEU_MANAGED_IDS.filter((x) => !x.endsWith('__neu'))) {
      expect(allPackIds.has(id), id).toBe(true)
    }
  })

  it('K8/K9/K10: 28 + 23 + 39 leere Themen, genau die Themen ohne handgeschriebenen Generator, alle freigegeben', () => {
    const pack = buildGymSachsenPhysikPack()
    for (const [gradeId, expected, files] of [
      ['physik-klasse-8', 28, FILES.filter((f) => f.label.startsWith('K8'))],
      ['physik-klasse-9', 23, FILES.filter((f) => f.label.startsWith('K9'))],
      ['physik-klasse-10', 39, FILES.filter((f) => f.label.startsWith('K10'))],
    ] as const) {
      const topics = pack.official
        .filter((g) => g.id === gradeId)
        .flatMap((g) => g.areas.flatMap((a) => a.topics))
      const empty = topics.filter((t) => !(t.id in PHYSIK_HAND_WRITTEN_GENERATORS)).map((t) => t.id)
      const managed = files.flatMap((f) => [...f.ids])
      expect(empty, gradeId).toHaveLength(expected)
      expect([...managed].sort(), gradeId).toEqual([...empty].sort())
      for (const t of topics) {
        // Freigabe 03.12.2026: alle Themen freigegeben, kein Neu-Badge.
        expect(t.released, t.id).toBe(true)
        expect(t.neu, t.id).toBeFalsy()
      }
    }
  })

  it('Oberstufe Grundkurs (11 GK / 12 GK): 32 + 28 leere Themen, genau die Themen ohne handgeschriebenen Generator, alle freigegeben', () => {
    const pack = buildGymSachsenPhysikPack()
    for (const [gradeId, expected, files] of [
      ['physik-jgs-11-gk', 32, FILES.filter((f) => f.label.startsWith('J11GK'))],
      ['physik-jgs-12-gk', 28, FILES.filter((f) => f.label.startsWith('J12GK'))],
    ] as const) {
      const topics = pack.official
        .filter((g) => g.id === gradeId)
        .flatMap((g) => g.areas.flatMap((a) => a.topics))
      const empty = topics.filter((t) => !(t.id in PHYSIK_HAND_WRITTEN_GENERATORS)).map((t) => t.id)
      const managed = files.flatMap((f) => [...f.ids])
      expect(empty, gradeId).toHaveLength(expected)
      expect([...managed].sort(), gradeId).toEqual([...empty].sort())
      for (const t of topics) {
        // Freigabe 03.12.2026: alle Themen freigegeben, kein Neu-Badge.
        expect(t.released, t.id).toBe(true)
        expect(t.neu, t.id).toBeFalsy()
      }
    }
  })

  it('Oberstufe Leistungskurs (11 LK / 12 LK): 61 + 40 leere Themen, genau die Themen ohne handgeschriebenen Generator, alle freigegeben', () => {
    const pack = buildGymSachsenPhysikPack()
    let total = 0
    for (const [gradeId, expected, files] of [
      ['physik-jgs-11-lk', 61, FILES.filter((f) => f.label.startsWith('J11LK'))],
      ['physik-jgs-12-lk', 40, FILES.filter((f) => f.label.startsWith('J12LK'))],
    ] as const) {
      const topics = pack.official
        .filter((g) => g.id === gradeId)
        .flatMap((g) => g.areas.flatMap((a) => a.topics))
      const empty = topics.filter((t) => !(t.id in PHYSIK_HAND_WRITTEN_GENERATORS)).map((t) => t.id)
      const managed = files.flatMap((f) => [...f.ids])
      expect(empty, gradeId).toHaveLength(expected)
      expect([...managed].sort(), gradeId).toEqual([...empty].sort())
      total += managed.length
      for (const t of topics) {
        // Freigabe 03.12.2026: alle Themen freigegeben, kein Neu-Badge.
        expect(t.released, t.id).toBe(true)
        expect(t.neu, t.id).toBeFalsy()
      }
    }
    expect(total).toBe(101)
  })

  it('LK: jede Neu-Datei enthält genau die leeren Themen eines Lernbereichs laut Gliederung (nicht nach ID-Präfix)', () => {
    const allTopics = buildGymSachsenPhysikPack().official.flatMap((g) => g.areas.flatMap((a) => a.topics))
    for (const f of LK_FILES()) {
      const lbs = new Set(f.ids.map((id) => lernbereichOf(id)))
      expect(lbs.size, `${f.label}: IDs verteilen sich auf mehrere Lernbereiche: ${[...lbs].join(', ')}`).toBe(1)
      const lb = [...lbs][0]!
      const empty = allTopics
        .filter((t) => lernbereichOf(t.id) === lb && !(t.id in PHYSIK_HAND_WRITTEN_GENERATORS))
        .map((t) => t.id)
      expect([...f.ids].sort(), f.label).toEqual(empty.sort())
    }
    // Sonderfälle der Gliederung: lb3-IDs liegen im Lernbereich lb2 „Kräfte“, lb3p-IDs im Praktikum lb3.
    expect(lernbereichOf('ph-j11lk-lb3-kraft')).toBe('physik-jgs-11-lk/lb2')
    expect(lernbereichOf('ph-j11lk-lb3-newton')).toBe('physik-jgs-11-lk/lb2')
    expect(lernbereichOf('ph-j11lk-lb3p-messen')).toBe('physik-jgs-11-lk/lb3')
  })

  it('Geschwister-Zuordnung über die Gliederung entspricht dem ID-Präfix für K6–GK (Regressionsschutz)', () => {
    for (const f of FILES.filter((x) => !/^J1[12]LK /.test(x.label))) {
      for (const id of f.ids.filter((x) => !x.endsWith('__neu'))) {
        expect(handWrittenSiblings(id).sort(), id).toEqual(handWrittenSiblingsByPrefix(id).sort())
      }
    }
  })

  it('LK-Grundkurs-Zuordnung: jede LK-Datei hat einen Eintrag, alle genannten GK-Dateien existieren', () => {
    const labels = new Set(FILES.map((f) => f.label))
    expect(Object.keys(LK_GK_COUNTERPARTS).sort()).toEqual(LK_FILES().map((f) => f.label).sort())
    for (const [lk, gks] of Object.entries(LK_GK_COUNTERPARTS)) {
      for (const gk of gks) {
        expect(labels.has(gk), `${lk}: ${gk} existiert nicht`).toBe(true)
        expect(gk.slice(0, 3), `${lk}: ${gk} gehört zu einer anderen JGS`).toBe(lk.slice(0, 3))
      }
    }
  })

  it('jedes Thema einer Neu-Datei ist freigegeben (Freigabe 03.12.2026); `__neu`-Banken stecken im Parent', () => {
    const pack = buildGymSachsenPhysikPack()
    const byId = new Map(
      pack.official.flatMap((g) => g.areas.flatMap((a) => a.topics.map((t) => [t.id, t] as const))),
    )
    for (const f of FILES) {
      for (const id of f.ids) {
        const t = byId.get(id.replace(/__neu$/, ''))
        expect(t, `${id}: Thema bzw. Parent fehlt im Pack`).toBeTruthy()
        expect(t!.released, id).toBe(true)
        expect(t!.neu, id).toBeFalsy()
        if (id.endsWith('__neu')) expect(byId.has(id), `${id} darf kein Thema mehr sein`).toBe(false)
      }
    }
  })
})

describe.each(FILES)('Physik Neu-Qualität $label', ({ label, ids, generators }) => {
  let hydrated: Map<string, { released?: boolean; neu?: boolean; outlineOnly?: boolean }>

  beforeAll(async () => {
    const grades = await hydratePackGrades(buildGymSachsenPhysikPack())
    hydrated = new Map()
    for (const g of grades) {
      for (const a of g.areas) for (const t of a.topics) hydrated.set(t.id, t)
    }
  })

  it(`${label}: Generator vorhanden (kein Fallback)`, () => {
    for (const id of ids) {
      expect(typeof generators[id], `${id}: Generator fehlt`).toBe('function')
      expect(isPhysikNeuFilled(id), id).toBe(true)
      if (id.endsWith('__neu')) {
        // Merge: die Bank steckt im Parent-Generator (Mix); der rohe Generator bleibt als Quelle.
        const parentId = id.replace(/__neu$/, '')
        expect(physikBlendSourcesOf(parentId)?.neu, parentId).toBe(generators[id])
        expect(resolvePhysikGenerate(parentId), parentId).toBeTypeOf('function')
        // Alte __neu-ID löst auf den Parent auf.
        expect(resolvePhysikGenerate(id), id).toBe(resolvePhysikGenerate(parentId))
      } else {
        expect(resolvePhysikGenerate(id), id).toBe(generators[id])
      }
    }
  })

  it(`${label}: jede Aufgabe hat einen nicht-leeren dedupeKey`, () => {
    const report: string[] = []
    for (const id of ids) {
      const gen = generators[id]
      expect(gen, id).toBeTypeOf('function')
      const missing = new Map<string, number>()
      sample(id, gen!, 200).forEach((t) => {
        if (!t.dedupeKey?.trim()) {
          const kind = `${t.interactive?.type ?? 'value'} "${(t.question ?? '').slice(0, 50)}"`
          missing.set(kind, (missing.get(kind) ?? 0) + 1)
        }
      })
      for (const [kind, n] of missing) report.push(`${id}: ${kind} x${n}`)
    }
    expect(report, 'Aufgaben ohne dedupeKey').toEqual([])
  })

  it(`${label}: Runde mit 10 Aufgaben für mehrere Seeds`, () => {
    for (const id of ids) {
      const gen = generators[id]
      expect(gen, id).toBeTypeOf('function')
      let ok = 0
      for (const seed of ROUND_SEEDS) {
        const round = buildUniqueTaskRound(gen!, createRng(seed), 10)
        if (round.length === 10) ok++
      }
      expect(ok, `${id}: nur ${ok}/${ROUND_SEEDS.length} volle Runden`).toBeGreaterThanOrEqual(5)
    }
  })

  it(`${label}: mindestens ${MIN_UNIQUE} unique Aufgaben je Thema`, () => {
    for (const id of ids) {
      const gen = generators[id]
      expect(gen, id).toBeTypeOf('function')
      const n = uniqueTasks(sample(id, gen!, POOL_SEEDS)).length
      expect(n, `${id}: nur ${n} unique`).toBeGreaterThanOrEqual(MIN_UNIQUE)
    }
  })

  it(`${label}: disjunkt zum Parent-Generator`, () => {
    for (const id of ids.filter((x) => x.endsWith('__neu'))) {
      const gen = generators[id]
      expect(gen, id).toBeTypeOf('function')
      const parentId = id.replace(/__neu$/, '')
      // Quelle „alt“ des Mixes (der Parent-Generator selbst ist jetzt Mix aus alt und neu).
      const parentGen = physikBlendSourcesOf(parentId)?.old
      expect(parentGen, parentId).toBeTypeOf('function')
      const mine = identitySet(sample(id, gen!, DISJOINT_SEEDS))
      const theirs = identitySet(sample(parentId, parentGen!, DISJOINT_SEEDS))
      expect(intersect(mine, theirs).slice(0, 5), `${id} überschneidet ${parentId}`).toEqual([])
    }
  })

  it(`${label}: disjunkt zu Geschwister-Themen`, () => {
    const sets = new Map<string, Set<string>>()
    for (const id of ids) {
      const gen = generators[id]
      expect(gen, id).toBeTypeOf('function')
      sets.set(id, identitySet(sample(id, gen!, DISJOINT_SEEDS)))
    }
    for (let i = 0; i < ids.length; i++) {
      for (let j = i + 1; j < ids.length; j++) {
        const a = ids[i]!
        const b = ids[j]!
        expect(intersect(sets.get(a)!, sets.get(b)!).slice(0, 5), `${a} <-> ${b}`).toEqual([])
      }
    }
  })

  it(`${label}: disjunkt zu handgeschriebenen Geschwister-Themen desselben Lernbereichs`, () => {
    for (const id of ids.filter((x) => !x.endsWith('__neu'))) {
      const gen = generators[id]
      expect(gen, id).toBeTypeOf('function')
      const siblings = handWrittenSiblings(id)
      const mine = identitySet(sample(id, gen!, DISJOINT_SEEDS))
      for (const h of siblings) {
        const theirs = identitySet(sample(h, PHYSIK_HAND_WRITTEN_GENERATORS[h]!, DISJOINT_SEEDS))
        expect(intersect(mine, theirs).slice(0, 5), `${id} überschneidet ${h}`).toEqual([])
      }
    }
  })

  it(`${label}: Choices ohne Duplikate, richtige Antwort enthalten`, () => {
    for (const id of ids) {
      const gen = generators[id]
      expect(gen, id).toBeTypeOf('function')
      for (const task of uniqueTasks(sample(id, gen!, POOL_SEEDS))) {
        const choices = pickChoices(task)
        if (choices.length === 0) continue
        const norm = choices.map((c) => c.trim().toLowerCase())
        expect(new Set(norm).size, `${id}: doppelte Choices bei "${task.question}"`).toBe(norm.length)
        const sa = task.sampleAnswer
        if (sa.kind === 'choicePick') {
          expect(choices, `${id}: correct nicht in choices bei "${task.question}"`).toContain(sa.choice)
        } else if (sa.kind === 'multiSelect') {
          for (const s of sa.selected) {
            expect(choices, `${id}: correct nicht in choices bei "${task.question}"`).toContain(s)
          }
        }
      }
    }
  })

  it(`${label}: keine Lehrplan-Meta-Wörter, Fachwissen mit mindestens 2 Sätzen`, () => {
    for (const id of ids) {
      const gen = generators[id]
      expect(gen, id).toBeTypeOf('function')
      for (const task of uniqueTasks(sample(id, gen!, POOL_SEEDS))) {
        for (const text of [task.question, task.explanation, task.fachwissen?.text ?? '']) {
          expect(META_WORDS.test(text), `${id}: Meta-Wort in "${text.slice(0, 80)}"`).toBe(false)
        }
        if (task.fachwissen) {
          expect(
            sentenceCount(task.fachwissen.text),
            `${id}: Fachwissen < 2 Sätze bei "${task.question}"`,
          ).toBeGreaterThanOrEqual(2)
        }
      }
    }
  })

  it(`${label}: Lückentexte bestehen die Gap-Guards`, () => {
    for (const id of ids) {
      const gen = generators[id]
      expect(gen, id).toBeTypeOf('function')
      for (const task of uniqueTasks(sample(id, gen!, POOL_SEEDS))) {
        if (!isGap(task)) continue
        const props = (task.interactive?.props ?? {}) as { segments?: string[] }
        const gap = (props.segments ?? []).join(' ___ ')
        const accepted = task.sampleAnswer.kind === 'clozeMulti' ? task.sampleAnswer.blanks : []
        expect(gapQualityIssues(gap, accepted, task.question), `${id}: ${task.question}`).toEqual([])
      }
    }
  })

  it(`${label}: Anteil Richtig/Falsch und Lücken begrenzt`, () => {
    for (const id of ids) {
      const gen = generators[id]
      expect(gen, id).toBeTypeOf('function')
      const tasks = uniqueTasks(sample(id, gen!, POOL_SEEDS))
      expect(tasks.length, id).toBeGreaterThan(0)
      const tf = tasks.filter(isTrueFalse).length / tasks.length
      const gap = tasks.filter(isGap).length / tasks.length
      expect(tf, `${id}: Richtig/Falsch-Anteil ${tf.toFixed(2)}`).toBeLessThanOrEqual(MAX_TF_SHARE)
      expect(gap, `${id}: Lücken-Anteil ${gap.toFixed(2)}`).toBeLessThanOrEqual(MAX_GAP_SHARE)
    }
  })

  it(`${label}: keine fachfremden Fallback-Distraktoren`, () => {
    for (const id of ids) {
      const gen = generators[id]
      expect(gen, id).toBeTypeOf('function')
      for (const task of uniqueTasks(sample(id, gen!, POOL_SEEDS))) {
        const blob = textsOf(task).join('\n').toLowerCase()
        for (const d of FOREIGN_DISTRACTORS) {
          if (d.allowedIdPattern?.test(id)) continue
          expect(blob.includes(d.text.toLowerCase()), `${id}: "${d.text}" bei "${task.question}"`).toBe(
            false,
          )
        }
      }
    }
  })

  it(`${label}: nach Hydration freigegeben (released, kein Neu-Badge), gefüllt = spielbar, leer = outlineOnly`, () => {
    for (const id of ids) {
      if (id.endsWith('__neu')) {
        expect(hydrated.has(id), `${id} darf nach dem Merge kein Thema mehr sein`).toBe(false)
      }
      const topicId = id.replace(/__neu$/, '')
      const t = hydrated.get(topicId)
      expect(t, `${topicId} fehlt in der Hydration`).toBeTruthy()
      expect(t!.released, topicId).toBe(true)
      expect(t!.neu, topicId).toBeFalsy()
      if (isPhysikNeuFilled(id)) expect(t!.outlineOnly, topicId).toBeFalsy()
      else expect(t!.outlineOnly, `${topicId}: ungefüllt muss outlineOnly sein`).toBe(true)
    }
  })
})

describe.each(LK_FILES())('Physik Neu-Qualität LK/GK-Abgrenzung $label', ({ label, ids, generators }) => {
  it(`${label}: disjunkt zur gleichnamigen Grundkurs-Neu-Datei und zu GK-Themen gleichen Titels`, () => {
    const jgs = label.slice(0, 3)
    const gkFiles = FILES.filter((f) => f.label.startsWith(`${jgs}GK`))
    const gkIds = new Set<string>()
    for (const f of gkFiles) {
      if (LK_GK_COUNTERPARTS[label]!.includes(f.label)) f.ids.forEach((id) => gkIds.add(id))
    }
    const myTitles = new Set(ids.map((id) => normTitle(titleOfId(id))))
    for (const f of gkFiles) {
      for (const id of f.ids) if (myTitles.has(normTitle(titleOfId(id)))) gkIds.add(id)
    }
    for (const id of ids) {
      const gen = generators[id]
      expect(gen, `${id}: Generator fehlt`).toBeTypeOf('function')
      const mine = identitySet(sample(id, gen!, DISJOINT_SEEDS))
      for (const gkId of gkIds) {
        const gkGen = PHYSIK_NEU_GENERATORS[gkId]
        expect(gkGen, `${gkId}: GK-Neu-Generator fehlt`).toBeTypeOf('function')
        const theirs = identitySet(sample(gkId, gkGen!, DISJOINT_SEEDS))
        expect(intersect(mine, theirs).slice(0, 5), `${id} überschneidet Grundkurs ${gkId}`).toEqual([])
      }
    }
  })
})
