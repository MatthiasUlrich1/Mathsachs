/**
 * Physik-Ergaenzungspool, Gruppe Gym-ST Qualifikationsphase Elektromagnetismus, Moderne Physik. Anleitung: Kopf von `physikErgaenzung.ts`.
 * IDs: `ph-erg-ostem-<slug>`, dedupeKey-Praefix `ph:erg:ostem:`.
 * Inhalte in `physikErgOstEmPart1.ts` bis `physikErgOstEmPart6.ts`.
 */
import type { PhysikErgTopic } from './physikErgaenzung'
import { OSTEM_FLUSSDICHTE, OSTEM_MAGNETFELD, OSTEM_SPULENFELD } from './physikErgOstEmPart1'
import { OSTEM_HALL, OSTEM_SPEZLADUNG, OSTEM_WECHSELSTROM } from './physikErgOstEmPart2'
import { OSTEM_GALILEI, OSTEM_RELMASSE, OSTEM_WIDERSTAENDE } from './physikErgOstEmPart3'
import { OSTEM_GEGENFELD, OSTEM_ORBITALE, OSTEM_WASSERSTOFF } from './physikErgOstEmPart4'
import { OSTEM_EFELD, OSTEM_ROENTGEN, OSTEM_TOPF } from './physikErgOstEmPart5'
import { OSTEM_LED, OSTEM_LICHTC, OSTEM_MACHZEHNDER } from './physikErgOstEmPart6'

export const PHYSIK_ERG_OSTEM_TOPICS: PhysikErgTopic[] = [
  { id: 'ph-erg-ostem-magnetfeld-quellen', title: 'Magnetfelder von Dauermagneten, Leitern und Spulen, Erdmagnetfeld', level: 'ost', generate: OSTEM_MAGNETFELD },
  { id: 'ph-erg-ostem-flussdichte-b', title: 'Magnetische Flussdichte B = F/(I·l)', level: 'ost', generate: OSTEM_FLUSSDICHTE },
  { id: 'ph-erg-ostem-spulenfeld', title: 'Homogenes Feld und Flussdichte einer stromdurchflossenen Spule', level: 'ost', generate: OSTEM_SPULENFELD },
  { id: 'ph-erg-ostem-hall-effekt', title: 'Hall-Effekt und Hallsonde', level: 'ost', generate: OSTEM_HALL },
  { id: 'ph-erg-ostem-spezifische-ladung', title: 'Spezifische Ladung des Elektrons (Fadenstrahlrohr)', level: 'ost', generate: OSTEM_SPEZLADUNG },
  { id: 'ph-erg-ostem-wechselstromkreis-effektivwerte', title: 'Wechselstromkreis: Momentan- und Effektivwerte', level: 'ost', generate: OSTEM_WECHSELSTROM },
  { id: 'ph-erg-ostem-wechselstromwiderstaende-zeiger', title: 'Induktiver und kapazitiver Widerstand, Zeigerdiagramm', level: 'ost', generate: OSTEM_WIDERSTAENDE },
  { id: 'ph-erg-ostem-relativitaet-galilei-michelson', title: 'Galilei’sches Relativitätsprinzip, Ätherhypothese und Michelson-Experiment', level: 'ost', generate: OSTEM_GALILEI },
  { id: 'ph-erg-ostem-relativistische-masse-energie', title: 'Relativistische Masse und Energie-Masse-Beziehung', level: 'ost', generate: OSTEM_RELMASSE },
  { id: 'ph-erg-ostem-planck-experiment-gegenfeld', title: 'Experiment: Näherungswert für das Planck’sche Wirkungsquantum (Gegenfeldmethode)', level: 'ost', generate: OSTEM_GEGENFELD },
  { id: 'ph-erg-ostem-energiestufen-wasserstoff', title: 'Energiestufenmodell des Wasserstoffatoms', level: 'ost', generate: OSTEM_WASSERSTOFF },
  { id: 'ph-erg-ostem-orbitale-quantenzahlen', title: 'Orbitale, Quantenzahlen und Pauli-Prinzip', level: 'ost', generate: OSTEM_ORBITALE },
  { id: 'ph-erg-ostem-potenzialtopf', title: 'Eindimensionaler Potenzialtopf', level: 'ost', generate: OSTEM_TOPF },
  { id: 'ph-erg-ostem-roentgenspektrum', title: 'Kontinuierliches und diskretes Röntgenspektrum', level: 'ost', generate: OSTEM_ROENTGEN },
  { id: 'ph-erg-ostem-elektrisches-feld-feldstaerke-ea', title: 'Elektrisches Feld, Feldlinien und Feldstärke', level: 'ost', generate: OSTEM_EFELD },
  { id: 'ph-erg-ostem-lichtgeschwindigkeit-messverfahren', title: 'Lichtgeschwindigkeit: Messverfahren und Obergrenze', level: 'ost', generate: OSTEM_LICHTC },
  { id: 'ph-erg-ostem-planck-experiment-led-methode', title: 'Experiment: Planck’sches Wirkungsquantum mit LED-Methode', level: 'ost', generate: OSTEM_LED },
  { id: 'ph-erg-ostem-quantenobjekte-wellenfunktion-machzehnder', title: 'Wesenszüge der Quantentheorie: Wellenfunktion, Delayed-Choice, Mach-Zehnder', level: 'ost', generate: OSTEM_MACHZEHNDER },
]
