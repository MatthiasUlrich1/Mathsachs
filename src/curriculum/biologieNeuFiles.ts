/**
 * Biologie Gymnasium Sachsen: Liste aller Neu-Dateien (Quelle der Wahrheit für die Registrierung).
 *
 * Jede Klassen-/Lernbereichs-Datei (z. B. `biologieK5NeuErg.ts`, `biologieK6NeuErg.ts`, …) exportiert
 * ein `Record<string, Topic['generate']>` und trägt sich hier EINMAL ein:
 *
 *   import { BIOLOGIE_K5_NEU_ERG_GENERATORS } from './biologieK5NeuErg'
 *   export const BIOLOGIE_NEU_FILES: readonly BiologieNeuFile[] = [
 *     { label: 'K5 Erg', generators: BIOLOGIE_K5_NEU_ERG_GENERATORS },
 *   ]
 *
 * Schlüssel im Record:
 *   - `<parentId>__neu`  = Kopie eines bestehenden Themas (neu: true, released: false,
 *                          steht im Pack direkt hinter dem Parent, nur Prüfer/Entwickler).
 *   - `<leereThemaId>`   = füllt ein leeres (bisher outlineOnly) Thema; es bleibt neu/released:false,
 *                          ist aber spielbar (nur Prüfer/Entwickler).
 *
 * Freigegebene Themen dürfen NICHT als Schlüssel auftauchen (Guard: biologieNeuQuality.test.ts).
 * Diese Datei darf keine Pack-/Topic-Module importieren (Zyklusgefahr), nur die Content-Dateien.
 */
import type { Topic } from './types'
import { BIOLOGIE_K6_NEU_ERG_B_GENERATORS } from './biologieK6NeuErgB'
import { BIOLOGIE_K5_NEU_ERG_A_GENERATORS } from './biologieK5NeuErgA'
import { BIOLOGIE_K5_NEU_ERG_B_GENERATORS } from './biologieK5NeuErgB'
import { BIOLOGIE_K5_NEU_ERG_C_GENERATORS } from './biologieK5NeuErgC'
import { BIOLOGIE_K6_NEU_ERG_A_GENERATORS } from './biologieK6NeuErgA'
import { BIOLOGIE_K6_NEU_ERG_C_GENERATORS } from './biologieK6NeuErgC'
import { BIOLOGIE_K7_NEU_ERG_A_GENERATORS } from './biologieK7NeuErgA'
import { BIOLOGIE_K7_NEU_ERG_B_GENERATORS } from './biologieK7NeuErgB'
import { BIOLOGIE_K8_NEU_ERG_A_GENERATORS } from './biologieK8NeuErgA'
import { BIOLOGIE_K8_NEU_ERG_B_GENERATORS } from './biologieK8NeuErgB'
import { BIOLOGIE_K9_NEU_ERG_A_GENERATORS } from './biologieK9NeuErgA'
import { BIOLOGIE_K9_NEU_ERG_B_GENERATORS } from './biologieK9NeuErgB'
import { BIOLOGIE_K10_NEU_ERG_A_GENERATORS } from './biologieK10NeuErgA'
import { BIOLOGIE_K10_NEU_ERG_A2_GENERATORS } from './biologieK10NeuErgA2'
import { BIOLOGIE_GK11_NEU_ERG_A_GENERATORS } from './biologieGk11NeuErgA'
import { BIOLOGIE_GK11_NEU_ERG_A2_GENERATORS } from './biologieGk11NeuErgA2'
import { BIOLOGIE_GK11_NEU_ERG_B_GENERATORS } from './biologieGk11NeuErgB'
import { BIOLOGIE_GK11_NEU_ERG_B2_GENERATORS } from './biologieGk11NeuErgB2'
import { BIOLOGIE_GK11_NEU_ERG_B3_GENERATORS } from './biologieGk11NeuErgB3'
import { BIOLOGIE_GK11_NEU_ERG_B4_GENERATORS } from './biologieGk11NeuErgB4'
import { BIOLOGIE_LK11_NEU_ERG_A_GENERATORS } from './biologieLk11NeuErgA'
import { BIOLOGIE_LK11_NEU_ERG_A5_GENERATORS } from './biologieLk11NeuErgA5'
import { BIOLOGIE_LK11_NEU_ERG_A4_GENERATORS } from './biologieLk11NeuErgA4'
import { BIOLOGIE_LK11_NEU_ERG_A3_GENERATORS } from './biologieLk11NeuErgA3'
import { BIOLOGIE_LK11_NEU_ERG_A2_GENERATORS } from './biologieLk11NeuErgA2'
import { BIOLOGIE_GK12_NEU_ERG_A_GENERATORS } from './biologieGk12NeuErgA'
import { BIOLOGIE_GK12_NEU_ERG_A2_GENERATORS } from './biologieGk12NeuErgA2'
import { BIOLOGIE_GK12_NEU_ERG_B_GENERATORS } from './biologieGk12NeuErgB'
import { BIOLOGIE_GK12_NEU_ERG_B2_GENERATORS } from './biologieGk12NeuErgB2'
import { BIOLOGIE_K10_NEU_ERG_B_GENERATORS } from './biologieK10NeuErgB'
import { BIOLOGIE_K10_NEU_ERG_B2_GENERATORS } from './biologieK10NeuErgB2'
import { BIOLOGIE_LK11_NEU_ERG_B_GENERATORS } from './biologieLk11NeuErgB'
import { BIOLOGIE_LK11_NEU_ERG_B2_GENERATORS } from './biologieLk11NeuErgB2'
import { BIOLOGIE_LK11_NEU_ERG_B3_GENERATORS } from './biologieLk11NeuErgB3'
import { BIOLOGIE_LK12_NEU_ERG_B_GENERATORS } from './biologieLk12NeuErgB'
import { BIOLOGIE_LK12_NEU_ERG_B2_GENERATORS } from './biologieLk12NeuErgB2'
import { BIOLOGIE_LK12_NEU_ERG_B3_GENERATORS } from './biologieLk12NeuErgB3'
import { BIOLOGIE_LK11_NEU_ERG_C_GENERATORS } from './biologieLk11NeuErgC'
import { BIOLOGIE_LK11_NEU_ERG_C2_GENERATORS } from './biologieLk11NeuErgC2'
import { BIOLOGIE_LK11_NEU_ERG_C3_GENERATORS } from './biologieLk11NeuErgC3'
import { BIOLOGIE_LK12_NEU_ERG_A_GENERATORS } from './biologieLk12NeuErgA'
import { BIOLOGIE_LK12_NEU_ERG_C_GENERATORS } from './biologieLk12NeuErgC'
import { BIOLOGIE_LK12_NEU_ERG_C2_GENERATORS } from './biologieLk12NeuErgC2'
import { BIOLOGIE_LK12_NEU_ERG_C3_GENERATORS } from './biologieLk12NeuErgC3'
import { BIOLOGIE_LK12_NEU_ERG_D_GENERATORS } from './biologieLk12NeuErgD'
import { BIOLOGIE_LK12_NEU_ERG_A2_GENERATORS } from './biologieLk12NeuErgA2'
import { BIOLOGIE_LK12_NEU_ERG_D2_GENERATORS } from './biologieLk12NeuErgD2'
import { BIOLOGIE_LK12_NEU_ERG_A3_GENERATORS } from './biologieLk12NeuErgA3'
import { BIOLOGIE_LK12_NEU_ERG_A4_GENERATORS } from './biologieLk12NeuErgA4'

