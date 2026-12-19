/**
 * Lehrplan-Gliederung und Zuordnung: Oberschule Sachsen · Biologie (Lehrplan Oberschule Biologie, Fassung 2004/2009/2019/2025).
 * Quelle/Belege/Seitenzahlen: docs/lehrplan-mapping/oberschule-sachsen-biologie.md
 * Nur Gliederung + Zuordnung auf den Master Gymnasium Sachsen Biologie (K5-K10, ohne JGS 11/12 und ohne `__neu`-Kopien),
 * keine eigenen Aufgaben. Der Lehrplan trennt HS und RS inhaltlich nicht: Klassen 5-9 sind für beide Bildungsgänge
 * identisch (gleiche Struktur und gleiche Zuordnung); der Realschulbildungsgang hat zusätzlich Klasse 10.
 *
 * Quellen sind klassenqualifiziert: `biologie-klasse-N:<topicId>`. `sources: []` = Platzhalter (Outline, noch ohne Aufgaben).
 */
import { qualifyRef } from './packMapping'
import type { PackTopicMapping } from './packMapping'
import type { BiologieAreaSpec, BiologieGradeSpec, BiologieMappingTable } from './biologieLehrplanTypes'

type Track = 'hs' | 'rs'

/** Zeile: [Themenkürzel, Titel, Schlagwörter, Master-Themen-IDs (unqualifiziert, bi-kN-...), Bemerkung?] */
type Row = readonly [suffix: string, title: string, keywords: readonly string[], masters: readonly string[], note?: string]

interface AreaDef {
  id: string
  title: string
  ustd?: number
  rows: readonly Row[]
}

interface GradeDef {
  n: number
  areas: readonly AreaDef[]
}

const NO: readonly string[] = []

