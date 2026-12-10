/**
 * Physik-Ergaenzungspool, Gruppe Optik, Teil 4 (handgeschrieben, eigene Formulierungen):
 *  wellencharakter-licht-einfach, lichtstrahl-strahlenmodell, finsternisse-mondphasen,
 *  bildkonstruktion-linse-einfach, fernrohr-mikroskop, em-spektrum-einordnen.
 */
import { emptyCoordinateScene } from '../lib/coordinateScene'
import { optikKit } from './physikErgOptikKit'
import { coordinateDrawTask, iconBelongTask } from './taskHelpers'
import type { Task } from './types'

// ═══ ph-erg-optik-wellencharakter-licht-einfach (rs) ══════════════════════════
const c1 = optikKit('wellencharakter-licht-einfach')
export const wellencharakterLichtEinfach = c1.finish(
  {},
  c1.mc(
    'beugung-spalt',
    'Ein Laserstrahl trifft auf einen sehr schmalen Spalt. Auf dem Schirm dahinter erscheint ein breites Muster mit hellen und dunklen Streifen. Wie nennt man die Ablenkung des Lichts in den Schattenraum hinter dem Spalt?',
    'Beugung',
    ['Brechung', 'Totalreflexion', 'Streuung an Luftmolekülen'],
    'Trifft eine Welle auf einen sehr engen Spalt, läuft sie dahinter in den Raum hinein, der nach dem Strahlenmodell dunkel sein müsste. Diese Erscheinung heißt Beugung. Sie zeigt, dass Licht Welleneigenschaften hat.',
    'Beugung ist umso stärker, je kleiner die Öffnung im Vergleich zur Wellenlänge ist. Bei Wasserwellen sieht man sie an Hafeneinfahrten.',
  ),
  c1.pm(
    'ursache-wirkung',
    'Ordne jeder Ursache die passende Wirkung zu.',
    [
      ['Wellenberg trifft auf Wellenberg', 'Die Welle wird verstärkt, es ist hell'],
      ['Wellenberg trifft auf Wellental', 'Die Welle wird ausgelöscht, es ist dunkel'],
      ['Der Spalt wird schmaler gemacht', 'Das Beugungsbild wird breiter'],
      ['Statt blauem wird rotes Licht verwendet', 'Die Streifen liegen weiter auseinander'],
    ],
    'Bei der Überlagerung addieren sich die Wellen: Berg auf Berg ergibt Verstärkung, Berg auf Tal Auslöschung. Ein engerer Spalt beugt stärker. Rotes Licht hat die größere Wellenlänge und wird stärker gebeugt.',
    'Verstärkung und Auslöschung nennt man Interferenz. Sie tritt bei allen Wellen auf, also auch bei Wasser- und Schallwellen.',
    ['Ursache', 'Wirkung'],
  ),
  c1.pm(
    'anwendungen-erklaerung',
    'Ordne jeder Erscheinung die passende Erklärung zu.',
    [
      ['Regenbogenfarben auf einer CD', 'Die feinen Spurrillen wirken wie ein Gitter'],
      ['Farben auf einer Seifenblase', 'Interferenz des Lichts an der dünnen Seifenhaut'],
      ['Helle und dunkle Streifen hinter einem Doppelspalt', 'Die Wellen aus beiden Spalten überlagern sich'],
      ['Bunter Ölfilm auf einer Pfütze', 'Interferenz an der dünnen Ölschicht'],
    ],
    'Alle vier Beobachtungen beruhen auf Beugung und Interferenz. Bei der CD wirken die Rillen als Gitter, bei Seifenblase und Ölfilm überlagert sich Licht aus Vorder- und Rückseite der dünnen Schicht.',
    'Die Farben bei dünnen Schichten verändern sich mit der Schichtdicke. Deshalb schillert eine Seifenblase, bevor sie platzt.',
  ),
  c1.ms(
    'aussagen-wellen',
    'Welche Aussagen über Licht als Welle sind richtig?',
    [
      'Beugung und Interferenz sind typische Eigenschaften von Wellen.',
      'Rotes Licht hat eine größere Wellenlänge als blaues Licht.',
      'Hinter einem Doppelspalt entstehen helle und dunkle Streifen.',
    ],
    ['Beugung zeigt, dass Licht nur aus Teilchen besteht.', 'Weißes Licht erzeugt am Gitter nur einen einzigen weißen Streifen.'],
    'Beugung und Interferenz lassen sich nur mit Wellen erklären. Rot hat etwa 700 nm, Blau etwa 450 nm. Am Gitter wird weißes Licht in Farben zerlegt, der mittlere Streifen bleibt weiß.',
    'Die Entdeckung der Interferenz des Lichts durch Thomas Young um 1800 war ein wichtiger Beleg für die Wellentheorie.',
  ),
  c1.srt(
    'farben-ablenkung-gitter',
    'Weißes Licht fällt auf ein Gitter. Ordne die Farben nach der Stärke ihrer Ablenkung. Beginne mit der geringsten Ablenkung.',
    ['Violett', 'Blau', 'Grün', 'Gelb', 'Rot'],
    'Je größer die Wellenlänge, desto stärker wird das Licht am Gitter gebeugt. Violett hat die kleinste Wellenlänge und wird am wenigsten abgelenkt, Rot am stärksten.',
    'Beim Prisma ist es umgekehrt: Dort wird Violett am stärksten abgelenkt. Gitter und Prisma erzeugen also die Farben in umgekehrter Reihenfolge.',
  ),
  c1.click(
    'doppelspalt-maxima',
    {
      question:
        'Hinter einem Doppelspalt entstehen auf dem Schirm helle Streifen im gleichmäßigen Abstand von 2 Kästchen. Der mittlere helle Streifen liegt bei (0 | 0). Tippe die beiden nächsten hellen Streifen links und rechts davon an.',
      x: -2,
      y: 0,
      points: [
        { x: -2, y: 0 },
        { x: 2, y: 0 },
      ],
      xRange: [-6, 6],
      yRange: [-2, 2],
      cellSize: 34,
      markers: [{ x: 0, y: 0, label: 'Mitte' }],
      solution: 'Die hellen Streifen liegen bei (−2 | 0) und (2 | 0).',
      explanation: 'Das Muster ist symmetrisch zur Mitte. Mit dem Abstand von 2 Kästchen liegen die nächsten hellen Streifen bei x = −2 und x = 2.',
      instruction: 'Tippe nacheinander beide hellen Streifen an:',
    },
    'Das Muster am Doppelspalt ist symmetrisch. Der mittlere Streifen ist am hellsten, die seitlichen werden schwächer.',
  ),
  c1.val(
    'gitterabstand',
    'Ein Gitter hat 500 Striche pro Millimeter. Wie groß ist der Abstand zweier benachbarter Spalte in Mikrometern? (1 mm = 1 000 µm)',
    2,
    'µm',
    'integer',
    '1 000 µm : 500 = 2 µm. Der Spaltabstand ist also 2 µm, nur wenige Wellenlängen des Lichts.',
    'Der Abstand der Spalte muss in der Größenordnung der Wellenlänge liegen, damit das Gitter deutliche Beugungsbilder erzeugt.',
  ),
  c1.txt(
    'begriff-interferenz',
    'Wie nennt man die Überlagerung von Wellen, bei der es zu Verstärkung und Auslöschung kommt?',
    ['Interferenz', 'die Interferenz'],
    'Die Überlagerung von Wellen mit Verstärkung und Auslöschung heißt Interferenz.',
    'Das Wort stammt vom lateinischen inter und ferire für aufeinandertreffen. Interferenz kann man auf einer Wasseroberfläche gut beobachten.',
  ),
  c1.txt(
    'begriff-beugung',
    'Wie nennt man das Eindringen von Wellen in den Schattenraum hinter Hindernissen und Spalten?',
    ['Beugung', 'die Beugung', 'Diffraktion'],
    'Das Abweichen von der geradlinigen Ausbreitung an Hindernissen und Spalten heißt Beugung.',
    'Auch Schall wird gebeugt. Deshalb hört man jemanden hinter einer Ecke, auch wenn man ihn nicht sieht.',
  ),
  c1.mc(
    'welle-teilchen',
    'Licht zeigt Beugung und Interferenz, bei anderen Versuchen aber auch Eigenschaften von Teilchen. Wie fasst man das heute zusammen?',
    'Je nach Versuch zeigt Licht Wellen- oder Teilcheneigenschaften.',
    ['Licht ist nur eine Welle, die Teilcheneigenschaften sind ein Messfehler.', 'Licht besteht nur aus Teilchen, die Wellenmuster entstehen durch Zufall.', 'Licht ändert seine Natur, wenn man es nicht beobachtet.'],
    'Weder das reine Wellenbild noch das reine Teilchenbild reicht allein aus. Beugung und Interferenz sprechen für Wellen, der Photoeffekt für Lichtteilchen (Photonen). Die Physik beschreibt das als Welle-Teilchen-Dualismus.',
    'Das Teilchenbild des Lichts begründete Albert Einstein 1905 mit der Erklärung des Photoeffekts.',
  ),
  c1.cl(
    'luecke-ausloeschung',
    'Ergänze den Satz zur Interferenz.',
    ['Trifft ein Wellenberg auf ein ', ', löschen sich die Wellen aus. Diese Überlagerung heißt ', ' Interferenz.'],
    [['Wellental', 'Tal'], ['destruktive', 'auslöschende']],
    'Berg und Tal heben sich gegenseitig auf. Das ist destruktive Interferenz. Treffen zwei Berge aufeinander, spricht man von konstruktiver Interferenz.',
    'Destruktive Interferenz erklärt die dunklen Streifen im Beugungsbild, konstruktive Interferenz die hellen.',
  ),
  c1.srt(
    'doppelspalt-ablauf',
    'Ordne den Ablauf des Doppelspaltversuchs in der richtigen Reihenfolge.',
    [
      'Ein Laser beleuchtet den Doppelspalt',
      'Aus jedem Spalt geht eine Welle aus',
      'Die Wellen aus beiden Spalten überlagern sich',
      'Auf dem Schirm entstehen helle und dunkle Streifen',
    ],
    'Das Licht erreicht beide Spalte und breitet sich hinter jedem als Welle aus. Die Wellen überlagern sich, und auf dem Schirm sieht man das Interferenzmuster.',
    'Ein Teilchenmodell würde nur zwei helle Streifen hinter den Spalten vorhersagen. Das Streifenmuster stützt das Wellenmodell.',
  ),
  c1.mc(
    'spaltbreite-wirkung',
    'Beim Beugungsversuch wird der Spalt schmaler gemacht. Wie verändert sich das Muster auf dem Schirm?',
    'Es wird breiter, das Licht wird stärker gebeugt.',
    ['Es wird schmaler, das Licht wird gebündelt.', 'Es verschwindet vollständig.', 'Es bleibt unverändert.'],
    'Je enger die Öffnung, desto stärker breitet sich die Welle dahinter aus. Das helle Hauptmaximum wird breiter.',
    'Dies ist das Gegenteil dessen, was man nach dem Strahlenmodell erwarten würde: Ein enger Spalt sollte nur einen schmalen Streifen erzeugen.',
  ),
  c1.pm(
    'begriffe',
    'Ordne jedem Begriff die passende Erklärung zu.',
    [
      ['Beugung', 'Wellen laufen hinter engen Öffnungen und Hindernissen in den Schattenraum'],
      ['Interferenz', 'Überlagerung von Wellen mit Verstärkung und Auslöschung'],
      ['Gitter', 'viele feine Spalte im gleichen Abstand'],
      ['Wellenlänge', 'Abstand zwischen zwei benachbarten Wellenbergen'],
    ],
    'Beugung, Interferenz, Gitter und Wellenlänge sind die Grundbegriffe, um Lichtmuster zu beschreiben.',
    'Die Wellenlänge bestimmt die Farbe. Je größer die Wellenlänge, desto weiter weg von der Mitte liegen die hellen Streifen.',
  ),
)

