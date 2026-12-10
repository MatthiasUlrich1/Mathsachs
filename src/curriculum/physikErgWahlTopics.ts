/**
 * Physik-Ergaenzungspool, Gruppe Wahlbereiche und Methoden. Anleitung: Kopf von `physikErgaenzung.ts`.
 * IDs: `ph-erg-wahl-<slug>`, dedupeKey-Praefix `ph:erg:wahl:`.
 * Aufgaben in `physikErgWahlPart1.ts` bis `physikErgWahlPart5.ts`, Bausteine in `physikErgWahlKit.ts`.
 */
import type { PhysikErgTopic } from './physikErgaenzung'
import { PHYSIK_ERG_WAHL_PART1 } from './physikErgWahlPart1'
import { PHYSIK_ERG_WAHL_PART2 } from './physikErgWahlPart2'
import { PHYSIK_ERG_WAHL_PART3 } from './physikErgWahlPart3'
import { PHYSIK_ERG_WAHL_PART4 } from './physikErgWahlPart4'
import { PHYSIK_ERG_WAHL_PART5 } from './physikErgWahlPart5'
import { PHYSIK_ERG_WAHL_PART6 } from './physikErgWahlPart6'

export const PHYSIK_ERG_WAHL_TOPICS: PhysikErgTopic[] = [...PHYSIK_ERG_WAHL_PART1, ...PHYSIK_ERG_WAHL_PART2, ...PHYSIK_ERG_WAHL_PART3, ...PHYSIK_ERG_WAHL_PART4, ...PHYSIK_ERG_WAHL_PART5, ...PHYSIK_ERG_WAHL_PART6]
