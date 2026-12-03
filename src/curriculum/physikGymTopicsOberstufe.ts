import type { PackArea, PackGrade, PackTopic } from './pack'
import { PHYSIK_J11GK_LB1_NEU_TOPIC_IDS } from './physikJ11gkLb1NeuTopics'
import { PHYSIK_J11GK_LB2_NEU_TOPIC_IDS } from './physikJ11gkLb2NeuTopics'
import { PHYSIK_J11GK_LB3_NEU_TOPIC_IDS } from './physikJ11gkLb3NeuTopics'
import { PHYSIK_J11GK_LB4_NEU_TOPIC_IDS } from './physikJ11gkLb4NeuTopics'
import { PHYSIK_J11GK_LB5_NEU_TOPIC_IDS } from './physikJ11gkLb5NeuTopics'
import { PHYSIK_J11GK_LBW_NEU_TOPIC_IDS } from './physikJ11gkLbwNeuTopics'
import { PHYSIK_J12GK_LB1_NEU_TOPIC_IDS } from './physikJ12gkLb1NeuTopics'
import { PHYSIK_J12GK_LB2_NEU_TOPIC_IDS } from './physikJ12gkLb2NeuTopics'
import { PHYSIK_J12GK_LB3_NEU_TOPIC_IDS } from './physikJ12gkLb3NeuTopics'
import { PHYSIK_J12GK_LB4_NEU_TOPIC_IDS } from './physikJ12gkLb4NeuTopics'
import { PHYSIK_J12GK_LBW_NEU_TOPIC_IDS } from './physikJ12gkLbwNeuTopics'
import { PHYSIK_J11LK_LB1_NEU_TOPIC_IDS } from './physikJ11lkLb1NeuTopics'
import { PHYSIK_J11LK_LB2_NEU_TOPIC_IDS } from './physikJ11lkLb2NeuTopics'
import { PHYSIK_J11LK_LB3_NEU_TOPIC_IDS } from './physikJ11lkLb3NeuTopics'
import { PHYSIK_J11LK_LB4_NEU_TOPIC_IDS } from './physikJ11lkLb4NeuTopics'
import { PHYSIK_J11LK_LB5_NEU_TOPIC_IDS } from './physikJ11lkLb5NeuTopics'
import { PHYSIK_J11LK_LB6_NEU_TOPIC_IDS } from './physikJ11lkLb6NeuTopics'
import { PHYSIK_J11LK_LB7_NEU_TOPIC_IDS } from './physikJ11lkLb7NeuTopics'
import { PHYSIK_J11LK_LB8_NEU_TOPIC_IDS } from './physikJ11lkLb8NeuTopics'
import { PHYSIK_J11LK_LB9_NEU_TOPIC_IDS } from './physikJ11lkLb9NeuTopics'
import { PHYSIK_J11LK_LB10_NEU_TOPIC_IDS } from './physikJ11lkLb10NeuTopics'
import { PHYSIK_J11LK_LB11_NEU_TOPIC_IDS } from './physikJ11lkLb11NeuTopics'
import { PHYSIK_J11LK_LBW_NEU_TOPIC_IDS } from './physikJ11lkLbwNeuTopics'
import { PHYSIK_J12LK_LB1_NEU_TOPIC_IDS } from './physikJ12lkLb1NeuTopics'
import { PHYSIK_J12LK_LB2_NEU_TOPIC_IDS } from './physikJ12lkLb2NeuTopics'
import { PHYSIK_J12LK_LB4_NEU_TOPIC_IDS } from './physikJ12lkLb4NeuTopics'
import { PHYSIK_J12LK_LB5_NEU_TOPIC_IDS } from './physikJ12lkLb5NeuTopics'
import { PHYSIK_J12LK_LB6_NEU_TOPIC_IDS } from './physikJ12lkLb6NeuTopics'
import { PHYSIK_J12LK_LB7_NEU_TOPIC_IDS } from './physikJ12lkLb7NeuTopics'
import { PHYSIK_J12LK_LBW_NEU_TOPIC_IDS } from './physikJ12lkLbwNeuTopics'
import { DEFAULT_TASKS_PER_ROUND } from './tasksPerRound'

const topic = (id: string, title: string, keywords?: string[]): PackTopic => ({
  id,
  title,
  pointsPerTask: 10,
  hint: 'Tippe oder gib die Antwort ein. Erklärung erscheint nach dem Prüfen.',
  released: false,
  tasksPerRound: DEFAULT_TASKS_PER_ROUND,
  ...(keywords?.length ? { keywords } : {}),
  // Wissen default via hydrate/ensureTopicFachwissen (Issue #45)
})

const area = (id: string, title: string, ustd: number | undefined, topics: PackTopic[]): PackArea => ({
  id,
  title,
  ...(ustd !== undefined ? { ustd } : {}),
  topics,
})