// ═══ ph-erg-optik-lichtstrahl-strahlenmodell (rs) ═════════════════════════════
const c2 = optikKit('lichtstrahl-strahlenmodell')
const drawReflexion = (): Task =>
  ({
    ...coordinateDrawTask({
      question:
        'Ein ebener Spiegel liegt auf der senkrechten Achse (x = 0). Ein Lichtstrahl läuft vom Punkt (−4 | 3) zum Auftreffpunkt (0 | 1). Zeichne den reflektierten Strahl als Strecke vom Auftreffpunkt bis zum Punkt auf dem Gitter bei x = −4.',
      solutionScene: emptyCoordinateScene({
        xRange: [-5, 1],
        yRange: [-3, 4],
        snap: 'integer',
        objects: [{ id: 'r', kind: 'segment', x1: 0, y1: 1, x2: -4, y2: -1 }],
      }),
      allowedTools: ['segment', 'delete'],
      snap: 'integer',
      solution: 'Der reflektierte Strahl verläuft von (0 | 1) nach (−4 | −1).',
      explanation:
        'Der einfallende Strahl sinkt auf 4 Kästchen waagerechter Strecke um 2 Kästchen. Weil der Spiegel senkrecht steht, bleibt die senkrechte Änderung gleich, die waagerechte Richtung kehrt sich um. Der reflektierte Strahl sinkt weiter um 2 Kästchen und erreicht (−4 | −1).',
    }),
    dedupeKey: c2.key('reflexion-zeichnen'),
    fachwissen: { text: 'Beim ebenen Spiegel gilt das Reflexionsgesetz: Einfallswinkel gleich Reflexionswinkel. Am Gitter sieht man das daran, dass die Strecke spiegelbildlich zum Lot weiterläuft.' },
  } as Task)

export const lichtstrahlStrahlenmodell = c2.finish(
  { 'reflexion-spiegel-konstruktion': 'spiegel-konstruktion', 'reflexion-zeichnen': 'spiegel-konstruktion' },
  c2.prot(
    'einfallswinkel-messen',
    'Der erste Schenkel stellt das Einfallslot dar, der zweite Schenkel den einfallenden Lichtstrahl. Miss den Einfallswinkel.',
    'measure',
    50,
    0,
    'Am Geodreieck liest man 50° ab. Der Einfallswinkel wird immer zum Lot gemessen.',
    'Winkel zum Lot sind in der Optik die wichtigsten Messgrößen. Man misst sie mit dem Geodreieck an der Skala vom Lot aus.',
    '50°',
  ),
  c2.prot(
    'reflexionswinkel-einstellen',
    'Der erste Schenkel stellt das Einfallslot dar. Ein Lichtstrahl trifft unter 55° zum Lot auf eine Spiegelfläche. Stelle den zweiten Schenkel auf den reflektierten Strahl ein.',
    'draw',
    55,
    0,
    'Der Reflexionswinkel ist gleich dem Einfallswinkel, also 55°. Er liegt auf der anderen Seite des Lots.',
    'Einfallender Strahl, Lot und reflektierter Strahl liegen in einer Ebene. Der reflektierte Strahl liegt auf der anderen Lotseite.',
    '55°',
  ),
  c2.ray(
    'reflexion-spiegel-konstruktion',
    {
      question:
        'Eine Lichtquelle (Pfeilspitze, 2 Kästchen hoch) steht 4 Kästchen vor einem ebenen Spiegel. Ein Strahl von der Spitze trifft den Spiegel 1 Kästchen unter der Achse. Das Einfallslot ist eingezeichnet. Zeichne den reflektierten Strahl.',
      element: 'planeMirror',
      mode: 'construct',
      objectDistance: 4,
      objectHeight: 2,
      rays: ['reflection'],
      hits: [-1],
      showNormal: true,
      solution: 'Der reflektierte Strahl verläuft vom Auftreffpunkt mit gleichem Winkel zum Lot nach links unten.',
      explanation:
        'Der Strahl sinkt auf 4 Kästchen von der Quelle zum Spiegel um 3 Kästchen. Nach der Reflexion läuft er mit gleichem Winkel zum Lot weiter und sinkt auf 4 Kästchen nach links um weitere 3 Kästchen.',
    },
    'Zur Konstruktion zeichnet man das Lot und trägt den Einfallswinkel auf der anderen Seite des Lots ab. Das ist das Reflexionsgesetz in der Zeichnung.',
  ),
  drawReflexion,
  c2.mc(
    'totalreflexion-bedingung',
    'Unter welcher Bedingung tritt Totalreflexion auf?',
    'Licht läuft aus einem optisch dichteren Stoff (zum Beispiel Wasser oder Glas) auf die Grenze zu einem dünneren Stoff (Luft) und trifft unter einem Winkel, der größer als der Grenzwinkel ist.',
    [
      'Licht läuft aus Luft in Wasser und trifft sehr flach auf.',
      'Licht trifft senkrecht auf eine Glasscheibe.',
      'Licht trifft auf eine raue Oberfläche.',
    ],
    'Beim Übergang in einen optisch dünneren Stoff wird das Licht vom Lot weg gebrochen. Ab dem Grenzwinkel (bei Wasser etwa 49°, bei Glas etwa 42°) kann es nicht mehr austreten und wird vollständig zurückgeworfen.',
    'Der Grenzwinkel hängt von den beiden Stoffen ab. Bei Diamant liegt er nur bei etwa 24°, deshalb funkelt er so stark.',
  ),
  c2.pm(
    'anwendungen-reflexion',
    'Ordne jeder Anwendung ihr Prinzip zu.',
    [
      ['Glasfaserkabel', 'Das Licht wird innen immer wieder total reflektiert'],
      ['Rückstrahler am Fahrrad', 'Das Licht wird fast genau zur Lichtquelle zurückgeworfen'],
      ['Prismenfernglas', 'Prismen lenken das Licht durch Totalreflexion um und verkürzen die Bauweise'],
      ['Wasseroberfläche von unten gesehen', 'Bei flachem Blick wirkt sie wie ein Spiegel'],
    ],
    'In der Glasfaser bleibt das Licht durch Totalreflexion im Kern. Im Rückstrahler reflektieren mehrere Flächen das Licht. Prismen im Fernglas nutzen Totalreflexion. Wer von unten schräg zur Wasseroberfläche schaut, sieht Totalreflexion.',
    'Totalreflexion ist verlustarm. Deshalb nutzt man sie bei Glasfasern, über die das Internet große Datenmengen überträgt.',
  ),
  c2.mc(
    'grenzen-strahlenmodell',
    'In welchem Fall reicht das Strahlenmodell des Lichts nicht aus?',
    'Bei Beugung und Interferenz an sehr kleinen Öffnungen.',
    ['Beim Schatten eines Baumes.', 'Bei der Spiegelung im Badezimmerspiegel.', 'Bei der Brechung im Wasserglas.'],
    'Das Strahlenmodell beschreibt Schatten, Reflexion und Brechung sehr gut. Bei Öffnungen in der Größe der Wellenlänge zeigt Licht aber Beugung und Interferenz. Dafür braucht man das Wellenmodell.',
    'Jedes Modell hat Grenzen. Man wählt das einfachste Modell, das die Beobachtung gut beschreibt.',
  ),
  c2.pm(
    'schatten-ursache-wirkung',
    'Ordne jeder Ursache die Wirkung zu.',
    [
      ['Die Lichtquelle ist punktförmig', 'Der Schatten hat einen scharfen Rand'],
      ['Die Lichtquelle ist ausgedehnt', 'Es entstehen Kernschatten und Halbschatten'],
      ['Der Gegenstand rückt näher an die Lampe', 'Der Schatten wird größer'],
      ['Der Gegenstand steht dicht an der Wand', 'Der Schatten ist fast so groß wie der Gegenstand'],
    ],
    'Weil sich das Licht geradlinig ausbreitet, kann man Schatten mit Strahlen zeichnen. Bei ausgedehnten Lichtquellen kommen Randstrahlen von verschiedenen Stellen der Quelle.',
    'Das geradlinige Ausbreiten des Lichts ist die Grundannahme des Strahlenmodells.',
    ['Ursache', 'Wirkung'],
  ),
  c2.val(
    'schattenhoehe',
    'Eine punktförmige Lampe steht 20 cm vor einem Gegenstand der Höhe 4 cm. Die Wand ist 40 cm von der Lampe entfernt. Wie hoch ist der Schatten an der Wand?',
    8,
    'cm',
    'integer',
    'Das Verhältnis aus Wandabstand und Gegenstandsabstand beträgt 40 cm : 20 cm = 2. Der Schatten ist doppelt so hoch wie der Gegenstand: 4 cm · 2 = 8 cm.',
    'Die Größe des Schattens folgt aus dem Strahlensatz. Je näher der Gegenstand an der Lampe steht, desto größer wird der Schatten.',
  ),
  c2.val(
    'winkel-streifend',
    'Ein Lichtstrahl trifft so auf einen ebenen Spiegel, dass er mit der Spiegelfläche einen Winkel von 20° bildet. Wie groß ist der Winkel zwischen einfallendem und reflektiertem Strahl?',
    40,
    '°',
    'integer',
    'Der Strahl und der reflektierte Strahl bilden beide 20° mit der Spiegelfläche. Der Winkel zwischen ihnen ist 20° + 20° = 40°.',
    'Der Winkel zur Spiegelfläche ist der Ergänzungswinkel zum Einfallswinkel. Hier wäre der Einfallswinkel 70°.',
  ),
  c2.txt(
    'begriff-totalreflexion',
    'Wie heißt die Erscheinung, bei der Licht an einer Grenzfläche vollständig zurückgeworfen wird?',
    ['Totalreflexion', 'die Totalreflexion', 'totale Reflexion', 'Total-Reflexion'],
    'Wird Licht an einer Grenzfläche vollständig zurückgeworfen, spricht man von Totalreflexion.',
    'Totalreflexion gibt es nur beim Übergang aus einem optisch dichteren in einen dünneren Stoff. Dabei muss der Einfallswinkel groß genug sein.',
  ),
  c2.txt(
    'begriff-brechung',
    'Wie nennt man die Richtungsänderung des Lichts beim Übergang in einen anderen durchsichtigen Stoff?',
    ['Brechung', 'Lichtbrechung', 'die Brechung'],
    'Die Richtungsänderung an der Grenze zwischen zwei durchsichtigen Stoffen heißt Brechung.',
    'Die Brechung entsteht, weil sich das Licht in verschiedenen Stoffen unterschiedlich schnell ausbreitet.',
  ),
  c2.srt(
    'reflexion-zeichenschritte',
    'Ordne die Schritte beim Zeichnen der Reflexion an einem ebenen Spiegel.',
    [
      'Spiegel und Auftreffpunkt zeichnen',
      'Das Einfallslot im Auftreffpunkt einzeichnen',
      'Den einfallenden Strahl einzeichnen und seinen Winkel zum Lot messen',
      'Denselben Winkel auf der anderen Seite des Lots abtragen',
      'Den reflektierten Strahl einzeichnen',
    ],
    'Man legt zuerst das Lot fest, misst dann den Einfallswinkel und trägt ihn spiegelbildlich ab. Der reflektierte Strahl verläuft entlang dieses Schenkels.',
    'Beim Zeichnen sollte man immer mit dem Lot arbeiten, nicht mit dem Winkel zur Spiegelfläche. So vermeidet man Fehler.',
  ),
  c2.ms(
    'brechung-aussagen',
    'Welche Aussagen über die Brechung des Lichts sind richtig?',
    [
      'Beim Übergang von Luft in Glas wird der Strahl zum Lot hin gebrochen.',
      'Beim Übergang von Glas in Luft wird der Strahl vom Lot weg gebrochen.',
      'Bei senkrechtem Einfall wird der Strahl nicht gebrochen.',
    ],
    ['Die Richtung des Strahls bleibt beim Übergang immer gleich.', 'Beim Übergang von Luft in Wasser wird der Strahl immer vom Lot weg gebrochen.'],
    'Beim Übergang in einen optisch dichteren Stoff knickt der Strahl zum Lot hin, beim Übergang in einen dünneren Stoff vom Lot weg. Bei senkrechtem Einfall liegt der Strahl auf dem Lot und ändert seine Richtung nicht.',
    'Wasser und Glas sind optisch dichter als Luft. Das erklärt zum Beispiel, warum ein Stab im Wasser geknickt aussieht.',
  ),
)

