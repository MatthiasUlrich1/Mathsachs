/**
 * Geschichte-Packs für weitere Lehrpläne: nur Gliederung + Zuordnung auf den Master
 * „Gymnasium Sachsen · Geschichte“ (`gym-sachsen-geschichte`), keine eigenen Aufgaben.
 * Aufbau wie `biologieLehrplanPacks.ts`.
 *
 * - Quellen: `geschichte-klasse-N:<topicId>` bzw. `geschichte-jgs-…:<topicId>` (Master-Klasse : Thema-ID).
 * - Ergaenzungspool: `geschichte-erg:<id>` (siehe `geschichteErgaenzung.ts`); Sperr-Logik bei
 *   `resolveGeschichtePackSources`.
 * - Mehrere Quellen: `blendGenerators`, gleiche Gewichte je Quelle (optional `weights` im Mapping).
 * - Themen ohne Quelle: Platzhalter (`outlineOnly`, „noch keine Übungsaufgaben“).
 * - Einzelne Master-Aufgaben sind für HS bzw. Sachsen-Anhalt ausgeschlossen (`geschichteAusschluss.ts`).
 * - Sek-I-Klassen nutzen keine JGS-11/12-Master (nur Gym-ST Qualifikationsphase).
 */
import { geschichteAusschluss, withoutTasks } from './geschichteAusschluss'
import { blendGenerators } from './mergeNeu'
import { isPlayableGeschichteTopic, resolveGeschichteGenerate } from './geschichteGenerators'
import {
  isGeschichteErgReleased,
  isGeschichteErgSource,
  resolveGeschichteErgGenerate,
} from './geschichteErgaenzung'
import { GYM_ST_GESCHICHTE_GRADES, GYM_ST_GESCHICHTE_MAPPINGS } from './geschichteLehrplanDataGymSt'
import {
  OS_HS_GESCHICHTE_GRADES,
  OS_HS_GESCHICHTE_MAPPINGS,
  OS_RS_GESCHICHTE_GRADES,
  OS_RS_GESCHICHTE_MAPPINGS,
} from './geschichteLehrplanDataOs'
import {
  SKS_HS_GESCHICHTE_GRADES,
  SKS_HS_GESCHICHTE_MAPPINGS,
  SKS_RS_GESCHICHTE_GRADES,
  SKS_RS_GESCHICHTE_MAPPINGS,
} from './geschichteLehrplanDataSks'
import type { GeschichteGradeSpec } from './geschichteLehrplanTypes'
import {
  GYM_SACHSEN_ANHALT_GESCHICHTE_PACK_ID,
  OS_HS_GESCHICHTE_PACK_ID,
  OS_RS_GESCHICHTE_PACK_ID,
  packContentHash,
  SKS_SACHSEN_ANHALT_HS_GESCHICHTE_PACK_ID,
  SKS_SACHSEN_ANHALT_RS_GESCHICHTE_PACK_ID,
  type CurriculumPack,
  type PackArea,
  type PackGrade,
  type PackTopic,
} from './pack'
import { normalizeMapping, type PackTopicMapping } from './packMapping'
import { DEFAULT_TASKS_PER_ROUND } from './tasksPerRound'
import type { Topic } from './types'

/** Alle Topic-Zuordnungen aller fünf Geschichte-Packs (Topic-IDs sind app-weit eindeutig). */
export const GESCHICHTE_PACK_TOPIC_MAPPINGS: Readonly<Record<string, PackTopicMapping>> = {
  ...OS_HS_GESCHICHTE_MAPPINGS,
  ...OS_RS_GESCHICHTE_MAPPINGS,
  ...GYM_ST_GESCHICHTE_MAPPINGS,
  ...SKS_HS_GESCHICHTE_MAPPINGS,
  ...SKS_RS_GESCHICHTE_MAPPINGS,
}

/**
 * Themen, deren aufgelöster Pool (eindeutige Aufgaben je Runde) kleiner als 10 ist: dokumentierte Rundenlänge
 * (gemessen über Seeds mit `buildUniqueTaskRound`, kleinste Länge). Test: `geschichteLehrplanPacks.test.ts`.
 */
export const GESCHICHTE_PACK_SHORT_POOLS: Readonly<Record<string, number>> = {}

/** Master-Thema-ID aus `geschichte-klasse-5:bi-k5-lb1-merkmale`. */
export function geschichteSourceTopicId(ref: string): string {
  const i = ref.indexOf(':')
  return i >= 0 ? ref.slice(i + 1) : ref
}

export function geschichteSourceGradeId(ref: string): string {
  const i = ref.indexOf(':')
  return i >= 0 ? ref.slice(0, i) : ''
}

