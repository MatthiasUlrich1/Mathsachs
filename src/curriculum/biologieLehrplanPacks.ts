/**
 * Biologie-Packs für weitere Lehrpläne: nur Gliederung + Zuordnung auf den Master
 * „Gymnasium Sachsen · Biologie“ (`gym-sachsen-biologie`), keine eigenen Aufgaben.
 * Aufbau wie `physikLehrplanPacks.ts`.
 *
 * - Quellen: `biologie-klasse-N:<topicId>` bzw. `biologie-jgs-11-gk:<topicId>` (Master-Klasse : Thema-ID).
 * - Ergaenzungspool: `biologie-erg:<id>` (siehe `biologieErgaenzung.ts`); Sperr-Logik bei
 *   `resolveBiologiePackSources`.
 * - Mehrere Quellen: `blendGenerators`, gleiche Gewichte je Quelle (optional `weights` im Mapping).
 * - Themen ohne Quelle: Platzhalter (`outlineOnly`, „noch keine Übungsaufgaben“).
 * - Schwierigkeit: Die Biologie-Master tragen kein `difficulty`-Metafeld; `maxDifficulty`/`difficultyReason`
 *   wären wirkungslos. Gym-Niveau-Hinweise („Vorsicht“) stehen als `note` im Mapping.
 * - Sek-I-Klassen nutzen keine JGS-11/12-Master (nur Gym-ST Qualifikationsphase).
 */
import { blendGenerators } from './mergeNeu'
import { isPlayableBiologieTopic, resolveBiologieGenerate } from './biologieGenerators'
import {
  isBiologieErgReleased,
  isBiologieErgSource,
  resolveBiologieErgGenerate,
} from './biologieErgaenzung'
import { GYM_ST_BIOLOGIE_GRADES, GYM_ST_BIOLOGIE_MAPPINGS } from './biologieLehrplanDataGymSt'
import {
  OS_HS_BIOLOGIE_GRADES,
  OS_HS_BIOLOGIE_MAPPINGS,
  OS_RS_BIOLOGIE_GRADES,
  OS_RS_BIOLOGIE_MAPPINGS,
} from './biologieLehrplanDataOs'
import {
  SKS_HS_BIOLOGIE_GRADES,
  SKS_HS_BIOLOGIE_MAPPINGS,
  SKS_RS_BIOLOGIE_GRADES,
  SKS_RS_BIOLOGIE_MAPPINGS,
} from './biologieLehrplanDataSks'
import type { BiologieGradeSpec } from './biologieLehrplanTypes'
import {
  GYM_SACHSEN_ANHALT_BIOLOGIE_PACK_ID,
  OS_HS_BIOLOGIE_PACK_ID,
  OS_RS_BIOLOGIE_PACK_ID,
  packContentHash,
  SKS_SACHSEN_ANHALT_HS_BIOLOGIE_PACK_ID,
  SKS_SACHSEN_ANHALT_RS_BIOLOGIE_PACK_ID,
  type CurriculumPack,
  type PackArea,
  type PackGrade,
  type PackTopic,
} from './pack'
import { normalizeMapping, type PackTopicMapping } from './packMapping'
import { DEFAULT_TASKS_PER_ROUND } from './tasksPerRound'
import type { Topic } from './types'

/** Alle Topic-Zuordnungen aller fünf Biologie-Packs (Topic-IDs sind app-weit eindeutig). */
export const BIOLOGIE_PACK_TOPIC_MAPPINGS: Readonly<Record<string, PackTopicMapping>> = {
  ...OS_HS_BIOLOGIE_MAPPINGS,
  ...OS_RS_BIOLOGIE_MAPPINGS,
  ...GYM_ST_BIOLOGIE_MAPPINGS,
  ...SKS_HS_BIOLOGIE_MAPPINGS,
  ...SKS_RS_BIOLOGIE_MAPPINGS,
}

/**
 * Themen, deren aufgelöster Pool (eindeutige Aufgaben je Runde) kleiner als 10 ist: dokumentierte Rundenlänge
 * (gemessen über Seeds mit `buildUniqueTaskRound`, kleinste Länge). Test: `biologieLehrplanPacks.test.ts`.
 */
export const BIOLOGIE_PACK_SHORT_POOLS: Readonly<Record<string, number>> = {}

/** Master-Thema-ID aus `biologie-klasse-5:bi-k5-lb1-merkmale`. */
export function biologieSourceTopicId(ref: string): string {
  const i = ref.indexOf(':')
  return i >= 0 ? ref.slice(i + 1) : ref
}

export function biologieSourceGradeId(ref: string): string {
  const i = ref.indexOf(':')
  return i >= 0 ? ref.slice(0, i) : ''
}

/** true, wenn die Topic-ID zu einem der fünf Biologie-Lehrplan-Packs gehört. */
export function isBiologiePackTopic(topicId: string): boolean {
  return Object.prototype.hasOwnProperty.call(BIOLOGIE_PACK_TOPIC_MAPPINGS, topicId)
}