// ═══ ph-erg-optik-finsternisse-mondphasen (hs) ════════════════════════════════
const c3 = optikKit('finsternisse-mondphasen')
export const finsternisseMondphasen = c3.finish(
  { 'sonnenfinsternis-stellung': 'stellung', 'mondfinsternis-stellung': 'stellung' },
  c3.srt(
    'mondphasen-reihenfolge',
    'Ordne die Mondphasen in ihrer zeitlichen Reihenfolge. Beginne beim Neumond.',
    ['Neumond', 'zunehmende Sichel', 'zunehmender Halbmond', 'Vollmond', 'abnehmender Halbmond', 'abnehmende Sichel'],
    'Nach dem Neumond nimmt der sichtbare beleuchtete Teil zu, bis zum Vollmond. Danach wird er wieder kleiner. Nach etwa 29,5 Tagen beginnt der Ablauf von vorn.',
    'Die Mondphasen wiederholen sich jeden Monat. Das Wort Monat leitet sich vom Mond ab.',
  ),
  c3.pm(
    'stellung-phase',
    'Ordne jeder Stellung von Sonne, Erde und Mond die Mondphase zu.',
    [
      ['Der Mond steht zwischen Sonne und Erde', 'Neumond'],
      ['Die Erde steht etwa zwischen Sonne und Mond', 'Vollmond'],
      ['Sonne, Erde und Mond bilden einen rechten Winkel', 'Halbmond'],
    ],
    'Beim Neumond zeigt die unbeleuchtete Seite zur Erde. Beim Vollmond sehen wir die ganze beleuchtete Seite. Beim Halbmond sehen wir die Hälfte der beleuchteten Seite.',
    'Der Mond leuchtet nicht selbst, er wird von der Sonne beleuchtet. Immer ist die der Sonne zugewandte Hälfte hell.',
  ),
  c3.pm(
    'finsternis-arten',
    'Ordne jeder Finsternisart die passende Beschreibung zu.',
    [
      ['Sonnenfinsternis', 'Der Mond schiebt sich bei Neumond vor die Sonne'],
      ['Mondfinsternis', 'Der Mond läuft bei Vollmond durch den Erdschatten'],
      ['Totale Sonnenfinsternis', 'Der Beobachter liegt im Kernschatten des Mondes'],
      ['Partielle Sonnenfinsternis', 'Der Beobachter liegt im Halbschatten des Mondes'],
    ],
    'Bei der Sonnenfinsternis wirft der Mond seinen Schatten auf die Erde. Bei der Mondfinsternis fällt der Erdschatten auf den Mond. Im Kernschatten sieht man die Sonne total verdeckt, im Halbschatten nur teilweise.',
    'Eine Mondfinsternis ist von der ganzen Nachtseite der Erde zu sehen. Eine totale Sonnenfinsternis sieht man nur in einem schmalen Streifen.',
  ),
  c3.mc(
    'keine-finsternis-jeden-monat',
    'Warum gibt es nicht bei jedem Neumond eine Sonnenfinsternis?',
    'Die Mondbahn ist gegen die Erdbahn um etwa 5° geneigt. Der Neumond läuft meist über oder unter der Sonne vorbei.',
    ['Der Mond ist bei Neumond zu klein, um die Sonne zu verdecken.', 'Die Erde ist bei Neumond zu weit von der Sonne entfernt.', 'Der Mond ist bei Neumond nicht in Erdnähe.'],
    'Wegen der Neigung der Mondbahn liegen Sonne, Mond und Erde nur selten genau auf einer Linie. Das passiert nur, wenn der Neumond nahe einem Knoten der Mondbahn steht.',
    'Pro Jahr gibt es mindestens zwei und höchstens fünf Sonnenfinsternisse auf der Erde. An einem bestimmten Ort sieht man eine totale Sonnenfinsternis aber nur etwa alle 375 Jahre.',
  ),
  c3.mc(
    'sonnenfinsternis-sicherheit',
    'Wie beobachtet man eine Sonnenfinsternis sicher?',
    'Mit einer speziellen Sonnenfinsternisbrille mit geprüftem Filter.',
    ['Mit einer normalen Sonnenbrille.', 'Kurz durch ein Fernrohr ohne Filter.', 'Mit einem Stück Glas, das man über einer Kerze geschwärzt hat.'],
    'Das Sonnenlicht kann die Netzhaut dauerhaft schädigen, auch wenn die Sonne teilweise verdeckt ist. Normale Sonnenbrillen schwächen zu wenig ab. Sicher sind geprüfte Finsternisbrillen oder die Projektion des Sonnenbildes auf einen Schirm.',
    'Auch Fotoapparate und Ferngläser dürfen nur mit speziellen Sonnenfiltern auf die Sonne gerichtet werden.',
  ),
  c3.pm(
    'ursache-wirkung',
    'Ordne jeder Ursache die passende Wirkung zu.',
    [
      ['Der Mond umläuft die Erde', 'Wir sehen verschiedene beleuchtete Teile des Mondes (Phasen)'],
      ['Der Mond wird nur von der Sonne beleuchtet', 'Es ist immer genau eine Hälfte des Mondes hell'],
      ['Der Mond liegt im Kernschatten der Erde', 'Er verdunkelt sich und färbt sich oft rötlich'],
      ['Der Mond verdeckt die Sonne vollständig', 'Der Tag wird zur Dämmerung, die Korona wird sichtbar'],
    ],
    'Die Phasen entstehen durch die wechselnde Stellung des Mondes zur Sonne, nicht durch den Erdschatten. Im Erdschatten erreicht den Mond nur rotes Licht, das durch die Erdatmosphäre gebrochen wird.',
    'Bei einer totalen Mondfinsternis färbt das gebrochene Licht der Erdatmosphäre den Mond rötlich. Das ist ein Abglanz aller Sonnenauf- und -untergänge auf der Erde.',
    ['Ursache', 'Wirkung'],
  ),
  c3.val(
    'vollmonde-anzahl',
    'Die Mondphasen wiederholen sich nach etwa 29,5 Tagen. Wie viele Vollmonde gibt es ungefähr in 295 Tagen?',
    10,
    'Vollmonde',
    'integer',
    '295 Tage : 29,5 Tage = 10. Es gibt in 295 Tagen etwa 10 Vollmonde.',
    'Die genaue Zeit von Vollmond zu Vollmond heißt synodischer Monat. Er ist etwas länger als der Umlauf des Mondes um die Erde, weil sich die Erde inzwischen weiterbewegt hat.',
  ),
  c3.click(
    'sonnenfinsternis-stellung',
    {
      question:
        'Der Mond umkreist die Erde E bei (0 | 0) auf einer Bahn mit dem Radius 3 Kästchen. Die Sonne steht weit links auf der Linie y = 0 (Sonne bei (−8 | 0)). Tippe die Stelle der Mondbahn an, an der der Mond bei einer Sonnenfinsternis steht.',
      x: -3,
      y: 0,
      xRange: [-9, 4],
      yRange: [-4, 4],
      cellSize: 30,
      markers: [
        { x: 0, y: 0, label: 'E' },
        { x: -8, y: 0, label: 'Sonne' },
      ],
      solution: 'Der Mond steht bei (−3 | 0), zwischen Sonne und Erde.',
      explanation: 'Bei einer Sonnenfinsternis steht der Mond zwischen Sonne und Erde. Von der Erde bei (0 | 0) aus liegt die Sonne links, der Mond bei (−3 | 0) auf der Bahn in Richtung Sonne.',
      instruction: 'Tippe auf die Stelle des Mondes:',
    },
    'Die Mondstellung zwischen Sonne und Erde ist Neumond. Der Schatten des Mondes trifft dann einen Teil der Erde.',
  ),
  c3.click(
    'mondfinsternis-stellung',
    {
      question:
        'Der Mond umkreist die Erde E bei (0 | 0) auf einer Bahn mit dem Radius 3 Kästchen. Die Sonne steht weit links auf der Linie y = 0 (Sonne bei (−8 | 0)). Tippe die Stelle der Mondbahn an, an der der Mond bei einer Mondfinsternis steht.',
      x: 3,
      y: 0,
      xRange: [-9, 4],
      yRange: [-4, 4],
      cellSize: 30,
      markers: [
        { x: 0, y: 0, label: 'E' },
        { x: -8, y: 0, label: 'Sonne' },
      ],
      solution: 'Der Mond steht bei (3 | 0), hinter der Erde im Erdschatten.',
      explanation: 'Bei einer Mondfinsternis läuft der Mond durch den Erdschatten. Der Schatten liegt auf der der Sonne abgewandten Seite, also rechts von der Erde bei (3 | 0).',
      instruction: 'Tippe auf die Stelle des Mondes:',
    },
    'Die Mondfinsternis tritt immer bei Vollmond auf, weil der Mond dann der Sonne gegenüber steht.',
  ),
  c3.srt(
    'totale-finsternis-ablauf',
    'Ordne den Ablauf einer totalen Sonnenfinsternis in der richtigen Reihenfolge.',
    [
      'Der Mond schiebt sich langsam vor die Sonne (partielle Phase)',
      'Die Sonne wird zu einer schmalen Sichel',
      'Totalität: Die Sonne ist ganz bedeckt, die Korona ist sichtbar',
      'Die Sonne taucht auf der anderen Seite wieder auf',
      'Die volle Sonne scheint wieder',
    ],
    'Die Finsternis beginnt mit der partiellen Phase. In der Totalität ist es mitten am Tag dunkel. Danach verläuft alles in umgekehrter Weise.',
    'Die Totalität dauert höchstens etwa 7 Minuten. In Deutschland ist die nächste totale Sonnenfinsternis erst im Jahr 2081 zu sehen.',
  ),
  c3.txt(
    'begriff-kernschatten',
    'Wie nennt man den Teil des Schattens, in dem das Licht der Sonne völlig verdeckt ist?',
    ['Kernschatten', 'der Kernschatten'],
    'Im Kernschatten ist die Lichtquelle völlig verdeckt.',
    'Um den Kernschatten herum liegt der Halbschatten. Dort ist ein Teil der Sonnenscheibe noch sichtbar.',
  ),
  c3.txt(
    'begriff-halbschatten',
    'Wie nennt man den Bereich um den Kernschatten, in dem nur ein Teil der Lichtquelle verdeckt wird?',
    ['Halbschatten', 'der Halbschatten'],
    'In diesem Bereich ist nur ein Teil der Sonne verdeckt. Er heißt Halbschatten.',
    'Im Halbschatten des Mondes sieht man eine partielle Sonnenfinsternis. Die Sonne erscheint als Sichel.',
  ),
  c3.ms(
    'aussagen-mond',
    'Welche Aussagen über den Mond sind richtig?',
    [
      'Der Mond leuchtet nicht selbst, er wird von der Sonne beleuchtet.',
      'Eine Mondfinsternis ist von der ganzen Nachtseite der Erde aus zu sehen.',
      'Eine totale Sonnenfinsternis sieht man nur in einem schmalen Streifen auf der Erde.',
    ],
    ['Bei Neumond sieht man die ganze beleuchtete Mondseite.', 'Die Mondphasen entstehen durch den Schatten der Erde auf dem Mond.'],
    'Bei Neumond zeigt die unbeleuchtete Seite zur Erde. Der Erdschatten spielt nur bei Mondfinsternissen eine Rolle, nicht bei den Phasen.',
    'Dass die Phasen vom Erdschatten kommen, ist ein verbreiteter Irrtum. Die Phasen entstehen, weil wir die beleuchtete Hälfte aus wechselnden Blickwinkeln sehen.',
  ),
  c3.mc(
    'sichel-zunehmend',
    'In Deutschland ist abends am Himmel eine Mondsichel zu sehen, deren beleuchtete Seite rechts liegt. Wie geht es in den nächsten Tagen weiter?',
    'Der Mond nimmt zu, in etwa einer Woche ist Halbmond.',
    ['Der Mond nimmt ab, in einer Woche ist Neumond.', 'Der Mond ist bereits Vollmond und wird nur schwächer sichtbar.', 'Der Mond bleibt gleich, nur die Sicht ändert sich.'],
    'Auf der Nordhalbkugel hat der zunehmende Mond die beleuchtete Seite rechts. Die Sichel wird in den folgenden Tagen größer und erreicht nach etwa einer Woche den Halbmond.',
    'Als Gedächtnisstütze: Der zunehmende Mond hat die Form eines kleinen z. Beim abnehmenden Mond sieht man ein a.',
  ),
  c3.cl(
    'luecke-stellung',
    'Ergänze die Sätze zu den Mondphasen.',
    ['Bei ', ' steht der Mond zwischen Sonne und Erde. Bei ', ' steht die Erde etwa zwischen Sonne und Mond.'],
    [['Neumond'], ['Vollmond']],
    'Beim Neumond steht der Mond bei der Sonne am Himmel, beim Vollmond gegenüber der Sonne.',
    'Zu Neumond und Vollmond kann es Finsternisse geben, aber nur, wenn die drei Körper genau auf einer Linie stehen.',
  ),
)

