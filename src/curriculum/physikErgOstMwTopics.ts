/**
 * Physik-Ergaenzungspool, Gruppe Gym-ST Qualifikationsphase Mechanik, Wellen, Licht. Anleitung: Kopf von `physikErgaenzung.ts`.
 * IDs: `ph-erg-ostmw-<slug>`, dedupeKey-Praefix `ph:erg:ostmw:`.
 */
import type { PhysikErgTopic } from './physikErgaenzung'
import { OSTMW_BESCHL, OSTMW_INERTIAL, OSTMW_WURF } from './physikErgOstMwPart1'
import { OSTMW_HUYGENS, OSTMW_POLTRANS } from './physikErgOstMwPart3'
import { OSTMW_DISPEA, OSTMW_DISPGA } from './physikErgOstMwPart4'
import { OSTMW_POLLEA, OSTMW_POLLGA, OSTMW_SCHICHTEN } from './physikErgOstMwPart5'
import { OSTMW_BRAGG, OSTMW_INTERF } from './physikErgOstMwPart6'
import { OSTMW_IMPULS, OSTMW_KRAEFTE, OSTMW_RESONANZ } from './physikErgOstMwPart2'

export const PHYSIK_ERG_OSTMW_TOPICS: PhysikErgTopic[] = [
  { id: 'ph-erg-ostmw-inertialsysteme-relativbewegung', title: 'Inertialsysteme und Relativbewegungen', level: 'ost', generate: OSTMW_INERTIAL },
  { id: 'ph-erg-ostmw-beschleunigte-bezugssysteme', title: 'Beschleunigte Bezugssysteme und Relativbewegungen', level: 'ost', generate: OSTMW_BESCHL },
  { id: 'ph-erg-ostmw-waagerechter-wurf', title: 'Waagerechter Wurf: Bahngleichung und Wurfweite', level: 'ost', generate: OSTMW_WURF },
  { id: 'ph-erg-ostmw-impuls-erhaltung', title: 'Impuls und Impulserhaltung', level: 'ost', generate: OSTMW_IMPULS },
  { id: 'ph-erg-ostmw-kraefte-zerlegung-schiefe-ebene', title: 'Vektorielle Addition und Zerlegung von Kräften, geneigte Ebene, Reibung', level: 'ost', generate: OSTMW_KRAEFTE },
  { id: 'ph-erg-ostmw-resonanz-erzwungene-schwingungen', title: 'Erzwungene Schwingungen und Resonanz', level: 'ost', generate: OSTMW_RESONANZ },
  { id: 'ph-erg-ostmw-huygens-stehende-wellen', title: 'Huygens’sches Prinzip und stehende Wellen', level: 'ost', generate: OSTMW_HUYGENS },
  { id: 'ph-erg-ostmw-polarisation-transversalwellen', title: 'Lineare Polarisation von Transversalwellen', level: 'ost', generate: OSTMW_POLTRANS },
  { id: 'ph-erg-ostmw-dispersion-streuung-ga', title: 'Dispersion und Streuung des Lichtes', level: 'ost', generate: OSTMW_DISPGA },
  { id: 'ph-erg-ostmw-dispersion-streuung-ea', title: 'Dispersion und Streuung des Lichtes quantitativ', level: 'ost', generate: OSTMW_DISPEA },
  { id: 'ph-erg-ostmw-polarisation-licht-ga', title: 'Polarisation des Lichtes: Streuung und Reflexion', level: 'ost', generate: OSTMW_POLLGA },
  { id: 'ph-erg-ostmw-polarisation-licht-ea', title: 'Polarisation des Lichtes: Reflexion, Brewster-Winkel, Doppelbrechung', level: 'ost', generate: OSTMW_POLLEA },
  { id: 'ph-erg-ostmw-farben-duenne-schichten', title: 'Farben an dünnen Schichten und Interferenz', level: 'ost', generate: OSTMW_SCHICHTEN },
  { id: 'ph-erg-ostmw-interferometer', title: 'Interferometer (Michelson, Mach-Zehnder) und Messung kleiner Längen', level: 'ost', generate: OSTMW_INTERF },
  { id: 'ph-erg-ostmw-roentgenstrahlung-bragg', title: 'Röntgenstrahlung als elektromagnetische Welle: Bragg-Reflexion', level: 'ost', generate: OSTMW_BRAGG },
]
