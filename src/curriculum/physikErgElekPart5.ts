/**
 * Physik-Ergaenzungspool, Gruppe Elektrik, Teil 5 (handgeschriebene Aufgaben):
 *   - ph-erg-elek-roehren-elektronenstrahl   Elektronenstrahl-, Bild-, Roentgenroehre, Gasentladung (rs)
 *   - ph-erg-elek-erdmagnetfeld-kompass      Erdmagnetfeld und Kompass (gym)
 *   - ph-erg-elek-leitungsmodell-metall-einfach  Elektronen im Metalldraht (hs)
 *   - ph-erg-elek-reihenschaltung-einfach    Unverzweigter Stromkreis ohne Widerstandsrechnung (hs)
 *
 * Konventionen: technische Stromrichtung von Plus nach Minus, Elektronen bewegen sich entgegengesetzt.
 * Oszilloskop-Ablenkung ist als Modell in der Aufgabe gegeben. Inklinationswerte sind gerundete Naeherungen.
 */
import { pick } from '../lib/rng'
import { AND_EXAMPLE, SERIES_EXAMPLE } from '../lib/circuitExamples'
import { ergTopic, makeKit, withScenarioGroups } from './physikErgElekKit'
import { iconBelongTask, mixedVariants } from './taskHelpers'
import type { PhysikErgTopic } from './physikErgaenzung'

// ═══ 12. Roehren und Elektronenstrahl ═════════════════════════════════════════════════════
const R = makeKit('roehre')