export interface ResolvedBiologieSource {
  ref: string
  weight: number
  gen: Topic['generate']
  erg: boolean
}

/** Master-Generator nur, wenn das Master-Thema echte Aufgaben hat (kein Stub). */
function resolveMasterGenerate(masterTopicId: string): Topic['generate'] | undefined {
  return isPlayableBiologieTopic(masterTopicId) ? resolveBiologieGenerate(masterTopicId) : undefined
}

/**
 * Aufgeloeste Quellen eines Pack-Themas samt Sperr-Status (Logik wie `resolvePhysikPackSources`).
 * - Master- und freigegebene Erg-Quellen sind aktiv.
 * - Unfreigegebene Erg-Quellen: nur aktiv, wenn das Thema SONST keine Quelle hat (`locked: true`).
 * - Gewichte: `mapping.weights[i]` passend zu `sources[i]`, Standard 1.
 */
export function resolveBiologiePackSources(topicId: string): {
  sources: ResolvedBiologieSource[]
  locked: boolean
} {
  const mapping = BIOLOGIE_PACK_TOPIC_MAPPINGS[topicId]
  if (!mapping) return { sources: [], locked: false }
  const all: ResolvedBiologieSource[] = []
  normalizeMapping(mapping).sources.forEach((ref, i) => {
    const erg = isBiologieErgSource(ref)
    const gen = erg
      ? resolveBiologieErgGenerate(biologieSourceTopicId(ref))
      : resolveMasterGenerate(biologieSourceTopicId(ref))
    if (gen) all.push({ ref, weight: mapping.weights?.[i] ?? 1, gen, erg })
  })
  const open = all.filter((s) => !s.erg || isBiologieErgReleased(biologieSourceTopicId(s.ref)))
  if (open.length > 0) return { sources: open, locked: false }
  return { sources: all, locked: all.length > 0 }
}

/** true: Thema besteht nur aus unfreigegebenen Erg-Quellen (-> neu: true, released: false). */
export function isBiologiePackTopicLocked(topicId: string): boolean {
  return resolveBiologiePackSources(topicId).locked
}

/** Generator eines Pack-Themas; ohne Quelle (Platzhalter) `undefined` -> Outline. */
export function resolveBiologiePackGenerate(topicId: string): Topic['generate'] | undefined {
  const { sources } = resolveBiologiePackSources(topicId)
  if (sources.length === 0) return undefined
  if (sources.length === 1) return sources[0]!.gen
  return blendGenerators(sources.map(({ gen, weight }) => ({ gen, weight })))
}

interface PackMeta {
  id: string
  title: string
  region: string
  school: string
  trackLabel: string
  lehrplan: string
  grades: readonly BiologieGradeSpec[]
  changelog: string
}

const buildTopic = ([id, title, keywords]: BiologieGradeSpec['areas'][number]['topics'][number]): PackTopic => {
  const mapped = (BIOLOGIE_PACK_TOPIC_MAPPINGS[id]?.sources.length ?? 0) > 0
  const locked = mapped && isBiologiePackTopicLocked(id)
  return {
    id,
    title,
    pointsPerTask: 10,
    tasksPerRound: BIOLOGIE_PACK_SHORT_POOLS[id] ?? DEFAULT_TASKS_PER_ROUND,
    ...(keywords.length ? { keywords: [...keywords] } : {}),
    ...(locked ? { neu: true, released: false } : mapped ? { released: true } : {}),
  }
}

function buildGrade(meta: PackMeta, spec: BiologieGradeSpec): PackGrade {
  const areas: PackArea[] = spec.areas.map((a) => ({
    id: a.id,
    title: a.title,
    ...(a.ustd !== undefined ? { ustd: a.ustd } : {}),
    topics: a.topics.map(buildTopic),
  }))
  return {
    id: spec.id,
    title: `${spec.gradeTitle} · ${meta.trackLabel}`,
    subjectTitle: 'Biologie',
    gradeTitle: spec.gradeTitle,
    description: `Biologie ${meta.trackLabel} (${meta.lehrplan}): ${areas.map((a) => a.title).join('; ')}.`,
    searchHints: ['Biologie', spec.gradeTitle, ...areas.map((a) => a.title)],
    areas,
  }
}

function buildPack(meta: PackMeta): CurriculumPack {
  const official = meta.grades.map((g) => buildGrade(meta, g))
  return {
    id: meta.id,
    title: meta.title,
    region: meta.region,
    school: meta.school,
    subject: 'Biologie',
    version: '1.2.0',
    changelog: meta.changelog,
    contentHash: packContentHash(official, []),
    official,
    extras: [],
  }
}

