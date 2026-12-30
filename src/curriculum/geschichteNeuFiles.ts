/**
 * Geschichte Gymnasium Sachsen: Liste aller Neu-Dateien (Quelle der Wahrheit für die Registrierung).
 *
 * Jede Klassen-/Lernbereichs-Datei (z. B. `geschichteK5NeuErgA.ts`) exportiert ein
 * `Record<string, Topic['generate']>` (Banken über `geschichteBankGenerate`) und trägt sich hier EINMAL ein:
 *
 *   import { GESCHICHTE_K5_NEU_ERG_A_GENERATORS } from './geschichteK5NeuErgA'
 *   export const GESCHICHTE_NEU_FILES: readonly GeschichteNeuFile[] = [
 *     { label: 'K5 Erg A', generators: GESCHICHTE_K5_NEU_ERG_A_GENERATORS },
 *   ]
 *
 * Schlüssel im Record:
 *   - `<parentId>__neu`  = Kopie eines bestehenden Themas.
 *   - `<leereThemaId>`   = füllt ein leeres Thema unter seiner eigenen ID.
 * Seit 30.12.2026 (Nutzer-Freigabe) ist beides freigegeben: Kopien werden in den Parent gemischt, Füllungen sind reguläre Themen.
 *
 * Themen mit eigenem Alt-Generator dürfen nicht unter ihrer eigenen ID als Schlüssel auftauchen
 * (Guard: geschichteNeuQuality.test.ts). Diese Datei darf keine Pack-/Topic-Module importieren
 * (Zyklusgefahr), nur die Content-Dateien.
 */
import { GESCHICHTE_6_NEU_F_GENERATORS } from './geschichte6NeuFTopics'
import { GESCHICHTE_K5_A_GENERATORS } from './geschichte5NeuATopics'
import { GESCHICHTE_K5_B_GENERATORS } from './geschichte5NeuBTopics'
import { GESCHICHTE_6_NEU_C_GENERATORS } from './geschichte6NeuCTopics'
import { GESCHICHTE_6_NEU_E_GENERATORS } from './geschichte6NeuETopics'
import { GESCHICHTE_6_NEU_D_GENERATORS } from './geschichte6NeuDTopics'
import { GESCHICHTE_7_NEU_J_GENERATORS } from './geschichte7NeuJTopics'
import { GESCHICHTE_7_NEU_H_GENERATORS } from './geschichte7NeuHTopics'
import { GESCHICHTE_OS_LK11_LB1A_GENERATORS } from './geschichteOsLk11Lb1aNeuTopics'
import { GESCHICHTE_OS_LK11_LB1B_GENERATORS } from './geschichteOsLk11Lb1bNeuTopics'
import { GESCHICHTE_OS_LK12_LB1A_GENERATORS } from './geschichteOsLk12Lb1aNeuTopics'
import { GESCHICHTE_OS_LK12_LB1B_GENERATORS } from './geschichteOsLk12Lb1bNeuTopics'
import { GESCHICHTE_OS_LK12_LB1C_GENERATORS } from './geschichteOsLk12Lb1cNeuTopics'
import { GESCHICHTE_OS_LK12_LB2A_GENERATORS } from './geschichteOsLk12Lb2aNeuTopics'
import type { Topic } from './types'
import { GESCHICHTE_K9_P6_GENERATORS } from './geschichte9DiktaturNeuTopics'
import { GESCHICHTE_K9_P4_GENERATORS } from './geschichte9EuropaNeuTopics'
import { GESCHICHTE_K9_P5_GENERATORS } from './geschichte9WeimarNeuTopics'
import { GESCHICHTE_7_NEU_I_GENERATORS } from './geschichte7NeuITopics'
import { GESCHICHTE_K8_P2_GENERATORS } from './geschichte8IndustrieNeuTopics'
import { GESCHICHTE_K8_P1_GENERATORS } from './geschichte8EinheitNeuTopics'
import { GESCHICHTE_6_NEU_G_GENERATORS } from './geschichte6NeuGTopics'
import { GESCHICHTE_K8_P3_GENERATORS } from './geschichte8KriegNeuTopics'
import { GESCHICHTE_K10_P7_GENERATORS } from './geschichte10KaltkriegNeuTopics'
import { GESCHICHTE_K10_P9_GENERATORS } from './geschichte10WendeNeuTopics'
import { GESCHICHTE_K10_P8_GENERATORS } from './geschichte10TeilungNeuTopics'
import { GESCHICHTE_OS_GK_LB1_GENERATORS } from './geschichteOsGkLb1NeuTopics'
import { GESCHICHTE_OS_GK_LB2_GENERATORS } from './geschichteOsGkLb2NeuTopics'
import { GESCHICHTE_OS_GK_LB3_GENERATORS } from './geschichteOsGkLb3NeuTopics'
import { GESCHICHTE_OS_GK_LB4_GENERATORS } from './geschichteOsGkLb4NeuTopics'
import { GESCHICHTE_OS_LK11_LB1D_GENERATORS } from './geschichteOsLk11Lb1dNeuTopics'
import { GESCHICHTE_OS_LK11_LB1C_GENERATORS } from './geschichteOsLk11Lb1cNeuTopics'
import { GESCHICHTE_OS_LK11_LB2A_GENERATORS } from './geschichteOsLk11Lb2aNeuTopics'
import { GESCHICHTE_OS_LK11_LB2B_GENERATORS } from './geschichteOsLk11Lb2bNeuTopics'
import { GESCHICHTE_OS_LK12_LB2B_GENERATORS } from './geschichteOsLk12Lb2bNeuTopics'

