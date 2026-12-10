/**
 * Ergaenzungspool Energie, Teil 1: Arbeit und Leistung.
 *  - ph-erg-energie-arbeit-w-fs (hs), ph-erg-energie-arbeit-gym78 (gym), ph-erg-energie-leistung-p-wt (hs)
 * Alle Aufgaben handgeschrieben; Ortsfaktor g = 10 N/kg, in jeder Rechenaufgabe genannt.
 */
import { pick } from '../lib/rng'
import { ergKit } from './physikErgEnergieKit'
import { swVariant } from './physikErgWidgetKit'
import type { Topic } from './types'

// ═══ Mechanische Arbeit W = F·s (Hauptschule) ═════════════════════════════════
const A = ergKit('arbeit-w-fs')

export const arbeitWFs: Topic['generate'] = A.build(
  [
    (rng) => {
      const s = pick(rng, [
        {
          id: 'schlitten',
          q: 'Ein Junge zieht einen Schlitten mit der Kraft 40 N über 25 m. Die Kraft zeigt in Richtung des Weges. Wie groß ist die verrichtete Arbeit?',
          v: 1000,
          e: 'Arbeit = Kraft mal Weg: W = 40 N · 25 m = 1 000 J.',
        },
        {
          id: 'wagen',
          q: 'Ein Arbeiter schiebt einen Wagen mit der Kraft 80 N über 10 m. Wie groß ist die verrichtete Arbeit?',
          v: 800,
          e: 'Arbeit = Kraft mal Weg: W = 80 N · 10 m = 800 J.',
        },
      ])
      return A.val({
        k: `ziehen-${s.id}`,
        q: s.q,
        v: s.v,
        unit: 'J',
        expl: s.e,
        fw: 'Wirkt eine Kraft F längs eines Weges s, wird Arbeit verrichtet: W = F · s. Die Einheit ist 1 Joule = 1 Newtonmeter (1 J = 1 N · m).',
      })
    },
    () =>
      A.val({
        k: 'kraft-gesucht',
        q: 'Ein Hund zieht einen Karren 20 m weit und verrichtet dabei 600 J Arbeit. Wie groß ist seine Zugkraft?',
        v: 30,
        unit: 'N',
        expl: 'Aus W = F · s folgt F = W : s = 600 J : 20 m = 30 N.',
        fw: 'Die Formel W = F · s lässt sich umstellen. Teilt man die Arbeit durch den Weg, erhält man die Kraft.',
      }),
    () =>
      A.val({
        k: 'weg-gesucht',
        q: 'Eine Kraft von 150 N verrichtet beim Schieben einer Kiste 900 J Arbeit. Wie lang ist der Weg?',
        v: 6,
        unit: 'm',
        expl: 'Aus W = F · s folgt s = W : F = 900 J : 150 N = 6 m.',
        fw: 'Die Formel W = F · s lässt sich umstellen. Teilt man die Arbeit durch die Kraft, erhält man den Weg.',
      }),
    (rng) => {
      const s = pick(rng, [
        {
          id: 'sack',
          q: 'Ein Sack Zement hat die Masse 20 kg. Er wird 3 m hoch getragen. Wie groß ist die Hubarbeit? Rechne mit g = 10 N/kg.',
          v: 600,
          e: 'Gewichtskraft: F = 20 kg · 10 N/kg = 200 N. Hubarbeit: W = 200 N · 3 m = 600 J.',
        },
        {
          id: 'eimer',
          q: 'Eine Maurerin zieht einen Eimer mit der Masse 8 kg an einem Seil 5 m hoch. Wie groß ist die Hubarbeit? Rechne mit g = 10 N/kg.',
          v: 400,
          e: 'Gewichtskraft: F = 8 kg · 10 N/kg = 80 N. Hubarbeit: W = 80 N · 5 m = 400 J.',
        },
      ])
      return A.val({
        k: `hub-${s.id}`,
        q: s.q,
        v: s.v,
        unit: 'J',
        expl: s.e,
        fw: 'Beim Heben wirkt die Kraft gegen die Gewichtskraft F = m · g. Die Hubarbeit ist W = m · g · h, wobei h die Höhe ist, um die der Körper angehoben wird.',
      })
    },
    () =>
      A.val({
        k: 'kj-umrechnen',
        q: 'Ein Motor verrichtet 4,5 kJ Arbeit. Gib die Arbeit in Joule an.',
        v: 4500,
        unit: 'J',
        expl: '1 kJ sind 1 000 J. Also: 4,5 · 1 000 J = 4 500 J.',
        fw: 'Die Vorsilbe „Kilo“ bedeutet tausend: 1 kJ = 1 000 J. Von kJ nach J multipliziert man mit 1 000.',
      }),
    () =>
      A.val({
        k: 'reibung-schlitten',
        q: 'Ein Schlitten rutscht über rauen Boden 12 m weit. Die Reibungskraft beträgt die ganze Zeit 25 N. Wie groß ist die Reibungsarbeit?',
        v: 300,
        unit: 'J',
        expl: 'Reibungsarbeit: W = F_R · s = 25 N · 12 m = 300 J.',
        fw: 'Auch die Reibungskraft verrichtet Arbeit, wenn der Körper sich bewegt. Diese Reibungsarbeit wird in Wärme umgewandelt.',
      }),
    (rng) =>
      A.mc(rng, {
        k: 'wann-arbeit',
        q: 'Wann wird im Sinne der Physik Arbeit verrichtet?',
        correct: 'Wenn eine Kraft einen Körper ein Stück in Richtung der Kraft bewegt.',
        wrong: [
          'Wenn man sich sehr anstrengt.',
          'Wenn man einen schweren Körper lange festhält.',
          'Immer, wenn eine Kraft wirkt.',
        ],
        expl: 'Arbeit setzt voraus, dass sich der Körper bewegt. Wer nur festhält, übt eine Kraft aus, aber der Weg ist null. Dann ist auch die Arbeit null.',
        fw: 'In der Physik braucht Arbeit immer zwei Dinge: eine Kraft und einen Weg in Richtung der Kraft. Fehlt einer von beiden, wird keine Arbeit verrichtet.',
      }),
    () =>
      A.ms({
        k: 'ms-faelle',
        q: 'In welchen Fällen wird im Sinne der Physik Arbeit verrichtet?',
        correct: ['Ein Kind zieht einen Wagen 10 m weit.', 'Ein Mann hebt einen Koffer auf den Schrank.'],
        wrong: [
          'Eine Frau hält einen Koffer eine Minute lang ruhig in der Hand.',
          'Ein Schüler drückt gegen eine feste Wand, die sich nicht bewegt.',
        ],
        sol: 'Wagen ziehen und Koffer heben',
        expl: 'Beim Ziehen und beim Heben bewegt sich der Körper in Richtung der Kraft. Beim Festhalten und beim Drücken gegen die Wand ist der Weg null, also auch die Arbeit.',
        fw: 'Arbeit = Kraft mal Weg. Ist der Weg null, ist auch die Arbeit null, so sehr die Muskeln auch angestrengt sind.',
      }),
    (rng) =>
      A.mc(rng, {
        k: 'verdoppelung-weg',
        q: 'Die Kraft bleibt gleich, aber der Weg wird doppelt so lang. Was geschieht mit der Arbeit?',
        correct: 'Sie wird doppelt so groß.',
        wrong: ['Sie bleibt gleich.', 'Sie wird halb so groß.', 'Sie wird viermal so groß.'],
        expl: 'Weil W = F · s gilt, verdoppelt sich die Arbeit, wenn sich bei gleicher Kraft der Weg verdoppelt.',
        fw: 'Je größer die Kraft und je länger der Weg, desto größer ist die Arbeit. Beide Größen werden miteinander multipliziert.',
      }),
    (rng) =>
      A.mc(rng, {
        k: 'einheit',
        q: 'Welche Einheit hat die Arbeit?',
        correct: 'Joule (J)',
        wrong: ['Newton (N)', 'Watt (W)', 'Meter (m)'],
        expl: 'Die Einheit der Arbeit ist das Joule. Es gilt 1 J = 1 N · m, denn Arbeit ist Kraft (N) mal Weg (m).',
        fw: 'Die Einheit Joule ist nach dem englischen Physiker James Prescott Joule benannt. Newton ist die Einheit der Kraft, Watt die der Leistung.',
      }),
    () =>
      A.ms({
        k: 'ms-feder',
        q: 'Eine Stahlfeder wird mit der Hand zusammengedrückt. Welche Aussagen sind richtig?',
        correct: ['Beim Zusammendrücken wird Verformungsarbeit verrichtet.', 'Je weiter man die Feder zusammendrückt, desto mehr Arbeit ist nötig.'],
        wrong: ['Beim Zusammendrücken wird keine Arbeit verrichtet, weil die Feder in Ruhe bleibt.', 'Die nötige Arbeit hängt nicht davon ab, wie weit man drückt.'],
        sol: 'Verformungsarbeit wird verrichtet; mehr Weg bedeutet mehr Arbeit',
        expl: 'Die Hand drückt mit einer Kraft und bewegt dabei das Federende. Das ist Verformungsarbeit. Mit größerem Weg wächst auch die Arbeit.',
        fw: 'Wird ein Körper verformt (Feder, Gummiband, Bogen), verrichtet man Verformungsarbeit. Sie steckt danach als Spannenergie in dem Körper.',
      }),
    (rng) =>
      A.pairs(rng, {
        k: 'arten-zuordnen',
        q: 'Welche Art von Arbeit wird verrichtet? Ordne zu.',
        left: ['Ein Koffer wird in den 2. Stock getragen.', 'Ein Expander wird auseinandergezogen.', 'Ein Schlitten wird über rauen Boden gezogen.'],
        right: ['Hubarbeit', 'Verformungsarbeit', 'Reibungsarbeit'],
        expl: 'Beim Tragen nach oben wird gegen die Gewichtskraft gehoben (Hubarbeit). Der Expander wird verformt (Verformungsarbeit). Beim Rutschen muss die Reibungskraft überwunden werden (Reibungsarbeit).',
        fw: 'Man unterscheidet Arbeitsarten danach, gegen welche Kraft gearbeitet wird: Gewichtskraft (Hubarbeit), Federkraft (Verformungsarbeit) oder Reibungskraft (Reibungsarbeit).',
      }),
    (rng) =>
      A.sort(rng, {
        k: 'arbeit-sortieren',
        q: 'Vier Personen ziehen einen Wagen. Ordne nach der verrichteten Arbeit, die kleinste zuerst.',
        items: [
          'Anna: Kraft 20 N, Weg 5 m',
          'Ben: Kraft 50 N, Weg 4 m',
          'Cem: Kraft 10 N, Weg 50 m',
          'Dana: Kraft 100 N, Weg 8 m',
        ],
        sol: 'Anna (100 J) < Ben (200 J) < Cem (500 J) < Dana (800 J)',
        expl: 'Mit W = F · s: Anna 20 · 5 = 100 J, Ben 50 · 4 = 200 J, Cem 10 · 50 = 500 J, Dana 100 · 8 = 800 J.',
        fw: 'Zum Vergleichen muss man Kraft und Weg jeweils multiplizieren. Eine große Kraft allein sagt noch nichts über die Arbeit, es kommt auch auf den Weg an.',
      }),
    () =>
      A.cloze({
        k: 'cloze-jedesto',
        q: 'Ergänze den Merksatz zur Arbeit.',
        segments: ['Wirkt eine Kraft längs eines Weges, wird ', ' verrichtet. Je ', ' die Kraft, desto mehr Arbeit. Je ', ' der Weg, desto mehr Arbeit.'],
        accepted: [['Arbeit'], ['größer', 'grösser', 'stärker'], ['länger', 'größer', 'grösser']],
        sol: 'Arbeit; größer; länger',
        expl: 'Arbeit ist Kraft mal Weg. Wächst eine der beiden Größen, wächst auch die Arbeit.',
        fw: 'Je-desto-Aussagen beschreiben, wie sich eine Größe ändert, wenn man eine andere ändert. Bei W = F · s wächst die Arbeit mit der Kraft und mit dem Weg.',
        placeholders: ['Größe', 'Wort', 'Wort'],
      }),
    () =>
      A.slots({
        k: 'formel-kraft',
        q: 'Stelle die Formel für die Kraft auf, wenn Arbeit und Weg bekannt sind. Einen Block brauchst du nicht.',
        chips: ['F', '=', 'W : s', 'W · s'],
        correct: [0, 1, 2],
        sol: 'F = W : s',
        expl: 'Aus W = F · s folgt durch Teilen durch s: F = W : s.',
        fw: 'Eine Formel mit einem Produkt kann man umstellen: Um eine Größe allein zu bekommen, teilt man durch die andere.',
      }),
    () =>
      A.bars({
        k: 'balken-weg',
        q: 'Ein Wagen wird mit der gleichbleibenden Kraft 10 N gezogen. Stelle im Säulendiagramm die verrichtete Arbeit für die Wege 1 m, 2 m, 3 m und 5 m dar.',
        categories: ['1 m', '2 m', '3 m', '5 m'],
        data: [10, 20, 30, 50],
        yMax: 50,
        step: 10,
        yLabel: 'Arbeit in J',
        sol: '10 J, 20 J, 30 J, 50 J',
        expl: 'W = 10 N · s: 10 J bei 1 m, 20 J bei 2 m, 30 J bei 3 m und 50 J bei 5 m. Doppelter Weg bedeutet doppelte Arbeit.',
        fw: 'Bei gleicher Kraft ist die Arbeit proportional zum Weg: Zum doppelten Weg gehört die doppelte Arbeit.',
      }),
    () =>
      A.line({
        k: 'fs-diagramm',
        q: 'Eine gleichbleibende Kraft von 4 N wirkt auf einem Weg von 6 m. Zeichne den Verlauf der Kraft in das F-s-Diagramm (Weg s in m waagerecht, Kraft F in N senkrecht).',
        xMax: 6,
        yMax: 6,
        segs: [[0, 4, 6, 4]],
        sol: 'Waagerechte Strecke von (0|4) bis (6|4)',
        expl: 'Die Kraft bleibt konstant bei 4 N. Darum ist der Graph eine waagerechte Linie von s = 0 bis s = 6 m. Die Fläche darunter (4 N · 6 m = 24 J) ist die Arbeit.',
        fw: 'Im F-s-Diagramm trägt man die Kraft über dem Weg auf. Bei konstanter Kraft ist die Fläche unter dem Graphen ein Rechteck. Sie entspricht der Arbeit.',
      }),
  ],
  { 'wann-arbeit': 'wann-arbeit', 'ms-faelle': 'wann-arbeit', 'verdoppelung-weg': 'jedesto', 'cloze-jedesto': 'jedesto' },
)

