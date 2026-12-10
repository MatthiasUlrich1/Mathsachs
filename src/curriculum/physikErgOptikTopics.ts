/**
 * Physik-Ergaenzungspool, Gruppe Optik. Anleitung: Kopf von `physikErgaenzung.ts`.
 * IDs: `ph-erg-optik-<slug>`, dedupeKey-Praefix `ph:erg:optik:`.
 * Inhalte: physikErgOptikPart1..4.ts (handgeschrieben), Verpackung: physikErgOptikKit.ts.
 */
import type { PhysikErgTopic } from './physikErgaenzung'
import {
  hohlspiegelDiffuseReflexion,
  hohlspiegelReflektor,
  polarisationEinfach,
  regenbogenNaturphaenomene,
  spektrumLichtentstehung,
  weitenBestimmenExperiment,
} from './physikErgOptikPart1'
import {
  horizontsystemSternkarte,
  orientierungGrundlagen,
  orientierungKompassNavigation,
  raumfahrt,
  sonneAlsStern,
  weltallEntstehung,
} from './physikErgOptikPart2'
import {
  filmtechnik,
  fotoapparatAufbau,
  planetenbewegungEinfach,
  sonnensystemAufbau,
  sternbilderBeobachtung,
  sternentwicklungEinfach,
} from './physikErgOptikPart3'
import {
  bildkonstruktionLinseEinfach,
  emSpektrumEinordnen,
  fernrohrMikroskop,
  finsternisseMondphasen,
  lichtstrahlStrahlenmodell,
  wellencharakterLichtEinfach,
} from './physikErgOptikPart4'

export const PHYSIK_ERG_OPTIK_TOPICS: PhysikErgTopic[] = [
  { id: 'ph-erg-optik-hohlspiegel-reflektor', title: 'Hohlspiegel und Reflektoren', level: 'hs', generate: hohlspiegelReflektor },
  { id: 'ph-erg-optik-hohlspiegel-diffuse-reflexion', title: 'Hohlspiegel und diffuse Reflexion', level: 'gym', generate: hohlspiegelDiffuseReflexion },
  { id: 'ph-erg-optik-weiten-bestimmen-experiment', title: 'Experiment: Brennweite, Bildweite und Gegenstandsweite bestimmen', level: 'gym', generate: weitenBestimmenExperiment },
  { id: 'ph-erg-optik-spektrum-lichtentstehung', title: 'Spektralanalyse: Lichtentstehung, kontinuierliches Spektrum, Linienspektrum', level: 'rs', generate: spektrumLichtentstehung },
  { id: 'ph-erg-optik-regenbogen-naturphaenomene', title: 'Regenbogen und natürliche optische Phänomene', level: 'rs', generate: regenbogenNaturphaenomene },
  { id: 'ph-erg-optik-polarisation-einfach', title: 'Polarisation des Lichtes (Einführung)', level: 'rs', generate: polarisationEinfach },
  { id: 'ph-erg-optik-horizontsystem-sternkarte', title: 'Orientierung am Sternenhimmel: Horizontsystem und drehbare Sternkarte', level: 'hs', generate: horizontsystemSternkarte },
  { id: 'ph-erg-optik-sonne-als-stern', title: 'Sonne als Stern: Sonnenaktivität und Wirkungen auf die Erde', level: 'hs', generate: sonneAlsStern },
  { id: 'ph-erg-optik-weltall-entstehung', title: 'Entstehung des Weltalls und Stellung des Menschen im Weltall', level: 'rs', generate: weltallEntstehung },
  { id: 'ph-erg-optik-orientierung-grundlagen', title: 'Physikalische und astronomische Grundlagen der Orientierung (Erde, Sonne, Sterne, Satelliten)', level: 'hs', generate: orientierungGrundlagen },
  { id: 'ph-erg-optik-orientierung-kompass-navigation', title: 'Orientierungshilfen nutzen: Kompass, Schattenstab, Navigation', level: 'hs', generate: orientierungKompassNavigation },
  { id: 'ph-erg-optik-raumfahrt', title: 'Raumfahrt: physikalische Grundlagen, Geschichte, aktuelle Missionen', level: 'rs', generate: raumfahrt },
  { id: 'ph-erg-optik-filmtechnik', title: 'Grundlagen der Filmtechnik', level: 'hs', generate: filmtechnik },
  { id: 'ph-erg-optik-fotoapparat-aufbau', title: 'Fotoapparat: Aufbau und Funktion (einfach, ohne Digitaltechnik)', level: 'hs', generate: fotoapparatAufbau },
  { id: 'ph-erg-optik-sonnensystem-aufbau', title: 'Aufbau des Sonnensystems (Anordnung, Größenordnungen)', level: 'hs', generate: sonnensystemAufbau },
  { id: 'ph-erg-optik-sternbilder-beobachtung', title: 'Sterne und Sternbilder beobachten', level: 'hs', generate: sternbilderBeobachtung },
  { id: 'ph-erg-optik-planetenbewegung-einfach', title: 'Planetenbewegung und Kepler’sche Gesetze (qualitativ)', level: 'hs', generate: planetenbewegungEinfach },
  { id: 'ph-erg-optik-sternentwicklung-einfach', title: 'Entwicklung von Sternen (Lebenszyklus ohne HRD-Rechnung)', level: 'rs', generate: sternentwicklungEinfach },
  { id: 'ph-erg-optik-wellencharakter-licht-einfach', title: 'Wellencharakter des Lichtes: Beugung und Interferenz (qualitativ)', level: 'rs', generate: wellencharakterLichtEinfach },
  { id: 'ph-erg-optik-lichtstrahl-strahlenmodell', title: 'Strahlenmodell des Lichtes (Ausbreitung, Reflexion, Brechung)', level: 'rs', generate: lichtstrahlStrahlenmodell },
  { id: 'ph-erg-optik-finsternisse-mondphasen', title: 'Sonnen- und Mondfinsternis, Mondphasen (einfach)', level: 'hs', generate: finsternisseMondphasen },
  { id: 'ph-erg-optik-bildkonstruktion-linse-einfach', title: 'Sammellinse: Bildkonstruktion (einfach, ohne Rechnung)', level: 'hs', generate: bildkonstruktionLinseEinfach },
  { id: 'ph-erg-optik-fernrohr-mikroskop', title: 'Fernrohr und Mikroskop (Aufbau und Funktion)', level: 'hs', generate: fernrohrMikroskop },
  { id: 'ph-erg-optik-em-spektrum-einordnen', title: 'Elektromagnetisches Spektrum: Strahlungsarten einordnen (qualitativ)', level: 'hs', generate: emSpektrumEinordnen },
]