export interface GeschichteNeuFile {
  /** Kurzname für Testausgaben, z. B. 'K5 Erg A'. Eindeutig. */
  label: string
  generators: Record<string, Topic['generate']>
}

export const GESCHICHTE_NEU_FILES: readonly GeschichteNeuFile[] = [
  { label: 'K6 C', generators: GESCHICHTE_6_NEU_C_GENERATORS },
  { label: 'K6 E', generators: GESCHICHTE_6_NEU_E_GENERATORS },
  { label: 'K5 A', generators: GESCHICHTE_K5_A_GENERATORS },
  { label: 'K6 G', generators: GESCHICHTE_6_NEU_G_GENERATORS },
  { label: 'K6 F', generators: GESCHICHTE_6_NEU_F_GENERATORS },
  { label: 'K5 B', generators: GESCHICHTE_K5_B_GENERATORS },
  { label: 'K6 D', generators: GESCHICHTE_6_NEU_D_GENERATORS },
  { label: 'K7 H', generators: GESCHICHTE_7_NEU_H_GENERATORS },
  { label: 'K7 J', generators: GESCHICHTE_7_NEU_J_GENERATORS },
  { label: 'K8 P1', generators: GESCHICHTE_K8_P1_GENERATORS },
  { label: 'K8 P2', generators: GESCHICHTE_K8_P2_GENERATORS },
  { label: 'K7 I', generators: GESCHICHTE_7_NEU_I_GENERATORS },
  { label: 'K8 P3', generators: GESCHICHTE_K8_P3_GENERATORS },
  { label: 'K9 P5', generators: GESCHICHTE_K9_P5_GENERATORS },
  { label: 'K9 P4', generators: GESCHICHTE_K9_P4_GENERATORS },
  { label: 'K9 P6', generators: GESCHICHTE_K9_P6_GENERATORS },
  { label: 'K10 P7', generators: GESCHICHTE_K10_P7_GENERATORS },
  { label: 'K10 P9', generators: GESCHICHTE_K10_P9_GENERATORS },
  { label: 'K10 P8', generators: GESCHICHTE_K10_P8_GENERATORS },
  { label: 'OS P1', generators: GESCHICHTE_OS_GK_LB1_GENERATORS },
  { label: 'OS P2', generators: GESCHICHTE_OS_GK_LB2_GENERATORS },
  { label: 'OS P3', generators: GESCHICHTE_OS_GK_LB3_GENERATORS },
  { label: 'OS P5', generators: GESCHICHTE_OS_LK11_LB1A_GENERATORS },
  { label: 'OS P6', generators: GESCHICHTE_OS_LK11_LB1B_GENERATORS },
  { label: 'OS P4', generators: GESCHICHTE_OS_GK_LB4_GENERATORS },
  { label: 'OS P8', generators: GESCHICHTE_OS_LK11_LB1D_GENERATORS },
  { label: 'OS P7', generators: GESCHICHTE_OS_LK11_LB1C_GENERATORS },
  { label: 'OS P9', generators: GESCHICHTE_OS_LK11_LB2A_GENERATORS },
  { label: 'OS P10', generators: GESCHICHTE_OS_LK11_LB2B_GENERATORS },
  { label: 'OS P11', generators: GESCHICHTE_OS_LK12_LB1A_GENERATORS },
  { label: 'OS P12', generators: GESCHICHTE_OS_LK12_LB1B_GENERATORS },
  { label: 'OS P13', generators: GESCHICHTE_OS_LK12_LB1C_GENERATORS },
  { label: 'OS P14', generators: GESCHICHTE_OS_LK12_LB2A_GENERATORS },
  { label: 'OS P15', generators: GESCHICHTE_OS_LK12_LB2B_GENERATORS },
]
