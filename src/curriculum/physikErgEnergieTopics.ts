/**
 * Physik-Ergaenzungspool, Gruppe Energie (Arbeit, Leistung, Energieformen Sek I). Anleitung: Kopf von `physikErgaenzung.ts`.
 * IDs: `ph-erg-energie-<slug>`, dedupeKey-Praefix `ph:erg:energie:`.
 * Inhalte in den Teil-Dateien physikErgEnergie{Arbeit,Erhaltung,Bilanz,Versorgung}.ts (Werkzeugkasten: physikErgEnergieKit.ts).
 */
import type { PhysikErgTopic } from './physikErgaenzung'
import { arbeitGym78, arbeitWFs, leistungPWt } from './physikErgEnergieArbeit'
import { energieerhaltungPrinzip, epotEkin, hubarbeitEnergieGym } from './physikErgEnergieErhaltung'
import { energieVoraussage, reibungsarbeitBilanz, wasserkraftWasserrad } from './physikErgEnergieBilanz'
import { kraftwerkeEnergieumwandlung, windenergieWindmuehle } from './physikErgEnergieVersorgung'

export const PHYSIK_ERG_ENERGIE_TOPICS: PhysikErgTopic[] = [
  { id: 'ph-erg-energie-arbeit-w-fs', title: 'Mechanische Arbeit W = F·s (Hub-, Verformungs- und Reibungsarbeit)', level: 'hs', generate: arbeitWFs },
  { id: 'ph-erg-energie-arbeit-gym78', title: 'Mechanische Arbeit W = F·s (Gymnasium Jg. 7/8)', level: 'gym', generate: arbeitGym78 },
  { id: 'ph-erg-energie-leistung-p-wt', title: 'Mechanische Leistung P = W/t', level: 'hs', generate: leistungPWt },
  { id: 'ph-erg-energie-energieerhaltung-prinzip', title: 'Prinzip der Erhaltung der Energie (Energieformen und Umwandlungen)', level: 'hs', generate: energieerhaltungPrinzip },
  { id: 'ph-erg-energie-epot-ekin', title: 'Potenzielle und kinetische Energie', level: 'hs', generate: epotEkin },
  { id: 'ph-erg-energie-hubarbeit-energie-gym', title: 'Hubarbeit, potenzielle und kinetische Energie, Energieerhaltung (Gymnasium Jg. 9)', level: 'gym', generate: hubarbeitEnergieGym },
  { id: 'ph-erg-energie-reibungsarbeit-energiebilanz', title: 'Reibungsarbeit, Energieentwertung und Energiebilanz', level: 'rs', generate: reibungsarbeitBilanz },
  { id: 'ph-erg-energie-energie-voraussage', title: 'Bewegungsabläufe mit dem Energieerhaltungssatz voraussagen', level: 'rs', generate: energieVoraussage },
  { id: 'ph-erg-energie-wasserkraft-wasserrad', title: 'Nutzung der Wasserenergie: Wasserräder und Wasserturbinen', level: 'hs', generate: wasserkraftWasserrad },
  { id: 'ph-erg-energie-kraftwerke-energieumwandlung', title: 'Kraftwerke und Energieumwandlungen in der Energieversorgung', level: 'hs', generate: kraftwerkeEnergieumwandlung },
  { id: 'ph-erg-energie-windenergie-windmuehle', title: 'Nutzung der Windenergie: Windmühlen und Windkraftanlagen', level: 'hs', generate: windenergieWindmuehle },
]
