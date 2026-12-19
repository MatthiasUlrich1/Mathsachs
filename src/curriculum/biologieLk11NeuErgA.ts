/**
 * Biologie Jahrgangsstufe 11 Leistungskurs (Gymnasium Sachsen), Lernbereich 1, Ergänzung A:
 * Zellen, Organellen, Pflanzengewebe, Procyte. Weitere LK-Themen in `biologieLk11NeuErgA2.ts` bis `A5.ts`.
 *  - `<parentId>__neu` = Prüfkopie mit NEUEN Aufgaben (freigegebene Themen bleiben unberührt).
 *  - eigene ID = bisher leeres Thema, hier komplett neu gebaut.
 *
 * Schwerpunkte (Abgrenzung zum Grundkurs `bi-gk11-*` und zu überschneidenden LK-Themen):
 *  - zellen: Zellgröße und Skalierung (Oberfläche-Volumen), Zelltypen, Zelltheorie, Maßstab.
 *  - organellen: Zellfraktionierung, Zellwand-Bau, Stoffwechselorte, semiautonome Organellen.
 *  - gewebe: PFLANZLICHE Gewebe (Meristeme, Dauergewebe, Kambium, Sprossquerschnitt).
 *  - procyte: Bau der Bakterienzelle, Endosymbiontentheorie, Wachstum (Generationszeit, Wachstumskurve).
 *
 * Aufbau: je Thema eine Liste fester, einzeln formulierter Aufgaben. `key` = Identität; Teil vor `~` = Fakt-Gruppe.
 * Zahlen, die nicht sicher sind, stehen als „in dieser Aufgabe gegeben“ oder „etwa“.
 * Bilder: vorhandene Commons-Dateien, Quellen in `public/anatomy/ATTRIBUTION.md`.
 */
import type { Topic } from './types'
import type { AnatomyAsset, AnatomySlotDef } from './anatomyAssets'
import { LEAF_CROSS_SECTION_ASSET } from './anatomyAssetsK6'
import { cdSamplesFromFunction } from './curveDrawTaskHelpers'
import { bank, gen, pts } from './biologieGk11NeuErgA'

// ═══ Bilder (vorhandene Dateien) ═════════════════════════════════════════════

const cellSlot = (id: string, label: string, x: number, y: number, targetX: number, targetY: number): AnatomySlotDef => ({
  id,
  x,
  y,
  targetX,
  targetY,
  label,
  functionDe: label,
  wissen: label,
  concept: `bio:lk11:ergA:bild:${id}`,
})

/** Pflanzenzelle mit Nummern 1 bis 7 (domdomegg, CC BY 4.0). */
export const LK_PLANT_CELL_ASSET: AnatomyAsset = {
  id: 'plant-cell-numbers',
  imageSrc: '/anatomy/zelle-pflanze-nummern.svg',
  imageAlt: 'Schema einer Pflanzenzelle mit den Nummern 1 bis 7 an Linien zu den Zellbestandteilen',
  attribution:
    'domdomegg: „Simple diagram of plant cell (numbers)“. Wikimedia Commons, CC BY 4.0 — https://creativecommons.org/licenses/by/4.0/ · https://commons.wikimedia.org/wiki/File:Simple_diagram_of_plant_cell_(numbers).svg (Datei unverändert; Drop-Felder nur UI-Overlay)',
  drawLeaders: false,
  fachwissenQuelle: 'Wikipedia: Pflanzenzelle',
  fachwissenUrl: 'https://de.wikipedia.org/wiki/Pflanzenzelle',
  distractors: [],
  slots: [
    cellSlot('zellplasma', 'Zellplasma', 11, 31.9, 32.4, 31.9),
    cellSlot('zellkern', 'Zellkern', 11, 38.9, 39.6, 38.9),
    cellSlot('zellmembran', 'Zellmembran', 11, 45.9, 26.3, 45.9),
    cellSlot('zellwand', 'Zellwand', 11, 52.9, 24.7, 52.9),
    cellSlot('mitochondrium', 'Mitochondrium', 11, 63.3, 46.0, 63.3),
    cellSlot('vakuole', 'Vakuole', 11, 70.3, 59.9, 70.3),
    cellSlot('chloroplast', 'Chloroplast', 11, 77.3, 32.6, 77.3),
  ],
}

/** Tierzelle mit Nummern 1 bis 4 (domdomegg, CC BY 4.0). */
export const LK_ANIMAL_CELL_ASSET: AnatomyAsset = {
  id: 'animal-cell-numbers',
  imageSrc: '/anatomy/zelle-tier-nummern.svg',
  imageAlt: 'Schema einer Tierzelle mit den Nummern 1 bis 4 an Linien zu den Zellbestandteilen',
  attribution:
    'domdomegg: „Simple diagram of animal cell (numbers)“. Wikimedia Commons, CC BY 4.0 — https://creativecommons.org/licenses/by/4.0/ · https://commons.wikimedia.org/wiki/File:Simple_diagram_of_animal_cell_(numbers).svg (Datei unverändert; Drop-Felder nur UI-Overlay)',
  drawLeaders: false,
  fachwissenQuelle: 'Wikipedia: Tierzelle',
  fachwissenUrl: 'https://de.wikipedia.org/wiki/Tierzelle',
  distractors: [],
  slots: [
    cellSlot('zellplasma', 'Zellplasma', 7, 31.6, 27.9, 31.6),
    cellSlot('zellkern', 'Zellkern', 7, 38.8, 37.7, 38.8),
    cellSlot('zellmembran', 'Zellmembran', 7, 45.9, 13.8, 45.9),
    cellSlot('mitochondrium', 'Mitochondrium', 7, 63.7, 44.7, 63.7),
  ],
}

/** Bakterium (Stäbchen mit Kapsel), Nummern 1,3,5,8,9,10,11 (domdomegg, CC BY 4.0). */
export const LK_BACTERIUM_ASSET: AnatomyAsset = {
  id: 'bacterium-numbers',
  imageSrc: '/anatomy/bacterium-numbers.svg',
  imageAlt: 'Vereinfachte Bakterienzelle im Längsschnitt, Bauteile mit den Nummern 1, 3, 5, 8, 9, 10 und 11 markiert',
  attribution:
    'domdomegg: „Simple diagram of bacterium (numbers)“. Wikimedia Commons, CC BY 4.0 — https://creativecommons.org/licenses/by/4.0/ · https://commons.wikimedia.org/wiki/File:Simple_diagram_of_bacterium_(numbers).svg (Datei unverändert, Drop-Felder nur UI-Overlay)',
  drawLeaders: false,
  fachwissenQuelle: 'Wikipedia: Bakterien',
  fachwissenUrl: 'https://de.wikipedia.org/wiki/Bakterien',
  distractors: [],
  slots: [
    cellSlot('plasma', 'Zellplasma', 16, 30.5, 45.3, 30.3),
    cellSlot('membran', 'Zellmembran', 16, 36.9, 36.2, 36.6),
    cellSlot('wand', 'Zellwand', 16, 43.3, 34.4, 43.3),
    cellSlot('kapsel', 'Kapsel', 16, 49.6, 30.9, 49.4),
    cellSlot('nucleoid', 'Nucleoid', 16, 62.4, 63.8, 62.2),
    cellSlot('plasmid', 'Plasmid', 16, 68.8, 50.3, 68.8),
    cellSlot('geissel', 'Geißel', 16, 87.9, 60.9, 87.9),
  ],
}

// ═══ Zellen (bi-lk11-lb1-zellen__neu) ════════════════════════════════════════
// Schwerpunkt: Zellgröße, Skalierung, Zelltypen, Zelltheorie, Maßstab.

const zl = bank('lk-zellen', 'Wikipedia: Zelle (Biologie)', 'https://de.wikipedia.org/wiki/Zelle_(Biologie)')