export function buildOberschuleHsBiologiePack(): CurriculumPack {
  return buildPack({
    id: OS_HS_BIOLOGIE_PACK_ID,
    title: 'Oberschule Sachsen · Biologie · Hauptschulbildungsgang',
    region: 'Sachsen',
    school: 'Oberschule',
    trackLabel: 'Hauptschulbildungsgang',
    lehrplan: 'Lehrplan Oberschule Biologie',
    grades: OS_HS_BIOLOGIE_GRADES,
    changelog:
      'Klassen 5–9 (Hauptschulbildungsgang). Aufgaben aus dem Pool Gymnasium Sachsen · Biologie; Lehrplaninhalte ohne Gym-Gegenstück sind mit eigenen Ergänzungsthemen belegt. 1.2.0: Ergänzungspool freigegeben.',
  })
}

export function buildOberschuleRsBiologiePack(): CurriculumPack {
  return buildPack({
    id: OS_RS_BIOLOGIE_PACK_ID,
    title: 'Oberschule Sachsen · Biologie · Realschulbildungsgang',
    region: 'Sachsen',
    school: 'Oberschule',
    trackLabel: 'Realschulbildungsgang',
    lehrplan: 'Lehrplan Oberschule Biologie',
    grades: OS_RS_BIOLOGIE_GRADES,
    changelog:
      'Klassen 5–10 (Realschulbildungsgang). Aufgaben aus dem Pool Gymnasium Sachsen · Biologie; Lehrplaninhalte ohne Gym-Gegenstück sind mit eigenen Ergänzungsthemen belegt. 1.2.0: Ergänzungspool freigegeben.',
  })
}

export function buildGymSachsenAnhaltBiologiePack(): CurriculumPack {
  return buildPack({
    id: GYM_SACHSEN_ANHALT_BIOLOGIE_PACK_ID,
    title: 'Gymnasium Sachsen-Anhalt · Biologie',
    region: 'Sachsen-Anhalt',
    school: 'Gymnasium',
    trackLabel: 'Gymnasium',
    lehrplan: 'Fachlehrplan Gymnasium Biologie',
    grades: GYM_ST_BIOLOGIE_GRADES,
    changelog:
      'Klassen 5/6, 7/8, 9, Jahrgang 10 (Einführungsphase) und Qualifikationsphase (gA/eA). Aufgaben aus dem Pool Gymnasium Sachsen · Biologie; Lehrplaninhalte ohne Gym-Gegenstück sind mit eigenen Ergänzungsthemen belegt. 1.2.0: Ergänzungspool freigegeben.',
  })
}

export function buildSekundarschuleSachsenAnhaltHsBiologiePack(): CurriculumPack {
  return buildPack({
    id: SKS_SACHSEN_ANHALT_HS_BIOLOGIE_PACK_ID,
    title: 'Sekundarschule Sachsen-Anhalt · Biologie · Hauptschulabschluss',
    region: 'Sachsen-Anhalt',
    school: 'Sekundarschule',
    trackLabel: 'Hauptschulabschluss',
    lehrplan: 'Fachlehrplan Sekundarschule Biologie',
    grades: SKS_HS_BIOLOGIE_GRADES,
    changelog:
      'Klassen 5–9 (HSA). Aufgaben aus dem Pool Gymnasium Sachsen · Biologie; Lehrplaninhalte ohne Gym-Gegenstück sind mit eigenen Ergänzungsthemen belegt. 1.2.0: Ergänzungspool freigegeben.',
  })
}

export function buildSekundarschuleSachsenAnhaltRsBiologiePack(): CurriculumPack {
  return buildPack({
    id: SKS_SACHSEN_ANHALT_RS_BIOLOGIE_PACK_ID,
    title: 'Sekundarschule Sachsen-Anhalt · Biologie · Realschulabschluss',
    region: 'Sachsen-Anhalt',
    school: 'Sekundarschule',
    trackLabel: 'Realschulabschluss',
    lehrplan: 'Fachlehrplan Sekundarschule Biologie',
    grades: SKS_RS_BIOLOGIE_GRADES,
    changelog:
      'Klassen 5–10 (RSA). Aufgaben aus dem Pool Gymnasium Sachsen · Biologie; Lehrplaninhalte ohne Gym-Gegenstück sind mit eigenen Ergänzungsthemen belegt. 1.2.0: Ergänzungspool freigegeben.',
  })
}

export const BIOLOGIE_LEHRPLAN_PACK_BUILDERS: ReadonlyArray<{ id: string; build: () => CurriculumPack }> = [
  { id: OS_HS_BIOLOGIE_PACK_ID, build: buildOberschuleHsBiologiePack },
  { id: OS_RS_BIOLOGIE_PACK_ID, build: buildOberschuleRsBiologiePack },
  { id: GYM_SACHSEN_ANHALT_BIOLOGIE_PACK_ID, build: buildGymSachsenAnhaltBiologiePack },
  { id: SKS_SACHSEN_ANHALT_HS_BIOLOGIE_PACK_ID, build: buildSekundarschuleSachsenAnhaltHsBiologiePack },
  { id: SKS_SACHSEN_ANHALT_RS_BIOLOGIE_PACK_ID, build: buildSekundarschuleSachsenAnhaltRsBiologiePack },
]
