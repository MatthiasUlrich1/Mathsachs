/**
 * Physik-Ergaenzungspool, Gruppe Strahlung. Anleitung: Kopf von `physikErgaenzung.ts`.
 * IDs: `ph-erg-strahl-<slug>`, dedupeKey-Praefix `ph:erg:strahl:`.
 * Die Aufgaben liegen in `physikErgStrahlPart1.ts` (Atommodell, Halbwertszeit) und `physikErgStrahlPart2.ts`
 * (Zerfallsgleichungen, Strahlenwirkung, Anwendungen); gemeinsame Bausteine in `physikErgStrahlKit.ts`.
 */
import type { PhysikErgTopic } from './physikErgaenzung'
import { STRAHL_ATOMMODELL, STRAHL_HALBWERTSZEIT } from './physikErgStrahlPart1'
import { STRAHL_NATUERLICH } from './physikErgStrahlPart3'
import { STRAHL_ANWENDUNG, STRAHL_WIRKUNG, STRAHL_ZERFALL } from './physikErgStrahlPart2'

export const PHYSIK_ERG_STRAHL_TOPICS: PhysikErgTopic[] = [
  {
    id: 'ph-erg-strahl-atommodell',
    title: 'Modell Atom: Kern-Hülle-Modell und Entwicklung der Atomvorstellung',
    level: 'hs',
    generate: STRAHL_ATOMMODELL,
  },
  {
    id: 'ph-erg-strahl-halbwertszeit',
    title: 'Halbwertszeit und exponentieller Abfall',
    level: 'hs',
    generate: STRAHL_HALBWERTSZEIT,
  },
  {
    id: 'ph-erg-strahl-zerfallsgleichungen',
    title: 'Zerfallsgleichungen aufstellen (Alpha-, Beta-, Gammazerfall)',
    level: 'rs',
    generate: STRAHL_ZERFALL,
  },
  {
    id: 'ph-erg-strahl-strahlenwirkung-risiken',
    title: 'Wirkungen von Strahlung: Ionisation, thermische Wirkung, Risiken und Schutz',
    level: 'hs',
    generate: STRAHL_WIRKUNG,
  },
  {
    id: 'ph-erg-strahl-kernumwandlung-anwendungen',
    title: 'Künstliche Kernumwandlungen, Forschung und Medizintechnik',
    level: 'hs',
    generate: STRAHL_ANWENDUNG,
  },
  {
    id: 'ph-erg-strahl-natuerliche-radioaktivitaet',
    title: 'Natürliche Radioaktivität: Strahlungsarten, Nachweis, Schutz (Einführung)',
    level: 'hs',
    generate: STRAHL_NATUERLICH,
  },
]