const ZELLEN = gen(
  zl.calc(
    'ov-kugel',
    'Eine kugelförmige Modellzelle hat einen Radius von 10 µm. Berechne das Verhältnis ihrer Oberfläche zu ihrem Volumen in µm⁻¹ (Oberfläche 4π·r², Volumen 4/3·π·r³).',
    0.3,
    'µm⁻¹',
    'O : V = 3 : r = 3 : 10 µm = 0,3 µm⁻¹',
    'Beim Teilen kürzt sich π heraus: 4π·r² geteilt durch 4/3·π·r³ ergibt 3/r. Mit r = 10 µm folgt 3 : 10.',
    'Das Verhältnis von Oberfläche zu Volumen sinkt mit wachsendem Radius. Es bestimmt, wie gut eine Zelle über ihre Membran versorgt werden kann.',
  ),
  zl.calc(
    'ov-faktor',
    'Eine würfelförmige Zelle A hat 4 µm Kantenlänge, Zelle B hat 12 µm. Um welchen Faktor ist das Verhältnis Oberfläche : Volumen bei Zelle A größer als bei Zelle B?',
    3,
    '',
    'O : V = 6/a; Zelle A: 1,5 µm⁻¹, Zelle B: 0,5 µm⁻¹; Faktor 3',
    'Für einen Würfel gilt O : V = 6a² : a³ = 6/a. Man berechnet beide Werte und teilt sie durcheinander.',
    'Kleine Körper haben im Verhältnis zu ihrem Volumen mehr Oberfläche als große. Das gilt für Würfel ebenso wie für Kugeln.',
  ),
  zl.calc(
    'massstab-balken',
    'Auf einer elektronenmikroskopischen Aufnahme entspricht der Maßstabsbalken von 2,0 cm einer Länge von 1,0 µm. Ein Mitochondrium misst auf dem Bild 5,5 cm. Wie lang ist es in Wirklichkeit in µm?',
    2.75,
    'µm',
    '5,5 cm : 2,0 cm = 2,75; 2,75 · 1,0 µm = 2,75 µm',
    'Der Maßstabsbalken liefert den Umrechnungsfaktor. Man teilt die gemessene Bildlänge durch die Länge des Balkens und multipliziert mit dem Wert des Balkens.',
    'Bei veröffentlichten Aufnahmen ist meist ein Maßstabsbalken eingezeichnet, weil sich die Vergrößerung beim Verkleinern oder Drucken ändert. Man misst im Bild und rechnet mit dem Balken um.',
  ),
  zl.mc(
    'acetabularia',
    'Bei der Schirmalge Acetabularia kann ein Zellstück ohne Zellkern nach dem Abschneiden des Hutes einmal einen neuen Hut bilden, danach aber nicht mehr. Welche Schlussfolgerung ist zulässig?',
    'Der Zellkern steuert die Strukturbildung langfristig; im Plasma vorhandene Botenstoffe reichen nur für eine begrenzte Zeit.',
    [
      'Der Zellkern ist für die Hutbildung nicht nötig, weil schon ein Hut gebildet wird.',
      'Das Zellplasma bildet dauerhaft alle Botenstoffe selbst und benötigt den Kern nur zur Teilung.',
      'Die Hutbildung ist unabhängig von Erbinformation und richtet sich allein nach dem Licht.',
    ],
    'Die einmalige Regeneration beruht auf Botenstoffen, die vor dem Eingriff gebildet wurden. Weitere Regeneration gelingt erst, wenn wieder ein Kern vorhanden ist.',
    'Acetabularia ist eine einzellige Alge, die mehrere Zentimeter groß wird. Sie eignet sich deshalb für Versuche, bei denen Teilstücke einer einzigen Zelle verglichen werden.',
  ),
  zl.classify(
    'kernzahl',
    'Wie viele Zellkerne besitzt die ausgereifte Zelle? Ordne zu.',
    ['Kernlos', 'Einkernig', 'Mehrkernig'],
    [
      ['Reifer Erythrocyt des Menschen', 0],
      ['Siebröhrenglied einer Blütenpflanze', 0],
      ['Nervenzelle', 1],
      ['Schließzelle', 1],
      ['Skelettmuskelfaser', 2],
      ['Osteoklast (knochenabbauende Zelle)', 2],
    ],
    'Erythrocyten und Siebröhrenglieder verlieren bei der Reifung den Kern. Muskelfasern und Osteoklasten entstehen durch Verschmelzung vieler Zellen und besitzen viele Kerne.',
    'Die Zahl der Zellkerne passt oft zur Aufgabe der Zelle. Nicht jede Zelle eines Organismus hat genau einen Kern.',
  ),
  zl.match(
    'groesse-zellen',
    'Welche Größenangabe passt zu welcher Zelle? Ordne zu. Eine Angabe passt zu keiner.',
    ['Bakterium Escherichia coli', 'Erythrocyt des Menschen', 'Menschliche Eizelle', 'Motoneuron des Menschen'],
    [
      'Etwa 2 µm lang',
      'Etwa 7 µm im Durchmesser',
      'Etwa 0,1 mm im Durchmesser',
      'Mit Fortsatz über 1 m lang',
    ],
    'Etwa 1 nm im Durchmesser',
    'Die Größen von Zellen unterscheiden sich um mehrere Zehnerpotenzen. Die Eizelle ist die größte Zelle im menschlichen Körper, die ohne Hilfsmittel eben noch sichtbar ist.',
    'Die Zellgröße hängt von der Aufgabe und von der Versorgung über die Zellmembran ab. Das Lichtmikroskop ist nötig, um die meisten Zellen zu sehen.',
  ),
  zl.cause(
    'bau-folge',
    'Welche Folge ergibt sich aus der Eigenschaft der Zelle? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Mikrovilli an der Oberfläche einer Darmepithelzelle', 'Größere Membranfläche für die Aufnahme von Nährstoffen'],
      ['Eine Zelle verdoppelt alle ihre Kantenlängen', 'Die Oberfläche wächst auf das Vierfache, das Volumen auf das Achtfache'],
      ['Sehr langer Fortsatz einer Nervenzelle', 'Stofftransport entlang von Mikrotubuli mit Motorproteinen'],
    ],
    ['Die Zelle verliert die Gene, die sie nicht braucht'],
    'Die Gestalt der Zelle hängt mit der Versorgung und der Aufgabe zusammen. Vergrößert sich eine Zelle, wächst das Volumen schneller als die Oberfläche.',
    'Zellen sind meist klein, damit Stoffe schnell durch das Zellplasma gelangen. Lange Zellen lösen das Transportproblem durch aktiven Transport.',
    { left: 'Eigenschaft', right: 'Folge' },
  ),
  zl.text(
    'virchow',
    'Von welchem Arzt stammt der Satz „omnis cellula e cellula“ (jede Zelle stammt von einer Zelle ab), der die Zelltheorie ergänzte? Nenne den Nachnamen.',
    ['Virchow', 'Rudolf Virchow'],
    'Rudolf Virchow',
    'Der Satz wendet sich gegen die Vorstellung, Zellen könnten spontan aus unbelebter Substanz entstehen.',
    'Die Zelltheorie besteht aus mehreren Aussagen, die verschiedene Forscher im 19. Jahrhundert ergänzten. Zuletzt wurde der Ursprung neuer Zellen geklärt.',
  ),
  zl.text(
    'hooke',
    'Welcher englische Forscher beschrieb 1665 beim Mikroskopieren von Kork kleine Kammern und prägte dafür den Begriff „Zelle“? Nenne den Nachnamen.',
    ['Hooke', 'Robert Hooke'],
    'Robert Hooke',
    'Er sah die leeren Zellwände abgestorbener Korkzellen und verglich sie mit Klosterzellen.',
    'Die Entdeckung der Zelle ist eng an die Erfindung des Mikroskops geknüpft. Die ersten Beobachtungen betrafen nur die Wände toter Zellen.',
  ),
  zl.multi(
    'zelle-system',
    'Welche Aussagen beschreiben die Zelle als offenes System im Fließgleichgewicht? Wähle alle zutreffenden aus.',
    [
      'Die Zelle tauscht Stoffe und Energie mit ihrer Umgebung aus.',
      'Konzentrationen im Zellinneren bleiben trotz ständigem Stoffumsatz weitgehend konstant.',
      'Der Aufbau geordneter Strukturen verbraucht Energie, die aus Stoffwechselvorgängen stammt.',
    ],
    [
      'Die Zelle ist von der Umgebung vollständig abgeschlossen und tauscht nichts aus.',
      'Im Gleichgewichtszustand kommt der Stoffwechsel der Zelle zum Stillstand.',
      'Die Zelle benötigt Energie nur für die Zellteilung.',
    ],
    'Lebende Zellen sind offene Systeme: Stoffe fließen ständig ein und aus, ihr Zustand bleibt dennoch ähnlich. Käme der Stoffwechsel zum Stillstand, wäre die Zelle tot.',
    'Das Fließgleichgewicht unterscheidet sich vom chemischen Gleichgewicht, bei dem kein Umsatz mehr stattfindet. Zellen halten es durch Regelung des Stoffwechsels aufrecht.',
  ),
  zl.sort(
    'groesse-sort',
    'Ordne die Strukturen nach ihrer Größe, von der kleinsten zur größten.',
    ['Ribosom', 'Grippevirus', 'Bakterienzelle', 'Erythrocyt', 'Menschliche Eizelle'],
    'Ribosomen messen etwa 20 bis 30 Nanometer, Viren etwa 100 Nanometer, Bakterien einige Mikrometer, Erythrocyten rund 7 Mikrometer und die Eizelle etwa 0,1 Millimeter.',
    'Die Größenordnungen reichen von Nanometern bis Millimetern. Welches Mikroskop nötig ist, hängt von der Größe der Struktur ab.',
  ),
  zl.img(
    'dna-orte-pflanze',
    'In der Pflanzenzelle liegt DNA nicht nur an einem Ort. Beschrifte die drei Strukturen, in denen DNA vorkommt. Zwei Bezeichnungen passen nicht.',
    LK_PLANT_CELL_ASSET,
    ['zellkern', 'mitochondrium', 'chloroplast'],
    ['Vakuole', 'Zellwand'],
    'Neben dem Zellkern besitzen zwei weitere Organellen eigene ringförmige DNA. Vakuole und Zellwand tragen keine Erbinformation.',
    'Die Hauptmenge der Erbinformation liegt in den Chromosomen des Zellkerns. Zwei Organellen mit Doppelmembran besitzen zusätzlich ein kleines eigenes Erbgut.',
    'Ziehe die Bezeichnungen in die Felder. Zwei Bezeichnungen passen nicht.',
  ),
  zl.cloze(
    'zelle-einheit',
    'Ergänze die Aussagen der Zelltheorie.',
    'Alle Lebewesen bestehen aus einer oder mehreren ___. Neue Zellen gehen nur aus bereits ___ Zellen hervor.',
    [['Zellen'], ['vorhandenen', 'lebenden', 'bestehenden']],
    'Die Zelle ist die Grundeinheit des Lebens, und neue Zellen entstehen durch Teilung.',
    'Die Zelltheorie fasst zusammen, was alle Lebewesen verbindet. Sie gilt für Bakterien ebenso wie für Pflanzen und Tiere.',
  ),
  zl.classify(
    'zellart-merkmal',
    'Zu welcher Zellart passt das Merkmal besonders gut? Ordne zu.',
    ['Herzmuskelzelle', 'Drüsenzelle', 'Palisadenzelle'],
    [
      ['Dichter Besatz mit Mitochondrien', 0],
      ['Regelmäßig angeordnete Aktin- und Myosinfilamente', 0],
      ['Ausgedehntes raues ER und Golgi-Apparat', 1],
      ['Viele Sekretvesikel nahe der Zellmembran', 1],
      ['Viele Chloroplasten entlang der Zellwand', 2],
      ['Zellwand aus Cellulose und große Zellsaftvakuole', 2],
    ],
    'Die Ausstattung einer Zelle mit Organellen spiegelt ihre Aufgabe wider. Energiebedarf, Sekretion und Fotosynthese erfordern jeweils andere Strukturen.',
    'Spezialisierte Zellen besitzen alle dieselben Gene, nutzen aber unterschiedliche. Dadurch entstehen charakteristische Mengen und Formen von Organellen.',
  ),
  zl.mc(
    'erythrocyt-kernlos',
    'Reife Erythrocyten des Menschen besitzen keinen Zellkern und keine Mitochondrien. Was folgt daraus?',
    'Sie bilden keine neuen Proteine mehr und gewinnen ATP nur durch Glykolyse.',
    [
      'Sie teilen sich besonders häufig, um ihre Zahl im Blut zu erhalten.',
      'Sie beziehen ATP aus den Mitochondrien benachbarter Blutzellen.',
      'Sie speichern ihre Erbinformation außerhalb des Kerns in der Zellmembran.',
    ],
    'Ohne Kern und Ribosomen fehlt die Grundlage für die Proteinneubildung. Ohne Mitochondrien ist nur der Abbau von Glucose im Zellplasma möglich.',
    'Der Verzicht auf Organellen schafft Platz für den roten Blutfarbstoff. Den Nachschub liefern Stammzellen im roten Knochenmark.',
  ),
  zl.curve(
    'ov-kurve',
    'Mit wachsendem Radius ändert sich das Verhältnis von Oberfläche zu Volumen einer Kugel. Es beträgt 3 geteilt durch den Radius.',
    {
      question:
        'Zeichne das Verhältnis von Oberfläche zu Volumen einer kugelförmigen Zelle in Abhängigkeit vom Radius (Oberfläche : Volumen = 3 : r).',
      xAxis: { min: 0, max: 10, step: 1, label: 'Radius r in µm' },
      yAxis: { min: 0, max: 3, step: 0.5, label: 'O : V in 1/µm' },
      domain: [1, 10],
      target: { type: 'samples', points: cdSamplesFromFunction((r) => 3 / r, 1, 10, 37) },
      solution: 'Bei r = 1 µm beträgt O : V = 3, bei r = 3 µm gleich 1, bei r = 10 µm gleich 0,3; die Kurve fällt immer flacher.',
      explanation: 'Die Funktion 3/r nimmt zunächst steil, dann immer langsamer ab. Große Zellen haben pro Volumen wenig Membranfläche.',
    },
  ),
)