const roehre = mixedVariants(
  (rng) =>
    R.pair(
      rng,
      'pair-bauteile',
      'Eine Elektronenstrahlröhre besteht aus mehreren Teilen. Ordne jedem Teil seine Aufgabe zu.',
      [
        ['Glühkathode', 'sendet durch Erhitzen freie Elektronen aus'],
        ['Anode mit Loch', 'beschleunigt die Elektronen durch eine hohe Spannung'],
        ['Ablenkplatten oder Ablenkspulen', 'lenken den Elektronenstrahl ab'],
        ['Leuchtschirm', 'leuchtet an der Stelle auf, wo die Elektronen auftreffen'],
      ],
      'Die Kathode wird geheizt und gibt Elektronen ab. Eine hohe Spannung beschleunigt sie zur Anode, ein Teil fliegt durch das Loch. Ablenkplatten oder Spulen lenken den Strahl, auf dem Schirm entsteht ein Leuchtpunkt.',
      'In einer Elektronenstrahlröhre werden Elektronen erzeugt, beschleunigt, abgelenkt und sichtbar gemacht. Sie wurde in Oszilloskopen und früheren Fernsehern genutzt.',
    ),
  (rng) =>
    R.mc(
      rng,
      'mc-vakuum',
      'Warum befindet sich in einer Elektronenstrahlröhre ein Vakuum?',
      'Die Elektronen sollen nicht mit Luftteilchen zusammenstoßen und abgebremst werden.',
      [
        'Im Vakuum werden die Elektronen schneller erzeugt.',
        'Luft würde die Kathode kühlen, sodass sie nicht mehr glüht.',
        'Im Vakuum fließt kein Strom, deshalb ist die Röhre ungefährlich.',
      ],
      'Fliegen die Elektronen durch Luft, stoßen sie dauernd mit Gasteilchen zusammen und würden gestreut. Im Vakuum erreichen sie auf geradem Weg den Schirm. Ein Nebeneffekt ist, dass die heiße Kathode nicht verbrennt.',
      'Der Elektronenstrahl ist ein Strahl freier Elektronen. Damit er sich ungestört ausbreiten kann, wird die Luft aus der Röhre weitgehend entfernt.',
    ),
  () =>
    R.cloze(
      'cloze-emission',
      'Ergänze den Satz zur Kathode.',
      ['Treten Elektronen aus einem glühenden Draht aus, nennt man diesen Vorgang ', '.'],
      [['Glühemission', 'Glühelektrischer Effekt', 'Glühemission von Elektronen']],
      'Glühemission',
      'Bei hoher Temperatur können Elektronen die Metalloberfläche verlassen. Man spricht von Glühemission oder dem glühelektrischen Effekt.',
      'Elektronen sind im Metall durch Kräfte gebunden. Bei starker Erhitzung reicht ihre Energie aus, um das Metall zu verlassen.',
    ),
  (rng) =>
    R.pair(
      rng,
      'cause-ablenkung',
      'Wie verhält sich der Elektronenstrahl? Ordne jeder Änderung die Folge zu.',
      [
        ['Die obere Ablenkplatte wird positiv, die untere negativ.', 'Der Strahl wird nach oben abgelenkt.'],
        ['Die Spannung an den Ablenkplatten wird größer.', 'Die Ablenkung des Strahls wird größer.'],
        ['Die Beschleunigungsspannung wird größer (schnellere Elektronen).', 'Der Strahl wird bei gleicher Plattenspannung weniger abgelenkt.'],
        ['Ein Magnet wird seitlich an die Röhre gehalten.', 'Der Strahl wird abgelenkt und das Bild verzerrt.'],
      ],
      'Elektronen sind negativ geladen und werden von der positiven Platte angezogen. Eine größere Plattenspannung lenkt stärker ab. Schnellere Elektronen verweilen kürzer im Feld und werden weniger abgelenkt. Auch ein Magnetfeld lenkt bewegte Elektronen ab.',
      'Der Elektronenstrahl lässt sich durch elektrische und magnetische Felder ablenken. Das nutzt man im Oszilloskop und in der Bildröhre.',
      ['Änderung', 'Folge'],
    ),
  (rng) => {
    const s = pick(rng, [
      { q: 'Elektronen werden in einer Röhre durch die Spannung 5 000 V beschleunigt. Welche Energie gewinnt jedes Elektron? Gib sie in eV an (1 eV ist die Energie, die ein Elektron bei der Spannung 1 V gewinnt).', v: 5000, u: 'eV', e: 'Ein Elektron gewinnt bei jeder Volt Beschleunigungsspannung 1 eV. Bei 5 000 V sind es 5 000 eV.' },
      { q: 'In einer Röntgenröhre werden Elektronen durch die Spannung 40 kV beschleunigt. Welche Energie gewinnt jedes Elektron? Gib sie in keV an (1 eV ist die Energie bei 1 V).', v: 40, u: 'keV', e: 'Bei 40 kV gewinnt jedes Elektron 40 keV, denn je Volt sind es 1 eV und 1 keV = 1 000 eV.' },
    ])
    return R.num('energie-ev', s.q, s.v, s.e, 'Die Energie eines Elektrons, das eine Spannung durchläuft, gibt man in Elektronenvolt an. Ein Elektronenvolt (eV) ist die Energie, die ein Elektron beim Durchlaufen von 1 V gewinnt. Daraus folgt der Zahlenwert sofort aus der Spannung.', { unit: s.u })
  },
  () =>
    R.click(
      'click-oszi',
      {
        q: 'Im Oszilloskop lenkt in dieser Aufgabe jedes Volt Spannung den Elektronenstrahl um 1 Kästchen ab: positive Spannung an den Y-Platten nach oben, negative nach unten, positive Spannung an den X-Platten nach rechts, negative nach links. Ohne Spannung trifft der Strahl den Punkt M(5|5). Es liegen +2 V an den Y-Platten und −3 V an den X-Platten. Wo trifft der Strahl auf den Schirm?',
        x: 2,
        y: 7,
        xRange: [0, 10],
        yRange: [0, 10],
        cell: 26,
        markers: [{ x: 5, y: 5, label: 'M' }],
        sol: '(2|7)',
        expl: '+2 V an den Y-Platten verschieben den Strahl um 2 Kästchen nach oben (y = 7), −3 V an den X-Platten um 3 Kästchen nach links (x = 2). Der Leuchtpunkt liegt bei (2|7).',
      },
      'Zwei Plattenpaare lenken den Strahl in zwei Richtungen ab. Die Wirkungen addieren sich, so dass jeder Punkt des Schirms erreichbar ist.',
    ),
  () =>
    R.click(
      'click-oszi2',
      {
        q: 'Im Oszilloskop lenkt in dieser Aufgabe jedes Volt Spannung den Elektronenstrahl um 1 Kästchen ab: positive Spannung an den Y-Platten nach oben, negative nach unten, positive Spannung an den X-Platten nach rechts, negative nach links. Ohne Spannung trifft der Strahl den Punkt M(5|5). Es liegen −2 V an den Y-Platten und +4 V an den X-Platten. Wo trifft der Strahl auf den Schirm?',
        x: 9,
        y: 3,
        xRange: [0, 10],
        yRange: [0, 10],
        cell: 26,
        markers: [{ x: 5, y: 5, label: 'M' }],
        sol: '(9|3)',
        expl: '−2 V an den Y-Platten verschieben den Strahl um 2 Kästchen nach unten (y = 3), +4 V an den X-Platten um 4 Kästchen nach rechts (x = 9). Der Leuchtpunkt liegt bei (9|3).',
      },
      'Die Ablenkung des Strahls ist zur angelegten Spannung proportional. Mit zwei Spannungen kann man jeden Punkt auf dem Schirm ansteuern.',
    ),
  (rng) =>
    R.pair(
      rng,
      'pair-roehren',
      'Ordne jeder Röhre ihr Wirkprinzip zu.',
      [
        ['Bildröhre eines Röhrenfernsehers', 'Ein Elektronenstrahl trifft auf einen Leuchtschirm.'],
        ['Röntgenröhre', 'Schnelle Elektronen werden in der Anode abgebremst, dabei entsteht Röntgenstrahlung.'],
        ['Leuchtstoffröhre', 'Eine Gasentladung regt Gas zum Leuchten an, ein Leuchtstoff wandelt das Licht um.'],
        ['Glimmlampe', 'In einem Gas bei kleinem Druck leuchtet ein Glimmlicht an der Elektrode.'],
      ],
      'In Bild- und Röntgenröhre bewegen sich Elektronen im Vakuum. In Leuchtstoffröhre und Glimmlampe findet in einem Gas bei geringem Druck eine Gasentladung statt.',
      'Man unterscheidet Röhren mit Vakuum, in denen ein Elektronenstrahl entsteht, von gasgefüllten Röhren, in denen Gas durch einen Strom zum Leuchten angeregt wird.',
    ),
  (rng) =>
    R.mc(
      rng,
      'mc-roentgen',
      'Wie entsteht Röntgenstrahlung in einer Röntgenröhre?',
      'Sehr schnelle Elektronen werden in der Anode abgebremst.',
      [
        'Die Glühkathode strahlt bei sehr hoher Temperatur Röntgenstrahlung ab.',
        'Das Vakuum in der Röhre wird durch Strom zum Leuchten gebracht.',
        'Die Ablenkplatten erzeugen die Strahlung.',
      ],
      'Eine hohe Spannung beschleunigt Elektronen auf große Geschwindigkeit. Treffen sie auf die Anode, werden sie abgebremst. Ein Teil ihrer Energie wird als Röntgenstrahlung abgegeben, der größere Teil erwärmt die Anode.',
      'Röntgenstrahlung ist eine kurzwellige elektromagnetische Strahlung. Sie entsteht, wenn schnelle Elektronen plötzlich abgebremst werden.',
    ),
  () =>
    R.sort(
      'sort-ablauf',
      'Ordne die Vorgänge in einer Elektronenstrahlröhre in der richtigen Reihenfolge. Beginne mit dem ersten Vorgang.',
      [
        'Die Glühkathode wird erhitzt.',
        'Elektronen treten aus der Kathode aus.',
        'Eine hohe Spannung beschleunigt die Elektronen.',
        'Ablenkplatten lenken den Strahl ab.',
        'Die Elektronen treffen auf den Leuchtschirm, der Schirm leuchtet.',
      ],
      'Erst wenn die Kathode heiß ist, treten Elektronen aus. Dann werden sie beschleunigt, abgelenkt und treffen schließlich auf den Schirm.',
      'Die Teile einer Elektronenstrahlröhre sind in der Reihenfolge angeordnet, in der der Strahl entsteht und verarbeitet wird.',
      'Heizen → Austritt → Beschleunigen → Ablenken → Leuchtpunkt',
    ),
  () =>
    R.ms(
      'ms-gas',
      'Welche Geräte arbeiten mit einer Gasentladung?',
      ['Leuchtstoffröhre', 'Glimmlampe', 'Neonreklame'],
      ['Glühlampe', 'Elektrischer Toaster'],
      'Bei einer Gasentladung leitet ein Gas bei geringem Druck, weil Ladungsträger frei werden. Es leuchtet dabei. In der Glühlampe glüht ein fester Draht, im Toaster erwärmt der Strom einen Heizdraht.',
      'Gase leiten den Strom nur, wenn freie Ladungsträger vorhanden sind. In einer Gasentladung entstehen sie durch Zusammenstöße schneller Teilchen.',
    ),
  (rng) =>
    R.classify(
      rng,
      'classify-aussagen',
      'Zu welcher Röhre gehört die Aussage? Ordne zu.',
      ['Elektronenstrahlröhre (Bildröhre)', 'Röntgenröhre', 'Leuchtstoffröhre'],
      [
        ['Die Elektronen treffen auf einen Leuchtschirm.', 0],
        ['Die Elektronen treffen auf die Anode, dabei entsteht unsichtbare Strahlung.', 1],
        ['Quecksilberdampf wird zum Leuchten angeregt.', 2],
        ['Der Strahl wird durch Spulen oder Platten abgelenkt.', 0],
      ],
      'Die Bildröhre lenkt den Elektronenstrahl ab und lässt ihn auf einen Schirm treffen. In der Röntgenröhre erzeugt das Abbremsen der Elektronen in der Anode Röntgenstrahlung. In der Leuchtstoffröhre wird ein Gas zum Leuchten angeregt.',
      'Alle drei Röhren nutzen elektrische Entladungen, aber unterschiedlich: im Vakuum mit Elektronenstrahl oder im Gas.',
    ),
  () =>
    R.num(
      'leistung-roentgen',
      'Eine Röntgenröhre liegt an der Spannung 50 kV (50 000 V). Der Strom durch die Röhre beträgt 10 mA (0,01 A). Wie groß ist die elektrische Leistung der Röhre?',
      500,
      'P = U · I = 50 000 V · 0,01 A = 500 W. Fast die gesamte Leistung erwärmt die Anode.',
      'Auch bei Röhren berechnet man die elektrische Leistung aus Spannung und Stromstärke. Dabei muss man kV in V und mA in A umrechnen.',
      { unit: 'W' },
    ),
  (rng) =>
    R.pair(
      rng,
      'pair-richtung',
      'Zwischen zwei Ablenkplatten fliegt ein Elektronenstrahl hindurch. Welche Platte ist positiv, wenn der Strahl in die genannte Richtung abgelenkt wird? Ordne zu.',
      [
        ['Der Strahl wird nach oben abgelenkt.', 'obere Platte positiv'],
        ['Der Strahl wird nach unten abgelenkt.', 'untere Platte positiv'],
        ['Der Strahl wird nach links abgelenkt.', 'linke Platte positiv'],
        ['Der Strahl wird nach rechts abgelenkt.', 'rechte Platte positiv'],
      ],
      'Die negativ geladenen Elektronen werden von der positiven Platte angezogen. Deshalb zeigt die Ablenkung immer zur positiven Platte hin.',
      'Entgegengesetzte Ladungen ziehen sich an. Das gilt auch für den Elektronenstrahl zwischen geladenen Platten.',
    ),
)

