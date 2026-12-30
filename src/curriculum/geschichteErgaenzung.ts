/**
 * Geschichte-Ergaenzungspool (versteckt): zusaetzliche Aufgabenbanken fuer Luecken der Geschichte-Lehrplan-Packs
 * (Oberschule SN HS/RS, Gym ST, Sekundarschule ST HS/RS), analog `biologieErgaenzung.ts`.
 * Der Pool ist KEIN Master-Modul; er wird nur ueber Mapping-Quellen `geschichte-erg:<id>` eingebunden.
 *
 * Neue Gruppen-Dateien geschichteErg<Name>.ts fuellen ein Array `GeschichteErgTopic[]`
 * (`{ id: 'ge-erg-<slug>', title, level, generate }`, dedupeKey je Aufgabe `ge:erg:<slug>:<fakt>`), werden in
 * `GESCHICHTE_ERG_GROUPS` eingetragen und dann in `geschichteLehrplanData{Os,GymSt,Sks}.ts` als Quelle
 * `geschichte-erg:<id>` in das Mapping einer Luecke (Platzhalter) gesetzt.
 *
 * Sperre: `GESCHICHTE_ERG_RELEASED_IDS` ist leer, bis der Nutzer ausdruecklich freigibt. Bis dahin sind reine
 * Erg-Themen `neu: true` / `released: false` (nur Pruefer/Entwickler) und werden in Mischthemen nicht eingemischt.
 */
import { GESCHICHTE_ERG_FRUEH_TOPICS } from './geschichteErgFrueh'
import { GESCHICHTE_ERG_MITTELALTER_TOPICS } from './geschichteErgMittelalter'
import { GESCHICHTE_ERG_NEUZEIT_TOPICS } from './geschichteErgNeuzeit'
import { GESCHICHTE_ERG_WELTKRIEGE_TOPICS } from './geschichteErgWeltkriege'
import { GESCHICHTE_ERG_TEILUNG_TOPICS } from './geschichteErgTeilung'
import { GESCHICHTE_ERG_GEGENWART_TOPICS } from './geschichteErgGegenwart'
import type { Topic } from './types'

export type GeschichteErgLevel = 'hs' | 'rs' | 'gym' | 'ost'

export interface GeschichteErgTopic {
  id: string
  title: string
  level: GeschichteErgLevel
  generate: Topic['generate']
}

/** Praefix der Mapping-Quellen: `geschichte-erg:ge-erg-<slug>`. */
export const GESCHICHTE_ERG_SOURCE_PREFIX = 'geschichte-erg'

/** Gruppen `{ key, topics }`, z. B. `{ key: 'antike', topics: GESCHICHTE_ERG_ANTIKE_TOPICS }`. */
export const GESCHICHTE_ERG_GROUPS: ReadonlyArray<{ key: string; topics: readonly GeschichteErgTopic[] }> = [
  { key: 'frueh', topics: GESCHICHTE_ERG_FRUEH_TOPICS },
  { key: 'mittelalter', topics: GESCHICHTE_ERG_MITTELALTER_TOPICS },
  { key: 'neuzeit', topics: GESCHICHTE_ERG_NEUZEIT_TOPICS },
  { key: 'weltkriege', topics: GESCHICHTE_ERG_WELTKRIEGE_TOPICS },
  { key: 'teilung', topics: GESCHICHTE_ERG_TEILUNG_TOPICS },
  { key: 'gegenwart', topics: GESCHICHTE_ERG_GEGENWART_TOPICS },
]

export const GESCHICHTE_ERG_TOPICS: readonly GeschichteErgTopic[] = GESCHICHTE_ERG_GROUPS.flatMap((g) => g.topics)

const BY_ID: ReadonlyMap<string, GeschichteErgTopic> = new Map(GESCHICHTE_ERG_TOPICS.map((t) => [t.id, t]))

/** Vom Nutzer freigegebene Erg-IDs. Noch keine Freigabe: leer. */
export const GESCHICHTE_ERG_RELEASED_IDS: ReadonlySet<string> = new Set<string>()

export const isGeschichteErgSource = (ref: string): boolean => ref.startsWith(`${GESCHICHTE_ERG_SOURCE_PREFIX}:`)
export const getGeschichteErgTopic = (id: string): GeschichteErgTopic | undefined => BY_ID.get(id)
export const resolveGeschichteErgGenerate = (id: string): Topic['generate'] | undefined => BY_ID.get(id)?.generate
export const isGeschichteErgReleased = (id: string): boolean => GESCHICHTE_ERG_RELEASED_IDS.has(id)
