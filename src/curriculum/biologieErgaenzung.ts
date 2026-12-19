/**
 * Biologie-Ergaenzungspool (versteckt, 86 handgeschriebene Themen in 6 Gruppen): zusaetzliche Aufgabenbanken fuer Luecken der
 * Biologie-Lehrplan-Packs (Oberschule SN HS/RS, Gym ST, Sekundarschule ST HS/RS), analog `physikErgaenzung.ts`.
 * Der Pool ist KEIN Master-Modul; er wird nur ueber Mapping-Quellen `biologie-erg:<id>` eingebunden.
 *
 * Gruppen-Dateien biologieErg{Tiere,Pflanzen,ZelleGenetik,Mensch,OekoEvo,Qp}.ts fuellen ihr Array
 * (`{ id: 'bio-erg-<slug>', title, level, generate }`, IDs laut docs/lehrplan-mapping/biologie-ergaenzung-katalog.md), dedupeKey je Aufgabe `bio:erg:<slug>:<fakt>`,
 * dann in `biologieLehrplanData{Os,GymSt,Sks}.ts` als Quelle `biologie-erg:<id>` in das Mapping einer Luecke
 * (Platzhalter) eintragen. Freigabe wie bei Physik: alle 86 Erg-Themen sind in
 * `BIOLOGIE_ERG_RELEASED_IDS` freigegeben (19.12.2026), reine Erg-Themen sind fuer alle Rollen sichtbar, Erg-Quellen werden in
 * Mischthemen eingemischt. Die Sperr-Logik (Erg-Quellen ohne Eintrag: reines Erg-Thema `neu: true` / `released: false`, in
 * Mischthemen nicht eingemischt) bleibt fuer kuenftige Erg-Themen erhalten und ist in biologieErgSperre.test.ts getestet.
 */
import type { Topic } from './types'
import { BIOLOGIE_ERG_MENSCH_TOPICS } from './biologieErgMensch'
import { BIOLOGIE_ERG_OEKOEVO_TOPICS } from './biologieErgOekoEvo'
import { BIOLOGIE_ERG_PFLANZEN_TOPICS } from './biologieErgPflanzen'
import { BIOLOGIE_ERG_QP_TOPICS } from './biologieErgQp'
import { BIOLOGIE_ERG_TIERE_TOPICS } from './biologieErgTiere'
import { BIOLOGIE_ERG_ZELLEGENETIK_TOPICS } from './biologieErgZelleGenetik'

export type BiologieErgLevel = 'hs' | 'rs' | 'gym' | 'ost'

export interface BiologieErgTopic {
  id: string
  title: string
  level: BiologieErgLevel
  generate: Topic['generate']
}

/** Praefix der Mapping-Quellen: `biologie-erg:bio-erg-<slug>`. */
export const BIOLOGIE_ERG_SOURCE_PREFIX = 'biologie-erg'

export const BIOLOGIE_ERG_GROUPS: ReadonlyArray<{ key: string; topics: readonly BiologieErgTopic[] }> = [
  { key: 'tiere', topics: BIOLOGIE_ERG_TIERE_TOPICS },
  { key: 'pflanzen', topics: BIOLOGIE_ERG_PFLANZEN_TOPICS },
  { key: 'zellegenetik', topics: BIOLOGIE_ERG_ZELLEGENETIK_TOPICS },
  { key: 'mensch', topics: BIOLOGIE_ERG_MENSCH_TOPICS },
  { key: 'oekoevo', topics: BIOLOGIE_ERG_OEKOEVO_TOPICS },
  { key: 'qp', topics: BIOLOGIE_ERG_QP_TOPICS },
]

export const BIOLOGIE_ERG_TOPICS: readonly BiologieErgTopic[] = BIOLOGIE_ERG_GROUPS.flatMap((g) => g.topics)

const BY_ID: ReadonlyMap<string, BiologieErgTopic> = new Map(BIOLOGIE_ERG_TOPICS.map((t) => [t.id, t]))

/** Vom Nutzer freigegebene Erg-IDs. Freigabe 19.12.2026: alle Themen des Pools. */
export const BIOLOGIE_ERG_RELEASED_IDS: ReadonlySet<string> = new Set<string>(BIOLOGIE_ERG_TOPICS.map((t) => t.id))

export const isBiologieErgSource = (ref: string): boolean => ref.startsWith(`${BIOLOGIE_ERG_SOURCE_PREFIX}:`)
export const getBiologieErgTopic = (id: string): BiologieErgTopic | undefined => BY_ID.get(id)
export const resolveBiologieErgGenerate = (id: string): Topic['generate'] | undefined => BY_ID.get(id)?.generate
export const isBiologieErgReleased = (id: string): boolean => BIOLOGIE_ERG_RELEASED_IDS.has(id)
