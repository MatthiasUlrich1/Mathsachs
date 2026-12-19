/**
 * Biologie Gymnasium Sachsen: Registry der Neu-Banken.
 *
 * Seit dem Merge (Freigabe durch den Nutzer, 17.12.2026; Vorbild Physik 3.0.0, `physikGenerators.ts`) gilt:
 *  - `<parent>__neu`-Banken sind KEIN eigenes Thema mehr; sie werden in `biologieGenerators.ts` per
 *    `blendGenerators` mit dem Parent-Generator gemischt. Alte `__neu`-IDs laufen über `legacyNeuIdToParent`
 *    auf den Parent.
 *  - Banken unter einer eigenen Themen-ID (bisher leere Themen, „Füllungen“) bleiben unter dieser ID
 *    und sind reguläre, freigegebene Themen.
 *
 * Die Per-Klasse-Dateien stehen in `biologieNeuFiles.ts`; hier werden daraus abgeleitet:
 *  - `BIOLOGIE_NEU_GENERATORS` (rohe Banken: Kopien und Füllungen),
 *  - Kopie-IDs (`<parent>__neu`) und Füll-IDs.
 */
import { BIOLOGIE_NEU_FILES } from './biologieNeuFiles'
import { legacyNeuIdToParent, NEU_ID_SUFFIX } from './mergeNeu'
import type { Topic } from './types'

export const BIOLOGIE_NEU_SUFFIX = NEU_ID_SUFFIX

function mergeGenerators(): Record<string, Topic['generate']> {
  const out: Record<string, Topic['generate']> = {}
  for (const file of BIOLOGIE_NEU_FILES) {
    for (const [id, gen] of Object.entries(file.generators)) {
      // Doppelte Registrierung fängt biologieNeuQuality.test.ts ab; hier gewinnt die erste.
      if (!(id in out)) out[id] = gen
    }
  }
  return out
}

/** Alle registrierten rohen Neu-Banken (Kopien und Füllungen). */
export const BIOLOGIE_NEU_GENERATORS: Readonly<Record<string, Topic['generate']>> = mergeGenerators()

/** `<parent>__neu`-Banken (werden in den Parent gemischt). */
export const BIOLOGIE_NEU_COPY_IDS: readonly string[] = Object.keys(BIOLOGIE_NEU_GENERATORS).filter(
  (id) => id.endsWith(BIOLOGIE_NEU_SUFFIX),
)

/** IDs bisher leerer Themen, die unter ihrer eigenen ID gefüllt sind. */
export const BIOLOGIE_NEU_FILL_IDS: readonly string[] = Object.keys(BIOLOGIE_NEU_GENERATORS).filter(
  (id) => !id.endsWith(BIOLOGIE_NEU_SUFFIX),
)

/** Alle von Neu-Dateien verwalteten Bank-IDs (Kopien und Füllungen). */
export const BIOLOGIE_NEU_MANAGED_IDS: readonly string[] = Object.keys(BIOLOGIE_NEU_GENERATORS)

const COPIES = new Set(BIOLOGIE_NEU_COPY_IDS)
const FILLS = new Set(BIOLOGIE_NEU_FILL_IDS)

/** Parent-IDs, die eine `__neu`-Bank mischen. */
export const BIOLOGIE_NEU_MERGED_PARENT_IDS: readonly string[] = BIOLOGIE_NEU_COPY_IDS.map(legacyNeuIdToParent)

const MERGED_PARENTS = new Set(BIOLOGIE_NEU_MERGED_PARENT_IDS)

/** true, wenn das Thema von einer Neu-Datei bedient wird (Füllung oder Parent einer gemischten Bank). */
export function isBiologieNeuManaged(topicId: string): boolean {
  return FILLS.has(topicId) || MERGED_PARENTS.has(legacyNeuIdToParent(topicId))
}
/** true, wenn für die ID eine Neu-Bank vorhanden ist (eigene oder als `__neu`-Bank des Parents). */
export function isBiologieNeuFilled(topicId: string): boolean {
  return isBiologieNeuManaged(topicId)
}
export function isBiologieNeuCopy(topicId: string): boolean {
  return COPIES.has(topicId)
}
export function isBiologieNeuFill(topicId: string): boolean {
  return FILLS.has(topicId)
}
export function biologieNeuParentId(copyId: string): string {
  return legacyNeuIdToParent(copyId)
}