/** Klassen 5-9: für HS und RS gleich. */
const GRADES_5_TO_9: readonly GradeDef[] = [
  {
    n: 5,
    areas: [
      {
        id: 'lb1',
        title: 'Merkmale des Lebens',
        ustd: 2,
        rows: [
          ['einblick-biologie', 'Einblick in den Gegenstand der Biologie (Nutzen für Gesundheit und Umweltschutz)', ['Biologie', 'Gesundheit', 'Umweltschutz'], NO, 'Einführender Wissensinhalt; kein Master-Gegenstück.'],
          ['lebensmerkmale', 'Lebensmerkmale: Ernährung und Atmung, Reizbarkeit und Bewegung, Fortpflanzung, Entwicklung und Wachstum', ['Lebensmerkmale', 'Stoffwechsel', 'Reizbarkeit'], ['bi-k5-lb1-merkmale', 'bi-k5-lb1-kennzeichen'], 'LP: Gegenüberstellung Lebewesen/unbelebte Objekte.'],
        ],
      },
      {
        id: 'lb2',
        title: 'Fische – Wirbeltiere in ihrem Lebensraum',
        ustd: 11,
        rows: [
          ['vielfalt', 'Artenreichtum der Fische', ['Fische', 'Artenvielfalt'], ['bi-k5-lb2-fische']],
          ['koerperbau', 'Körpergliederung, Körperbedeckung und Fortbewegung (Lupe, Zeichnen)', ['Körperbau', 'Flossen', 'Schuppen'], ['bi-k5-lb2-fische-aufbau']],
          ['kiemen', 'Kiemen – Atmung', ['Kiemen', 'Atmung'], ['bi-k5-lb2-fische-merkmale']],
          ['ernaehrung', 'Fried- und Raubfische – Ernährung', ['Friedfisch', 'Raubfisch'], ['bi-k5-lb2-fische-lebensraum'], 'Master enthält auch Süß-/Salzwasser-Lebensräume.'],
          ['fortpflanzung', 'Fortpflanzung und Entwicklung: geschlechtliche Fortpflanzung, äußere Befruchtung', ['Laich', 'Befruchtung'], ['bi-k5-lb2-fische-schutz'], 'Master enthält auch Gewässerschutz (Teilabdeckung des Themas Gewässerschutz).'],
          ['verhalten', 'Verhalten: Paarungs-, Schwarm-, Wander- und Fortpflanzungsverhalten', ['Schwarm', 'Paarung'], NO, 'Kein Master.'],
          ['gewaesserschutz', 'Maßnahmen zum Gewässerschutz beurteilen: Nahrungsketten, Reinhaltung der Gewässer, Artenschutz', ['Gewässerschutz', 'Nahrungskette'], NO, 'Der Master fische-schutz ist in „fortpflanzung“ vergeben.'],
          ['ef-vielfalt-bau', 'Erschließungsfeld (EF) Vielfalt sowie Bau und Funktion am Beispiel der Fische', ['Erschließungsfeld', 'Vielfalt', 'Bau und Funktion'], NO, 'Methodisches Lernziel; kein Master.'],
        ],
      },
      {
        id: 'lb3',
        title: 'Lurche und Kriechtiere – Wirbeltiere in ihren Lebensräumen',
        ustd: 11,
        rows: [
          ['erscheinungsbild', 'Erscheinungsbild und Körpergliederung – Lebensraum (Lurche, Kriechtiere)', ['Lurche', 'Kriechtiere'], ['bi-k5-lb3-lurche', 'bi-k5-lb4-kriechtiere']],
          ['bestimmen-lurche', 'Bestimmen von Lurchen (erstes Vertrautmachen mit dichotomen Bestimmungsschlüsseln)', ['Bestimmen', 'Bestimmungsschlüssel'], NO, 'Kein Master.'],
          ['kriechtiere-arten', 'Heimische Kriechtiere bestimmen (Differenzierung)', ['Eidechse', 'Schlange'], ['bi-k5-lb4-kriechtiere-arten'], 'LP: nur Differenzierungshinweis.'],
          ['koerperbedeckung', 'Körperbedeckung, Körpertemperatur und Atmung – Lebensraum (wechselwarm, Feucht-/Trockenlufttier)', ['Haut', 'Schuppen', 'wechselwarm'], ['bi-k5-lb3-lurche-merkmale', 'bi-k5-lb4-kriechtiere-merkmale']],
          ['befruchtung', 'Befruchtungsarten – Lebensraum (äußere und innere Befruchtung)', ['Befruchtung', 'Laich', 'Ei'], ['bi-k5-lb3-lurche-fortpflanzung', 'bi-k5-lb4-kriechtiere-fortpflanzung']],
          ['gestaltwandel', 'Gestaltwandel der Lurche', ['Metamorphose', 'Kaulquappe'], ['bi-k5-lb3-lurche-meta']],
          ['verhalten', 'Verhalten (Krötenwanderung, Beutefangverhalten)', ['Krötenwanderung', 'Beutefang'], NO, 'Kein Master.'],
          ['lebensraumschutz', 'Schutz der Lebensräume von Lurchen und Kriechtieren (Übertragen aus dem Gewässerschutz)', ['Lebensraum', 'Artenschutz'], ['bi-k5-lb3-lurche-schutz', 'bi-k5-lb4-kriechtiere-schutz']],
          ['ef-angepasstheit', 'Erschließungsfeld (EF) Angepasstheit', ['Erschließungsfeld', 'Angepasstheit'], NO, 'Methodisches Lernziel; kein Master.'],
        ],
      },
      {
        id: 'lb4',
        title: 'Vögel – Wirbeltiere in ihren Lebensräumen',
        ustd: 10,
        rows: [
          ['erscheinungsbild', 'Körperform, Körperbedeckung; Erkennen einiger heimischer Vogelarten', ['Vögel', 'Federn'], ['bi-k5-lb5-voegel']],
          ['flug', 'Anpassungserscheinungen: Körperbau – Fliegen (Federn, Skelett)', ['Flug', 'Federn', 'Skelett'], ['bi-k5-lb5-voegel-flug']],
          ['atmung-koerpertemperatur', 'Körpertemperatur (gleichwarm) und Atmung der Vögel', ['gleichwarm', 'Atmung'], ['bi-k5-lb5-voegel-aufbau'], 'Master enthält Kropf/Muskelmagen/Brustbeinkamm (über den LP hinaus).'],
          ['schnabel', 'Schnabelform – Nahrung', ['Schnabel', 'Nahrung'], ['bi-k5-lb5-voegel-schnabel']],
          ['fortpflanzung', 'Fortpflanzung und Entwicklung (innere Befruchtung, Bau des Hühnereis)', ['Ei', 'Brutpflege'], ['bi-k5-lb5-voegel-fortpflanzung']],
          ['verhalten', 'Typische Verhaltensweisen: Revier-, Balz-, Nestbau- und Brutpflegeverhalten, Prägung', ['Revier', 'Balz', 'Prägung'], ['bi-k5-lb5-voegel-verhalten']],
          ['schutz', 'Bedeutung und Schutz der Vögel', ['Vogelschutz', 'Artenschutz'], ['bi-k5-lb5-voegel-schutz']],
          ['ef-fortpflanzung', 'Erschließungsfeld (EF) Fortpflanzung (geschlechtliche und ungeschlechtliche Erzeugung von Nachkommen)', ['Erschließungsfeld', 'Fortpflanzung'], NO, 'Methodisches Lernziel; kein Master.'],
        ],
      },
      {
        id: 'lb5',
        title: 'Säugetiere – Wirbeltiere in ihren Lebensräumen',
        ustd: 16,
        rows: [
          ['lebensraum-uebertragen', 'Zusammenhang Lebewesen – Lebensraum bei Säugetieren übertragen (Artenkenntnis)', ['Säugetiere', 'Lebensraum', 'Angepasstheit'], ['bi-k5-lb6-saeuger-angepasst']],
          ['koerperbedeckung', 'Körperbedeckung und Körpertemperatur – Lebensraum (Fellproben mit der Lupe)', ['Fell', 'gleichwarm'], ['bi-k5-lb6-saeugetiere']],
          ['skelett', 'Skelett – Lebensraum (Gliedmaßenskelett)', ['Skelett', 'Gliedmaßen'], ['bi-k5-lb6-saeuger-skelett']],
          ['gebiss', 'Gebiss – Nahrung', ['Gebiss', 'Nahrung'], ['bi-k5-lb6-saeuger-merkmale']],
          ['lunge', 'Lungen – Landleben', ['Lunge', 'Atmung'], ['bi-k5-lb6-saeuger-lunge'], 'Vorsicht: Master nennt Lungenbläschen/Oberflächenvergrößerung (im OS-LP erst Kl. 7).'],
          ['fortpflanzung', 'Fortpflanzung der Säugetiere (innere Befruchtung)', ['Fortpflanzung', 'Säugen'], ['bi-k5-lb6-saeuger-fortpflanzung'], 'Vorsicht: Master-Schlagwörter Pubertät/Menstruation/Geschlechtsorgane gehören im OS-LP zu Kl. 7, LB 1; Aufgabeninhalt vor Aktivierung prüfen.'],
          ['verhalten', 'Verhaltensweisen der Säugetiere: Revier-, Rangordnungs-, Aggressionsverhalten; vorurteilsfreies Beobachten', ['Revier', 'Rangordnung', 'Rudel'], ['bi-k5-lb6-saeuger-verhalten', 'bi-k5-lb6-saeuger-sozial']],
          ['schutz', 'Erhalt von Lebensräumen und Schutz bedrohter Säugetierarten', ['Artenschutz', 'Zoo'], ['bi-k5-lb6-saeuger-schutz']],
          ['systematisierung', 'Vergleich der Wirbeltiergruppen (gleichwarme und wechselwarme Tiere)', ['Wirbeltiere', 'Vergleich'], ['bi-k5-lb7-systematik', 'bi-k5-lb7-zuordnung']],
          ['evolutionsgedanke', 'Einblick in den Evolutionsgedanken: Wirbeltiere, Mensch (Fossilien, Übergangsformen)', ['Evolution', 'Fossilien'], ['bi-k5-lbw-saurier'], 'Teilabdeckung: Master behandelt Kriechtiere vergangener Zeiten (Fossilien).'],
          ['haltung', 'Artgerechte Haltung von Tieren; menschliche Verhaltensweisen (Kindchenschema)', ['Haltung', 'Verhalten'], NO, 'Der Master bi-k5-lbw-haltung ist im Wahlbereich 2 vergeben.'],
        ],
      },
      {
        id: 'lbw1',
        title: 'Wahlbereich 1: Vom Probieren zum Experimentieren',
        rows: [
          ['untersuchen', 'Möglichkeiten zur Untersuchung biologischer Phänomene: Aufgabenstellung, Vermutungen, praktisches Arbeiten, Vergleich mit den Vermutungen', ['Beobachten', 'Untersuchen', 'Experiment'], ['bi-k5-lb1-arbeitsweisen']],
        ],
      },
      {
        id: 'lbw2',
        title: 'Wahlbereich 2: Heim- und Nutztiere',
        rows: [
          ['haltung-nutzung', 'Heim- und Nutztiere: Beobachten, Haltung und Nutzung durch den Menschen, Tierschutzgesetz', ['Heimtiere', 'Nutztiere', 'Tierschutz'], ['bi-k5-lbw-haltung'], 'Master: Aquarium/Terrarium; Nutztiere nur teilweise.'],
        ],
      },
      {
        id: 'lbw3',
        title: 'Wahlbereich 3: Verhaltensweisen',
        rows: [
          ['angeboren-erworben', 'Angeborene und erworbene Verhaltensweisen: Prägung, Nachahmung, Lernverhalten (Beispiel Mensch)', ['Prägung', 'Nachahmung', 'Lernverhalten'], ['bi-k10-lb2-verhalten'], 'Vorsicht: Gym-Klasse 10; Reproduktionserfolg geht über den LP hinaus.'],
        ],
      },
    ],
  },
  {
    n: 6,
    areas: [
      {
        id: 'lb1',
        title: 'Samenpflanzen',
        ustd: 9,
        rows: [
          ['artenreichtum', 'Artenreichtum und Schönheit der Pflanzenwelt', ['Samenpflanzen', 'Artenkenntnis'], ['bi-k6-lb1-samenpflanzen']],
          ['wurzel-spross', 'Wurzel (Wasseraufnahme, Verankerung) und Sprossachse (Wassertransport, Stabilität)', ['Wurzel', 'Sprossachse'], ['bi-k6-lb1-organe']],
          ['laubblatt-fotosynthese', 'Laubblatt – Wasserabgabe, Fotosynthese (Wortgleichung, Bedingungen)', ['Laubblatt', 'Fotosynthese'], ['bi-k6-lb1-fotosynthese']],
          ['bluete-bestaeubung', 'Blüte – Fortpflanzung und Entwicklung, Bestäubungsformen', ['Blüte', 'Bestäubung'], ['bi-k6-lb1-bluete']],
          ['samen-frucht', 'Samen- und Fruchtbildung; experimenteller Nachweis von Stärke und Fett', ['Samen', 'Frucht', 'Stärke'], NO, 'Kein Master.'],
          ['nutzung-bedeutung', 'Nutzung und Bedeutung verschiedener Vertreter der Samenpflanzen beurteilen', ['Nutzpflanzen', 'Kulturpflanzen'], NO, 'Kein Master.'],
        ],
      },
      {
        id: 'lb2',
        title: 'Pflanzenfamilien',
        ustd: 8,
        rows: [
          ['vertreter-merkmale', 'Zwei Pflanzenfamilien: Vertreter und typische Merkmale', ['Pflanzenfamilie', 'Blütenmerkmale'], ['bi-k6-lb1-familien'], 'Master behandelt drei Familien; LP verlangt zwei.'],
          ['bluete-zerlegen', 'Zerlegen einer Blüte, Betrachten mit der Lupe, zeichnerisches Darstellen', ['Blüte', 'Lupe', 'Zeichnen'], NO, 'Kein Master.'],
          ['bestimmungsschluessel', 'Arbeit mit dichotomen Bestimmungsschlüsseln, Herbarisieren', ['Bestimmungsschlüssel', 'Herbarium'], ['bi-k6-lb1-bestimmung'], 'Blütendiagramm ist im LP nur Bemerkung (Wahlbereich 1).'],
          ['kultur-wildpflanzen', 'Bedeutung der Pflanzenfamilien als Kultur- und Wildpflanzen', ['Kulturpflanzen', 'Wildpflanzen'], NO, 'Kein Master.'],
        ],
      },
      {
        id: 'lb3',
        title: 'Sporenpflanzen und Pilze',
        ustd: 6,
        rows: [
          ['moose-farne', 'Moose und Farne: äußerer Bau, Fortpflanzung durch Sporen, Bedeutung der Moose', ['Moose', 'Farne', 'Sporen'], ['bi-k6-lb4-sporempflanzen'], 'Master enthält zusätzlich Pilze.'],
          ['pilze', 'Pilze: äußerer Bau der Hutpilze, Fortpflanzung durch Sporen, Bedeutung der Pilze', ['Hutpilze', 'Sporen'], ['bi-k9-lbw-pilze'], 'Vorsicht: Gym-Klasse-9-Wahlbereich; Niveau prüfen (LP: nur äußerer Bau Hutpilze).'],
          ['vergleich-samen-sporen', 'Samen- und Sporenpflanzen im Vergleich (Bau – Fortpflanzung – Bedeutung)', ['Vergleich', 'Sporenpflanzen'], NO, 'Kein Master.'],
        ],
      },
      {
        id: 'lb4',
        title: 'Mikroskopie, Zellen und einzellige Lebewesen',
        ustd: 15,
        rows: [
          ['mikroskop', 'Aufbau des Lichtmikroskops und mikroskopische Arbeitstechniken', ['Mikroskop', 'Okular', 'Objektiv'], ['bi-k6-lb5-mikroskop'], 'Master nennt auch Chloroplast/Vakuole.'],
          ['praeparieren-zeichnen', 'Präparieren und Mikroskopieren von Dauer- und Frischpräparaten, mikroskopische Zeichnungen', ['Präparat', 'Zeichnung'], NO, 'Kein Master.'],
          ['zelle', 'Zelle als Lebenseinheit: Zellbestandteile pflanzlicher und tierischer Zellen', ['Zelle', 'Zellkern', 'Zellwand'], ['bi-k6-lb5-zellen']],
          ['ernaehrung-zellteilung', 'Autotrophe und heterotrophe Ernährung, Zellteilung und Wachstum', ['autotroph', 'heterotroph', 'Zellteilung'], NO, 'Kein Master auf OS-Niveau.'],
          ['einzeller', 'Je ein Vertreter tierischer und pflanzlicher Einzeller (z. B. Pantoffeltierchen, Chlorella)', ['Einzeller', 'Pantoffeltierchen'], NO, 'Kein Master (bi-k6-lbw-pfuetze ist in Wahlbereich 2 vergeben).'],
          ['bakterien', 'Organismengruppe Bakterien: Lebensraum, Formen und Größen, Bau der Bakterienzelle', ['Bakterien', 'Bakterienzelle'], ['bi-k7-lb1-bakterien-bau'], 'Vorsicht: Master nutzt Begriffe wie Prokaryot (über den LP hinaus).'],
          ['bedeutung-einzeller', 'Bedeutung einzelliger Lebewesen: Nahrungsmittelherstellung, Nahrungsbeziehungen, Krankheitserreger', ['Hefe', 'Milchsäurebakterien', 'Krankheitserreger'], ['bi-k7-lbw-mikroben']],
        ],
      },
      {
        id: 'lb5',
        title: 'Wirbellose Tiere in ihren Lebensräumen',
        ustd: 12,
        rows: [
          ['artenreichtum', 'Einblick in den Artenreichtum wirbelloser Tiere', ['Wirbellose', 'Artenvielfalt'], ['bi-k6-lb2-wirbellose']],
          ['regenwurm', 'Regenwurm als Vertreter der Ringelwürmer: Körperbau, Fortbewegung, Ernährung, Fortpflanzung', ['Regenwurm', 'Ringelwürmer'], ['bi-k6-lb2-ringelwuermer'], 'Master nennt auch Blutegel.'],
          ['insekten-bau', 'Insekten: Körpergliederung, unvollständige und vollständige Verwandlung', ['Insekten', 'Verwandlung'], ['bi-k6-lb2-insekten'], 'Master nennt Chitin.'],
          ['insekten-vielfalt', 'Vielfalt und Bedeutung der Insekten (Differenzierung: Beinformen, Mundwerkzeuge)', ['Käfer', 'Mundwerkzeuge'], ['bi-k6-lb2-ordnungen']],
          ['bienenstaat', 'Bienenstaat', ['Honigbiene', 'Bienenstaat'], ['bi-k6-lb2-honigbiene'], 'Master nennt Schwänzeltanz (im LP nicht verlangt).'],
          ['insektenschutz', 'Zum Schutz und zur Bekämpfung von Insekten positionieren', ['Insektenschutz', 'Schadinsekten'], NO, 'Kein Master.'],
          ['parasiten', 'Körperbau und parasitäre Lebensweise: Außen- und Innenparasiten, Gesundheitsgefährdung', ['Parasit', 'Bandwurm', 'Zecke'], ['bi-k6-lb2-parasiten', 'bi-k6-lb2-rundwuermer']],
        ],
      },
      {
        id: 'lbw1',
        title: 'Wahlbereich 1: Bedeutung der Nutzpflanzen',
        rows: [
          ['betrachten-untersuchen', 'Betrachten und Untersuchen von Nutzpflanzen', ['Nutzpflanzen', 'Untersuchen'], NO, 'Kein Master.'],
          ['nutzung', 'Nutzung der Pflanzen durch den Menschen', ['Nutzung', 'Heilpflanzen'], ['bi-k6-lbw-heilen'], 'Teilabdeckung: Master behandelt Heilpflanzen.'],
        ],
      },
      {
        id: 'lbw2',
        title: 'Wahlbereich 2: Mikroorganismen',
        rows: [
          ['heuaufguss', 'Mannigfaltigkeit einzelliger Organismen: Heuaufguss, Mikroskopieren von Wasserproben und Waldböden, Zeichnen', ['Heuaufguss', 'Einzeller'], ['bi-k6-lbw-pfuetze']],
        ],
      },
      {
        id: 'lbw3',
        title: 'Wahlbereich 3: Beobachten und Untersuchen wirbelloser Tiere',
        rows: [
          ['formenvielfalt', 'Formenvielfalt und Schönheit weiterer Gruppen wirbelloser Tiere (Weichtiere, Spinnentiere, Krebstiere)', ['Weichtiere', 'Spinnentiere', 'Krebstiere'], ['bi-k6-lb2-spinnen', 'bi-k6-lb2-krebstiere', 'bi-k6-lbw-weichtiere']],
          ['verhaltensweisen', 'Typische Verhaltensweisen wirbelloser Tiere', ['Verhalten', 'Beutefang'], ['bi-k6-lbw-spinnen', 'bi-k6-lbw-schnecken']],
        ],
      },
    ],
  },
  {
    n: 7,
    areas: [
      {
        id: 'lb1',
        title: 'Bau und Funktion des menschlichen Körpers',
        ustd: 25,
        rows: [
          ['komplexitaetsebenen', 'Gewebe, Organ, Organsystem, Organismus (Mensch als vielzelliges Lebewesen)', ['Gewebe', 'Organ', 'Organsystem'], ['bi-k9-lb1-organisation'], 'Gym-Klasse 9 (Zelle/Gewebe/Organ); Niveau prüfen.'],
          ['geschlechtsorgane', 'Bau und Funktion der Geschlechtsorgane; Bedeutung von Sexualität und Fortpflanzung; Gesunderhaltung und Hygiene', ['Geschlechtsorgane', 'Fortpflanzung'], ['bi-k8-lb2-geschlechtsorgane', 'bi-k8-lb2-sexualitaet'], 'Gym-Klasse 8.'],
          ['menstruationszyklus', 'Menstruationszyklus', ['Zyklus', 'Eisprung'], ['bi-k8-lb2-zyklus'], 'Vorsicht: Hormonanteil des Masters geht über den LP hinaus.'],
          ['schwangerschaft-geburt', 'Schwangerschaft und Geburt', ['Schwangerschaft', 'Geburt'], ['bi-k8-lb2-schwangerschaft']],
          ['verhuetung', 'Möglichkeiten der Empfängnisverhütung', ['Verhütung', 'Empfängnis'], ['bi-k8-lb2-verantwortung'], 'Master enthält auch STI/Konsens.'],
          ['sti', 'Sexuell übertragbare Krankheiten: Hepatitis, AIDS', ['Hepatitis', 'AIDS', 'STI'], ['bi-k8-lb2-sti'], 'Syphilis/Tripper nur Differenzierung.'],
          ['vielfalt-praevention', 'Sexuelle und geschlechtliche Vielfalt; Prävention sexuellen Missbrauchs (Bemerkungen)', ['Vielfalt', 'Prävention'], ['bi-k8-lb2-vielfalt'], 'Sensibles Thema; LP-Bemerkung, Aufgabenwortlaut vor Aktivierung prüfen.'],
          ['individualentwicklung', 'Phasen der Individualentwicklung', ['Pubertät', 'Entwicklung'], ['bi-k8-lb2-entwicklung']],
          ['verhalten-lernen', 'Verhalten als Ergebnis von Angeborenem und Erworbenem, Nachahmung, Lernverhalten', ['Lernen', 'Nachahmung'], ['bi-k10-lbw-lernen'], 'Vorsicht: Gym-Klasse-10-Wahlbereich (Lernen und Gedächtnis); Niveau prüfen.'],
          ['naehrstoffe', 'Nährstoffgruppen und weitere Bestandteile der Nahrung, bewusste Ernährung', ['Nährstoffe', 'Ernährung'], ['bi-k7-lb3-naehrstoffe', 'bi-k7-lb3-ernaehrung']],
          ['essstoerungen', 'Ernährungsweisen und Essstörungen (Fett- und Magersucht, Bulimie; Bemerkung)', ['Essstörungen', 'Ernährungsformen'], ['bi-k7-lb3-ernaehrungsformen']],
          ['verdauung', 'Bau und Funktion der Verdauungsorgane, Verdauungsvorgänge und Resorption', ['Verdauung', 'Resorption'], ['bi-k7-lb3-organe']],
          ['enzyme', 'Begriffsverständnis Enzyme; SE Löslichkeit Stärke – Traubenzucker', ['Enzyme', 'Stärke'], NO, 'Master organe nennt Enzyme nur beiläufig und ist in „verdauung“ vergeben.'],
          ['atmungsorgane', 'Bau und Funktion der Atmungsorgane', ['Atmung', 'Lunge'], ['bi-k7-lb3-atmung', 'bi-k7-lb3-lunge']],
          ['gasaustausch', 'Gasaustausch in den Lungenbläschen', ['Lungenbläschen', 'Gasaustausch'], ['bi-k7-lb3-gasaustausch']],
          ['atmungsnachweis', 'SE: Nachweis der Abgabe von Kohlenstoffdioxid und Wasser', ['Kohlenstoffdioxid', 'Nachweis'], NO, 'Kein Master.'],
          ['rauchen', 'Schädlichkeit des Rauchens', ['Rauchen', 'Zigarettenrauch'], ['bi-k7-lb3-organe-schutz'], 'Master enthält auch Hautkrebs/Organspende (über den LP hinaus).'],
          ['herz-gefaesse', 'Bau und Funktionen von Herz und Blutgefäßen', ['Herz', 'Arterie', 'Vene'], ['bi-k7-lb2-herz', 'bi-k7-lb2-gefaesse']],
          ['kreislauf-gesundheit', 'Gefährdung und Gesunderhaltung des Kreislaufsystems', ['Risikofaktoren', 'Prävention'], ['bi-k7-lb2-kreislauf-gesundheit']],
          ['blut', 'Zusammensetzung und Funktionen des Blutes', ['Blut', 'Blutzellen'], ['bi-k7-lb2-blut']],
          ['blutgruppen', 'Blutgruppen, Blutübertragungen, Blutspende (Rhesusfaktor nur Differenzierung)', ['Blutgruppen', 'Blutspende'], NO, 'Master bi-k10-lb1-blutgruppen ist in Kl. 10 (Vererbung der Blutgruppen) vergeben.'],
          ['infektion', 'Infektion: Verlauf von Infektionskrankheiten, Vermeidung', ['Infektion', 'Hygiene'], ['bi-k7-lb1-hygiene']],
          ['immunisierung', 'Immunität und Immunisierung: Schutz- und Heilimpfung', ['Impfung', 'Immunität'], ['bi-k7-lb2-immun']],
        ],
      },
      {
        id: 'lbw1',
        title: 'Wahlbereich 1: Gesunderhaltung des Atmungssystems',
        rows: [
          ['lebensweise-atmung', 'Zusammenhang zwischen Lebensweise und Leistungsfähigkeit (Atemübungen, Atemfrequenz)', ['Atemfrequenz', 'Atemübungen'], ['bi-k7-lb3-atemmechanik'], 'Master enthält auch Zwerchfell/Brust-/Bauchatmung.'],
          ['luftschadstoffe', 'Schutzmaßnahmen vor Luftschadstoffen', ['Luftschadstoffe', 'Luftverschmutzung'], NO, 'Kein Master.'],
        ],
      },
      {
        id: 'lbw2',
        title: 'Wahlbereich 2: Gesunderhaltung von Herz und Kreislaufsystem',
        rows: [
          ['herz-kreislauf-vorbeugung', 'Vermeidung von Herz-Kreislauf-Erkrankungen: Risikofaktoren, Messen des Pulses, Vorbeugemaßnahmen', ['Puls', 'Risikofaktoren'], ['bi-k7-lb2-puls-blutdruck'], 'Blutdruck ist im LP nicht genannt.'],
        ],
      },
      {
        id: 'lbw3',
        title: 'Wahlbereich 3: Stärkung des Immunsystems',
        rows: [
          ['immunsystem-staerken', 'Vorbeugung vor Infektionskrankheiten: Lebensweise und Gesundheit, Stärkung der Körperabwehr', ['Immunsystem', 'Hygiene', 'Impfkalender'], NO, 'Kein Master (bi-k7-lb2-immun und bi-k7-lb1-hygiene sind in LB 1 vergeben).'],
        ],
      },
    ],
  },
  {
    n: 8,
    areas: [
      {
        id: 'lb1',
        title: 'Bau und Funktionen des menschlichen Körpers',
        ustd: 25,
        rows: [
          ['knochen', 'Stütz- und Bewegungssystem: Skelett, Knochen (Arten, Bau, Zusammensetzung)', ['Skelett', 'Knochen'], ['bi-k7-lb4-skelett']],
          ['gelenke', 'Gelenke (Arten, allgemeiner Bau, Funktionsmodell)', ['Gelenke', 'Gelenkarten'], ['bi-k7-lb4-gelenke']],
          ['muskulatur', 'Muskulatur (Mikroskopieren von Muskelzellen)', ['Muskeln', 'Sehnen'], ['bi-k7-lb4-muskeln']],
          ['zellatmung', 'Zellatmung als energieliefernder Vorgang (Wortgleichung, Bedingungen, Zellbestandteil)', ['Zellatmung', 'Energie'], ['bi-k9-lb1-zellatmung'], 'Vorsicht: Gym-Klasse 9; ATP/Dissimilation gehen über den LP hinaus (LP: Wortgleichung).'],
          ['haltung-belastung', 'Auswirkungen von Verhaltensweisen auf das Stütz- und Bewegungssystem: körperliche Betätigung, Über- und Fehlbelastung', ['Haltung', 'Belastung'], ['bi-k7-lb4-haltung']],
          ['erste-hilfe', 'Maßnahmen der Ersten Hilfe (Verstauchung, Prellung, Bruch, Zerrung)', ['Erste Hilfe', 'Bruch'], ['bi-k8-lbw-erste-hilfe']],
          ['haut', 'Haut als vielseitiges Organ: Bau und Funktion der äußeren Haut (SE Wasserabgabe)', ['Haut', 'Thermoregulation'], ['bi-k8-lb1-haut'], 'Master behandelt die Haut als Sinnesorgan (Tastsinn, Schmerz); Teilabdeckung.'],
          ['ausscheidung', 'Bedeutung der Ausscheidung: Ausscheidungsorgane, ausgeschiedene Stoffe, Gesunderhaltung', ['Niere', 'Harn', 'Ausscheidung'], ['bi-k7-lb3-haut-niere']],
          ['sinne-reize', 'Sinneszellen, Sinnesorgane, Sinne und Reize', ['Sinne', 'Reiz'], ['bi-k8-lb1-sinne']],
          ['auge', 'Auge: Bau und Funktionsweise (Ohr nur Differenzierung)', ['Auge', 'Linse', 'Netzhaut'], ['bi-k8-lb1-auge-ohr']],
          ['auge-anpassung', 'Anpassungen des Auges (SE), Sehfehler', ['Akkommodation', 'Adaptation', 'Sehfehler'], ['bi-k8-lb1-auge-akkommodation']],
          ['zentralnervensystem', 'Zentralnervensystem: Überblick Gehirn und Rückenmark', ['Gehirn', 'Rückenmark'], ['bi-k8-lb1-gehirn']],
          ['nervenzellen-reflex', 'Bau und Funktion von Nervenzellen; Reflexbogen und Reflexe', ['Nervenzelle', 'Reflexbogen'], ['bi-k8-lb1-nerv-reflex'], 'Vorsicht: Synapse geht über den LP hinaus.'],
          ['hormonsystem', 'Hormonsystem: Überblick Hormondrüsen, Regulationswirkung eines Hormons', ['Hormone', 'Hormondrüsen'], ['bi-k8-lb1-hormone']],
          ['blutzucker', 'Blutzuckerhormone, Ernährungsweise, Diabetes (Regelkreis nur Differenzierung)', ['Insulin', 'Diabetes'], ['bi-k8-lb1-blutzucker'], 'Vorsicht: Glucagon/Homöostase gehen über den LP hinaus.'],
          ['vegetatives-nervensystem', 'Vegetatives Nervensystem (Differenzierung)', ['vegetativ', 'Sympathikus'], ['bi-k8-lb1-vegetativ'], 'LP: nur Differenzierungshinweis.'],
          ['sucht', 'Nervensystem – Drogenmissbrauch, Suchtverhalten', ['Sucht', 'Drogen'], ['bi-k8-lb1-sucht']],
          ['stress', 'Auswirkungen von Stress, Stressbewältigung', ['Stress', 'Schlaf'], ['bi-k8-lb1-nerv-gesundheit']],
          ['ef-information', 'Erschließungsfeld (EF) Information: Signale senden und auf Signale reagieren', ['Erschließungsfeld', 'Information', 'Signal'], ['bi-k5-lb6-saeuger-sinne'], 'Gym-Klasse 5 (Sinne und Kommunikation); Teilabdeckung.'],
        ],
      },
      {
        id: 'lbw1',
        title: 'Wahlbereich 1: Gesunderhaltung der Haut',
        rows: [
          ['hautpflege', 'Möglichkeiten der Hautpflege: Lebensweise und Hautbeschaffenheit', ['Hautpflege', 'Haut'], NO, 'Kein Master.'],
        ],
      },
      {
        id: 'lbw2',
        title: 'Wahlbereich 2: Gesunderhaltung von Skelett und Muskulatur',
        rows: [
          ['fitness', 'Steigerung der körperlichen Leistungsfähigkeit: Ernährung, Bewegung, Fitness; Übungen zur Muskulaturstärkung', ['Fitness', 'Bewegung'], ['bi-k7-lbw-fitness']],
        ],
      },
      {
        id: 'lbw3',
        title: 'Wahlbereich 3: Bewältigen von Stress',
        rows: [
          ['stressabbau', 'Techniken zum Stressabbau vorstellen und üben', ['Stress', 'Entspannung'], ['bi-k8-lbw-stress']],
        ],
      },
    ],
  },
  {
    n: 9,
    areas: [
      {
        id: 'lb1',
        title: 'Grundlagen der Ökologie',
        ustd: 13,
        rows: [
          ['lebensraeume', 'Einblick in die Vielfalt der Lebensräume', ['Lebensraum', 'Ökosystem'], ['bi-k9-lb2-oekosystem']],
          ['oekosystem-wald', 'Ökosystem Wald: Schichten und Lebewesen', ['Wald', 'Stockwerke'], ['bi-k6-lb4-wald', 'bi-k6-lb4-nahrung'], 'Gym-Klasse 6.'],
          ['umweltfaktoren', 'Wechselwirkung abiotischer und biotischer Umweltfaktoren: Licht, jahreszeitliche Veränderungen, Toleranzbereich, Konkurrenz', ['Umweltfaktoren', 'Toleranz', 'Konkurrenz'], ['bi-k9-lb2-faktoren'], 'Master nennt auch Symbiose (nicht im LP).'],
          ['begriffe', 'Begriffsverständnis Art, Population, Ökosystem', ['Art', 'Population'], ['bi-k9-lb2-population'], 'Vorsicht: Tragfähigkeit/Nische gehen über den LP hinaus.'],
          ['nahrungsnetze', 'Nahrungsnetze, Nahrungspyramiden; Produzent, Konsument, Reduzent', ['Nahrungsnetz', 'Produzent', 'Konsument'], ['bi-k9-lb2-nahrungskette']],
          ['stoffkreislauf-energiefluss', 'Stoffkreislauf und Energiefluss', ['Stoffkreislauf', 'Energiefluss'], ['bi-k9-lb2-stoffkreis']],
          ['messen-umweltfaktoren', 'Experimentelles Ermitteln zweier abiotischer Umweltfaktoren und Protokollieren', ['Messen', 'Protokoll'], NO, 'Kein Master.'],
          ['eingriffe-wald', 'Zu Eingriffen des Menschen und deren Auswirkungen auf das Ökosystem Wald positionieren', ['Waldschutz', 'Nachhaltigkeit'], ['bi-k6-lb4-waldschutz'], 'Gym-Klasse 6.'],
          ['ef-wechselwirkungen', 'Erschließungsfeld (EF) Wechselwirkungen', ['Erschließungsfeld', 'Wechselwirkung'], NO, 'Methodisches Lernziel; kein Master.'],
        ],
      },
      {
        id: 'lb2',
        title: 'Grundlagen der Genetik',
        ustd: 12,
        rows: [
          ['chromosomen-dna', 'Zelluläre Grundlagen der Vererbung: Bau und Funktion von Chromosomen und DNA', ['Chromosom', 'DNA', 'Chromosomensatz'], ['bi-k10-lb1-dna']],
          ['zellteilung', 'Zellteilungsvorgänge Mitose und Meiose (Bedeutung, Chromosomensatz)', ['Mitose', 'Meiose'], ['bi-k10-lb1-mutation-meiose'], 'Master enthält auch Mutation (Teilabdeckung von „mutation-modifikation“).'],
          ['mutation-modifikation', 'Mutagene – Mutationen; Umweltfaktoren – Modifikationen; Vielfalt als Folge', ['Mutation', 'Modifikation'], NO, 'Master mutation-meiose ist in „zellteilung“ vergeben; Modifikationen fehlen im Master.'],
          ['zuechtung', 'Anwendung genetischer Kenntnisse: Züchtung', ['Züchtung', 'Auslese'], ['bi-k10-lb1-zuechtung'], 'Master enthält auch Gentechnik.'],
          ['genetische-krankheiten', 'Humangenetik: Erscheinungsbilder von zwei genetisch bedingten Krankheiten', ['Erbkrankheit', 'Trisomie', 'Bluterkrankheit'], ['bi-k10-lb1-erbkrankheiten']],
          ['humangenetik-vergleich', 'Vergleich genetisch bedingter Krankheiten mit Infektionskrankheiten', ['Humangenetik', 'Infektionskrankheit'], ['bi-k10-lb1-humangenetik'], 'Vorsicht: Stammbaumanalyse/Ethik gehen über den LP hinaus.'],
        ],
      },
      {
        id: 'lbw1',
        title: 'Wahlbereich 1: Lernen am Computer',
        rows: [
          ['software-genetik', 'Anwenden von Software bei der Bearbeitung genetischer Themen', ['Software', 'Genetik', 'Simulation'], NO, 'Kein Master.'],
        ],
      },
      {
        id: 'lbw2',
        title: 'Wahlbereich 2: Biologie in den Medien',
        rows: [
          ['medien', 'Darstellungen biologischer Themen in den Medien beurteilen', ['Medien', 'Bewerten'], NO, 'Kein Master.'],
        ],
      },
      {
        id: 'lbw3',
        title: 'Wahlbereich 3: Pflanzen und Tiere eines Ökosystems',
        rows: [
          ['oekosystem-pflanzen-tiere', 'Aufbau eines weiteren Ökosystems: charakteristische Pflanzen und Tiere', ['Ökosystem', 'Wiese'], ['bi-k9-lbw-wiese'], 'Teilabdeckung: Master behandelt die Wiese.'],
          ['einfache-nahrungsnetze', 'Einfache Nahrungsnetze im Ökosystem (Zeigerarten, Messen von Umweltfaktoren)', ['Nahrungsnetz', 'Zeigerarten'], NO, 'Kein Master (bi-k9-lb2-nahrungskette ist in LB 1 vergeben).'],
        ],
      },
    ],
  },
]