export interface BiologieNeuFile {
  /** Kurzname für Testausgaben, z. B. 'K5 Erg'. Eindeutig. */
  label: string
  generators: Record<string, Topic['generate']>
}

export const BIOLOGIE_NEU_FILES: readonly BiologieNeuFile[] = [
  { label: 'K5 Erg A', generators: BIOLOGIE_K5_NEU_ERG_A_GENERATORS },
  { label: 'K5 Erg B', generators: BIOLOGIE_K5_NEU_ERG_B_GENERATORS },
  { label: 'K5 Erg C', generators: BIOLOGIE_K5_NEU_ERG_C_GENERATORS },
  { label: 'K6 Erg A', generators: BIOLOGIE_K6_NEU_ERG_A_GENERATORS },
  { label: 'K6 Erg B', generators: BIOLOGIE_K6_NEU_ERG_B_GENERATORS },
  { label: 'K6 Erg C', generators: BIOLOGIE_K6_NEU_ERG_C_GENERATORS },
  { label: 'K7 Erg A', generators: BIOLOGIE_K7_NEU_ERG_A_GENERATORS },
  { label: 'K7 Erg B', generators: BIOLOGIE_K7_NEU_ERG_B_GENERATORS },
  { label: 'K8 Erg A', generators: BIOLOGIE_K8_NEU_ERG_A_GENERATORS },
  { label: 'K8 Erg B', generators: BIOLOGIE_K8_NEU_ERG_B_GENERATORS },
  { label: 'K9 Erg A', generators: BIOLOGIE_K9_NEU_ERG_A_GENERATORS },
  { label: 'K9 Erg B', generators: BIOLOGIE_K9_NEU_ERG_B_GENERATORS },
  { label: 'K10 Erg A', generators: BIOLOGIE_K10_NEU_ERG_A_GENERATORS },
  { label: 'K10 Erg A2', generators: BIOLOGIE_K10_NEU_ERG_A2_GENERATORS },
  { label: 'K10 Erg B', generators: BIOLOGIE_K10_NEU_ERG_B_GENERATORS },
  { label: 'K10 Erg B2', generators: BIOLOGIE_K10_NEU_ERG_B2_GENERATORS },
  { label: 'GK11 Erg A', generators: BIOLOGIE_GK11_NEU_ERG_A_GENERATORS },
  { label: 'GK11 Erg A2', generators: BIOLOGIE_GK11_NEU_ERG_A2_GENERATORS },
  { label: 'GK11 Erg B', generators: BIOLOGIE_GK11_NEU_ERG_B_GENERATORS },
  { label: 'GK11 Erg B2', generators: BIOLOGIE_GK11_NEU_ERG_B2_GENERATORS },
  { label: 'GK11 Erg B3', generators: BIOLOGIE_GK11_NEU_ERG_B3_GENERATORS },
  { label: 'GK11 Erg B4', generators: BIOLOGIE_GK11_NEU_ERG_B4_GENERATORS },
  { label: 'GK12 Erg A', generators: BIOLOGIE_GK12_NEU_ERG_A_GENERATORS },
  { label: 'GK12 Erg A2', generators: BIOLOGIE_GK12_NEU_ERG_A2_GENERATORS },
  { label: 'GK12 Erg B', generators: BIOLOGIE_GK12_NEU_ERG_B_GENERATORS },
  { label: 'GK12 Erg B2', generators: BIOLOGIE_GK12_NEU_ERG_B2_GENERATORS },
  { label: 'LK11 Erg B', generators: BIOLOGIE_LK11_NEU_ERG_B_GENERATORS },
  { label: 'LK11 Erg B2', generators: BIOLOGIE_LK11_NEU_ERG_B2_GENERATORS },
  { label: 'LK11 Erg B3', generators: BIOLOGIE_LK11_NEU_ERG_B3_GENERATORS },
  { label: 'LK11 Erg A', generators: BIOLOGIE_LK11_NEU_ERG_A_GENERATORS },
  { label: 'LK11 Erg A5', generators: BIOLOGIE_LK11_NEU_ERG_A5_GENERATORS },
  { label: 'LK11 Erg A4', generators: BIOLOGIE_LK11_NEU_ERG_A4_GENERATORS },
  { label: 'LK11 Erg A3', generators: BIOLOGIE_LK11_NEU_ERG_A3_GENERATORS },
  { label: 'LK11 Erg A2', generators: BIOLOGIE_LK11_NEU_ERG_A2_GENERATORS },
  { label: 'LK12 Erg B', generators: BIOLOGIE_LK12_NEU_ERG_B_GENERATORS },
  { label: 'LK12 Erg B2', generators: BIOLOGIE_LK12_NEU_ERG_B2_GENERATORS },
  { label: 'LK12 Erg B3', generators: BIOLOGIE_LK12_NEU_ERG_B3_GENERATORS },
  { label: 'LK11 Erg C', generators: BIOLOGIE_LK11_NEU_ERG_C_GENERATORS },
  { label: 'LK11 Erg C2', generators: BIOLOGIE_LK11_NEU_ERG_C2_GENERATORS },
  { label: 'LK11 Erg C3', generators: BIOLOGIE_LK11_NEU_ERG_C3_GENERATORS },
  { label: 'LK12 Erg A', generators: BIOLOGIE_LK12_NEU_ERG_A_GENERATORS },
  { label: 'LK12 Erg C', generators: BIOLOGIE_LK12_NEU_ERG_C_GENERATORS },
  { label: 'LK12 Erg C2', generators: BIOLOGIE_LK12_NEU_ERG_C2_GENERATORS },
  { label: 'LK12 Erg C3', generators: BIOLOGIE_LK12_NEU_ERG_C3_GENERATORS },
  { label: 'LK12 Erg D', generators: BIOLOGIE_LK12_NEU_ERG_D_GENERATORS },
  { label: 'LK12 Erg D2', generators: BIOLOGIE_LK12_NEU_ERG_D2_GENERATORS },
  { label: 'LK12 Erg A2', generators: BIOLOGIE_LK12_NEU_ERG_A2_GENERATORS },
  { label: 'LK12 Erg A3', generators: BIOLOGIE_LK12_NEU_ERG_A3_GENERATORS },
  { label: 'LK12 Erg A4', generators: BIOLOGIE_LK12_NEU_ERG_A4_GENERATORS },
]
