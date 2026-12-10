/**
 * Physik-Ergaenzungspool, Gruppe Gym-ST Jahrgang 10 (Einfuehrungsphase). Anleitung: Kopf von `physikErgaenzung.ts`.
 * IDs: `ph-erg-ost10-<slug>`, dedupeKey-Praefix `ph:erg:ost10:`.
 * Aufgaben in `physikErgOst10Part1.ts` bis `physikErgOst10Part4.ts`, Bausteine in `physikErgOst10Kit.ts`.
 */
import type { PhysikErgTopic } from './physikErgaenzung'
import { OST10_FERMAT, OST10_GRAVFELD, OST10_SATELLIT } from './physikErgOst10Part1'
import { OST10_KERN, OST10_OZEAN, OST10_STEFAN } from './physikErgOst10Part2'
import { OST10_HWZ, OST10_STOCH, OST10_ZERFALL } from './physikErgOst10Part3'
import { OST10_AKTIV, OST10_WIRKUNG } from './physikErgOst10Part4'

export const PHYSIK_ERG_OST10_TOPICS: PhysikErgTopic[] = [
  { id: 'ph-erg-ost10-fermat-prinzip', title: 'Fermat’sches Prinzip (qualitativ)', level: 'ost', generate: OST10_FERMAT },
  { id: 'ph-erg-ost10-gravitationsfeld-ortsfaktor', title: 'Gravitationsfeld und Gravitationsfeldstärke (Ortsfaktor g)', level: 'ost', generate: OST10_GRAVFELD },
  { id: 'ph-erg-ost10-satelliten-kosmische-geschwindigkeit', title: '1. kosmische Geschwindigkeit und Satellitenbahnen', level: 'ost', generate: OST10_SATELLIT },
  { id: 'ph-erg-ost10-stefan-boltzmann-erde', title: 'Stefan-Boltzmann-Gesetz und Strahlungsleistung der Erde', level: 'ost', generate: OST10_STEFAN },
  { id: 'ph-erg-ost10-klimaschutz-ozeane', title: 'Klimaschutz sowie Ozeane als Wärme- und CO2-Speicher', level: 'ost', generate: OST10_OZEAN },
  { id: 'ph-erg-ost10-kern-nukleonen-isotope', title: 'Aufbau des Atomkerns, Nukleonen, Isotope', level: 'ost', generate: OST10_KERN },
  { id: 'ph-erg-ost10-zerfallsarten-gleichungen', title: 'Zerfallsarten und Zerfallsgleichungen (Alpha, Beta minus, Beta plus, Gamma)', level: 'ost', generate: OST10_ZERFALL },
  { id: 'ph-erg-ost10-zerfall-stochastisch', title: 'Radioaktiver Zerfall als stochastischer Prozess, Zerfallskurve', level: 'ost', generate: OST10_STOCH },
  { id: 'ph-erg-ost10-halbwertszeit-c14', title: 'Halbwertszeit und Altersbestimmung (C14-Methode)', level: 'ost', generate: OST10_HWZ },
  { id: 'ph-erg-ost10-aktivitaet-zerfallsgesetz', title: 'Aktivität und Zerfallsgesetz N(t) = N0·e^(−λt)', level: 'ost', generate: OST10_AKTIV },
  { id: 'ph-erg-ost10-strahlenwirkung-schutz-gym', title: 'Wirkung radioaktiver Strahlung, Strahlenschutz und Anwendungen', level: 'ost', generate: OST10_WIRKUNG },
]