/** Klasse 10: nur Realschulbildungsgang. */
const GRADE_10: GradeDef = {
  n: 10,
  areas: [
    {
      id: 'lb1',
      title: 'Grundlagen der Genetik',
      ustd: 12,
      rows: [
        ['mendel', 'Leben und Wirken Mendels; 1. und 2. Mendelsche Regel (dominant-rezessiv, intermediär), Bedeutung der 3. Regel', ['Mendel', 'dominant', 'rezessiv'], ['bi-k10-lb1-mendel']],
        ['geschlecht', 'Vererbung des Geschlechts', ['Geschlecht', 'Chromosomen'], ['bi-k10-lb1-geschlecht']],
        ['blutgruppen', 'Vererbung der Blutgruppen', ['Blutgruppen', 'AB0'], ['bi-k10-lb1-blutgruppen'], 'Vorsicht: Rhesus/Allel-Notation prüfen (Rhesus im OS-LP nur Differenzierung, Kl. 7).'],
        ['gentechnik', 'Zu einem gentechnischen Verfahren positionieren', ['Gentechnik', 'Neukombination'], ['bi-k10-lbw-transgen'], 'Gym-Wahlbereich; Niveau prüfen.'],
        ['ef-genetik', 'Geeignete Erschließungsfelder (EF) auf Kenntnisse der Genetik anwenden', ['Erschließungsfeld', 'Genetik'], ['bi-k10-lb1-genetik'], 'Überblicks-Master; Teilabdeckung.'],
      ],
    },
    {
      id: 'lb2',
      title: 'Grundlagen der Evolution',
      ustd: 15,
      rows: [
        ['darwin-lamarck', 'Leistungen Charles Darwins; Vergleich mit den Vorstellungen eines anderen Wissenschaftlers (Lamarck)', ['Darwin', 'Lamarck'], ['bi-k10-lb2-evolutionstheorie']],
        ['belege', 'Belege zur Evolution: Fossilien, eine Übergangsform', ['Fossilien', 'Übergangsform'], ['bi-k10-lb2-evolutionsbelege']],
        ['evolutionsfaktoren', 'Zusammenwirken der Evolutionsfaktoren', ['Selektion', 'Mutation'], ['bi-k10-lb2-selektion', 'bi-k10-lb2-artenvielfalt']],
        ['spezialisierung-homologie', 'Vergleichendes Betrachten von Wirbeltieren: Spezialisierung – homologe Organe', ['Spezialisierung', 'Homologie'], ['bi-k10-lb2-spezialisierung']],
        ['rudimentaere-organe', 'Rückbildung – rudimentäre Organe', ['Rückbildung', 'rudimentär'], NO, 'Kein Master.'],
        ['hoeherentwicklung', 'Höherentwicklung (Progression)', ['Höherentwicklung', 'Progression'], ['bi-k10-lb2-progression']],
        ['wasser-land', 'Übergang Wasser – Land', ['Wasser', 'Land', 'Übergangsform'], NO, 'Kein Master.'],
        ['mensch-menschenaffe', 'Vergleich Mensch und Menschenaffe', ['Mensch', 'Menschenaffe'], ['bi-k10-lb3-menschenaffen']],
        ['entwicklungsetappen', 'Überblick über Entwicklungsetappen des Menschen (genetische Gemeinsamkeiten, Angepasstheit an das Klima)', ['Hominiden', 'Homo sapiens'], ['bi-k10-lb3-homininen', 'bi-k10-lb3-mensch'], 'Master nennt Australopithecus bis Neandertaler (Detailtiefe prüfen).'],
        ['kulturelle-evolution', 'Kulturelle Evolution: Sprache, Kulturen (Antirassismus als Gebot des Humanismus)', ['Kultur', 'Sprache', 'Antirassismus'], ['bi-k10-lb3-kultur']],
      ],
    },
    {
      id: 'lb3',
      title: 'Biologische Probleme der Globalisierung',
      ustd: 13,
      rows: [
        ['klimawandel', 'Folgen menschlicher Eingriffe in Ökosysteme: Folgen des Klimawandels (Kohlenstoffkreislauf)', ['Klimawandel', 'Kohlenstoffkreislauf'], ['bi-k9-lb2-klima']],
        ['eingriffe-oekosysteme', 'Weitere Eingriffe des Menschen in Ökosysteme beurteilen (Umweltschutz, Verhalten)', ['Umweltschutz', 'Eingriffe'], ['bi-k9-lb2-gewaesser-mensch'], 'Teilabdeckung: Master behandelt Gewässer (Eutrophierung, Abwasser).'],
        ['krankheiten-ausbreitung', 'Menschliches Verhalten und Ausbreitung von Krankheiten (Massentourismus, Seuchen, WHO)', ['Seuchen', 'Tourismus', 'WHO'], NO, 'Kein Master.'],
        ['berufsbilder', 'Einblick in Berufsbilder mit dem Grundlagenschwerpunkt Biologie', ['Berufe', 'Biologie'], NO, 'Kein Master.'],
        ['bestimmen-samenpflanzen', 'Arbeitstechnik: Bestimmen von Samenpflanzen (dichotome Bestimmungsschlüssel)', ['Bestimmen', 'Samenpflanzen'], ['bi-k9-lb1-bestimmung']],
        ['mikroskopieren-praeparate', 'Arbeitstechnik: Anfertigen von Frischpräparaten, Mikroskopieren und Zeichnen', ['Frischpräparat', 'Mikroskop'], NO, 'Kein Master.'],
        ['experimentieren-diagramme', 'Experimentieren und Protokollieren (digitale Messwerterfassung), Arbeit mit Diagrammen und Wertetabellen', ['Experiment', 'Diagramm'], NO, 'Kein Master.'],
      ],
    },
    {
      id: 'lbw1',
      title: 'Wahlbereich 1: Nachbilden von Fossilien',
      rows: [['fossilien-modelle', 'Fossilienmodelle herstellen (Abdruck, Versteinerung, Einschluss)', ['Fossilien', 'Modell'], NO, 'Kein Master.']],
    },
    {
      id: 'lbw2',
      title: 'Wahlbereich 2: Lernen am Computer I',
      rows: [['software-genetik', 'Anwenden von Software bei der Bearbeitung genetischer Themen', ['Software', 'Genetik'], NO, 'Kein Master.']],
    },
    {
      id: 'lbw3',
      title: 'Wahlbereich 3: Lernen am Computer II',
      rows: [['software-evolution', 'Anwenden von Software bei der Bearbeitung evolutionsbiologischer Themen', ['Software', 'Evolution'], NO, 'Kein Master.']],
    },
  ],
}