// ═══ Mechanische Arbeit W = F·s (Gymnasium Jg. 7/8) ═══════════════════════════
const G = ergKit('arbeit-gym78')

export const arbeitGym78: Topic['generate'] = G.build(
  [
    () =>
      G.val({
        k: 'rampe-kraft',
        q: 'Ein Fass mit der Gewichtskraft 1 200 N wird über eine reibungsfreie Rampe der Länge 6 m auf eine Ladefläche in 1,5 m Höhe gerollt. Wie groß ist die Kraft längs der Rampe mindestens?',
        v: 300,
        unit: 'N',
        expl: 'Hubarbeit: W = 1 200 N · 1,5 m = 1 800 J. Diese Arbeit verrichtet man längs der Rampe: F = W : s = 1 800 J : 6 m = 300 N.',
        fw: 'Ohne Reibung ist die Arbeit an der schiefen Ebene genauso groß wie die direkte Hubarbeit. Der Weg ist länger, daher genügt eine kleinere Kraft.',
      }),
    () =>
      G.val({
        k: 'lose-rolle-weg',
        q: 'Mit einer losen Rolle wird eine Last der Gewichtskraft 400 N um 2 m angehoben (Reibung und Rollengewicht werden vernachlässigt). Wie viel Meter Seil muss man dafür einziehen?',
        v: 4,
        unit: 'm',
        expl: 'Die lose Rolle halbiert die Kraft auf 200 N. Die Arbeit bleibt gleich: 400 N · 2 m = 800 J = 200 N · s. Also ist s = 4 m.',
        fw: 'Goldene Regel der Mechanik: Was man an Kraft spart, muss man an Weg zugeben. Die aufgewendete Arbeit bleibt gleich.',
      }),
    (rng) => {
      const s = pick(rng, [
        { id: 'a', fmax: 20, s: 0.1, sTxt: '0,10 m', v: 1 },
        { id: 'b', fmax: 30, s: 0.2, sTxt: '0,20 m', v: 3 },
      ])
      return G.val({
        k: `feder-dreieck-${s.id}`,
        q: `Eine Feder wird gespannt. Die Spannkraft wächst gleichmäßig von 0 N bis ${s.fmax} N, während sich das Ende um ${s.sTxt} verschiebt. Wie groß ist die Spannarbeit in J?`,
        v: s.v,
        dec: true,
        unit: 'J',
        expl: `Im F-s-Diagramm ist die Fläche ein Dreieck: W = ½ · ${s.fmax} N · ${String(s.s).replace('.', ',')} m = ${s.v} J.`,
        fw: 'Wächst die Kraft gleichmäßig von null an, rechnet man mit der mittleren Kraft. Die Fläche unter der Geraden ist ein Dreieck mit dem Inhalt ½ · F_max · s.',
      })
    },
    () =>
      G.val({
        k: 'flaeche-zusammengesetzt',
        q: 'Im F-s-Diagramm ist die Kraft zuerst 50 N konstant von s = 0 bis s = 4 m. Danach sinkt sie gleichmäßig auf 0 N bei s = 8 m. Wie groß ist die gesamte Arbeit in J?',
        v: 300,
        unit: 'J',
        expl: 'Rechteck: 50 N · 4 m = 200 J. Dreieck: ½ · 50 N · 4 m = 100 J. Insgesamt 200 J + 100 J = 300 J.',
        fw: 'Die Arbeit ist die Fläche unter dem Graphen im F-s-Diagramm. Setzt sich die Fläche aus Rechteck und Dreieck zusammen, addiert man die Teilflächen.',
      }),
    () =>
      G.val({
        k: 'beschleunigungsarbeit',
        q: 'Ein Wagen wird auf ebener, reibungsfreier Bahn mit der konstanten Kraft 120 N über 15 m beschleunigt. Wie groß ist die verrichtete Beschleunigungsarbeit in J?',
        v: 1800,
        unit: 'J',
        expl: 'Die Kraft wirkt in Fahrtrichtung: W = F · s = 120 N · 15 m = 1 800 J.',
        fw: 'Beschleunigungsarbeit verrichtet man, um einen Körper schneller zu machen. Sie wird als Bewegungsenergie im Körper gespeichert.',
      }),
    () =>
      G.val({
        k: 'kran-hubarbeit',
        q: 'Ein Kran hebt einen Container der Masse 250 kg um 12 m. Wie groß ist die Hubarbeit in kJ? Rechne mit g = 10 N/kg.',
        v: 30,
        dec: true,
        unit: 'kJ',
        expl: 'Gewichtskraft: F = 250 kg · 10 N/kg = 2 500 N. Hubarbeit: W = 2 500 N · 12 m = 30 000 J = 30 kJ.',
        fw: 'Hubarbeit ist W = m · g · h. Große Arbeiten gibt man oft in Kilojoule an: 1 kJ = 1 000 J.',
      }),
    (rng) =>
      G.mc(rng, {
        k: 'goldene-regel',
        q: 'Was besagt die Goldene Regel der Mechanik?',
        correct: 'Was man an Kraft spart, muss man an Weg zugeben. Die Arbeit bleibt gleich.',
        wrong: [
          'Mit einfachen Maschinen kann man Arbeit sparen.',
          'Eine einfache Maschine verkleinert Kraft und Weg zugleich.',
          'Die Kraft bleibt immer gleich, nur der Weg ändert sich.',
        ],
        expl: 'Hebel, Rollen und schiefe Ebenen verringern die nötige Kraft, verlängern aber den Weg im gleichen Verhältnis. Das Produkt F · s ändert sich nicht.',
        fw: 'Einfache Maschinen wandeln Kraft und Weg um, sie sparen aber keine Arbeit. Mit Reibung ist die nötige Arbeit sogar größer.',
      }),
    () =>
      G.ms({
        k: 'ms-schiefe-ebene',
        q: 'Ein Körper wird ohne Reibung über eine schiefe Ebene hochgezogen. Welche Aussagen sind richtig?',
        correct: ['Die nötige Kraft ist kleiner als die Gewichtskraft.', 'Der Weg längs der Ebene ist länger als die Höhe.', 'Die Arbeit ist so groß wie beim senkrechten Heben.'],
        wrong: ['Die Arbeit ist kleiner als beim senkrechten Heben.', 'Der Weg ist genauso lang wie die Höhe.'],
        sol: 'Kleinere Kraft, längerer Weg, gleiche Arbeit',
        expl: 'Die schiefe Ebene tauscht Kraft gegen Weg. Reibungsfrei ist die Arbeit gleich der Hubarbeit.',
        fw: 'Je flacher die schiefe Ebene, desto kleiner die nötige Kraft und desto länger der Weg. Die Arbeit bleibt (ohne Reibung) gleich.',
      }),
    (rng) =>
      G.mc(rng, {
        k: 'flaeche-bedeutung',
        q: 'Was bedeutet die Fläche zwischen dem Graphen und der Weg-Achse im F-s-Diagramm?',
        correct: 'Die verrichtete Arbeit',
        wrong: ['Die mittlere Geschwindigkeit', 'Die Leistung', 'Die Masse des Körpers'],
        expl: 'Die Höhe der Fläche ist die Kraft, die Breite ist der Weg. Kraft mal Weg ist die Arbeit.',
        fw: 'Beim Rechteck ist der Flächeninhalt Breite mal Höhe. Im F-s-Diagramm ergibt das Kraft mal Weg und damit die Arbeit.',
      }),
    () =>
      G.ms({
        k: 'ms-parallel',
        q: 'Wann darf man die Arbeit mit W = F · s berechnen?',
        correct: ['Ein Wagen wird mit konstanter Kraft in Fahrtrichtung gezogen.', 'Eine Last wird mit konstanter Kraft senkrecht nach oben gehoben.'],
        wrong: [
          'Eine Kraft wirkt senkrecht zum Weg und wird trotzdem mit dem Weg multipliziert.',
          'Die Kraft sinkt unterwegs von 10 N auf 0 N, man rechnet aber mit 10 N.',
        ],
        sol: 'Kraft konstant und in Wegrichtung',
        expl: 'Die einfache Formel gilt nur, wenn die Kraft konstant ist und in Richtung des Weges zeigt. Sonst braucht man das Diagramm oder die mittlere Kraft.',
        fw: 'Für W = F · s muss F konstant sein und parallel zu s wirken. Ändert sich die Kraft, liest man die Arbeit aus der Fläche im F-s-Diagramm ab.',
      }),
    (rng) =>
      G.mc(rng, {
        k: 'kraft-verdoppelt',
        q: 'Die Kraft wird verdoppelt, der Weg halbiert. Was geschieht mit der Arbeit?',
        correct: 'Sie bleibt gleich.',
        wrong: ['Sie verdoppelt sich.', 'Sie halbiert sich.', 'Sie vervierfacht sich.'],
        expl: 'Neue Arbeit: 2 F · ½ s = F · s. Die Arbeit ist unverändert.',
        fw: 'Weil Kraft und Weg multipliziert werden, gleichen sich gegenläufige Änderungen aus. Das ist die Grundidee der Goldenen Regel.',
      }),
    (rng) =>
      G.pairs(rng, {
        k: 'arbeitsarten',
        q: 'Ordne jeder Situation die passende Arbeitsart zu.',
        left: ['Ein Gewichtheber stemmt eine Hantel.', 'Ein Bogen wird gespannt.', 'Ein Kasten wird über rauen Boden geschoben.', 'Ein Auto wird aus dem Stand auf Tempo gebracht.'],
        right: ['Hubarbeit', 'Spann- oder Verformungsarbeit', 'Reibungsarbeit', 'Beschleunigungsarbeit'],
        expl: 'Es kommt darauf an, wogegen die Kraft wirkt: Gewichtskraft, Federkraft, Reibungskraft oder die Trägheit des Körpers.',
        fw: 'Die vier Arbeitsarten unterscheiden sich in ihrer Wirkung: Hubarbeit erhöht die Lage, Spannarbeit verformt, Reibungsarbeit erwärmt, Beschleunigungsarbeit erhöht das Tempo.',
      }),
    (rng) =>
      G.sort(rng, {
        k: 'arbeit-sortieren',
        q: 'Vier Vorgänge sind mit Kraft und Weg beschrieben. Ordne nach der verrichteten Arbeit, die kleinste zuerst.',
        items: ['30 N über 2 m', '0,5 kN über 0,4 m', '12 N über 25 m', '2 kN über 0,5 m'],
        sol: '60 J < 200 J < 300 J < 1 000 J',
        expl: 'Rechne alles in N und m um: 30 N · 2 m = 60 J; 500 N · 0,4 m = 200 J; 12 N · 25 m = 300 J; 2 000 N · 0,5 m = 1 000 J.',
        fw: 'Vor dem Vergleichen müssen die Einheiten stimmen: 1 kN = 1 000 N. Erst dann multipliziert man Kraft und Weg.',
      }),
    () =>
      G.slots({
        k: 'formel-spannarbeit',
        q: 'Baue die Formel für die Spannarbeit einer Feder, deren Kraft gleichmäßig von 0 auf F_max wächst. Einen Block brauchst du nicht.',
        chips: ['W', '=', '½ · F_max · s', 'F_max + s'],
        correct: [0, 1, 2],
        sol: 'W = ½ · F_max · s',
        expl: 'Die Fläche im F-s-Diagramm ist ein Dreieck mit der Grundseite s und der Höhe F_max. Der Flächeninhalt ist ½ · s · F_max.',
        fw: 'Das Dreieck unter einer ansteigenden Geraden hat den halben Inhalt des umschließenden Rechtecks. Daher der Faktor ½.',
      }),
    () =>
      G.line({
        k: 'fs-ansteigend',
        q: 'Eine Federkraft steigt gleichmäßig von 0 N bei s = 0 auf 6 N bei s = 4 m. Zeichne den Graphen in das F-s-Diagramm (s in m waagerecht, F in N senkrecht).',
        xMax: 4,
        yMax: 6,
        segs: [[0, 0, 4, 6]],
        sol: 'Strecke von (0|0) nach (4|6)',
        expl: 'Der Graph beginnt im Ursprung und steigt geradlinig bis (4|6). Die Dreiecksfläche ½ · 4 m · 6 N = 12 J ist die Spannarbeit.',
        fw: 'Eine Feder folgt in ihrem Dehnungsbereich dem Hooke’schen Gesetz: Die Kraft ist proportional zur Verlängerung. Der Graph ist eine Ursprungsgerade.',
      }),
    () =>
      G.click({
        k: 'punkt-endpunkt',
        q: 'Eine konstante Kraft von 4 N verrichtet 20 J Arbeit. Im F-s-Diagramm (s in m waagerecht, F in N senkrecht) ist der Anfang der Kraftlinie markiert. Tippe auf das Ende der Linie.',
        x: 5,
        y: 4,
        xMax: 8,
        yMax: 6,
        markers: [{ x: 0, y: 4, label: 'A' }],
        expl: 'Aus W = F · s folgt s = 20 J : 4 N = 5 m. Die waagerechte Linie endet bei s = 5 m, F = 4 N.',
        fw: 'Bei konstanter Kraft liegt der Graph waagerecht. Länge der Linie mal Höhe ergibt die Arbeit.',
      }),
    () =>
      G.bars({
        k: 'balken-goldene-regel',
        q: 'Eine Last mit der Gewichtskraft 800 N wird 1,5 m hoch gebracht, einmal direkt, einmal über eine reibungsfreie Rampe und einmal mit einer reibungsfreien losen Rolle. Stelle die jeweils verrichtete Arbeit dar.',
        categories: ['direkt', 'Rampe', 'lose Rolle'],
        data: [12, 12, 12],
        yMax: 16,
        step: 2,
        yLabel: 'Arbeit in 100 J',
        sol: 'Alle drei: 1 200 J (12 Einheiten)',
        expl: 'Direkt: 800 N · 1,5 m = 1 200 J. Rampe und Rolle verringern die Kraft, verlängern aber den Weg im gleichen Verhältnis. Reibungsfrei bleibt die Arbeit bei 1 200 J.',
        fw: 'Einfache Maschinen sparen Kraft, nicht Arbeit. Das gilt für Hebel, Rollen, Flaschenzüge und schiefe Ebenen.',
      }),
    () =>
      G.cloze({
        k: 'cloze-goldene-regel',
        q: 'Ergänze die Goldene Regel der Mechanik.',
        segments: ['Bei einer einfachen Maschine spart man an ', ', muss aber einen längeren ', ' zurücklegen. Die ', ' ändert sich nicht.'],
        accepted: [['Kraft'], ['Weg'], ['Arbeit']],
        sol: 'Kraft; Weg; Arbeit',
        expl: 'Kraft und Weg ändern sich gegenläufig, ihr Produkt (die Arbeit) bleibt gleich.',
        fw: 'Die Goldene Regel gilt ohne Reibung genau. Mit Reibung muss man zusätzlich Reibungsarbeit aufbringen.',
        placeholders: ['Größe', 'Größe', 'Größe'],
      }),
  ],
  { 'goldene-regel': 'goldene-regel', 'cloze-goldene-regel': 'goldene-regel', 'kraft-verdoppelt': 'goldene-regel-zahl', 'balken-goldene-regel': 'goldene-regel-zahl' },
)

