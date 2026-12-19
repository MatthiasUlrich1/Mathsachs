/**
 * Typen der Biologie-Lehrplan-Gliederung (Oberschule Sachsen u. a.).
 * Die Physik-Typen sind fachneutral (Gliederung: Klasse > Lernbereich > Thema, Mapping auf Master-Quellen),
 * daher hier nur als Biologie-Aliasse wiederverwendet; `physikLehrplanTypes.ts` bleibt unverändert.
 */
import type {
  PhysikAreaSpec,
  PhysikGradeSpec,
  PhysikMappingTable,
  PhysikTopicSpec,
} from './physikLehrplanTypes'

/** Kompaktes Thema der Lehrplan-Gliederung: `[id, Titel, Schlagwörter]`. */
export type BiologieTopicSpec = PhysikTopicSpec
export type BiologieAreaSpec = PhysikAreaSpec
export type BiologieGradeSpec = PhysikGradeSpec
/** Pack-Thema-ID -> Mapping (`sources: []` = Platzhalter). */
export type BiologieMappingTable = PhysikMappingTable