const ROEHRE_GROUPS: Record<string, string[]> = {
  oszi: ['click-oszi', 'click-oszi2'],
}

// ═══ 13. Erdmagnetfeld und Kompass ════════════════════════════════════════════════════════
const D = makeKit('erde')

const erde = mixedVariants(
  (rng) =>
    D.pair(
      rng,
      'pair-begriffe',
      'Ordne jedem Begriff die passende Erklärung zu.',
      [
        ['Deklination', 'Winkel zwischen geografischer und magnetischer Nordrichtung'],
        ['Inklination', 'Neigungswinkel der Feldlinien gegen die Waagerechte'],
        ['Magnetnadel', 'frei drehbarer kleiner Magnet, der sich im Erdfeld ausrichtet'],
        ['Geografischer Nordpol', 'Durchstoßpunkt der Erdachse, Bezugspunkt für Karten'],
      ],
      'Die Magnetnadel richtet sich nach dem Erdmagnetfeld aus. Dessen Nordrichtung weicht etwas von der geografischen ab (Deklination), und die Feldlinien sind gegen den Boden geneigt (Inklination).',
      'Das Erdmagnetfeld ist nicht genau an die Erdachse gebunden. Deshalb unterscheiden sich magnetischer und geografischer Pol.',
    ),
  (rng) =>
    D.mc(
      rng,
      'mc-nadel',
      'Das nach Norden zeigende Ende einer Kompassnadel wird Nordpol der Nadel genannt. Was folgt daraus für den Pol der Erde im Norden?',
      'Im Norden der Erde liegt der magnetische Südpol des Erdmagneten.',
      [
        'Im Norden der Erde liegt der magnetische Nordpol des Erdmagneten.',
        'Die Erde hat im Norden keinen magnetischen Pol.',
        'Der Nordpol der Nadel zeigt nach Norden, weil die Nadel aus Eisen ist.',
      ],
      'Gleichnamige Pole stoßen sich ab, ungleichnamige ziehen sich an. Der Nordpol der Nadel wird vom magnetischen Südpol des Erdmagneten angezogen. Dieser liegt nahe dem geografischen Nordpol.',
      'Der Name eines Magnetpols bezieht sich auf die Richtung, in die er zeigt. Der „Nordpol“ eines Magneten zeigt nach Norden und wird deshalb vom Südpol des Erdmagneten angezogen.',
    ),
  (rng) =>
    D.classify(
      rng,
      'classify-pole',
      'Ist es ein magnetischer Nordpol oder ein magnetischer Südpol? Ordne zu.',
      ['Nordpol eines Magneten', 'Südpol eines Magneten'],
      [
        ['das nach Norden zeigende Ende der Kompassnadel', 0],
        ['der Pol der Erde im Gebiet des geografischen Nordpols', 1],
        ['der Pol der Erde im Gebiet des geografischen Südpols', 0],
        ['das nach Süden zeigende Ende der Kompassnadel', 1],
      ],
      'Der Nordpol der Nadel zeigt nach Norden und wird vom magnetischen Südpol der Erde angezogen, der im Gebiet des geografischen Nordpols liegt. Entsprechend ist der Erdpol im Süden ein magnetischer Nordpol.',
      'Bei der Erde liegen die magnetischen Pole in der Nähe der geografischen Pole, aber mit vertauschter Bezeichnung.',
    ),
  () =>
    D.click(
      'click-pol',
      {
        q: 'Die Erde wirkt wie ein großer Stabmagnet. Im Bild sind der geografische Nordpol N(5|9) und der geografische Südpol S(5|1) markiert. Tippe auf die Stelle, in deren Nähe der magnetische Südpol des Erdmagneten liegt.',
        x: 5,
        y: 9,
        xRange: [0, 10],
        yRange: [0, 10],
        cell: 26,
        markers: [{ x: 5, y: 9, label: 'N' }, { x: 5, y: 1, label: 'S' }],
        sol: 'in der Nähe von N (5|9)',
        expl: 'Der Nordpol der Kompassnadel wird zum geografischen Norden hin gezogen. Er wird von einem magnetischen Südpol angezogen. Dieser liegt deshalb in der Nähe des geografischen Nordpols.',
      },
      'Die Pole des Erdmagneten liegen in der Nähe der geografischen Pole. Wegen der Anziehung ungleichnamiger Pole ist der Pol im Norden magnetisch ein Südpol.',
    ),
  (rng) =>
    D.mc(
      rng,
      'mc-stoerung',
      'Warum zeigt ein Kompass neben einem großen Stahlträger oft in eine falsche Richtung?',
      'Der Stahl wird magnetisch und erzeugt ein eigenes Magnetfeld, das die Nadel zusätzlich ablenkt.',
      [
        'Stahl verändert das Erdmagnetfeld in der ganzen Stadt.',
        'Die Nadel wird vom Stahl erwärmt und zeigt dadurch ungenau.',
        'Stahl bremst die Nadel durch Reibung ab.',
      ],
      'Eisen und Stahl werden im Erdfeld magnetisch und besitzen dann ein eigenes Feld. Die Nadel richtet sich nach der Summe der Felder. Deshalb liest man einen Kompass nur ab, wenn kein Eisen oder keine Stromleitung in der Nähe ist.',
      'Das Erdmagnetfeld ist schwach. Schon kleine Magnete oder eisenhaltige Gegenstände in der Nähe können es überlagern und die Anzeige verfälschen.',
    ),
  () =>
    D.ms(
      'ms-fehler',
      'Was kann die Anzeige eines Kompasses stören?',
      ['ein Eisengegenstand direkt neben dem Kompass', 'ein Kabel in der Nähe, durch das ein starker Strom fließt', 'ein starker Magnet in der Nähe'],
      ['die Tageszeit', 'das Papier der Landkarte unter dem Kompass'],
      'Eisen, Ströme und Magnete haben eigene Magnetfelder und lenken die Nadel ab. Tageszeit und Papier haben keinen Einfluss auf die Nadel.',
      'Die Nadel zeigt die Richtung des gesamten Magnetfeldes an ihrem Ort. Fremde Magnetfelder müssen deshalb ferngehalten werden.',
    ),
  () =>
    D.ms(
      'ms-fakten',
      'Welche Aussagen zum Erdmagnetfeld sind richtig?',
      ['Die magnetischen Pole liegen in der Nähe der geografischen Pole, fallen aber nicht genau mit ihnen zusammen.', 'Die Lage der magnetischen Pole ändert sich im Laufe der Zeit.'],
      ['Die Feldlinien verlaufen überall auf der Erde waagerecht.', 'Das Erdmagnetfeld hat keinen Einfluss auf Lebewesen oder Teilchen aus dem Weltraum.'],
      'Die Pole wandern langsam. In der Nähe der Pole verlaufen die Feldlinien steil, nur am Äquator etwa waagerecht. Das Erdmagnetfeld lenkt außerdem geladene Teilchen des Sonnenwindes ab und schützt so die Erde.',
      'Das Erdmagnetfeld entsteht im Innern der Erde durch bewegte flüssige Metalle. Es ändert sich langsam und schützt die Atmosphäre vor geladenen Teilchen aus dem Weltall.',
    ),
  () =>
    D.sort(
      'sort-inklination',
      'Die Inklination ist der Neigungswinkel der Feldlinien gegen die Waagerechte. Ordne die Orte nach der ungefähren Inklination, die kleinste zuerst.',
      ['Äquator (etwa 0°)', 'Kairo (etwa 40°)', 'Dresden (etwa 67°)', 'in der Nähe des magnetischen Pols (etwa 90°)'],
      'Am Äquator verlaufen die Feldlinien etwa waagerecht, nach Norden werden sie immer steiler. In der Nähe des magnetischen Pols stehen sie senkrecht. Die Werte sind gerundet.',
      'Mit wachsendem Abstand vom Äquator nimmt die Neigung der Feldlinien zu. Das ist ein Hinweis darauf, dass das Erdfeld wie ein Dipolfeld verläuft.',
      'Äquator < Kairo < Dresden < Pol',
    ),
  (rng) =>
    D.pair(
      rng,
      'pair-natur',
      'Welche Erscheinung hängt mit dem Erdmagnetfeld zusammen? Ordne zu.',
      [
        ['Polarlicht', 'Teilchen des Sonnenwindes werden zu den Polen gelenkt und regen Luft zum Leuchten an.'],
        ['Orientierung von Zugvögeln', 'Manche Tiere können das Magnetfeld der Erde wahrnehmen.'],
        ['Kompass', 'Eine Magnetnadel richtet sich nach dem Erdfeld aus.'],
        ['Schutz der Atmosphäre', 'Das Erdfeld lenkt einen großen Teil des Sonnenwindes um die Erde herum.'],
      ],
      'Das Erdmagnetfeld wirkt auf bewegte geladene Teilchen und auf Magnete. Deshalb gibt es das Polarlicht, den Schutz der Atmosphäre und den Kompass. Manche Tiere nutzen das Feld zur Navigation.',
      'Das Erdmagnetfeld hat viele Auswirkungen. Es dient Menschen und Tieren zur Orientierung und schützt die Erde vor Teilchenstrahlung.',
    ),
  () =>
    D.cloze(
      'cloze-norden',
      'Ergänze den Satz zum Kompass.',
      ['Der Nordpol der Kompassnadel zeigt zum geografischen ', '.'],
      [['Norden', 'Nordpol']],
      'Norden',
      'Die Nadel richtet sich im Erdmagnetfeld aus. Ihr Nordpol zeigt ungefähr zum geografischen Norden.',
      'Ein Kompass funktioniert, weil sich eine frei drehbare Magnetnadel im Magnetfeld der Erde ausrichtet.',
    ),
  (rng) =>
    D.pair(
      rng,
      'cause-kompass',
      'Ein Kompass wird verwendet. Was geschieht? Ordne jeder Situation die Folge zu.',
      [
        ['Der Kompass liegt waagerecht und ungestört.', 'Die Nadel zeigt ungefähr nach Norden.'],
        ['Ein Magnet wird dicht an den Kompass gehalten.', 'Die Nadel richtet sich nach dem Magneten.'],
        ['Der Kompass wird um die eigene Achse gedreht.', 'Die Nadel zeigt weiter nach Norden, das Gehäuse dreht sich.'],
        ['Der Kompass liegt neben einem Stromkabel.', 'Die Nadel wird abgelenkt, sobald Strom fließt.'],
      ],
      'Die Nadel zeigt die Richtung des gesamten Magnetfeldes. Ein starker Magnet oder ein Strom in der Nähe ändert diese Richtung. Dreht man nur das Gehäuse, bleibt die Nadel im Erdfeld ausgerichtet.',
      'Ein Kompass zeigt nur dann nach Norden, wenn keine anderen Magnetfelder in der Nähe stärker sind als das Erdfeld.',
      ['Situation', 'Folge'],
    ),
  () =>
    D.sort(
      'sort-kompass',
      'Ordne die Schritte beim Bestimmen einer Marschrichtung mit dem Kompass. Beginne mit dem ersten Schritt.',
      [
        'Den Kompass waagerecht halten und Metall fernhalten.',
        'Warten, bis die Nadel zur Ruhe gekommen ist.',
        'Das Gehäuse drehen, bis die Nordmarke unter dem Nordpol der Nadel liegt.',
        'Die Marschrichtung an der Skala ablesen.',
      ],
      'Der Kompass muss zuerst richtig gehalten werden. Dann beruhigt sich die Nadel, das Gehäuse wird auf Norden ausgerichtet, und erst danach liest man die Richtung ab.',
      'Eine zuverlässige Messung braucht eine ruhige Nadel und eine richtige Haltung. Sonst zeigt der Kompass falsche Werte an.',
      'Halten → Beruhigen → Ausrichten → Ablesen',
    ),
  (rng) =>
    D.pair(
      rng,
      'pair-kompassrose',
      'Auf der Kompassrose werden Richtungen als Winkel von Norden aus im Uhrzeigersinn angegeben. Ordne jeder Himmelsrichtung den Winkel zu.',
      [
        ['Norden', '0°'],
        ['Osten', '90°'],
        ['Süden', '180°'],
        ['Westen', '270°'],
      ],
      'Von Norden aus im Uhrzeigersinn folgen Osten, Süden und Westen im Abstand von je 90°.',
      'Die Kompassrose teilt den Vollkreis von 360° in vier Hauptrichtungen. Norden hat den Winkel 0° (oder 360°).',
    ),
  () =>
    D.click(
      'click-ost',
      {
        q: 'Die Nadel eines Kompasses liegt im Mittelpunkt M(5|5). Ihr Nordpol zeigt senkrecht nach oben. Im Bild ist oben die Nordrichtung. Wo liegt der Punkt, der 4 Kästchen von M entfernt in Richtung Osten liegt?',
        x: 9,
        y: 5,
        xRange: [0, 10],
        yRange: [0, 10],
        cell: 26,
        markers: [{ x: 5, y: 5, label: 'M' }],
        sol: '(9|5)',
        expl: 'Auf Karten liegt Osten rechts, wenn Norden oben liegt. Vom Mittelpunkt M(5|5) sind es 4 Kästchen nach rechts: Der Punkt liegt bei (9|5).',
      },
      'Haben Karte oder Kompass die Nordrichtung oben, liegt Osten rechts, Süden unten und Westen links. Aus der Nordrichtung ergeben sich alle anderen Himmelsrichtungen.',
    ),
)

