/**
 * Typen der Geschichte-Lehrplan-Gliederung (Oberschule Sachsen u. a.).
 * Die Physik-Typen sind fachneutral (Gliederung: Klasse > Lernbereich > Thema, Mapping auf Master-Quellen),
 * daher hier nur als Geschichte-Aliasse wiederverwendet; `physikLehrplanTypes.ts` bleibt unverändert.
 */
import type {
  PhysikAreaSpec,
  PhysikGradeSpec,
  PhysikMappingTable,
  PhysikTopicSpec,
} from './physikLehrplanTypes'

/** Kompaktes Thema der Lehrplan-Gliederung: `[id, Titel, Schlagwörter]`. */
export type GeschichteTopicSpec = PhysikTopicSpec
export type GeschichteAreaSpec = PhysikAreaSpec
export type GeschichteGradeSpec = PhysikGradeSpec
/** Pack-Thema-ID -> Mapping (`sources: []` = Platzhalter). */
export type GeschichteMappingTable = PhysikMappingTable
