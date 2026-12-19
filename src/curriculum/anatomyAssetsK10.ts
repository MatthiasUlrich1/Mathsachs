/**
 * Biologie K10: Bildbeschriftung Genetik (Wikimedia Commons, Dateien unverändert in `public/anatomy/`).
 * Geometrie wie in `anatomyAssets.ts`: Prozent der Bildbox. Lizenzen: `public/anatomy/ATTRIBUTION.md`.
 *
 * Mitose: Drop-Felder MITTIG auf den im Bild vorhandenen Nummern (Kreis-Mittelpunkte aus dem SVG gemessen:
 * cx = 165,6 / 577,4 / 979,3 / 1380,6 / 1791,4 / 2159,6 von 2361,33; cy = 43,9 von 408,84). `drawLeaders: false`.
 * Zuordnung der Nummern laut Legende der Commons-Dateiseite und am Bild geprüft.
 *
 * Replikation: Das Bild enthält leere Pfeile. Die Felder liegen am dicken Pfeilanfang, die Zuordnung Pfeil -> Struktur
 * folgt der beschrifteten Schwesterdatei „DNA replication en.svg“ (Textposition = Pfeilanfang, Pfeilspitze auf der Struktur).
 * Nur Pfeile mit genug Abstand sind Slots (Polymerase, Primase, Okazaki-Fragment, Helikase, Topoisomerase).
 */
import type { AnatomyAsset } from './anatomyAssets'

export const MITOSIS_PHASES_ASSET: AnatomyAsset = {
  id: 'mitosis-phases-numbered',
  imageSrc: '/anatomy/mitose-phasen-nummeriert.svg',
  imageAlt: 'Sechs nummerierte Stadien der Mitose einer Zelle, von links nach rechts',
  attribution:
    'Ali Zifan: „Mitosis Stages - Numerical version“. Wikimedia Commons, CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/) — https://commons.wikimedia.org/wiki/File:Mitosis_Stages_-_Numerical_version.svg (Datei unverändert; Drop-Felder nur UI-Overlay)',
  drawLeaders: false,
  fachwissenQuelle: 'Wikipedia: Mitose',
  fachwissenUrl: 'https://de.wikipedia.org/wiki/Mitose',
  distractors: ['Replikation', 'Befruchtung', 'Reduktionsteilung'],
  slots: [
    {
      id: 'interphase',
      x: 7.0,
      y: 10.7,
      targetX: 7.0,
      targetY: 10.7,
      label: 'Interphase',
      functionDe: 'Zellkern intakt, DNA wird kopiert',
      wissen: 'In der Interphase liegt der Zellkern mit Kernhülle vor und die Chromosomen sind entspiralisiert.',
      concept: 'bio:k10:mitose:phasen:interphase',
    },
    {
      id: 'prophase',
      x: 24.5,
      y: 10.7,
      targetX: 24.5,
      targetY: 10.7,
      label: 'Prophase',
      functionDe: 'Chromosomen werden sichtbar',
      wissen: 'In der Prophase verkürzen und verdichten sich die Chromosomen und werden im Lichtmikroskop sichtbar.',
      concept: 'bio:k10:mitose:phasen:prophase',
    },
    {
      id: 'prometaphase',
      x: 41.5,
      y: 10.7,
      targetX: 41.5,
      targetY: 10.7,
      label: 'Prometaphase',
      functionDe: 'Kernhülle löst sich auf',
      wissen: 'In der Prometaphase löst sich die Kernhülle auf und Spindelfasern setzen an den Chromosomen an.',
      concept: 'bio:k10:mitose:phasen:prometaphase',
    },
    {
      id: 'metaphase',
      x: 58.5,
      y: 10.7,
      targetX: 58.5,
      targetY: 10.7,
      label: 'Metaphase',
      functionDe: 'Chromosomen in der Äquatorialebene',
      wissen: 'In der Metaphase liegen alle Chromosomen in der Mitte der Zelle in einer Ebene.',
      concept: 'bio:k10:mitose:phasen:metaphase',
    },
    {
      id: 'anaphase',
      x: 75.9,
      y: 10.7,
      targetX: 75.9,
      targetY: 10.7,
      label: 'Anaphase',
      functionDe: 'Chromatiden wandern zu den Polen',
      wissen: 'In der Anaphase werden die beiden Chromatiden jedes Chromosoms getrennt und zu entgegengesetzten Zellpolen gezogen.',
      concept: 'bio:k10:mitose:phasen:anaphase',
    },
    {
      id: 'telophase',
      x: 91.5,
      y: 10.7,
      targetX: 91.5,
      targetY: 10.7,
      label: 'Telophase',
      functionDe: 'Zwei neue Zellkerne, Zelle teilt sich',
      wissen: 'In der Telophase bilden sich an den Polen neue Kernhüllen, und das Zellplasma schnürt sich durch (Zellteilung).',
      concept: 'bio:k10:mitose:phasen:telophase',
    },
  ],
}