const prefixOf = (track: Track, n: number): string => `os-bio-${track}-k${n}`

function buildGrades(track: Track, defs: readonly GradeDef[]): BiologieGradeSpec[] {
  return defs.map((g) => ({
    id: `os-${track}-biologie-klasse-${g.n}`,
    gradeTitle: `Klasse ${g.n}`,
    areas: g.areas.map(
      (a): BiologieAreaSpec => ({
        id: a.id,
        title: a.title,
        ...(a.ustd !== undefined ? { ustd: a.ustd } : {}),
        topics: a.rows.map(([suffix, title, keywords]) => [`${prefixOf(track, g.n)}-${a.id}-${suffix}`, title, keywords] as const),
      }),
    ),
  }))
}

/** `bi-k5-lb2-fische` -> `biologie-klasse-5:bi-k5-lb2-fische` */
function qualifyMaster(masterId: string): string {
  const m = /^bi-k(\d+)-/.exec(masterId)
  if (!m) throw new Error(`Ungültige Master-ID: ${masterId}`)
  return qualifyRef(`biologie-klasse-${m[1]}`, masterId)
}

/** Ergänzungspool-Quellen (`biologie-erg:<id>`) je Platzhalter, Zuordnung laut docs/lehrplan-mapping/biologie-ergaenzung-katalog.md (Abschnitt C). */
const OS_ERG_SOURCES: Readonly<Record<string, readonly string[]>> = {
  "os-bio-hs-k5-lb2-ef-vielfalt-bau": ["biologie-erg:bio-erg-ef-vielfalt-bau-fische"],
  "os-bio-hs-k5-lb3-ef-angepasstheit": ["biologie-erg:bio-erg-ef-angepasstheit"],
  "os-bio-hs-k5-lb4-ef-fortpflanzung": ["biologie-erg:bio-erg-ef-fortpflanzung"],
  "os-bio-hs-k5-lb2-verhalten": ["biologie-erg:bio-erg-verhalten-fische"],
  "os-bio-hs-k5-lb3-verhalten": ["biologie-erg:bio-erg-verhalten-lurche"],
  "os-bio-hs-k5-lb2-gewaesserschutz": ["biologie-erg:bio-erg-gewaesserschutz-massnahmen"],
  "os-bio-hs-k5-lb3-bestimmen-lurche": ["biologie-erg:bio-erg-bestimmen-lurche-dichotom"],
  "os-bio-hs-k5-lb5-haltung": ["biologie-erg:bio-erg-artgerechte-haltung-kindchenschema"],
  "os-bio-hs-k6-lb5-insektenschutz": ["biologie-erg:bio-erg-insektenschutz-bekaempfung"],
  "os-bio-hs-k6-lb1-samen-frucht": ["biologie-erg:bio-erg-samen-frucht-nachweis-staerke-fett"],
  "os-bio-hs-k6-lb1-nutzung-bedeutung": ["biologie-erg:bio-erg-nutzung-samenpflanzen"],
  "os-bio-hs-k6-lb2-bluete-zerlegen": ["biologie-erg:bio-erg-bluete-zerlegen-lupe-zeichnen"],
  "os-bio-hs-k6-lb2-kultur-wildpflanzen": ["biologie-erg:bio-erg-kultur-wildpflanzen-familien"],
  "os-bio-hs-k6-lb3-vergleich-samen-sporen": ["biologie-erg:bio-erg-samen-sporenpflanzen-vergleich"],
  "os-bio-hs-k6-lbw1-betrachten-untersuchen": ["biologie-erg:bio-erg-nutzpflanzen-untersuchen"],
  "os-bio-hs-k6-lb4-ernaehrung-zellteilung": ["biologie-erg:bio-erg-ernaehrung-zellteilung-wachstum-os"],
  "os-bio-hs-k6-lb4-praeparieren-zeichnen": ["biologie-erg:bio-erg-mikroskopieren-dauer-frischpraeparate"],
  "os-bio-hs-k6-lb4-einzeller": ["biologie-erg:bio-erg-einzeller-lebensfunktionen"],
  "os-bio-hs-k9-lb2-mutation-modifikation": ["biologie-erg:bio-erg-mutation-modifikation-os"],
  "os-bio-hs-k9-lbw1-software-genetik": ["biologie-erg:bio-erg-software-genetik-k9"],
  "os-bio-hs-k5-lb1-einblick-biologie": ["biologie-erg:bio-erg-einblick-biologie-nutzen"],
  "os-bio-hs-k7-lb1-enzyme": ["biologie-erg:bio-erg-enzyme-os"],
  "os-bio-hs-k7-lb1-atmungsnachweis": ["biologie-erg:bio-erg-atmungsnachweis"],
  "os-bio-hs-k7-lb1-blutgruppen": ["biologie-erg:bio-erg-blutgruppen-blutspende"],
  "os-bio-hs-k7-lbw1-luftschadstoffe": ["biologie-erg:bio-erg-luftschadstoffe-schutz"],
  "os-bio-hs-k7-lbw3-immunsystem-staerken": ["biologie-erg:bio-erg-infektionsvorbeugung-koerperabwehr"],
  "os-bio-hs-k8-lbw1-hautpflege": ["biologie-erg:bio-erg-hautpflege"],
  "os-bio-hs-k9-lbw2-medien": ["biologie-erg:bio-erg-medien-beurteilen"],
  "os-bio-hs-k9-lb1-ef-wechselwirkungen": ["biologie-erg:bio-erg-ef-wechselwirkungen"],
  "os-bio-hs-k9-lb1-messen-umweltfaktoren": ["biologie-erg:bio-erg-umweltfaktoren-messen-protokollieren"],
  "os-bio-hs-k9-lbw3-einfache-nahrungsnetze": ["biologie-erg:bio-erg-nahrungsnetze-zeigerarten"],
  "os-bio-rs-k5-lb2-ef-vielfalt-bau": ["biologie-erg:bio-erg-ef-vielfalt-bau-fische"],
  "os-bio-rs-k5-lb3-ef-angepasstheit": ["biologie-erg:bio-erg-ef-angepasstheit"],
  "os-bio-rs-k5-lb4-ef-fortpflanzung": ["biologie-erg:bio-erg-ef-fortpflanzung"],
  "os-bio-rs-k5-lb2-verhalten": ["biologie-erg:bio-erg-verhalten-fische"],
  "os-bio-rs-k5-lb3-verhalten": ["biologie-erg:bio-erg-verhalten-lurche"],
  "os-bio-rs-k5-lb2-gewaesserschutz": ["biologie-erg:bio-erg-gewaesserschutz-massnahmen"],
  "os-bio-rs-k5-lb3-bestimmen-lurche": ["biologie-erg:bio-erg-bestimmen-lurche-dichotom"],
  "os-bio-rs-k5-lb5-haltung": ["biologie-erg:bio-erg-artgerechte-haltung-kindchenschema"],
  "os-bio-rs-k6-lb5-insektenschutz": ["biologie-erg:bio-erg-insektenschutz-bekaempfung"],
  "os-bio-rs-k6-lb1-samen-frucht": ["biologie-erg:bio-erg-samen-frucht-nachweis-staerke-fett"],
  "os-bio-rs-k6-lb1-nutzung-bedeutung": ["biologie-erg:bio-erg-nutzung-samenpflanzen"],
  "os-bio-rs-k6-lb2-bluete-zerlegen": ["biologie-erg:bio-erg-bluete-zerlegen-lupe-zeichnen"],
  "os-bio-rs-k6-lb2-kultur-wildpflanzen": ["biologie-erg:bio-erg-kultur-wildpflanzen-familien"],
  "os-bio-rs-k6-lb3-vergleich-samen-sporen": ["biologie-erg:bio-erg-samen-sporenpflanzen-vergleich"],
  "os-bio-rs-k6-lbw1-betrachten-untersuchen": ["biologie-erg:bio-erg-nutzpflanzen-untersuchen"],
  "os-bio-rs-k6-lb4-ernaehrung-zellteilung": ["biologie-erg:bio-erg-ernaehrung-zellteilung-wachstum-os"],
  "os-bio-rs-k6-lb4-praeparieren-zeichnen": ["biologie-erg:bio-erg-mikroskopieren-dauer-frischpraeparate"],
  "os-bio-rs-k6-lb4-einzeller": ["biologie-erg:bio-erg-einzeller-lebensfunktionen"],
  "os-bio-rs-k10-lb3-mikroskopieren-praeparate": ["biologie-erg:bio-erg-frischpraeparat-anfertigen-zeichnen"],
  "os-bio-rs-k9-lb2-mutation-modifikation": ["biologie-erg:bio-erg-mutation-modifikation-os"],
  "os-bio-rs-k9-lbw1-software-genetik": ["biologie-erg:bio-erg-software-genetik-k9"],
  "os-bio-rs-k10-lbw2-software-genetik": ["biologie-erg:bio-erg-software-genetik-k10"],
  "os-bio-rs-k5-lb1-einblick-biologie": ["biologie-erg:bio-erg-einblick-biologie-nutzen"],
  "os-bio-rs-k7-lb1-enzyme": ["biologie-erg:bio-erg-enzyme-os"],
  "os-bio-rs-k7-lb1-atmungsnachweis": ["biologie-erg:bio-erg-atmungsnachweis"],
  "os-bio-rs-k7-lb1-blutgruppen": ["biologie-erg:bio-erg-blutgruppen-blutspende"],
  "os-bio-rs-k7-lbw1-luftschadstoffe": ["biologie-erg:bio-erg-luftschadstoffe-schutz"],
  "os-bio-rs-k7-lbw3-immunsystem-staerken": ["biologie-erg:bio-erg-infektionsvorbeugung-koerperabwehr"],
  "os-bio-rs-k8-lbw1-hautpflege": ["biologie-erg:bio-erg-hautpflege"],
  "os-bio-rs-k10-lb3-krankheiten-ausbreitung": ["biologie-erg:bio-erg-krankheiten-ausbreitung-tourismus"],
  "os-bio-rs-k10-lb3-berufsbilder": ["biologie-erg:bio-erg-berufsbilder-biologie"],
  "os-bio-rs-k9-lbw2-medien": ["biologie-erg:bio-erg-medien-beurteilen"],
  "os-bio-rs-k9-lb1-ef-wechselwirkungen": ["biologie-erg:bio-erg-ef-wechselwirkungen"],
  "os-bio-rs-k9-lb1-messen-umweltfaktoren": ["biologie-erg:bio-erg-umweltfaktoren-messen-protokollieren"],
  "os-bio-rs-k9-lbw3-einfache-nahrungsnetze": ["biologie-erg:bio-erg-nahrungsnetze-zeigerarten"],
  "os-bio-rs-k10-lb2-rudimentaere-organe": ["biologie-erg:bio-erg-rudimentaere-organe"],
  "os-bio-rs-k10-lb2-wasser-land": ["biologie-erg:bio-erg-uebergang-wasser-land"],
  "os-bio-rs-k10-lbw1-fossilien-modelle": ["biologie-erg:bio-erg-fossilien-modelle"],
  "os-bio-rs-k10-lb3-experimentieren-diagramme": ["biologie-erg:bio-erg-experimentieren-diagramme-os"],
  "os-bio-rs-k10-lbw3-software-evolution": ["biologie-erg:bio-erg-software-evolution"],
}

