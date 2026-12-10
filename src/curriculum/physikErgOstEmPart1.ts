/**
 * Physik-Ergaenzungspool, Gruppe OstEm, Teil 1 (Gym ST Qualifikationsphase, Magnetfeld):
 *   - ph-erg-ostem-magnetfeld-quellen
 *   - ph-erg-ostem-flussdichte-b
 *   - ph-erg-ostem-spulenfeld
 * Alle Aufgaben handgeschrieben. dedupeKey: `ph:erg:ostem:<slug>:<fakt>`.
 * Stoffwerte und Konstanten (mu0, Erdfeld) sind in den Aufgaben als gegeben angegeben.
 */
import { mixedVariants } from './taskHelpers'
import type { Topic } from './types'
import { K, ce, click, cloze, draw, eqs, mc, ms, pm, seg, slider, slots, srt, val, withScenarioGroups } from './physikErgOstEmKit'

// ─── ph-erg-ostem-magnetfeld-quellen ───────────────────────────────────────────

const q = K('magnetfeld')

const magnetfeld: Topic['generate'] = mixedVariants(
  mc({
    key: q('richtung-aussen'),
    q: 'Wie verlaufen die Feldlinien eines Stabmagneten außerhalb des Magneten?',
    right: 'Vom Nordpol zum Südpol; im Inneren des Magneten schließen sie sich wieder.',
    wrong: [
      'Vom Südpol zum Nordpol; im Inneren schließen sie sich wieder.',
      'Sie beginnen am Nordpol und enden irgendwo im Raum.',
      'Sie verlaufen kreisförmig um die Mitte des Magneten, ohne die Pole zu berühren.',
    ],
    why: 'Per Definition zeigt eine Feldlinie außerhalb des Magneten in die Richtung, in die der Nordpol einer Kompassnadel gezogen wird, also vom Nord- zum Südpol. Magnetische Feldlinien haben weder Anfang noch Ende, sie sind geschlossen und laufen im Inneren des Magneten vom Süd- zum Nordpol zurück.',
    fw: 'Magnetische Feldlinien sind immer geschlossen, weil es keine einzelnen magnetischen Pole (Monopole) gibt. Das unterscheidet das Magnetfeld vom elektrischen Feld einer Punktladung.',
  }),
  ms({
    key: q('feldlinien-eigenschaften'),
    q: 'Welche Aussagen über magnetische Feldlinien sind richtig?',
    right: [
      'Feldlinien schneiden sich nie.',
      'Wo die Feldlinien dichter liegen, ist das Magnetfeld stärker.',
      'Die Tangente an eine Feldlinie gibt die Richtung des Feldes an.',
    ],
    wrong: [
      'Feldlinien sind real vorhandene, sichtbare Fäden im Raum.',
      'Feldlinien beginnen an Nordpolen und enden an Südpolen, im Inneren des Magneten gibt es keine.',
      'In der Mitte zwischen zwei Magneten treffen sich die Feldlinien und enden.',
    ],
    why: 'Feldlinien sind ein Modell: Ihre Tangente zeigt die Feldrichtung, ihre Dichte die Stärke. Schnitte würden zwei Richtungen am selben Ort bedeuten. Weil sie geschlossen sind, haben sie keinen Anfang und kein Ende. Eisenfeilspäne machen das Bild sichtbar, die Linien selbst existieren aber nicht.',
    fw: 'Das Feldlinienbild ist ein Denkmodell. Im Eisenfeilspänebild richten sich die Feilspäne wie kleine Magnetnadeln entlang des Feldes aus.',
  }),
  pm({
    key: q('quelle-bild'),
    q: 'Ordne jeder Magnetfeldquelle das passende Feldlinienbild zu.',
    pairs: [
      ['Gerader stromdurchflossener Leiter', 'Kreise um den Leiter'],
      ['Lange Spule (im Inneren)', 'parallele, geradlinige Feldlinien'],
      ['Stabmagnet (außen)', 'Bögen vom Nordpol zum Südpol'],
      ['Zwei gleichnamige Pole nebeneinander', 'Feldlinien weichen einander aus'],
    ],
    why: 'Um einen geraden Leiter bilden die Feldlinien Kreise (Rechte-Faust-Regel). Im Inneren einer langen Spule laufen sie parallel und gleich dicht. Der Stabmagnet zeigt Bögen von Nord nach Süd. Zwischen gleichnamigen Polen drängen sich die Linien aus dem Zwischenraum weg.',
    fw: 'Eine Spule verhält sich außen wie ein Stabmagnet, hat aber im Inneren ein fast homogenes Feld.',
  }),
  ce({
    key: q('ursache-wirkung'),
    q: 'Ordne jeder Änderung an der stromdurchflossenen Spule die Wirkung auf das Magnetfeld zu.',
    leftTitle: 'Änderung',
    rightTitle: 'Wirkung',
    pairs: [
      ['Stromrichtung umkehren', 'Nord- und Südpol der Spule tauschen'],
      ['Eisenkern einschieben', 'Magnetfeld im Inneren wird stärker'],
      ['Stromstärke erhöhen', 'Feldlinien im Inneren werden dichter'],
      ['Strom ausschalten', 'Magnetfeld verschwindet (Kern aus weichem Eisen)'],
    ],
    why: 'Die Feldrichtung hängt von der Stromrichtung ab. Mehr Strom oder ein Eisenkern verstärken das Feld. Weichmagnetisches Eisen verliert sein Feld fast vollständig, wenn der Strom aus ist, daher eignet es sich für Elektromagnete.',
    fw: 'Elektromagnete lassen sich ein- und ausschalten, deshalb werden sie in Kränen, Relais und Türöffnern benutzt.',
  }),
  cloze({
    key: q('rechte-faust'),
    q: 'Ergänze die Rechte-Faust-Regel für den geraden Leiter.',
    segments: [
      'Zeigt der Daumen der rechten Hand in die (technische) ',
      ', so geben die gekrümmten Finger die Richtung der ',
      ' an.',
    ],
    accepted: [
      ['Stromrichtung', 'Richtung des Stromes', 'Stromflussrichtung'],
      ['Feldlinien', 'Magnetfeldlinien', 'Feldrichtung', 'Magnetfeldes', 'Magnetfeld'],
    ],
    solution: 'Stromrichtung; Feldlinien',
    why: 'Daumen = technische Stromrichtung (von Plus nach Minus), gekrümmte Finger = Umlaufrichtung der Feldlinien um den Leiter. Bei der Spule gilt entsprechend: Finger in Stromrichtung der Windungen, Daumen zeigt zum Nordpol.',
    fw: 'Die technische Stromrichtung ist von Plus nach Minus festgelegt. Die Elektronen bewegen sich entgegengesetzt.',
  }),
  cloze({
    key: q('erdfeld-pole'),
    q: 'Ergänze die Aussage zum Erdmagnetfeld.',
    segments: [
      'Der Nordpol einer Kompassnadel zeigt zum geografischen ',
      '. Dort liegt physikalisch der magnetische ',
      '-Pol des Erdmagnetfeldes.',
    ],
    accepted: [
      ['Norden', 'Nordpol', 'Nord'],
      ['Süd', 'Süden', 'Südpol'],
    ],
    solution: 'Norden; Süd',
    why: 'Gleichnamige Pole stoßen sich ab, ungleichnamige ziehen sich an. Der Nordpol der Nadel wird nach Norden gezogen, also liegt dort der magnetische Südpol der Erde.',
    fw: 'Das Erdfeld gleicht dem eines Stabmagneten, dessen Südpol nahe dem geografischen Nordpol liegt. Die Feldlinien treten auf der Südhalbkugel aus und auf der Nordhalbkugel ein.',
  }),
  mc({
    key: q('erdfeld-inklination'),
    q: 'In Deutschland ist das Erdmagnetfeld gegenüber der Waagerechten geneigt (Inklination, etwa 66°). Was bedeutet das?',
    right: 'Die Feldlinien tauchen schräg in den Boden ein, das Feld hat eine waagerechte und eine senkrechte Komponente.',
    wrong: [
      'Das Feld verläuft überall waagerecht, nur die Stärke schwankt.',
      'Das Feld steht überall senkrecht auf dem Erdboden.',
      'Die Kompassnadel zeigt nach unten, weil sie von der Erde angezogen wird.',
    ],
    why: 'Nur am magnetischen Äquator verlaufen die Feldlinien waagerecht. In Mitteleuropa treten sie schräg von oben in die Erde ein. Man zerlegt den Feldvektor daher in eine waagerechte Komponente (sie richtet die Kompassnadel aus) und eine senkrechte.',
    fw: 'Das Magnetfeld ist ein Vektorfeld: Jedem Ort gehört ein Betrag und eine Richtung. Beides misst man mit Hallsonde und Kompass.',
  }),
  click({
    key: q('nullstelle'),
    q: 'Zwei lange, parallele Leiter stehen senkrecht zur Zeichenebene bei A (2 | 2) und B (6 | 2). In beiden fließt gleich großer Strom in dieselbe Richtung. Auf der Verbindungslinie gibt es einen Punkt, an dem sich beide Felder aufheben. Tippe ihn an.',
    points: [{ x: 4, y: 2 }],
    markers: [
      { x: 2, y: 2, label: 'A' },
      { x: 6, y: 2, label: 'B' },
    ],
    xRange: [0, 8],
    yRange: [0, 4],
    cell: 34,
    instruction: 'Tippe den Punkt an, an dem das Gesamtfeld null ist:',
    solution: 'Mitte (4 | 2)',
    why: 'Zwischen den Leitern zeigen die Felder beider Ströme bei gleicher Stromrichtung entgegengesetzt. In der Mitte sind die Abstände gleich, die Beträge also gleich groß. Die Felder heben sich dort auf, das Gesamtfeld ist null.',
    fw: 'Magnetische Felder überlagern sich vektoriell. Entgegengesetzt gleich große Vektoren ergeben null.',
  }),
  val({
    key: q('ueberlagerung-senkrecht'),
    q: 'Ein Magnet erzeugt an einem Ort ein Feld von 3 mT nach Osten, ein zweiter ein Feld von 4 mT nach Norden. Wie groß ist der Betrag des Gesamtfeldes?',
    value: 5,
    unit: 'mT',
    kind: 'integer',
    why: 'Die Felder stehen senkrecht aufeinander, die Beträge addiert man wie die Katheten eines rechtwinkligen Dreiecks: B = √(3² + 4²) mT = √25 mT = 5 mT.',
    fw: 'Magnetische Feldgrößen addiert man vektoriell, nicht einfach als Zahlen. Bei senkrechten Feldern gilt der Satz des Pythagoras.',
  }),
  val({
    key: q('erdfeld-betrag'),
    q: 'Das Erdmagnetfeld hat an einem Ort die waagerechte Komponente 15 µT und die senkrechte Komponente 36 µT (in dieser Aufgabe gegeben). Wie groß ist der Betrag des gesamten Feldes?',
    value: 39,
    unit: 'µT',
    kind: 'integer',
    why: 'Waagerechte und senkrechte Komponente stehen senkrecht aufeinander: B = √(15² + 36²) µT = √(225 + 1296) µT = √1521 µT = 39 µT.',
    fw: 'Die Feldstärke des Erdmagnetfeldes liegt in Mitteleuropa bei etwa 50 µT, am Äquator bei etwa 30 µT und an den Polen bei etwa 60 µT.',
  }),
  val({
    key: q('ueberlagerung-gegen'),
    q: 'Zwei Leiter erzeugen an einem Punkt P Felder auf derselben Geraden: 8 µT nach oben und 5 µT nach unten. Wie groß ist das Gesamtfeld in P?',
    value: 3,
    unit: 'µT',
    kind: 'integer',
    why: 'Bei entgegengesetzter Richtung subtrahiert man die Beträge: 8 µT − 5 µT = 3 µT. Das Gesamtfeld zeigt nach oben, in die Richtung des stärkeren Feldes.',
    fw: 'Ein Gesamtfeld ergibt sich aus der Vektorsumme der Einzelfelder. Man nennt das Superpositionsprinzip.',
  }),
  slots({
    key: q('slots-feldrichtung'),
    q: 'Ergänze den Verlauf der Feldlinien eines Stabmagneten außerhalb. Ziehe die Pole in die Felder.',
    items: ['Nordpol', 'Südpol'],
    correctSlots: [0, 1],
    slotLabels: ['Außen beginnt die Feldlinie am', 'Außen endet die Feldlinie am'],
    solution: 'Nordpol; Südpol',
    why: 'Außerhalb des Magneten laufen die Feldlinien vom Nordpol zum Südpol. Im Inneren geht es zurück, die Linien sind geschlossen.',
    fw: 'Die Richtung der Feldlinie ist die Richtung, in die der Nordpol einer Probenadel zeigt.',
  }),
  srt({
    key: q('abstand-leiter'),
    q: 'Der Betrag des Feldes eines langen geraden Leiters wird mit wachsendem Abstand kleiner (B ~ 1/r). Ordne die Messpunkte nach Feldstärke, stärkstes Feld zuerst.',
    inOrder: ['Abstand 1 cm', 'Abstand 2 cm', 'Abstand 4 cm', 'Abstand 10 cm'],
    why: 'B ist umgekehrt proportional zum Abstand: Bei 1 cm ist das Feld doppelt so groß wie bei 2 cm, bei 2 cm doppelt so groß wie bei 4 cm. Bei 10 cm ist es nur ein Zehntel des Wertes bei 1 cm.',
    fw: 'Für den geraden Leiter gilt B = μ0 · I / (2π · r). Die Feldstärke nimmt mit 1/r ab.',
  }),
  pm({
    key: q('anwendungen'),
    q: 'Ordne jeder Anwendung das genutzte magnetische Prinzip zu.',
    pairs: [
      ['Elektromagnet im Schrottkran', 'Eisenkern verstärkt das Spulenfeld'],
      ['Kompass', 'Magnetnadel richtet sich im Erdfeld aus'],
      ['Helmholtz-Spulenpaar', 'erzeugt ein nahezu homogenes Feld'],
      ['Hallsonde', 'misst das Feld über eine Spannung'],
    ],
    why: 'Beim Elektromagnet verstärkt ein Eisenkern das Spulenfeld. Der Kompass nutzt das Erdfeld. Zwei Spulen im Abstand ihres Radius erzeugen dazwischen ein fast homogenes Feld. Die Hallsonde liefert eine zum Feld proportionale Spannung.',
    fw: 'Helmholtz-Spulen sind das Standardwerkzeug für homogene Felder, z. B. im Fadenstrahlrohr.',
  }),
)

