/**
 * Physik-Ergaenzungspool, Gruppe Mechanik und Energie. Anleitung: Kopf von `physikErgaenzung.ts`.
 * IDs: `ph-erg-mech-<slug>`, dedupeKey-Praefix `ph:erg:mech:`.
 * Inhalte liegen in physikErgMechPart1..3.ts, Hilfsfunktionen in physikErgMechKit.ts.
 */
import type { PhysikErgTopic } from './physikErgaenzung'
import { MECH_PART1_GENERATORS as P1 } from './physikErgMechPart1'
import { MECH_PART2_GENERATORS as P2 } from './physikErgMechPart2'
import { MECH_PART3_GENERATORS as P3 } from './physikErgMechPart3'
import { MECH_PART4_GENERATORS as P4 } from './physikErgMechPart4'

export const PHYSIK_ERG_MECH_TOPICS: PhysikErgTopic[] = [
  { id: 'ph-erg-mech-durchschnittsgeschwindigkeit', title: 'Durchschnittsgeschwindigkeit (Gesamtweg durch Gesamtzeit)', level: 'hs', generate: P1.durchschnittsgeschwindigkeit },
  { id: 'ph-erg-mech-durchschnitt-momentan-gym', title: 'Durchschnitts- und Momentangeschwindigkeit, ungleichförmige Bewegung (Gymnasium Jg. 6)', level: 'gym', generate: P1.durchschnittMomentanGym },
  { id: 'ph-erg-mech-relativitaet-bewegung', title: 'Relativität von Bewegungen und Größenordnungen', level: 'hs', generate: P1.relativitaetBewegung },
  { id: 'ph-erg-mech-punktmasse-bezugssystem', title: 'Modell Punktmasse und Bezugssystem (qualitativ)', level: 'hs', generate: P1.punktmasseBezugssystem },
  { id: 'ph-erg-mech-bezugssystem-gym', title: 'Modell Punktmasse, Bezugssystem und Relativität der Bewegung (Gymnasium Jg. 9)', level: 'gym', generate: P1.bezugssystemGym },
  { id: 'ph-erg-mech-ordnung-chaos', title: 'Ordnung und Chaos bei Bewegungen', level: 'rs', generate: P2.ordnungChaos },
  { id: 'ph-erg-mech-schwingungsenergie', title: 'Energieumwandlungen bei Schwingungen, gedämpfte und ungedämpfte Schwingung', level: 'rs', generate: P2.schwingungsenergie },
  { id: 'ph-erg-mech-wuerfe-ueberlagerung', title: 'Überlagerung von Bewegungen: senkrechter, waagerechter und schräger Wurf', level: 'rs', generate: P2.wuerfeUeberlagerung },
  { id: 'ph-erg-mech-anfangsbedingungen-ueberlagerung', title: 'Bewegungen mit Anfangsbedingungen und Überlagerung (Superposition)', level: 'gym', generate: P2.anfangsbedingungenUeberlagerung },
  { id: 'ph-erg-mech-gleichgewichtsarten', title: 'Gleichgewichtsarten: stabil, labil, indifferent', level: 'rs', generate: P2.gleichgewichtsarten },
  { id: 'ph-erg-mech-schwerpunkt', title: 'Schwerpunkt regelmäßiger und unregelmäßiger Körper, stabile Konstruktionen', level: 'rs', generate: P3.schwerpunkt },
  { id: 'ph-erg-mech-getriebe-drehbewegung', title: 'Umwandlung von Drehbewegungen in geradlinige Bewegungen, einfache Getriebe', level: 'rs', generate: P3.getriebeDrehbewegung },
  { id: 'ph-erg-mech-wechselwirkung-folgen', title: 'Wechselwirkungen von Körpern und ihre Folgen', level: 'gym', generate: P3.wechselwirkungFolgen },
  { id: 'ph-erg-mech-stoffe-stoffeigenschaften', title: 'Reinstoffe, Stoffgemische und Stoffeigenschaften', level: 'gym', generate: P3.stoffeStoffeigenschaften },
  { id: 'ph-erg-mech-kraefte-pfeil-addieren', title: 'Kräfte als Pfeile darstellen und zeichnerisch zusammensetzen (einfach)', level: 'hs', generate: P4.kraeftePfeilAddieren },
  { id: 'ph-erg-mech-freier-fall-einfach', title: 'Freier Fall und Fallbewegung (einfach, ohne Rechnung)', level: 'hs', generate: P4.freierFallEinfach },
  { id: 'ph-erg-mech-schweredruck-hydraulik-einfach', title: 'Schweredruck und Hydraulik (einfache Einsetzaufgaben)', level: 'hs', generate: P4.schweredruckHydraulikEinfach },
  { id: 'ph-erg-mech-beschleunigung-einfach', title: 'Beschleunigung a = Δv/Δt (einfache Zahlen, Diagramme)', level: 'hs', generate: P4.beschleunigungEinfach },
  { id: 'ph-erg-mech-gravitationskraft-qualitativ', title: 'Gravitationskraft als beschleunigende Kraft (qualitativ)', level: 'hs', generate: P4.gravitationskraftQualitativ },
  { id: 'ph-erg-mech-grundgesetz-beispiele', title: 'Kraft, Masse und Beschleunigung an Beispielen erläutern (F = m·a einfach)', level: 'hs', generate: P4.grundgesetzBeispiele },
  { id: 'ph-erg-mech-goldene-regel-kraftwandler', title: 'Goldene Regel der Mechanik und Kraftwandler (Hebel, Rolle, schiefe Ebene)', level: 'rs', generate: P4.goldeneRegelKraftwandler },
  { id: 'ph-erg-mech-auftrieb-heissluftballon', title: 'Statischer Auftrieb in Luft: Heißluftballon und Gasballon', level: 'hs', generate: P4.auftriebHeissluftballon },
]
