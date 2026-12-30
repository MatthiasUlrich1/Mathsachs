/**
 * Geschichte-Ergaenzungspool, Gruppe `mittelalter`, Teil 1: Ottonen, ottonisches Erbe, Sachsenspiegel,
 * Miniaturen, Frauen im Mittelalter. Belege: docs/lehrplan-mapping/geschichte-belege-erg-mittelalter.md.
 */
import type { GeschichteErgTopic } from './geschichteErgaenzung'
import {
  cause,
  classify,
  cloze,
  example,
  map,
  match,
  mc,
  multi,
  sort,
  source,
  timeline,
  topic,
  wiki,
  word,
  type Beleg,
} from './geschichteErgMittelalterKit'

const MAGDEBURG: Beleg = ['Landeshauptstadt Magdeburg: Kaiser Otto I.', 'https://magdeburg.de/index.php?FID=115.6.1&ModID=7&object=tx%7C115.6.1']
const LSA_SSP: Beleg = ['Bildungsserver Sachsen-Anhalt: Sachsenspiegel', 'https://www.bildung-lsa.de/files/0a07acb7c84436a17127c3d88e7d9f0b/SSP20_31.pdf']

// ---------------------------------------------------------------------------
// Heinrich I., Otto I. und Magdeburg
// ---------------------------------------------------------------------------
const OTTONEN = topic('ottonen', MAGDEBURG, [
  [
    'zeitstrahl',
    'Die Familie der Ottonen stellte über mehrere Generationen den König. Unter Heinrich und seinem Sohn Otto wurde das Reich im Osten gestärkt.',
    timeline({
      mode: 'place',
      question: 'Wann regierten Heinrich und Otto? Lege die vier Ereignisse auf den Zeitstrahl.',
      axis: { min: 900, max: 990, step: 1, tickStep: 20 },
      events: [
        { label: 'Heinrich wird König', year: 919, tolerance: 6 },
        { label: 'Schlacht auf dem Lechfeld', year: 955, tolerance: 3 },
        { label: 'Otto wird in Rom Kaiser', year: 962, tolerance: 3 },
        { label: 'Otto stirbt in Memleben', year: 973, tolerance: 4 },
      ],
      solution: '919 Heinrich König, 955 Lechfeld, 962 Kaiser, 973 Tod Ottos',
      explanation: '919 wird Heinrich König. 955 siegt Otto über die Ungarn, 962 wird er Kaiser, 973 stirbt er.',
    }),
  ],
  [
    'reihenfolge',
    'Heinrich I. wurde 919 zum König erhoben. Sein Sohn Otto I. folgte ihm 936 und baute Magdeburg zu einem wichtigen Ort aus.',
    sort(
      'Ordne die Ereignisse: Was geschah zuerst?',
      [
        'Heinrich I. wird König',
        'Otto I. wird in Aachen zum König gekrönt',
        'In Magdeburg entsteht ein Kloster für den heiligen Mauritius',
        'Otto besiegt die Ungarn auf dem Lechfeld',
        'Magdeburg wird Sitz eines Erzbischofs',
      ],
      'Reihenfolge: 919, 936, 937, 955, 968.',
    ),
  ],
  [
    'ungarn',
    'Ungarische Reiter griffen in der ersten Hälfte des 10. Jahrhunderts immer wieder das Reich an. Heinrich I. ließ Burgen anlegen und kaufte sich mit Zahlungen eine Ruhepause.',
    cause(
      'Ordne jeder Ursache die passende Folge zu.',
      [
        ['Ungarische Reiter greifen immer wieder an', 'Heinrich I. lässt befestigte Burgen anlegen'],
        ['Heinrich vereinbart eine Waffenruhe', 'Das Reich gewinnt Zeit, ein Reiterheer aufzubauen'],
        ['Otto siegt 955 auf dem Lechfeld', 'Die großen Ungarnzüge in das Reich enden'],
        ['Otto hat dadurch großes Ansehen', 'Er kann 962 die Kaiserkrone erlangen'],
      ],
      'Erst schützte sich Heinrich, später schlug Otto die Ungarn. Der Sieg stärkte sein Ansehen.',
    ),
  ],
  [
    'herzoege',
    'Im Reich gab es mächtige Herzöge, die über große Gebiete herrschten. Ein König musste sie für sich gewinnen oder in ihre Schranken weisen.',
    classify(
      'Wer macht was? Ordne den König, die Herzöge und die Bischöfe zu.',
      ['König Otto', 'Herzöge', 'Bischöfe der Reichskirche'],
      [
        ['führt das gesamte Reich und wird später Kaiser', 0],
        ['setzt Bischöfe und Herzöge in ihr Amt ein', 0],
        ['herrschen über große Teile des Reiches wie Bayern', 1],
        ['können sich gegen den König auflehnen', 1],
        ['sind Geistliche und verwalten Land für den König', 2],
        ['haben keine Kinder, die ihr Amt erben', 2],
      ],
      'Der König stand an der Spitze. Die Herzöge waren mächtig, die Bischöfe halfen dem König bei der Verwaltung.',
    ),
  ],
  [
    'reichskirche',
    'Otto gab Bischöfen und Äbten Land und Rechte. Viele von ihnen waren gebildet und halfen ihm beim Regieren.',
    mc(
      'Warum setzte Otto I. gern Bischöfe als Helfer ein?',
      'Ein Bischof hat keine Erben, das Amt fällt wieder an den König zurück',
      [
        'Ein Bischof bekam vom König niemals Land oder Rechte verliehen',
        'Ein Bischof durfte dem König weder raten noch Krieger stellen',
        'Ein Bischof wurde vom Volk der Stadt für ein Jahr gewählt',
      ],
      'Weil Bischöfe keine Erben hatten, konnte der König ihr Amt neu vergeben. So blieb seine Macht größer.',
    ),
  ],
  [
    'gottesgnade',
    'Herrscher des Mittelalters erklärten ihre Macht auch mit dem Glauben. Sie sahen sich als von Gott eingesetzt.',
    word(
      'Ein König sagt: „Ich herrsche, weil Gott mich dazu bestimmt hat.“ Wie nennt man diese Vorstellung? (ein Wort)',
      ['Gottesgnadentum', 'Gottesgnade', 'Gottesgnadentums', 'von Gottes Gnaden'],
      'Das Gottesgnadentum bedeutet: Die Herrschaft kommt von Gott. Wer den König bekämpft, greift in Gottes Ordnung ein.',
    ),
  ],
  [
    'nachfolger',
    'Otto ließ sich 962 in Rom krönen. Er knüpfte damit an die Herrscher des alten Rom und an Karl den Großen an.',
    multi(
      'Als Kaiser sah sich Otto als Nachfolger und Beschützer. Welche zwei Aussagen passen dazu?',
      ['Er versteht sich als Nachfolger der römischen Kaiser', 'Er versteht sich als Verteidiger des christlichen Glaubens'],
      ['Er versteht sich als Nachfolger der ägyptischen Pharaonen', 'Er gibt seine Krone an einen Herzog ab', 'Er will ohne Papst und Bischöfe regieren'],
      'Kaisertum bedeutete: an Rom anknüpfen und die Christenheit schützen.',
    ),
  ],
  [
    'morgengabe',
    'Otto heiratete die englische Königstochter Editha. Ein Ehemann schenkte seiner Frau nach der Hochzeit ein Geschenk.',
    word(
      'Otto schenkte Editha eine Stadt als Geschenk zur Hochzeit. Welche Stadt war es?',
      ['Magdeburg'],
      'Die Stadt an der Elbe war das Hochzeitsgeschenk. Dort stiftete Otto später ein Kloster.',
    ),
  ],
  [
    'magdeburg-rolle',
    'Magdeburg liegt an der Elbe, an der östlichen Grenze des damaligen Reiches. Von hier aus ließen sich Gebiete im Osten erreichen.',
    multi(
      'Magdeburg wurde zu einem wichtigen Machtzentrum. Welche zwei Gründe passen?',
      ['Die Lage an der Elbe nahe den slawischen Gebieten', 'Otto gründete dort ein Kloster und später ein Erzbistum'],
      ['Magdeburg lag am Meer und war ein Seehafen', 'Der Papst wohnte das ganze Jahr in Magdeburg', 'Magdeburg war die Hauptstadt der Ungarn'],
      'Lage und kirchliche Gründungen machten Magdeburg bedeutend.',
    ),
  ],
  [
    'erzbistum-zuordnen',
    'Rund um Otto und seine Familie begegnen dir mehrere Orte. Jeder hat eine eigene Rolle.',
    match(
      'Welcher Ort passt zu welchem Ereignis?',
      [
        ['Quedlinburg', 'Heinrich I. wird hier begraben'],
        ['Aachen', 'Otto wird hier zum König gekrönt'],
        ['Rom', 'Otto wird hier zum Kaiser gekrönt'],
        ['Magdeburg', 'Otto wird hier im Dom begraben'],
      ],
      'Hier besiegt Otto die Ungarn',
      'Die Ottonen waren an vielen Orten tätig: Pfalzen, Klöster und Kirchen waren ihre Stützpunkte.',
    ),
  ],
  [
    'karte',
    'Ein König reiste durch sein Reich und hielt an verschiedenen Orten Hof. Manche Orte waren ihm dabei besonders wichtig.',
    map({
      mode: 'select',
      map: 'mitteleuropa',
      names: true,
      question: 'Tippe die Stadt an, in der Otto I. im Dom begraben liegt.',
      places: ['magdeburg', 'muenchen', 'koeln', 'wien', 'hamburg'],
      targets: ['magdeburg'],
      solution: 'Magdeburg an der Elbe',
      explanation: 'Otto der Große wurde 973 im Dom zu Magdeburg beigesetzt.',
    }),
  ],
  [
    'quelle-widukind',
    'Ein Mönch namens Widukind von Corvey schrieb in der Zeit der Ottonen über ihre Familie. Er stand dem Königshaus nahe.',
    source({
      mode: 'text',
      question: 'Ein Text über den König: Was ist eine Tatsache, was eine Bewertung?',
      source: example('Bericht eines Mönchs über König Otto', 960),
      categories: ['Tatsache', 'Bewertung'],
      segments: [
        { text: 'Im Jahr 955 zog der König mit seinem Heer gegen die Ungarn.', category: 'Tatsache' },
        { text: 'Kein Herrscher war je so gerecht und tapfer wie er.', category: 'Bewertung' },
        { text: 'Er ließ in Magdeburg eine Kirche errichten.', category: 'Tatsache' },
        { text: 'Gott liebte ihn mehr als alle anderen Könige.', category: 'Bewertung' },
      ],
      solution: 'Tatsachen: Sätze 1 und 3; Bewertungen: Sätze 2 und 4',
      explanation: 'Zeitgenossen, die dem König nahestanden, loben ihn oft. Das muss man beim Lesen mitdenken.',
    }),
  ],
  [
    'quellenwert',
    'Berichte aus dem Mittelalter stammen meist von Geistlichen. Sie schrieben oft für Auftraggeber aus dem Königshaus.',
    mc(
      'Ein Mönch, den die Königsfamilie fördert, lobt Otto sehr. Wie gehst du mit seinem Bericht um?',
      'Ich prüfe, wer schrieb und warum, und vergleiche mit anderen Quellen',
      [
        'Ich glaube alles, weil er zur selben Zeit lebte und deshalb nie irrt',
        'Ich werfe den Bericht weg, weil ein Mönch nichts Wahres schreiben kann',
        'Ich lese nur die Sätze, die mir gefallen, und lasse alle anderen aus',
      ],
      'Eine Quelle zeigt eine Sichtweise. Wer schrieb, für wen und warum, ist wichtig.',
    ),
  ],
  [
    'beiname',
    'Viele Herrscher bekamen später einen Beinamen. Er zeigt, wie man sich an sie erinnerte.',
    word(
      'Ergänze den Beinamen, den Otto I. bis heute trägt: „Otto der …“',
      ['Große', 'der Große', 'Otto der Große', 'Grosse'],
      'Man nennt ihn Otto den Großen, vor allem wegen seines Sieges über die Ungarn und seines Kaisertums.',
    ),
  ],
  [
    'ottonen-begriffe',
    'Um 950 nutzte der König verschiedene Mittel, um zu regieren. Er zog durchs Land und vergab Ämter.',
    match(
      'Verbinde Begriff und Erklärung.',
      [
        ['Pfalz', 'Königshof, an dem der Herrscher auf Reisen Halt machte'],
        ['Reichskirche', 'Bischöfe und Äbte, die dem König dienten'],
        ['Erzbistum', 'Kirchengebiet unter der Leitung eines Erzbischofs'],
        ['Kaiserkrönung', 'Feier, bei der der Papst den Herrscher zum Kaiser macht'],
      ],
      'Wahl der Herzöge durch das Volk in allen Städten',
      'Pfalzen, Bischöfe und die Krönung durch den Papst halfen, die Herrschaft zu sichern.',
    ),
  ],
  [
    'ottostadt',
    'Städte werben heute gern mit berühmten Menschen aus ihrer Geschichte. Auch in Sachsen-Anhalt gibt es dafür ein Beispiel.',
    cloze(
      'Ergänze die Lücken zum heutigen Erinnern an Otto I.',
      'Magdeburg wirbt seit 2010 mit dem Namen „___stadt“. Kaiser Otto I. liegt im ___ der Stadt begraben.',
      [
        ['Otto', 'Ottos'],
        ['Dom', 'Magdeburger Dom'],
      ],
      'Die „Ottostadt“ erinnert an Otto I. und an den Forscher Otto von Guericke.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Landesausbau, Elbslawen und ottonisches Erbe
// ---------------------------------------------------------------------------
const OTTONEN_ERBE = topic('ottonen-erbe', wiki('Slawenaufstand von 983'), [
  [
    'elbslawen',
    'Östlich von Elbe und Saale lebten damals viele slawische Gruppen. Sie hatten eigene Fürsten, Burgen und einen eigenen Glauben.',
    mc(
      'Wer lebte im 10. Jahrhundert östlich der mittleren Elbe?',
      'Slawische Gruppen mit eigenen Fürsten und Burgen',
      [
        'Römische Legionen mit festen Lagern und Straßen',
        'Ein menschenleerer Wald ohne jede Siedlung',
        'Ausschließlich deutsche Bauern in großen Städten',
      ],
      'Das Land war bewohnt. Die Elbslawen lebten dort schon lange.',
    ),
  ],
  [
    'sicht-herrscher-slawen',
    'Die Herrschaft der Sachsen im Osten wurde von beiden Seiten sehr unterschiedlich erlebt. Man muss immer fragen, aus wessen Sicht berichtet wird.',
    classify(
      'Wessen Sicht? Ordne die Aussagen zu.',
      ['Sicht des sächsischen Markgrafen', 'Sicht einer slawischen Gemeinschaft'],
      [
        ['Neue Burgen sichern unsere Herrschaft', 0],
        ['Die Abgaben bringen uns Einnahmen', 0],
        ['Fremde Krieger verlangen jedes Jahr Abgaben von uns', 1],
        ['Unser Glaube soll verboten werden', 1],
        ['Kirchen sollen die Menschen bekehren', 0],
        ['Unsere Fürsten verlieren ihre Macht', 1],
      ],
      'Dasselbe Ereignis sieht für Sieger und Unterworfene ganz anders aus.',
    ),
  ],
  [
    'landesausbau',
    'Die Herrscher wollten Land besser nutzen und beherrschen. Dazu entstanden Burgen, Höfe, Kirchen und neue Felder.',
    multi(
      'Was gehört zum Landesausbau? Wähle zwei.',
      ['Wald roden und neue Felder anlegen', 'Burgen und Kirchen als Stützpunkte bauen'],
      ['Felder aufgeben und Wald nachwachsen lassen', 'Burgen und Höfe abreißen und wegziehen', 'Das Land den Nachbarn überlassen'],
      'Landesausbau heißt: Land erschließen, nutzen und sichern.',
    ),
  ],
  [
    'mission-mittel',
    'Mission bedeutet, andere Menschen für den eigenen Glauben zu gewinnen. Bei den Slawen war sie mit Herrschaft verbunden.',
    match(
      'Was wurde wofür genutzt? Ordne zu.',
      [
        ['Bistum', 'Kirchengebiet, das die Missionare leitete'],
        ['Burg', 'Stützpunkt für Krieger und Verwalter'],
        ['Tribut', 'Abgabe, die Unterworfene zahlen mussten'],
        ['Markgraf', 'Befehlshaber an der Grenze im Osten'],
      ],
      'Freiwilliger Lohn für slawische Bauern',
      'Kirche und Krieger arbeiteten oft zusammen. Das machte die Mission für viele Slawen zum Zwang.',
    ),
  ],
  [
    'bistuemer',
    'Um 948 ließ Otto zwei Bistümer für die slawischen Gebiete gründen. Sie lagen an Havel und unterer Elbe.',
    map({
      mode: 'select',
      map: 'mitteleuropa',
      names: true,
      question: 'Tippe die beiden Bischofssitze an, die um 948 für die Slawen östlich der Elbe entstanden.',
      places: [
        'brandenburg',
        { id: 'havelberg', name: 'Havelberg', lon: 12.07, lat: 52.83 },
        'muenchen',
        'koeln',
        'wien',
        'nuernberg',
      ],
      targets: ['brandenburg', 'havelberg'],
      solution: 'Havelberg und Brandenburg',
      explanation: 'Die Bistümer Havelberg und Brandenburg sollten die Mission voranbringen.',
    }),
  ],
  [
    'aufstand-ablauf',
    'Die Lutizen waren ein Bund slawischer Stämme. Im Sommer 983 erhoben sie sich gegen die Tributherrschaft.',
    sort(
      'Ordne die Ereignisse rund um den Aufstand von 983.',
      [
        'Die Sachsen zwingen slawische Gruppen zu Tributen',
        'Zwei Bistümer für die Slawen entstehen',
        'Der Bund der Lutizen erhebt sich und zerstört Havelberg',
        'Drei Tage später nehmen die Aufständischen Brandenburg ein',
        'Ein sächsisches Heer hält sie an der Elbe zurück',
      ],
      'Schon Heinrich I. verlangte Tribute, die Bistümer kamen um 948. 983 folgte der Aufstand, den die Sachsen an der Elbe stoppten.',
    ),
  ],
  [
    'aufstand-folgen',
    'Nach 983 verloren die Sachsen für lange Zeit die Herrschaft in weiten Gebieten östlich der Elbe. Die Kirche konnte dort kaum noch wirken.',
    cause(
      'Ursache und Wirkung beim Slawenaufstand: Verbinde.',
      [
        ['Die Tributherrschaft drückt die Slawen', 'Die Lutizen erheben sich im Jahr 983'],
        ['Die Aufständischen zerstören die Bischofssitze', 'Die Bischöfe leben lange außerhalb ihrer Bistümer'],
        ['Der Aufstand hat Erfolg', 'Die Mission östlich der Elbe stockt für rund 200 Jahre'],
        ['Die Sachsen halten die Elbe', 'Die Gebiete westlich des Flusses bleiben bei ihnen'],
      ],
      'Der Aufstand zeigt: Die Slawen wehrten sich und hatten lange Erfolg.',
    ),
  ],
  [
    'gero-quelle',
    'Gero war Markgraf an der Ostgrenze und zwang slawische Gruppen zu Abgaben. Berichte über ihn zeigen auch Gewalt und List.',
    source({
      mode: 'evidence',
      question: 'Markiere den Teil, der zeigt, dass der Markgraf Gewalt anwandte.',
      statement: 'Die Herrschaft wurde auch mit Gewalt durchgesetzt.',
      source: example('Bericht über einen Markgrafen', 960),
      segments: [
        { text: 'Der Markgraf ritt mit seinem Gefolge in das Land.' },
        { text: 'Er verlangte von den Dörfern jedes Jahr Abgaben.' },
        { text: 'Als ein Ort nicht zahlte, ließ er Häuser niederbrennen.', evidence: true },
        { text: 'Danach reiste er weiter zum König.' },
      ],
      solution: 'Satz 3: Häuser niederbrennen',
      explanation: 'Abgaben allein zeigen Herrschaft. Das Niederbrennen zeigt offene Gewalt.',
    }),
  ],
  [
    'quedlinburg',
    'Die ottonische Zeit hat Spuren hinterlassen. In einer Harzstadt steht noch heute ein Ensemble mit Kirche, Schloss und Fachwerk.',
    word(
      'Heinrich I. liegt in dieser Stadt begraben, sie ist seit 1994 UNESCO-Welterbe. Wie heißt sie?',
      ['Quedlinburg'],
      'Quedlinburg am Harz: Hier gründete Königin Mathilde 936 ein Stift zum Gedenken an Heinrich I.',
    ),
  ],
  [
    'erbe-zuordnen',
    'Heute begegnen dir in Sachsen-Anhalt viele Zeugnisse der Ottonenzeit. Jedes erinnert auf eigene Weise.',
    match(
      'Wo begegnet man heute dem ottonischen Erbe?',
      [
        ['Magdeburger Dom', 'Hier liegt Otto I. begraben'],
        ['Stiftskirche Quedlinburg', 'Grablege von König Heinrich I.'],
        ['Kloster und Kaiserpfalz Memleben', 'Ort, an dem Otto I. und Heinrich I. starben'],
        ['Stiftskirche Gernrode', 'Von Markgraf Gero gestiftet'],
      ],
      'Von Kaiser Friedrich Barbarossa erbaut',
      'Kirchen, Klöster und Pfalzen erinnern bis heute an die Ottonen.',
    ),
  ],
  [
    'ottostadt',
    'Seit 2010 wirbt eine Stadt in Sachsen-Anhalt mit zwei berühmten Männern desselben Vornamens. Die Kampagne soll Menschen neugierig machen.',
    mc(
      'Magdeburg nennt sich seit 2010 „Ottostadt“. An wen erinnert dieser Name?',
      'An Otto I. und den Forscher Otto von Guericke',
      [
        'An Otto II. und Otto III., zwei spätere Kaiser',
        'An Otto von Guericke und Otto von Bismarck',
        'An den Markgrafen Gero und den König Heinrich',
      ],
      'Die Stadt beruft sich auf zwei Ottos: den Kaiser und den Naturforscher.',
    ),
  ],
  [
    'werbung-pruefen',
    'Städte nutzen Geschichte auch für Werbung. Dabei werden oft die schönen Seiten hervorgehoben.',
    source({
      mode: 'text',
      question: 'Ein Werbetext zur Stadtgeschichte: Was ist belegbar, was ist Werbung?',
      source: example('Werbeflyer einer Stadt', 2024),
      categories: ['Belegbare Angabe', 'Werbende Aussage'],
      segments: [
        { text: 'Otto I. ist im Dom begraben.', category: 'Belegbare Angabe' },
        { text: 'Hier erlebst du Geschichte wie nirgendwo sonst!', category: 'Werbende Aussage' },
        { text: '968 entstand hier ein Erzbistum.', category: 'Belegbare Angabe' },
        { text: 'Komm, tauche ein in die goldene Zeit!', category: 'Werbende Aussage' },
      ],
      solution: 'Belegbar: Sätze 1 und 3; Werbung: Sätze 2 und 4',
      explanation: 'Jahreszahlen und Orte kann man prüfen. „Goldene Zeit“ ist ein Werbewort und verschweigt die Schattenseiten.',
    }),
  ],
  [
    'beide-seiten',
    'Die Ottonen gelten in Sachsen-Anhalt als wichtiger Teil der Geschichte. Trotzdem hatte ihre Herrschaft nicht für alle dieselben Folgen.',
    multi(
      'Welche zwei Aussagen beschreiben die Zeit fair, also aus mehreren Blickwinkeln?',
      ['Kirchen und Städte entstanden, das prägt bis heute', 'Viele Slawen erlebten Zwang, Abgaben und Gewalt'],
      ['Alle Menschen waren mit der Herrschaft zufrieden', 'Die Herrschaft endete noch im selben Jahr', 'Alles geschah ohne Streit und Krieg'],
      'Zum Erbe gehören Bauwerke und auch das Leid der Unterworfenen.',
    ),
  ],
  [
    'zeitstrahl',
    'Die Herrschaft östlich der Elbe wurde aufgebaut und ging wieder verloren. Die Zeitleiste macht das sichtbar.',
    timeline({
      mode: 'place',
      question: 'Vom Bistum zum Aufstand: Lege die drei Ereignisse auf den Zeitstrahl.',
      axis: { min: 900, max: 1020, step: 1, tickStep: 20 },
      events: [
        { label: 'Bistum Havelberg entsteht', year: 948, tolerance: 5 },
        { label: 'Magdeburg wird Erzbistum', year: 968, tolerance: 4 },
        { label: 'Aufstand der Lutizen', year: 983, tolerance: 4 },
      ],
      solution: '948 Havelberg, 968 Erzbistum, 983 Aufstand',
      explanation: 'Zuerst entstanden Bistümer, dann das Erzbistum, 983 erhoben sich die Lutizen.',
    }),
  ],
  [
    'begriff-tribut',
    'Unterworfene Gruppen mussten dem König etwas geben, oft Vieh, Honig oder Silber. Das Wort dafür stammt aus dem Lateinischen.',
    word(
      'Wie heißt die Abgabe, die unterworfene Slawen dem sächsischen Herrscher zahlen mussten? (ein Wort)',
      ['Tribut', 'Tribute', 'Tributzahlung'],
      'Tribut ist eine Zwangsabgabe an den Sieger.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Der Sachsenspiegel
// ---------------------------------------------------------------------------
const SACHSENSPIEGEL = topic('sachsenspiegel', LSA_SSP, [
  [
    'autor',
    'Im 13. Jahrhundert schrieb ein Mann aus der Nähe von Dessau das Recht auf, das bis dahin mündlich galt. Er selbst war rechtskundig.',
    word(
      'Wer verfasste den Sachsenspiegel? (Vor- und Familienname)',
      ['Eike von Repgow', 'Eike von Repkow', 'Eike'],
      'Eike von Repgow stammte wohl aus Reppichau und schrieb den Sachsenspiegel zwischen 1220 und 1235.',
    ),
  ],
  [
    'was-ist',
    'Lange wurde Recht mündlich weitergegeben. Ein Buch aus dem 13. Jahrhundert hielt Gewohnheiten aus Sachsen fest.',
    mc(
      'Was ist der Sachsenspiegel?',
      'Ein Rechtsbuch mit Regeln, die in Sachsen galten',
      [
        'Ein Gesetz, das ein König feierlich in Kraft setzte',
        'Ein Spiegel aus Metall, der in Sachsen hergestellt wurde',
        'Eine Chronik, die alle Kriege der Sachsen erzählt',
      ],
      'Er war eine Sammlung von Regeln. Er galt, weil die Menschen ihn benutzten, nicht durch einen formalen Akt.',
    ),
  ],
  [
    'entstehung',
    'Eike schrieb den Text wohl zuerst in Latein. Ein Graf bat ihn später, ihn auch in der Sprache der Menschen zu schreiben.',
    sort(
      'Ordne die Schritte rund um das Rechtsbuch.',
      [
        'Das Recht wird mündlich weitergegeben',
        'Eike schreibt die Regeln zuerst auf Latein auf',
        'Graf Hoyer von Falkenstein bittet um eine deutsche Fassung',
        'Viele Abschriften und Bilderhandschriften entstehen',
      ],
      'Aus mündlichem Brauch wurde ein Text, dann eine deutsche Fassung und viele Abschriften.',
    ),
  ],
  [
    'landrecht-lehnrecht',
    'Das Werk ist in zwei Teile gegliedert. Der eine Teil betrifft das Leben vieler Menschen, der andere die Beziehungen rund um verliehenes Land.',
    classify(
      'Landrecht oder Lehnrecht? Ordne zu.',
      ['Landrecht', 'Lehnrecht'],
      [
        ['Streit um das Erbe eines Hofes', 0],
        ['Fischen in einem fremden Teich', 0],
        ['Ein Herr verleiht einem Lehnsmann Land', 1],
        ['Ein Lehnsmann schuldet seinem Herrn Treue', 1],
        ['Ein Baum mit Obst wird abgehauen', 0],
        ['Wer darf ein Lehen empfangen', 1],
      ],
      'Landrecht regelt vor allem das Leben auf dem Land, Lehnrecht das Verhältnis zwischen Lehnsherr und Lehnsmann.',
    ),
  ],
  [
    'sprache',
    'Bis ins 13. Jahrhundert schrieb man Wichtiges meist auf Latein. Eike schrieb anders.',
    mc(
      'Was war an der deutschen Fassung besonders?',
      'Sie gilt als eines der ersten großen Sachbücher auf Deutsch',
      [
        'Sie war der erste Text, der jemals in Europa abgeschrieben wurde',
        'Sie durfte nur von Königen und Päpsten gelesen werden',
        'Sie wurde nach wenigen Jahren von allen Gerichten verboten',
      ],
      'Viele Menschen konnten den Text so besser verstehen als ein lateinisches Werk.',
    ),
  ],
  [
    'geltung',
    'Gerichte nutzten das Buch sehr lange, an manchen Orten bis in die Neuzeit. Es verbreitete sich weit über Sachsen hinaus.',
    cause(
      'Warum wirkte das Buch so lange? Verbinde Ursache und Wirkung.',
      [
        ['Regeln stehen in verständlicher Sprache', 'Viele Menschen halten sich daran'],
        ['Kaufleute und Händler reisen weit', 'Der Text kommt auch nach Osteuropa'],
        ['Magdeburger Schöffen nutzen viele Regeln daraus', 'Das Magdeburger Recht trägt sie in viele Städte'],
        ['Abschreiber passen den Text immer wieder an', 'Das Recht bleibt lange brauchbar'],
      ],
      'Verbreitung und ständige Anpassung machten den Sachsenspiegel über Jahrhunderte nutzbar.',
    ),
  ],
  [
    'bildzeichen',
    'Vier berühmte Handschriften haben Bildstreifen neben dem Text. Die Maler zeichneten Menschengruppen mit festen Merkmalen.',
    match(
      'Woran erkennt man wen? Verbinde.',
      [
        ['Schleier', 'verheiratete oder verwitwete Frau'],
        ['kurzer, grober Rock', 'Bauer'],
        ['Krone auf dem Thron', 'König'],
        ['Hut und knöchellanger Rock', 'Graf'],
      ],
      'Kaufmann mit Waage',
      'Die Maler arbeiteten mit Typen. So erkannte man Personen auch ohne Namen.',
    ),
  ],
  [
    'bild-aussagewert',
    'In den Bildern sind Menschen oft so groß wie Türme. Die Maler wollten den Text erklären.',
    mc(
      'Was kannst du aus den Bildern des Sachsenspiegels sicher lernen?',
      'Wie man sich Rechtsfälle, Geräte und Kleidung vorstellte',
      [
        'Wie groß jede Person und jedes Pferd in Wirklichkeit war',
        'Wie jedes Gesicht eines bestimmten Menschen aussah',
        'Wie das Wetter an einem bestimmten Tag gewesen ist',
      ],
      'Die Bilder helfen beim Verstehen. Sie sind keine Fotos und zeigen nicht alles genau.',
    ),
  ],
  [
    'bild-dorfgruendung',
    'Ein Bildstreifen zeigt, wie ein neues Dorf entsteht. Man sieht, was dazugehört: Recht, Rodung und Hausbau.',
    source({
      mode: 'image',
      question: 'Sieh dir den Bildstreifen an. Was zeigen die markierten Stellen?',
      source: { author: 'Unbekannte Buchmaler', title: 'Heidelberger Sachsenspiegel, fol. 26v', year: 1300, reference: 'um 1300, Ausschnitt', kind: 'original' },
      image: {
        src: '/history/ge-k6f-dorfgruendung.jpg',
        alt: 'Links zwei Männer mit einem Schriftstück, rechts Männer mit Äxten, Büschen und einem Holzgerüst',
        attribution: 'Unbekannt, gemeinfrei, Wikimedia Commons',
        width: 524,
        height: 300,
      },
      points: [
        { x: 25, y: 47, meaning: 'Ein Schriftstück mit Rechten wird überreicht' },
        { x: 56, y: 75, meaning: 'Männer arbeiten mit Äxten im Gebüsch' },
        { x: 80, y: 22, meaning: 'Ein Holzhaus wird errichtet' },
      ],
      distractors: ['Ein Ritterturnier beginnt', 'Ein Schiff wird beladen'],
      solution: 'Schriftstück, Rodung, Hausbau',
      explanation: 'Recht festhalten, roden, bauen: So zeigte das Bild die Gründung eines Dorfes.',
    }),
  ],
  [
    'vormund',
    'Im Mittelalter brauchten viele Menschen einen Rechtsvertreter. Der Sachsenspiegel nennt Kinder und Frauen.',
    word(
      'Wie nennt man die Person, die nach dem Sachsenspiegel Kinder und Frauen vor Gericht vertritt? (ein Wort)',
      ['Vormund', 'Vormunde', 'der Vormund'],
      'Das Wort Vormund ist durch den Sachsenspiegel weit verbreitet worden.',
    ),
  ],
  [
    'gang-gaebe',
    'Manche Redensart, die wir heute noch benutzen, hängt mit Regeln im Sachsenspiegel zusammen. Über die Sprache wirkt das Buch also bis heute nach.',
    mc(
      'Was bedeutet „gang und gäbe“, eine Wendung, die auch im Sachsenspiegel vorkommt?',
      'etwas ist allgemein üblich',
      [
        'etwas ist streng verboten',
        'etwas ist längst vergessen',
        'etwas ist nur selten zu sehen',
      ],
      'Die Formel kommt aus dem Münzwesen: Gültiges Geld geht um und wird weitergegeben.',
    ),
  ],
  [
    'quelle-recht',
    'Ein Rechtsbuch beschreibt, wie es sein soll. Ob sich alle daran hielten, ist eine andere Frage.',
    source({
      mode: 'text',
      question: 'Regel oder wirkliches Geschehen? Ordne die Sätze.',
      source: example('Texte aus einem Dorf', 1300),
      categories: ['Vorschrift (so soll es sein)', 'Bericht (so ist es geschehen)'],
      segments: [
        { text: 'Wer fremdes Holz schlägt, soll den Schaden bezahlen.', category: 'Vorschrift (so soll es sein)' },
        { text: 'Gestern schlug Kurt heimlich Holz im Wald des Grafen.', category: 'Bericht (so ist es geschehen)' },
        { text: 'Wer in fremden Teichen fischt, soll Buße zahlen.', category: 'Vorschrift (so soll es sein)' },
        { text: 'Am Sonntag fand das Gericht in der Linde statt.', category: 'Bericht (so ist es geschehen)' },
      ],
      solution: 'Vorschriften: Sätze 1 und 3; Berichte: Sätze 2 und 4',
      explanation: 'Ein Rechtsbuch zeigt Regeln. Wie die Menschen wirklich lebten, erfährt man nur aus weiteren Quellen.',
    }),
  ],
  [
    'staedte',
    'Städte hatten im Mittelalter oft eigenes Recht. Eike hat sich bewusst auf andere Bereiche beschränkt.',
    mc(
      'Welches Recht hat Eike im Sachsenspiegel weggelassen?',
      'das Recht der Städte',
      ['das Recht der Lehen', 'das Recht auf dem Lande', 'die Regeln zum Erben'],
      'Städte regelten ihr Recht selbst, zum Beispiel nach dem Magdeburger Recht.',
    ),
  ],
  [
    'folgen-zeit',
    'Das Buch blieb viele Jahrhunderte in Gebrauch. In verschiedenen Gegenden endete seine Geltung zu verschiedenen Zeiten.',
    timeline({
      mode: 'place',
      question: 'Lege die Ereignisse zum Sachsenspiegel auf den Zeitstrahl.',
      axis: { min: 1100, max: 2000, step: 1, tickStep: 200 },
      events: [
        { label: 'Eike schreibt das Rechtsbuch', year: 1225, tolerance: 40 },
        { label: 'In Preußen abgelöst', year: 1794, tolerance: 40 },
        { label: 'Letztes Urteil des Reichsgerichts', year: 1932, tolerance: 40 },
      ],
      solution: 'um 1225, 1794, 1932',
      explanation: 'In Preußen endete die Geltung 1794, in Anhalt und Thüringen erst 1900. 1932 nutzte das Reichsgericht ihn noch einmal.',
    }),
  ],
  [
    'lueckentext',
    'Die Entstehungszeit kann man aus dem Text selbst erschließen. Ein Gesetz des Kaisers von 1220 kennt Eike, ein späteres von 1235 noch nicht.',
    cloze(
      'Ergänze die Lücken.',
      'Eike schrieb den Sachsenspiegel im ___. Jahrhundert. Die Bilder neben dem Text findet man in den ___.',
      [
        ['13', '13.', 'dreizehnten'],
        ['Bilderhandschriften', 'Handschriften', 'Bilderhandschrift'],
      ],
      'Die Entstehung liegt zwischen 1220 und 1235. Berühmt sind vier Bilderhandschriften.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Mittelalterliche Miniaturen deuten (gym)
// ---------------------------------------------------------------------------
const MINIATUREN = topic('miniaturen', LSA_SSP, [
  [
    'wortherkunft',
    'Vor dem Buchdruck schrieben und malten Menschen Bücher mit der Hand. Ein rotes Farbmittel gab den gemalten Zierden ihren Namen.',
    mc(
      'Woher stammt der Begriff „Miniatur“?',
      'vom lateinischen Wort „minium“ für ein rotes Farbmittel',
      [
        'vom Namen der Stadt, in der die ersten bemalten Bücher entstanden',
        'vom Namen eines Mönchs, der als erster Bilder malte',
        'vom griechischen Wort für „Kalender“, weil Bilder Monate zeigen',
      ],
      'Ursprünglich hießen rote Verzierungen so. Erst später nannte man kleine Bilder allgemein Miniaturen.',
    ),
  ],
  [
    'methode',
    'Beim Deuten einer Bildquelle geht man Schritt für Schritt vor. So verwechselt man Beschreiben und Deuten nicht.',
    sort(
      'Bringe die Schritte einer Bildanalyse in eine sinnvolle Reihenfolge.',
      [
        'Wer hat das Bild wann und für wen gemacht?',
        'Was ist auf dem Bild zu sehen? Beschreiben',
        'Was bedeuten die Zeichen? Deuten',
        'Was kann die Quelle nicht zeigen? Beurteilen',
      ],
      'Erst die Herkunft klären, dann beschreiben, dann deuten, zuletzt den Wert beurteilen.',
    ),
  ],
  [
    'beschreiben-deuten',
    'Beschreiben heißt benennen, was sichtbar ist. Deuten heißt erklären, was es bedeutet.',
    classify(
      'Beschreibung oder Deutung? Ordne die Sätze zu einem Kalenderblatt.',
      ['Beschreibung', 'Deutung'],
      [
        ['Ein Mann führt einen Pflug hinter zwei Ochsen', 0],
        ['Im Hintergrund steht ein Schloss mit Türmen', 0],
        ['Die Arbeit hängt vom Jahreslauf ab', 1],
        ['Der Herr des Schlosses steht über den Bauern', 1],
        ['Männer arbeiten zwischen niedrigen Weinstöcken', 0],
        ['Das Bild zeigt eine geordnete, friedliche Welt', 1],
      ],
      'Was man sehen kann, ist Beschreibung. Was man daraus schließt, ist Deutung.',
    ),
  ],
  [
    'maerz-standpunkt',
    'Die „Très Riches Heures“ sind ein Gebetbuch für den Herzog von Berry, einen der reichsten Fürsten Frankreichs. Die Bilder entstanden ab etwa 1412.',
    source({
      mode: 'image',
      question: 'Kalenderblatt März aus dem Gebetbuch eines Herzogs: Was zeigen die markierten Stellen?',
      source: { author: 'Brüder von Limburg und Nachfolger', title: 'Les Très Riches Heures du duc de Berry, März', year: 1412, reference: 'zwischen 1412 und 1416 begonnen', kind: 'original' },
      image: {
        src: '/history/ge-k6-monatsbild-maerz.jpg',
        alt: 'Gemaltes Kalenderblatt: Himmelsbogen mit Sternzeichen über einer Landschaft mit Bauwerken und arbeitenden Menschen',
        attribution: 'Brüder von Limburg / Barthélemy d’Eyck, gemeinfrei, Wikimedia Commons',
        width: 960,
        height: 1550,
      },
      points: [
        { x: 50, y: 10, meaning: 'Sternzeichen und Tage: ein Kalender', detail: 'Halbkreis oben' },
        { x: 55, y: 39, meaning: 'Burg als Zeichen der Macht des Herrn', detail: 'Hintergrund' },
        { x: 80, y: 84, meaning: 'Bauer, der für die Ernährung arbeitet', detail: 'Vordergrund rechts' },
      ],
      distractors: ['Kirche, in der gebetet wird', 'Ritter, der zum Kampf ausreitet'],
      solution: 'oben Kalender, hinten die Burg, vorn der arbeitende Bauer',
      explanation: 'Das Blatt ordnet Zeit, Herrschaft und Arbeit. Es wurde für den Herzog gemalt, nicht für die Bauern.',
    }),
  ],
  [
    'koenigswahl',
    'Die Bilderhandschriften des Sachsenspiegels erklären Rechtsregeln. Personen erkennt man an festen Attributen.',
    source({
      mode: 'image',
      question: 'Eine Seite zur Königswahl: Welches Zeichen verrät, wer gemeint ist?',
      source: { author: 'Unbekannte Buchmaler', title: 'Sachsenspiegel: Wahl des Königs', year: 1300, reference: 'Ausschnitt einer Seite', kind: 'original' },
      image: {
        src: '/history/ge-k6-sachsenspiegel-koenigswahl.jpg',
        alt: 'Handschriftenseite: links farbige Bildstreifen mit Figuren vor einer sitzenden Person, rechts Text',
        attribution: 'Unbekannte Buchmaler, gemeinfrei, Wikimedia Commons',
        width: 960,
        height: 1194,
      },
      points: [
        { x: 29, y: 9, meaning: 'hohe Mütze und Stab: ein Bischof', detail: 'oberer Streifen' },
        { x: 50, y: 7, meaning: 'Krone: der König', detail: 'oben rechts' },
        { x: 75, y: 30, meaning: 'geschriebener Rechtstext', detail: 'rechte Spalte' },
      ],
      distractors: ['Helm und Rüstung: ein Ritter im Krieg'],
      solution: 'Bischof an Mütze und Stab, König an der Krone, rechts der Text',
      explanation: 'Mitra, Stab und Krone sind Attribute. Text und Bild erklären sich gegenseitig.',
    }),
  ],
  [
    'attribute',
    'Maler verzichteten oft auf Namen. Stattdessen nutzten sie feste Zeichen, die Zeitgenossen kannten.',
    match(
      'Welches Zeichen steht wofür?',
      [
        ['Krone', 'königliche Herrschaft'],
        ['Krummstab', 'Amt eines Bischofs oder Abtes'],
        ['Taube beim Schreiber', 'Eingebung durch den Heiligen Geist'],
        ['Schwert und Schild', 'wehrhafter Mann'],
      ],
      'Aufforderung zum Pflügen',
      'Solche Attribute helfen, Figuren und Vorgänge zu erkennen.',
    ),
  ],
  [
    'groessen',
    'In vielen mittelalterlichen Bildern sind wichtige Menschen groß und Gebäude klein. Das war Absicht oder Vereinfachung.',
    mc(
      'Warum ist eine Burg in einer Miniatur manchmal kaum größer als ein Mensch?',
      'Die Maler zeigten Bedeutung und Handlung, nicht den richtigen Maßstab',
      [
        'Damals waren alle Burgen tatsächlich so klein gebaut',
        'Die Maler hatten noch nie eine Burg oder einen Menschen gesehen',
        'Die Farbe reichte nicht aus, um Burgen in voller Größe zu malen',
      ],
      'Die Proportionen stimmen oft nicht. Man darf Bilder nicht wie Fotos lesen.',
    ),
  ],
  [
    'auftraggeber',
    'Die Herstellung eines bemalten Buches war teuer und dauerte lange. Nur wenige konnten sie bezahlen.',
    cause(
      'Wer ein Bild bestellt, prägt es: Verbinde Ursache und Wirkung.',
      [
        ['Ein Fürst bezahlt das Buch', 'Burgen und Feste des Fürsten erscheinen prächtig'],
        ['Die Bilder sollen Regeln erklären', 'Figuren zeigen auffällige Gesten und Zeichen'],
        ['Jedes Buch entsteht von Hand', 'Es gibt nur wenige und kostbare Exemplare'],
        ['Das Bild zeigt nur, was passend war', 'Armut und Streit fehlen oft'],
      ],
      'Wer bezahlt und wozu ein Bild dient, prägt, was darauf zu sehen ist.',
    ),
  ],
  [
    'gesten',
    'Die Handschriften des Sachsenspiegels nutzen Handbewegungen, um Rechtsvorgänge sichtbar zu machen. Das gilt als einmalig.',
    word(
      'Welches Mittel machen die Zeichner des Sachsenspiegels sichtbar, wenn Figuren mit den Händen „sprechen“? Sie zeichnen … (ein Wort)',
      ['Gesten', 'Geste', 'Handbewegungen', 'Gebärden'],
      'Gesten zeigen zum Beispiel Zustimmung, Verweigerung oder Schwur.',
    ),
  ],
  [
    'grenzen',
    'Eine Bildquelle beantwortet nur bestimmte Fragen. Ein Kalenderblatt zeigt Tätigkeiten, aber keine Preise oder Gefühle.',
    multi(
      'Welche zwei Fragen kann ein Monatsbild allein nicht sicher beantworten?',
      ['Wie viel Abgaben die Bauern zahlten', 'Was die Bauern über ihren Herrn dachten'],
      ['Ob Ochsen zum Pflügen eingesetzt wurden', 'Welche Gebäude im Hintergrund dargestellt sind', 'Welche Werkzeuge gemalt sind'],
      'Zahlen und Gedanken stehen nicht im Bild. Dafür braucht man andere Quellen.',
    ),
  ],
  [
    'vergleich',
    'Gebetbuch und Rechtsbuch dienen verschiedenen Zwecken. Dementsprechend sehen ihre Bilder unterschiedlich aus.',
    classify(
      'Gebetbuch mit Monatsbildern oder Sachsenspiegel? Ordne die Merkmale zu.',
      ['Monatsbild im Stundenbuch', 'Bildstreifen im Sachsenspiegel'],
      [
        ['prächtige Landschaft mit Sternenhimmel', 0],
        ['schmale Streifen neben Rechtsartikeln', 1],
        ['dient dem Gebet eines Fürsten', 0],
        ['erklärt, was im Gericht gilt', 1],
        ['Kalender zu den Monaten', 0],
        ['Gesten und Zeichen für Rechtsfälle', 1],
      ],
      'Der Zweck bestimmt die Form: Andacht und Pracht gegen Erklärung von Recht.',
    ),
  ],
  [
    'heidelberg',
    'Es gibt vier berühmte Bilderhandschriften. Sie werden nach dem Ort benannt, an dem sie heute liegen.',
    match(
      'Welche Bilderhandschrift des Sachsenspiegels passt?',
      [
        ['Heidelberg', 'die älteste, um 1300'],
        ['Oldenburg', '1336, der ausführlichste Text'],
        ['Dresden', 'um 1350, die meisten Bildszenen'],
        ['Wolfenbüttel', '1348 bis 1371, eng an Dresden angelehnt'],
      ],
      'die einzige Fassung von Eike selbst',
      'Die Namen nennen nur den heutigen Aufbewahrungsort.',
    ),
  ],
  [
    'urteil',
    'Historiker prüfen Bilder mit Vorsicht. Aus ihnen lassen sich Geräte, Kleidung und Waffen erschließen, aber nicht jedes Detail ist wirklichkeitsgetreu.',
    source({
      mode: 'text',
      question: 'Eine Schülerin schreibt über ein Monatsbild. Was ist gesichert, was ist zu weit geschlossen?',
      source: example('Schülertext über ein Kalenderblatt', 2025),
      categories: ['Am Bild belegbar', 'Zu weit geschlossen'],
      segments: [
        { text: 'Zum Pflügen werden hier Ochsen verwendet.', category: 'Am Bild belegbar' },
        { text: 'Alle Bauern waren zufrieden.', category: 'Zu weit geschlossen' },
        { text: 'Hinter den Feldern steht eine große Burg.', category: 'Am Bild belegbar' },
        { text: 'Die Ernte fiel in diesem Jahr gut aus.', category: 'Zu weit geschlossen' },
      ],
      solution: 'Belegbar: Sätze 1 und 3; zu weit: Sätze 2 und 4',
      explanation: 'Gefühle und Erträge zeigt das Bild nicht. Solche Schlüsse sind nicht belegt.',
    }),
  ],
  [
    'entstehungszeit',
    'Bilder entstehen oft lange nach dem, was sie zeigen. Das muss man beim Deuten mitdenken.',
    timeline({
      mode: 'place',
      question: 'Ordne die drei Dinge zeitlich ein.',
      axis: { min: 1100, max: 1500, step: 10, tickStep: 100 },
      events: [
        { label: 'Eike schreibt den Sachsenspiegel', year: 1230, tolerance: 30 },
        { label: 'Heidelberger Bilderhandschrift', year: 1300, tolerance: 30 },
        { label: 'Monatsbilder für den Herzog', year: 1410, tolerance: 40 },
      ],
      solution: 'um 1220/1235 Sachsenspiegel, um 1300 Bilderhandschrift, ab 1412 Monatsbilder',
      explanation: 'Die Bilderhandschrift ist jünger als der Text. Die Monatsbilder sind noch später.',
    }),
  ],
  [
    'zweck-bild',
    'Nicht jede Miniatur ist gleich gemeint. Es kommt auf den Zusammenhang an, in dem sie im Buch steht.',
    mc(
      'Was hilft am meisten, eine Miniatur im Sachsenspiegel richtig zu verstehen?',
      'Den Rechtstext daneben mitlesen, den sie erklärt',
      [
        'Nur auf die schönsten Farben achten und den Rest weglassen',
        'Jede Figur als genaues Porträt einer bestimmten Person ansehen',
        'Das Bild mit einem heutigen Comic gleichsetzen',
      ],
      'Bilder und Text gehören zusammen. Allein reicht das Bild meist nicht.',
    ),
  ],
])

// ---------------------------------------------------------------------------
// Frauen in Kloster, Burg, Stadt und Land
// ---------------------------------------------------------------------------
const FRAUEN = topic('frauen-mittelalter', wiki('Christine de Pizan'), [
  [
    'orte',
    'Frauen lebten im Mittelalter in sehr verschiedenen Umgebungen. Ihre Aufgaben hingen davon ab, wo und in welchem Stand sie lebten.',
    classify(
      'Wo begegnet man welcher Tätigkeit? Ordne zu.',
      ['Kloster', 'Burg', 'Stadt', 'Land'],
      [
        ['beten, lesen und Bücher abschreiben', 0],
        ['den Haushalt der Burg leiten, wenn der Herr fort ist', 1],
        ['in der Werkstatt eines Handwerks mitarbeiten', 2],
        ['auf dem Feld und im Garten arbeiten', 3],
      ],
      'Jeder Lebensort brachte eigene Aufgaben mit sich.',
    ),
  ],
  [
    'klosterleben',
    'Im Kloster lebten Frauen nach einer Ordensregel. Viele von ihnen lernten lesen und schreiben.',
    mc(
      'Warum gingen manche Frauen ins Kloster?',
      'Dort konnten sie glauben, lernen und ohne Ehemann leben',
      [
        'Dort durften sie als Ritterinnen in Turnieren kämpfen',
        'Dort mussten sie nie beten und hatten keine Pflichten',
        'Dort konnten sie sofort Königin eines Landes werden',
      ],
      'Das Kloster bot Bildung und ein anderes Leben. Viele Mädchen wurden aber auch von ihren Familien dorthin geschickt.',
    ),
  ],
  [
    'hildegard',
    'Eine Äbtissin aus dem Rheinland schrieb Bücher über Glauben und Heilkunde. Sie stand mit Kaisern und Päpsten in Briefkontakt.',
    word(
      'Wie heißt die Äbtissin aus Bingen, die Bücher schrieb und predigte? (Vorname)',
      ['Hildegard', 'Hildegard von Bingen'],
      'Hildegard von Bingen (1098 bis 1179) gründete ein Kloster und schrieb viele Werke. Das war für eine Frau damals ungewöhnlich.',
    ),
  ],
  [
    'personen',
    'Manche Frauen aus dem Mittelalter kennen wir mit Namen. Sie stammen aus Klöstern, aus Städten und aus Königshäusern.',
    match(
      'Wer war was? Verbinde.',
      [
        ['Hildegard von Bingen', 'Äbtissin, Gelehrte und Heilkundige'],
        ['Mechthild von Magdeburg', 'Begine, die in Niederdeutsch schrieb'],
        ['Christine de Pizan', 'Schriftstellerin, die vom Schreiben lebte'],
        ['Königin Editha', 'erste Frau von Otto I.'],
      ],
      'Ritterin, die ein Heer anführte',
      'Frauen konnten Einfluss haben, vor allem mit Bildung, Vermögen oder Rang.',
    ),
  ],
  [
    'pizan',
    'Christine de Pizan verlor früh ihren Mann und musste ihre Familie versorgen. Sie lebte in Frankreich um 1400.',
    cause(
      'Ursache und Wirkung in ihrem Leben: Verbinde.',
      [
        ['Ihr Mann stirbt an einer Seuche', 'Sie muss selbst für die Familie sorgen'],
        ['Sie kann gut schreiben', 'Sie verdient mit ihren Büchern Geld'],
        ['Frauen werden oft schlecht dargestellt', 'Sie schreibt ein Buch zur Verteidigung der Frauen'],
        ['Fürsten lesen ihre Werke', 'Sie wird als Autorin bekannt'],
      ],
      'Christine zeigt, dass Frauen auch mit Wissen und Arbeit eigene Wege gingen. Ihr Weg war aber selten.',
    ),
  ],
  [
    'burg',
    'Eine Burgherrin hatte viel zu tun. Wenn der Mann lange fort war, musste sie Entscheidungen treffen.',
    multi(
      'Was konnte zu den Aufgaben einer Burgherrin gehören? Wähle zwei.',
      ['Vorräte und Gesinde im Haushalt verwalten', 'den Herrn bei Abwesenheit vertreten'],
      ['allein als Kaiserin das Reich regieren', 'in jedem Dorf als Richterin sitzen', 'gar nichts entscheiden dürfen'],
      'Die Burg war ein großer Haushalt, der organisiert werden musste.',
    ),
  ],
  [
    'stadt-zunft',
    'In Städten arbeiteten Frauen oft im Familienbetrieb mit. In Köln gab es um die Mitte des 15. Jahrhunderts eine Zunft nur für Frauen.',
    mc(
      'In welchem Handwerk hatten Frauen in Köln eine eigene Zunft?',
      'in der Seidenherstellung',
      ['im Schmiedehandwerk', 'im Baugewerbe der Maurer', 'im Handwerk der Fleischer'],
      'Die Seidmacherinnen bildeten eine Frauenzunft. Sie bildeten Lehrmädchen aus.',
    ),
  ],
  [
    'witwe',
    'Eine Werkstatt gehörte oft zum Haushalt. Starb der Meister, musste die Familie weiterleben.',
    cloze(
      'Ergänze den Satz.',
      'Starb der Handwerksmeister, führte die ___ die Werkstatt oft eine Zeit lang weiter. Viele Mädchen lernten ein Handwerk zu Hause, im ___ der Eltern.',
      [
        ['Witwe', 'Ehefrau'],
        ['Betrieb', 'Familienbetrieb', 'Haushalt', 'Werkstatt'],
      ],
      'Witwen konnten so Verantwortung übernehmen. Das hing von den Regeln der jeweiligen Zunft ab.',
    ),
  ],
  [
    'land',
    'Die meisten Menschen lebten auf dem Land. Bäuerinnen arbeiteten im Haus und draußen.',
    multi(
      'Welche zwei Arbeiten gehörten oft zum Alltag einer Bäuerin?',
      ['Spinnen und Weben', 'Vieh versorgen und bei der Ernte helfen'],
      ['Verträge für den Kaiser unterschreiben', 'Universitätsvorlesungen halten', 'Schiffe nach Amerika steuern'],
      'Ihre Arbeit sicherte Nahrung und Kleidung für die Familie.',
    ),
  ],
  [
    'vormund-recht',
    'Rechtlich galten viele Frauen nicht als gleichgestellt. Der Sachsenspiegel nennt für sie einen Vertreter.',
    mc(
      'Was bedeutete es nach dem Sachsenspiegel, dass eine Frau einen Vormund hatte?',
      'Ein Mann vertrat sie in Rechtsfragen',
      [
        'Sie durfte ihren Vormund vor Gericht bestrafen',
        'Sie konnte alle Verträge ohne ihn abschließen',
        'Sie war Herrscherin über ihre Familie',
      ],
      'Vormundschaft schränkte die eigenen Rechte ein. Trotzdem hatten manche Frauen Einfluss.',
    ),
  ],
  [
    'stand-vergleich',
    'Zwei Frauen lebten zur selben Zeit, aber in verschiedenen Ständen. Ihre Möglichkeiten waren sehr verschieden.',
    classify(
      'Adlige Frau oder Bäuerin? Ordne die Aussagen zu.',
      ['Adlige Frau', 'Bäuerin'],
      [
        ['kann eine Stiftung für ein Kloster machen', 0],
        ['wird oft von der Familie mit einem Adligen verheiratet', 0],
        ['schuldet dem Grundherrn Abgaben und Dienste', 1],
        ['arbeitet täglich auf Feld und Hof', 1],
        ['kann in einer Burg Verwaltungsaufgaben übernehmen', 0],
        ['spinnt Wolle für den Fronhof', 1],
      ],
      'Der Stand entschied stark darüber, was eine Frau tun konnte.',
    ),
  ],
  [
    'quelle-bild',
    'Berichte über Frauen stammen oft von Männern, meist Geistlichen. Das prägt, was wir erfahren.',
    source({
      mode: 'text',
      question: 'Ein Text über eine Frau: Was ist Beobachtung, was Meinung?',
      source: example('Notizen eines Stadtschreibers', 1450),
      categories: ['Beobachtung', 'Meinung'],
      segments: [
        { text: 'Die Meisterin verkauft jede Woche Tuch auf dem Markt.', category: 'Beobachtung' },
        { text: 'Die Meisterin ist bestimmt sehr stolz.', category: 'Meinung' },
        { text: 'Sie hat zwei Lehrmädchen in ihrer Werkstatt.', category: 'Beobachtung' },
        { text: 'Es gehört sich nicht, dass sie so viel Geld verdient.', category: 'Meinung' },
      ],
      solution: 'Beobachtungen: Sätze 1 und 3; Meinungen: Sätze 2 und 4',
      explanation: 'Die Meinungen sagen etwas über den Schreiber. Die Beobachtungen zeigen, was die Frau wirklich tat.',
    }),
  ],
  [
    'sichtweise',
    'Aus dem Mittelalter wissen wir über viele Frauen wenig. Das hat mit den Schreibern und ihren Interessen zu tun.',
    source({
      mode: 'evidence',
      question: 'Markiere den Satz, der erklärt, warum wir viele Frauen nicht mit Namen kennen.',
      statement: 'Über einfache Frauen wurde selten geschrieben.',
      source: example('Text eines Geschichtsforschers', 2025),
      segments: [
        { text: 'Die meisten Schreiber waren Geistliche oder arbeiteten für Höfe.' },
        { text: 'Sie hielten vor allem fest, was Herrscher und Klöster betraf.' },
        { text: 'Die Namen der Frauen auf dem Feld schrieben sie nur selten auf.', evidence: true },
        { text: 'Trotzdem leisteten diese Frauen viel.' },
      ],
      solution: 'Satz 3',
      explanation: 'Schrift war Sache weniger Menschen. Darum fehlen viele Frauen in den Quellen.',
    }),
  ],
  [
    'handel',
    'Manche Frauen handelten selbst oder halfen im Geschäft des Mannes. In den Städten gab es dafür verschiedene Möglichkeiten.',
    cause(
      'Ursache und Wirkung in der Stadt: Verbinde.',
      [
        ['Der Mann reist lange als Kaufmann', 'Die Frau führt das Geschäft zu Hause'],
        ['Eine Frau lernt ein Handwerk', 'Sie kann selbst Waren herstellen und verkaufen'],
        ['Frauen arbeiten gemeinsam in einem Handwerk', 'Sie können Regeln für die Ausbildung festlegen'],
        ['Eine Witwe erbt Besitz', 'Sie muss selbst über ihn entscheiden'],
      ],
      'Arbeit, Besitz und Zusammenschluss gaben manchen Frauen Spielraum.',
    ),
  ],
  [
    'herrscherinnen',
    'Auch Königinnen und Äbtissinnen hatten Macht. Sie konnten Klöster gründen und bei Herrschaftsfragen mitwirken.',
    word(
      'Welche Königin gründete 936 in Quedlinburg ein Stift zum Gedenken an ihren Mann Heinrich I.?',
      ['Mathilde', 'Königin Mathilde', 'Mathildis'],
      'Mathilde sorgte nach Heinrichs Tod für das Gedenken und leitete das Stift.',
    ),
  ],
  [
    'zeit',
    'Die Lebenszeiten bekannter Frauen liegen über mehrere Jahrhunderte verteilt. Ein Zeitstrahl hilft beim Ordnen.',
    timeline({
      mode: 'place',
      question: 'Ordne die Frauen zeitlich ein.',
      axis: { min: 900, max: 1500, step: 10, tickStep: 100 },
      events: [
        { label: 'Mathilde gründet das Stift', year: 940, tolerance: 40 },
        { label: 'Hildegard von Bingen lebt', year: 1140, tolerance: 40 },
        { label: 'Mechthild schreibt in Magdeburg', year: 1250, tolerance: 40 },
        { label: 'Christine de Pizan schreibt', year: 1400, tolerance: 50 },
      ],
      solution: '936 Mathilde, um 1150 Hildegard, um 1250 Mechthild, um 1400 Christine',
      explanation: 'Über Jahrhunderte gab es Frauen, die Einfluss nahmen oder schrieben.',
    }),
  ],
])

export const GESCHICHTE_ERG_MITTELALTER_TEIL1: readonly GeschichteErgTopic[] = [
  { id: 'ge-erg-ottonen', title: 'Heinrich I., Otto I. und Magdeburg', level: 'hs', generate: OTTONEN },
  { id: 'ge-erg-ottonen-erbe', title: 'Landesausbau, Elbslawen und ottonisches Erbe', level: 'hs', generate: OTTONEN_ERBE },
  { id: 'ge-erg-sachsenspiegel', title: 'Der Sachsenspiegel', level: 'hs', generate: SACHSENSPIEGEL },
  { id: 'ge-erg-miniaturen', title: 'Mittelalterliche Miniaturen deuten', level: 'gym', generate: MINIATUREN },
  { id: 'ge-erg-frauen-mittelalter', title: 'Frauen in Kloster, Burg, Stadt und Land', level: 'hs', generate: FRAUEN },
]