// ═══ ph-erg-optik-bildkonstruktion-linse-einfach (hs) ═════════════════════════
const c4 = optikKit('bildkonstruktion-linse-einfach')
export const bildkonstruktionLinseEinfach = c4.finish(
  { 'konstruktion-weit-aussen': 'weit-aussen', 'bild-weit-aussen': 'weit-aussen' },
  c4.ray(
    'konstruktion-weit-aussen',
    {
      question:
        'Eine Kerze (Pfeil, 2 Kästchen hoch) steht 6 Kästchen vor einer Sammellinse mit der Brennweite 2 Kästchen (F und F′ sind markiert). Zeichne hinter der Linse den Parallelstrahl und den Brennstrahl von der Pfeilspitze.',
      element: 'convexLens',
      mode: 'construct',
      objectDistance: 6,
      objectHeight: 2,
      focalLength: 2,
      rays: ['parallel', 'focal'],
      solution: 'Der Parallelstrahl läuft hinter der Linse durch F′, der Brennstrahl danach parallel zur Achse.',
      explanation:
        'Der Parallelstrahl trifft die Linse in Höhe der Spitze und wird durch den hinteren Brennpunkt F′ gelenkt. Der Brennstrahl geht durch den vorderen Brennpunkt und verlässt die Linse parallel zur Achse unterhalb der Achse. Beide treffen sich hinter der Linse.',
    },
    'Parallelstrahl und Brennstrahl sind zwei von drei Strahlen, die man leicht zeichnen kann. Ihr Schnittpunkt ist die Spitze des Bildes.',
  ),
  c4.ray(
    'konstruktion-drei-strahlen',
    {
      question:
        'Ein Pfeil (1 Kästchen hoch) steht 4 Kästchen vor einer Sammellinse mit der Brennweite 2 Kästchen (F und F′ sind markiert). Zeichne alle drei besonderen Strahlen von der Pfeilspitze: Parallelstrahl, Mittelpunktstrahl und Brennstrahl.',
      element: 'convexLens',
      mode: 'construct',
      objectDistance: 4,
      objectHeight: 1,
      focalLength: 2,
      rays: ['parallel', 'focal', 'central'],
      solution: 'Alle drei Strahlen schneiden sich hinter der Linse im Bild der Spitze, 4 Kästchen hinter der Linse und 1 Kästchen unter der Achse.',
      explanation:
        'Der Parallelstrahl läuft durch F′, der Mittelpunktstrahl geradeaus durch die Linsenmitte, der Brennstrahl parallel zur Achse. Bei g = 2f schneiden sich alle drei in einem Punkt, der 4 Kästchen hinter der Linse liegt. Das Bild ist gleich groß und umgekehrt.',
    },
    'Der Mittelpunktstrahl geht ungebrochen durch die Linse. Dass sich alle drei Strahlen in einem Punkt schneiden, ist eine gute Kontrolle für die Zeichnung.',
  ),
  c4.ray(
    'bild-weit-aussen',
    {
      question:
        'Eine Figur (Pfeil, 4 Kästchen hoch) steht 6 Kästchen vor einer Sammellinse mit der Brennweite 2 Kästchen. Markiere die Lage der Bildspitze.',
      element: 'convexLens',
      mode: 'image',
      objectDistance: 6,
      objectHeight: 4,
      focalLength: 2,
      solution: 'Die Bildspitze liegt 3 Kästchen hinter der Linse und 2 Kästchen unter der Achse.',
      explanation:
        'Der Gegenstand steht außerhalb der doppelten Brennweite. Das Bild liegt zwischen F′ und 2F′, hier bei b = 3 Kästchen. Es ist umgekehrt und verkleinert: Die Spitze liegt 2 Kästchen unter der Achse.',
    },
    'Steht der Gegenstand außerhalb der doppelten Brennweite, entsteht ein umgekehrtes, verkleinertes, reelles Bild. So arbeitet ein Fotoapparat.',
  ),
  c4.ray(
    'bild-zwischen-f-und-2f',
    {
      question:
        'Ein Dia (Pfeil, 1 Kästchen hoch) steht 3 Kästchen vor einer Sammellinse mit der Brennweite 2 Kästchen. Markiere die Lage der Bildspitze.',
      element: 'convexLens',
      mode: 'image',
      objectDistance: 3,
      objectHeight: 1,
      focalLength: 2,
      solution: 'Die Bildspitze liegt 6 Kästchen hinter der Linse und 2 Kästchen unter der Achse.',
      explanation:
        'Der Gegenstand steht zwischen f und 2f. Das Bild liegt hinter 2f, hier bei b = 6 Kästchen. Es ist umgekehrt und doppelt so hoch wie der Gegenstand. Die Spitze liegt 2 Kästchen unter der Achse.',
    },
    'Zwischen f und 2f erzeugt eine Sammellinse ein vergrößertes, umgekehrtes, reelles Bild. Ein Beamer nutzt genau diesen Fall.',
  ),
  c4.ray(
    'bild-lupe',
    {
      question:
        'Eine Briefmarke (Pfeil, 1 Kästchen hoch) liegt 1 Kästchen vor einer Sammellinse mit der Brennweite 2 Kästchen und wird durch die Linse betrachtet. Markiere die Lage der Bildspitze.',
      element: 'convexLens',
      mode: 'image',
      objectDistance: 1,
      objectHeight: 1,
      focalLength: 2,
      solution: 'Die Bildspitze liegt 2 Kästchen vor der Linse (auf der Gegenstandsseite) und 2 Kästchen über der Achse.',
      explanation:
        'Der Gegenstand steht innerhalb der Brennweite. Die Strahlen laufen hinter der Linse auseinander, ihre Verlängerungen treffen sich 2 Kästchen vor der Linse. Das Bild ist aufrecht, virtuell und doppelt so hoch.',
    },
    'Innerhalb der Brennweite wirkt eine Sammellinse als Lupe. Das virtuelle Bild liegt auf derselben Seite wie der Gegenstand.',
  ),
  c4.pm(
    'bildeigenschaften',
    'Ordne jeder Lage des Gegenstands (Brennweite f) die Bildeigenschaften zu.',
    [
      ['Gegenstand weiter als 2f entfernt', 'reell, umgekehrt, verkleinert'],
      ['Gegenstand genau bei 2f', 'reell, umgekehrt, gleich groß'],
      ['Gegenstand zwischen f und 2f', 'reell, umgekehrt, vergrößert'],
      ['Gegenstand innerhalb von f', 'virtuell, aufrecht, vergrößert'],
    ],
    'Nähert man den Gegenstand der Linse, wird das Bild größer. Innerhalb der Brennweite kehrt sich das Bild um und wird virtuell.',
    'Reell heißt, dass sich das Bild auf einem Schirm auffangen lässt. Virtuelle Bilder erscheinen nur, wenn man durch die Linse schaut.',
  ),
  c4.pm(
    'anwendungen-lage',
    'Ordne jedem Gerät die zutreffende Anordnung zu.',
    [
      ['Fotoapparat', 'Gegenstand weit außerhalb von 2f, kleines reelles Bild auf dem Sensor'],
      ['Beamer', 'Bildvorlage zwischen f und 2f, stark vergrößertes Bild auf der Leinwand'],
      ['Lupe', 'Gegenstand innerhalb von f, aufrechtes virtuelles Bild'],
      ['Auge', 'Gegenstand weit entfernt, kleines umgekehrtes Bild auf der Netzhaut'],
    ],
    'Alle vier Geräte nutzen eine Sammellinse mit anderen Abständen. Beim Fotoapparat und beim Auge entsteht ein kleines Bild, beim Beamer ein großes, bei der Lupe ein virtuelles.',
    'Das Bild auf der Netzhaut steht auf dem Kopf. Das Gehirn dreht es automatisch wieder richtig.',
  ),
  c4.srt(
    'konstruktionsschritte',
    'Ordne die Schritte der Bildkonstruktion an einer Sammellinse.',
    [
      'Linse, Achse, beide Brennpunkte und den Gegenstand zeichnen',
      'Den Parallelstrahl von der Gegenstandsspitze zur Linse und durch den hinteren Brennpunkt zeichnen',
      'Den Mittelpunktstrahl durch die Linsenmitte zeichnen',
      'Den Schnittpunkt der Strahlen als Bildspitze markieren',
      'Vom Bildpunkt aus ein Lot zur Achse zeichnen: Das ist das Bild',
    ],
    'Man zeichnet erst die Anordnung, dann zwei der drei besonderen Strahlen. Wo sie sich schneiden, liegt die Bildspitze. Das Lot zur Achse liefert die Bildgröße.',
    'Es genügen zwei der drei besonderen Strahlen. Der dritte dient zur Kontrolle.',
  ),
  c4.click(
    'bildpunkt-schnittpunkt',
    {
      question:
        'Die Linsenmitte liegt bei (0 | 0), der Brennpunkt F′ hinter der Linse bei (2 | 0), die Pfeilspitze bei (−4 | 2). Der Parallelstrahl trifft die Linse bei (0 | 2) und läuft durch F′. Der Mittelpunktstrahl läuft geradeaus durch (0 | 0). Tippe auf den Bildpunkt, in dem sich beide Strahlen schneiden.',
      x: 4,
      y: -2,
      xRange: [-5, 5],
      yRange: [-3, 3],
      cellSize: 34,
      markers: [
        { x: 0, y: 0, label: 'O' },
        { x: 2, y: 0, label: "F'" },
        { x: -4, y: 2, label: 'P' },
      ],
      solution: 'Der Bildpunkt liegt bei (4 | −2).',
      explanation:
        'Der Parallelstrahl läuft von (0 | 2) durch (2 | 0) weiter nach (4 | −2). Der Mittelpunktstrahl läuft von (−4 | 2) durch (0 | 0) weiter nach (4 | −2). Beide erreichen den Punkt (4 | −2).',
      instruction: 'Tippe auf den Schnittpunkt der beiden Strahlen:',
    },
    'Der Schnittpunkt der Strahlen ist das Bild eines Punktes. Alle anderen Strahlen, die von der Spitze ausgehen, laufen ebenfalls dort zusammen.',
  ),
  c4.mc(
    'mittelpunktstrahl',
    'Was geschieht mit dem Mittelpunktstrahl an einer dünnen Sammellinse?',
    'Er läuft ungebrochen durch die Linsenmitte weiter.',
    ['Er wird durch den Brennpunkt gelenkt.', 'Er wird parallel zur Achse abgelenkt.', 'Er wird an der Linse total reflektiert.'],
    'In der Mitte verhält sich die dünne Linse wie eine dünne Glasplatte mit parallelen Flächen. Der Strahl wird kaum versetzt und geht geradeaus weiter.',
    'Der Parallelstrahl geht durch den Brennpunkt, der Brennstrahl danach parallel zur Achse und der Mittelpunktstrahl ohne Richtungsänderung.',
  ),
  c4.mc(
    'bild-schirm',
    'Welches Bild lässt sich auf einem Schirm auffangen?',
    'Ein reelles Bild, bei dem sich die Lichtstrahlen wirklich schneiden.',
    ['Ein virtuelles Bild, wie es die Lupe zeigt.', 'Jedes Bild, das man durch die Linse sieht.', 'Nur ein aufrechtes Bild.'],
    'Ein reelles Bild entsteht dort, wo sich die Strahlen tatsächlich treffen. Man kann es auf einen Schirm projizieren. Virtuelle Bilder entstehen nur scheinbar aus den Verlängerungen der Strahlen.',
    'Beamer und Kino zeigen reelle Bilder auf einer Leinwand. Das Bild der Lupe sieht man nur durch die Linse.',
  ),
  c4.ms(
    'lupe-aussagen',
    'Welche Aussagen über die Lupe sind richtig?',
    [
      'Der Gegenstand steht innerhalb der Brennweite.',
      'Das Bild ist aufrecht und vergrößert.',
      'Das Bild der Lupe ist virtuell.',
    ],
    ['Das Bild der Lupe lässt sich auf einem Schirm auffangen.', 'Der Gegenstand steht weiter als die doppelte Brennweite von der Lupe entfernt.'],
    'Bei der Lupe liegt der Gegenstand innerhalb der Brennweite. Das Bild ist virtuell, aufrecht und vergrößert und kann nicht auf einem Schirm aufgefangen werden.',
    'Je kleiner die Brennweite der Lupe, desto stärker ist die Vergrößerung. Starke Lupen haben deshalb eine stärker gewölbte Linse.',
  ),
  c4.pm(
    'abstand-wirkung',
    'Ordne jeder Ursache die Wirkung zu.',
    [
      ['Der Gegenstand steht sehr weit weg', 'Das Bild ist klein und liegt fast im Brennpunkt'],
      ['Der Gegenstand rückt näher an die Linse', 'Das Bild wird größer und rückt von der Linse weg'],
      ['Der Gegenstand steht genau im Brennpunkt', 'Es entsteht kein Bild, die Strahlen laufen parallel'],
      ['Der Gegenstand steht innerhalb der Brennweite', 'Man sieht ein aufrechtes, virtuelles Bild'],
    ],
    'Je näher der Gegenstand kommt, desto weiter hinten entsteht das Bild und desto größer wird es. Im Brennpunkt verlassen die Strahlen die Linse parallel, es gibt kein Bild.',
    'Aus diesem Verhalten ergibt sich die Wirkung der Linse in Alltagsgeräten: Mit dem Verschieben der Linse stellt man scharf.',
    ['Ursache', 'Wirkung'],
  ),
  c4.txt(
    'begriff-parallelstrahl',
    'Wie heißt der Strahl, der parallel zur Achse auf die Sammellinse fällt und hinter der Linse durch den Brennpunkt läuft?',
    ['Parallelstrahl', 'der Parallelstrahl'],
    'Der Strahl, der parallel zur Achse einfällt, heißt Parallelstrahl.',
    'Die beiden anderen besonderen Strahlen heißen Brennstrahl und Mittelpunktstrahl.',
  ),
  c4.txt(
    'begriff-reelles-bild',
    'Wie nennt man ein Bild, das man auf einem Schirm auffangen kann?',
    ['reelles Bild', 'reell', 'reelles', 'ein reelles Bild'],
    'Ein Bild, das sich auf einem Schirm auffangen lässt, ist ein reelles Bild.',
    'Das Gegenteil ist das virtuelle Bild, das man nur sieht, wenn man durch die Linse oder in den Spiegel schaut.',
  ),
  c4.cl(
    'luecke-lupe',
    'Ergänze die Sätze zur Lupe.',
    ['Bei der Lupe steht der Gegenstand ', ' der Brennweite. Das Bild ist ', ' und vergrößert.'],
    [['innerhalb', 'in'], ['aufrecht']],
    'Die Lupe ist eine Sammellinse, bei der der Gegenstand näher als die Brennweite steht. Das Bild ist aufrecht und vergrößert.',
    'Ein Schmuckstück oder eine Briefmarke hält man dicht an die Lupe. Dann erkennt man mehr Einzelheiten.',
  ),
)

