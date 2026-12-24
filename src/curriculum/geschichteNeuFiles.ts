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
 *   - `<parentId>__neu`  = Kopie eines bestehenden Themas (steht im Pack direkt hinter dem Parent).
 *   - `<leereThemaId>`   = füllt ein leeres Thema unter seiner eigenen ID.
 * Beides bleibt `neu: true` / `released: false` (nur Prüfer/Entwickler).
 *
 * Freigegebene Themen und Themen mit eigener Bank dürfen NICHT als Schlüssel auftauchen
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
]