const grade = (
  id: string,
  title: string,
  gradeTitle: string,
  description: string,
  searchHints: string[],
  areas: PackArea[],
): PackGrade => ({
  id,
  title,
  subjectTitle: 'Physik',
  gradeTitle,
  description,
  searchHints,
  areas,
})

/** JGS 11/12 Gk/Lk with ~5–7 practice topics per Lernbereich (Gliederung, unverändert). */
function buildPhysikGymOberstufeBaseGrades(): PackGrade[] {
  return [
    grade(
      'physik-jgs-11-gk',
      'Jahrgangsstufe 11 · Grundkurs',
      'JGS 11 · Grundkurs',
      'Energieerhaltung, Kinematik/Dynamik, Kondensator und Spule, geladene Teilchen in Feldern.',
      ['Energie', 'Kinematik', 'Kondensator', 'Feld'],
      [
        area('lb1', 'Erhaltung der Energie', 10, [
          topic('ph-j11gk-lb1-ekin', 'Kinetische Energie', ['Ekin']),
          topic('ph-j11gk-lb1-epot', 'Potentielle Energie', ['Epot']),
          topic('ph-j11gk-lb1-energie', 'Erhaltung der Energie', ['Energieerhaltung']),
          topic('ph-j11gk-lb1-bilanz', 'Energiebilanz', ['Bilanz']),
          topic('ph-j11gk-lb1-reibung', 'Energie und Reibung', ['Reibung']),
          topic('ph-j11gk-lb1-kreis', 'Gleichförmige Kreisbewegung und Radialkraft', [
            'Kreisbewegung',
            'Radialkraft',
            'Zentripetal',
          ]),
        ]),
        area('lb2', 'Anwendung der Kinematik und Dynamik', 14, [
          topic('ph-j11gk-lb2-gleichfoermig', 'Gleichförmige Bewegung', ['v']),
          topic('ph-j11gk-lb2-mechanik', 'Anwendung der Kinematik und Dynamik', ['Kinematik', 'Dynamik']),
          topic('ph-j11gk-lb2-beschleunigung', 'Beschleunigte Bewegung', ['a']),
          topic('ph-j11gk-lb2-kraft', 'F = m·a', ['Newton']),
          topic('ph-j11gk-lb2-diagramme', 'Bewegungsdiagramme', ['Diagramm']),
          topic('ph-j11gk-lb2-wurf', 'Senkrechter Wurf (Einblick)', ['Wurf']),
          topic('ph-j11gk-lb2-faraday', 'Faraday-Käfig und Dipolfeld', [
            'Faraday',
            'Dipolfeld',
            'Käfig',
          ]),
        ]),
        area('lb3', 'Kondensator und Spule – Praktikum', 10, [
          topic('ph-j11gk-lb3-kondensator', 'Kondensator C = Q/U', ['Kondensator']),
          topic('ph-j11gk-lb3-praktikum', 'Kondensator und Spule – Praktikum', ['Kondensator', 'Spule']),
          topic('ph-j11gk-lb3-laden', 'Laden und Entladen', ['RC']),
          topic('ph-j11gk-lb3-spule', 'Spule und Induktion (Einblick)', ['Spule']),
          topic('ph-j11gk-lb3-messung', 'Messung am Kondensator', ['Messung']),
        ]),
        area('lb4', 'Geladene Teilchen in elektrischen und magnetischen Feldern', 18, [
          topic('ph-j11gk-lb4-efeld', 'Elektrisches Feld', ['E-Feld']),
          topic('ph-j11gk-lb4-felder', 'Geladene Teilchen in Feldern', ['Feld', 'Ladung']),
          topic('ph-j11gk-lb4-kraft', 'F = q·E', ['Kraft']),
          topic('ph-j11gk-lb4-ev', 'Energie im elektrischen Feld und Elektronenvolt', [
            'Elektronenvolt',
            'eV',
            'Beschleunigungsspannung',
          ]),
          topic('ph-j11gk-lb4-lorentz', 'Lorentzkraft (Einblick)', ['Lorentz']),
          topic('ph-j11gk-lb4-bahn', 'Bahnformen', ['Bahn']),
          topic('ph-j11gk-lb4-millikan', 'Millikan-Versuch', ['Millikan', 'Elementarladung']),
          topic('ph-j11gk-lb4-ablenkung', 'Ablenkung im Querfeld und Beschleuniger', [
            'Querfeld',
            'Ablenkung',
            'Teilchenbeschleuniger',
          ]),
          topic('ph-j11gk-lb4-anwendung', 'Technische Anwendungen', ['Anwendung']),
        ]),
        area('lb5', 'Elektromagnetische Felder', 8, [
          topic('ph-j11gk-lb5-induktion', 'Induktionsgesetz und Anwendungen', [
            'Induktion',
            'Fluss',
            'Lenz',
            'Generator',
            'Transformator',
          ]),
          topic('ph-j11gk-lb5-selbstinduktion', 'Selbstinduktion und Induktivität', [
            'Selbstinduktion',
            'Induktivität',
            'Henry',
          ]),
          topic('ph-j11gk-lb5-generator', 'Generator- und Transformatorprinzip', [
            'Generatorprinzip',
            'Transformatorprinzip',
          ]),
          topic('ph-j11gk-lb5-lenz', 'Lenz’sches Gesetz und Wirbelströme', [
            'Lenz',
            'Wirbelstrom',
          ]),
          topic('ph-j11gk-lb5-fluss', 'Magnetischer Fluss Φ = B·A', ['Fluss', 'Induktion']),
        ]),
        area('lbw', 'Wahlbereiche', undefined, [
          topic('ph-j11gk-lbw-konstanten', 'Bestimmung elementarer Naturkonstanten', ['Naturkonstante']),
          topic('ph-j11gk-lbw-e', 'Elementarladung', ['e']),
          topic('ph-j11gk-lbw-exkursion', 'Physikalisch-technische Exkursion', ['Exkursion']),
          topic('ph-j11gk-lbw-sicherheit', 'Sicherheit bei Exkursionen', ['Sicherheit']),
          topic('ph-j11gk-lbw-anwendungen', 'Technische Anwendungen von Spulen und Kondensatoren', ['Anwendung']),
          topic('ph-j11gk-lbw-filter', 'Filter und Schwingkreise (Einblick)', ['Filter']),
          topic('ph-j11gk-lbw-halbleiter', 'Leitungsvorgänge in Halbleitern', [
            'Halbleiter',
            'Dotierung',
            'pn-Übergang',
          ]),
          topic('ph-j11gk-lbw-messen-modell', 'Messen und Modellieren', [
            'Videoanalyse',
            'Messschnittstelle',
            'Modellvergleich',
          ]),
          topic('ph-j11gk-lbw-relativitaet', 'Relativität von Zeit und Raum', ['Relativität']),
          topic('ph-j11gk-lbw-lichtgeschwindigkeit', 'Lichtgeschwindigkeit als Grenze', ['c']),
        ]),
      ],
    ),
    grade(
      'physik-jgs-12-gk',
      'Jahrgangsstufe 12 · Grundkurs',
      'JGS 12 · Grundkurs',
      'Mechanische und elektromagnetische Schwingungen/Wellen, Optik-Praktikum, Quantenobjekte, Atomvorstellungen.',
      ['Schwingung', 'Welle', 'Quantenobjekt', 'Atommodell'],
      [
        area('lb1', 'Mechanische und elektromagnetische Schwingungen und Wellen', 12, [
          topic('ph-j12gk-lb1-mech-schwing', 'Mechanische Schwingungen', [
            'Amplitude',
            'Periodendauer',
            'Federpendel',
          ]),
          topic('ph-j12gk-lb1-em-schwing', 'Elektromagnetische Schwingungen', [
            'Schwingkreis',
            'Kondensator',
            'Spule',
          ]),
          topic('ph-j12gk-lb1-wellen', 'Wellen: Transversal, Longitudinal, Interferenz', [
            'Transversalwelle',
            'Interferenz',
            'Beugung',
          ]),
          topic('ph-j12gk-lb1-welle', 'Licht als elektromagnetische Welle', ['Lichtwelle']),
          topic('ph-j12gk-lb1-licht', 'Welleneigenschaften des Lichts', ['Lichtwelle']),
          topic('ph-j12gk-lb1-interferenz', 'Interferenz und Beugung am Licht', ['Interferenz']),
          topic('ph-j12gk-lb1-beugung', 'Beugung', ['Beugung']),
          topic('ph-j12gk-lb1-cf', 'c = λ·f', ['Wellenlänge']),
        ]),
        area('lb2', 'Praktikum Optik und Schwingungen', 6, [
          topic('ph-j12gk-lb2-linse', 'Linsenexperiment', ['Linse']),
          topic('ph-j12gk-lb2-optik', 'Praktikum Optik und Schwingungen', ['Optik', 'Praktikum']),
          topic('ph-j12gk-lb2-brennweite', 'Brennweite bestimmen', ['Brennweite']),
          topic('ph-j12gk-lb2-bild', 'reelle und virtuelle Bilder', ['Bild']),
          topic('ph-j12gk-lb2-fehler', 'Messunsicherheit Optik', ['Fehler']),
        ]),
        area('lb3', 'Quantenobjekte', 20, [
          topic('ph-j12gk-lb3-photo', 'Photoeffekt', ['Photoeffekt']),
          topic('ph-j12gk-lb3-quanten', 'Quantenobjekte – Überblick', ['Quantenobjekt', 'Photon']),
          topic('ph-j12gk-lb3-photon', 'Photon E = h·f', ['Photon']),
          topic('ph-j12gk-lb3-dualismus', 'Welle-Teilchen-Dualismus', ['Dualismus']),
          topic('ph-j12gk-lb3-unschaerfe', 'Unschärferelation (Einblick)', ['Unschärfe', 'Heisenberg']),
          topic('ph-j12gk-lb3-grenze', 'Klassische Grenzen', ['Klassik']),
                  topic('ph-j12gk-lb3-debroglie', 'de-Broglie-Wellenlänge', ['de Broglie', 'Materiewelle']),
          topic('ph-j12gk-lb3-compton', 'Compton-Effekt (Einblick)', ['Compton', 'Photon']),
]),
        area('lb4', 'Atomvorstellungen', 6, [
          topic('ph-j12gk-lb4-atommodell', 'Atommodelle (Rutherford, Bohr)', [
            'Bohrmodell',
            'Rutherford',
          ]),
          topic('ph-j12gk-lb4-spektrum', 'Linienspektren und Energieniveaus', [
            'Linienspektrum',
            'Photon',
          ]),
          topic('ph-j12gk-lb4-kernhuelle', 'Kern und Hülle', ['Atomkern', 'Elektron']),
          topic('ph-j12gk-lb4-atomhuelle', 'Strahlung der Atomhülle', ['Atom']),
          topic('ph-j12gk-lb4-strahlung', 'Strahlung aus Atomhülle und Atomkern', [
            'Atom',
            'Kernstrahlung',
          ]),
          topic('ph-j12gk-lb4-zerfall', 'Radioaktiver Zerfall', ['Zerfall']),
          topic('ph-j12gk-lb4-halbwert', 'Halbwertszeit', ['Halbwertszeit']),
          topic('ph-j12gk-lb4-arten', 'Alpha, Beta, Gamma', ['Strahlung']),
          topic('ph-j12gk-lb4-spaltung', 'Kernspaltung und Fusion (Einblick)', ['Kernspaltung']),
          topic('ph-j12gk-lb4-franck-hertz', 'Franck-Hertz-Versuch', [
            'Franck-Hertz',
            'Energieniveau',
          ]),
        ]),
        area('lbw', 'Wahlbereiche', undefined, [
          topic('ph-j12gk-lbw-anwendungen', 'Anwendungen der Physik', ['Anwendung']),
          topic('ph-j12gk-lbw-medizin', 'Strahlung in der Medizin', ['Medizin']),
          topic('ph-j12gk-lbw-optik', 'Optische Phänomene', ['Optik']),
          topic('ph-j12gk-lbw-regenbogen', 'Regenbogen und Dispersion', ['Regenbogen']),
          topic('ph-j12gk-lbw-akustik', 'Akustik', ['Akustik']),
          topic('ph-j12gk-lbw-schall', 'Schallgeschwindigkeit', ['Schall']),
        ]),
      ],
    ),
    grade(
      'physik-jgs-11-lk',
      'Jahrgangsstufe 11 · Leistungskurs',
      'JGS 11 · Leistungskurs',
      'Erhaltungssätze, Mechanik, Felder, Induktion, Praktikum.',
      ['Erhaltungssatz', 'Newton', 'Feld', 'Induktion'],
      [
        area('lb1', 'Erhaltungssätze und ihre Anwendungen', 20, [
          topic('ph-j11lk-lb1-impuls', 'Impuls', ['Impuls']),
          topic('ph-j11lk-lb1-erhaltung', 'Erhaltungssätze und ihre Anwendungen', ['Impuls', 'Energie']),
          topic('ph-j11lk-lb1-energie', 'Energieerhaltung', ['Energie']),
          topic('ph-j11lk-lb1-stoss', 'Stoßprozesse', ['Stoß']),
          topic('ph-j11lk-lb1-drehimpuls', 'Drehimpuls (Einblick)', ['Drehimpuls']),
                  topic('ph-j11lk-lb1-schwerpunkt', 'Schwerpunktsatz', ['Schwerpunkt', 'Impuls']),
          topic('ph-j11lk-lb1-arbeit-energie', 'Arbeit-Energie-Satz', ['Arbeit', 'Energie']),
          topic('ph-j11lk-lb1-dreh-erhaltung', 'Drehimpulserhaltung', ['Drehimpuls', 'Erhaltung']),
]),
        area('lb2', 'Kräfte', 18, [
          topic('ph-j11lk-lb2-ort', 'Ort und Zeit', ['Ort']),
          topic('ph-j11lk-lb2-kinematik', 'Kräfte und Bewegung – Überblick', ['Kräfte', 'Kinematik']),
          topic('ph-j11lk-lb2-geschwindigkeit', 'Geschwindigkeit', ['v']),
          topic('ph-j11lk-lb2-beschleunigung', 'Beschleunigung', ['a']),
          topic('ph-j11lk-lb2-gleichungen', 'Bewegungsgleichungen', ['Gleichung']),
          topic('ph-j11lk-lb3-traegheit', 'Trägheitsgesetz', ['Trägheit']),
          topic('ph-j11lk-lb3-newton', 'Newtonsche Gesetze', ['Newton', 'Kräfte']),
          topic('ph-j11lk-lb3-kraft', 'F = m·a', ['Kraft']),
          topic('ph-j11lk-lb3-wechselwirkung', 'Wechselwirkungsgesetz', ['Aktion']),
          topic('ph-j11lk-lb3-anwendung', 'Anwendungen im Alltag', ['Anwendung']),
        ]),
        area('lb3', 'Kinematik und Dynamik – Praktikum', 18, [
          topic('ph-j11lk-lb3p-planen', 'Bewegungsexperiment planen', ['Versuch', 'Kinematik']),
          topic('ph-j11lk-lb3p-messen', 'Beschleunigung und Kraft messen', ['Messung', 'Dynamik']),
          topic('ph-j11lk-lb3p-auswerten', 'Diagramme auswerten', ['Diagramm']),
          topic('ph-j11lk-lb3p-fehler', 'Messunsicherheit Mechanik', ['Unsicherheit']),
          topic('ph-j11lk-lb3p-modell', 'Modell und Messung vergleichen', ['Modell']),
                  topic('ph-j11lk-lb3p-foto', 'Bewegung fotografisch auswerten', ['Stroboskop', 'Messung']),
          topic('ph-j11lk-lb3p-kraftmesser', 'Kraftmesser und Federkonstante', ['Feder', 'Hooke']),
          topic('ph-j11lk-lb3p-luftreibung', 'Luftreibung im Fallversuch', ['Reibung', 'Grenzgeschwindigkeit']),
]),
        area('lb4', 'Modellbildung und Simulation', 8, [
          topic('ph-j11lk-lb4-modell', 'Modellbildung und Simulation', ['Modell', 'Simulation']),
          topic('ph-j11lk-lb4-annahmen', 'Modellannahmen', ['Annahme']),
          topic('ph-j11lk-lb4-grenzen', 'Grenzen von Modellen', ['Grenze']),
          topic('ph-j11lk-lb4-simulation', 'Simulation vs. Experiment', ['Simulation']),
          topic('ph-j11lk-lb4-numerisch', 'Numerische Schritte (Einblick)', ['Numerik']),
        ]),
        area('lb5', 'Krummlinige Bewegungen', 10, [
          topic('ph-j11lk-lb5-kreis', 'Gleichförmige Kreisbewegung', ['Kreis']),
          topic('ph-j11lk-lb5-kurven', 'Krummlinige Bewegungen', ['Kreisbewegung']),
          topic('ph-j11lk-lb5-zentripetal', 'Zentripetalkraft', ['Zentripetal']),
          topic('ph-j11lk-lb5-wurf', 'Schräger Wurf', ['Wurf']),
          topic('ph-j11lk-lb5-bahn', 'Bahnkurven', ['Bahn']),
        ]),
        area('lb6', 'Einblick in die Relativitätstheorie', 8, [
          topic('ph-j11lk-lb6-postulate', 'Postulate', ['Relativität']),
          topic('ph-j11lk-lb6-relativitaet', 'Einblick in die Relativitätstheorie', ['Relativität']),
          topic('ph-j11lk-lb6-zeit', 'Zeitdilatation', ['Zeit']),
          topic('ph-j11lk-lb6-laenge', 'Längenkontraktion (Einblick)', ['Länge']),
          topic('ph-j11lk-lb6-c', 'c als Grenzgeschwindigkeit', ['c']),
        ]),
        area('lb7', 'Elektrisches Feld', 14, [
          topic('ph-j11lk-lb7-ladung', 'Ladung und Feld', ['Ladung']),
          topic('ph-j11lk-lb7-efeld', 'Elektrisches Feld', ['Elektrisches Feld']),
          topic('ph-j11lk-lb7-feldstaerke', 'Feldstärke E = F/q', ['E']),
          topic('ph-j11lk-lb7-linien', 'Feldlinien', ['Feldlinien']),
          topic('ph-j11lk-lb7-potential', 'Potential und Spannung', ['Potential']),
                  topic('ph-j11lk-lb7-platten', 'Homogenes Feld am Plattenkondensator', ['Kondensator', 'E-Feld']),
]),
        area('lb8', 'Magnetisches Feld', 10, [
          topic('ph-j11lk-lb8-magnet', 'Magnetfeldquellen', ['Magnet']),
          topic('ph-j11lk-lb8-mfeld', 'Magnetisches Feld', ['Magnetisches Feld']),
          topic('ph-j11lk-lb8-linien', 'Feldlinien Magnet', ['Feldlinien']),
          topic('ph-j11lk-lb8-strom', 'Magnetfeld um Leiter', ['Strom']),
          topic('ph-j11lk-lb8-spule', 'Spulenfeld', ['Spule']),
        ]),
        area('lb9', 'Geladene Teilchen in Feldern', 12, [
          topic('ph-j11lk-lb9-efeld', 'Teilchen im E-Feld', ['E-Feld']),
          topic('ph-j11lk-lb9-teilchen', 'Geladene Teilchen in Feldern', ['Lorentzkraft']),
          topic('ph-j11lk-lb9-lorentz', 'Lorentzkraft', ['Lorentz']),
          topic('ph-j11lk-lb9-bahn', 'Kreisbahn im B-Feld', ['Bahn']),
          topic('ph-j11lk-lb9-anwendung', 'Massenspektrometer (Einblick)', ['Anwendung']),
        ]),
        area('lb10', 'Elektromagnetische Felder', 20, [
          topic('ph-j11lk-lb10-fluss', 'Magnetischer Fluss', ['Fluss']),
          topic('ph-j11lk-lb10-induktion', 'Elektromagnetische Induktion', [
            'Induktion',
            'Elektromagnetische Felder',
          ]),
          topic('ph-j11lk-lb10-lenz', 'Lenzsche Regel', ['Lenz']),
          topic('ph-j11lk-lb10-generator', 'Generator', ['Generator']),
          topic('ph-j11lk-lb10-transformator', 'Transformator (Einblick)', ['Transformator']),
          topic('ph-j11lk-lb10-em-feld', 'Zeitlich veränderliche EM-Felder', [
            'Elektromagnetisches Feld',
            'Induktion',
          ]),
                  topic('ph-j11lk-lb10-induktionsspannung', 'Induktionsspannung berechnen', ['Induktion', 'Faraday']),
          topic('ph-j11lk-lb10-wirbelstrom', 'Wirbelströme und Anwendungen', ['Wirbelstrom', 'Lenz']),
]),
        area('lb11', 'Physikalisches Praktikum', 13, [
          topic('ph-j11lk-lb11-planung', 'Versuch planen', ['Versuch']),
          topic('ph-j11lk-lb11-praktikum', 'Physikalisches Praktikum', ['Praktikum']),
          topic('ph-j11lk-lb11-messung', 'Messen', ['Messung']),
          topic('ph-j11lk-lb11-auswertung', 'Auswertung', ['Auswertung']),
          topic('ph-j11lk-lb11-unsicherheit', 'Messunsicherheit', ['Unsicherheit']),
                  topic('ph-j11lk-lb11-bericht', 'Praktikumsbericht und Fehlerdiskussion', ['Protokoll', 'Fehler']),
]),
        area('lbw', 'Wahlbereiche', undefined, [
          topic('ph-j11lk-lbw-fahren', 'Physik des Fahrens', ['Fahren']),
          topic('ph-j11lk-lbw-bremsen', 'Bremsweg', ['Bremsweg']),
          topic('ph-j11lk-lbw-halbleiter', 'Leitungsvorgänge in Halbleitern', ['Halbleiter']),
          topic('ph-j11lk-lbw-diode', 'pn-Übergang', ['Diode']),
          topic('ph-j11lk-lbw-messen', 'Messen und Modellieren', ['Messen']),
          topic('ph-j11lk-lbw-kalibrierung', 'Kalibrierung', ['Kalibrierung']),
        ]),
      ],
    ),
    grade(
      'physik-jgs-12-lk',
      'Jahrgangsstufe 12 · Leistungskurs',
      'JGS 12 · Leistungskurs',
      'Schwingungen und Wellen, Quanten- und Atomphysik, Thermodynamik.',
      ['Schwingung', 'Welle', 'Quanten', 'Atomkern', 'Thermodynamik'],
      [
        area('lb1', 'Mechanische und elektromagnetische Schwingungen', 22, [
          topic('ph-j12lk-lb1-harmonisch', 'Harmonische Schwingung', ['Schwingung']),
          topic('ph-j12lk-lb1-schwingung', 'Mechanische und elektromagnetische Schwingungen', ['Schwingung']),
          topic('ph-j12lk-lb1-pendel', 'Pendel und Feder', ['Pendel']),
          topic('ph-j12lk-lb1-lc', 'LC-Schwingkreis', ['LC']),
          topic('ph-j12lk-lb1-energie', 'Energie in Schwingungen', ['Energie']),
          topic('ph-j12lk-lb1-resonanz', 'Resonanz', ['Resonanz']),
                  topic('ph-j12lk-lb1-daempfung', 'Gedämpfte Schwingung', ['Dämpfung', 'Schwingung']),
          topic('ph-j12lk-lb1-erzwungene', 'Erzwungene Schwingung', ['Erzwungen', 'Resonanz']),
          topic('ph-j12lk-lb1-energieumsatz', 'Energieumsatz in Schwingkreisen', ['LC', 'Energie']),
]),
        area('lb2', 'Wellen als vielschichtige Naturerscheinung', 15, [
          topic('ph-j12lk-lb2-typen', 'Longitudinal und transversal', ['Welle']),
          topic('ph-j12lk-lb2-wellen', 'Wellen als vielschichtige Naturerscheinung', ['Welle']),
          topic('ph-j12lk-lb2-cf', 'c = λ·f', ['Wellenlänge']),
          topic('ph-j12lk-lb2-interferenz', 'Interferenz', ['Interferenz']),
          topic('ph-j12lk-lb2-beugung', 'Beugung', ['Beugung']),
          topic('ph-j12lk-lb2-stehend', 'Stehende Wellen', ['Stehende Welle']),
        ]),
        area('lb4', 'Quantenobjekte', 20, [
          topic('ph-j12lk-lb4-photo', 'Photoeffekt', ['Photoeffekt']),
          topic('ph-j12lk-lb4-quanten', 'Quantenobjekte – Überblick', [
            'Quantenobjekt',
            'Quantenphysik',
          ]),
          topic('ph-j12lk-lb4-photon', 'Photonen', ['Photon']),
          topic('ph-j12lk-lb4-unschaerfe', 'Unschärferelation (Einblick)', ['Unschärfe']),
          topic('ph-j12lk-lb4-dualismus', 'Dualismus', ['Dualismus']),
                  topic('ph-j12lk-lb4-debroglie', 'Materiewellen und Doppelspalt', ['de Broglie', 'Interferenz']),
          topic('ph-j12lk-lb4-heisenberg', 'Heisenbergsche Unschärferelation', ['Unschärfe', 'Heisenberg']),
          topic('ph-j12lk-lb4-photonengas', 'Photonenenergie und Spektrum', ['Photon', 'Spektrum']),
]),
        area('lb5', 'Atomvorstellungen', 20, [
          topic('ph-j12lk-lb5-bohr', 'Bohrsches Atommodell', ['Bohr', 'Atomvorstellung']),
          topic('ph-j12lk-lb5-atom', 'Atomvorstellungen – Überblick', [
            'Atomphysik',
            'Atommodell',
          ]),
          topic('ph-j12lk-lb5-spektrum', 'Spektrallinien', ['Spektrum']),
          topic('ph-j12lk-lb5-niveaus', 'Energieniveaus', ['Niveau']),
          topic('ph-j12lk-lb5-anregung', 'Anregung und Emission', ['Emission']),
                  topic('ph-j12lk-lb5-rutherford', 'Rutherford-Streuung', ['Rutherford', 'Atommodell']),
          topic('ph-j12lk-lb5-franck-hertz', 'Franck-Hertz-Versuch', ['Franck-Hertz', 'Niveau']),
          topic('ph-j12lk-lb5-linienspektrum', 'Linienspektren und Termschema', ['Spektrum', 'Termschema']),
]),
        area('lb6', 'Eigenschaften der Atomkerne', 17, [
          topic('ph-j12lk-lb6-aufbau', 'Aufbau der Kerne', ['Kern']),
          topic('ph-j12lk-lb6-kerne', 'Eigenschaften der Atomkerne', ['Kernphysik']),
          topic('ph-j12lk-lb6-zerfall', 'Zerfallsarten', ['Zerfall']),
          topic('ph-j12lk-lb6-halbwert', 'Halbwertszeit', ['Halbwertszeit']),
          topic('ph-j12lk-lb6-bindung', 'Bindungsenergie (Einblick)', ['Bindung']),
          topic('ph-j12lk-lb6-spaltung', 'Spaltung und Fusion', ['Spaltung']),
                  topic('ph-j12lk-lb6-aktivitaet', 'Aktivität und Zerfallsgesetz', ['Aktivität', 'Zerfall']),
]),
        area('lb7', 'Thermodynamik', 15, [
          topic('ph-j12lk-lb7-gas', 'Ideales Gas', ['Gas']),
          topic('ph-j12lk-lb7-thermo', 'Thermodynamik', ['Thermodynamik']),
          topic('ph-j12lk-lb7-hs1', '1. Hauptsatz', ['Hauptsatz']),
          topic('ph-j12lk-lb7-hs2', '2. Hauptsatz (Einblick)', ['Entropie']),
          topic('ph-j12lk-lb7-prozess', 'Zustandsänderungen', ['Prozess']),
                  topic('ph-j12lk-lb7-wirkungsgrad', 'Wirkungsgrad thermischer Maschinen', ['Wirkungsgrad', 'Carnot']),
]),
        area('lbw', 'Wahlbereiche', undefined, [
          topic('ph-j12lk-lbw-chaos', 'Deterministisches Chaos', ['Chaos']),
          topic('ph-j12lk-lbw-anfang', 'Anfangsbedingungen', ['Chaos']),
          topic('ph-j12lk-lbw-gas', 'Kinetische Gastheorie', ['Gastheorie']),
          topic('ph-j12lk-lbw-druck', 'Druck aus Teilchenmodell', ['Druck']),
          topic('ph-j12lk-lbw-anwendungen', 'Anwendungen der Physik', ['Anwendung']),
          topic('ph-j12lk-lbw-technik', 'Technische Beispiele', ['Technik']),
        ]),
      ],
    ),
  ]
}