// ═══ ph-erg-optik-fernrohr-mikroskop (hs) ═════════════════════════════════════
const c5 = optikKit('fernrohr-mikroskop')
export const fernrohrMikroskop = c5.finish(
  { 'fernrohr-vergroesserung': 'fernrohr-v', 'okular-brennweite': 'fernrohr-v' },
  c5.pm(
    'bauteile-aufgaben',
    'Ordne jedem Bauteil seine Aufgabe zu.',
    [
      ['Objektiv', 'sammelt Licht und erzeugt ein reelles Zwischenbild'],
      ['Okular', 'vergrößert das Zwischenbild wie eine Lupe'],
      ['Tubus', 'hält die Linsen im richtigen Abstand'],
      ['Hauptspiegel (Spiegelteleskop)', 'sammelt das Licht und bündelt es im Brennpunkt'],
    ],
    'Fernrohr und Mikroskop arbeiten mit zwei Stufen. Das Objektiv erzeugt ein Zwischenbild, das Okular betrachtet es wie eine Lupe. Beim Spiegelteleskop übernimmt der Hohlspiegel die Rolle des Objektivs.',
    'Das Objektiv ist die Linse beim Gegenstand, das Okular die Linse beim Auge. Der Name Okular kommt vom lateinischen Wort für Auge.',
  ),
  c5.pm(
    'typen-merkmale',
    'Ordne jedem Gerät sein Merkmal zu.',
    [
      ['Kepler-Fernrohr', 'zwei Sammellinsen, das Bild steht auf dem Kopf'],
      ['Galilei-Fernrohr', 'Sammellinse als Objektiv und Zerstreuungslinse als Okular, aufrechtes Bild'],
      ['Spiegelteleskop', 'Hohlspiegel statt einer großen Objektivlinse'],
      ['Mikroskop', 'Objektiv mit kleiner Brennweite, das Okular wirkt als Lupe'],
    ],
    'Das Kepler-Fernrohr liefert ein umgekehrtes Bild, was in der Astronomie nicht stört. Das Galilei-Fernrohr ist kurz und zeigt aufrechte Bilder. Große Teleskope nutzen Spiegel. Im Mikroskop wird zweimal vergrößert.',
    'Galileo Galilei baute 1609 sein Fernrohr nach niederländischen Vorbildern. Johannes Kepler beschrieb wenig später die Bauart mit zwei Sammellinsen.',
  ),
  c5.val(
    'fernrohr-vergroesserung',
    'Ein Fernrohr hat ein Objektiv mit der Brennweite 1 000 mm und ein Okular mit der Brennweite 25 mm. Die Vergrößerung ist das Verhältnis der beiden Brennweiten (Objektiv : Okular). Wie groß ist sie?',
    40,
    '-fach',
    'integer',
    'V = 1 000 mm : 25 mm = 40. Das Fernrohr vergrößert 40-fach.',
    'Mit einem Okular kürzerer Brennweite erhält man eine stärkere Vergrößerung. Sehr starke Vergrößerung zeigt aber ein dunkleres und unruhigeres Bild.',
  ),
  c5.val(
    'okular-brennweite',
    'Ein Fernrohr mit einer Objektivbrennweite von 600 mm soll 60-fach vergrößern (V = Objektivbrennweite : Okularbrennweite). Welche Brennweite muss das Okular haben?',
    10,
    'mm',
    'integer',
    'Aus V = f(Objektiv) : f(Okular) folgt f(Okular) = 600 mm : 60 = 10 mm.',
    'Bei Fernrohren tauscht man oft nur das Okular, um die Vergrößerung zu ändern. Das Objektiv bleibt fest eingebaut.',
  ),
  c5.val(
    'mikroskop-vergroesserung',
    'Ein Mikroskop hat ein Objektiv mit 40-facher und ein Okular mit 10-facher Vergrößerung. Die Gesamtvergrößerung ist das Produkt beider Werte. Wie groß ist sie?',
    400,
    '-fach',
    'integer',
    'Gesamtvergrößerung = 40 · 10 = 400. Das Bild erscheint 400-mal größer als der Gegenstand.',
    'Im Mikroskop wird das Bild zweimal vergrößert: vom Objektiv zum Zwischenbild und vom Okular zum endgültigen Bild.',
  ),
  c5.ray(
    'okular-als-lupe',
    {
      question:
        'Das Okular eines Fernrohrs wirkt wie eine Lupe. Es ist als Sammellinse mit der Brennweite 4 Kästchen gezeichnet. Das Zwischenbild (Pfeil, 1 Kästchen hoch) steht 2 Kästchen vor dem Okular. Markiere die Lage der Bildspitze, die das Auge sieht.',
      element: 'convexLens',
      mode: 'image',
      objectDistance: 2,
      objectHeight: 1,
      focalLength: 4,
      solution: 'Die Bildspitze liegt 4 Kästchen vor der Linse und 2 Kästchen über der Achse.',
      explanation:
        'Das Zwischenbild steht innerhalb der Brennweite des Okulars. Aus 1/f = 1/g + 1/b folgt 1/b = 1/4 − 1/2 = −1/4, also b = −4 Kästchen. Das Bild ist virtuell, aufrecht und doppelt so hoch, die Spitze liegt 2 Kästchen über der Achse.',
    },
    'Das Okular nutzt das Zwischenbild wie einen Gegenstand. Es erzeugt ein virtuelles, vergrößertes Bild, das das Auge betrachtet.',
  ),
  c5.ray(
    'objektiv-zwischenbild',
    {
      question:
        'Das Objektiv eines Mikroskops ist als Sammellinse mit der Brennweite 2 Kästchen gezeichnet. Ein Präparat (Pfeil, 2 Kästchen hoch) steht 3 Kästchen vor dem Objektiv. Markiere die Lage der Bildspitze des Zwischenbildes.',
      element: 'convexLens',
      mode: 'image',
      objectDistance: 3,
      objectHeight: 2,
      focalLength: 2,
      solution: 'Die Bildspitze liegt 6 Kästchen hinter dem Objektiv und 4 Kästchen unter der Achse.',
      explanation:
        'Aus 1/f = 1/g + 1/b folgt 1/b = 1/2 − 1/3 = 1/6, also b = 6 Kästchen. Das Zwischenbild ist reell, umgekehrt und dreifach so hoch wie das Präparat (b : g = 2). Die Spitze liegt 4 Kästchen unter der Achse.',
    },
    'Das Präparat steht beim Mikroskop knapp außerhalb der Brennweite des Objektivs. So entsteht ein stark vergrößertes, reelles Zwischenbild.',
  ),
  c5.mc(
    'aufrechtes-bild',
    'Welches Gerät liefert ein aufrechtes Bild?',
    'das Galilei-Fernrohr',
    ['das Kepler-Fernrohr', 'das einfache Spiegelteleskop nach Newton', 'das Mikroskop'],
    'Das Galilei-Fernrohr hat als Okular eine Zerstreuungslinse und zeigt ein aufrechtes Bild. Kepler-Fernrohr, Spiegelteleskop und Mikroskop zeigen umgekehrte Bilder.',
    'Für den Blick auf Sterne und Planeten ist ein umgekehrtes Bild kein Nachteil. Für Beobachtungen auf der Erde nutzt man Fernrohre mit zusätzlichen Prismen.',
  ),
  c5.mc(
    'objektiv-aufgabe',
    'Welche Aufgabe hat das Objektiv eines Fernrohrs vor allem?',
    'Es sammelt viel Licht und erzeugt ein Zwischenbild.',
    ['Es dreht das Bild um und färbt es ein.', 'Es verkleinert das Bild für das Auge.', 'Es hält Staub vom Okular fern.'],
    'Je größer das Objektiv, desto mehr Licht wird gesammelt. Deshalb sieht man mit großen Fernrohren auch lichtschwache Objekte. Das Zwischenbild wird dann vom Okular vergrößert.',
    'Die Größe des Objektivs bestimmt, wie lichtstark ein Fernrohr ist. Die Vergrößerung allein macht ein Fernrohr nicht gut.',
  ),
  c5.srt(
    'strahlengang-fernrohr',
    'Ordne den Weg des Lichts im Fernrohr in der richtigen Reihenfolge.',
    ['Licht vom fernen Stern', 'Objektiv, eine große Sammellinse', 'Zwischenbild in der Brennebene', 'Okular, das wie eine Lupe wirkt', 'Auge des Beobachters'],
    'Das Licht läuft durch das Objektiv, es entsteht ein Zwischenbild. Das Okular vergrößert dieses Bild, und das Auge sieht das Endbild.',
    'Das Zwischenbild liegt etwa im Brennpunkt des Objektivs, weil der Stern sehr weit entfernt ist.',
  ),
  c5.ms(
    'aussagen-geraete',
    'Welche Aussagen über Fernrohr und Mikroskop sind richtig?',
    [
      'Mikroskop und Fernrohr haben beide ein Objektiv und ein Okular.',
      'Das Okular wirkt wie eine Lupe.',
      'Die Vergrößerung ergibt sich aus Brennweiten oder aus dem Produkt der Einzelvergrößerungen.',
    ],
    ['Beim Fernrohr ist das Objektiv die Linse direkt am Auge.', 'Ein Mikroskop beobachtet weit entfernte Sterne.'],
    'Bei beiden Geräten wirken Objektiv und Okular zusammen. Das Objektiv liegt beim Gegenstand, das Okular beim Auge. Mikroskope sind für sehr kleine Dinge in der Nähe gebaut, Fernrohre für ferne Gegenstände.',
    'Die Zusammenarbeit von zwei Linsen ermöglicht Vergrößerungen, die eine einzelne Lupe nicht erreicht.',
  ),
  c5.pm(
    'anwendung-geraet',
    'Ordne jeder Beobachtung das passende Gerät zu.',
    [
      ['Zellen in einem Wassertropfen betrachten', 'Mikroskop'],
      ['Krater des Mondes beobachten', 'Fernrohr'],
      ['Sehr lichtschwache, ferne Galaxien beobachten', 'großes Spiegelteleskop'],
      ['Die Beine eines Käfers vergrößert ansehen', 'Lupe'],
    ],
    'Für sehr kleine Dinge nutzt man das Mikroskop, für ferne Himmelskörper Fernrohr oder Teleskop. Für lichtschwache Objekte braucht man große Spiegel. Für einfache Beobachtungen im Alltag genügt eine Lupe.',
    'Die Wahl des Geräts hängt von der Größe des Gegenstands, seiner Entfernung und seiner Helligkeit ab.',
  ),
  c5.txt(
    'begriff-okular',
    'Wie heißt die Linse eines Fernrohrs oder Mikroskops, die dem Auge am nächsten ist?',
    ['Okular', 'das Okular'],
    'Die Linse beim Auge heißt Okular.',
    'Okulare lassen sich oft austauschen. So kann man die Vergrößerung ändern.',
  ),
  c5.txt(
    'begriff-objektiv',
    'Wie heißt die Linse eines Fernrohrs oder Mikroskops, die dem Gegenstand am nächsten ist?',
    ['Objektiv', 'das Objektiv'],
    'Die Linse beim Gegenstand heißt Objektiv.',
    'Bei Mikroskopen sitzen oft mehrere Objektive mit verschiedener Vergrößerung auf einem drehbaren Revolver.',
  ),
  c5.cl(
    'luecke-spiegelteleskop',
    'Ergänze die Sätze zum Spiegelteleskop.',
    ['Beim Spiegelteleskop sammelt ein ', ' das Licht. Das Okular wirkt wie eine ', '.'],
    [['Hohlspiegel', 'Spiegel'], ['Lupe']],
    'Ein Hohlspiegel bündelt das Licht im Brennpunkt. Dort betrachtet man das Bild mit einem Okular, das wie eine Lupe wirkt.',
    'Große Teleskope wie das Very Large Telescope in Chile haben Hauptspiegel mit mehreren Metern Durchmesser.',
  ),
  c5.bar(
    'vergroesserung-balken',
    {
      question:
        'Ein Mikroskop hat ein Okular mit 10-facher Vergrößerung. Es gibt drei Objektive: 5-fach, 10-fach und 20-fach. Zeichne ein Säulendiagramm der Gesamtvergrößerung (Produkt aus Objektiv- und Okularvergrößerung).',
      categories: ['Objektiv 5x', 'Objektiv 10x', 'Objektiv 20x'],
      data: [50, 100, 200],
      yMax: 250,
      step: 50,
      yLabel: 'Gesamtvergrößerung',
      solution: '50-fach, 100-fach und 200-fach.',
      explanation: 'Die Gesamtvergrößerung ist das Produkt: 5 · 10 = 50, 10 · 10 = 100, 20 · 10 = 200. Mit jedem stärkeren Objektiv wächst sie im gleichen Verhältnis.',
    },
    'Wechselt man das Objektiv, ändert sich die Gesamtvergrößerung im Verhältnis der Objektivvergrößerungen. Das Okular bleibt gleich.',
  ),
)

