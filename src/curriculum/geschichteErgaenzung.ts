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
 * Freigabe: alle 65 Themen sind seit 31.12.2026 vom Nutzer freigegeben (`GESCHICHTE_ERG_RELEASED_IDS`). Die Liste ist
 * bewusst ausgeschrieben: Kuenftige Erg-Themen bleiben gesperrt (`neu: true` / `released: false`, nur Pruefer/Entwickler;
 * in Mischthemen nicht eingemischt), bis sie hier nach ausdruecklicher Freigabe eingetragen werden.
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

/** Vom Nutzer freigegebene Erg-IDs (31.12.2026: alle 65). Neue IDs nur nach ausdruecklicher Freigabe ergaenzen. */
export const GESCHICHTE_ERG_RELEASED_IDS: ReadonlySet<string> = new Set<string>([
  'ge-erg-archaeologie',
  'ge-erg-nebra',
  'ge-erg-aegypten-bilder',
  'ge-erg-recherche-datenschutz',
  'ge-erg-antike-sklaven',
  'ge-erg-unfreiheit-gegenwart',
  'ge-erg-aufbegehren',
  'ge-erg-byzanz',
  'ge-erg-herrschaftszeichen',
  'ge-erg-sachzeugnisse',
  'ge-erg-ottonen',
  'ge-erg-ottonen-erbe',
  'ge-erg-sachsenspiegel',
  'ge-erg-miniaturen',
  'ge-erg-frauen-mittelalter',
  'ge-erg-stadtrechte',
  'ge-erg-staedte-sachsen-anhalt',
  'ge-erg-romanik',
  'ge-erg-sklavenhandel',
  'ge-erg-oekologie-austausch',
  'ge-erg-seuchen-medizin',
  'ge-erg-reformation-medien',
  'ge-erg-reformation-region',
  'ge-erg-barockschloss',
  'ge-erg-anhalt-dessau',
  'ge-erg-aufklaerer-region',
  'ge-erg-frauenrechte-terror',
  'ge-erg-region-praesentieren',
  'ge-erg-industrie-region',
  'ge-erg-sachtexte',
  'ge-erg-historienbild',
  'ge-erg-deutsche-kolonien',
  'ge-erg-spuren-19-jahrhundert',
  'ge-erg-expressionismus',
  'ge-erg-kriegerdenkmale',
  'ge-erg-sowjetunion',
  'ge-erg-propaganda',
  'ge-erg-ns-mythen',
  'ge-erg-kriegsverbrechen',
  'ge-erg-strafprozesse',
  'ge-erg-ns-gedenken-region',
  'ge-erg-dokumentation',
  'ge-erg-stalin-terror',
  'ge-erg-weitere-opfer',
  'ge-erg-uno-1945',
  'ge-erg-wettruesten',
  'ge-erg-nachkriegsgesellschaft',
  'ge-erg-juni-1953',
  'ge-erg-runder-tisch',
  'ge-erg-ddr-aufarbeitung',
  'ge-erg-zeitzeugen',
  'ge-erg-ausstellung',
  'ge-erg-jugend-schule',
  'ge-erg-jugend-identitaet',
  'ge-erg-migration-heute',
  'ge-erg-usa-europa',
  'ge-erg-konflikt-heute',
  'ge-erg-geschichtskultur',
  'ge-erg-persoenlichkeit',
  'ge-erg-manipulation',
  'ge-erg-konstrukt',
  'ge-erg-altes-reich-1800',
  'ge-erg-gruenderkrise',
  'ge-erg-usa-industrialisierung',
  'ge-erg-usa-deutschland',
])

export const isGeschichteErgSource = (ref: string): boolean => ref.startsWith(`${GESCHICHTE_ERG_SOURCE_PREFIX}:`)
export const getGeschichteErgTopic = (id: string): GeschichteErgTopic | undefined => BY_ID.get(id)
export const resolveGeschichteErgGenerate = (id: string): Topic['generate'] | undefined => BY_ID.get(id)?.generate
export const isGeschichteErgReleased = (id: string): boolean => GESCHICHTE_ERG_RELEASED_IDS.has(id)
