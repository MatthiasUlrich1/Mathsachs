/**
 * Physik-Ergaenzungspool (versteckt): zusaetzliche Aufgabenbanken fuer Luecken der Physik-Lehrplan-Packs
 * (Oberschule SN HS/RS, Gym ST, Sekundarschule ST HS/RS). Der Pool ist KEIN Master-Modul und erscheint
 * nirgends als eigene Gliederung; er wird nur ueber Mapping-Quellen `physik-erg:<id>` eingebunden.
 *
 * ANLEITUNG FUER INHALTS-AGENTEN
 * 1. Gruppen-Datei: `src/curriculum/physikErg<Gruppe>Topics.ts` (Mech, Elek, Waerme, Optik, Schall, Strahl,
 *    Wahl, Energie, Ost10, OstMw, OstEm). Die elf Dateien existieren als leere Huelle und sind unten schon importiert; ihr fuellt nur
 *    das Array `PHYSIK_ERG_<GRUPPE>_TOPICS`. Eine neue, neunte Gruppe = eine Datei + EIN Eintrag in
 *    `PHYSIK_ERG_GROUPS` (Import + Zeile).
 * 2. Eintrag: `{ id: 'ph-erg-<gruppe>-<slug>', title, level: 'hs'|'rs'|'gym'|'ost', generate }`.
 *    - id: Praefix `ph-erg-<gruppe-kleingeschrieben>-`, app-weit eindeutig, nur [a-z0-9-].
 *    - level (Zielniveau der Aufgaben): 'hs' = Hauptschule/HSA, 'rs' = Realschule/RSA (auch fuer HS
 *      nutzbar, wenn nicht schwerer), 'gym' = Gymnasium Sek I, 'ost' = Oberstufe / Gym-ST Jg 10 + QP.
 * 3. dedupeKey JEDER Aufgabe: `ph:erg:<gruppe>:<slug>:<fakt>` (Praefix `ph:erg:` ist Pflicht und wird
 *    getestet). Gleicher Fakt = gleicher Key, auch bei anderer Formulierung/Interaktion. Mind. 13 verschiedene
 *    Identitaeten je Thema ueber 400 Seeds, Runde zu 10 ohne Dublette, MC-Anteil <= 35 %, Rechenanteil <= 50 %.
 *    Regeln aus `.cursor/rules/*.mdc` (handgeschrieben, Regel 0c, Guards) gelten unveraendert.
 * 4. Einbinden: in `physikLehrplanData{Os,GymSt,Sks}.ts` als Quelle `physik-erg:<id>` im Mapping eines
 *    Pack-Themas (optional `weights`, gleiche Reihenfolge wie `sources`; Standard gleich gewichtet).
 *    Ein Erg-Thema darf je Pack hoechstens einmal verwendet werden.
 *
 * SPERRE / FREIGABE
 * - `PHYSIK_ERG_RELEASED_IDS`: vom Nutzer freigegebene Erg-IDs. Freigabe 10.12.2026: alle Themen des Pools.
 * - Pack-Thema, dessen aufloesbare Quellen NUR unfreigegebene Erg-Quellen sind: wird als `neu: true` /
 *   `released: false` ausgeliefert (sichtbar nur fuer Pruefer/Entwickler, siehe topicVisibility.ts).
 * - Mischthema (Master und/oder freigegebene Erg + unfreigegebene Erg): unfreigegebene Erg-Quellen werden
 *   fuer alle Nutzer NICHT eingemischt; das Thema bleibt freigegeben. Nach Freigabe fliessen sie ein.
 */
import type { Topic } from './types'
import { PHYSIK_ERG_ELEK_TOPICS } from './physikErgElekTopics'
import { PHYSIK_ERG_MECH_TOPICS } from './physikErgMechTopics'
import { PHYSIK_ERG_OPTIK_TOPICS } from './physikErgOptikTopics'
import { PHYSIK_ERG_ENERGIE_TOPICS } from './physikErgEnergieTopics'
import { PHYSIK_ERG_OST10_TOPICS } from './physikErgOst10Topics'
import { PHYSIK_ERG_OSTEM_TOPICS } from './physikErgOstEmTopics'
import { PHYSIK_ERG_OSTMW_TOPICS } from './physikErgOstMwTopics'
import { PHYSIK_ERG_SCHALL_TOPICS } from './physikErgSchallTopics'
import { PHYSIK_ERG_STRAHL_TOPICS } from './physikErgStrahlTopics'
import { PHYSIK_ERG_WAERME_TOPICS } from './physikErgWaermeTopics'
import { PHYSIK_ERG_WAHL_TOPICS } from './physikErgWahlTopics'

export type PhysikErgLevel = 'hs' | 'rs' | 'gym' | 'ost'

export interface PhysikErgTopic {
  id: string
  title: string
  level: PhysikErgLevel
  generate: Topic['generate']
}

/** Praefix der Mapping-Quellen: `physik-erg:ph-erg-mech-hebel`. */
export const PHYSIK_ERG_SOURCE_PREFIX = 'physik-erg'

export const PHYSIK_ERG_GROUPS: ReadonlyArray<{ key: string; topics: readonly PhysikErgTopic[] }> = [
  { key: 'mech', topics: PHYSIK_ERG_MECH_TOPICS },
  { key: 'elek', topics: PHYSIK_ERG_ELEK_TOPICS },
  { key: 'waerme', topics: PHYSIK_ERG_WAERME_TOPICS },
  { key: 'optik', topics: PHYSIK_ERG_OPTIK_TOPICS },
  { key: 'schall', topics: PHYSIK_ERG_SCHALL_TOPICS },
  { key: 'strahl', topics: PHYSIK_ERG_STRAHL_TOPICS },
  { key: 'wahl', topics: PHYSIK_ERG_WAHL_TOPICS },
  { key: 'energie', topics: PHYSIK_ERG_ENERGIE_TOPICS },
  { key: 'ost10', topics: PHYSIK_ERG_OST10_TOPICS },
  { key: 'ostmw', topics: PHYSIK_ERG_OSTMW_TOPICS },
  { key: 'ostem', topics: PHYSIK_ERG_OSTEM_TOPICS },
]

export const PHYSIK_ERG_TOPICS: readonly PhysikErgTopic[] = PHYSIK_ERG_GROUPS.flatMap((g) => g.topics)

const BY_ID: ReadonlyMap<string, PhysikErgTopic> = new Map(PHYSIK_ERG_TOPICS.map((t) => [t.id, t]))

/** Vom Nutzer freigegebene Erg-IDs (Freigabe 10.12.2026: alle). Nicht enthaltene IDs bleiben gesperrt (neu/released:false bzw. nicht eingemischt). */
export const PHYSIK_ERG_RELEASED_IDS: ReadonlySet<string> = new Set<string>(PHYSIK_ERG_TOPICS.map((t) => t.id))

export const isPhysikErgSource = (ref: string): boolean => ref.startsWith(`${PHYSIK_ERG_SOURCE_PREFIX}:`)
export const getPhysikErgTopic = (id: string): PhysikErgTopic | undefined => BY_ID.get(id)
export const resolvePhysikErgGenerate = (id: string): Topic['generate'] | undefined => BY_ID.get(id)?.generate
export const isPhysikErgReleased = (id: string): boolean => PHYSIK_ERG_RELEASED_IDS.has(id)
