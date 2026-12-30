/**
 * Geschichte Gymnasium Sachsen: Registry der Neu-Banken.
 *
 * Seit dem Merge (Freigabe durch den Nutzer, 30.12.2026; Vorbild Biologie 2.0.0, `biologieNeuTopics.ts`) gilt:
 *  - `<parent>__neu`-Banken sind KEIN eigenes Thema mehr; sie werden in `geschichteGenerators.ts` per
 *    `blendGenerators` mit dem Parent-Generator gemischt. Alte `__neu`-IDs laufen über `legacyNeuIdToParent`
 *    auf den Parent.
 *  - Banken unter einer eigenen Themen-ID (bisher leere Themen, „Füllungen“) bleiben unter dieser ID
 *    und sind reguläre, freigegebene Themen.
 *
 * Die Per-Klasse-Dateien stehen in `geschichteNeuFiles.ts`.
 */
import { GESCHICHTE_NEU_FILES } from './geschichteNeuFiles'
import { legacyNeuIdToParent, NEU_ID_SUFFIX } from './mergeNeu'
import type { Topic } from './types'

export const GESCHICHTE_NEU_SUFFIX = NEU_ID_SUFFIX

function mergeGenerators(): Record<string, Topic['generate']> {
  const out: Record<string, Topic['generate']> = {}
  for (const file of GESCHICHTE_NEU_FILES) {
    for (const [id, gen] of Object.entries(file.generators)) {
      // Doppelte Registrierung fängt geschichteNeuQuality.test.ts ab; hier gewinnt die erste.
      if (!(id in out)) out[id] = gen
    }
  }
  return out
}

/** Alle registrierten rohen Neu-Banken (Kopien und Füllungen). */
export const GESCHICHTE_NEU_GENERATORS: Readonly<Record<string, Topic['generate']>> = mergeGenerators()

/** `<parent>__neu`-Banken (werden in den Parent gemischt). */
export const GESCHICHTE_NEU_COPY_IDS: readonly string[] = Object.keys(GESCHICHTE_NEU_GENERATORS).filter(
  (id) => id.endsWith(GESCHICHTE_NEU_SUFFIX),
)

/** IDs bisher leerer Themen, die unter ihrer eigenen ID gefüllt sind. */
export const GESCHICHTE_NEU_FILL_IDS: readonly string[] = Object.keys(GESCHICHTE_NEU_GENERATORS).filter(
  (id) => !id.endsWith(GESCHICHTE_NEU_SUFFIX),
)

/** Alle von Neu-Dateien verwalteten Bank-IDs (Kopien und Füllungen). */
export const GESCHICHTE_NEU_MANAGED_IDS: readonly string[] = Object.keys(GESCHICHTE_NEU_GENERATORS)

/** Parent-IDs, die eine `__neu`-Bank mischen. */
export const GESCHICHTE_NEU_MERGED_PARENT_IDS: readonly string[] =
  GESCHICHTE_NEU_COPY_IDS.map(legacyNeuIdToParent)

const COPIES = new Set(GESCHICHTE_NEU_COPY_IDS)
const FILLS = new Set(GESCHICHTE_NEU_FILL_IDS)
const MERGED_PARENTS = new Set(GESCHICHTE_NEU_MERGED_PARENT_IDS)

/** true, wenn das Thema von einer Neu-Datei bedient wird (Füllung oder Parent einer gemischten Bank). */
export function isGeschichteNeuManaged(topicId: string): boolean {
  return FILLS.has(topicId) || MERGED_PARENTS.has(legacyNeuIdToParent(topicId))
}
export function isGeschichteNeuCopy(topicId: string): boolean {
  return COPIES.has(topicId)
}
export function isGeschichteNeuFill(topicId: string): boolean {
  return FILLS.has(topicId)
}
export function geschichteNeuParentId(copyId: string): string {
  return legacyNeuIdToParent(copyId)
}