/**
 * JGS 11/12 Grundkurs und Leistungskurs: Themen ohne handgeschriebenen Generator, die von den Neu-Dateien
 * (physikJ11gk…/physikJ12gk…/physikJ11lk…/physikJ12lk…NeuTopics) befüllt werden. Sie bleiben `neu: true` / `released: false`
 * bis zur ausdrücklichen Freigabe (gleiches Muster wie NEU_FILL_IDS in physikGymTopicsSek1.ts).
 */
const NEU_FILL_IDS: ReadonlySet<string> = new Set([
  ...PHYSIK_J11GK_LB1_NEU_TOPIC_IDS,
  ...PHYSIK_J11GK_LB2_NEU_TOPIC_IDS,
  ...PHYSIK_J11GK_LB3_NEU_TOPIC_IDS,
  ...PHYSIK_J11GK_LB4_NEU_TOPIC_IDS,
  ...PHYSIK_J11GK_LB5_NEU_TOPIC_IDS,
  ...PHYSIK_J11GK_LBW_NEU_TOPIC_IDS,
  ...PHYSIK_J12GK_LB1_NEU_TOPIC_IDS,
  ...PHYSIK_J12GK_LB2_NEU_TOPIC_IDS,
  ...PHYSIK_J12GK_LB3_NEU_TOPIC_IDS,
  ...PHYSIK_J12GK_LB4_NEU_TOPIC_IDS,
  ...PHYSIK_J12GK_LBW_NEU_TOPIC_IDS,
  ...PHYSIK_J11LK_LB1_NEU_TOPIC_IDS,
  ...PHYSIK_J11LK_LB2_NEU_TOPIC_IDS,
  ...PHYSIK_J11LK_LB3_NEU_TOPIC_IDS,
  ...PHYSIK_J11LK_LB4_NEU_TOPIC_IDS,
  ...PHYSIK_J11LK_LB5_NEU_TOPIC_IDS,
  ...PHYSIK_J11LK_LB6_NEU_TOPIC_IDS,
  ...PHYSIK_J11LK_LB7_NEU_TOPIC_IDS,
  ...PHYSIK_J11LK_LB8_NEU_TOPIC_IDS,
  ...PHYSIK_J11LK_LB9_NEU_TOPIC_IDS,
  ...PHYSIK_J11LK_LB10_NEU_TOPIC_IDS,
  ...PHYSIK_J11LK_LB11_NEU_TOPIC_IDS,
  ...PHYSIK_J11LK_LBW_NEU_TOPIC_IDS,
  ...PHYSIK_J12LK_LB1_NEU_TOPIC_IDS,
  ...PHYSIK_J12LK_LB2_NEU_TOPIC_IDS,
  ...PHYSIK_J12LK_LB4_NEU_TOPIC_IDS,
  ...PHYSIK_J12LK_LB5_NEU_TOPIC_IDS,
  ...PHYSIK_J12LK_LB6_NEU_TOPIC_IDS,
  ...PHYSIK_J12LK_LB7_NEU_TOPIC_IDS,
  ...PHYSIK_J12LK_LBW_NEU_TOPIC_IDS,
])

/** Oberstufen-Gliederung; alle von Neu-Dateien verwalteten Grund- und Leistungskurs-Themen sind als Neu markiert und gesperrt. */
export function buildPhysikGymOberstufeGrades(): PackGrade[] {
  return buildPhysikGymOberstufeBaseGrades().map((g) => ({
    ...g,
    areas: g.areas.map((a) => ({
      ...a,
      topics: a.topics.map((t) =>
        NEU_FILL_IDS.has(t.id) ? { ...t, released: false, neu: true as const } : t,
      ),
    })),
  }))
}