const magnetfeldGroups: Record<string, string> = {
  [q('ueberlagerung-senkrecht')]: q('szenario-ueberlagerung'),
  [q('ueberlagerung-gegen')]: q('szenario-ueberlagerung'),
  [q('nullstelle')]: q('szenario-ueberlagerung'),
  [q('erdfeld-betrag')]: q('szenario-erde'),
  [q('erdfeld-inklination')]: q('szenario-erde'),
  [q('erdfeld-pole')]: q('szenario-erde'),
}

export const OSTEM_MAGNETFELD: Topic['generate'] = withScenarioGroups(magnetfeldGroups, magnetfeld)

// ─── ph-erg-ostem-flussdichte-b ────────────────────────────────────────────────

const b = K('flussdichte')

const flussdichte: Topic['generate'] = mixedVariants(
  mc({
    key: b('definition'),
    q: 'Wie ist die magnetische Flussdichte B definiert?',
    right: 'B = F / (I · l): Kraft auf einen senkrecht zum Feld liegenden Leiter, geteilt durch Stromstärke mal Leiterlänge.',
    wrong: [
      'B = F · I · l: Produkt aus Kraft, Stromstärke und Leiterlänge.',
      'B = I / (F · l): Stromstärke geteilt durch Kraft mal Leiterlänge.',
      'B = F / l: Kraft pro Leiterlänge, unabhängig vom Strom.',
    ],
    why: 'Die Kraft auf den Leiter ist proportional zu I und l. Den Quotienten F / (I · l) nennt man Flussdichte. Er hängt nur vom Feld ab, nicht vom Leiter. Einheit: 1 N / (A · m) = 1 T (Tesla).',
    fw: 'Die Flussdichte B (Betrag der magnetischen Feldgröße) ist ein Maß für die Stärke des Magnetfeldes. 1 T = 1 N/(A·m) = 1 V·s/m².',
  }),
  ms({
    key: b('kraft-bedingungen'),
    q: 'Wovon hängt die Kraft auf einen geraden stromdurchflossenen Leiter im homogenen Magnetfeld ab?',
    right: [
      'Von der Flussdichte B.',
      'Von der Stromstärke I.',
      'Von der Länge l des Leiterstücks im Feld.',
      'Vom Winkel zwischen Leiter und Feldlinien.',
    ],
    wrong: ['Vom Material des Leiters, bei gleicher Stromstärke.', 'Von der Farbe der Leiterisolierung.'],
    why: 'F = B · I · l · sin α. Das Leitermaterial spielt bei gegebener Stromstärke keine Rolle. Parallel zum Feld (α = 0°) ist die Kraft null, senkrecht (α = 90°) am größten.',
    fw: 'Die Kraft auf den Leiter ist die Summe der Lorentzkräfte auf die bewegten Ladungsträger.',
  }),
  val({
    key: b('kraft'),
    q: 'Ein Leiterstück der Länge 0,10 m liegt senkrecht in einem homogenen Feld mit B = 0,20 T. Es fließt ein Strom von 5 A. Wie groß ist die Kraft?',
    value: 0.1,
    unit: 'N',
    kind: 'decimal',
    why: 'F = B · I · l = 0,20 T · 5 A · 0,10 m = 0,10 N.',
    fw: 'Aus 1 T = 1 N/(A·m) folgt: 1 T · 1 A · 1 m = 1 N.',
    eps: 0.002,
  }),
  val({
    key: b('b-bestimmen'),
    q: 'Auf ein 0,20 m langes Leiterstück, das senkrecht im Feld liegt und von 3 A durchflossen wird, wirkt eine Kraft von 0,06 N. Wie groß ist die Flussdichte?',
    value: 0.1,
    unit: 'T',
    kind: 'decimal',
    why: 'B = F / (I · l) = 0,06 N / (3 A · 0,20 m) = 0,06 / 0,6 T = 0,10 T.',
    fw: 'So misst man B mit der Leiterschaukel oder der Stromwaage: Kraft, Strom und Länge werden gemessen, B wird berechnet.',
    eps: 0.002,
  }),
  val({
    key: b('strom-bestimmen'),
    q: 'Ein 0,08 m langes Leiterstück liegt senkrecht in einem Feld mit B = 0,12 T. Die Kraft beträgt 0,048 N. Welche Stromstärke fließt?',
    value: 5,
    unit: 'A',
    kind: 'integer',
    why: 'I = F / (B · l) = 0,048 N / (0,12 T · 0,08 m) = 0,048 / 0,0096 A = 5 A.',
    fw: 'Die Formel F = B · I · l lässt sich nach jeder Größe umstellen.',
  }),
  val({
    key: b('laenge-bestimmen'),
    q: 'Wie lang ist ein Leiterstück im Feld, wenn bei B = 0,15 T und I = 4 A die Kraft 0,09 N beträgt (Leiter senkrecht zum Feld)?',
    value: 0.15,
    unit: 'm',
    kind: 'decimal',
    why: 'l = F / (B · I) = 0,09 N / (0,15 T · 4 A) = 0,09 / 0,6 m = 0,15 m.',
    fw: 'Nur das Leiterstück innerhalb des Feldes trägt zur Kraft bei.',
    eps: 0.002,
  }),
  val({
    key: b('stromwaage'),
    q: 'Bei einer Stromwaage wird die magnetische Kraft durch das Gewicht eines Massestücks von 4,0 g ausgeglichen (mit g = 10 N/kg gerechnet). Der Leiter ist 0,10 m lang und führt 2,0 A. Wie groß ist B?',
    value: 0.2,
    unit: 'T',
    kind: 'decimal',
    why: 'Die Gewichtskraft ist F = m · g = 0,004 kg · 10 N/kg = 0,04 N. Dann gilt B = F / (I · l) = 0,04 N / (2,0 A · 0,10 m) = 0,04 / 0,2 T = 0,20 T.',
    fw: 'Die Stromwaage vergleicht die magnetische Kraft mit einer bekannten Gewichtskraft. Sie war lange die Grundlage der Definition der Stromstärkeeinheit.',
    eps: 0.004,
  }),
  eqs({
    key: b('gleichung-strom'),
    q: 'Die Kraft auf den Leiter beträgt 30 mN. Pro Ampere wirken 5 mN. Mit der Stromstärke x in A gilt: 5 · x = 30. Löse die Gleichung nach x.',
    start: { ax: 5, b: 0, cx: 0, d: 30 },
    buttons: [
      { kind: 'div', n: 5 },
      { kind: 'mul', n: 5 },
      { kind: 'sub', n: 5 },
      { kind: 'add', n: 30 },
    ],
    ops: [{ kind: 'div', n: 5 }],
    x: 6,
    why: 'Teile beide Seiten durch 5: x = 30 : 5 = 6. Es fließen 6 A.',
    fw: 'Bei festem B und l ist die Kraft proportional zur Stromstärke. Der Faktor B · l ist hier 5 mN/A.',
    instruction: 'Tippe die Umformung, bis x allein steht:',
  }),
  slider({
    key: b('regler-strom'),
    q: 'Eine Leiterschaukel (l = 0,20 m) hängt in einem Feld mit B = 0,50 T. Welche Stromstärke ist nötig, damit die magnetische Kraft 0,30 N beträgt?',
    label: 'Stromstärke in A',
    min: 0,
    max: 6,
    step: 1,
    start: 1,
    correct: 3,
    instruction: 'Stelle die Stromstärke so ein, dass F = 0,30 N:',
    solution: 'I = 3 A',
    why: 'I = F / (B · l) = 0,30 N / (0,50 T · 0,20 m) = 0,30 / 0,10 A = 3 A.',
    fw: 'Je größer die Stromstärke, desto stärker schlägt die Leiterschaukel aus.',
  }),
  draw({
    key: b('kraftpfeil-unten'),
    q: 'Ein Leiter steht senkrecht zur Zeichenebene bei (4 | 4). Der Strom fließt in die Zeichenebene hinein, das Magnetfeld zeigt nach rechts. Die Kraft zeigt nach unten (Dreifingerregel der rechten Hand). Zeichne die Kraft als Strecke von (4 | 4) bis (4 | 1).',
    xMax: 8,
    yMax: 6,
    objects: [seg('s0', 4, 4, 4, 1)],
    instruction: 'Zeichne die Strecke vom Leiter nach unten:',
    solution: 'Strecke (4|4) bis (4|1)',
    why: 'Daumen (Ursache) in Stromrichtung, also in die Zeichenebene hinein, Zeigefinger (Vermittlung) in Feldrichtung, nach rechts: Der Mittelfinger (Wirkung) zeigt nach unten. Die Kraft steht senkrecht auf Strom und Feld.',
    fw: 'Bei der UVW-Regel (rechte Hand, technische Stromrichtung) steht der Daumen für die Ursache, der Zeigefinger für die Vermittlung und der Mittelfinger für die Wirkung.',
  }),
  draw({
    key: b('kraftpfeil-links'),
    q: 'Ein Leiter steht senkrecht zur Zeichenebene bei (5 | 3). Der Strom kommt aus der Zeichenebene heraus, das Magnetfeld zeigt nach oben. Die Kraft zeigt nach links. Zeichne die Kraft als Strecke von (5 | 3) bis (2 | 3).',
    xMax: 8,
    yMax: 6,
    objects: [seg('s0', 5, 3, 2, 3)],
    instruction: 'Zeichne die Strecke vom Leiter nach links:',
    solution: 'Strecke (5|3) bis (2|3)',
    why: 'Daumen aus der Zeichenebene heraus, Zeigefinger nach oben: Der Mittelfinger der rechten Hand zeigt nach links. Kehrt man die Stromrichtung um, zeigt die Kraft nach rechts.',
    fw: 'Kehrt man Strom oder Feld um, kehrt sich auch die Kraft um. Kehrt man beides um, bleibt sie gleich.',
  }),
  ce({
    key: b('ursache-wirkung'),
    q: 'Ordne jeder Änderung beim Leiterschaukel-Versuch die Wirkung zu.',
    leftTitle: 'Änderung',
    rightTitle: 'Wirkung',
    pairs: [
      ['Stromrichtung umkehren', 'Kraft zeigt in die Gegenrichtung'],
      ['Stromstärke verdoppeln', 'Kraft wird doppelt so groß'],
      ['Leiter parallel zu den Feldlinien legen', 'Es wirkt keine Kraft'],
      ['Wirksame Leiterlänge halbieren', 'Kraft wird halb so groß'],
    ],
    why: 'F = B · I · l · sin α: Die Kraft ist proportional zu I und l, und sie ändert die Richtung mit der Stromrichtung. Bei Parallelstellung ist sin 0° = 0.',
    fw: 'Die Kraft ist am größten, wenn der Leiter senkrecht zu den Feldlinien liegt.',
  }),
  cloze({
    key: b('einheit'),
    q: 'Ergänze die Einheit der Flussdichte.',
    segments: ['Die Einheit der magnetischen Flussdichte heißt ', ' (Kurzzeichen T). Es gilt 1 T = 1 N / (A · ', ').'],
    accepted: [['Tesla'], ['m', 'Meter']],
    solution: 'Tesla; m',
    why: 'Aus B = F / (I · l) folgt 1 T = 1 N / (1 A · 1 m). Die Einheit ist nach Nikola Tesla benannt.',
    fw: 'Eine ältere Einheit ist das Gauß: 1 T = 10 000 Gauß.',
  }),
  pm({
    key: b('groessenordnung'),
    q: 'Ordne jeder Quelle die typische Größenordnung der Flussdichte zu.',
    pairs: [
      ['Erdmagnetfeld in Mitteleuropa', 'etwa 50 µT'],
      ['Kühlschrankmagnet', 'etwa 5 mT'],
      ['Hufeisenmagnet', 'etwa 100 mT'],
      ['Magnetresonanztomograf (MRT)', 'etwa 1,5 T bis 3 T'],
    ],
    why: 'Das Erdfeld ist mit etwa 50 µT sehr schwach. Dauermagnete im Alltag liegen bei einigen mT bis 100 mT. In einem klinischen MRT herrschen 1,5 bis 3 T.',
    fw: 'Die Werte sind Größenordnungen und hängen vom Gerät und vom Ort ab.',
  }),
  srt({
    key: b('sort-b'),
    q: 'Ordne die Magnetfelder nach ihrer Flussdichte, das schwächste zuerst.',
    inOrder: ['Erdmagnetfeld (50 µT)', 'Kühlschrankmagnet (5 mT)', 'Hufeisenmagnet (100 mT)', 'MRT-Gerät (1,5 T)'],
    why: '50 µT = 0,05 mT; dann 5 mT, 100 mT und 1,5 T = 1500 mT. So ergibt sich die aufsteigende Reihenfolge.',
    fw: 'Beim Vergleich muss man zuerst auf eine gemeinsame Einheit umrechnen: 1 T = 1000 mT = 1 000 000 µT.',
  }),
)