// ═══ Zellorganellen und Kompartimente (bi-lk11-lb1-organellen) ═══════════════
// Schwerpunkt: Zellfraktionierung, Zellwand, Stoffwechselorte, semiautonome Organellen.

const og = bank('lk-organellen', 'Wikipedia: Zellorganell', 'https://de.wikipedia.org/wiki/Zellorganell')

const ORGANELLEN = gen(
  og.sort(
    'frakt-folge',
    'Bei der Differentialzentrifugation eines Zellhomogenats wird mit steigender Zentrifugalkraft nacheinander sedimentiert. Ordne die Fraktionen in der Reihenfolge, in der sie sich absetzen.',
    ['Zellkerne und Zelltrümmer', 'Mitochondrien', 'Mikrosomen (ER-Fragmente)', 'Ribosomen', 'Lösliche Bestandteile im Überstand'],
    'Zuerst setzen sich die schweren Bestandteile ab, später die leichten. Die löslichen Stoffe bleiben im Überstand und sedimentieren gar nicht.',
    'Bei der Zellfraktionierung wird das Gewebe zerkleinert und dann bei steigender Drehzahl zentrifugiert. Schwere und große Partikel setzen sich bei geringerer Kraft ab als kleine.',
  ),
  og.mc(
    'frakt-versuch',
    'Isolierte Mitochondrien verbrauchen nach Zugabe von Pyruvat Sauerstoff, nach Zugabe von Glucose aber kaum. Welche Schlussfolgerung ist zulässig?',
    'Der Glucoseabbau zu Pyruvat läuft außerhalb der Mitochondrien ab.',
    [
      'Mitochondrien verwerten nur Glucose und nehmen kein Pyruvat auf.',
      'Mitochondrien benötigen für den Sauerstoffverbrauch immer Licht.',
      'Pyruvat entsteht erst in den Mitochondrien aus Sauerstoff.',
    ],
    'Die Mitochondrien setzen mit Sauerstoff nur das um, was sie aufnehmen können. Glucose wird zuvor im Zellplasma verarbeitet.',
    'Mit isolierten Organellen lassen sich Stoffwechselschritte einzelnen Zellräumen zuordnen. Man misst dazu die Aufnahme oder Abgabe bestimmter Stoffe.',
  ),
  og.img(
    'funktion-bild',
    'Das Schema zeigt eine Pflanzenzelle. Beschrifte die Struktur, die die Erbinformation enthält, die Struktur, die Wasser und gelöste Stoffe speichert, und die Hülle, die Form und Schutz gibt. Zwei Bezeichnungen passen nicht.',
    LK_PLANT_CELL_ASSET,
    ['zellkern', 'zellwand', 'vakuole'],
    ['Chloroplast', 'Mitochondrium'],
    'Der Zellkern enthält die Chromosomen, die Vakuole ist mit Zellsaft gefüllt, und die Zellwand umgibt die Zelle als feste Hülle außerhalb der Membran.',
    'Pflanzenzellen besitzen Bestandteile, die der Tierzelle fehlen. Dazu gehören die Hülle aus Cellulose und die große Zentralvakuole.',
    'Ziehe die Bezeichnungen in die Felder. Zwei Bezeichnungen passen nicht.',
  ),
  og.classify(
    'ablauf-ort',
    'Wo läuft der Vorgang in einer pflanzlichen Zelle ab? Ordne zu.',
    ['Zellplasma', 'Mitochondrium', 'Chloroplast'],
    [
      ['Glykolyse', 0],
      ['Proteinbiosynthese an freien Ribosomen', 0],
      ['Citratzyklus in der Matrix', 1],
      ['Atmungskette an der inneren Membran', 1],
      ['Calvin-Zyklus im Stroma', 2],
      ['Lichtreaktion an den Thylakoiden', 2],
    ],
    'Die Teilschritte des Stoffwechsels sind auf Räume verteilt. Dadurch können gegensätzliche Reaktionen gleichzeitig und ohne Störung ablaufen.',
    'Enzyme sind in der Zelle nicht gleichmäßig verteilt, sondern in Kompartimenten konzentriert. Das Milieu der Räume unterscheidet sich im pH-Wert und in der Ionenzusammensetzung.',
  ),
  og.match(
    'zellwand-teile',
    'Welche Aussage passt zu welchem Bestandteil der Pflanzenzellwand? Ordne zu. Eine Aussage passt zu keinem.',
    ['Tüpfel', 'Plasmodesmen', 'Mittellamelle', 'Sekundärwand'],
    [
      'Stellen, an denen die Wand dünn bleibt und keine Sekundärwand abgelagert wird',
      'Plasmafäden, die durch die Wand benachbarte Zellen verbinden',
      'Pektinreiche Schicht zwischen den Wänden benachbarter Zellen',
      'Innere, oft verdickte Schicht mit Cellulosefibrillen',
    ],
    'Wachsartige Schicht, die die Verdunstung an der Außenseite verringert',
    'Die Zellwand ist nicht einheitlich gebaut. Sie besteht aus Schichten, die nacheinander von der Zelle abgelagert werden.',
    'Die Zellwand verleiht Stabilität, ohne den Austausch zwischen Zellen zu verhindern. Die Verbindungen zwischen den Zellen heißen in ihrer Gesamtheit Symplast.',
  ),
  og.cause(
    'zellwand-bau',
    'Welche Wirkung hat die Eigenschaft der Zellwand? Ordne zu. Eine Wirkung bleibt übrig.',
    [
      ['Cellulosefibrillen ringförmig quer zur Längsachse', 'Die Zelle streckt sich vor allem in die Länge'],
      ['Einlagerung von Lignin in die Sekundärwand', 'Hohe Druckfestigkeit der Zelle'],
      ['Plasmodesmen in den Tüpfeln', 'Transport zwischen benachbarten Zellen ohne Membrandurchtritt'],
    ],
    ['Die Wand löst sich bei Wasseraufnahme auf'],
    'Die Anordnung der Cellulosefibrillen legt fest, in welche Richtung die Zelle wachsen kann. Lignin macht die Wand hart und fest.',
    'Pflanzenzellen werden durch Wasseraufnahme gedehnt. Wie sich die Wand dehnen lässt, hängt von ihrem Aufbau ab.',
    { left: 'Eigenschaft', right: 'Wirkung' },
  ),
  og.mc(
    'peroxisom',
    'Peroxisomen enthalten das Enzym Katalase in hoher Konzentration. Welchen Vorteil hat das für die Zelle?',
    'Das bei Oxidationen entstehende giftige Wasserstoffperoxid wird gleich am Ort der Entstehung zerlegt.',
    [
      'Die Zelle erhält so Energie in Form von ATP aus dem Abbau von Proteinen.',
      'Katalase verknüpft Fettsäuren zu Membranlipiden, die für die Zelle benötigt werden.',
      'Katalase baut die Zellwand ab und ermöglicht dadurch das Zellwachstum.',
    ],
    'Wasserstoffperoxid entsteht bei vielen Oxidationen in der Zelle und schädigt Biomoleküle. Die räumliche Trennung der Reaktion schützt das übrige Zellplasma.',
    'Peroxisomen sind kleine, von einer einfachen Membran umgebene Organellen. Sie enthalten verschiedene Oxidasen und weitere Enzyme.',
  ),
  og.text(
    'tonoplast',
    'Wie heißt die Membran, die die Zellsaftvakuole einer Pflanzenzelle vom Zellplasma trennt?',
    ['Tonoplast', 'der Tonoplast'],
    'Tonoplast',
    'Die Membran ist von einer einzelnen Lipiddoppelschicht gebildet und kontrolliert den Stoffaustausch mit dem Zellsaft.',
    'Die Vakuole ist der größte Raum einer ausgewachsenen Pflanzenzelle. Die Außengrenze des Zellplasmas zur Zellwand hin heißt Plasmalemma.',
  ),
  og.multi(
    'mito-bau',
    'Welche Aussagen zu Mitochondrien treffen zu? Wähle alle zutreffenden aus.',
    [
      'Die innere Membran ist durch Cristae gefaltet und vergrößert so ihre Fläche.',
      'Sie besitzen eigene ringförmige DNA und eigene Ribosomen.',
      'Sie vermehren sich durch Teilung und nicht durch Neubildung aus dem ER.',
    ],
    [
      'Die Matrix enthält Chlorophyll zur Aufnahme von Licht.',
      'Die äußere Membran ist stark gefaltet und trägt die ATP-Synthasen.',
      'Sie liegen nur in Tierzellen vor und fehlen den Zellen von Pflanzen.',
    ],
    'Mitochondrien sind von zwei Membranen umgeben und besitzen ein eigenes kleines Genom. Ihre Zahl in einer Zelle richtet sich nach dem Energiebedarf.',
    'Eine große Membranfläche in kleinem Raum erhöht die Zahl der Enzymkomplexe der Atmungskette. Pflanzen und Tiere besitzen beide Mitochondrien.',
  ),
  og.calc(
    'chloroplast-groesse',
    'Auf einer elektronenmikroskopischen Aufnahme (20 000-fach vergrößert, in dieser Aufgabe gegeben) ist ein Chloroplast 14 cm lang. Wie lang ist er in Wirklichkeit in µm?',
    7,
    'µm',
    '14 cm = 140 000 µm; 140 000 µm : 20 000 = 7 µm',
    'Zuerst rechnet man die Bildlänge in Mikrometer um, dann teilt man durch die Vergrößerung.',
    'Chloroplasten sind deutlich größer als Mitochondrien und schon im Lichtmikroskop als grüne Körper sichtbar. Sie lassen sich daher gut vermessen.',
  ),
  og.cloze(
    'wand-stoffe',
    'Ergänze die Begriffe zur Zellwand.',
    'Die Primärwand pflanzlicher Zellen besteht überwiegend aus ___. Holzzellen lagern in ihre Sekundärwand zusätzlich ___ ein.',
    [['Cellulose', 'Zellulose'], ['Lignin']],
    'Cellulosefibrillen bilden das Gerüst der Wand, Lignin macht sie druckfest und wasserundurchlässig.',
    'Die Zellwand wird von der Zelle selbst gebildet. Die Bausteine werden außerhalb der Membran zu stabilen Fasern zusammengefügt.',
  ),
  og.sort(
    'wand-schichten',
    'Ordne die Schichten zwischen zwei benachbarten Holzzellen von der gemeinsamen Mitte zum Zellplasma einer der beiden Zellen.',
    ['Mittellamelle', 'Primärwand', 'Sekundärwand', 'Plasmalemma'],
    'Die Mittellamelle bildet die gemeinsame Mitte. Von dort aus lagert jede Zelle zuerst die Primärwand, später die Sekundärwand ab.',
    'Die Wandschichten entstehen nacheinander in der Entwicklung der Zelle. Jede Schicht hat eine andere Zusammensetzung.',
  ),
  og.text(
    'granum',
    'Wie nennt man einen Stapel flacher Thylakoide im Chloroplasten?',
    ['Granum', 'Grana', 'das Granum'],
    'Granum (Plural: Grana)',
    'In diesen Membranen sitzen die Pigmente und Enzymkomplexe der Lichtreaktion.',
    'Die Thylakoide liegen im Stroma des Chloroplasten. Durch das Stapeln wird viel Membranfläche auf kleinem Raum untergebracht.',
  ),
  og.mc(
    'lysosom-ph',
    'Im Lysosom herrscht ein pH-Wert von etwa 5, im Zellplasma von etwa 7,2. Warum richtet ein versehentlich ausgetretenes Lysosomenenzym meist nur wenig Schaden an?',
    'Die sauren Hydrolasen sind bei neutralem pH-Wert kaum aktiv.',
    [
      'Die Enzyme der Lysosomen werden im Zellplasma sofort durch Ribosomen abgebaut.',
      'Das Zellplasma enthält keine Substanzen, die von Hydrolasen gespalten werden könnten.',
      'Hydrolasen wirken nur an Membranen und nicht im löslichen Zellplasma.',
    ],
    'Enzyme arbeiten nur in einem bestimmten pH-Bereich gut. Der saure Raum des Lysosoms ist deshalb zugleich eine Schutzmaßnahme.',
    'Die Membran des Lysosoms hält Protonen im Inneren fest. Der Abbau von Biomolekülen soll nur an der vorgesehenen Stelle ablaufen.',
  ),
  og.classify(
    'eigene-dna',
    'Besitzt das Organell eine eigene DNA? Ordne zu.',
    ['Mit eigener DNA', 'Ohne eigene DNA'],
    [
      ['Mitochondrium', 0],
      ['Chloroplast', 0],
      ['Golgi-Apparat', 1],
      ['Lysosom', 1],
      ['Zellsaftvakuole', 1],
      ['Peroxisom', 1],
    ],
    'Nur zwei Organellen der Eucyte tragen ein eigenes Erbgut. Alle übrigen Organellen werden mit Bausteinen aus dem Zellkern und dem Zellplasma aufgebaut.',
    'Organellen mit eigener DNA besitzen zwei Membranen und eigene Ribosomen. Man nennt sie semiautonom, weil sie nicht alle ihre Proteine selbst bilden.',
  ),
  og.cause(
    'ausfall-folge',
    'Welche Folge hat die Störung des Organells? Ordne zu. Eine Folge bleibt übrig.',
    [
      ['Mitochondrien funktionieren nicht mehr richtig', 'Die Zelle kann kaum ATP durch Atmung bilden'],
      ['Lysosomen können ihre Enzyme nicht aktivieren', 'Abzubauende Stoffe häufen sich in der Zelle an'],
      ['Der Golgi-Apparat arbeitet nicht', 'Proteine werden nicht richtig verändert und sortiert'],
    ],
    ['Die Zelle teilt sich besonders schnell'],
    'Jedes Organell erfüllt eine eigene Aufgabe. Fällt es aus, fehlt die entsprechende Leistung in der Zelle.',
    'Viele Erbkrankheiten beruhen auf gestörten Organellen. Bei Speicherkrankheiten reichern sich zum Beispiel Stoffe an, die ein Enzym im Lysosom nicht abbauen kann.',
    { left: 'Störung', right: 'Folge' },
  ),
)

