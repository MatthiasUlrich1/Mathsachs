/**
 * Physik-Ergaenzungspool, Gruppe Schall und Musik. Anleitung: Kopf von `physikErgaenzung.ts`.
 * IDs: `ph-erg-schall-<slug>`, dedupeKey-Praefix `ph:erg:schall:`.
 * Die Aufgaben liegen in `physikErgSchallPart1.ts` (Themen 1 bis 3) und `physikErgSchallPart2.ts`
 * (Themen 4 bis 6); gemeinsame Bausteine in `physikErgSchallKit.ts`.
 */
import type { PhysikErgTopic } from './physikErgaenzung'
import { SCHALL_ERZEUGUNG, SCHALL_INSTRUMENTE, SCHALL_RESONANZ } from './physikErgSchallPart1'
import { SCHALL_AUSBREITUNG, SCHALL_GESCHWINDIGKEIT, SCHALL_LAERM } from './physikErgSchallPart2'

export const PHYSIK_ERG_SCHALL_TOPICS: PhysikErgTopic[] = [
  {
    id: 'ph-erg-schall-schallerzeugung-schallquellen',
    title: 'Schallerzeugung und Schallquellen',
    level: 'hs',
    generate: SCHALL_ERZEUGUNG,
  },
  {
    id: 'ph-erg-schall-resonanz-erzwungene-schwingung',
    title: 'Erzwungene Schwingung und Resonanz bei Schallvorgängen',
    level: 'rs',
    generate: SCHALL_RESONANZ,
  },
  {
    id: 'ph-erg-schall-musikinstrumente-bau',
    title: 'Bau einfacher Musikinstrumente: Saiten-, Blas- und Schlaginstrumente',
    level: 'hs',
    generate: SCHALL_INSTRUMENTE,
  },
  {
    id: 'ph-erg-schall-schallausbreitung',
    title: 'Schallausbreitung: Reflexion, Beugung, Interferenz, Absorption',
    level: 'rs',
    generate: SCHALL_AUSBREITUNG,
  },
  {
    id: 'ph-erg-schall-schallgeschwindigkeit',
    title: 'Schallgeschwindigkeit',
    level: 'rs',
    generate: SCHALL_GESCHWINDIGKEIT,
  },
  {
    id: 'ph-erg-schall-hoerbereiche-laerm',
    title: 'Hörbereiche, Lautstärke, Lärm und Lärmschutz',
    level: 'rs',
    generate: SCHALL_LAERM,
  },
]
