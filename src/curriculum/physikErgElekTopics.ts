/**
 * Physik-Ergaenzungspool, Gruppe Elektrik. Anleitung: Kopf von `physikErgaenzung.ts`.
 * IDs: `ph-erg-elek-<slug>`, dedupeKey-Praefix `ph:erg:elek:`.
 * Die Themen stehen in den Teil-Dateien `physikErgElekPart<N>.ts`, Verpackungs-Helfer in `physikErgElekKit.ts`.
 */
import type { PhysikErgTopic } from './physikErgaenzung'
import { PHYSIK_ERG_ELEK_PART1 } from './physikErgElekPart1'
import { PHYSIK_ERG_ELEK_PART2 } from './physikErgElekPart2'
import { PHYSIK_ERG_ELEK_PART3 } from './physikErgElekPart3'
import { PHYSIK_ERG_ELEK_PART4 } from './physikErgElekPart4'
import { PHYSIK_ERG_ELEK_PART5 } from './physikErgElekPart5'
import { PHYSIK_ERG_ELEK_PART6 } from './physikErgElekPart6'
import { PHYSIK_ERG_ELEK_PART7 } from './physikErgElekPart7'

export const PHYSIK_ERG_ELEK_TOPICS: PhysikErgTopic[] = [...PHYSIK_ERG_ELEK_PART1, ...PHYSIK_ERG_ELEK_PART2, ...PHYSIK_ERG_ELEK_PART3, ...PHYSIK_ERG_ELEK_PART4, ...PHYSIK_ERG_ELEK_PART5, ...PHYSIK_ERG_ELEK_PART6, ...PHYSIK_ERG_ELEK_PART7]