/** true, wenn die Topic-ID zu einem der fünf Geschichte-Lehrplan-Packs gehört. */
export function isGeschichtePackTopic(topicId: string): boolean {
  return Object.prototype.hasOwnProperty.call(GESCHICHTE_PACK_TOPIC_MAPPINGS, topicId)
}

export interface ResolvedGeschichteSource {
  ref: string
  weight: number
  gen: Topic['generate']
  erg: boolean
}

/** Master-Generator nur, wenn das Master-Thema echte Aufgaben hat (kein Stub). */
function resolveMasterGenerate(masterTopicId: string): Topic['generate'] | undefined {
  return isPlayableGeschichteTopic(masterTopicId) ? resolveGeschichteGenerate(masterTopicId) : undefined
}

/**
 * Aufgeloeste Quellen eines Pack-Themas samt Sperr-Status (Logik wie `resolvePhysikPackSources`).
 * - Master- und freigegebene Erg-Quellen sind aktiv.
 * - Unfreigegebene Erg-Quellen: nur aktiv, wenn das Thema SONST keine Quelle hat (`locked: true`).
 * - Gewichte: `mapping.weights[i]` passend zu `sources[i]`, Standard 1.
 */
export function resolveGeschichtePackSources(topicId: string): {
  sources: ResolvedGeschichteSource[]
  locked: boolean
} {
  const mapping = GESCHICHTE_PACK_TOPIC_MAPPINGS[topicId]
  if (!mapping) return { sources: [], locked: false }
  const all: ResolvedGeschichteSource[] = []
  normalizeMapping(mapping).sources.forEach((ref, i) => {
    const erg = isGeschichteErgSource(ref)
    const sourceId = geschichteSourceTopicId(ref)
    const gen = erg ? resolveGeschichteErgGenerate(sourceId) : resolveMasterGenerate(sourceId)
    if (!gen) return
    all.push({ ref, weight: mapping.weights?.[i] ?? 1, gen: erg ? gen : withoutTasks(gen, geschichteAusschluss(topicId, sourceId)), erg })
  })
  const open = all.filter((s) => !s.erg || isGeschichteErgReleased(geschichteSourceTopicId(s.ref)))
  if (open.length > 0) return { sources: open, locked: false }
  return { sources: all, locked: all.length > 0 }
}

/** true: Thema besteht nur aus unfreigegebenen Erg-Quellen (-> neu: true, released: false). */
export function isGeschichtePackTopicLocked(topicId: string): boolean {
  return resolveGeschichtePackSources(topicId).locked
}

/** Generator eines Pack-Themas; ohne Quelle (Platzhalter) `undefined` -> Outline. */
export function resolveGeschichtePackGenerate(topicId: string): Topic['generate'] | undefined {
  const { sources } = resolveGeschichtePackSources(topicId)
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
  grades: readonly GeschichteGradeSpec[]
  changelog: string
}

const buildTopic = ([id, title, keywords]: GeschichteGradeSpec['areas'][number]['topics'][number]): PackTopic => {
  const mapped = (GESCHICHTE_PACK_TOPIC_MAPPINGS[id]?.sources.length ?? 0) > 0
  const locked = mapped && isGeschichtePackTopicLocked(id)
  return {
    id,
    title,
    pointsPerTask: 10,
    tasksPerRound: GESCHICHTE_PACK_SHORT_POOLS[id] ?? DEFAULT_TASKS_PER_ROUND,
    ...(keywords.length ? { keywords: [...keywords] } : {}),
    ...(locked ? { neu: true, released: false } : mapped ? { released: true } : {}),
  }
}

function buildGrade(meta: PackMeta, spec: GeschichteGradeSpec): PackGrade {
  const areas: PackArea[] = spec.areas.map((a) => ({
    id: a.id,
    title: a.title,
    ...(a.ustd !== undefined ? { ustd: a.ustd } : {}),
    topics: a.topics.map(buildTopic),
  }))
  return {
    id: spec.id,
    title: `${spec.gradeTitle} · ${meta.trackLabel}`,
    subjectTitle: 'Geschichte',
    gradeTitle: spec.gradeTitle,
    description: `Geschichte ${meta.trackLabel} (${meta.lehrplan}): ${areas.map((a) => a.title).join('; ')}.`,
    searchHints: ['Geschichte', spec.gradeTitle, ...areas.map((a) => a.title)],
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
    subject: 'Geschichte',
    version: '1.0.0',
    changelog: meta.changelog,
    contentHash: packContentHash(official, []),
    official,
    extras: [],
  }
}

