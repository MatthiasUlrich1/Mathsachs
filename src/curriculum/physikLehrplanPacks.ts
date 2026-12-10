/**
 * Physik-Packs für weitere Lehrpläne: nur Gliederung + Zuordnung auf den Master
 * „Gymnasium Sachsen · Physik“ (`gym-sachsen-physik`), keine eigenen Aufgaben.
 *
 * - Quellen: `physik-klasse-N:<topicId>` bzw. `physik-jgs-11-gk:<topicId>` (Master-Klasse : Thema-ID).
 * - Ergaenzungspool: `physik-erg:<id>` (siehe `physikErgaenzung.ts`); Sperr-Logik bei `resolvePhysikPackSources`.
 * - Mehrere Quellen: `blendGenerators`, gleiche Gewichte je Quelle (optional `weights` im Mapping).
 * - Themen ohne Quelle: Platzhalter (`outlineOnly`, „noch keine Übungsaufgaben“); Lücken stehen im Folgeplan.
 * - Sek-I-Klassen nutzen keine JGS-11/12-Master (nur Gym-ST Qualifikationsphase).
 */
import { blendGenerators } from './mergeNeu'
import {
  GYM_SACHSEN_ANHALT_PHYSIK_PACK_ID,
  OS_HS_PHYSIK_PACK_ID,
  OS_RS_PHYSIK_PACK_ID,
  packContentHash,
  SKS_SACHSEN_ANHALT_HS_PHYSIK_PACK_ID,
  SKS_SACHSEN_ANHALT_RS_PHYSIK_PACK_ID,
  type CurriculumPack,
  type PackArea,
  type PackGrade,
  type PackTopic,
} from './pack'
import { normalizeMapping, type PackTopicMapping } from './packMapping'
import { GYM_ST_PHYSIK_GRADES, GYM_ST_PHYSIK_MAPPINGS } from './physikLehrplanDataGymSt'
import {
  OS_HS_PHYSIK_GRADES,
  OS_HS_PHYSIK_MAPPINGS,
  OS_RS_PHYSIK_GRADES,
  OS_RS_PHYSIK_MAPPINGS,
} from './physikLehrplanDataOs'
import {
  SKS_HS_PHYSIK_GRADES,
  SKS_HS_PHYSIK_MAPPINGS,
  SKS_RS_PHYSIK_GRADES,
  SKS_RS_PHYSIK_MAPPINGS,
} from './physikLehrplanDataSks'
import type { PhysikGradeSpec } from './physikLehrplanTypes'
import { isPhysikErgReleased, isPhysikErgSource, resolvePhysikErgGenerate } from './physikErgaenzung'
import { resolvePhysikGenerate } from './physikGenerators'
import { DEFAULT_TASKS_PER_ROUND } from './tasksPerRound'
import type { Topic } from './types'

/** Alle Topic-Zuordnungen aller fünf Physik-Packs (Topic-IDs sind app-weit eindeutig). */
export const PHYSIK_PACK_TOPIC_MAPPINGS: Readonly<Record<string, PackTopicMapping>> = {
  ...OS_HS_PHYSIK_MAPPINGS,
  ...OS_RS_PHYSIK_MAPPINGS,
  ...GYM_ST_PHYSIK_MAPPINGS,
  ...SKS_HS_PHYSIK_MAPPINGS,
  ...SKS_RS_PHYSIK_MAPPINGS,
}

/**
 * Themen, deren Master-Pool (eindeutige Aufgaben je Runde) kleiner als 10 ist: dokumentierte Rundenlänge
 * (gemessen über 100 Seeds mit `buildUniqueTaskRound`, kleinste Länge). Behebung = mehr Aufgaben im Master
 * (Folgeplan) oder Ergänzungsthemen. Test: `physikLehrplanPacks.test.ts`. Seit der Freigabe des Ergänzungspools
 * (10.12.2026) erreichen alle früher kurzen Themen 10 Aufgaben je Runde; die Liste ist leer.
 */
export const PHYSIK_PACK_SHORT_POOLS: Readonly<Record<string, number>> = {}

/** Master-Thema-ID aus `physik-klasse-6:ph-k6-lb1-spiegel`. */
export function physikSourceTopicId(ref: string): string {
  const i = ref.indexOf(':')
  return i >= 0 ? ref.slice(i + 1) : ref
}

export function physikSourceGradeId(ref: string): string {
  const i = ref.indexOf(':')
  return i >= 0 ? ref.slice(0, i) : ''
}

