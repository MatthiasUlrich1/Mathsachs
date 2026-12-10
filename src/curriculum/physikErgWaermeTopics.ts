/**
 * Physik-Ergaenzungspool, Gruppe Waerme, Motoren, Wetter. Anleitung: Kopf von `physikErgaenzung.ts`.
 * IDs: `ph-erg-waerme-<slug>`, dedupeKey-Praefix `ph:erg:waerme:`.
 * Die Themen stehen in den Teil-Dateien physikErgWaermePart1..4.ts, Bausteine in physikErgWaermeKit.ts.
 */
import type { PhysikErgTopic } from './physikErgaenzung'
import { PHYSIK_ERG_WAERME_PART1 } from './physikErgWaermePart1'
import { PHYSIK_ERG_WAERME_PART2 } from './physikErgWaermePart2'
import { PHYSIK_ERG_WAERME_PART3 } from './physikErgWaermePart3'
import { PHYSIK_ERG_WAERME_PART4 } from './physikErgWaermePart4'

export const PHYSIK_ERG_WAERME_TOPICS: PhysikErgTopic[] = [
  ...PHYSIK_ERG_WAERME_PART1,
  ...PHYSIK_ERG_WAERME_PART2,
  ...PHYSIK_ERG_WAERME_PART3,
  ...PHYSIK_ERG_WAERME_PART4,
]