// ═══ Mechanische Leistung P = W/t (Hauptschule) ═══════════════════════════════
const L = ergKit('leistung-p-wt')

export const leistungPWt: Topic['generate'] = L.build(
  [
    swVariant({
      key: L.dk('stoppuhr-schlitten'),
      question: 'Ein Schlitten wird mit der gleichbleibenden Kraft 50 N über die 20 m lange Strecke zwischen Start und Ziel gezogen. Miss mit der Stoppuhr, wie lange der Vorgang dauert.',
      mode: 'measure',
      duration: 10,
      animation: { kind: 'move', distanceLabel: 's = 20 m' },
      solution: '10 s (±0,3 s)',
      explanation: 'Der Schlitten braucht 10 s. Die verrichtete Arbeit ist W = 50 N · 20 m = 1 000 J. Die Leistung ist damit P = W : t = 1 000 J : 10 s = 100 W.',
      fw: 'Die Leistung hängt von der verrichteten Arbeit und von der benötigten Zeit ab. Die Zeit misst man mit einer Stoppuhr.',
    }),
    (rng) => {
      const s = pick(rng, [
        { id: 'kran', q: 'Ein Kran verrichtet in 20 s eine Arbeit von 6 000 J. Wie groß ist seine Leistung?', v: 300, e: 'P = W : t = 6 000 J : 20 s = 300 W.' },
        { id: 'aufzug', q: 'Der Motor eines Aufzugs verrichtet in 8 s eine Arbeit von 24 000 J. Wie groß ist seine Leistung?', v: 3000, e: 'P = W : t = 24 000 J : 8 s = 3 000 W.' },
      ])
      return L.val({
        k: `p-${s.id}`,
        q: s.q,
        v: s.v,
        unit: 'W',
        expl: s.e,
        fw: 'Die Leistung gibt an, wie viel Arbeit in einer Sekunde verrichtet wird: P = W : t. Die Einheit ist 1 Watt = 1 Joule pro Sekunde (1 W = 1 J/s).',
      })
    },
    () =>
      L.val({
        k: 'w-gesucht',
        q: 'Eine Pumpe hat die Leistung 500 W und läuft 40 s lang. Welche Arbeit verrichtet sie?',
        v: 20000,
        unit: 'J',
        expl: 'Aus P = W : t folgt W = P · t = 500 W · 40 s = 20 000 J.',
        fw: 'Die Formel P = W : t lässt sich nach der Arbeit umstellen: W = P · t. Leistung mal Zeit ergibt die Arbeit.',
      }),
    () =>
      L.val({
        k: 't-gesucht',
        q: 'Eine Maschine hat die Leistung 250 W. Sie soll 3 000 J Arbeit verrichten. Wie lange braucht sie dafür?',
        v: 12,
        unit: 's',
        expl: 'Aus P = W : t folgt t = W : P = 3 000 J : 250 W = 12 s.',
        fw: 'Die Formel P = W : t lässt sich nach der Zeit umstellen: t = W : P. Je größer die Leistung, desto kürzer dauert dieselbe Arbeit.',
      }),
    () =>
      L.val({
        k: 'treppe-lea',
        q: 'Lea hat die Masse 50 kg. Sie steigt eine Treppe 4 m hoch und braucht dafür 10 s. Wie groß ist ihre Leistung? Rechne mit g = 10 N/kg.',
        v: 200,
        unit: 'W',
        expl: 'Gewichtskraft: F = 50 kg · 10 N/kg = 500 N. Hubarbeit: W = 500 N · 4 m = 2 000 J. Leistung: P = 2 000 J : 10 s = 200 W.',
        fw: 'Beim Treppensteigen verrichtet man Hubarbeit W = m · g · h. Teilt man sie durch die benötigte Zeit, erhält man die Leistung.',
      }),
    () =>
      L.val({
        k: 'kw-umrechnen',
        q: 'Ein Motor hat die Leistung 2,5 kW. Gib die Leistung in Watt an.',
        v: 2500,
        unit: 'W',
        expl: '1 kW sind 1 000 W. Also: 2,5 · 1 000 W = 2 500 W.',
        fw: 'Die Vorsilbe „Kilo“ bedeutet tausend: 1 kW = 1 000 W. Große Leistungen gibt man gern in kW an.',
      }),
    () =>
      L.val({
        k: 'kran-hub',
        q: 'Ein Kran hebt eine Last der Masse 300 kg in 15 s um 10 m. Wie groß ist seine Leistung? Rechne mit g = 10 N/kg.',
        v: 2000,
        unit: 'W',
        expl: 'Gewichtskraft: F = 300 kg · 10 N/kg = 3 000 N. Hubarbeit: W = 3 000 N · 10 m = 30 000 J. Leistung: P = 30 000 J : 15 s = 2 000 W.',
        fw: 'Erst die Hubarbeit aus Masse, Ortsfaktor und Höhe berechnen, dann durch die Zeit teilen.',
      }),
    (rng) =>
      L.mc(rng, {
        k: 'jedesto-maschinen',
        q: 'Zwei Maschinen verrichten dieselbe Arbeit. Maschine A braucht dafür 10 s, Maschine B braucht 20 s. Welche Aussage stimmt?',
        correct: 'Maschine A hat die größere Leistung.',
        wrong: ['Maschine B hat die größere Leistung.', 'Beide haben dieselbe Leistung.', 'Die Leistung lässt sich ohne die Masse nicht vergleichen.'],
        expl: 'Gleiche Arbeit in kürzerer Zeit bedeutet größere Leistung. Maschine A hat doppelt so viel Leistung wie B.',
        fw: 'Je-desto: Bei gleicher Arbeit gilt: je kürzer die Zeit, desto größer die Leistung.',
      }),
    (rng) =>
      L.mc(rng, {
        k: 'leistung-bedeutung',
        q: 'Was gibt die Leistung einer Maschine an?',
        correct: 'Wie viel Arbeit sie in einer Sekunde verrichtet.',
        wrong: ['Wie groß ihre Masse ist.', 'Wie weit sie die Last transportiert.', 'Wie stark ihre Kraft höchstens ist.'],
        expl: 'Leistung ist Arbeit pro Zeit. Eine Maschine mit 100 W verrichtet jede Sekunde 100 J Arbeit.',
        fw: 'Die Leistung beschreibt, wie schnell Arbeit verrichtet wird, nicht wie viel Arbeit insgesamt anfällt.',
      }),
    (rng) =>
      L.mc(rng, {
        k: 'einheit',
        q: 'Welche Einheit hat die Leistung?',
        correct: 'Watt (W)',
        wrong: ['Joule (J)', 'Newton (N)', 'Sekunde (s)'],
        expl: 'Die Leistung wird in Watt gemessen. 1 W bedeutet 1 Joule Arbeit pro Sekunde.',
        fw: 'Die Einheit Watt ist nach James Watt benannt, der die Dampfmaschine entscheidend verbesserte.',
      }),
    () =>
      L.ms({
        k: 'ms-aussagen',
        q: 'Welche Aussagen über die Leistung sind richtig?',
        correct: ['Eine Maschine mit 2 kW verrichtet in einer Sekunde 2 000 J Arbeit.', 'Bei doppelter Leistung dauert dieselbe Arbeit nur halb so lang.'],
        wrong: ['Je größer die Leistung, desto länger dauert dieselbe Arbeit.', 'Leistung und Arbeit sind dasselbe.'],
        sol: '2 kW = 2 000 J pro Sekunde; doppelte Leistung = halbe Zeit',
        expl: '1 kW = 1 000 J/s. Weil t = W : P gilt, halbiert doppelte Leistung die Zeit. Arbeit und Leistung sind verschiedene Größen.',
        fw: 'Arbeit wird in Joule gemessen, Leistung in Watt. Die Leistung hängt von der Zeit ab, die Arbeit nicht.',
      }),
    (rng) =>
      L.mc(rng, {
        k: 'pferdestaerke',
        q: 'Früher gab man die Leistung von Motoren in Pferdestärken (PS) an. Wie viel Watt entspricht 1 PS ungefähr?',
        correct: 'etwa 735 W',
        wrong: ['etwa 75 W', 'etwa 7 350 W', 'etwa 10 W'],
        expl: '1 PS ist rund 0,735 kW, also etwa 735 W. Ein Auto mit 100 PS hat damit gut 73 kW.',
        fw: 'Die Pferdestärke wurde eingeführt, um Dampfmaschinen mit der Arbeit von Pferden zu vergleichen. Heute nimmt man Watt oder Kilowatt.',
      }),
    (rng) =>
      L.pairs(rng, {
        k: 'groessenordnung',
        q: 'Ordne die ungefähre Leistung zu (Richtwerte).',
        left: ['Radfahrer im Dauerbetrieb', 'Motor eines Kleinwagens', 'Elektrolokomotive'],
        right: ['etwa 100 W', 'etwa 60 kW', 'einige Megawatt'],
        expl: 'Ein Mensch kann auf Dauer nur etwa 100 W leisten. Ein Kleinwagen-Motor kommt auf einige Dutzend Kilowatt, eine Lokomotive auf viele tausend Kilowatt.',
        fw: 'Leistungen in Technik und Alltag umfassen viele Größenordnungen: vom Menschen mit etwa 100 W bis zum Kraftwerk mit Hunderten Megawatt.',
      }),
    (rng) =>
      L.sort(rng, {
        k: 'leistung-ordnen',
        q: 'Ordne die Leistungen, die kleinste zuerst.',
        items: ['Schüler beim Treppensteigen: 200 W', 'Staubsauger-Motor: 0,8 kW', 'Herdplatte: 1 500 W', 'Pkw-Motor: 60 kW'],
        sol: '200 W < 800 W < 1 500 W < 60 000 W',
        expl: 'Umgerechnet: 0,8 kW sind 800 W, 60 kW sind 60 000 W. Damit ergibt sich die Reihenfolge 200 W, 800 W, 1 500 W, 60 000 W.',
        fw: 'Zum Ordnen rechnet man alle Werte in dieselbe Einheit um. 1 kW sind 1 000 W.',
      }),
    () =>
      L.cloze({
        k: 'cloze-messplan',
        q: 'Du willst deine Leistung beim Treppensteigen schätzen. Ergänze den Messplan.',
        segments: ['Die Masse misst du mit einer ', ', die Höhe der Treppe mit einem ', ' und die Zeit mit einer ', '.'],
        accepted: [['Waage', 'Personenwaage'], ['Maßband', 'Zollstock', 'Meterstab', 'Bandmaß'], ['Stoppuhr', 'Uhr']],
        sol: 'Waage; Maßband; Stoppuhr',
        expl: 'Aus Masse und Höhe berechnet man die Hubarbeit W = m · g · h. Teilt man sie durch die gemessene Zeit, erhält man die Leistung.',
        fw: 'Für die Leistung braucht man drei Messungen: Masse, Höhe und Zeit. Bei der Zeit ist die Stoppuhr wichtig, denn sie wird im Nenner geteilt.',
        placeholders: ['Gerät', 'Gerät', 'Gerät'],
      }),
    () =>
      L.slots({
        k: 'formel-leistung',
        q: 'Baue die Formel für die Leistung. Einen Block brauchst du nicht.',
        chips: ['P', '=', 'W : t', 'W · t'],
        correct: [0, 1, 2],
        sol: 'P = W : t',
        expl: 'Leistung ist Arbeit pro Zeit, also Arbeit geteilt durch Zeit.',
        fw: 'Das Wort „pro“ bedeutet geteilt durch. Arbeit pro Sekunde ist Arbeit geteilt durch Zeit.',
      }),
    () =>
      L.bars({
        k: 'balken-leistung',
        q: 'Vier Kinder steigen jeweils dieselbe Treppe hinauf und verrichten dabei je 2 500 J Hubarbeit. Anna braucht 5 s, Ben 10 s, Cem 25 s und Dina 50 s. Stelle die Leistung der Kinder dar.',
        categories: ['Anna', 'Ben', 'Cem', 'Dina'],
        data: [500, 250, 100, 50],
        yMax: 500,
        step: 50,
        yLabel: 'Leistung in W',
        sol: 'Anna 500 W, Ben 250 W, Cem 100 W, Dina 50 W',
        expl: 'P = W : t: 2 500 J : 5 s = 500 W; 2 500 J : 10 s = 250 W; 2 500 J : 25 s = 100 W; 2 500 J : 50 s = 50 W.',
        fw: 'Bei gleicher Arbeit ist die Leistung umgekehrt proportional zur Zeit: doppelte Zeit bedeutet halbe Leistung.',
      }),
    (rng) =>
      L.pairs(rng, {
        k: 'ursache-wirkung',
        q: 'Was geschieht mit der Leistung? Ordne jeder Änderung die Folge zu.',
        left: ['gleiche Arbeit, halbe Zeit', 'gleiche Arbeit, doppelte Zeit', 'gleiche Zeit, dreifache Arbeit'],
        right: ['Die Leistung verdoppelt sich.', 'Die Leistung halbiert sich.', 'Die Leistung wird dreimal so groß.'],
        expl: 'Mit P = W : t gilt: W : (t/2) = 2 P, W : (2 t) = P/2 und 3 W : t = 3 P.',
        fw: 'Im Bruch W : t wirkt die Arbeit im Zähler, die Zeit im Nenner. Eine längere Zeit verkleinert die Leistung.',
        cause: ['Änderung', 'Folge'],
      }),
  ],
  { 'jedesto-maschinen': 'jedesto', 'ursache-wirkung': 'jedesto', 'treppe-lea': 'treppe', 'cloze-messplan': 'treppe' },
)