// ═══ Pflanzengewebe (bi-lk11-lb1-gewebe) ═════════════════════════════════════
// Schwerpunkt: pflanzliche Gewebe (Abgrenzung: gewebearten = tierische Gewebe).

const gw = bank('lk-gewebe', 'Wikipedia: Pflanzengewebe', 'https://de.wikipedia.org/wiki/Pflanzengewebe')

const GEWEBE = gen(
  gw.classify(
    'gewebetyp',
    'Zu welcher Gewebegruppe der Pflanze gehört das Beispiel? Ordne zu.',
    ['Bildungsgewebe', 'Abschlussgewebe', 'Leitgewebe', 'Festigungsgewebe'],
    [
      ['Vegetationskegel der Sprossspitze', 0],
      ['Kambium', 0],
      ['Epidermis mit Kutikula', 1],
      ['Kork', 1],
      ['Siebröhren', 2],
      ['Tracheen', 2],
      ['Sklerenchymfasern', 3],
      ['Kollenchym', 3],
    ],
    'Meristeme bilden neue Zellen, Epidermis und Kork schließen den Pflanzenkörper nach außen ab. Siebröhren und Tracheen leiten Stoffe, Sklerenchym und Kollenchym geben Festigkeit.',
    'Die Gewebe der Pflanze werden nach ihrer Aufgabe in Gruppen geordnet. Eine Gruppe besteht oft aus mehreren Gewebetypen mit unterschiedlichem Bau.',
  ),
  gw.match(
    'gewebe-zelle',
    'Welches Zellmerkmal passt zu welchem Gewebe? Ordne zu. Ein Merkmal passt zu keinem.',
    ['Palisadenparenchym', 'Schwammparenchym', 'Sklerenchym', 'Siebröhren'],
    [
      'Chloroplastenreiche, senkrecht zur Oberfläche gestreckte Zellen',
      'Lockeres Gewebe mit großen Interzellularen für den Gasaustausch',
      'Abgestorbene Zellen mit verholzter Sekundärwand',
      'Lebende Zellen ohne Zellkern, mit Siebplatten und Geleitzellen',
    ],
    'Zellen mit Kutikula auf der Außenwand und ohne Interzellularen',
    'Der Bau der Zellen eines Gewebes passt zu seiner Aufgabe. Das lässt sich am Blattquerschnitt gut verfolgen.',
    'Gewebe aus lebenden und toten Zellen erfüllen unterschiedliche Funktionen. Tote Zellen sind oft nur noch Wand und dienen der Festigkeit oder dem Transport.',
  ),
  gw.cause(
    'kambium-folge',
    'Welche Wirkung hat die Tätigkeit des Bildungsgewebes? Ordne zu. Eine Wirkung bleibt übrig.',
    [
      ['Das Kambium bildet nach innen Zellen', 'Sekundäres Xylem, das Holz'],
      ['Das Kambium bildet nach außen Zellen', 'Sekundäres Phloem, der Bast'],
      ['Das Korkkambium (Phellogen) teilt sich', 'Kork als Abschlussgewebe der Borke'],
      ['Das Apikalmeristem der Sprossspitze teilt sich', 'Längenwachstum der Sprossachse'],
    ],
    ['Bildung neuer Blüten aus Wurzelhaaren'],
    'Das Kambium ist ein seitliches Bildungsgewebe, das für das Dickenwachstum sorgt. Das Korkkambium ersetzt die beim Dickenwachstum aufreißende Epidermis.',
    'Meristeme bleiben zeitlebens teilungsfähig. Aus ihren Tochterzellen entstehen die Dauergewebe, die sich differenzieren.',
    { left: 'Bildungsgewebe', right: 'Ergebnis' },
  ),
  gw.sort(
    'querschnitt',
    'Ordne die Gewebe im Querschnitt durch die Sprossachse einer zweikeimblättrigen Pflanze mit offenem Leitbündel von außen nach innen.',
    ['Epidermis', 'Rindenparenchym', 'Phloem', 'Kambium', 'Xylem', 'Mark'],
    'Außen liegt die schützende Epidermis. Im Leitbündel sitzt das Phloem außen, das Xylem innen, dazwischen das Kambium.',
    'Der Bau der Sprossachse folgt einem festen Muster. In Leitbündeln liegen die Transportgewebe nebeneinander und werden vom Kambium getrennt.',
  ),
  gw.img(
    'blatt-fotosynthese',
    'Im Laubblatt wird Fotosynthese betrieben. Beschrifte die beiden Gewebe mit den meisten Chloroplasten und das Gewebe mit den großen Zellzwischenräumen. Eine Bezeichnung passt nicht.',
    LEAF_CROSS_SECTION_ASSET,
    ['palisadengewebe', 'schwammgewebe', 'untere-epidermis'],
    ['Kambium'],
    'Die chloroplastenreichen Zellen liegen dicht unter der Oberseite, darunter schließt sich ein lockeres Gewebe an. Die Epidermis begrenzt das Blatt an der Unterseite.',
    'Der Blattaufbau passt zum Ablauf der Fotosynthese. Licht trifft zuerst die Oberseite, Gase gelangen über die Unterseite in das Blattinnere.',
    'Ziehe die Bezeichnungen in die Felder. Eine Bezeichnung passt nicht.',
  ),
  gw.mc(
    'leitbuendel',
    'Bei Einkeimblättrigen wie dem Mais fehlt das sekundäre Dickenwachstum durch ein Kambium. Wie lässt sich das erklären?',
    'Ihre Leitbündel sind geschlossen, zwischen Xylem und Phloem liegt kein teilungsfähiges Kambium.',
    [
      'Ihre Leitbündel besitzen nur Xylem und kein Phloem, daher können sie nicht wachsen.',
      'Ihre Leitbündel liegen ringförmig angeordnet und werden vom Kork verdrängt.',
      'Ihre Sprossachse besteht überwiegend aus Meristem, dessen Zellen sich nicht teilen.',
    ],
    'Ein teilungsfähiges Gewebe im Leitbündel ist die Voraussetzung für Dickenwachstum. Das Fehlen dieser Schicht begrenzt den Durchmesser.',
    'Einkeimblättrige und Zweikeimblättrige unterscheiden sich im Bau der Sprossachse. Bei den einen liegen die Bündel verstreut, bei den anderen ringförmig.',
  ),
  gw.text(
    'phellogen',
    'Wie heißt das Bildungsgewebe, das bei Bäumen den Kork der Borke bildet?',
    ['Korkkambium', 'Phellogen', 'das Korkkambium'],
    'Korkkambium (Phellogen)',
    'Es bildet nach außen Korkzellen, die ihre Zellwände mit einem wasserabweisenden Stoff imprägnieren und absterben.',
    'Wenn eine Sprossachse in die Dicke wächst, reißt die ursprüngliche Epidermis auf. Ein neues Abschlussgewebe übernimmt dann den Schutz.',
  ),
  gw.text(
    'schliesszellen',
    'Wie heißen die beiden Zellen, die zwischen sich eine Spaltöffnung bilden und deren Weite regulieren?',
    ['Schließzellen', 'Schließzelle'],
    'Schließzellen',
    'Sie enthalten im Gegensatz zu den übrigen Epidermiszellen Chloroplasten, und ihre Wände sind ungleich verdickt.',
    'Die Weite der Spaltöffnung bestimmt Gasaustausch und Wasserabgabe des Blattes. Sie ändert sich mit dem Turgor dieser Zellen.',
  ),
  gw.multi(
    'phloem-aussagen',
    'Welche Aussagen zum Phloem treffen zu? Wähle alle zutreffenden aus.',
    [
      'Es transportiert gelöste Assimilate wie Saccharose.',
      'Siebröhrenglieder sind lebende Zellen ohne Zellkern.',
      'Geleitzellen versorgen die Siebröhrenglieder mit ATP und Proteinen.',
    ],
    [
      'Es transportiert vor allem Wasser und Mineralstoffe von der Wurzel zu den Blättern.',
      'Es besteht aus toten, verholzten Röhren mit durchbrochenen Querwänden.',
      'Der Stofftransport verläuft ausschließlich von der Wurzel in die Sprossspitze.',
    ],
    'Das Phloem bringt Zucker von den Orten der Bildung zu den Orten des Verbrauchs oder der Speicherung. Die Siebröhren sind auf Hilfe benachbarter Zellen angewiesen.',
    'Xylem und Phloem bilden zusammen die Leitbündel. Das Phloem liegt in der Sprossachse meist weiter außen als das Xylem.',
  ),
  gw.calc(
    'stomata-dichte',
    'Auf einer Blattfläche von 0,25 mm² werden im Abdruck der Unterseite 35 Spaltöffnungen gezählt. Wie viele Spaltöffnungen sind das pro mm²?',
    140,
    'pro mm²',
    '35 : 0,25 mm² = 140 pro mm²',
    'Man teilt die gezählte Zahl durch die ausgezählte Fläche. Das Teilen durch 0,25 entspricht dem Malnehmen mit 4.',
    'Die Dichte der Spaltöffnungen wird mit Abdruckverfahren bestimmt. Sie unterscheidet sich zwischen Pflanzenarten und zwischen Blattober- und Blattunterseite.',
  ),
  gw.sort(
    'wasserweg-wurzel',
    'Ordne den Weg des Wassers vom Boden bis in die Leitgefäße der Wurzel.',
    ['Wurzelhaarzelle', 'Wurzelrinde (Parenchym)', 'Endodermis mit Casparyschem Streifen', 'Gefäß im Zentralzylinder'],
    'Das Wasser wird von der Wurzelhaarzelle aufgenommen und durchquert die Rinde. Die Endodermis zwingt es durch das Plasma ihrer Zellen, bevor es die Gefäße erreicht.',
    'Die Wurzel nimmt Wasser über eine große Oberfläche auf. Der Weg von außen nach innen führt durch mehrere Gewebe.',
  ),
  gw.classify(
    'lebend-tot',
    'Sind die Zellen des Gewebes bei Funktionsreife lebend oder tot? Ordne zu.',
    ['Lebend', 'Tot'],
    [
      ['Palisadenparenchym', 0],
      ['Siebröhrenglieder', 0],
      ['Schließzellen', 0],
      ['Gefäße des Xylems', 1],
      ['Sklerenchymfasern', 1],
      ['Korkzellen', 1],
    ],
    'Tote Zellen dienen als stabile Wände oder als Leitungsbahnen. Lebende Zellen bleiben stoffwechselaktiv, auch wenn sie wie die Siebröhren ihren Zellkern verloren haben.',
    'Mit dem Absterben können Zellen nicht mehr wachsen oder sich verändern. Ihre Aufgabe erfüllen sie über die Struktur ihrer Zellwände.',
  ),
  gw.cloze(
    'wachstum',
    'Ergänze die Begriffe zum Wachstum der Sprossachse.',
    'Das Längenwachstum geht von teilungsfähigem Gewebe am ___ aus. Für das Dickenwachstum der Bäume sorgt das ___.',
    [['Vegetationskegel', 'Vegetationspunkt', 'Apikalmeristem', 'Sprossscheitel'], ['Kambium', 'Cambium']],
    'An der Sprossspitze liegt das Bildungsgewebe für das Längenwachstum. Das Kambium bildet Holz und Bast.',
    'Pflanzen wachsen zeitlebens an bestimmten Orten. Die dort liegenden Gewebe heißen Meristeme.',
  ),
  gw.mc(
    'meristem-merkmal',
    'Woran erkennt man im mikroskopischen Bild Zellen eines Bildungsgewebes?',
    'Dünne Zellwände, große Zellkerne und kleine Vakuolen',
    ['Dicke verholzte Zellwände und kein Zellkern', 'Große Zentralvakuole und flach an die Wand gedrücktes Plasma', 'Siebplatten in den Querwänden der Zellen'],
    'Teilungsfähige Zellen sind dicht mit Plasma gefüllt und besitzen einen im Verhältnis großen Kern. Ihre Wände sind dünn, damit sie wachsen können.',
    'Beim Wachsen bildet sich die große Vakuole erst allmählich. Junge Zellen wirken im Mikroskop deshalb dicht und körnig.',
  ),
  gw.mic(
    'epidermis-scharf',
    'Zwiebelschuppenepidermis ist ein einlagiges Abschlussgewebe. Grob- und Feintrieb verändern den Abstand zwischen Objektiv und Präparat.',
    {
      question: 'Stelle die Epidermis einer Zwiebelschuppe bei 10-facher Objektivvergrößerung scharf.',
      mode: 'focus',
      specimen: 'zwiebel',
      objective: 10,
      focusAt: 47,
      solution: 'Grobtrieb 45, Feintrieb +2',
      explanation: 'Mit dem Grobtrieb nähert man sich dem scharfen Bereich, mit dem Feintrieb stellt man nach.',
    },
  ),
)