export function buildOberschuleHsGeschichtePack(): CurriculumPack {
  return buildPack({
    id: OS_HS_GESCHICHTE_PACK_ID,
    title: 'Oberschule Sachsen · Geschichte · Hauptschulbildungsgang',
    region: 'Sachsen',
    school: 'Oberschule',
    trackLabel: 'Hauptschulbildungsgang',
    lehrplan: 'Lehrplan Oberschule Geschichte',
    grades: OS_HS_GESCHICHTE_GRADES,
    changelog:
      'Klassen 5–9 (Hauptschulbildungsgang). Aufgaben aus dem Pool Gymnasium Sachsen · Geschichte; für Lehrplaninhalte ohne Gym-Gegenstück gibt es eigene Ergänzungsaufgaben (noch nicht freigegeben).',
  })
}

export function buildOberschuleRsGeschichtePack(): CurriculumPack {
  return buildPack({
    id: OS_RS_GESCHICHTE_PACK_ID,
    title: 'Oberschule Sachsen · Geschichte · Realschulbildungsgang',
    region: 'Sachsen',
    school: 'Oberschule',
    trackLabel: 'Realschulbildungsgang',
    lehrplan: 'Lehrplan Oberschule Geschichte',
    grades: OS_RS_GESCHICHTE_GRADES,
    changelog:
      'Klassen 5–10 (Realschulbildungsgang). Aufgaben aus dem Pool Gymnasium Sachsen · Geschichte; für Lehrplaninhalte ohne Gym-Gegenstück gibt es eigene Ergänzungsaufgaben (noch nicht freigegeben).',
  })
}

export function buildGymSachsenAnhaltGeschichtePack(): CurriculumPack {
  return buildPack({
    id: GYM_SACHSEN_ANHALT_GESCHICHTE_PACK_ID,
    title: 'Gymnasium Sachsen-Anhalt · Geschichte',
    region: 'Sachsen-Anhalt',
    school: 'Gymnasium',
    trackLabel: 'Gymnasium',
    lehrplan: 'Fachlehrplan Gymnasium Geschichte',
    grades: GYM_ST_GESCHICHTE_GRADES,
    changelog:
      'Klassen 5/6, 7/8, 9, Jahrgang 10 (Einführungsphase) und Qualifikationsphase (gA/eA). Aufgaben aus dem Pool Gymnasium Sachsen · Geschichte; für Lehrplaninhalte ohne Gym-Gegenstück gibt es eigene Ergänzungsaufgaben (noch nicht freigegeben).',
  })
}

export function buildSekundarschuleSachsenAnhaltHsGeschichtePack(): CurriculumPack {
  return buildPack({
    id: SKS_SACHSEN_ANHALT_HS_GESCHICHTE_PACK_ID,
    title: 'Sekundarschule Sachsen-Anhalt · Geschichte · Hauptschulabschluss',
    region: 'Sachsen-Anhalt',
    school: 'Sekundarschule',
    trackLabel: 'Hauptschulabschluss',
    lehrplan: 'Fachlehrplan Sekundarschule Geschichte',
    grades: SKS_HS_GESCHICHTE_GRADES,
    changelog:
      'Klassen 5–9 (HSA). Aufgaben aus dem Pool Gymnasium Sachsen · Geschichte; für Lehrplaninhalte ohne Gym-Gegenstück gibt es eigene Ergänzungsaufgaben (noch nicht freigegeben).',
  })
}

export function buildSekundarschuleSachsenAnhaltRsGeschichtePack(): CurriculumPack {
  return buildPack({
    id: SKS_SACHSEN_ANHALT_RS_GESCHICHTE_PACK_ID,
    title: 'Sekundarschule Sachsen-Anhalt · Geschichte · Realschulabschluss',
    region: 'Sachsen-Anhalt',
    school: 'Sekundarschule',
    trackLabel: 'Realschulabschluss',
    lehrplan: 'Fachlehrplan Sekundarschule Geschichte',
    grades: SKS_RS_GESCHICHTE_GRADES,
    changelog:
      'Klassen 5–10 (RSA). Aufgaben aus dem Pool Gymnasium Sachsen · Geschichte; für Lehrplaninhalte ohne Gym-Gegenstück gibt es eigene Ergänzungsaufgaben (noch nicht freigegeben).',
  })
}

export const GESCHICHTE_LEHRPLAN_PACK_BUILDERS: ReadonlyArray<{ id: string; build: () => CurriculumPack }> = [
  { id: OS_HS_GESCHICHTE_PACK_ID, build: buildOberschuleHsGeschichtePack },
  { id: OS_RS_GESCHICHTE_PACK_ID, build: buildOberschuleRsGeschichtePack },
  { id: GYM_SACHSEN_ANHALT_GESCHICHTE_PACK_ID, build: buildGymSachsenAnhaltGeschichtePack },
  { id: SKS_SACHSEN_ANHALT_HS_GESCHICHTE_PACK_ID, build: buildSekundarschuleSachsenAnhaltHsGeschichtePack },
  { id: SKS_SACHSEN_ANHALT_RS_GESCHICHTE_PACK_ID, build: buildSekundarschuleSachsenAnhaltRsGeschichtePack },
]
