import type { PackTopicMapping } from './packMapping'

/** Kompaktes Thema der Lehrplan-Gliederung: `[id, Titel, Schlagwörter]`. */
export type PhysikTopicSpec = readonly [id: string, title: string, keywords: readonly string[]]

export interface PhysikAreaSpec {
  id: string
  title: string
  /** Zeitrichtwert laut Lehrplan; fehlt, wenn der Lehrplan keinen nennt. */
  ustd?: number
  topics: readonly PhysikTopicSpec[]
}

export interface PhysikGradeSpec {
  id: string
  /** z. B. „Klasse 6“ */
  gradeTitle: string
  areas: readonly PhysikAreaSpec[]
}

export type PhysikMappingTable = Readonly<Record<string, PackTopicMapping>>