function buildMappings(track: Track, defs: readonly GradeDef[]): BiologieMappingTable {
  const out: Record<string, PackTopicMapping> = {}
  for (const g of defs) {
    for (const a of g.areas) {
      for (const [suffix, , , masters, note] of a.rows) {
        const topicId = `${prefixOf(track, g.n)}-${a.id}-${suffix}`
        out[topicId] = {
          sources: [...masters.map(qualifyMaster), ...(OS_ERG_SOURCES[topicId] ?? [])],
          ...(note ? { note } : {}),
        }
      }
    }
  }
  return out
}

/** oberschule-sachsen-hs-biologie (Klassen 5-9) */
export const OS_HS_BIOLOGIE_GRADES: readonly BiologieGradeSpec[] = buildGrades('hs', GRADES_5_TO_9)
export const OS_HS_BIOLOGIE_MAPPINGS: BiologieMappingTable = buildMappings('hs', GRADES_5_TO_9)

/** oberschule-sachsen-rs-biologie (Klassen 5-10) */
export const OS_RS_BIOLOGIE_GRADES: readonly BiologieGradeSpec[] = buildGrades('rs', [...GRADES_5_TO_9, GRADE_10])
export const OS_RS_BIOLOGIE_MAPPINGS: BiologieMappingTable = buildMappings('rs', [...GRADES_5_TO_9, GRADE_10])