const ERDE_GROUPS: Record<string, string[]> = {
  pole: ['classify-pole', 'click-pol'],
}

// ═══ 14. Leitungsmodell Metall ═══════════════════════════════════════════════════════════
const M = makeKit('leitung')

const mIcon = (k: string, q: string, correctId: string, sol: string, expl: string, fw: string) =>
  M.tag(
    iconBelongTask({
      question: q,
      options: [
        { id: 'schraube', label: 'Eisenschraube', icon: '🔩' },
        { id: 'holz', label: 'Holzstab', icon: '🪵' },
        { id: 'glas', label: 'Glas', icon: '🥛' },
        { id: 'wolle', label: 'Wollfaden', icon: '🧵' },
      ],
      correctId,
      solution: sol,
      explanation: expl,
    }),
    k,
    fw,
  )

const leitung = mixedVariants(
  (rng) =>
    M.pair(
      rng,
      'pair-begriffe',
      'Im Modell eines Metalldrahtes gibt es zwei Arten von Teilchen. Ordne zu.',
      [
        ['Atomrümpfe', 'sitzen fest im Gitter und sind positiv geladen'],
        ['Freie Elektronen', 'bewegen sich zwischen den Atomrümpfen und sind negativ geladen'],
        ['Elektrischer Strom im Draht', 'gerichtete Bewegung der freien Elektronen'],
        ['Widerstand', 'Hemmung der Elektronen durch Zusammenstöße mit den Atomrümpfen'],
      ],
      'Im Metall sind die Atomrümpfe in einem Gitter angeordnet. Zwischen ihnen bewegen sich freie Elektronen. Legt man eine Spannung an, bewegen sich die Elektronen gerichtet, das ist der Strom.',
      'Mit dem Elektronengasmodell lässt sich die Leitung im Metall erklären. Die Bewegung der freien Elektronen ist der elektrische Strom.',
    ),
  (rng) =>
    M.mc(
      rng,
      'mc-richtung',
      'In welche Richtung bewegen sich die Elektronen in einem Draht, der an eine Batterie angeschlossen ist?',
      'Vom Minuspol zum Pluspol, also entgegengesetzt zur technischen Stromrichtung.',
      [
        'Vom Pluspol zum Minuspol, wie die technische Stromrichtung.',
        'Sie bewegen sich gar nicht, nur die Atomrümpfe wandern.',
        'Hin und her, ohne eine feste Richtung.',
      ],
      'Elektronen sind negativ geladen. Sie werden vom Pluspol angezogen und vom Minuspol abgestoßen. Deshalb bewegen sie sich vom Minuspol zum Pluspol. Die technische Stromrichtung wurde früher als Richtung positiver Ladungen festgelegt.',
      'Die technische Stromrichtung verläuft von Plus nach Minus. Die tatsächliche Bewegungsrichtung der Elektronen in Metallen ist entgegengesetzt.',
    ),
  (rng) =>
    M.pair(
      rng,
      'cause-widerstand',
      'Wie hängt der Widerstand eines Drahtes mit dem Leitungsmodell zusammen? Ordne zu.',
      [
        ['Die Elektronen stoßen mit den Atomrümpfen zusammen.', 'Der Draht erwärmt sich beim Stromfluss.'],
        ['Der Draht ist sehr dünn.', 'Weniger Elektronen finden Platz, der Widerstand ist größer.'],
        ['Der Draht ist sehr kurz.', 'Die Elektronen haben einen kurzen Weg, der Widerstand ist klein.'],
        ['Der Stoff ist ein Isolator.', 'Es gibt keine freien Elektronen, es fließt kein Strom.'],
      ],
      'Beim Zusammenstoß geben die Elektronen Energie an die Atomrümpfe ab, die Atomrümpfe schwingen stärker, der Draht wird warm. Ein dünner Draht hat weniger Elektronen im Querschnitt, ein kurzer Draht einen kürzeren Weg. Isolatoren haben keine freien Elektronen.',
      'Im Modell entsteht der Widerstand durch die Hemmung der Elektronen. Länge und Querschnitt eines Drahtes bestimmen, wie stark die Hemmung ist.',
      ['Ursache', 'Folge'],
    ),
  (rng) =>
    M.classify(
      rng,
      'classify-stoffe',
      'Leitet der Stoff den elektrischen Strom oder nicht? Ordne zu.',
      ['Leiter', 'Isolator'],
      [
        ['Kupfer', 0],
        ['Gummi', 1],
        ['Aluminium', 0],
        ['Glas', 1],
        ['Eisen', 0],
        ['Kunststoff', 1],
      ],
      'Metalle wie Kupfer, Aluminium und Eisen haben freie Elektronen und leiten gut. Gummi, Glas und Kunststoff haben keine frei beweglichen Ladungsträger und isolieren.',
      'Ob ein Stoff leitet, hängt davon ab, ob er frei bewegliche Ladungsträger enthält. Kabel bestehen aus einem leitenden Draht und einer isolierenden Hülle.',
    ),
  (rng) =>
    M.mc(
      rng,
      'mc-sofort',
      'Die Elektronen im Draht bewegen sich nur sehr langsam. Trotzdem leuchtet die Lampe sofort nach dem Einschalten. Wie ist das zu erklären?',
      'Alle freien Elektronen im ganzen Stromkreis setzen sich gleichzeitig in Bewegung.',
      [
        'Ein einzelnes Elektron fliegt blitzschnell von der Batterie zur Lampe.',
        'Die Lampe leuchtet erst, wenn die Elektronen der Batterie dort angekommen sind, es fällt nur nicht auf.',
        'Die Elektronen der Lampe selbst reichen aus, die Batterie liefert nur Licht.',
      ],
      'Die Elektronen füllen den ganzen Draht wie Wasser ein Rohr. Beim Einschalten bewegen sich alle gleichzeitig. Die Elektronen in der Lampe bewegen sich sofort, auch wenn jedes einzelne nur langsam vorankommt.',
      'Im Draht sind überall freie Elektronen vorhanden. Beim Anlegen einer Spannung beginnen sie zugleich, sich zu bewegen. Das Signal breitet sich sehr schnell aus, die Elektronen selbst nur langsam.',
    ),
  () =>
    M.sort(
      'sort-ablauf',
      'Ordne den Vorgang beim Einschalten einer Taschenlampe. Beginne mit dem ersten Schritt.',
      [
        'Der Schalter wird geschlossen.',
        'Im Draht wirkt die Spannung der Batterie.',
        'Die freien Elektronen bewegen sich gerichtet.',
        'Der Glühfaden der Lampe wird heiß und leuchtet.',
      ],
      'Erst wenn der Stromkreis geschlossen ist, wirkt die Spannung auf die Elektronen. Sie bewegen sich gerichtet, und im Glühfaden entsteht durch Widerstand Wärme und Licht.',
      'Der Stromkreis muss geschlossen sein, damit die Elektronen durch die Lampe fließen können. Im Glühfaden stoßen sie besonders oft mit den Atomrümpfen zusammen.',
      'Schalter → Spannung → Elektronenbewegung → Leuchten',
    ),
  () =>
    M.ms(
      'ms-aussagen',
      'Welche Aussagen zum Leitungsmodell sind richtig?',
      ['In Metallen sind Elektronen frei beweglich.', 'Die Atomrümpfe bleiben an ihrem Platz im Gitter.'],
      ['Die Atomrümpfe wandern mit dem Strom durch den Draht.', 'Die Elektronen werden in der Lampe verbraucht.'],
      'Nur die Elektronen bewegen sich durch den Draht. Die Atomrümpfe schwingen nur um ihre Plätze. Die Elektronen werden in der Lampe nicht verbraucht, sie geben Energie ab und fließen weiter.',
      'Im Stromkreis ist die Zahl der Elektronen konstant. Sie transportieren Energie, werden aber nicht verbraucht.',
    ),
  () =>
    M.num(
      'ladung',
      'Durch den Draht einer Lampe fließt der Strom 2 A. Wie viel Ladung fließt in 5 Sekunden durch den Draht? Gib die Ladung in C (Coulomb) an.',
      10,
      'Ladung = Stromstärke · Zeit = 2 A · 5 s = 10 C.',
      'Die Stromstärke gibt an, wie viel Ladung in jeder Sekunde durch einen Leiterquerschnitt fließt. Die Einheit 1 A bedeutet 1 C je Sekunde.',
      { unit: 'C' },
    ),
  () =>
    M.cloze(
      'cloze-elektronen',
      'Ergänze den Satz zum Metall.',
      ['In Metallen sind die ', ' frei beweglich.'],
      [['Elektronen']],
      'Elektronen',
      'Im Metallgitter sind die äußeren Elektronen nicht an einzelne Atome gebunden. Sie bilden ein bewegliches Elektronengas.',
      'Die frei beweglichen Elektronen machen Metalle zu guten elektrischen Leitern.',
    ),
  () =>
    M.cloze(
      'cloze-technisch',
      'Ergänze den Satz zur Stromrichtung.',
      ['Die technische Stromrichtung verläuft vom Pluspol zum ', ' der Spannungsquelle.'],
      [['Minuspol', 'Minus', 'Minuspol der Spannungsquelle']],
      'Minuspol',
      'Die technische Stromrichtung wurde so festgelegt, als würden sich positive Ladungen bewegen. Die Elektronen bewegen sich tatsächlich in die andere Richtung.',
      'Die Festlegung der Stromrichtung stammt aus der Zeit, bevor man die Elektronen kannte. Sie wird in der Technik beibehalten.',
    ),
  () =>
    mIcon(
      'icon-leiter',
      'Welcher Gegenstand leitet den elektrischen Strom, weil er frei bewegliche Elektronen enthält?',
      'schraube',
      'Eisenschraube',
      'Eisen ist ein Metall mit frei beweglichen Elektronen. Holz, Glas und Wolle sind Isolatoren.',
      'Metalle leiten den Strom, weil sie frei bewegliche Elektronen besitzen. Nichtmetalle wie Holz, Glas und Wolle haben keine.',
    ),
  () =>
    M.click(
      'click-elektronen',
      {
        q: 'Ein Draht verbindet die beiden Pole einer Batterie. Der Pluspol liegt bei A(1|5), der Minuspol bei B(9|5). Die Elektronen im Draht bewegen sich auf einen der beiden Pole zu. Tippe auf den Pol, auf den sich die Elektronen zu bewegen.',
        x: 1,
        y: 5,
        xRange: [0, 10],
        yRange: [0, 10],
        cell: 26,
        markers: [{ x: 1, y: 5, label: 'A (+)' }, { x: 9, y: 5, label: 'B (−)' }],
        sol: 'Pluspol A bei (1|5)',
        expl: 'Die negativ geladenen Elektronen werden vom Pluspol angezogen und vom Minuspol abgestoßen. Sie bewegen sich also vom Minuspol B zum Pluspol A.',
      },
      'Elektronen haben eine negative Ladung. Deshalb bewegen sie sich in einem Draht zum Pluspol hin, also entgegen der technischen Stromrichtung.',
    ),
  () =>
    M.sort(
      'sort-stromweg',
      'Ordne den Weg eines Elektrons durch einen Stromkreis mit Lampe. Beginne am Minuspol der Batterie.',
      ['Minuspol der Batterie', 'Draht zum Schalter', 'Glühfaden der Lampe', 'Draht zurück', 'Pluspol der Batterie'],
      'Die Elektronen bewegen sich vom Minuspol durch Schalter und Lampe zurück zum Pluspol. Das ist entgegengesetzt zur technischen Stromrichtung.',
      'Die Elektronen laufen im geschlossenen Kreis. Im Glühfaden stoßen sie besonders oft mit den Atomrümpfen zusammen.',
      'Minus → Schalter → Lampe → Plus',
    ),
  () =>
    M.ms(
      'ms-draht-erwaermt',
      'Warum wird ein dünner Draht bei hohem Strom heiß? Wähle alle richtigen Aussagen.',
      ['Die Elektronen stoßen mit den Atomrümpfen zusammen.', 'Die Atomrümpfe schwingen dadurch stärker.'],
      ['Die Atomrümpfe fließen mit dem Strom davon.', 'Die Elektronen werden im Draht verbraucht.'],
      'Beim Zusammenstoß geben Elektronen Energie ab, die Atomrümpfe schwingen stärker, der Draht wird warm. Weder Atomrümpfe noch Elektronen werden dabei fortgeschafft oder verbraucht.',
      'Die Erwärmung eines Drahtes lässt sich im Modell durch Stöße der Elektronen mit den Atomrümpfen erklären.',
    ),
  (rng) =>
    M.pair(
      rng,
      'pair-stoffe',
      'Ordne jedem Stoff seine Leitfähigkeit zu.',
      [
        ['Kupferdraht', 'leitet sehr gut, viele freie Elektronen'],
        ['Glas', 'isoliert, keine freien Elektronen'],
        ['Salzwasser', 'leitet, weil es bewegliche Ionen enthält'],
        ['Gummi', 'isoliert, deshalb als Kabelmantel geeignet'],
      ],
      'Metalle leiten durch freie Elektronen, Salzlösungen durch bewegliche Ionen. Glas und Gummi enthalten keine beweglichen Ladungsträger.',
      'Ladungsträger können Elektronen oder Ionen sein. Wo sie fehlen, kann kein Strom fließen.',
    ),
)