// ═══ ph-erg-optik-em-spektrum-einordnen (hs) ══════════════════════════════════
const c6 = optikKit('em-spektrum-einordnen')
const emIcon = (): Task => ({
  ...iconBelongTask({
    question: 'Welches Gerät nutzt vor allem Mikrowellen, um etwas zu erwärmen?',
    options: [
      { id: 'a', label: 'Mikrowellenherd', icon: '🍲' },
      { id: 'b', label: 'Röntgengerät', icon: '🩻' },
      { id: 'c', label: 'Solarium', icon: '☀️' },
      { id: 'd', label: 'Radio', icon: '📻' },
    ],
    correctId: 'a',
    solution: 'Mikrowellenherd',
    explanation: 'Im Mikrowellenherd erwärmen Mikrowellen vor allem das Wasser im Essen. Das Röntgengerät nutzt Röntgenstrahlen, das Solarium UV-Licht und das Radio Radiowellen.',
    fachwissen: { text: 'Mikrowellen haben Wellenlängen von einigen Zentimetern. Sie bringen Wassermoleküle zum Schwingen, dadurch wird das Essen warm.' },
    dedupeKey: c6.key('mikrowellenherd-icon'),
  }),
})

export const emSpektrumEinordnen = c6.finish(
  {},
  c6.srt(
    'reihenfolge-wellenlaenge',
    'Ordne die Strahlungsarten nach ihrer Wellenlänge. Beginne mit der größten Wellenlänge.',
    ['Radiowellen', 'Mikrowellen', 'Infrarotstrahlung', 'sichtbares Licht', 'Ultraviolettstrahlung', 'Röntgenstrahlung', 'Gammastrahlung'],
    'Radiowellen haben die größte Wellenlänge, Gammastrahlung die kleinste. Das sichtbare Licht liegt nur in einem sehr kleinen Ausschnitt zwischen Infrarot und Ultraviolett.',
    'Je kleiner die Wellenlänge, desto größer die Frequenz. Radiowellen schwingen langsam, Gammastrahlung extrem schnell.',
  ),
  emIcon,
  c6.pm(
    'strahlung-verwendung',
    'Ordne jeder Strahlungsart eine Anwendung zu.',
    [
      ['Radiowellen', 'Rundfunk und Fernsehen'],
      ['Mikrowellen', 'Erwärmen von Essen im Mikrowellenherd'],
      ['Infrarotstrahlung', 'Wärmebildkamera und Fernbedienung'],
      ['Ultraviolettstrahlung', 'Bräunen der Haut und Entkeimen von Wasser'],
      ['Röntgenstrahlung', 'Durchleuchten von Knochen'],
    ],
    'Jede Strahlungsart hat Eigenschaften, die man technisch nutzt. Radiowellen tragen Signale weit, Röntgenstrahlen durchdringen Weichteile, aber nicht Knochen.',
    'Alle diese Strahlungsarten sind elektromagnetische Wellen. Sie unterscheiden sich nur durch die Wellenlänge und die Energie.',
  ),
  c6.pm(
    'wirkung-schutz',
    'Ordne jeder Strahlung die mögliche Wirkung und den passenden Schutz zu.',
    [
      ['UV-Strahlung', 'Sonnenbrand, Schutz durch Sonnencreme und Kleidung'],
      ['Röntgenstrahlung', 'Zellschäden bei zu hoher Dosis, Schutz durch Bleischürze'],
      ['Mikrowellen', 'Erwärmen von Gewebe, Schutz durch Abschirmung im Gerät'],
      ['Intensive Infrarotstrahlung', 'Verbrennungen, Schutz durch Schutzbrille und Abstand'],
    ],
    'Energiereiche Strahlung schädigt Zellen. Deshalb schützt man sich durch Abstand, Abschirmung und kurze Dauer. Auch Wärmestrahlung kann bei hoher Intensität Schaden anrichten.',
    'Je energiereicher die Strahlung, desto größer das Risiko. UV-, Röntgen- und Gammastrahlung können sogar Erbgut schädigen.',
  ),
  c6.mc(
    'gemeinsamkeit-geschwindigkeit',
    'Was haben alle elektromagnetischen Strahlungsarten gemeinsam?',
    'Im Vakuum breiten sich alle mit Lichtgeschwindigkeit (rund 300 000 km/s) aus.',
    ['Sie haben alle dieselbe Wellenlänge.', 'Sie sind alle sichtbar.', 'Sie sind alle gleich gefährlich.'],
    'Radiowellen, Licht, Röntgen- und Gammastrahlung unterscheiden sich in Wellenlänge, Frequenz und Energie. Ihre Ausbreitungsgeschwindigkeit im Vakuum ist dieselbe.',
    'Die Lichtgeschwindigkeit beträgt genau 299 792 458 m/s. Für die meisten Rechnungen genügen 300 000 km/s.',
  ),
  c6.mc(
    'kleinste-wellenlaenge',
    'Welche Strahlung hat die kleinste Wellenlänge?',
    'Gammastrahlung',
    ['Radiowellen', 'Infrarotstrahlung', 'sichtbares Licht'],
    'Gammastrahlung ist am kurzwelligsten und am energiereichsten. Radiowellen sind am langwelligsten.',
    'Gammastrahlung entsteht bei Vorgängen in Atomkernen, zum Beispiel beim radioaktiven Zerfall.',
  ),
  c6.ms(
    'aussagen-spektrum',
    'Welche Aussagen über das elektromagnetische Spektrum sind richtig?',
    [
      'Sichtbares Licht ist nur ein kleiner Teil des Spektrums.',
      'Röntgen- und Gammastrahlung können Zellen schädigen.',
      'UV-Strahlung ist energiereicher als sichtbares Licht.',
    ],
    ['Infrarotstrahlung ist für das menschliche Auge sichtbar.', 'Radiowellen sind gefährlicher als Röntgenstrahlung.'],
    'Das Auge sieht nur einen schmalen Bereich. UV, Röntgen und Gamma sind energiereicher als Licht und können Gewebe schädigen. Infrarot ist unsichtbar und wird als Wärme gespürt.',
    'Manche Tiere sehen mehr als wir: Bienen sehen UV-Licht, einige Schlangen Wärmestrahlung.',
  ),
  c6.pm(
    'beispiel-wirkung',
    'Ordne jedem Beispiel zu, welche Strahlung dahintersteckt.',
    [
      ['Sonnenbrand nach einem Tag am Strand', 'UV-Strahlung der Sonne'],
      ['Fernbedienung für den Fernseher', 'Infrarotstrahlung'],
      ['Aufnahme eines gebrochenen Knochens', 'Röntgenstrahlung'],
      ['Empfang des Lieblingssenders im Auto', 'Radiowellen'],
    ],
    'Die Fernbedienung sendet unsichtbare Infrarot-Lichtblitze. Der Sonnenbrand wird durch UV verursacht. Röntgenstrahlen durchleuchten den Körper, Radiowellen übertragen Rundfunk.',
    'Das Handynetz arbeitet im Bereich der Mikrowellen und Radiowellen. Die Strahlung ist energiearm und wird nicht mit UV oder Röntgenstrahlung verwechselt.',
    ['Beobachtung', 'Strahlung'],
  ),
  c6.srt(
    'anwendungen-wellenlaenge',
    'Ordne die Anwendungen nach der Wellenlänge der genutzten Strahlung. Beginne mit der größten Wellenlänge.',
    ['Rundfunk (Radiowellen)', 'Mikrowellenherd', 'Wärmebildkamera (Infrarot)', 'Solarium (Ultraviolett)', 'Röntgenaufnahme'],
    'Rundfunk nutzt die längsten Wellen, Röntgenaufnahmen die kürzesten dieser Reihe. Dazwischen folgen Mikrowellen, Infrarot und UV.',
    'Man kann sich merken: Die Wellenlänge sinkt von Radio bis Röntgen, die Energie der Strahlung steigt.',
  ),
  c6.txt(
    'begriff-infrarot',
    'Wie heißt die unsichtbare Strahlung mit etwas größerer Wellenlänge als rotes Licht, die wir als Wärme spüren?',
    ['Infrarot', 'Infrarotstrahlung', 'IR', 'Wärmestrahlung', 'IR-Strahlung'],
    'Die Strahlung jenseits von Rot heißt Infrarot. Wir spüren sie als Wärme.',
    'Infrarot wurde 1800 von Friedrich Wilhelm Herschel entdeckt. Er maß mit einem Thermometer, dass jenseits des roten Lichts noch Wärme ankommt.',
  ),
  c6.txt(
    'begriff-uv',
    'Wie heißt die unsichtbare Strahlung mit kleinerer Wellenlänge als violettes Licht, die Sonnenbrand verursachen kann?',
    ['Ultraviolett', 'UV', 'UV-Strahlung', 'Ultraviolettstrahlung', 'ultraviolette Strahlung'],
    'Die Strahlung jenseits von Violett heißt Ultraviolett (UV).',
    'Die Ozonschicht der Erde schirmt einen großen Teil der gefährlichen UV-Strahlung der Sonne ab.',
  ),
  c6.val(
    'funksignal-mond',
    'Ein Funksignal breitet sich mit Lichtgeschwindigkeit (300 000 km/s) aus. Der Mond ist etwa 384 000 km von der Erde entfernt. Wie viele Sekunden braucht das Signal bis zum Mond?',
    1.28,
    's',
    'decimal',
    'Zeit = Weg : Geschwindigkeit = 384 000 km : 300 000 km/s = 1,28 s.',
    'Bei Gesprächen mit Raumfahrern auf dem Mond gab es deshalb eine kleine Verzögerung. Die Antwort kam erst nach etwa zweieinhalb Sekunden.',
    0.02,
  ),
  c6.cl(
    'luecke-geschwindigkeit',
    'Ergänze die Sätze zum elektromagnetischen Spektrum.',
    ['Alle elektromagnetischen Wellen breiten sich im Vakuum mit der ', ' aus. Sichtbares Licht ist nur ein kleiner Teil des ', '.'],
    [['Lichtgeschwindigkeit'], ['Spektrums', 'Spektrum', 'elektromagnetischen Spektrums']],
    'Im Vakuum breiten sich alle diese Wellen gleich schnell aus. Das sichtbare Licht ist nur ein kleiner Ausschnitt aus einem weiten Spektrum.',
    'Das Spektrum reicht von Radiowellen mit vielen Metern Wellenlänge bis zu Gammastrahlen mit weniger als dem Durchmesser eines Atoms.',
  ),
  c6.mc(
    'roentgen-schutz',
    'Was schützt beim Röntgen am besten vor unnötiger Strahlung?',
    'Eine Bleischürze, kurze Aufnahmezeit und Abstand zur Strahlenquelle.',
    ['Sonnencreme auf der Haut.', 'Eine normale Sonnenbrille.', 'Ein Regenmantel.'],
    'Blei schwächt Röntgenstrahlen stark ab. Je kürzer die Dauer und je größer der Abstand, desto kleiner die Dosis. Sonnencreme schützt vor UV-Strahlung, aber nicht vor Röntgenstrahlen.',
    'Zahnärzte und Röntgenassistenten arbeiten hinter Schutzwänden. Patienten erhalten für die Aufnahme Schutzschürzen.',
  ),
)