const flussdichteGroups: Record<string, string> = {
  [b('kraftpfeil-unten')]: b('szenario-richtung'),
  [b('kraftpfeil-links')]: b('szenario-richtung'),
  [b('kraft')]: b('szenario-rechnen'),
  [b('b-bestimmen')]: b('szenario-rechnen'),
  [b('groessenordnung')]: b('szenario-groessen'),
  [b('sort-b')]: b('szenario-groessen'),
}

export const OSTEM_FLUSSDICHTE: Topic['generate'] = withScenarioGroups(flussdichteGroups, flussdichte)

// ─── ph-erg-ostem-spulenfeld ───────────────────────────────────────────────────

const s = K('spule')

const spulenfeld: Topic['generate'] = mixedVariants(
  mc({
    key: s('formel'),
    q: 'Welche Formel gilt für die Flussdichte im Inneren einer langen, luftgefüllten Spule?',
    right: 'B = μ0 · n · I / l',
    wrong: ['B = μ0 · I / (n · l)', 'B = n · l / (μ0 · I)', 'B = μ0 · n · l / I'],
    why: 'In der langen Spule mit n Windungen und Länge l trägt jede Windung proportional zu I bei. B wächst mit n · I und wird kleiner, wenn die gleiche Windungszahl auf größerer Länge verteilt ist: B = μ0 · n · I / l.',
    fw: 'μ0 ist die magnetische Feldkonstante, μ0 = 4π · 10⁻⁷ Vs/(Am) ≈ 1,257 · 10⁻⁶ Vs/(Am).',
  }),
  ms({
    key: s('einfluss'),
    q: 'Wie lässt sich das Feld im Inneren einer langen Spule vergrößern?',
    right: [
      'Windungszahl bei gleicher Länge erhöhen.',
      'Stromstärke erhöhen.',
      'Einen Eisenkern einschieben.',
      'Spule bei gleicher Windungszahl kürzer wickeln.',
    ],
    wrong: ['Dickeren Draht bei gleicher Windungszahl und gleichem Strom verwenden.', 'Spulenradius vergrößern (bei langer Spule).'],
    why: 'B = μr · μ0 · n · I / l: Es zählen n, I, l und der Kern. Drahtdicke und Radius ändern bei einer langen Spule nichts an B.',
    fw: 'Bei langen Spulen (l viel größer als der Durchmesser) ist das Feld im Inneren fast homogen und vom Radius unabhängig.',
  }),
  mc({
    key: s('helmholtz'),
    q: 'Wie ist ein Helmholtz-Spulenpaar aufgebaut, damit dazwischen ein nahezu homogenes Feld entsteht?',
    right: 'Zwei gleiche Spulen mit gleicher Stromrichtung, deren Abstand etwa gleich ihrem Radius ist.',
    wrong: [
      'Zwei gleiche Spulen mit entgegengesetzter Stromrichtung, direkt aufeinandergelegt.',
      'Zwei Spulen im Abstand von mehreren Metern.',
      'Eine einzelne sehr kurze Spule mit einem Eisenkern.',
    ],
    why: 'Bei gleicher Stromrichtung addieren sich die Felder in der Mitte. Beim Abstand R gleichen sich die Abnahmen der beiden Felder nahezu aus. So bleibt das Feld in der Mitte über eine größere Strecke fast konstant.',
    fw: 'Helmholtz-Spulen werden benutzt, wenn man ein definiertes, homogenes Feld braucht, etwa im Fadenstrahlrohr.',
  }),
  val({
    key: s('b-luftspule'),
    q: 'Eine lange Luftspule hat n = 500 Windungen und l = 0,25 m. Es fließt I = 2 A. Rechne mit μ0 ≈ 1,25 · 10⁻⁶ Vs/(Am). Wie groß ist B im Inneren in mT?',
    value: 5,
    unit: 'mT',
    kind: 'integer',
    why: 'B = μ0 · n · I / l = 1,25 · 10⁻⁶ · 500 · 2 / 0,25 T = 1,25 · 10⁻⁶ · 4000 T = 5 · 10⁻³ T = 5 mT.',
    fw: 'Der Quotient n / l (Windungen pro Meter) bestimmt, wie dicht gewickelt die Spule ist.',
  }),
  val({
    key: s('strom'),
    q: 'Eine Spule hat 1000 Windungen auf 0,50 m. Im Inneren soll B = 10 mT herrschen (μ0 ≈ 1,25 · 10⁻⁶ Vs/(Am)). Welche Stromstärke ist nötig?',
    value: 4,
    unit: 'A',
    kind: 'integer',
    why: 'I = B · l / (μ0 · n) = 0,010 T · 0,50 m / (1,25 · 10⁻⁶ · 1000) A = 0,005 / 0,00125 A = 4 A.',
    fw: 'Die Formel B = μ0 · n · I / l lässt sich nach I umstellen.',
  }),
  val({
    key: s('windungen'),
    q: 'Eine 0,20 m lange Spule führt 3 A und erzeugt B = 7,5 mT (μ0 ≈ 1,25 · 10⁻⁶ Vs/(Am)). Wie viele Windungen hat sie?',
    value: 400,
    unit: '',
    kind: 'integer',
    why: 'n = B · l / (μ0 · I) = 0,0075 T · 0,20 m / (1,25 · 10⁻⁶ · 3 A) = 0,0015 / 0,00000375 = 400.',
    fw: 'Aus der Messung von B kann man die Windungszahl einer Spule bestimmen.',
  }),
  val({
    key: s('windungsdichte'),
    q: 'Eine Spule hat 2000 Windungen pro Meter. Es fließen 1,5 A (μ0 ≈ 1,25 · 10⁻⁶ Vs/(Am)). Wie groß ist B im Inneren in mT?',
    value: 3.75,
    unit: 'mT',
    kind: 'decimal',
    why: 'B = μ0 · (n / l) · I = 1,25 · 10⁻⁶ · 2000 · 1,5 T = 3,75 · 10⁻³ T = 3,75 mT.',
    fw: 'Windungen pro Meter und Stromstärke bestimmen das Feld allein.',
    eps: 0.02,
  }),
  val({
    key: s('eisenkern'),
    q: 'Eine Spule erzeugt ohne Kern 4 mT. Ein Eisenkern mit der relativen Permeabilität μr = 150 (in dieser Aufgabe gegeben und als konstant angenommen) vergrößert das Feld um den Faktor μr. Wie groß ist B mit Kern in mT?',
    value: 600,
    unit: 'mT',
    kind: 'integer',
    why: 'B = μr · B₀ = 150 · 4 mT = 600 mT. Real sättigt Eisen bei etwa 1 bis 2 T, μr ist also nicht konstant.',
    fw: 'Ferromagnetische Kerne verstärken das Feld um den Faktor μr. Ihr Wert hängt von Material und Aussteuerung ab.',
  }),
  val({
    key: s('laenge-halbiert'),
    q: 'Eine Spule erzeugt bei gegebenem Strom und gegebener Windungszahl B = 3 mT. Man wickelt dieselben Windungen auf die halbe Länge. Wie groß ist B jetzt (gleicher Strom)?',
    value: 6,
    unit: 'mT',
    kind: 'integer',
    why: 'B ist umgekehrt proportional zur Länge: Bei halber Länge verdoppelt sich B auf 2 · 3 mT = 6 mT.',
    fw: 'Dichter gewickelte Spulen (mehr Windungen pro Meter) erzeugen stärkere Felder.',
  }),
  eqs({
    key: s('gleichung-strom'),
    q: 'Eine Spule liefert 5 mT je Ampere. Gesucht ist die Stromstärke x für B = 20 mT: 5 · x = 20. Löse die Gleichung nach x.',
    start: { ax: 5, b: 0, cx: 0, d: 20 },
    buttons: [
      { kind: 'div', n: 5 },
      { kind: 'mul', n: 5 },
      { kind: 'sub', n: 5 },
      { kind: 'add', n: 20 },
    ],
    ops: [{ kind: 'div', n: 5 }],
    x: 4,
    why: 'Teile beide Seiten durch 5: x = 20 : 5 = 4. Es sind 4 A nötig.',
    fw: 'Bei festem n und l ist B proportional zu I. Der Faktor μ0 · n / l ist hier 5 mT/A.',
    instruction: 'Tippe die Umformung, bis x allein steht:',
  }),
  cloze({
    key: s('luecke-homogen'),
    q: 'Ergänze die Eigenschaften des Feldes einer langen Spule.',
    segments: ['Im Inneren einer langen Spule verlaufen die Feldlinien ', ' und gleich dicht, das Feld ist ', '.'],
    accepted: [['parallel', 'geradlinig', 'parallel zur Achse'], ['homogen', 'gleichförmig', 'gleichmäßig']],
    solution: 'parallel; homogen',
    why: 'Im Inneren einer langen Spule sind die Feldlinien parallel zur Spulenachse und gleich dicht, an den Enden spreizen sie sich auf. Ein solches Feld mit überall gleichem Betrag und gleicher Richtung heißt homogen.',
    fw: 'Das homogene Feld im Spuleninneren ist der Grund, warum Spulen für Experimente mit definiertem Magnetfeld verwendet werden.',
  }),
  draw({
    key: s('diagramm-zeichnen'),
    q: 'Eine Luftspule liefert 3 mT je Ampere. Zeichne das B(I)-Diagramm als Strecke vom Ursprung (0 | 0) bis zum Punkt bei I = 3 A (B in mT).',
    xMax: 4,
    yMax: 12,
    objects: [seg('s0', 0, 0, 3, 9)],
    instruction: 'Zeichne die Strecke von (0 | 0) bis (3 | 9):',
    solution: 'Strecke (0|0)–(3|9)',
    why: 'Bei I = 3 A ist B = 3 · 3 mT = 9 mT. Der Zusammenhang ist proportional, daher eine Ursprungsgerade.',
    fw: 'Aus der Steigung des B(I)-Diagramms erhält man den Faktor μ0 · n / l, daraus bei bekannter Länge die Windungszahl.',
  }),
  click({
    key: s('messpunkte-klicken'),
    q: 'Eine Spule liefert 2 mT je Ampere. Tippe im B(I)-Diagramm (I in A, B in mT) die Punkte für I = 2 A und I = 4 A an.',
    points: [
      { x: 2, y: 4 },
      { x: 4, y: 8 },
    ],
    xRange: [0, 5],
    yRange: [0, 10],
    cell: 34,
    instruction: 'Tippe die beiden Messpunkte an:',
    solution: '(2 | 4) und (4 | 8)',
    why: 'B = 2 mT/A · I: bei 2 A sind es 4 mT, bei 4 A sind es 8 mT.',
    fw: 'Bei einer Luftspule liegen die Messpunkte auf einer Ursprungsgeraden.',
  }),
  srt({
    key: s('sort-spulen'),
    q: 'Vier lange Luftspulen führen die angegebenen Ströme. Ordne sie nach der Flussdichte im Inneren, die kleinste zuerst (B ~ n · I / l).',
    inOrder: ['n = 200, I = 1 A, l = 0,2 m', 'n = 500, I = 2 A, l = 0,5 m', 'n = 1000, I = 1 A, l = 0,25 m', 'n = 300, I = 4 A, l = 0,1 m'],
    why: 'n · I / l: erste Spule 1000 A/m, zweite 2000 A/m, dritte 4000 A/m, vierte 12 000 A/m.',
    fw: 'Die Größe n · I / l (Durchflutung pro Länge) bestimmt B bei gleichem Kern.',
  }),
  pm({
    key: s('aenderung-b'),
    q: 'Ordne jeder Änderung an der Spule die Wirkung auf B zu.',
    pairs: [
      ['Windungszahl verdoppeln (l gleich)', 'B doppelt so groß'],
      ['Länge verdoppeln (n, I gleich)', 'B halb so groß'],
      ['Stromstärke halbieren', 'B halb so groß, andere Größen gleich'],
      ['Weicheisenkern einschieben', 'B um Faktor μr größer'],
    ],
    why: 'B = μr · μ0 · n · I / l. B wächst linear mit n und I und sinkt mit l.',
    fw: 'Alle Abhängigkeiten sind proportional bzw. umgekehrt proportional.',
  }),
)

const spuleGroups: Record<string, string> = {
  [s('diagramm-zeichnen')]: s('szenario-diagramm'),
  [s('messpunkte-klicken')]: s('szenario-diagramm'),
  [s('gleichung-strom')]: s('szenario-strom'),
    [s('strom')]: s('szenario-strom'),
}

export const OSTEM_SPULENFELD: Topic['generate'] = withScenarioGroups(spuleGroups, spulenfeld)