/** true, wenn die Topic-ID zu einem der fünf Physik-Lehrplan-Packs gehört. */
export function isPhysikPackTopic(topicId: string): boolean {
  return Object.prototype.hasOwnProperty.call(PHYSIK_PACK_TOPIC_MAPPINGS, topicId)
}

export interface ResolvedPhysikSource {
  ref: string
  weight: number
  gen: Topic['generate']
  erg: boolean
}

/**
 * Aufgeloeste Quellen eines Pack-Themas samt Sperr-Status.
 * - Master- und freigegebene Erg-Quellen sind aktiv.
 * - Unfreigegebene Erg-Quellen: nur aktiv, wenn das Thema SONST keine Quelle hat (reines Erg-Thema,
 *   `locked: true` -> neu/released:false). In Mischthemen werden sie fuer normale Nutzer nicht eingemischt.
 * - Gewichte: `mapping.weights[i]` passend zu `sources[i]`, Standard 1.
 */
export function resolvePhysikPackSources(topicId: string): { sources: ResolvedPhysikSource[]; locked: boolean } {
  const mapping = PHYSIK_PACK_TOPIC_MAPPINGS[topicId]
  if (!mapping) return { sources: [], locked: false }
  const all: ResolvedPhysikSource[] = []
  normalizeMapping(mapping).sources.forEach((ref, i) => {
    const erg = isPhysikErgSource(ref)
    const gen = erg ? resolvePhysikErgGenerate(physikSourceTopicId(ref)) : resolvePhysikGenerate(physikSourceTopicId(ref))
    if (gen) all.push({ ref, weight: mapping.weights?.[i] ?? 1, gen, erg })
  })
  const open = all.filter((s) => !s.erg || isPhysikErgReleased(physikSourceTopicId(s.ref)))
  if (open.length > 0) return { sources: open, locked: false }
  return { sources: all, locked: all.length > 0 }
}

/** true: Thema besteht nur aus unfreigegebenen Erg-Quellen (-> neu: true, released: false). */
export function isPhysikPackTopicLocked(topicId: string): boolean {
  return resolvePhysikPackSources(topicId).locked
}

/**
 * Generator eines Pack-Themas: Quellen aufloesen (Master + Erg), gewichtet mischen (Standard gleich).
 * Ohne Quelle (Platzhalter) `undefined` -> Outline.
 */
export function resolvePhysikPackGenerate(topicId: string): Topic['generate'] | undefined {
  const { sources } = resolvePhysikPackSources(topicId)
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
  grades: readonly PhysikGradeSpec[]
  changelog: string
}

const buildTopic = (
  [id, title, keywords]: PhysikGradeSpec['areas'][number]['topics'][number],
): PackTopic => {
  const mapped = (PHYSIK_PACK_TOPIC_MAPPINGS[id]?.sources.length ?? 0) > 0
  // Nur unfreigegebene Erg-Quellen: Thema bleibt gesperrt (Export traegt neu/released:false in die Pack-JSON).
  const locked = mapped && isPhysikPackTopicLocked(id)
  return {
    id,
    title,
    pointsPerTask: 10,
    tasksPerRound: PHYSIK_PACK_SHORT_POOLS[id] ?? DEFAULT_TASKS_PER_ROUND,
    ...(keywords.length ? { keywords: [...keywords] } : {}),
    ...(locked ? { neu: true, released: false } : mapped ? { released: true } : {}),
  }
}

function buildGrade(meta: PackMeta, spec: PhysikGradeSpec): PackGrade {
  const areas: PackArea[] = spec.areas.map((a) => ({
    id: a.id,
    title: a.title,
    ...(a.ustd !== undefined ? { ustd: a.ustd } : {}),
    topics: a.topics.map(buildTopic),
  }))
  return {
    id: spec.id,
    title: `${spec.gradeTitle} · ${meta.trackLabel}`,
    subjectTitle: 'Physik',
    gradeTitle: spec.gradeTitle,
    description: `Physik ${meta.trackLabel} (${meta.lehrplan}): ${areas.map((a) => a.title).join('; ')}.`,
    searchHints: ['Physik', spec.gradeTitle, ...areas.map((a) => a.title)],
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
    subject: 'Physik',
    version: '1.1.0',
    changelog: meta.changelog,
    contentHash: packContentHash(official, []),
    official,
    extras: [],
  }
}