// ═══ Procyte (bi-lk11-lb1-procyte) ═══════════════════════════════════════════
// Schwerpunkt: Bau der Bakterienzelle, Endosymbiontentheorie, Wachstum (Abgrenzung: vergleich-pro-eu = Merkmalsvergleich).

const pc = bank('lk-procyte', 'Wikipedia: Prokaryoten', 'https://de.wikipedia.org/wiki/Prokaryoten')

const PROCYTE = gen(
  pc.img(
    'bakt-funktion',
    'Beschrifte an der Bakterienzelle die Stelle der Hauptmenge der DNA, die Hülle mit Murein und das Antriebsorgan. Zwei Bezeichnungen passen nicht.',
    LK_BACTERIUM_ASSET,
    ['wand', 'nucleoid', 'geissel'],
    ['Zellkern', 'Mitochondrium'],
    'Die Hauptmenge der DNA liegt frei im Zellplasma, die Hülle schützt vor Platzen, und eine drehbare Struktur treibt die Zelle an.',
    'Bakterien besitzen keine Kernhülle und keine Mitochondrien. Die Wand aus Murein verleiht ihnen Form und Festigkeit.',
    'Ziehe die Bezeichnungen in die Felder. Zwei Bezeichnungen passen nicht.',
  ),
  pc.img(
    'bakt-plasmid',
    'Beschrifte an der Bakterienzelle die kleine ringförmige Zusatz-DNA, die schleimige Außenhülle und den Raum, in dem die Proteinbiosynthese stattfindet. Zwei Bezeichnungen passen nicht.',
    LK_BACTERIUM_ASSET,
    ['plasma', 'kapsel', 'plasmid'],
    ['Zellkern', 'Chloroplast'],
    'Im Zellplasma liegen auch die Ribosomen. Die Zusatz-DNA ist klein und kann zwischen Zellen übertragen werden.',
    'Bakterien tragen Gene für ihre Resistenzen häufig auf Plasmiden. Die Außenhülle schützt manche Arten vor der Abwehr des Wirtes.',
    'Ziehe die Bezeichnungen in die Felder. Zwei Bezeichnungen passen nicht.',
  ),
  pc.sort(
    'endosymbiose-folge',
    'Ordne die Stufen der Endosymbiontentheorie zeitlich.',
    [
      'Eine kernhaltige Urzelle nimmt ein aerobes Bakterium durch Phagocytose auf',
      'Das Bakterium wird nicht verdaut und lebt im Zellplasma weiter',
      'Gene des Symbionten wandern teilweise in den Zellkern des Wirtes',
      'Das Bakterium wird zum Mitochondrium der Zelle',
      'Eine Zelle nimmt ein Cyanobakterium auf, aus dem der Chloroplast entsteht',
    ],
    'Zuerst steht die Aufnahme, dann die dauerhafte Gemeinschaft und die Abhängigkeit durch Genverlust. Die Aufnahme eines Cyanobakteriums folgt in einer Linie der Pflanzen später.',
    'Die Endosymbiontentheorie erklärt die Entstehung von Mitochondrien und Chloroplasten. Sie geht auf Beobachtungen am Aufbau und an der DNA der Organellen zurück.',
  ),
  pc.multi(
    'endosymbiose-belege',
    'Welche Befunde stützen die Endosymbiontentheorie? Wähle alle zutreffenden aus.',
    [
      'Mitochondrien und Chloroplasten besitzen ringförmige DNA.',
      'Ihre Ribosomen ähneln denen der Bakterien.',
      'Sie vermehren sich innerhalb der Zelle durch Teilung.',
    ],
    [
      'Sie sind von einer Kernhülle mit Poren umgeben.',
      'Ihre Ribosomen sind größer als die des Zellplasmas.',
      'Sie entstehen jeweils neu aus Membranen des Golgi-Apparates.',
    ],
    'Die Ähnlichkeiten mit Bakterien betreffen das Erbgut, die Ribosomen und die Vermehrung. Neubildung aus Membranen widerspräche der Theorie.',
    'Belege der Endosymbiontentheorie stammen aus Zellbiologie und Molekulargenetik. Sie beruhen auf einem Vergleich der Organellen mit freilebenden Bakterien.',
  ),
  pc.classify(
    'gram',
    'Welcher Zellwandtyp passt zum Merkmal? Ordne zu.',
    ['Gram-positiv', 'Gram-negativ'],
    [
      ['Dicke Mureinschicht ohne äußere Membran', 0],
      ['Behält den violetten Farbstoff nach dem Entfärben', 0],
      ['Teichonsäuren in der Zellwand', 0],
      ['Dünne Mureinschicht zwischen zwei Membranen', 1],
      ['Wird nach der Gegenfärbung rosa bis rot', 1],
      ['Periplasmatischer Raum zwischen den Membranen', 1],
    ],
    'Die Gram-Färbung zeigt den Unterschied im Zellwandbau von Bakterien. Die dicke Mureinschicht hält den Farbstoff fest, die dünne nicht.',
    'Die Färbung nach Gram ist ein wichtiges Verfahren der Bakteriologie. Sie hilft bei der Einordnung und bei der Wahl von Antibiotika.',
  ),
  pc.calc(
    'generation',
    'Eine Bakterienkultur beginnt mit 1000 Zellen. Die Generationszeit beträgt in dieser Aufgabe 20 Minuten, und es herrschen ideale Bedingungen. Wie viele Zellen sind nach 2 Stunden vorhanden?',
    64000,
    'Zellen',
    '2 h = 120 min = 6 Generationen; 1000 · 2⁶ = 64 000',
    'In zwei Stunden liegen sechs Verdopplungen. Jede Zelle teilt sich in zwei, also multipliziert man die Anfangszahl sechsmal mit 2.',
    'Bakterien vermehren sich durch Zweiteilung. Unter günstigen Bedingungen wächst die Zellzahl exponentiell.',
  ),
  pc.curve(
    'wachstumskurve',
    'Eine Bakterienkultur in einem abgeschlossenen Gefäß durchläuft Phasen. Man unterscheidet Anpassung, schnelles Wachstum, Stillstand und Absterben.',
    {
      question:
        'Eine Bakterienkultur wird in Nährlösung angesetzt, die nicht erneuert wird. Zeichne den Verlauf der Lebendzellzahl (als Zehnerlogarithmus aufgetragen) über 24 Stunden.',
      xAxis: { min: 0, max: 24, step: 4, label: 'Zeit t in h' },
      yAxis: { min: 3, max: 10, step: 1, label: 'lg der Zellzahl pro ml' },
      sample: pts([0, 4], [3, 4], [6, 5.8], [9, 7.6], [12, 9], [15, 9.1], [18, 9], [21, 8.2], [24, 7.4]),
      features: [
        { type: 'startsAt', y: 4, tol: 0.7 },
        { type: 'monotonic', dir: 'increasing', from: 3, to: 12, minChange: 3 },
        { type: 'flat', from: 13, to: 17, tol: 0.5 },
        { type: 'monotonic', dir: 'decreasing', from: 19, to: 24, minChange: 0.8 },
      ],
      solution: 'Flacher Beginn (Anpassung), steiler Anstieg (logarithmische Phase), Plateau (stationäre Phase), dann Abfall.',
      explanation: 'Zuerst stellen sich die Zellen auf das Medium ein. Dann wächst die Kultur exponentiell, bis Nährstoffe fehlen und sich Abfallprodukte anhäufen.',
    },
  ),
  pc.mc(
    'lysozym',
    'Das Enzym Lysozym in Tränenflüssigkeit spaltet Murein. Warum platzen Bakterien in hypotonischer Umgebung nach Lysozym-Einwirkung?',
    'Ohne Zellwand als Gegenhalt strömt Wasser ein und sprengt die Zelle.',
    [
      'Das Lysozym löst die Zellmembran auf, sodass Zellplasma austritt.',
      'Ohne Zellwand verlieren die Zellen ihre Ribosomen und das Wasser.',
      'Die Zellwand wird undurchlässig, sodass sich das Wasser staut.',
    ],
    'Die Zellwand fängt bei Bakterien den Turgor auf. Bleibt sie aus, hängt das Überleben von der Konzentration der umgebenden Lösung ab.',
    'Lysozym kommt auch in Speichel und Eiklar vor. Es gehört zur unspezifischen Abwehr gegen Bakterien.',
  ),
  pc.match(
    'bakterien-gruppen',
    'Welche Besonderheit passt zu welcher Bakteriengruppe? Ordne zu. Eine Besonderheit passt zu keiner.',
    ['Cyanobakterien', 'Milchsäurebakterien', 'Knöllchenbakterien (Rhizobien)', 'Escherichia coli'],
    [
      'Oxygene Fotosynthese mit Membranen im Zellplasma',
      'Gärung von Zucker zu Milchsäure',
      'Fixierung von Luftstickstoff in Symbiose mit Hülsenfrüchtlern',
      'Darmbakterium und Modellorganismus der Molekulargenetik',
    ],
    'Zellatmung in Mitochondrien',
    'Bakterien sind stoffwechselphysiologisch sehr vielfältig. Sie besiedeln fast alle Lebensräume der Erde.',
    'Ein Teil der Bakterien betreibt Fotosynthese, andere gewinnen Energie aus anorganischen Stoffen. Wieder andere leben in Gemeinschaft mit Pflanzen oder Tieren.',
  ),
  pc.cause(
    'bakt-anpassung',
    'Welche Leistung ergibt sich aus der Struktur? Ordne zu. Eine Leistung bleibt übrig.',
    [
      ['Schleimkapsel um die Zellwand', 'Schutz vor Austrocknung und vor Fresszellen'],
      ['Plasmid mit Resistenzgen', 'Weitergabe der Antibiotikaresistenz an andere Zellen'],
      ['Endospore bei Bacillus', 'Überdauern ungünstiger Bedingungen über lange Zeit'],
    ],
    ['Bildung von Chromosomen mit Histonen'],
    'Bakterien verfügen über Strukturen, die ihr Überleben sichern. Plasmide ermöglichen einen Austausch von Genen über Artgrenzen hinweg.',
    'Manche Bakterien bilden Dauerformen, die Hitze und Trockenheit überstehen. Resistenzgene verbreiten sich besonders dort schnell, wo Antibiotika eingesetzt werden.',
    { left: 'Struktur', right: 'Leistung' },
  ),
  pc.text(
    'murein',
    'Wie heißt der Baustoff der Bakterienzellwand, der aus Zuckerketten und kurzen Peptiden besteht (Synonym: Peptidoglykan)?',
    ['Murein', 'Peptidoglycan', 'Peptidoglykan'],
    'Murein',
    'Die Ketten sind durch Peptidbrücken netzartig verknüpft und umgeben die Zelle wie ein Sack.',
    'Pflanzen besitzen eine Zellwand aus anderem Material. Dieser Unterschied wird bei der Behandlung bakterieller Infektionen ausgenutzt.',
  ),
  pc.text(
    'zweiteilung',
    'Wie nennt man die ungeschlechtliche Vermehrung von Bakterien durch Teilung der Zelle in zwei gleiche Tochterzellen?',
    ['Zweiteilung', 'Binäre Spaltung', 'Querteilung', 'Zellteilung durch Zweiteilung'],
    'Zweiteilung (binäre Spaltung)',
    'Vorher wird das ringförmige Chromosom verdoppelt, und die Kopien werden auf die beiden Zellhälften verteilt.',
    'Eine Spindel wie bei der Mitose von Eucyten ist dafür nicht nötig. Die Tochterzellen sind genetisch gleich, sofern keine Mutation auftritt.',
  ),
  pc.cloze(
    'erbgut',
    'Ergänze die Begriffe zum Erbgut der Bakterien.',
    'Das Erbgut der Bakterien liegt als ringförmiges ___ frei im Zellplasma. Kleine zusätzliche DNA-Ringe nennt man ___.',
    [['Chromosom', 'Bakterienchromosom', 'Nucleoid'], ['Plasmide', 'Plasmid']],
    'Das Chromosom bildet zusammen mit Proteinen das Nucleoid. Plasmide tragen oft zusätzliche Gene.',
    'Bakterien besitzen keinen Zellkern mit Kernhülle. Ihre Erbinformation liegt in einem Bereich des Zellplasmas, der nicht von einer Membran abgegrenzt ist.',
  ),
  pc.mc(
    'cyanobakterien',
    'Welche Bedeutung hatte die Entstehung der Cyanobakterien für die Erdgeschichte?',
    'Ihre oxygene Fotosynthese reicherte vor über 2 Milliarden Jahren Sauerstoff in der Atmosphäre an.',
    [
      'Sie lieferten die ersten vielzelligen Tiere, die Sauerstoff freisetzten.',
      'Sie banden den gesamten Stickstoff der Atmosphäre in Gesteinen.',
      'Sie bildeten die Ozonschicht, indem sie Kohlenstoffdioxid in Wasserstoff umwandelten.',
    ],
    'Vor den Cyanobakterien enthielt die Atmosphäre kaum freien Sauerstoff. Mit dem Sauerstoff veränderte sich das Leben auf der Erde grundlegend.',
    'Cyanobakterien gelten als Vorfahren der Chloroplasten. Ihre versteinerten Matten sind als Stromatolithen erhalten.',
  ),
  pc.calc(
    'bakt-reihe',
    'Ein Bakterium ist in dieser Aufgabe 2 µm lang. Wie viele solche Bakterien passen hintereinander auf eine Strecke von 1 mm?',
    500,
    'Bakterien',
    '1 mm = 1000 µm; 1000 µm : 2 µm = 500',
    'Man rechnet beide Längen in dieselbe Einheit um und teilt dann.',
    'Bakterien messen meist nur wenige Mikrometer. Man kann sie nur mit dem Mikroskop erkennen.',
  ),
  pc.sort(
    'konjugation',
    'Ordne die Schritte der bakteriellen Konjugation.',
    [
      'Die Spenderzelle bildet einen Sexpilus zur Empfängerzelle',
      'Der Pilus zieht beide Zellen aneinander',
      'Ein Einzelstrang des Plasmids wird in die Empfängerzelle übertragen',
      'Beide Zellen ergänzen den Einzelstrang zum Doppelstrang',
    ],
    'Erst entsteht der Kontakt, dann wird DNA übertragen und anschließend ergänzt.',
    'Die Konjugation ist keine Fortpflanzung, sondern eine Übertragung von Genen. Sie kann Eigenschaften wie Resistenzen verbreiten.',
  ),
)

// ═══ Export ═══════════════════════════════════════════════════════════════════

export const BIOLOGIE_LK11_NEU_ERG_A_GENERATORS: Record<string, Topic['generate']> = {
  'bi-lk11-lb1-zellen__neu': ZELLEN,
  'bi-lk11-lb1-organellen': ORGANELLEN,
  'bi-lk11-lb1-gewebe': GEWEBE,
  'bi-lk11-lb1-procyte': PROCYTE,
}