const LEITUNG_GROUPS: Record<string, string[]> = {
  elektronen: ['cloze-elektronen', 'icon-leiter'],
}

// ═══ 15. Unverzweigter Stromkreis (einfach) ══════════════════════════════════════════════
const N = makeKit('reihe')

const reihe = mixedVariants(
  () =>
    N.circuit(
      'circuit-zwei-lampen',
      {
        question: 'Baue einen unverzweigten Stromkreis: Batterie, Schalter S1 und die beiden Lampen L1 und L2 liegen in einem Kreis hintereinander.',
        ...SERIES_EXAMPLE,
        requires: [{ type: 'closedLoop', through: ['L1', 'L2', 'S1'] }, { type: 'series', a: 'L1', b: 'L2' }],
        reference: [
          { id: 'c1', col: 0, row: 0, rot: 1 },
          { id: 'B', col: 1, row: 0 },
          { id: 'S1', col: 2, row: 0, on: true },
          { id: 'c2', col: 3, row: 0, rot: 2 },
          { id: 'c3', col: 3, row: 1, rot: 3 },
          { id: 'L1', col: 2, row: 1 },
          { id: 'L2', col: 1, row: 1 },
          { id: 'c4', col: 0, row: 1 },
        ],
        solution: 'Batterie, Schalter, L1 und L2 liegen in einem einzigen Kreis hintereinander.',
        explanation: 'Im unverzweigten Stromkreis gibt es nur einen Weg für den Strom. Er fließt nacheinander durch den Schalter und beide Lampen.',
      },
      'Bei der Reihenschaltung sind alle Bauteile hintereinander in einem Kreis angeordnet. Der Strom hat nur einen Weg.',
    ),
  () =>
    N.circuit(
      'circuit-und',
      {
        question: 'Baue einen Stromkreis, in dem die Lampe L1 nur leuchtet, wenn beide Schalter S1 und S2 geschlossen sind.',
        ...AND_EXAMPLE,
        requires: [{ type: 'logic', inputs: ['S1', 'S2'], output: 'L1', table: 'AND' }],
        solution: 'S1 und S2 liegen hintereinander im Stromkreis mit Batterie und Lampe L1.',
        explanation: 'Bei Schaltern in Reihe fließt nur Strom, wenn beide geschlossen sind. Ist ein Schalter offen, ist der Kreis unterbrochen und L1 bleibt dunkel.',
      },
      'Mehrere Schalter in Reihe wirken wie eine UND-Verknüpfung: Nur wenn alle geschlossen sind, fließt der Strom.',
    ),
  (rng) =>
    N.mc(
      rng,
      'mc-ausfall',
      'Drei Lampen leuchten in einem unverzweigten Stromkreis. Eine Lampe wird herausgeschraubt. Was geschieht mit den beiden anderen Lampen?',
      'Beide gehen aus, weil der Stromkreis unterbrochen ist.',
      [
        'Beide leuchten heller, weil der Strom jetzt weniger Lampen versorgen muss.',
        'Beide leuchten unverändert weiter.',
        'Eine geht aus, die andere leuchtet weiter.',
      ],
      'Im unverzweigten Stromkreis gibt es nur einen Weg. Fehlt eine Lampe, ist der Kreis offen. Dann fließt kein Strom mehr, und alle Lampen erlöschen.',
      'Das Prinzip der Reihenschaltung: Alle Bauteile hängen voneinander ab. Fällt eines aus, fallen alle aus.',
    ),
  (rng) => {
    const s = pick(rng, [
      { q: 'In einem unverzweigten Stromkreis zeigt ein Amperemeter vor der ersten Lampe die Stromstärke 0,3 A. Welche Stromstärke zeigt ein zweites Amperemeter hinter der zweiten Lampe?', v: 0.3, e: 'Im unverzweigten Stromkreis ist die Stromstärke an allen Stellen gleich: 0,3 A.' },
      { q: 'In einem unverzweigten Stromkreis zeigt ein Amperemeter zwischen Batterie und Schalter die Stromstärke 0,5 A. Welche Stromstärke zeigt ein Amperemeter hinter der letzten Lampe?', v: 0.5, e: 'Im unverzweigten Stromkreis ist die Stromstärke an allen Stellen gleich: 0,5 A.' },
    ])
    return N.num('strom-gleich', s.q, s.v, s.e, 'In einem unverzweigten Stromkreis kann der Strom nirgends abfließen oder verloren gehen. Durch jedes Bauteil fließt deshalb dieselbe Stromstärke.', { unit: 'A' })
  },
  (rng) => {
    const s = pick(rng, [
      { q: 'Zwei Lampen liegen in Reihe an einer Batterie mit 6 V. An der Lampe L1 liegt die Spannung 2 V. Welche Spannung liegt an der Lampe L2?', v: 4, e: 'Die Spannungen addieren sich zur Gesamtspannung: U2 = 6 V − 2 V = 4 V.' },
      { q: 'Zwei Lampen liegen in Reihe an einer Batterie mit 9 V. An der Lampe L1 liegt die Spannung 5 V. Welche Spannung liegt an der Lampe L2?', v: 4, e: 'Die Spannungen addieren sich zur Gesamtspannung: U2 = 9 V − 5 V = 4 V.' },
    ])
    return N.num('spannung-teilt', s.q, s.v, s.e, 'In der Reihenschaltung teilt sich die Gesamtspannung auf die Bauteile auf. Die Teilspannungen ergeben zusammen die Spannung der Batterie.', { unit: 'V' })
  },
  () =>
    N.meter(
      'meter-lampe',
      'Zwei gleiche Lampen liegen in Reihe an einer Batterie. Ein Voltmeter misst die Spannung an einer der beiden Lampen. Lies die Spannung ab.',
      { instrument: 'voltmeter', min: 0, max: 10, major: 2, minor: 0.5, unit: 'V', value: 3 },
      'Der Zeiger steht zwei Teilstriche hinter der 2: 3 V. Bei zwei gleichen Lampen liegt an jeder die Hälfte der Batteriespannung, hier also 3 V von 6 V.',
      'Das Voltmeter wird parallel zu der Lampe geschaltet, deren Spannung man messen will. Zwischen zwei Zahlen liegen hier vier Teilstriche.',
    ),
  () =>
    N.num(
      'lichterkette',
      'Eine Lichterkette mit 20 gleichen Lampen in Reihe liegt an der Netzspannung 230 V. Welche Spannung liegt an jeder Lampe?',
      11.5,
      'Gleiche Lampen in Reihe teilen die Gesamtspannung gleichmäßig: 230 V : 20 = 11,5 V.',
      'In der Reihenschaltung teilt sich die Spannung auf alle Bauteile auf. Bei gleichen Bauteilen erhält jedes den gleichen Anteil der Gesamtspannung.',
      { unit: 'V' },
    ),
  () =>
    N.ms(
      'ms-eigenschaften',
      'Welche Aussagen gelten für den unverzweigten Stromkreis?',
      ['Die Stromstärke ist an allen Stellen gleich.', 'Die Spannungen der einzelnen Geräte addieren sich zur Gesamtspannung.', 'Ein einziger Schalter schaltet alle Geräte ein und aus.'],
      ['An jedem Gerät liegt die volle Spannung der Batterie.', 'Die Stromstärke teilt sich auf die Geräte auf.'],
      'Es gibt nur einen Strompfad, deshalb ist die Stromstärke überall gleich. Die Spannung der Quelle verteilt sich auf die Geräte. Ein Schalter irgendwo im Kreis unterbricht den ganzen Kreis.',
      'Reihenschaltung und Parallelschaltung unterscheiden sich vor allem in Strom und Spannung: Bei der Reihenschaltung ist der Strom gleich, die Spannung teilt sich.',
    ),
  (rng) =>
    N.classify(
      rng,
      'classify-beispiele',
      'Liegen die Geräte in Reihe (ein Stromweg) oder parallel (mehrere Stromwege)? Ordne zu.',
      ['in Reihe', 'parallel'],
      [
        ['Schalter und Lampe in einer Taschenlampe', 0],
        ['Die Steckdosen in einer Wohnung', 1],
        ['Alte Lichterkette, bei der alle Lampen ausgehen, wenn eine kaputt ist', 0],
        ['Die Lampen in einem Zimmer mit eigenen Schaltern', 1],
      ],
      'In Taschenlampe und alter Lichterkette gibt es nur einen Stromweg. Steckdosen und einzeln schaltbare Lampen im Haus liegen parallel, damit jedes Gerät unabhängig arbeitet.',
      'Im Haushalt liegen Geräte parallel, damit sie unabhängig voneinander eingeschaltet werden können. Reihenschaltungen findet man dort, wo ein Bauteil das andere steuern soll.',
    ),
  (rng) =>
    N.pair(
      rng,
      'pair-symbole',
      'Ordne jedem Bauteil im Schaltplan seinen Namen zu.',
      [
        ['Kreis mit Kreuz', 'Lampe'],
        ['zwei parallele Striche, ein langer und ein kurzer', 'Batterie (Spannungsquelle)'],
        ['Linie mit Unterbrechung und beweglichem Hebel', 'Schalter'],
        ['Kreis mit A', 'Amperemeter'],
      ],
      'Im Schaltplan stellt man Bauteile durch genormte Zeichen dar. Der lange Strich der Batterie ist der Pluspol, der kurze der Minuspol.',
      'Schaltpläne sind eine Kurzschrift der Elektrik. Jedes Bauteil hat ein genormtes Zeichen, damit man jeden Stromkreis lesen und nachbauen kann.',
    ),
  () =>
    N.sort(
      'sort-stromweg',
      'Ordne die Stationen des Stromes (technische Stromrichtung) in einem Stromkreis. Beginne am Pluspol der Batterie.',
      ['Pluspol der Batterie', 'Schalter', 'Lampe L1', 'Lampe L2', 'Minuspol der Batterie'],
      'In einem unverzweigten Stromkreis fließt der Strom in technischer Richtung vom Pluspol durch alle Bauteile nacheinander zum Minuspol.',
      'Die technische Stromrichtung führt von Plus nach Minus. Im unverzweigten Stromkreis gibt es nur eine Reihenfolge der Bauteile.',
      'Plus → Schalter → L1 → L2 → Minus',
    ),
  (rng) =>
    N.pair(
      rng,
      'cause-aenderung',
      'Was geschieht im unverzweigten Stromkreis mit zwei Lampen? Ordne jeder Änderung die Folge zu.',
      [
        ['Der Schalter wird geöffnet.', 'Es fließt kein Strom, beide Lampen sind aus.'],
        ['Eine Lampe brennt durch.', 'Die andere Lampe geht ebenfalls aus.'],
        ['Eine dritte Lampe wird in Reihe eingebaut.', 'Alle Lampen leuchten schwächer.'],
        ['Die Batteriespannung wird größer.', 'Die Lampen leuchten heller.'],
      ],
      'Ein offener Schalter oder eine durchgebrannte Lampe öffnet den einzigen Stromweg. Mit mehr Lampen verteilt sich die Spannung, jede bekommt weniger. Eine größere Batteriespannung treibt einen größeren Strom an.',
      'In der Reihenschaltung beeinflussen sich alle Bauteile gegenseitig. Jede Änderung wirkt sich auf den gesamten Kreis aus.',
      ['Änderung', 'Folge'],
    ),
  () =>
    N.cloze(
      'cloze-strom',
      'Ergänze den Satz zur Reihenschaltung.',
      ['In der Reihenschaltung ist die Stromstärke an allen Stellen ', '.'],
      [['gleich', 'gleich groß', 'identisch']],
      'gleich',
      'Der Strom hat nur einen Weg und kann nirgends abzweigen. Deshalb fließt durch jedes Bauteil derselbe Strom.',
      'Die Reihenschaltung wird auch unverzweigter Stromkreis genannt. Ihr Merkmal ist die überall gleiche Stromstärke.',
    ),
  (rng) =>
    N.pair(
      rng,
      'pair-messen',
      'Wie schaltet man ein Messgerät richtig ein? Ordne zu.',
      [
        ['Strom durch eine Lampe messen', 'Amperemeter in Reihe zur Lampe schalten'],
        ['Spannung an einer Lampe messen', 'Voltmeter parallel zur Lampe schalten'],
        ['Spannung der Batterie messen', 'Voltmeter an die beiden Pole der Batterie legen'],
        ['Strom im ganzen Stromkreis messen', 'Amperemeter an einer beliebigen Stelle in den Kreis einbauen'],
      ],
      'Ein Amperemeter muss vom Strom durchflossen werden und kommt deshalb in den Stromkreis hinein. Ein Voltmeter misst den Unterschied zwischen zwei Punkten und wird deshalb parallel angeschlossen.',
      'Strom misst man in Reihe, Spannung parallel. Im unverzweigten Kreis kann das Amperemeter an jeder Stelle stehen, weil überall derselbe Strom fließt.',
    ),
)

const REIHE_GROUPS: Record<string, string[]> = {
  stromstaerke: ['strom-gleich', 'cloze-strom'],
}

export const PHYSIK_ERG_ELEK_PART5: PhysikErgTopic[] = [
  ergTopic('ph-erg-elek-roehren-elektronenstrahl', 'Leitungsvorgänge in Röhren: Elektronenstrahl-, Bild-, Röntgenröhre, Gasentladung', 'rs', withScenarioGroups('roehre', ROEHRE_GROUPS, roehre)),
  ergTopic('ph-erg-elek-erdmagnetfeld-kompass', 'Magnetfeld der Erde und Kompass', 'gym', withScenarioGroups('erde', ERDE_GROUPS, erde)),
  ergTopic('ph-erg-elek-leitungsmodell-metall-einfach', 'Leitungsmodell in Metallen (Elektronen im Draht)', 'hs', withScenarioGroups('leitung', LEITUNG_GROUPS, leitung)),
  ergTopic('ph-erg-elek-reihenschaltung-einfach', 'Unverzweigter Stromkreis (einfach, ohne Widerstandsrechnung)', 'hs', withScenarioGroups('reihe', REIHE_GROUPS, reihe)),
]