export const DNA_REPLICATION_ASSET: AnatomyAsset = {
  id: 'dna-replication-blank',
  imageSrc: '/anatomy/dna-replikation-blank.svg',
  imageAlt: 'Replikationsgabel der DNA mit Pfeilen auf unbeschriftete Enzyme und Strukturen',
  attribution:
    'LadyofHats (Mariana Ruiz Villarreal), Bearbeitung Vojtech.dostal: „DNA replication blank“. Wikimedia Commons, Public Domain — https://commons.wikimedia.org/wiki/File:DNA_replication_blank.svg (Datei unverändert; Drop-Felder nur UI-Overlay)',
  drawLeaders: false,
  fachwissenQuelle: 'Wikipedia: DNA-Replikation',
  fachwissenUrl: 'https://de.wikipedia.org/wiki/DNA-Replikation',
  distractors: ['RNA-Polymerase', 'Ribosom'],
  slots: [
    {
      id: 'polymerase',
      x: 27.5,
      y: 17,
      targetX: 30.8,
      targetY: 32,
      label: 'DNA-Polymerase',
      functionDe: 'Baut neue Nukleotide an',
      wissen: 'Die DNA-Polymerase hängt komplementäre Nukleotide an den wachsenden neuen Strang.',
      concept: 'bio:k10:repl:bild:polymerase',
    },
    {
      id: 'primase',
      x: 51.2,
      y: 5.8,
      targetX: 56.2,
      targetY: 24,
      label: 'Primase',
      functionDe: 'Bildet den RNA-Primer',
      wissen: 'Die Primase stellt einen kurzen RNA-Abschnitt her, an den die DNA-Polymerase anknüpfen kann.',
      concept: 'bio:k10:repl:bild:primase',
    },
    {
      id: 'okazaki',
      x: 39.7,
      y: 52.7,
      targetX: 47.8,
      targetY: 44.6,
      label: 'Okazaki-Fragment',
      functionDe: 'Teilstück des Folgestrangs',
      wissen: 'Der Folgestrang wird in kurzen Teilstücken gebildet, die später verbunden werden.',
      concept: 'bio:k10:repl:bild:okazaki',
    },
    {
      id: 'helikase',
      x: 55,
      y: 83.6,
      targetX: 67.6,
      targetY: 50.3,
      label: 'Helikase',
      functionDe: 'Öffnet die Doppelhelix',
      wissen: 'Die Helikase trennt die beiden Stränge der Doppelhelix, indem sie die Wasserstoffbrücken zwischen den Basen löst.',
      concept: 'bio:k10:repl:bild:helikase',
    },
    {
      id: 'topoisomerase',
      x: 84.7,
      y: 69.9,
      targetX: 82.3,
      targetY: 59.5,
      label: 'Topoisomerase',
      functionDe: 'Entspannt Spannungen der Doppelhelix',
      wissen: 'Die Topoisomerase löst Verdrillungen der DNA, die beim Aufspiralieren vor der Replikationsgabel entstehen.',
      concept: 'bio:k10:repl:bild:topoisomerase',
    },
  ],
}