export function buildOberschuleHsPhysikPack(): CurriculumPack {
  return buildPack({
    id: OS_HS_PHYSIK_PACK_ID,
    title: 'Oberschule Sachsen · Physik · Hauptschulbildungsgang',
    region: 'Sachsen',
    school: 'Oberschule',
    trackLabel: 'Hauptschulbildungsgang',
    lehrplan: 'Lehrplan Oberschule Physik',
    grades: OS_HS_PHYSIK_GRADES,
    changelog:
      'Klassen 6–9 (Hauptschulbildungsgang). Aufgaben aus dem Pool Gymnasium Sachsen · Physik, ergänzt um eigene Ergänzungsthemen für Lehrplaninhalte ohne Gym-Gegenstück.',
  })
}

export function buildOberschuleRsPhysikPack(): CurriculumPack {
  return buildPack({
    id: OS_RS_PHYSIK_PACK_ID,
    title: 'Oberschule Sachsen · Physik · Realschulbildungsgang',
    region: 'Sachsen',
    school: 'Oberschule',
    trackLabel: 'Realschulbildungsgang',
    lehrplan: 'Lehrplan Oberschule Physik',
    grades: OS_RS_PHYSIK_GRADES,
    changelog:
      'Klassen 6–10 (Realschulbildungsgang). Aufgaben aus dem Pool Gymnasium Sachsen · Physik, ergänzt um eigene Ergänzungsthemen für Lehrplaninhalte ohne Gym-Gegenstück.',
  })
}

export function buildGymSachsenAnhaltPhysikPack(): CurriculumPack {
  return buildPack({
    id: GYM_SACHSEN_ANHALT_PHYSIK_PACK_ID,
    title: 'Gymnasium Sachsen-Anhalt · Physik',
    region: 'Sachsen-Anhalt',
    school: 'Gymnasium',
    trackLabel: 'Gymnasium',
    lehrplan: 'Fachlehrplan Gymnasium Physik',
    grades: GYM_ST_PHYSIK_GRADES,
    changelog:
      'Klassen 6–9, Jahrgang 10 (Einführungsphase) und Qualifikationsphase (gA/eA). Aufgaben aus dem Pool Gymnasium Sachsen · Physik, ergänzt um eigene Ergänzungsthemen für Lehrplaninhalte ohne Gym-Gegenstück.',
  })
}

export function buildSekundarschuleSachsenAnhaltHsPhysikPack(): CurriculumPack {
  return buildPack({
    id: SKS_SACHSEN_ANHALT_HS_PHYSIK_PACK_ID,
    title: 'Sekundarschule Sachsen-Anhalt · Physik · Hauptschulabschluss',
    region: 'Sachsen-Anhalt',
    school: 'Sekundarschule',
    trackLabel: 'Hauptschulabschluss',
    lehrplan: 'Fachlehrplan Sekundarschule Physik',
    grades: SKS_HS_PHYSIK_GRADES,
    changelog:
      'Klassen 6–9 (HSA). Aufgaben aus dem Pool Gymnasium Sachsen · Physik, ergänzt um eigene Ergänzungsthemen für Lehrplaninhalte ohne Gym-Gegenstück.',
  })
}

export function buildSekundarschuleSachsenAnhaltRsPhysikPack(): CurriculumPack {
  return buildPack({
    id: SKS_SACHSEN_ANHALT_RS_PHYSIK_PACK_ID,
    title: 'Sekundarschule Sachsen-Anhalt · Physik · Realschulabschluss',
    region: 'Sachsen-Anhalt',
    school: 'Sekundarschule',
    trackLabel: 'Realschulabschluss',
    lehrplan: 'Fachlehrplan Sekundarschule Physik',
    grades: SKS_RS_PHYSIK_GRADES,
    changelog:
      'Klassen 6–10 (RSA). Aufgaben aus dem Pool Gymnasium Sachsen · Physik, ergänzt um eigene Ergänzungsthemen für Lehrplaninhalte ohne Gym-Gegenstück.',
  })
}

export const PHYSIK_LEHRPLAN_PACK_BUILDERS: ReadonlyArray<{ id: string; build: () => CurriculumPack }> = [
  { id: OS_HS_PHYSIK_PACK_ID, build: buildOberschuleHsPhysikPack },
  { id: OS_RS_PHYSIK_PACK_ID, build: buildOberschuleRsPhysikPack },
  { id: GYM_SACHSEN_ANHALT_PHYSIK_PACK_ID, build: buildGymSachsenAnhaltPhysikPack },
  { id: SKS_SACHSEN_ANHALT_HS_PHYSIK_PACK_ID, build: buildSekundarschuleSachsenAnhaltHsPhysikPack },
  { id: SKS_SACHSEN_ANHALT_RS_PHYSIK_PACK_ID, build: buildSekundarschuleSachsenAnhaltRsPhysikPack },
]
