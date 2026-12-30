/**
 * Geschichte Oberstufe, Leistungskurs 12, LB1 „Herausforderung Frieden“, Teil 3, und Wahlbereiche (Paket OS P13):
 * Westintegration bis Konflikte heute, Völkerrecht, Entkolonialisierung, Terrorismus.
 * Übersetzungen (kind 'translation') nennen die Fundstelle in `reference`.
 * Belege: docs/lehrplan-mapping/geschichte-belege-os13.md.
 */
import type { Rng } from '../lib/rng'
import { bioFw, classifySlotsTask, matchTermsTask, shuffleChoices, sortChronologyTask } from './biologieHelpers'
import { sourceAnalysisTask, type SourceAnalysisTaskInput } from './sourceAnalysisTaskHelpers'
import { causeEffectTask, choicePickTask, historyMapTask, multiSelectTask } from './taskHelpers'
import { timelineTask, type TimelineTaskInput } from './timelineTaskHelpers'
import type { Task, Topic } from './types'

type Build = (rng: Rng) => Task
/** [Schlüssel, Fachwissen (verrät die Lösung nicht), Aufgabe, gemeinsame Fakt-ID(s)] */
type Item = [key: string, wissen: string, build: Build, fact?: string | string[]]

const fw = (text: string, page: string) =>
  bioFw(text, `Wikipedia: ${page}`, `https://de.wikipedia.org/wiki/${encodeURIComponent(page.replace(/ /g, '_'))}`)

function topic(name: string, page: string, items: Item[]): Topic['generate'] {
  return (rng) => {
    const [key, wissen, build, fact] = items[Math.floor(rng() * items.length)]!
    const dedupeKey = `ge:lk:os13:${name}:${key}`
    const facts = fact ? [fact].flat().map((f) => `ge:lk:os13:fakt:${f}`) : []
    return { ...build(rng), dedupeKey, contentIds: [dedupeKey, ...facts], fachwissen: fw(wissen, page) }
  }
}

const NO_FW = bioFw('')

const mc = (question: string, correct: string, wrong: string[], explanation: string): Build => (rng) =>
  choicePickTask({ question, choices: shuffleChoices(rng, [correct, ...wrong], correct), correct, solution: correct, explanation })

const multi = (question: string, correct: string[], wrong: string[], explanation: string): Build => () =>
  multiSelectTask({ question, choices: [...wrong.slice(0, 1), ...correct, ...wrong.slice(1)], correct, solution: correct.join('; '), explanation })

const match = (question: string, pairs: [string, string][], distractor: string, explanation: string): Build => (rng) =>
  matchTermsTask(rng, {
    question,
    terms: pairs.map((p) => p[0]),
    meanings: pairs.map((p) => p[1]),
    distractor,
    solution: pairs.map((p) => `${p[0]} → ${p[1]}`).join('; '),
    explanation,
    fachwissen: NO_FW,
  })

/** Jeder Eintrag: [Aussage, Index der Gruppe]. */
const classify = (question: string, groups: string[], entries: [string, number][], explanation: string): Build => (rng) =>
  classifySlotsTask(rng, {
    question,
    slotLabels: groups,
    itemLabels: entries.map((e) => e[0]),
    correctSlots: entries.map((e) => e[1]),
    solution: groups.map((g, i) => `${g}: ${entries.filter((e) => e[1] === i).map((e) => e[0]).join(', ')}`).join('; '),
    explanation,
    fachwissen: NO_FW,
  })

/** `labels` in der richtigen Reihenfolge. */
const sort = (question: string, labels: string[], explanation: string): Build => (rng) =>
  sortChronologyTask(rng, { question, labels, solution: labels.join(' → '), explanation, fachwissen: NO_FW })

const cause = (question: string, pairs: [string, string][], explanation: string): Build => (rng) => {
  const right = shuffleChoices(rng, pairs.map((p) => p[1]), pairs[0]![1])
  return causeEffectTask({
    question,
    left: pairs.map((p, i) => ({ id: `u${i}`, label: p[0] })),
    right: right.map((label) => ({ id: `w${pairs.findIndex((p) => p[1] === label)}`, label })),
    correctLinks: Object.fromEntries(pairs.map((_, i) => [`u${i}`, `w${i}`])),
    solution: pairs.map((p) => `${p[0]} → ${p[1]}`).join('; '),
    explanation,
  })
}

const timeline = (input: TimelineTaskInput): Build => () => timelineTask(input)
const map = (input: Parameters<typeof historyMapTask>[0]): Build => () => historyMapTask(input)
const source = (input: SourceAnalysisTaskInput): Build => () => sourceAnalysisTask(input)

const original = (author: string, title: string, year: number, reference: string) => ({ author, title, year, reference, kind: 'original' as const })
/** Deutsche Fassung eines fremdsprachigen Textes; `reference` nennt Fundstelle und Herkunft der Übersetzung. */
const translated = (author: string, title: string, year: number, reference: string) => ({ author, title, year, reference, kind: 'translation' as const })
const example = (title: string) => ({ author: 'TaskTrophy', title: `${title} (erfunden)`, year: 2026, reference: 'erfundener Beispieltext', kind: 'example' as const })

// ---------------------------------------------------------------------------
// A3.17  Westintegration und deutsch-französische Aussöhnung
// ---------------------------------------------------------------------------
const WEST = topic('west', 'Westintegration', [
  [
    'deutschlandvertrag',
    'Die Pariser Verträge von 1954 traten im Mai 1955 in Kraft. Der Deutschlandvertrag ordnete das Verhältnis zwischen der Bundesrepublik und den drei Westmächten neu.',
    source({
      mode: 'text',
      question: 'Deutschlandvertrag in der Fassung von 1954: Welche Sätze geben der Bundesrepublik Rechte eines souveränen Staates, welche behalten den drei Westmächten Rechte vor?',
      source: original('Bundesrepublik Deutschland, USA, Großbritannien und Frankreich', 'Vertrag über die Beziehungen (Deutschlandvertrag), Artikel 1 und 2', 1954, 'Unterzeichnet in Paris am 23. Oktober 1954, in Kraft seit 5. Mai 1955'),
      categories: ['Souveränität', 'Vorbehalt'],
      segments: [
        { text: 'Mit dem Inkrafttreten dieses Vertrags werden die [drei Westmächte] das Besatzungsregime in der Bundesrepublik beenden, das Besatzungsstatut aufheben […]', category: 'Souveränität' },
        { text: 'Die Bundesrepublik wird demgemäß die volle Macht eines souveränen Staates über ihre inneren und äußeren Angelegenheiten haben.', category: 'Souveränität' },
        { text: '[…] behalten die Drei Mächte die bisher von ihnen ausgeübten oder innegehabten Rechte und Verantwortlichkeiten in bezug auf Berlin und auf Deutschland als Ganzes', category: 'Vorbehalt' },
        { text: '[…] einschließlich der Wiedervereinigung Deutschlands und einer friedensvertraglichen Regelung.', category: 'Vorbehalt' },
      ],
      solution: 'Souveränität: Ende des Besatzungsregimes, volle Macht; Vorbehalt: Berlin, Deutschland als Ganzes, Wiedervereinigung und Friedensvertrag',
      explanation: 'Die Westbindung brachte Souveränität mit Grenzen: Über die deutschen Fragen als Ganzes wollten die Westmächte weiter mitentscheiden.',
    }),
    'souveraenitaet',
  ],
  [
    'praeambel-quelle',
    'Der Bundestag billigte 1963 den Vertrag mit Frankreich nicht ohne Zusatz. Er stellte dem Zustimmungsgesetz eine Präambel voran, die in Paris nicht unterzeichnet worden war.',
    source({
      mode: 'text',
      question: 'Die deutsche Präambel von 1963 zum Vertrag mit Frankreich nennt Ziele, die der Vertrag fördern soll. Welche Ziele betreffen die Bindung an die USA und die NATO, welche die deutsche Einheit oder die Einigung Europas?',
      source: original('Deutscher Bundestag', 'Gesetz zum Vertrag über die deutsch-französische Zusammenarbeit, Präambel', 1963, 'Bundesgesetzblatt 1963 II, S. 705 ff.'),
      categories: ['USA/NATO', 'Einheit/Europa'],
      segments: [
        { text: '[Ziel ist] die Erhaltung und Festigung des Zusammenschlusses der freien Völker, insbesondere einer engen Partnerschaft zwischen Europa und den Vereinigten Staaten von Amerika,', category: 'USA/NATO' },
        { text: '[Ziel ist] die Verwirklichung des Selbstbestimmungsrechts für das deutsche Volk und die Wiederherstellung der deutschen Einheit,', category: 'Einheit/Europa' },
        { text: '[Ziel ist] die gemeinsame Verteidigung im Rahmen des nordatlantischen Bündnisses und die Integrierung der Streitkräfte der in diesem Bündnis zusammengeschlossenen Staaten,', category: 'USA/NATO' },
        { text: '[Ziel ist] die Einigung Europas auf dem durch die Schaffung der europäischen Gemeinschaften begonnenen Wege unter Einbeziehung Großbritanniens […]', category: 'Einheit/Europa' },
      ],
      solution: 'USA/NATO: Partnerschaft mit den USA, gemeinsame Verteidigung; Einheit/Europa: deutsche Einheit, Einigung Europas mit Großbritannien',
      explanation: 'Die Präambel hält fest, dass die Zusammenarbeit mit Frankreich weder die Bindung an die USA und die NATO noch das Ziel der Einheit oder die Öffnung für Großbritannien ersetzen soll.',
    }),
    'praeambel',
  ],
  [
    'praeambel-urteil',
    'Präsident Charles de Gaulle wollte ein Europa, das eigenständiger gegenüber den USA auftrat. In der Bundesrepublik stritten Anhänger einer engen Bindung an Washington mit denen, die stärker auf Paris setzten.',
    mc(
      'Der Bundestag setzte 1963 vor den Élysée-Vertrag eine Präambel mit Bekenntnis zu den USA, zur NATO und zu Großbritanniens Beitritt. Welche Deutung ist damit am besten gedeckt?',
      'Die Mehrheit wollte die Bindung an Frankreich, aber nicht als Ersatz für die Bindung an die USA.',
      [
        'Die Mehrheit wollte die Bindung an die USA lockern, aber dies gegenüber Washington nicht offen sagen.',
        'Die Mehrheit wollte de Gaulles Europapläne übernehmen, aber Großbritannien erst später beteiligen.',
        'Die Mehrheit wollte den Vertrag entwerten, weil sie eine Aussöhnung mit Frankreich grundsätzlich ablehnte.',
      ],
      'Die Präambel änderte den Vertragstext nicht, legte aber fest, in welchem Rahmen die deutsche Seite ihn verstanden wissen wollte.',
    ),
    'praeambel-streit',
  ],
  [
    'stalin-quelle',
    'Im März 1952 schlug die Sowjetunion den Westmächten in einer Note einen Friedensvertrag mit Deutschland vor. Damals wurde in Paris über einen westdeutschen Verteidigungsbeitrag verhandelt.',
    source({
      mode: 'text',
      question: 'Sowjetischer Entwurf für einen Friedensvertrag von 1952: Welche Sätze sichern Deutschland etwas zu, welche verlangen von Deutschland einen Verzicht?',
      source: translated('Regierung der UdSSR', 'Note vom 10. März 1952, Entwurf eines Friedensvertrages, Politische Leitsätze und Abschnitt „Das Territorium“', 1952, 'deutsche Fassung nach „German History in Documents and Images“'),
      categories: ['Zusage', 'Verzicht'],
      segments: [
        { text: 'Deutschland wird als einheitlicher Staat wiederhergestellt.', category: 'Zusage' },
        { text: 'Sämtliche Streitkräfte der Besatzungsmächte müssen spätestens ein Jahr nach Inkrafttreten des Friedensvertrages aus Deutschland abgezogen werden.', category: 'Zusage' },
        { text: 'Deutschland verpflichtet sich, keinerlei Koalition oder Militärbündnisse einzugehen, die sich gegen irgendeinen Staat richten, der mit seinen Streitkräften am Krieg gegen Deutschland teilgenommen hat.', category: 'Verzicht' },
        { text: 'Das Territorium Deutschlands ist durch die Grenzen bestimmt, die durch die Beschlüsse der Potsdamer Konferenz der Großmächte festgelegt wurden.', category: 'Verzicht' },
      ],
      solution: 'Zusagen: Einheit, Truppenabzug; Verzicht: keine Bündnisse gegen Kriegsgegner, Grenzen nach Potsdam',
      explanation: 'Das Angebot verband die Einheit mit Bündnisfreiheit. Damit hätte ein vereintes Deutschland nicht in ein westliches Verteidigungsbündnis eintreten können.',
    }),
    'stalin',
  ],
  [
    'stalin-urteil',
    'Ob die Note von 1952 ein ernst gemeintes Angebot oder vor allem ein Mittel gegen die westdeutsche Aufrüstung war, wurde lange gestritten. Die Westmächte und die Regierung Adenauer verlangten zuerst freie Wahlen in ganz Deutschland.',
    mc(
      'Die Stalin-Note von 1952 bot die Einheit an und verlangte Bündnisfreiheit; über den Vorschlag wurde nie verhandelt. Welches Urteil ist damit begründet?',
      'Ihre Ernsthaftigkeit lässt sich nicht sicher beurteilen, weil das Angebot nicht in Verhandlungen geprüft wurde.',
      [
        'Ihre Ernsthaftigkeit ist belegt, weil die Note die Einheit und den Truppenabzug ausdrücklich nennt.',
        'Ihre Unaufrichtigkeit ist belegt, weil die Note ausgerechnet mitten in die Verhandlungen über die Westbindung fiel.',
        'Ihre Ablehnung beweist, dass die Westmächte die deutsche Einheit unter keinen Bedingungen wollten.',
      ],
      'Weder der Wortlaut noch der Zeitpunkt allein belegen eine Absicht. Weil nicht verhandelt wurde, bleibt offen, was die Sowjetunion tatsächlich zugestanden hätte.',
    ),
    'stalin-debatte',
  ],
  [
    'westbindung-positionen',
    'Um die Westintegration wurde in der Bundesrepublik heftig gestritten, nicht nur zwischen Regierung und SPD. Auch innerhalb der Union gab es abweichende Vorstellungen.',
    match(
      'Streit um den Weg der Westdeutschen (1946 bis 1955): Ordne jeder Person ihre Haltung zu.',
      [
        ['Konrad Adenauer', 'feste Westbindung, um Schritt für Schritt Souveränität zu gewinnen'],
        ['Kurt Schumacher', 'Vorrang für die deutsche Einheit und scharfe Kritik am Schumanplan'],
        ['Jakob Kaiser (nach 1945)', 'Deutschland als Brücke zwischen Ost und West'],
        ['Gustav Heinemann', 'Rücktritt als Innenminister 1950 aus Protest gegen die Wiederbewaffnungspläne'],
      ],
      'Beitritt der Bundesrepublik zum östlichen Militärbündnis',
      'Die Alternativen reichten von Neutralität und Brückenfunktion bis zu einem anderen Zeitpunkt der Bindung. Durchgesetzt hat sich Adenauers Linie.',
    ),
    'streit',
  ],
  [
    'evg-kette',
    'Der Versuch, eine gemeinsame europäische Armee zu schaffen, scheiterte 1954 an der französischen Nationalversammlung. Kurz darauf fanden die westlichen Staaten eine andere Lösung.',
    cause(
      'Westbindung 1950 bis 1955: Verbinde jeden Anlass mit dem Schritt, der darauf folgte.',
      [
        ['Der Koreakrieg weckt 1950 Furcht vor einem Angriff auch in Europa', 'Die USA drängen auf einen westdeutschen Verteidigungsbeitrag'],
        ['Frankreich fürchtet eine neue eigenständige deutsche Armee', 'Es schlägt eine europäische Armee mit gemeinsamem Kommando vor'],
        ['Die französische Nationalversammlung lehnt die europäische Armee ab', 'Die Pariser Verträge führen die Bundesrepublik in die NATO'],
        ['Die Pariser Verträge treten 1955 in Kraft', 'Das Besatzungsstatut endet und die Bundesrepublik wird weitgehend souverän'],
      ],
      'Die Wiederbewaffnung wurde nur möglich, weil sie in Bündnisse eingebunden blieb. Vorbehalte der Westmächte für Berlin und Deutschland als Ganzes blieben bestehen.',
    ),
    'evg',
  ],
  [
    'saar-kette',
    'Das Saargebiet war nach 1945 wirtschaftlich an Frankreich angeschlossen. Die Lösung dieser Frage galt als Prüfstein für das neue Verhältnis beider Länder.',
    sort(
      'Ordne die Schritte zur Saarfrage (früheste zuerst).',
      [
        'Frankreich trennt das Saarland politisch und wirtschaftlich von den Besatzungszonen',
        'Paris und Bonn vereinbaren ein europäisches Statut für die Saar',
        'Die Saarländer lehnen das Statut in einer Volksabstimmung ab',
        'Frankreich und die Bundesrepublik schließen einen neuen Saarvertrag',
        'Das Saarland tritt der Bundesrepublik bei',
      ],
      'Nach dem Nein der Abstimmung 1955 akzeptierte Frankreich den Anschluss: Vertrag 1956, Beitritt Anfang 1957.',
    ),
    'saar',
  ],
  [
    'saar-urteil',
    'Die Volksabstimmung vom Oktober 1955 betraf ein europäisches Statut für die Saar, das Paris und Bonn vereinbart hatten. Eine Mehrheit stimmte dagegen.',
    mc(
      'Warum konnte die Saarlösung von 1956 die deutsch-französische Aussöhnung fördern, obwohl die Saarländer 1955 das von beiden Regierungen vereinbarte Statut abgelehnt hatten?',
      'Frankreich nahm den Volksentscheid an und handelte eine neue Lösung mit wirtschaftlichen Zugeständnissen aus.',
      [
        'Frankreich setzte das Statut trotz der Abstimmung in Kraft und gewährte dafür zusätzliche Selbstverwaltung.',
        'Frankreich überließ die Entscheidung der Montanunion, die die Saar als europäisches Gebiet verwaltete.',
        'Frankreich verzichtete ohne Verhandlungen und Gegenleistungen auf alle wirtschaftlichen Interessen an der Saar.',
      ],
      'Die Regelung achtete den Willen der Bevölkerung und sicherte Frankreich wirtschaftliche Zugeständnisse.',
    ),
    'saar',
  ],
  [
    'aussoehnung-ursachen',
    'Zwischen 1870 und 1945 hatten Deutschland und Frankreich dreimal Krieg gegeneinander geführt. Nach 1945 entstanden neben Regierungskontakten auch viele Begegnungen von Städten, Vereinen und Jugendlichen.',
    multi(
      'Welche Faktoren trugen zwischen 1950 und 1963 zur deutsch-französischen Annäherung bei? Wähle alle zutreffenden.',
      ['Gemeinsame Verwaltung von Kohle und Stahl ab 1952', 'Die Bedrohungswahrnehmung im Kalten Krieg und der Druck der USA', 'Gesten von Adenauer und de Gaulle, etwa 1962 in Reims'],
      ['Eine gemeinsame europäische Armee seit 1954', 'Ein deutsch-französischer Friedensvertrag von 1951'],
      'Aussöhnung entstand aus Interessen, Institutionen und Symbolpolitik zusammen. Die Europa-Armee scheiterte 1954, einen eigenen Friedensvertrag gab es nicht.',
    ),
    'faktoren',
  ],
  [
    'elysee-wirkung',
    'Der Vertrag von 1963 verpflichtete beide Regierungen zu regelmäßigen Treffen und zur Zusammenarbeit in Außen-, Verteidigungs-, Jugend- und Bildungsfragen. Noch 1963 entstand das Deutsch-Französische Jugendwerk.',
    match(
      'Deutsch-französische Zusammenarbeit ab 1963: Ordne jedem Instrument seinen Zweck zu.',
      [
        ['Regelmäßige Regierungstreffen', 'außenpolitische Entscheidungen vorab gemeinsam beraten'],
        ['Deutsch-Französisches Jugendwerk', 'Versöhnung in der nächsten Generation verankern'],
        ['Förderung des Sprachunterrichts', 'die Voraussetzung für direkte Verständigung schaffen'],
        ['Zusammenarbeit im Militär', 'Strategie und Ausbildung der Streitkräfte annähern'],
      ],
      'eine gemeinsame Währung beider Länder verwalten',
      'Der Vertrag setzte auf wiederkehrende Kontakte auf Regierungs- und Gesellschaftsebene. Eine Währungsunion kam erst Jahrzehnte später im europäischen Rahmen.',
    ),
    'instrumente',
  ],
  [
    'adenauer-degaulle',
    'Adenauer und de Gaulle trafen sich seit 1958 mehrfach. Ihre Vorstellungen von Europa deckten sich nicht in allen Punkten.',
    classify(
      'Europa- und Bündnispolitik um 1963: Ordne jede Position de Gaulle oder der Mehrheit im Bundestag zu.',
      ['de Gaulle', 'Bundestag'],
      [
        ['Europa soll gegenüber den USA eigenständiger auftreten', 0],
        ['Großbritannien soll vorerst nicht in die Wirtschaftsgemeinschaft', 0],
        ['Die Verteidigung bleibt fest im Rahmen der NATO', 1],
        ['Die Tür für einen britischen Beitritt soll offen bleiben', 1],
      ],
      'Die Unterschiede erklären, warum die Präambel nötig schien und der Vertrag außenpolitisch zunächst wenig bewirkte.',
    ),
    'faktoren-streit',
  ],
  [
    'westintegration-deutung',
    'Historikerinnen und Historiker bewerten die Westbindung unterschiedlich: als Fundament der Demokratie und des Friedens oder als Preis für die Teilung. Beide Urteile setzen eigene Maßstäbe.',
    classify(
      'Westintegration: Stützt der Befund eher das Urteil „Gewinn an Sicherheit und Freiheit“ oder das Urteil „Preis für die Einheit“?',
      ['Gewinn', 'Preis'],
      [
        ['Die Bundesrepublik wird gleichberechtigtes Mitglied in Bündnissen', 0],
        ['Wirtschaftlicher Austausch mit den Nachbarn wächst dauerhaft', 0],
        ['Zwei deutsche Armeen stehen sich in gegnerischen Bündnissen gegenüber', 1],
        ['Die DDR wird in das östliche Bündnis eingebunden, Verhandlungen stocken', 1],
        ['Frühere Kriegsgegner beraten regelmäßig gemeinsam', 0],
      ],
      'Ein Sachurteil beschreibt die Folgen, ein Werturteil muss offenlegen, wie es Freiheit und Einheit gegeneinander gewichtet.',
    ),
    'urteil',
  ],
  [
    'magnet',
    'Manche Zeitgenossen erwarteten, ein freier und wohlhabender Westen werde die Menschen im Osten anziehen. Auch die Flucht aus der DDR bis 1961 wurde in diesem Sinn gedeutet.',
    mc(
      'Adenauer setzte darauf, dass eine „Politik der Stärke“ im Westen die Einheit näherbringe. Was spricht am stärksten gegen die Annahme, das habe schon bis 1961 gewirkt?',
      'Die Sowjetunion hielt an der DDR fest und machte keine Zugeständnisse; 1961 wurde die Grenze in Berlin geschlossen.',
      [
        'Die Flucht aus der DDR endete schon 1955, weil der Westen nach den Pariser Verträgen an Anziehung verlor.',
        'Die Sowjetunion bot nach 1955 freie gesamtdeutsche Wahlen an, die Bonn wegen der Westbindung ablehnte.',
        'Die Westmächte erkannten 1955 die DDR diplomatisch an und gaben damit das gemeinsame Ziel der deutschen Einheit auf.',
      ],
      'Wirtschaftliche Anziehung zeigte sich in der Flucht, führte aber nicht zu Zugeständnissen Moskaus.',
    ),
    'staerke',
  ],
  [
    'kommentar',
    'Zeitungen kommentierten 1963 den Vertrag zwischen Bonn und Paris sehr unterschiedlich. In einem Kommentar stehen oft Angaben zu Vorgängen neben Bewertungen.',
    source({
      mode: 'text',
      question: 'Erfundener Kommentar zum Élysée-Vertrag von 1963: Welche Sätze berichten einen Sachverhalt, welche bewerten ihn?',
      source: example('Kommentar einer Tageszeitung zum Élysée-Vertrag'),
      categories: ['Sachaussage', 'Wertung'],
      segments: [
        { text: 'Am 22. Januar haben der Bundeskanzler und der französische Staatspräsident in Paris einen Vertrag unterzeichnet.', category: 'Sachaussage' },
        { text: 'Dieses Papier ist das schönste Geschenk, das unsere Generation den Enkeln machen kann.', category: 'Wertung' },
        { text: 'Die Regierungen wollen sich künftig in festen Abständen treffen.', category: 'Sachaussage' },
        { text: 'Leider droht die neue Nähe unsere Freunde in Washington leichtfertig zu verprellen.', category: 'Wertung' },
      ],
      solution: 'Sachaussagen: Unterzeichnung, Treffen; Wertungen: Geschenk, Verprellen',
      explanation: 'Wörter wie „schönste“ oder „leider“ und „leichtfertig“ zeigen ein Urteil an. Überprüfbar sind Datum, Unterzeichner und vereinbarte Treffen.',
    }),
    'kommentar',
  ],
])

// ---------------------------------------------------------------------------
// A3.18  Europäische Integration
// ---------------------------------------------------------------------------
const EUROPA = topic('europa', 'Europäische Integration', [
  [
    'subsidiaritaet-quelle',
    'Der Vertrag von Maastricht schrieb 1992 fest, wann die Europäische Gemeinschaft außerhalb ihrer ausschließlichen Zuständigkeiten handeln darf. Er nannte das Subsidiaritätsprinzip.',
    source({
      mode: 'evidence',
      question: 'Leitfrage: Welche Sätze aus Artikel 3 b des EG-Vertrags in der Fassung von Maastricht begrenzen das Handeln der Gemeinschaft?',
      source: original('Mitgliedstaaten der Europäischen Gemeinschaften', 'Vertrag über die Europäische Union, Artikel G (neuer Artikel 3 b EGV)', 1992, 'Unterzeichnet in Maastricht am 7. Februar 1992'),
      statement: 'Europa soll nur handeln, soweit die Mitgliedstaaten ein Ziel nicht ausreichend erreichen und nicht mehr als nötig tun.',
      segments: [
        { text: 'Die Gemeinschaft wird innerhalb der Grenzen der ihr in diesem Vertrag zugewiesenen Befugnisse und gesetzten Ziele tätig.' },
        { text: 'In den Bereichen, die nicht in ihre ausschließliche Zuständigkeit fallen, wird die Gemeinschaft nach dem Subsidiaritätsprinzip nur tätig, sofern und soweit die Ziele der in Betracht gezogenen Maßnahmen auf Ebene der Mitgliedstaaten nicht ausreichend erreicht werden können', evidence: true },
        { text: 'und daher wegen ihres Umfangs oder ihrer Wirkungen besser auf Gemeinschaftsebene erreicht werden können.' },
        { text: 'Die Maßnahmen der Gemeinschaft gehen nicht über das für die Erreichung der Ziele dieses Vertrags erforderliche Maß hinaus.', evidence: true },
      ],
      solution: 'Subsidiaritätsprinzip und Begrenzung auf das erforderliche Maß',
      explanation: 'Der erste Satz bindet die Gemeinschaft an die übertragenen Befugnisse; die beiden anderen Regeln bestimmen, wann und wie weit sie sie nutzen darf.',
    }),
    'subsidiaritaet',
  ],
  [
    'verbund-quelle',
    '1993 entschied das Bundesverfassungsgericht über Verfassungsbeschwerden gegen das deutsche Gesetz zum Vertrag von Maastricht. Dabei bestimmte es, was die neue Europäische Union sei.',
    source({
      mode: 'text',
      question: 'Maastricht-Urteil 1993: Welche Sätze beschreiben, was die Union ist oder nicht ist, welche nennen eine Bedingung für die deutsche Mitgliedschaft?',
      source: original('Bundesverfassungsgericht', 'Urteil vom 12. Oktober 1993 (Maastricht), Leitsätze 1, 2 und 8', 1993, 'BVerfGE 89, 155'),
      categories: ['Wesen der Union', 'Bedingung'],
      segments: [
        { text: 'Im Anwendungsbereich des Art. 23 GG schließt Art. 38 GG aus, die durch die Wahl bewirkte Legitimation und Einflußnahme auf die Ausübung von Staatsgewalt durch die Verlagerung von Aufgaben und Befugnissen des Bundestages so zu entleeren, daß das demokratische Prinzip […] verletzt wird.', category: 'Bedingung' },
        { text: 'Das Demokratieprinzip hindert die Bundesrepublik Deutschland nicht an einer Mitgliedschaft in einer – supranational organisierten – zwischenstaatlichen Gemeinschaft.' },
        { text: 'Voraussetzung der Mitgliedschaft ist aber, daß eine vom Volk ausgehende Legitimation und Einflußnahme auch innerhalb des Staatenverbundes gesichert ist.', category: 'Bedingung' },
        { text: 'Der Unionsvertrag begründet einen Staatenverbund zur Verwirklichung einer immer engeren Union der – staatlich organisierten – Völker Europas, keinen sich auf ein europäisches Staatsvolk stützenden Staat.', category: 'Wesen der Union' },
      ],
      solution: 'Wesen: Staatenverbund, kein Staat; Bedingung: demokratische Legitimation',
      explanation: 'Das Gericht prägte den Begriff „Staatenverbund“: mehr als ein loser Staatenbund, aber kein Bundesstaat, getragen von den Mitgliedstaaten und rückgebunden an ihre Parlamente.',
    }),
    'verbund',
  ],
  [
    'verbund-begriff',
    'Die Europäische Union hat Organe, die Recht setzen, das in den Mitgliedstaaten gilt. Zugleich bleiben die Staaten „Herren der Verträge“, die über deren Änderung entscheiden.',
    mc(
      'Warum passt das Wort „Staatenverbund“ aus dem Maastricht-Urteil von 1993 weder zu einem Bundesstaat noch zu einem herkömmlichen Staatenbund?',
      'Die Union setzt in den Staaten geltendes Recht, ihre Befugnisse bleiben aber von den Staaten übertragen.',
      [
        'Die Union stützt sich auf ein europäisches Staatsvolk, ihr fehlt aber noch eine geschriebene Verfassung.',
        'Die Union darf ihre Befugnisse selbst erweitern, ihre Beschlüsse gelten aber erst nach nationalen Gesetzen.',
        'Die Union beschließt nur einstimmig, ihre Beschlüsse binden aber allein die Regierungen und nicht die Bürger.',
      ],
      'Das Gericht betonte zwei Seiten: supranationale Organisation und staatliche Trägerschaft.',
    ),
    'verbund',
  ],
  [
    'karte-gruender',
    'Die ersten Europäischen Gemeinschaften entstanden in den 1950er Jahren in Westeuropa. Großbritannien blieb zunächst außerhalb.',
    map({
      mode: 'select',
      map: 'europa-1956',
      question: 'Welche sechs Staaten gründeten 1951/52 die Montanunion und 1957 die Wirtschaftsgemeinschaft? Tippe sie auf der Europakarte an.',
      regions: ['frankreich', 'brd', 'italien', 'belgien', 'niederlande', 'luxemburg', 'grossbritannien', 'daenemark', 'schweiz', 'oesterreich', 'spanien', 'irland', 'schweden'],
      targets: ['frankreich', 'brd', 'italien', 'belgien', 'niederlande', 'luxemburg'],
      solution: 'Frankreich, Bundesrepublik Deutschland, Italien, Belgien, Niederlande, Luxemburg',
      explanation: 'Die „Sechs“ trugen die Montanunion und die Römischen Verträge. Großbritannien trat erst 1973 bei.',
    }),
    'gruender',
  ],
  [
    'schuman',
    'Am 9. Mai 1950 stellte der französische Außenminister Robert Schuman einen Plan für Kohle und Stahl vor. Er wandte sich besonders an die Bundesrepublik.',
    source({
      mode: 'text',
      question: 'Schuman-Erklärung 1950: Welche Sätze beschreiben den nächsten konkreten Schritt, welche das weiterreichende politische Ziel?',
      source: translated('Französische Regierung (Robert Schuman)', 'Erklärung vom 9. Mai 1950', 1950, 'deutsche Fassung der Europäischen Union'),
      categories: ['Schritt', 'Fernziel'],
      segments: [
        { text: 'Die französische Regierung schlägt vor, die Gesamtheit der französisch-deutschen Kohle- und Stahlproduktion einer gemeinsamen Hohen Behörde zu unterstellen, in einer Organisation, die den anderen europäischen Ländern zum Beitritt offensteht.', category: 'Schritt' },
        { text: '[…] dass jeder Krieg zwischen Frankreich und Deutschland nicht nur undenkbar, sondern materiell unmöglich ist.', category: 'Fernziel' },
        { text: 'Die Ein- und Ausfuhr von Kohle und Stahl zwischen den Teilnehmerländern wird sofort von aller Zollpflicht befreit […]', category: 'Schritt' },
        { text: '[…] wird dieser Vorschlag den ersten Grundstein einer europäischen Föderation bilden, die zur Bewahrung des Friedens unerlässlich ist.', category: 'Fernziel' },
      ],
      solution: 'Schritt: Hohe Behörde, Zollfreiheit; Fernziel: Krieg unmöglich machen, europäische Föderation',
      explanation: 'Der Plan verband eine eng begrenzte wirtschaftliche Regel mit dem Ziel des Friedens und einer Föderation. Ob die Föderation je erreicht werden soll, blieb umstritten.',
    }),
    'schuman',
  ],
  [
    'stufen',
    'Integration kann einzelne Wirtschaftsbereiche, einen gemeinsamen Markt oder eine gemeinsame Währung umfassen. Jede Stufe gibt gemeinsamen Organen mehr Aufgaben.',
    sort(
      'Ordne die Stufen der wirtschaftlichen Integration in Westeuropa nach ihrer Einführung (früheste zuerst).',
      [
        'Gemeinsame Aufsicht über Kohle und Stahl',
        'Zollunion und gemeinsamer Markt der Wirtschaftsgemeinschaft',
        'Programm für einen Binnenmarkt ohne Grenzkontrollen für Waren',
        'Gemeinsame Währung in einem Teil der Mitgliedstaaten',
      ],
      'Montanunion, EWG, Binnenmarktprogramm, Währungsunion: von sektoraler zur umfassenden Integration.',
    ),
    'stufen',
  ],
  [
    'motive',
    'Für die europäische Einigung sprachen nach 1945 verschiedene Gründe. Sie wurden je nach Land und Zeit unterschiedlich stark betont.',
    classify(
      'Europäische Einigung nach 1945: Ordne jedes Motiv der Friedenssicherung, der Wirtschaft oder der Außenpolitik zu.',
      ['Frieden', 'Wirtschaft', 'Weltpolitik'],
      [
        ['Kohle und Stahl, Grundlage der Rüstung, unter gemeinsame Aufsicht stellen', 0],
        ['Frühere Feinde an gemeinsame Regeln und Verfahren binden', 0],
        ['Zölle abbauen und größere Absatzmärkte schaffen', 1],
        ['Wiederaufbau durch Arbeitsteilung beschleunigen', 1],
        ['Westeuropa gegenüber der Sowjetunion stärken', 2],
        ['Europäische Stimme zwischen den Großmächten erhalten', 2],
      ],
      'Friedens-, Wirtschafts- und Machtmotive wirkten zusammen; keines allein erklärt die Gründung.',
    ),
    'motive',
  ],
  [
    'frieden-beleg',
    'In der Forschung wird gefragt, ob die Integration Frieden geschaffen hat oder ob sie ein Ergebnis des Friedens war, den andere Kräfte sicherten. Zur selben Zeit bestanden auch andere westliche Bündnisse.',
    mc(
      'These: „Die europäische Integration hat den Krieg zwischen ihren Mitgliedern unmöglich gemacht.“ Welche Prüfung der These ist methodisch am besten begründet?',
      'Verflechtung ist als ein Faktor plausibel, doch NATO, Demokratie und Kalter Krieg wirkten gleichzeitig mit.',
      [
        'Die These ist bewiesen, denn seit Gründung der Montanunion gab es keinen Krieg zwischen den Mitgliedern.',
        'Die These ist widerlegt, denn Krisen wie der leere Stuhl 1965 zeigen, dass die Staaten weiter stritten.',
        'Die These gilt nur bis 1957, weil die Wirtschaftsgemeinschaft keine friedenspolitischen Ziele mehr verfolgte.',
      ],
      'Dass nach einer Maßnahme kein Krieg folgte, beweist noch nicht, dass sie ihn verhindert hat. Die Wirkung mehrerer Faktoren lässt sich schwer trennen.',
    ),
    'kausalitaet',
  ],
  [
    'foederation-verbund',
    'Über das Ziel der Einigung gibt es verschiedene Leitbilder. Manche wollen einen europäischen Bundesstaat, andere eine Zusammenarbeit souveräner Staaten.',
    classify(
      'Leitbilder für Europa: Welche Forderung passt eher zum Bundesstaat, welche eher zum Zusammenschluss souveräner Staaten?',
      ['Bundesstaat', 'Staatenunion'],
      [
        ['Eine europäische Regierung, die dem Europäischen Parlament verantwortlich ist', 0],
        ['Eine europäische Verfassung mit unmittelbarer Legitimation durch ein Unionsvolk', 0],
        ['Außen- und Verteidigungsfragen bleiben bei den Regierungen, die einstimmig entscheiden', 1],
        ['Die nationalen Parlamente sind die wichtigste Quelle demokratischer Legitimation', 1],
      ],
      'Die Union liegt heute zwischen beiden Leitbildern. Welches gelten soll, ist eine politische Wertentscheidung.',
    ),
    'leitbild',
  ],
  [
    'vertiefung-erweiterung',
    'Mit der Erweiterung stieg die Zahl der Mitglieder, mit der Vertiefung die Zahl gemeinsamer Aufgaben. Beide Prozesse stehen in Spannung.',
    mc(
      'Warum wurde nach der Entscheidung für die Osterweiterung über neue Verfahren in den EU-Organen gestritten?',
      'Mit mehr Mitgliedern drohten Blockaden durch Einstimmigkeit, sodass Mehrheiten und Stimmengewichte neu zu regeln waren.',
      [
        'Mit mehr Mitgliedern entfiel die Zustimmung der nationalen Parlamente zu Vertragsänderungen, was ersatzweise neu zu regeln war.',
        'Mit mehr Mitgliedern musste der Vorrang des Gemeinschaftsrechts aufgehoben und durch Vetorechte ersetzt werden.',
        'Mit mehr Mitgliedern verlor die Union Kompetenzen an die Beitrittsländer, die vertraglich zu sichern waren.',
      ],
      'Die Verträge von Amsterdam, Nizza und Lissabon suchten Lösungen für die Handlungsfähigkeit einer größeren Union.',
    ),
    'erweiterung',
  ],
  [
    'vorrang',
    'Der Europäische Gerichtshof urteilte 1964 im Fall Costa gegen ENEL über das Verhältnis von Gemeinschaftsrecht und späterem nationalem Gesetz. Die Antwort prägt die Rechtsordnung bis heute.',
    mc(
      'Der Europäische Gerichtshof bejahte 1964 im Fall Costa/ENEL den Vorrang des Gemeinschaftsrechts. Welche Folge hat das?',
      'Ein nationales Gesetz, das später erlassen wird, kann eine widersprechende Regel der Gemeinschaft nicht verdrängen.',
      [
        'Der Vorrang gilt nur gegenüber nationalen Gesetzen, die schon vor Gründung der Gemeinschaft erlassen wurden.',
        'Der Gerichtshof darf widersprechende nationale Gesetze selbst für nichtig erklären und durch eigenes Recht ersetzen.',
        'Die nationalen Parlamente entscheiden in jedem Einzelfall, ob sie der Gemeinschaftsregel den Vorrang geben.',
      ],
      'Der Vorrang betrifft die Anwendung: Das nationale Gesetz bleibt bestehen, wird aber im Konflikt nicht angewendet.',
    ),
    'vorrang',
  ],
  [
    'ziele-maastricht',
    'Der Unionsvertrag von 1992 nannte mehrere Ziele, die über den Markt hinausgingen. Er ordnete sie verschiedenen Formen der Zusammenarbeit zu.',
    multi(
      'Welche Ziele nennt Artikel B des Unionsvertrags von 1992? Wähle alle zutreffenden.',
      ['eine Wirtschafts- und Währungsunion', 'eine gemeinsame Außen- und Sicherheitspolitik', 'eine Unionsbürgerschaft'],
      ['eine europäische Armee unter gemeinsamem Oberbefehl', 'eine einheitliche Besteuerung der Einkommen'],
      'Der Vertrag erweiterte die Gemeinschaft um politische Ziele, ohne einen Staat zu gründen. Eine gemeinsame Verteidigung nannte er nur als mögliche spätere Entwicklung.',
    ),
    'maastricht',
  ],
  [
    'krisen',
    'Die Integration verlief nicht geradlinig. Rückschläge haben die Richtung oder das Tempo verändert.',
    cause(
      'Verbinde jeden Rückschlag der europäischen Einigung mit der Folge.',
      [
        ['Die französische Nationalversammlung lehnt 1954 die Europa-Armee ab', 'Die Einigung setzt stärker auf wirtschaftliche Integration'],
        ['Frankreich bleibt 1965 den Ratssitzungen fern', 'Ein Kompromiss gibt den Regierungen bei wichtigen Interessen mehr Gewicht'],
        ['Frankreich und die Niederlande lehnen 2005 den Verfassungsvertrag ab', 'Wesentliche Reformen gelangen in den Vertrag von Lissabon'],
        ['Das Vereinigte Königreich stimmt 2016 für den Austritt', 'Die Union verliert 2020 erstmals ein großes Mitgliedsland'],
      ],
      'Integration ist ein politischer Aushandlungsprozess, der Rückschläge kennt.',
    ),
    'krisen',
  ],
  [
    'zustimmung',
    'Verträge der Union müssen von allen Mitgliedstaaten ratifiziert werden, teils durch Parlamente, teils durch Volksabstimmungen. Vor Abstimmungen wird deshalb oft heftig debattiert.',
    classify(
      'Referendum über den Maastricht-Vertrag: Stützt das Argument eher ein Ja oder ein Nein?',
      ['Ja', 'Nein'],
      [
        ['Ein kleines Land hat in einer größeren Union mehr Einfluss als allein vor ihrer Tür', 0],
        ['Wichtige Entscheidungen rücken zu weit von den Menschen weg, die wir wählen können', 1],
        ['Unsere Betriebe verkaufen ihre Waren vor allem an die Nachbarn und brauchen gemeinsame Regeln', 0],
        ['Über Geld und Verteidigung wollen wir weiter im eigenen Parlament entscheiden', 1],
      ],
      'Der Konflikt liegt zwischen Gestaltungsmacht durch Zusammenschluss und Selbstbestimmung im eigenen Staat.',
    ),
    'daenemark',
  ],
  [
    'demokratie',
    'Seit 1979 wählen die Bürgerinnen und Bürger der Mitgliedstaaten das Europäische Parlament direkt. Daneben bleiben die Regierungen im Rat ihren nationalen Parlamenten verantwortlich.',
    classify(
      'Demokratische Legitimation in der EU: Läuft der genannte Weg über das Europäische Parlament oder über die nationalen Parlamente?',
      ['Europaparlament', 'Nationale Parlamente'],
      [
        ['Direktwahl von Abgeordneten durch die Bürgerinnen und Bürger der Mitgliedstaaten seit 1979', 0],
        ['Gleichberechtigte Entscheidung über europäische Gesetze im Mitentscheidungsverfahren', 0],
        ['Kontrolle der eigenen Regierung, die im Rat abstimmt', 1],
        ['Ratifikation von Änderungen der Verträge in den Mitgliedstaaten', 1],
      ],
      'Das Bundesverfassungsgericht betonte 1993 die Rückbindung an die nationalen Parlamente; die Stellung des Europäischen Parlaments wuchs in späteren Verträgen.',
    ),
    'legitimation',
  ],
])

// ---------------------------------------------------------------------------
// A3.19  Neue Ostpolitik 1969–1973
// ---------------------------------------------------------------------------
const OSTPOLITIK = topic('ostpolitik', 'Neue Ostpolitik', [
  [
    'brandt-quelle',
    'Am 28. Oktober 1969 gab Bundeskanzler Willy Brandt seine erste Regierungserklärung ab. Die Bundesrepublik hatte bis dahin beansprucht, allein für Deutschland zu sprechen.',
    source({
      mode: 'text',
      question: 'Regierungserklärung 1969 zur DDR: Welche Sätze kommen der DDR entgegen, welche ziehen eine Grenze?',
      source: original('Bundeskanzler Willy Brandt', 'Regierungserklärung vor dem Bundestag', 1969, 'Plenarprotokoll 6/5 vom 28. Oktober 1969'),
      categories: ['Entgegenkommen', 'Grenze'],
      segments: [
        { text: '[…] Im übrigen wollen wir unseren Landsleuten die Vorteile des internationalen Handels und Kulturaustausches nicht schmälern.', category: 'Entgegenkommen' },
        { text: 'Die Bundesregierung […] bietet dem Ministerrat der DDR erneut Verhandlungen beiderseits ohne Diskriminierung auf der Ebene der Regierungen an, die zu vertraglich vereinbarter Zusammenarbeit führen sollen.', category: 'Entgegenkommen' },
        { text: 'Eine völkerrechtliche Anerkennung der DDR durch die Bundesregierung kann nicht in Betracht kommen.', category: 'Grenze' },
        { text: 'Auch wenn zwei Staaten in Deutschland existieren, sind sie doch füreinander nicht Ausland; ihre Beziehungen zueinander können nur von besonderer Art sein.', category: 'Grenze' },
      ],
      solution: 'Entgegenkommen: Handel und Kultur, Verhandlungen zwischen Regierungen; Grenze: keine völkerrechtliche Anerkennung, nicht Ausland',
      explanation: 'Brandt erkannte die Existenz eines zweiten Staates an, ohne ihn völkerrechtlich anzuerkennen. Diese Unterscheidung prägte den Grundlagenvertrag.',
    }),
    'brandt',
  ],
  [
    'moskau-quelle',
    'Im August 1970 unterzeichneten die Bundesrepublik und die Sowjetunion einen Vertrag in Moskau. Er war der erste der Ostverträge und bezog sich auf die Charta der Vereinten Nationen.',
    source({
      mode: 'text',
      question: 'Moskauer Vertrag 1970, Artikel 2 und 3: Welche Sätze regeln den Umgang mit Gewalt, welche die Grenzen in Europa?',
      source: original('Bundesrepublik Deutschland und UdSSR', 'Vertrag von Moskau, Artikel 2 und 3', 1970, 'Unterzeichnet am 12. August 1970'),
      categories: ['Gewalt', 'Grenzen'],
      segments: [
        { text: 'Demgemäß werden sie ihre Streitfragen ausschließlich mit friedlichen Mitteln lösen […]', category: 'Gewalt' },
        { text: '[…] und übernehmen die Verpflichtung, sich […] der Drohung mit Gewalt oder der Anwendung von Gewalt zu enthalten.', category: 'Gewalt' },
        { text: 'Sie verpflichten sich, die territoriale Integrität aller Staaten in Europa in ihren heutigen Grenzen uneingeschränkt zu achten;', category: 'Grenzen' },
        { text: 'sie erklären, daß sie keine Gebietsansprüche gegen irgend jemand haben und solche in Zukunft auch nicht erheben werden;', category: 'Grenzen' },
      ],
      solution: 'Gewalt: friedliche Lösung, Gewaltverzicht; Grenzen: Achtung der Integrität, keine Gebietsansprüche',
      explanation: 'Gewaltverzicht und Achtung der bestehenden Grenzen sind die zwei Säulen des Vertrags. Ein Friedensvertrag war er nicht.',
    }),
    'moskau',
  ],
  [
    'warschau-quelle',
    'Der Warschauer Vertrag von 1970 betraf die Westgrenze Polens. Die Bundesregierung erläuterte dem Bundestag in einer Denkschrift, wie sie den ersten Artikel verstand.',
    source({
      mode: 'text',
      question: 'Denkschrift der Bundesregierung zum Warschauer Vertrag: Welche Sätze beschreiben eine Bindung der Bundesrepublik, welche lassen eine Rechtsfrage offen?',
      source: original('Bundesregierung', 'Denkschrift zum Warschauer Vertrag (Bundestagsdrucksache VI/3157)', 1972, 'Erläuterung zu Artikel I'),
      categories: ['Bindung', 'offen'],
      segments: [
        { text: 'Diese Feststellung wird die Bundesrepublik Deutschland vom Inkrafttreten des Vertrages an binden, ohne rückwirkende Kraft zu haben.', category: 'Bindung' },
        { text: 'Die Bundesrepublik Deutschland wird hiernach die Oder-Neiße-Linie als Westgrenze Polens nicht mehr in Frage stellen;', category: 'Bindung' },
        { text: 'Die Formulierung des Absatzes 1 […] ist so gefaßt, daß die unterschiedlichen Standpunkte beider Seiten zur rechtlichen Bedeutung des Potsdamer Abkommens unberührt bleiben.', category: 'offen' },
        { text: 'Artikel I Abs. 1 besagt nicht, daß bereits auf der Potsdamer Konferenz die westliche Staatsgrenze Polens festgelegt worden sei.', category: 'offen' },
      ],
      solution: 'Bindung: ab Inkrafttreten, Grenze nicht mehr in Frage; offen: Deutung des Potsdamer Abkommens',
      explanation: 'Die Regierung erkannte die Grenze für die Bundesrepublik an, ohne ihre Rechtsauffassung zum Potsdamer Abkommen aufzugeben.',
    }),
    'warschau',
  ],
  [
    'brief',
    'Bei der Unterzeichnung in Moskau 1970 übergab die Bundesregierung dem sowjetischen Außenminister einen zusätzlichen Brief. Er stellte fest, der Vertrag widerspreche dem Ziel der Einheit in freier Selbstbestimmung nicht.',
    mc(
      'Die Bundesregierung hielt 1970 ihr Ziel der deutschen Einheit in einem Brief an den sowjetischen Außenminister fest und nicht im Text des Moskauer Vertrags. Welche Erklärung dafür ist am besten begründet?',
      'Die Sowjetunion hätte das Ziel nicht in den Vertrag aufgenommen; der Brief wahrte den Anspruch dennoch.',
      [
        'Ein Brief bindet beide Seiten stärker als ein Vertragsartikel und kann später nicht mehr umgedeutet werden.',
        'Die Westmächte hatten untersagt, die deutsche Einheit in einem Vertrag mit Moskau überhaupt zu erwähnen.',
        'Die Regierung wollte den Vorbehalt vor dem Bundestag und den Wählern vorerst vertraulich behandeln.',
      ],
      'Der Brief begegnete dem Vorwurf, die Verträge würden die Teilung zementieren. Er war eine einseitige, der Gegenseite zugestellte Erklärung.',
    ),
    'brief',
  ],
  [
    'vertrag-gericht',
    'Gegen den Grundlagenvertrag klagte die bayerische Staatsregierung. Das Bundesverfassungsgericht entschied am 31. Juli 1973 und hielt ihn für vereinbar mit dem Grundgesetz, zog aber Grenzen.',
    source({
      mode: 'text',
      question: 'Grundlagenvertrag 1972 und Urteil des Bundesverfassungsgerichts 1973: Welche Sätze betonen die Eigenständigkeit zweier Staaten, welche halten die Frage der Einheit offen? („Inter se“ bedeutet: zwischen Teilen eines Ganzen.)',
      source: original('Bundesrepublik Deutschland und DDR', 'Grundlagenvertrag, Artikel 1 und 6', 1972, 'Unterzeichnet am 21. Dezember 1972'),
      categories: ['zwei Staaten', 'Einheit offen'],
      segments: [
        { text: 'Die Bundesrepublik Deutschland und die Deutsche Demokratische Republik entwickeln normale gutnachbarliche Beziehungen zueinander auf der Grundlage der Gleichberechtigung.', category: 'zwei Staaten' },
        { text: '[…] Sie respektieren die Unabhängigkeit und Selbständigkeit jedes der beiden Staaten in seinen inneren und äußeren Angelegenheiten.', category: 'zwei Staaten' },
      ],
      second: {
        source: original('Bundesverfassungsgericht', 'Urteil vom 31. Juli 1973 (Grundlagenvertrag), Leitsätze', 1973, 'BVerfGE 36, 1'),
        segments: [
          { text: 'Aus dem Wiedervereinigungsgebot folgt: Kein Verfassungsorgan der Bundesrepublik Deutschland darf die Wiederherstellung der staatlichen Einheit als politisches Ziel aufgeben […]', category: 'Einheit offen' },
          { text: 'Der Vertrag hat einen Doppelcharakter; er ist seiner Art nach ein völkerrechtlicher Vertrag, seinem spezifischen Inhalt nach ein Vertrag, der vor allem inter-se-Beziehungen regelt.', category: 'Einheit offen' },
        ],
      },
      solution: 'zwei Staaten: Vertragsartikel; Einheit offen: Wiedervereinigungsgebot und Doppelcharakter',
      explanation: 'Das Gericht las den Vertrag als Regelung zwischen zwei Teilen eines noch nicht wiedervereinigten Ganzen. So sah es darin keine völkerrechtliche Anerkennung der DDR wie bei fremden Staaten.',
    }),
    'grundlagen',
  ],
  [
    'bahr',
    'Egon Bahr, enger Berater Willy Brandts, warb schon 1963 für „Wandel durch Annäherung“. Er setzte auf Kontakte und kleine Schritte statt auf Abschottung.',
    mc(
      'Egon Bahr warb 1963 für „Wandel durch Annäherung“. Warum konnte die SED-Führung darin auch eine Gefahr sehen?',
      'Mehr Kontakte konnten in der Bevölkerung Vergleiche und Wünsche wecken, die ihre Herrschaft unter Druck setzen.',
      [
        'Die Annäherung setzte voraus, dass die DDR vor jedem Gespräch freie Wahlen nach westlichem Muster zuließ.',
        'Die Annäherung sollte über die Köpfe der Sowjetunion hinweg allein zwischen Bonn und Washington vereinbart werden.',
        'Die Annäherung lief darauf hinaus, die DDR wirtschaftlich zu isolieren und so zum Einlenken zu zwingen.',
      ],
      'Die SED reagierte mit „Abgrenzung“: mehr Verträge ja, aber möglichst wenig persönliche Nähe.',
    ),
    'annaeherung',
  ],
  [
    'ketten',
    'Die neue Ostpolitik setzte mehrere Probleme nacheinander an. Jeder Vertrag antwortete auf eine bestimmte Streitfrage.',
    cause(
      'Neue Ostpolitik: Verbinde jede Streitfrage mit der Regelung, die darauf antwortete.',
      [
        ['Berlin ist wiederholt Krisenherd an der Grenze der Blöcke', 'Das Viermächteabkommen von 1971 regelt Zugang und Besuche'],
        ['Polen fürchtet eine Anfechtung seiner Westgrenze', 'Der Warschauer Vertrag stellt die Oder-Neiße-Grenze fest'],
        ['Die Tschechoslowakei sieht das Münchner Abkommen als Unrecht', 'Der Prager Vertrag von 1973 erklärt es für nichtig'],
        ['Zwischen den deutschen Staaten fehlen geregelte Beziehungen', 'Sie vereinbaren 1972 ständige Vertretungen'],
      ],
      'Die Verträge verbanden Grenz-, Berlin- und Deutschlandfragen; sie hingen politisch zusammen.',
    ),
    'vertraege',
  ],
  [
    'ratifikation',
    'Die Ostverträge waren im Bundestag heftig umstritten. Einige Abgeordnete wechselten die Fraktion, und die knappe Mehrheit der Regierung schwand.',
    sort(
      'Ordne die innenpolitischen Ereignisse um die Ostverträge 1972 (früheste zuerst).',
      [
        'CDU und CSU scheitern mit einem konstruktiven Misstrauensvotum gegen Brandt',
        'Der Bundestag stimmt den Verträgen von Moskau und Warschau zu',
        'Bei vorgezogenen Wahlen wird die Regierung Brandt/Scheel bestätigt',
        'Beide deutsche Staaten unterzeichnen den Grundlagenvertrag',
      ],
      'April, Mai, November, Dezember 1972: Der innenpolitische Streit wurde durch die Wahl entschieden.',
    ),
    'ratifikation',
  ],
  [
    'nicht',
    'Die Verträge regelten viel, lösten aber nicht alle Fragen der Nachkriegszeit. Ein Friedensvertrag für Deutschland fehlte weiter.',
    multi(
      'Was taten die Ostverträge von 1970 bis 1973 NICHT? Wähle alle zutreffenden.',
      ['einen Friedensvertrag mit Deutschland abschließen', 'die DDR als Ausland anerkennen', 'die Rechte der Vier Mächte für Deutschland als Ganzes aufheben'],
      ['den Verzicht auf Gewalt vereinbaren', 'menschliche Erleichterungen im Verkehr zwischen beiden Staaten ermöglichen'],
      'Vertragspolitik ging unter Vorbehalt: Die Rechte der Vier Mächte und die offene Einheitsfrage blieben bestehen.',
    ),
    'vorbehalte',
  ],
  [
    'abkommen',
    'Die Entspannungspolitik bestand aus vielen einzelnen Abkommen. Sie betrafen Verkehr, Berlin, Familien und staatliche Vertretung.',
    match(
      'Neue Ostpolitik: Ordne jedem Abkommen seinen Gegenstand zu.',
      [
        ['Transitabkommen 1971', 'Reiseverkehr zwischen Bundesgebiet und West-Berlin'],
        ['Verkehrsvertrag 1972', 'Verkehrswege und Reisen zwischen beiden deutschen Staaten'],
        ['Grundlagenvertrag 1972', 'Grundregeln für Beziehungen beider Staaten'],
        ['Prager Vertrag 1973', 'Verhältnis zur Tschechoslowakei und Münchner Abkommen'],
      ],
      'Auflösung der beiden deutschen Armeen',
      'Schrittweise Regelungen erleichterten den Alltag, ohne Grundfragen endgültig zu lösen.',
    ),
    'abkommen',
  ],
  [
    'deutungen',
    'Schon in den 1970er Jahren wurde gefragt, ob die neue Ostpolitik die Teilung verfestigt oder ihre Überwindung vorbereitet hat. Beides ließ sich nur aus späterer Sicht prüfen.',
    classify(
      'Ostpolitik: Stützt der Befund eher die Sicht „festigt die Teilung“ oder die Sicht „öffnet Wege“?',
      ['festigt die Teilung', 'öffnet Wege'],
      [
        ['Die DDR wird 1973 gleichzeitig mit der Bundesrepublik Mitglied der Vereinten Nationen', 0],
        ['Ständige Vertretungen bestätigen die DDR als eigenen Staat neben dem anderen', 0],
        ['Millionen Besuche aus dem Westen halten Kontakte zwischen Familien lebendig', 1],
        ['Verträge mit dem Osten schaffen Vertrauen für spätere Verhandlungen', 1],
      ],
      'Beide Befunde sind richtig. Ein Urteil muss offenlegen, ob es kurzfristige oder langfristige Folgen gewichtet.',
    ),
    'urteil',
  ],
  [
    'urteil',
    'Im Jahr 1989 brach die SED-Herrschaft zusammen. Dass die Ostpolitik daran Anteil hatte, ist eine These, die man prüfen muss.',
    mc(
      'Jemand urteilt: „Weil die Einheit 1990 kam, war die Ostpolitik von 1970 richtig.“ Worin liegt der methodische Fehler?',
      'Der spätere Ausgang belegt weder, dass die frühere Politik ihn verursacht hat, noch dass sie damals die beste Wahl war.',
      [
        'Eine Entscheidung darf allein nach der Absicht der Handelnden beurteilt werden, ihre Folgen gehören nicht zum Urteil.',
        'Die Einheit folgte allein aus den Reformen in Moskau, deshalb kann die frühere Ostpolitik gar nichts dazu beigetragen haben.',
        'Die Opposition bekämpfte die Verträge, deshalb kann die Ostpolitik für die spätere Einheit nicht gewirkt haben.',
      ],
      'Gorbatschows Reformen, die Fluchtwelle und die Opposition in der DDR wirkten 1989 mit. Ein Urteil muss zwischen damaliger Lage und späterem Wissen trennen.',
    ),
    'methode',
  ],
  [
    'erfurt',
    'Im März 1970 traf Willy Brandt in Erfurt den DDR-Ministerratsvorsitzenden Willi Stoph. Vor dem Hotel versammelten sich Menschen und riefen den Bundeskanzler ans Fenster.',
    mc(
      'Warum war die Szene vor dem Hotel in Erfurt 1970 für die SED-Führung heikel?',
      'Sie zeigte öffentlich, dass viele in der DDR Hoffnungen auf Bonn richteten, die die eigene Führung nicht teilte.',
      [
        'Sie zeigte öffentlich, dass viele in der DDR den Besuch ablehnten und eine völkerrechtliche Anerkennung verlangten.',
        'Sie zeigte öffentlich, dass die Sowjetunion die Gespräche missbilligte und ihre Anhänger dagegen mobilisierte.',
        'Sie zeigte öffentlich, dass die Grenze nach Westen bereits offen war und Tausende aus Westdeutschland anreisten.',
      ],
      'Die Sicherheitsorgane nahmen danach viele Menschen fest. Annäherung zwischen den Regierungen konnte Erwartungen wecken, die die Führung nicht steuerte.',
    ),
    'erfurt',
  ],
  [
    'zugestaendnisse',
    'Der Grundlagenvertrag von 1972 war ein Kompromiss zwischen Bonn und Ost-Berlin. Beide Seiten mussten von Forderungen abrücken.',
    classify(
      'Kompromiss um den Grundlagenvertrag: Wer kam mit diesem Schritt der anderen Seite entgegen?',
      ['Bundesrepublik', 'DDR'],
      [
        ['Verzicht auf den Anspruch, international allein für alle Deutschen zu sprechen', 0],
        ['Hinnahme, dass beide Staaten Mitglieder der Vereinten Nationen werden', 0],
        ['Verzicht auf Botschaften zwischen beiden Staaten zugunsten ständiger Vertretungen', 1],
        ['Zusagen zu menschlichen Erleichterungen wie zusätzlichen Besuchsmöglichkeiten', 1],
      ],
      'Die Bundesrepublik vermied die völkerrechtliche Anerkennung, die DDR gewann internationales Ansehen als eigener Staat.',
    ),
    'zugestaendnisse',
  ],
  [
    'lage',
    'Artikel 1 des Moskauer Vertrags nennt Frieden und Entspannung als Ziel und bezieht sich auf alle europäischen Staaten. Er leitet die übrigen Bestimmungen ein.',
    source({
      mode: 'evidence',
      question: 'Leitfrage zum Moskauer Vertrag von 1970: Welcher Satz zeigt, dass die Vertragspartner vom bestehenden Zustand in Europa ausgehen?',
      source: original('Bundesrepublik Deutschland und UdSSR', 'Vertrag von Moskau, Artikel 1', 1970, 'Unterzeichnet am 12. August 1970'),
      statement: 'Die Politik knüpft an die Lage an, wie sie 1970 ist, statt eine andere vorauszusetzen.',
      segments: [
        { text: 'Die Bundesrepublik Deutschland und die Union der Sozialistischen Sowjetrepubliken betrachten es als wichtiges Ziel ihrer Politik, den internationalen Frieden aufrechtzuerhalten und die Entspannung zu erreichen.' },
        { text: 'Sie bekunden ihr Bestreben, die Normalisierung der Lage in Europa und die Entwicklung friedlicher Beziehungen zwischen allen europäischen Staaten zu fördern […]' },
        { text: '[…] und gehen dabei von der in diesem Raum bestehenden wirklichen Lage aus.', evidence: true },
      ],
      solution: 'Ausgehen von der bestehenden wirklichen Lage',
      explanation: 'Die Formel steht für den Ansatz, mit den Realitäten zu beginnen, um sie langsam zu verändern.',
    }),
    'lage',
  ],
])

// ---------------------------------------------------------------------------
// A3.20  KSZE und Helsinki-Prozess 1973–1990
// ---------------------------------------------------------------------------
const KSZE = topic('ksze', 'Konferenz über Sicherheit und Zusammenarbeit in Europa', [
  [
    'zeit',
    'Die Konferenz begann 1973, ihre Schlussakte wurde in Helsinki unterzeichnet. Später folgten Treffen, die über die Umsetzung sprachen.',
    timeline({
      mode: 'place',
      question: 'Lege vier Stationen des Helsinki-Prozesses auf den Zeitstrahl.',
      axis: { min: 1970, max: 1993, step: 1, tickStep: 5 },
      events: [
        { label: 'Schlussakte von Helsinki', year: 1975, tolerance: 0 },
        { label: 'Charta 77 in Prag', year: 1977, tolerance: 1 },
        { label: 'Abschluss des Wiener Folgetreffens', year: 1989, tolerance: 0 },
        { label: 'Charta von Paris', year: 1990, tolerance: 0 },
      ],
      solution: '1975, 1977, 1989, 1990',
      explanation: 'Aus einer Konferenz wurde ein Prozess: Folgetreffen hielten die Zusagen auf der Tagesordnung.',
    }),
    'zeit',
  ],
  [
    'prinzipien-quelle',
    'Die Schlussakte von 1975 stellte zehn Prinzipien nebeneinander. Darunter standen die Unverletzlichkeit der Grenzen und die Achtung der Menschenrechte.',
    source({
      mode: 'text',
      question: 'Schlussakte von Helsinki 1975: Welche Sätze sichern vor allem den Bestand der Staaten, welche Rechte der Einzelnen?',
      source: original('Konferenz über Sicherheit und Zusammenarbeit in Europa', 'Schlussakte, Prinzipien III und VII', 1975, 'Unterzeichnet in Helsinki am 1. August 1975'),
      categories: ['Staaten', 'Einzelne'],
      segments: [
        { text: 'Die Teilnehmerstaaten betrachten gegenseitig alle ihre Grenzen sowie die Grenzen aller Staaten in Europa als unverletzlich […]', category: 'Staaten' },
        { text: 'Dementsprechend werden sie sich auch jeglicher Forderung oder Handlung enthalten, sich eines Teiles oder des gesamten Territoriums irgendeines Teilnehmerstaates zu bemächtigen.', category: 'Staaten' },
        { text: 'In diesem Rahmen werden die Teilnehmerstaaten die Freiheit des Individuums anerkennen und achten, sich allein oder in Gemeinschaft mit anderen zu einer Religion oder einer Überzeugung […] zu bekennen und sie auszuüben.', category: 'Einzelne' },
        { text: 'Sie bestätigen das Recht des Individuums, seine Rechte und Pflichten auf diesem Gebiet zu kennen und auszuüben.', category: 'Einzelne' },
      ],
      solution: 'Staaten: Grenzen, keine Gebietsansprüche; Einzelne: Glaubens- und Überzeugungsfreiheit, Recht auf Kenntnis',
      explanation: 'Die Akte verband beides. Die Sowjetunion interessierte besonders die Grenzfrage, die Opposition später die Rechte.',
    }),
    'prinzipien',
  ],
  [
    'nichteinmischung',
    'Ein Prinzip der Schlussakte verbietet die Einmischung in innere Angelegenheiten. Regierungen beriefen sich darauf, wenn Menschenrechtsverletzungen angesprochen wurden.',
    source({
      mode: 'evidence',
      question: 'Leitfrage zur Schlussakte 1975: Ein Staat will Nachfragen anderer Regierungen nach verhafteten Kritikern abweisen. Auf welchen Satz kann er sich berufen?',
      source: original('Konferenz über Sicherheit und Zusammenarbeit in Europa', 'Schlussakte, Prinzipien VI und VII', 1975, 'Unterzeichnet in Helsinki am 1. August 1975'),
      statement: 'Was innerhalb eines Staates geschieht, geht die anderen Teilnehmer nichts an.',
      segments: [
        { text: 'Die Teilnehmerstaaten werden sich […] jeder direkten oder indirekten, individuellen oder kollektiven Einmischung in die inneren oder äußeren Angelegenheiten enthalten, die in die innerstaatliche Zuständigkeit eines anderen Teilnehmerstaates fallen.', evidence: true },
        { text: 'Die Teilnehmerstaaten werden die Menschenrechte und Grundfreiheiten […] für alle ohne Unterschied der Rasse, des Geschlechts, der Sprache oder der Religion achten.' },
        { text: 'Sie werden diese Rechte und Freiheiten in ihren gegenseitigen Beziehungen stets achten und sich einzeln und gemeinsam […] bemühen, die universelle und wirksame Achtung dieser Rechte und Freiheiten zu fördern.' },
      ],
      solution: 'Der Satz zur Nichteinmischung aus Prinzip VI',
      explanation: 'Weil die Akte in Prinzip VII die Achtung der Menschenrechte auch zum Gegenstand der Staatenbeziehungen macht, ließ sich diese Berufung bestreiten.',
    }),
    'spannung',
  ],
  [
    'koerbe',
    'Die Verhandlungen waren in Themenblöcke gegliedert, die man „Körbe“ nannte. Sicherheit, Wirtschaft und menschliche Kontakte standen nebeneinander.',
    match(
      'KSZE-Schlussakte 1975: Ordne jedem Teil seinen Inhalt zu.',
      [
        ['Prinzipienkatalog', 'Grenzen, Gewaltverzicht, Menschenrechte'],
        ['Zweiter Korb', 'Zusammenarbeit in Wirtschaft, Wissenschaft und Umwelt'],
        ['Dritter Korb', 'menschliche Kontakte, Information und Kultur'],
        ['Vertrauensbildende Maßnahmen', 'Ankündigung größerer Manöver'],
      ],
      'Gründung eines gemeinsamen europäischen Heeres',
      'Die Teile wurden als Ganzes ausgehandelt; die Zugeständnisse der einen Seite lagen bei den Interessen der anderen.',
    ),
    'koerbe',
  ],
  [
    'sowjet-interesse',
    'Die Sowjetunion hatte seit den 1950er Jahren eine europäische Sicherheitskonferenz vorgeschlagen. Die Verhandlungen dauerten mehrere Jahre, und auch die USA und Kanada nahmen teil.',
    mc(
      'Warum stimmte die sowjetische Führung 1975 einer Schlussakte zu, die auch Menschenrechte nannte?',
      'Ihr lag an der Bestätigung der Nachkriegsgrenzen, und die Zusagen zu Rechten hielt sie im Innern für beherrschbar.',
      [
        'Ihr lag an westlicher Technik und Krediten, und dafür gab sie den Anspruch auf unverletzliche Grenzen preis.',
        'Ihr lag an einem völkerrechtlichen Friedensvertrag, und die Schlussakte galt nach der Ratifikation als solcher.',
        'Ihr lag an der Auflösung der NATO, die der Westen in der Schlussakte für die nächsten Jahre zusagte.',
      ],
      'Die Führung unterschätzte, dass Bürgerinnen und Bürger sich auf den veröffentlichten Text berufen würden.',
    ),
    'interesse',
  ],
  [
    'charta77',
    'In der Tschechoslowakei entstand 1977 die Charta 77. Sie verlangte, dass der Staat die Rechte achte, die er in Verträgen zugesagt hatte.',
    cause(
      'Helsinki und Opposition: Verbinde jeden Anlass mit der Folge.',
      [
        ['Die Schlussakte wird in Ost-Zeitungen abgedruckt', 'Menschen lernen die Zusagen ihrer Regierungen kennen'],
        ['Bürgerrechtsgruppen sammeln Verstöße gegen die Zusagen', 'Westliche Staaten sprechen sie auf Folgetreffen an'],
        ['Sowjetische Behörden verfolgen Mitglieder der Helsinki-Gruppen', 'Im Westen wächst die Aufmerksamkeit für die Verfolgten'],
        ['Die DDR-Führung unterschreibt Zusagen zu Kontakten', 'Antragsteller berufen sich beim Ausreiseantrag darauf'],
      ],
      'Die Zusagen boten eine Sprache, in der Kritik sich auf die Unterschrift der eigenen Regierung berufen konnte.',
    ),
    'wirkung',
  ],
  [
    'thomas',
    'Der Politikwissenschaftler Daniel C. Thomas veröffentlichte 2001 das Buch „The Helsinki Effect“. Er untersucht, wie internationale Normen innenpolitisches Handeln verändern können.',
    mc(
      'Daniel C. Thomas („The Helsinki Effect“, 2001) argumentiert, die Menschenrechtsnormen der Schlussakte hätten zum Ende der kommunistischen Herrschaft beigetragen. Welcher Befund stützt diese These am unmittelbarsten?',
      'Oppositionsgruppen beriefen sich ausdrücklich auf die Zusagen und fanden dadurch Gehör und Unterstützung im Westen.',
      [
        'Die Wirtschaften im Osten wuchsen in den 1980er Jahren immer langsamer und konnten Versprechen nicht halten.',
        'Die Unterzeichnung der Akte bestätigte der Sowjetunion die Grenzen und ihren Rang als anerkannte Großmacht.',
        'Die östlichen Regierungen druckten die Akte ab, ließen ihre Gesetze zum Umgang mit Kritik aber unverändert.',
      ],
      'Die These ist eine unter mehreren; wirtschaftliche Krise und Gorbatschows Reformen werden ebenfalls als Ursachen genannt.',
    ),
    'thomas',
  ],
  [
    'bindend',
    'Die Schlussakte wurde von 35 Staaten unterzeichnet. Sie wurde nicht von den Parlamenten ratifiziert und ist kein völkerrechtlicher Vertrag.',
    mc(
      'Die Schlussakte von 1975 war politisch, nicht völkerrechtlich bindend. Was folgt daraus für ihre Wirkung?',
      'Verstöße ließen sich nicht einklagen, wohl aber öffentlich anprangern und bei Folgetreffen zur Sprache bringen.',
      [
        'Sie wirkte allein zwischen den Regierungen, weil sich Private auf politische Zusagen nicht berufen durften.',
        'Sie galt wie ein Gesetz, das Gerichte im Osten unmittelbar anwenden und durchsetzen mussten.',
        'Sie war zwar unterschrieben, konnte aber erst nach Zustimmung aller Parlamente Wirkung entfalten.',
      ],
      'Politische Verpflichtungen wirken über Öffentlichkeit, Ansehen und Verhandlungen.',
    ),
    'bindung',
  ],
  [
    'albanien',
    'Fast alle Staaten Europas nahmen an der Konferenz von Helsinki teil, dazu die USA und Kanada. Ein europäischer Staat blieb bewusst fern.',
    map({
      mode: 'select',
      map: 'europa-1956',
      question: 'Welcher europäische Staat nahm 1975 nicht an der Konferenz von Helsinki teil? Tippe ihn auf der Europakarte an.',
      regions: ['albanien', 'jugoslawien', 'rumaenien', 'schweiz', 'irland', 'spanien', 'portugal', 'finnland', 'oesterreich', 'island'],
      targets: ['albanien'],
      solution: 'Albanien',
      explanation: 'Albanien hatte sich von der Sowjetunion abgewandt und lehnte die Entspannung zwischen den Blöcken ab.',
    }),
    'teilnehmer',
  ],
  [
    'menschenrechte-diplomatie',
    'Folgetreffen fanden in Belgrad 1977 bis 1978, in Madrid 1980 bis 1983 und in Wien 1986 bis 1989 statt. Ost und West stritten dort über die Menschenrechte, während viele Regierungen die Entspannung nicht aufgeben wollten.',
    cause(
      'KSZE-Folgetreffen: Verbinde jeden Anlass mit der Folge.',
      [
        ['In Belgrad benennt die US-Delegation Menschenrechtsverletzungen offen', 'Der Osten weist dies als Einmischung zurück, und das Schlussdokument bleibt fast ohne neue Ergebnisse'],
        ['Während des Madrider Treffens verhängt Polens Führung 1981 das Kriegsrecht', 'Die Beratungen werden lange von Vorwürfen überlagert, aber nicht endgültig abgebrochen'],
        ['Unter Gorbatschow ändert die sowjetische Führung ihre Haltung', 'Das Wiener Dokument von 1989 enthält weitergehende Zusagen zu Religion und Ausreise'],
        ['Die Teilnehmer vereinbaren auf den Treffen jeweils weitere Zusammenkünfte', 'Der Gesprächsfaden reißt auch in Krisenzeiten nicht ab'],
      ],
      'Öffentliche Kritik stärkte die Zusagen, konnte aber Ergebnisse verzögern. Über das richtige Vorgehen waren auch die westlichen Staaten nicht immer einig.',
    ),
    'folgen',
  ],
  [
    'ambivalenz',
    'Die KSZE wird oft als Stabilisierung der Blöcke und zugleich als Beginn ihrer Aushöhlung gedeutet. Beide Deutungen stützen sich auf unterschiedliche Befunde.',
    classify(
      'KSZE: Sprich der Befund eher für „Stabilisierung“ oder für „Aushöhlung“ der östlichen Herrschaft?',
      ['Stabilisierung', 'Aushöhlung'],
      [
        ['Die bestehenden Grenzen werden von allen Seiten als unverletzlich bezeichnet', 0],
        ['Die Sowjetunion erlangt internationale Anerkennung ihrer Großmachtrolle', 0],
        ['Menschen stellen Ausreiseanträge und berufen sich auf die Zusagen', 1],
        ['Oppositionsgruppen dokumentieren öffentlich die Verletzung von Rechten', 1],
      ],
      'Die Folgen waren zeitlich gestuft: kurzfristig Stabilität, längerfristig wachsender Rechtfertigungsdruck.',
    ),
    'ambivalenz',
  ],
  [
    'akteure',
    'Nicht nur Regierungen prägten den Prozess. Auch Gruppen ohne Staatsamt, Journalisten und Kirchen spielten eine Rolle, etwa die 1976 gegründete Moskauer Helsinki-Gruppe.',
    multi(
      'Welche Umstände machten die nicht einklagbaren Zusagen von Helsinki für Kritiker im Osten dennoch nutzbar? Wähle alle zutreffenden.',
      ['Die östlichen Zeitungen veröffentlichten den Text der Schlussakte', 'Folgetreffen boten eine Bühne, um Verstöße vorzutragen', 'Westliche Medien und Organisationen berichteten über Verfolgte'],
      ['Bürger konnten Verstöße vor einem KSZE-Gericht einklagen', 'Die östlichen Parlamente machten die Zusagen zu einklagbarem Recht'],
      'Ohne Gericht wirkten die Zusagen über Öffentlichkeit: Wer sich auf sie berief, konnte die eigene Regierung an ihr Wort erinnern.',
    ),
    'akteure',
  ],
  [
    'ausreise',
    'In der DDR stellten in den 1980er Jahren viele Menschen Anträge auf ständige Ausreise. Manche verloren danach Arbeit oder Ausbildungsplatz und beriefen sich auf internationale Zusagen.',
    source({
      mode: 'evidence',
      question: 'Schlussakte 1975, Abschnitt Familienzusammenführung: Ein Antragsteller wird nach seinem Gesuch beruflich herabgestuft. Welchen Satz kann er dagegen anführen?',
      source: original('Konferenz über Sicherheit und Zusammenarbeit in Europa', 'Schlussakte, Zusammenarbeit in humanitären Bereichen, Familienzusammenführung', 1975, 'Unterzeichnet in Helsinki am 1. August 1975'),
      statement: 'Ein Gesuch darf nicht dazu führen, dass die Stellung des Antragstellers verschlechtert wird.',
      segments: [
        { text: 'Die Teilnehmerstaaten werden in positivem und humanitärem Geist Gesuche von Personen behandeln, die mit Angehörigen ihrer Familie zusammengeführt werden möchten […]' },
        { text: 'Sie werden Gesuche in diesem Bereich so zügig wie möglich behandeln.' },
        { text: 'Sie werden, wo notwendig, die im Zusammenhang mit diesen Gesuchen erhobenen Gebühren verringern, um sicherzustellen, daß sie gemäßigt sind.' },
        { text: 'Sie bestätigen, daß die Einreichung eines Gesuchs betreffend Familienzusammenführung zu keiner Veränderung der Rechte und Pflichten des Gesuchstellers oder seiner Familienmitglieder führen wird.', evidence: true },
      ],
      solution: 'Die Einreichung eines Gesuchs verändert die Rechte und Pflichten nicht',
      explanation: 'Der Satz gab Betroffenen ein Argument, aber keinen Weg vor ein Gericht. Er galt für die Familienzusammenführung, nicht für jede Ausreise.',
    }),
    'ausreise',
  ],
  [
    'prozess',
    'Die Unterzeichner nannten das Treffen nicht Ende, sondern Beginn. Folgekonferenzen sollten die Umsetzung besprechen.',
    mc(
      'Warum war es für die Wirkung der KSZE wichtig, dass nach Helsinki Folgetreffen vereinbart wurden?',
      'Die Zusagen kamen wieder auf die Tagesordnung, sodass Verstöße öffentlich vorgehalten werden konnten.',
      [
        'Die Folgetreffen konnten mit Mehrheit Sanktionen gegen Staaten verhängen, die Zusagen gebrochen hatten.',
        'Die Folgetreffen verwandelten die Schlussakte in einen Vertrag, auf den sich Gerichte stützen mussten.',
        'Die Folgetreffen ließen die Menschenrechte ruhen und sicherten so die Verhandlungen über Handel und Manöver.',
      ],
      'Aus einem einmaligen Dokument wurde ein Verfahren mit fortlaufender Kontrolle durch Gespräch.',
    ),
    'verfahren',
  ],
  [
    'wende',
    'Am Ende der 1980er Jahre änderte sich die sowjetische Haltung. Das Wiener Folgetreffen brachte 1989 weitergehende Zusagen.',
    classify(
      'Europa um 1989: Ist der Befund eine Ursache des Umbruchs oder eine Folge davon?',
      ['Ursache', 'Folge'],
      [
        ['Gorbatschows Reformpolitik in der Sowjetunion', 0],
        ['Unterstützung der Opposition durch internationale Normen', 0],
        ['Die Charta von Paris bekennt sich 1990 zu Demokratie und Rechtsstaat', 1],
        ['Ein Ende der Ost-West-Konfrontation wird feierlich erklärt', 1],
      ],
      'Ursachen liegen zeitlich vor dem Umbruch; die Pariser Charta hält sein Ergebnis fest.',
    ),
    'umbruch',
  ],
])

// ---------------------------------------------------------------------------
// A3.21  Friedensbewegungen: Nachrüstung und „Schwerter zu Pflugscharen“
// ---------------------------------------------------------------------------
const FRIEDEN = topic('frieden', 'Friedensbewegung', [
  [
    'doppel-quelle',
    'Im Dezember 1979 fasste die NATO einen Beschluss zu Mittelstreckenwaffen. Er verband Rüstung mit einem Angebot an die Sowjetunion.',
    source({
      mode: 'text',
      question: 'NATO-Kommuniqué von 1979 (LRTNF und TNF meinen Atomwaffen für den Einsatz in Europa): Welche Aussagen betreffen die Stationierung, welche Rüstungskontrolle oder Abbau?',
      source: translated('NATO-Außen- und Verteidigungsminister', 'Kommuniqué vom 12. Dezember 1979 (NATO-Doppelbeschluss), Ziffern 6 und 7', 1979, 'deutsche Fassung im Bulletin der Bundesregierung vom 18. Dezember 1979'),
      categories: ['Stationierung', 'Begrenzung'],
      segments: [
        { text: '[Die Minister kamen überein,] daß die zwei parallelen und sich ergänzenden Ansätze: LRTNF-Modernisierung und -Rüstungskontrolle verfolgt werden.', category: 'Begrenzung' },
        { text: 'Die Minister haben daher beschlossen, das LRTNF-Potential der NATO durch die Dislozierung von amerikanischen bodengestützten Systemen in Europa zu modernisieren.', category: 'Stationierung' },
        { text: 'Diese Systeme umfassen 108 Abschußvorrichtungen für Pershing II […] und 464 bodengestützte Marschflugkörper (GLCM).', category: 'Stationierung' },
        { text: '[Die Minister kamen überein,] daß als integraler Bestandteil der TNF-Modernisierung so bald wie möglich 1 000 amerikanische nukleare Gefechtsköpfe aus Europa abgezogen werden.', category: 'Begrenzung' },
      ],
      solution: 'Stationierung: Modernisierung, neue Systeme; Begrenzung: Rüstungskontrolle, Abzug von Gefechtsköpfen',
      explanation: 'Der Beschluss hieß „Doppelbeschluss“, weil er Stationierung und Verhandlungsangebot zugleich ankündigte.',
    }),
    'doppel',
  ],
  [
    'krefeld',
    'Im November 1980 formulierten Teilnehmer eines Treffens in Krefeld einen Appell gegen die Raketenstationierung. Er fand in der Bundesrepublik sehr viele Unterschriften.',
    source({
      mode: 'text',
      question: 'Krefelder Appell 1980: Welche Teile nennen eine Forderung, welche begründen sie mit einer Gefahr?',
      source: original('Teilnehmer des Krefelder Gesprächs', 'Krefelder Erklärung (Auszug)', 1980, 'Erklärung vom 15./16. November 1980'),
      categories: ['Forderung', 'Gefahr'],
      segments: [
        { text: '[…] Ein selbstmörderischer Rüstungswettlauf könnte nicht im letzten Augenblick gestoppt werden;', category: 'Gefahr' },
        { text: '[…] seine zunehmende Beschleunigung und offenbar konkreter werdende Vorstellungen von der scheinbaren Begrenzbarkeit eines Nuklearkrieges müßten in erster Linie die europäischen Völker einem untragbaren Risiko aussetzen.', category: 'Gefahr' },
        { text: '[Die Teilnehmer appellierten an die Bundesregierung,] die Zustimmung zur Stationierung von Pershing-II-Raketen und Marschflugkörpern in Mitteleuropa zurückzuziehen;', category: 'Forderung' },
        { text: '[Verlangt wird eine Sicherheitspolitik, die] eine Aufrüstung Mitteleuropas zur nuklearen Waffenplattform der USA nicht zulässt', category: 'Forderung' },
      ],
      solution: 'Forderung: Zustimmung zurückziehen, keine Aufrüstung; Gefahr: Wettlauf, Risiko für Europa',
      explanation: 'Der Appell richtete sich nur gegen die Waffen des Westens. Gegner kritisierten, er blende die sowjetischen SS-20-Raketen aus.',
    }),
    'krefeld',
  ],
  [
    'zeit',
    'Zwischen dem Doppelbeschluss und dem Abbau der Raketen lagen mehrere Jahre mit Protesten, Parlamentsentscheidung und Verhandlungen. Der Streit prägte die westdeutsche Innenpolitik.',
    timeline({
      mode: 'place',
      question: 'Lege vier Stationen des Raketenstreits auf den Zeitstrahl.',
      axis: { min: 1977, max: 1990, step: 1, tickStep: 3 },
      events: [
        { label: 'NATO-Doppelbeschluss', year: 1979, tolerance: 0 },
        { label: 'Großdemonstration in Bonn', year: 1981, tolerance: 1 },
        { label: 'Bundestag billigt Stationierung', year: 1983, tolerance: 0 },
        { label: 'INF-Vertrag', year: 1987, tolerance: 0 },
      ],
      solution: '1979, 1981, 1983, 1987',
      explanation: 'Erst der Beschluss, dann die Proteste, die Zustimmung zur Stationierung und vier Jahre später der Abrüstungsvertrag.',
    }),
    'zeit',
  ],
  [
    'kette',
    'Die Verhandlungen über Mittelstreckenwaffen in Genf führten zunächst zu keinem Ergebnis. Später änderte sich die Lage in Moskau.',
    cause(
      'Vom Raketenstreit zum Abbau: Verbinde jeden Anlass mit der Folge.',
      [
        ['Die Sowjetunion stellt neue SS-20-Raketen auf', 'Die NATO beschließt Nachrüstung und Verhandlungsangebot'],
        ['Die Genfer Verhandlungen bleiben bis 1983 ohne Ergebnis', 'Die Stationierung beginnt nach der Zustimmung des Bundestags'],
        ['Gorbatschow übernimmt 1985 die Führung der Sowjetunion', 'Neue Gespräche werden möglich'],
        ['USA und Sowjetunion unterzeichnen 1987 den INF-Vertrag', 'Eine ganze Klasse von Raketen wird abgebaut'],
      ],
      'Ob die Nachrüstung Gorbatschow zum Einlenken brachte oder innere Reformen entscheidend waren, ist umstritten.',
    ),
    'inf',
  ],
  [
    'argumente',
    'Befürworter und Gegner der Nachrüstung stritten über Sicherheit und Frieden. Beide Seiten nahmen für sich in Anspruch, Krieg verhindern zu wollen.',
    classify(
      'Nachrüstungsdebatte Anfang der 1980er Jahre: Ordne jede Begründung den Befürwortern oder den Gegnern zu.',
      ['Befürworter', 'Gegner'],
      [
        ['Ohne Gegengewicht zu den SS-20 könnte Europa erpressbar werden', 0],
        ['Verhandlungsdruck entsteht erst, wenn die Stationierung glaubhaft angekündigt ist', 0],
        ['Neue Raketen verkürzen die Warnzeit und erhöhen das Risiko eines Irrtums', 1],
        ['Ein Atomkrieg in Europa würde gerade die Länder treffen, die sich schützen wollen', 1],
        ['Die Bündnistreue verlangt, gemeinsame Beschlüsse umzusetzen', 0],
      ],
      'Der Streit betraf vor allem die Einschätzung, was Abschreckung sicherer oder unsicherer macht.',
    ),
    'argumente',
  ],
  [
    'vergleich',
    'Friedensgruppen gab es in beiden deutschen Staaten. Sie arbeiteten aber unter sehr verschiedenen Bedingungen.',
    classify(
      'Friedensengagement in den 1980er Jahren: Passt das Merkmal eher zur Bundesrepublik oder zur DDR?',
      ['Bundesrepublik', 'DDR'],
      [
        ['Demonstrationen werden angemeldet und von Parteien und Verbänden mitgetragen', 0],
        ['Gegner der Nachrüstung können bei Wahlen Stimmen gewinnen', 0],
        ['Gruppen treffen sich oft unter dem Dach der Kirchen', 1],
        ['Das Tragen eines Aufnähers kann Ärger mit Schule, Betrieb oder Polizei bringen', 1],
      ],
      'In der Bundesrepublik war Protest Teil der Öffentlichkeit, in der DDR galt eine unabhängige Friedensbewegung als Gefahr.',
    ),
    'vergleich',
  ],
  [
    'berliner-appell',
    'Anfang 1982 verfassten der Pfarrer Rainer Eppelmann und der Regimekritiker Robert Havemann in Ost-Berlin einen Aufruf. Die Behörden nahmen Eppelmann daraufhin vorübergehend fest.',
    mc(
      'Warum war der „Berliner Appell“ von 1982 aus Sicht der SED-Führung bedrohlicher als ein Protest nur gegen die NATO-Raketen?',
      'Er richtete sich auch gegen die Rüstung im Osten und bestritt der Partei die alleinige Sprache des Friedens.',
      [
        'Er verlangte den Austritt der DDR aus dem Warschauer Pakt und den sofortigen Beitritt zur Bundesrepublik.',
        'Er übernahm die Forderungen der NATO und verteidigte damit die Stationierung neuer Raketen im Westen.',
        'Er wandte sich nur an die Regierung in Bonn und stellte dort die Legitimität der DDR grundsätzlich in Frage.',
      ],
      'Unabhängige Gruppen stellten die offizielle Friedenspolitik mit deren eigenen Begriffen in Frage.',
    ),
    'berliner-appell',
  ],
  [
    'sed-reaktion',
    'Die kirchliche Aktion „Schwerter zu Pflugscharen“ verwendete ein Zeichen, das auch auf Aufnähern getragen wurde. Das Motiv zeigt eine Skulptur, die die Sowjetunion den Vereinten Nationen geschenkt hatte.',
    mc(
      'Warum war der Aufnäher „Schwerter zu Pflugscharen“ für die SED-Führung schwer zu bekämpfen und doch unerwünscht?',
      'Er nutzte ein biblisches und sowjetisches Motiv, stellte aber die eigene Aufrüstung der DDR mit in Frage.',
      [
        'Er warb offen für die NATO, verwendete dafür aber ein Zeichen, das auch die Freie Deutsche Jugend trug.',
        'Er war staatlich genehmigt, wurde aber von den Kirchen als Vereinnahmung durch die Partei zurückgewiesen.',
        'Er richtete sich allein gegen westliche Raketen, störte aber die Gespräche der SED mit der Bundesrepublik.',
      ],
      'Die Behörden gingen mit Aufforderungen zum Entfernen, Kontrollen und Nachteilen in Schule und Ausbildung gegen die Träger vor.',
    ),
    'schwerter',
  ],
  [
    'offiziell',
    'Die SED rief selbst zum Einsatz für den Frieden auf und organisierte Kundgebungen. Sie unterschied zwischen dem eigenen und dem unabhängigen Engagement.',
    mc(
      'Worin unterschied sich die staatlich gelenkte Friedensarbeit in der DDR von den unabhängigen Gruppen?',
      'Sie richtete die Forderung nach Abrüstung an den Westen und rechtfertigte die Rüstung des Ostens.',
      [
        'Sie forderte Abrüstung in Ost und West gleichermaßen und stritt darüber öffentlich mit der Parteiführung.',
        'Sie wurde von den Kirchen getragen und von der Partei geduldet, blieb aber ohne eigene Kundgebungen.',
        'Sie lehnte jede Rüstung ab, auch die der Nationalen Volksarmee, und warb gegen den Wehrunterricht.',
      ],
      'Friedensrhetorik diente so der Staatsräson; unabhängige Forderungen galten als Opposition.',
    ),
    'offiziell',
  ],
  [
    'stasi',
    'Nach 1990 wurden Akten der DDR zugänglich. Sie zeigen Versuche von SED und MfS, westliche Friedensgruppen zu beeinflussen.',
    mc(
      'Akten belegen Einflussversuche von SED und MfS auf Teile der westdeutschen Friedensbewegung. Welches Urteil ist damit gedeckt?',
      'Die Versuche sind belegt; ob sie wirkten, muss für einzelne Gruppen gezeigt werden und erklärt nicht die ganze Bewegung.',
      [
        'Die Versuche sind belegt; damit steht fest, dass die Ziele der Bewegung im Wesentlichen in Ost-Berlin entstanden.',
        'Die Versuche sind belegt; weil die Bewegung so groß und vielfältig war, können sie auf keine Gruppe eine Wirkung gehabt haben.',
        'Die Versuche bleiben unbelegbar; Akten eines Geheimdienstes übertreiben eigene Erfolge und sind daher unbrauchbar.',
      ],
      'Ein Befund über Absichten ist noch kein Befund über Wirkungen. Akten eines Geheimdienstes müssen quellenkritisch gelesen werden.',
    ),
    'einfluss',
  ],
  [
    'dienst',
    'Beide deutsche Staaten hatten eine Wehrpflicht für Männer. Die DDR führte 1964 nach Protesten einen Dienst als „Bausoldat“ ein.',
    classify(
      'Waffendienst aus Gewissensgründen ablehnen (1964 bis 1989): Trifft der Befund auf die Bundesrepublik oder auf die DDR zu?',
      ['Bundesrepublik', 'DDR'],
      [
        ['Die Verfassung nennt die Ablehnung des Kriegsdienstes mit der Waffe als Grundrecht', 0],
        ['Anerkannte Verweigerer leisten ihren Dienst außerhalb der Armee, etwa in der Pflege', 0],
        ['Wer keine Waffe tragen will, bleibt dennoch Angehöriger der Armee', 1],
        ['Waffenlos Dienende werden unter anderem zu Bauarbeiten an militärischen Anlagen eingesetzt', 1],
      ],
      'Im einen Staat stand ein ziviler Ersatzdienst offen, im anderen nur ein waffenloser Dienst in Uniform. Wer jeden Dienst verweigerte, riskierte in beiden Staaten eine Strafe.',
    ),
    'bausoldaten',
  ],
  [
    'initiativen',
    'Protest nahm unterschiedliche Formen an. Manche Aktionen waren kirchlich, andere überparteilich, in der DDR oft ohne Genehmigung.',
    match(
      'Friedensengagement um 1981 bis 1983: Ordne jeder Initiative ihr Kennzeichen zu.',
      [
        ['Friedensdekade', 'kirchliche Gebets- und Gesprächstage in beiden deutschen Staaten'],
        ['Frauen für den Frieden (DDR)', 'Protest gegen die Einbeziehung von Frauen in die Wehrpflicht'],
        ['Menschenkette 1983', 'Massenprotest entlang einer Strecke in Süddeutschland'],
        ['Krefelder Appell', 'Unterschriftensammlung gegen neue westliche Raketen'],
      ],
      'Verhandlungen über den Abbau aller Mittelstreckenraketen',
      'Die Formen reichten von Gebeten und Eingaben bis zu Massenprotesten. Über den Abbau verhandelten nicht Initiativen, sondern die USA und die Sowjetunion.',
    ),
    'initiativen',
  ],
  [
    'gg-quelle',
    'Das Grundgesetz regelt die Gewissensfreiheit in Artikel 4. Als die Wehrverfassung ergänzt wurde, kam 1968 Artikel 12a hinzu.',
    source({
      mode: 'text',
      question: 'Grundgesetz, Artikel 4 und Artikel 12a: Welche Sätze schützen den Verweigerer, welche erlauben dem Staat, Männer zu einem Dienst zu verpflichten?',
      source: original('Gesetzgeber der Bundesrepublik Deutschland', 'Grundgesetz, Artikel 4 Absatz 3 und Artikel 12a Absätze 1 und 2', 1968, 'Fassung mit Artikel 12a seit 1968'),
      categories: ['Schutz', 'Dienstpflicht'],
      segments: [
        { text: 'Niemand darf gegen sein Gewissen zum Kriegsdienst mit der Waffe gezwungen werden.', category: 'Schutz' },
        { text: 'Männer können vom vollendeten achtzehnten Lebensjahr an zum Dienst in den Streitkräften, im Bundesgrenzschutz oder in einem Zivilschutzverband verpflichtet werden.', category: 'Dienstpflicht' },
        { text: 'Wer aus Gewissensgründen den Kriegsdienst mit der Waffe verweigert, kann zu einem Ersatzdienst verpflichtet werden.', category: 'Dienstpflicht' },
        { text: 'Die Dauer des Ersatzdienstes darf die Dauer des Wehrdienstes nicht übersteigen.', category: 'Schutz' },
      ],
      solution: 'Schutz: kein Waffendienst gegen das Gewissen, Höchstdauer; Dienstpflicht: Wehrdienst und Ersatzdienst',
      explanation: 'Das Grundrecht befreit vom Dienst mit der Waffe, nicht von jeder Dienstpflicht.',
    }),
    'gewissen',
  ],
  [
    'wirkung',
    'Die Protestbewegung konnte die Stationierung nicht verhindern. Ob sie dennoch Wirkungen hatte, ist eine Frage des Maßstabs.',
    classify(
      'Friedensbewegung der 1980er Jahre: Stützt der Befund eher „Ziel verfehlt“ oder „dennoch Wirkung“?',
      ['Ziel verfehlt', 'dennoch Wirkung'],
      [
        ['Die Raketen werden ab Ende 1983 stationiert', 0],
        ['Der Bundestag billigt die Stationierung mit Mehrheit', 0],
        ['Sicherheitsfragen werden breit öffentlich diskutiert', 1],
        ['Aus DDR-Gruppen gehen Menschen in die Opposition von 1989 hervor', 1],
      ],
      'Das unmittelbare Ziel wurde verfehlt; langfristige Wirkungen auf Politik und Gesellschaft sind möglich und zu belegen.',
    ),
    'bilanz',
  ],
  [
    'spd-wende',
    'Kanzler Helmut Schmidt hatte 1977 vor einer Lücke bei den Mittelstreckenwaffen gewarnt. 1983 lehnte ein Parteitag der SPD die Stationierung mit großer Mehrheit ab.',
    mc(
      'Die SPD trug 1979 unter Schmidt den Doppelbeschluss mit und lehnte 1983 in der Opposition die Stationierung ab. Welche Erklärung ist am besten begründet?',
      'Der Widerstand in Partei und Gesellschaft war gewachsen, und nach dem Regierungsverlust entfiel die Rücksicht auf den eigenen Kanzler.',
      [
        'Die Sowjetunion hatte bis 1983 ihre SS-20-Raketen vollständig abgebaut, sodass die ursprüngliche Begründung des Beschlusses entfallen war.',
        'Die USA hatten den Beschluss 1982 zurückgezogen, weshalb die SPD nur noch der neuen Lage in Washington folgte.',
        'Die SPD hatte den Doppelbeschluss 1979 abgelehnt und setzte 1983 lediglich ihre frühere Haltung fort.',
      ],
      'Der Konflikt zwischen Schmidt und großen Teilen seiner Partei schwelte schon vor 1982. Die neue Regierung unter Helmut Kohl setzte die Stationierung durch.',
    ),
    'regierung',
  ],
])

// ---------------------------------------------------------------------------
// A3.22  Zwei-plus-Vier und die Ordnung von 1990
// ---------------------------------------------------------------------------
const EINHEIT = topic('einheit', 'Zwei-plus-Vier-Vertrag', [
  [
    'zeit',
    'Zwischen dem Fall der Mauer und dem Inkrafttreten des Vertrags über die äußeren Fragen der Einheit lagen nur gut 16 Monate. In dieser Zeit fielen viele Entscheidungen.',
    timeline({
      mode: 'place',
      question: 'Lege vier Ereignisse von 1989 bis 1991 auf den Zeitstrahl.',
      axis: { unit: 'date', min: '1989-09-01', max: '1991-05-31', step: 'month' },
      events: [
        { label: 'Öffnung der Berliner Mauer', date: '1989-11-09', tolerance: 0 },
        { label: 'Wirtschafts- und Währungsunion', date: '1990-07-01', tolerance: 1 },
        { label: 'Unterzeichnung in Moskau', date: '1990-09-12', tolerance: 1 },
        { label: 'Inkrafttreten des Vertrags', date: '1991-03-15', tolerance: 2 },
      ],
      solution: 'November 1989, Juli 1990, September 1990, März 1991',
      explanation: 'Die Einheit selbst kam am 3. Oktober 1990; der Vertrag trat erst nach der Ratifikation in Kraft.',
    }),
    'zeit',
  ],
  [
    'vertrag-quelle',
    'Der Vertrag vom September 1990 regelte außenpolitische Folgen der Einheit. Er gab dem vereinten Deutschland Rechte und verlangte Beschränkungen.',
    source({
      mode: 'text',
      question: 'Zwei-plus-Vier-Vertrag 1990: Welche Bestimmungen geben Deutschland Handlungsfreiheit zurück, welche legen ihm Beschränkungen auf?',
      source: original('Die beiden deutschen Staaten und die Vier Mächte', 'Vertrag über die abschließende Regelung in bezug auf Deutschland, Artikel 3, 5, 6 und 7', 1990, 'Unterzeichnet in Moskau am 12. September 1990'),
      categories: ['Freiheit', 'Beschränkung'],
      segments: [
        { text: 'Die Regierungen der Bundesrepublik Deutschland und der Deutschen Demokratischen Republik bekräftigen ihren Verzicht auf Herstellung und Besitz von und auf Verfügungsgewalt über atomare, biologische und chemische Waffen.', category: 'Beschränkung' },
        { text: 'Ausländische Streitkräfte und Atomwaffen oder deren Träger werden in diesem Teil Deutschlands weder stationiert noch dorthin verlegt.', category: 'Beschränkung' },
        { text: 'Das Recht des vereinten Deutschland, Bündnissen mit allen sich daraus ergebenden Rechten und Pflichten anzugehören, wird von diesem Vertrag nicht berührt.', category: 'Freiheit' },
        { text: 'Das vereinte Deutschland hat demgemäß volle Souveränität über seine inneren und äußeren Angelegenheiten.', category: 'Freiheit' },
      ],
      solution: 'Freiheit: Bündnisrecht, volle Souveränität; Beschränkung: Waffenverzicht, Beschränkungen im Osten',
      explanation: '„In diesem Teil Deutschlands“ meint das Gebiet der früheren DDR und Berlin nach dem Abzug der sowjetischen Truppen.',
    }),
    'vertrag',
  ],
  [
    'grenze-quelle',
    'Die polnische Westgrenze war eine Kernfrage. Artikel 1 des Vertrags beschreibt, welche Grenzen das vereinte Deutschland haben wird.',
    source({
      mode: 'evidence',
      question: 'Artikel 1 des Zwei-plus-Vier-Vertrags: Welcher Satz verpflichtet Deutschland dazu, die Grenze mit Polen noch gesondert zu bestätigen?',
      source: original('Die beiden deutschen Staaten und die Vier Mächte', 'Vertrag über die abschließende Regelung in bezug auf Deutschland, Artikel 1', 1990, 'Unterzeichnet in Moskau am 12. September 1990'),
      statement: 'Die deutsch-polnische Grenze wird zusätzlich in einem eigenen völkerrechtlichen Vertrag bestätigt.',
      segments: [
        { text: 'Das vereinte Deutschland wird die Gebiete der Bundesrepublik Deutschland, der Deutschen Demokratischen Republik und ganz Berlins umfassen.' },
        { text: 'Seine Außengrenzen werden die Grenzen der Bundesrepublik Deutschland und der Deutschen Demokratischen Republik sein und werden am Tage des Inkrafttretens dieses Vertrags endgültig sein.' },
        { text: 'Das vereinte Deutschland und die Republik Polen bestätigen die zwischen ihnen bestehende Grenze in einem völkerrechtlich verbindlichen Vertrag.', evidence: true },
        { text: 'Das vereinte Deutschland hat keinerlei Gebietsansprüche gegen andere Staaten und wird solche auch nicht in Zukunft erheben.' },
      ],
      solution: 'Bestätigung in einem völkerrechtlich verbindlichen Vertrag',
      explanation: 'Dieser Vertrag mit Polen wurde im November 1990 unterzeichnet.',
    }),
    'grenze',
  ],
  [
    'format',
    'Die Gespräche von 1990 hießen „Zwei-plus-Vier“ und nicht „Vier-plus-Zwei“. Die Reihenfolge wurde bewusst gewählt.',
    mc(
      'Was drückte die Bezeichnung „Zwei-plus-Vier“ für die Gespräche von 1990 über die äußeren Fragen der deutschen Einheit aus?',
      'Die beiden deutschen Staaten verhandelten als Partner mit und waren nicht bloß Gegenstand einer Entscheidung.',
      [
        'Die Vier Mächte entschieden zuerst unter sich und legten den deutschen Staaten das Ergebnis zur Zustimmung vor.',
        'Die beiden deutschen Staaten regelten die äußeren Fragen allein, die Vier Mächte nahmen sie nur zur Kenntnis.',
        'Die Gespräche waren die Vorstufe zu einem Friedensvertrag, den anschließend alle Kriegsgegner schließen sollten.',
      ],
      'Damit unterschied sich das Verfahren von der Potsdamer Konferenz 1945, bei der Deutsche nicht beteiligt waren.',
    ),
    'format',
  ],
  [
    'interessen',
    'Die beteiligten Staaten und Nachbarn hatten eigene Anliegen. Die Einheit musste in Bündnisse und Verträge passen.',
    match(
      'Verhandlungen 1990: Ordne jedem Staat sein vorrangiges Anliegen zu.',
      [
        ['Polen', 'rechtsverbindliche Sicherung der Westgrenze'],
        ['USA', 'Verbleib des vereinten Deutschland in der NATO'],
        ['Sowjetunion', 'Sicherheitsgarantien, Truppenabzug mit Übergangsfrist und Wirtschaftshilfe'],
        ['Frankreich', 'Einbindung Deutschlands in eine vertiefte europäische Integration'],
      ],
      'Wiederherstellung der Grenzen von 1937',
      'Jede Lösung musste mehrere Anliegen gleichzeitig bedienen. Gebietsansprüche wurden ausdrücklich ausgeschlossen.',
    ),
    'interessen',
  ],
  [
    'polen',
    'Polen war nicht Vertragspartei, seine Westgrenze aber Gegenstand. Beim Außenministertreffen in Paris im Juli 1990 nahm Polen an den Beratungen über die Grenze teil.',
    mc(
      'Warum beteiligte man Polen 1990 an den Beratungen zur Grenzfrage, obwohl es nicht zu den „Zwei“ oder „Vier“ gehörte?',
      'Über seine Westgrenze sollte nicht ohne Polen befunden werden, auch mit Blick auf frühere Entscheidungen über Polens Kopf hinweg.',
      [
        'Polen gehörte zu den vier Siegermächten, die Vorbehaltsrechte für Deutschland als Ganzes besaßen und deshalb mitentscheiden mussten.',
        'Polen sollte mit dem Zwei-plus-Vier-Vertrag selbst Vertragspartei werden und so den Grenzvertrag überflüssig machen.',
        'Die Sowjetunion verlangte Polens Teilnahme, weil die DDR in den Gesprächen nicht mehr eigenständig vertreten war.',
      ],
      'Die Bestätigung der Grenze folgte im November 1990 in einem eigenen deutsch-polnischen Vertrag.',
    ),
    'polen',
  ],
  [
    'nato-debatte',
    'Ob Moskau 1990 zugesichert wurde, die NATO werde sich nicht nach Osten ausdehnen, ist umstritten. Mary E. Sarotte hat dazu 2021 das Buch „Not One Inch“ veröffentlicht.',
    classify(
      'Debatte über die NATO-Erweiterung: Stammt der Befund aus mündlichen Gesprächen oder aus dem unterzeichneten Vertragstext von 1990?',
      ['Gespräche', 'Vertragstext'],
      [
        ['US-Außenminister Baker stellte im Februar 1990 gegenüber Gorbatschow eine Nichtausdehnung in Aussicht', 0],
        ['Westliche Politiker sagten Rücksicht auf sowjetische Sicherheitsinteressen zu', 0],
        ['Das vereinte Deutschland darf Bündnissen mit allen Rechten und Pflichten angehören', 1],
        ['Ausländische Truppen und Atomwaffen werden im Gebiet der früheren DDR nicht stationiert', 1],
      ],
      'Mündliche Äußerungen und ein unterschriebener Vertragstext haben unterschiedliches Gewicht. Der Vertragstext regelt nur Deutschland, über die künftige Mitgliedschaft anderer Staaten sagt er nichts.',
    ),
    'nato',
  ],
  [
    'nato-urteil',
    'Für die Beurteilung der NATO-Frage ist zu unterscheiden zwischen dem, was in Gesprächen gesagt, und dem, was vertraglich vereinbart wurde. Beides wird in der Debatte oft vermischt.',
    mc(
      'Jemand sagt: „Der Zwei-plus-Vier-Vertrag verbietet der NATO, neue Mitglieder östlich Deutschlands aufzunehmen.“ Welche Antwort trifft zu?',
      'Eine solche Regel steht nicht im Vertrag; strittig ist, welches Gewicht mündliche Äußerungen von 1990 haben.',
      [
        'Eine solche Regel folgt aus dem Bündnisartikel, der jeden weiteren Beitritt zur NATO ausdrücklich ausschließt.',
        'Eine solche Regel steht nicht im Vertrag; deshalb sind die Gespräche von 1990 für die Debatte ohne Belang.',
        'Eine solche Regel folgt aus dem Truppenverbot für Ostdeutschland, das für alle östlicheren Staaten mitgilt.',
      ],
      'Der Vertrag regelt das Bündnisrecht Deutschlands und Beschränkungen in Ostdeutschland, nicht die künftige Mitgliedschaft anderer Staaten.',
    ),
    'nato',
  ],
  [
    'ketten',
    'Die Einheit war nicht nur eine innerdeutsche Frage. Jede Entscheidung schuf die Grundlage für die nächste.',
    cause(
      'Weg zur Einheit: Verbinde jeden Anlass mit der Folge.',
      [
        ['Die Volkskammerwahl im März 1990 ergibt eine Mehrheit für rasche Einheit', 'Die neue DDR-Regierung verhandelt über die Einheit'],
        ['Kohl und Gorbatschow verständigen sich im Juli 1990 bei Gesprächen in Moskau und im Kaukasus', 'Die Sowjetunion akzeptiert die NATO-Mitgliedschaft des vereinten Deutschland'],
        ['Die Vier Mächte beenden im Vertrag ihre Rechte', 'Deutschland erlangt volle Souveränität'],
        ['Deutschland sagt die Verkleinerung seiner Streitkräfte zu', 'Nachbarstaaten und Sowjetunion erhalten Sicherheit vor einer übermächtigen Armee'],
      ],
      'Innen- und Außenpolitik griffen ineinander.',
    ),
    'weg',
  ],
  [
    'pflichten',
    'Der Vertrag verlangte vom vereinten Deutschland mehrere Zusagen und Beschränkungen. Sie betrafen vor allem Sicherheit und Grenzen.',
    multi(
      'Wozu verpflichtete sich Deutschland im Zusammenhang mit dem Vertrag von 1990? Wähle alle zutreffenden.',
      ['auf atomare, biologische und chemische Waffen zu verzichten', 'die Streitkräfte zahlenmäßig zu begrenzen', 'keine Gebietsansprüche gegen andere Staaten zu erheben'],
      ['aus der NATO auszuscheiden und zwischen den Blöcken neutral zu bleiben', 'alle verbündeten Truppen aus Westdeutschland abziehen zu lassen'],
      'Diese Zusagen sollten das Vertrauen der Nachbarn in ein größeres Deutschland sichern. Abzuziehen waren die sowjetischen Truppen.',
    ),
    'pflichten',
  ],
  [
    'london',
    'Im Juli 1990 trafen sich die Staats- und Regierungschefs der NATO in London, während über die deutsche Einheit noch verhandelt wurde. Sie beschlossen eine Erklärung an die Staaten des Warschauer Pakts.',
    source({
      mode: 'text',
      question: 'Londoner Erklärung der NATO von 1990: Welche Sätze sind ein Angebot an die früheren Gegner, welche halten am Bündnis und seiner Verteidigung fest?',
      source: translated('Staats- und Regierungschefs der NATO', 'Londoner Erklärung vom 6. Juli 1990', 1990, 'eigene Übersetzung aus dem Englischen'),
      categories: ['Angebot', 'Festhalten'],
      segments: [
        { text: 'Die atlantische Gemeinschaft muss auf die Staaten des Ostens zugehen, die im Kalten Krieg unsere Gegner waren, und ihnen die Hand zur Freundschaft reichen.', category: 'Angebot' },
        { text: 'Wir werden ein Verteidigungsbündnis bleiben und weiterhin das gesamte Gebiet aller unserer Mitglieder verteidigen.', category: 'Festhalten' },
        { text: '[Die NATO-Staaten schlagen den Staaten des Warschauer Pakts eine gemeinsame Erklärung vor,] in der wir feierlich feststellen, dass wir keine Gegner mehr sind […]', category: 'Angebot' },
        { text: 'Die NATO muss eine Einrichtung werden, in der Europäer, Kanadier und Amerikaner nicht nur für die gemeinsame Verteidigung zusammenarbeiten […]', category: 'Festhalten' },
      ],
      solution: 'Angebot: Hand zur Freundschaft, keine Gegner mehr; Festhalten: Verteidigungsbündnis, gemeinsame Verteidigung',
      explanation: 'Das Bündnis suchte der Sowjetunion den Verbleib Deutschlands in der NATO annehmbar zu machen, ohne sich selbst aufzulösen.',
    }),
    'london',
  ],
  [
    'debatte',
    'Nach 1990 wurde darüber gestritten, ob die Regelung von 1990 eine stabile europäische Friedensordnung schuf. Die Bewertung hängt auch von späteren Ereignissen ab.',
    classify(
      'Die Ordnung von 1990 im Rückblick: Nennt die Aussage eine vertraglich gelöste Frage oder eine offen gebliebene?',
      ['gelöst', 'offen'],
      [
        ['Die Außengrenzen des vereinten Deutschland werden als endgültig bestätigt', 0],
        ['Der Abzug der sowjetischen Streitkräfte aus Ostdeutschland wird befristet vereinbart', 0],
        ['Die Rolle Russlands in einer künftigen europäischen Sicherheitsordnung', 1],
        ['Die Bedeutung von Äußerungen über die NATO, die nicht in den Vertrag eingingen', 1],
      ],
      'Eine Ordnung kann wichtige Fragen lösen und dennoch andere offenlassen.',
    ),
    'ordnung',
  ],
  [
    'kaukasus',
    'Im Juli 1990 sprachen Helmut Kohl und Michail Gorbatschow zuerst in Moskau und dann im Kaukasus. Danach gaben sie die Ergebnisse gemeinsam bekannt.',
    classify(
      'Verständigung vom Juli 1990: Ist es vor allem eine Zusage der sowjetischen oder der deutschen Seite?',
      ['UdSSR', 'Deutschland'],
      [
        ['Das vereinte Deutschland kann selbst entscheiden, welchem Bündnis es angehört', 0],
        ['Die in der DDR stationierten Truppen werden innerhalb weniger Jahre abgezogen', 0],
        ['Die eigenen Streitkräfte werden auf 370 000 Personen begrenzt', 1],
        ['Solange der Abzug läuft, werden keine NATO-Verbände in das Gebiet der DDR verlegt', 1],
      ],
      'Die sowjetische Zustimmung zur NATO-Mitgliedschaft wurde durch Beschränkungen und wirtschaftliche Hilfe abgesichert.',
    ),
    'kaukasus',
  ],
  [
    'ratifikation',
    'Ein unterzeichneter Vertrag wirkt meist erst, wenn die Staaten ihn nach ihren Regeln bestätigen. Man nennt dieses Verfahren Ratifikation.',
    mc(
      'Der Zwei-plus-Vier-Vertrag wurde im September 1990 unterzeichnet, trat aber erst im März 1991 in Kraft, obwohl die Einheit schon im Oktober 1990 vollzogen war. Wie erklärt sich das?',
      'Die Ratifikation stand noch aus, zuletzt in der Sowjetunion; die Rechte der Vier Mächte wurden bis dahin ausgesetzt.',
      [
        'Der Beitritt der DDR galt bis zum Inkrafttreten nur vorläufig und wurde 1991 von den Parlamenten erneut beschlossen.',
        'Die Vier Mächte verhandelten den Vertrag im Winter neu, weil Polen zusätzliche Garantien für die Grenze verlangte.',
        'Der Vertrag konnte erst in Kraft treten, nachdem die Deutschen ihn in einer Volksabstimmung angenommen hatten.',
      ],
      'Die Aussetzung erlaubte die Einheit, bevor der Vertrag in Kraft war.',
    ),
    'ratifikation',
  ],
  [
    'innen-aussen',
    'Die Einheit verlangte Entscheidungen im Innern und Verträge mit anderen Staaten. Beides lief 1990 nebeneinander.',
    classify(
      'Schritte zur Einheit 1990: Regelt der Schritt vor allem das Verhältnis der Deutschen untereinander oder die Beziehungen zum Ausland?',
      ['innerdeutsch', 'Ausland'],
      [
        ['Vertrag über die Wirtschafts-, Währungs- und Sozialunion', 0],
        ['Beschluss der Volkskammer über den Beitritt', 0],
        ['Grenzvertrag zwischen Deutschland und Polen', 1],
        ['Abkommen über den Abzug der sowjetischen Truppen', 1],
      ],
      'Ohne die Zustimmung der Nachbarn und der Vier Mächte wäre die innerdeutsche Einigung kaum möglich gewesen.',
    ),
    'innen-aussen',
  ],
])

// ---------------------------------------------------------------------------
// A3.23  Konflikte heute: Staaten, Organisationen, Privatleute
// ---------------------------------------------------------------------------
const KONFLIKTE = topic('konflikte', 'Konfliktlösung', [
  [
    'zeit',
    'Konfliktbearbeitung wurde seit den 1990er Jahren durch neue Abkommen und Einrichtungen ergänzt. Sie reichen von Waffenverboten bis zu Gerichten.',
    timeline({
      mode: 'place',
      question: 'Lege vier Beispiele für Friedens- und Rechtsvereinbarungen auf den Zeitstrahl.',
      axis: { min: 1988, max: 2008, step: 1, tickStep: 5 },
      events: [
        { label: 'Friedensabkommen für Mosambik', year: 1992, tolerance: 1 },
        { label: 'Abkommen von Dayton für Bosnien', year: 1995, tolerance: 1 },
        { label: 'Verbot von Antipersonenminen', year: 1997, tolerance: 1 },
        { label: 'Internationaler Strafgerichtshof', year: 2002, tolerance: 1 },
      ],
      solution: '1992, 1995, 1997, 2002',
      explanation: 'Der Gerichtshof beruht auf dem 1998 beschlossenen Statut von Rom, das 2002 in Kraft trat.',
    }),
    'zeit',
  ],
  [
    'charta-quelle',
    'Die Charta der Vereinten Nationen schützt die inneren Angelegenheiten der Staaten. Sie erlaubt zugleich, nichtstaatliche Organisationen anzuhören.',
    source({
      mode: 'text',
      question: 'Charta der Vereinten Nationen, Artikel 2 Nummer 7 und Artikel 71: Welche Sätze begrenzen das Eingreifen, welche öffnen für nichtstaatliche Stimmen?',
      source: translated('Vereinte Nationen', 'Charta der Vereinten Nationen, Artikel 2 (7) und 71', 1945, 'deutsche Fassung der UN-Informationsstelle'),
      categories: ['Grenze des Eingreifens', 'Beteiligung'],
      segments: [
        { text: 'Aus dieser Charta kann eine Befugnis der Vereinten Nationen zum Eingreifen in Angelegenheiten, die ihrem Wesen nach zur inneren Zuständigkeit eines Staates gehören, […] nicht abgeleitet werden […]', category: 'Grenze des Eingreifens' },
        { text: '[…] die Anwendung von Zwangsmaßnahmen nach Kapitel VII wird durch diesen Grundsatz nicht berührt.', category: 'Grenze des Eingreifens' },
        { text: 'Der Wirtschafts- und Sozialrat kann geeignete Abmachungen zwecks Konsultation mit nichtstaatlichen Organisationen treffen, die sich mit Angelegenheiten seiner Zuständigkeit befassen.', category: 'Beteiligung' },
        { text: 'Solche Abmachungen können mit internationalen Organisationen und, soweit angebracht, nach Konsultation des betreffenden Mitglieds der Vereinten Nationen auch mit nationalen Organisationen getroffen werden.', category: 'Beteiligung' },
      ],
      solution: 'Grenze: innere Angelegenheiten, Ausnahme Kapitel VII; Beteiligung: Konsultation von Organisationen',
      explanation: 'Die Spannung zwischen Souveränität und Schutz von Menschen prägt viele Konflikte bis heute.',
    }),
    'charta',
  ],
  [
    'rom-quelle',
    'Das Statut von Rom errichtete 1998 einen ständigen Internationalen Strafgerichtshof. Es richtet sich gegen einzelne Personen, nicht gegen Staaten.',
    source({
      mode: 'evidence',
      question: 'Statut von Rom, Artikel 1: Welcher Satz zeigt, dass der Gerichtshof nationale Gerichte nicht ersetzen soll?',
      source: translated('Staatenkonferenz von Rom', 'Römisches Statut des Internationalen Strafgerichtshofs, Artikel 1', 1998, 'amtliche deutsche Übersetzung, Bundestagsdrucksache 14/2682'),
      statement: 'Der Gerichtshof ergänzt die Strafgerichtsbarkeit der Staaten und tritt nicht an ihre Stelle.',
      segments: [
        { text: 'Hiermit wird der Internationale Strafgerichtshof („Gerichtshof“) errichtet.' },
        { text: 'Der Gerichtshof ist eine ständige Einrichtung und ist befugt, seine Gerichtsbarkeit über Personen wegen der in diesem Statut genannten schwersten Verbrechen von internationalem Belang auszuüben […]' },
        { text: '[…] er ergänzt die innerstaatliche Strafgerichtsbarkeit.', evidence: true },
        { text: 'Die Zuständigkeit und die Arbeitsweise des Gerichtshofs werden durch dieses Statut geregelt.' },
      ],
      solution: 'Ergänzung der innerstaatlichen Strafgerichtsbarkeit',
      explanation: 'Dieser Grundsatz heißt Komplementarität: Der Gerichtshof handelt vor allem, wenn Staaten nicht willens oder nicht in der Lage sind.',
    }),
    'rom',
  ],
  [
    'mosambik-weg',
    'Der Bürgerkrieg in Mosambik zwischen der FRELIMO-Regierung und der Rebellenbewegung RENAMO dauerte seit den späten 1970er Jahren. RENAMO war zeitweise von Südafrika unterstützt worden.',
    cause(
      'Friedensprozess in Mosambik um 1992: Verbinde jeden Schritt mit dem, was er ermöglichte.',
      [
        ['Der Kalte Krieg endet, und das Apartheidregime in Südafrika gerät unter Reformdruck', 'Die äußere Unterstützung für eine Fortsetzung des Krieges schwindet'],
        ['Sant’Egidio und die italienische Regierung richten in Rom Gespräche aus', 'Die Gegner verhandeln in mehreren Runden unmittelbar miteinander'],
        ['Beide Seiten unterzeichnen 1992 das Friedensabkommen', 'Eine Mission der Vereinten Nationen überwacht Waffenruhe und Entwaffnung'],
        ['1994 finden Wahlen statt', 'Die frühere Rebellenbewegung tritt als Partei an'],
      ],
      'Vermittlung, veränderte Weltlage und internationale Absicherung wirkten zusammen. Keine einzelne Ursache erklärt den Frieden.',
    ),
    'mosambik-weg',
  ],
  [
    'oslo-quelle',
    '1993 unterzeichneten Israel und die PLO in Washington eine Prinzipienerklärung, die in Oslo ausgehandelt worden war. Kurz zuvor hatten sich beide Seiten schriftlich anerkannt.',
    source({
      mode: 'text',
      question: 'Oslo-Prinzipienerklärung 1993: Welche Sätze vereinbaren einen nächsten Schritt, welche verschieben Streitfragen auf spätere Verhandlungen?',
      source: translated('Regierung Israels und PLO', 'Prinzipienerklärung über vorübergehende Selbstverwaltung, Artikel I, III und V', 1993, 'eigene Übersetzung aus dem Englischen'),
      categories: ['nächster Schritt', 'vertagt'],
      segments: [
        { text: 'Ziel der Verhandlungen ist unter anderem, eine palästinensische Selbstverwaltungsbehörde […] für eine Übergangszeit von höchstens fünf Jahren zu errichten […]', category: 'nächster Schritt' },
        { text: '[…] werden für den Rat direkte, freie und allgemeine politische Wahlen unter vereinbarter Aufsicht und internationaler Beobachtung abgehalten […]', category: 'nächster Schritt' },
        { text: 'Es besteht Einvernehmen, dass diese Verhandlungen die verbleibenden Fragen behandeln sollen, darunter Jerusalem, Flüchtlinge, Siedlungen, Sicherheitsregelungen, Grenzen […]', category: 'vertagt' },
        { text: 'Die beiden Parteien sind sich einig, dass das Ergebnis der Verhandlungen über den endgültigen Status durch Abkommen für die Übergangszeit nicht vorweggenommen […] werden soll.', category: 'vertagt' },
      ],
      solution: 'nächster Schritt: Selbstverwaltung, Wahlen; vertagt: Jerusalem, Flüchtlinge, Siedlungen, Grenzen, endgültiger Status',
      explanation: 'Der schrittweise Ansatz sollte Vertrauen schaffen, ließ aber die schwierigsten Fragen offen.',
    }),
    'oslo',
  ],
  [
    'minen',
    'Das Verbot von Antipersonenminen entstand 1997 mit Unterstützung vieler Staaten. Eine Kampagne nichtstaatlicher Organisationen erhielt dafür den Friedensnobelpreis.',
    mc(
      'Das Minenverbot von 1997 wurde außerhalb der Genfer Abrüstungskonferenz ausgehandelt. Welche Erklärung dafür ist am besten begründet?',
      'Dort gilt das Konsensprinzip; einzelne Staaten hätten ein umfassendes Verbot dort verhindern können.',
      [
        'Dort durften nur Fragen der Atomwaffen verhandelt werden; für andere Waffen fehlte jede Zuständigkeit.',
        'Dort hatten die Organisationen der Kampagne ein Stimmrecht, das die Regierungen nicht hinnehmen wollten.',
        'Dort beschlossene Verträge binden nur die ständigen Mitglieder des Sicherheitsrats, nicht die übrigen Staaten.',
      ],
      'Gleichgesinnte Staaten und eine Kampagne nichtstaatlicher Organisationen wählten einen eigenen Weg. Der Preis dafür: Wichtige Militärmächte traten nicht bei.',
    ),
    'minen',
  ],
  [
    'mosambik',
    'Der Bürgerkrieg in Mosambik endete 1992 mit einem in Rom unterzeichneten Abkommen. An der Vermittlung war die Gemeinschaft Sant’Egidio beteiligt.',
    mc(
      'An den Friedensgesprächen für Mosambik (1992) war die katholische Laiengemeinschaft Sant’Egidio als Vermittlerin beteiligt. Was kann ein solcher nichtstaatlicher Akteur leisten, was eine Regierung oft schwerer kann?',
      'Vertrauliche Gesprächsräume bieten, ohne selbst eigene Machtinteressen in den Verhandlungen zu verfolgen.',
      [
        'Als neutrale Stelle einen Schiedsspruch fällen, den beide Seiten wie ein Urteil annehmen müssen.',
        'Die Einhaltung sicherer gewährleisten als Staaten, weil Zusagen gegenüber Kirchen rechtlich schwerer wiegen.',
        'Die Gespräche öffentlich führen, sodass beide Führungen unter Beobachtung zum Nachgeben gezwungen sind.',
      ],
      'Abkommen brauchen dennoch Staaten und internationale Organisationen, die bei der Umsetzung helfen.',
    ),
    'sante',
  ],
  [
    'oslo-verlauf',
    'Der Oslo-Prozess weckte in den 1990er Jahren große Hoffnungen. Eine endgültige Regelung zwischen Israel und den Palästinensern kam dennoch nicht zustande.',
    cause(
      'Oslo-Prozess 1993 bis 2000: Verbinde jeden Befund mit seiner Folge.',
      [
        ['Israel und PLO erkennen einander 1993 schriftlich an', 'Die Prinzipienerklärung kann in Washington unterzeichnet werden'],
        ['Jerusalem, Flüchtlinge und Siedlungen werden auf später verschoben', 'Die härtesten Streitfragen belasten die folgenden Verhandlungen'],
        ['1995 ermordet ein israelischer Extremist Ministerpräsident Rabin', 'Der Prozess verliert einen seiner wichtigsten Träger'],
        ['Anschläge der Hamas und anderer Gruppen und der Ausbau israelischer Siedlungen gehen weiter', 'Das Vertrauen in beiden Gesellschaften sinkt'],
      ],
      'Über das Scheitern wird in der Forschung und zwischen den Beteiligten gestritten; meist werden mehrere Ursachen genannt.',
    ),
    'oslo-verlauf',
  ],
  [
    'mittel',
    'Das Repertoire reicht von Gesprächen über Hilfe bis zu Rechtsverfahren und Zwang. Welches Mittel greift, hängt von Recht und Lage ab.',
    classify(
      'Beispiele seit den 1990er Jahren: Beruht die Maßnahme auf Verhandlung, auf einem Gerichtsverfahren oder auf Zwang durch den Sicherheitsrat?',
      ['Verhandlung', 'Gericht', 'Zwang'],
      [
        ['Die Gespräche in Oslo zwischen Israel und der PLO', 0],
        ['Die von Sant’Egidio begleiteten Gespräche über Mosambik', 0],
        ['Die Anklagen des Jugoslawien-Tribunals gegen einzelne Verantwortliche', 1],
        ['Die Urteile des Ruanda-Tribunals wegen Völkermords', 1],
        ['Ein Waffenembargo, das alle Staaten befolgen müssen', 2],
        ['Die Ermächtigung zur Durchsetzung einer Flugverbotszone über Libyen 2011', 2],
      ],
      'Die Wege unterscheiden sich darin, ob sie auf Zustimmung, auf Recht gegenüber Personen oder auf Druck gegenüber Staaten setzen.',
    ),
    'wege',
  ],
  [
    'dayton-quelle',
    'Das Abkommen von Dayton beendete 1995 den Krieg in Bosnien und Herzegowina, in dem sehr viele Menschen vertrieben worden waren. Ein Anhang regelt die Rückkehr.',
    source({
      mode: 'text',
      question: 'Dayton-Abkommen 1995, Anhang 7: Welche Sätze geben Betroffenen Rechte, welche nehmen die Vertragsparteien in die Pflicht?',
      source: translated('Parteien des Friedensabkommens für Bosnien und Herzegowina', 'Abkommen von Dayton, Anhang 7, Artikel I', 1995, 'eigene Übersetzung aus dem Englischen'),
      categories: ['Rechte', 'Pflichten'],
      segments: [
        { text: 'Alle Flüchtlinge und Vertriebenen haben das Recht, frei an ihre Herkunftsorte zurückzukehren.', category: 'Rechte' },
        { text: 'Sie haben das Recht, Eigentum zurückzuerhalten, das ihnen im Verlauf der Feindseligkeiten seit 1991 entzogen wurde, und für nicht rückgebbares Eigentum entschädigt zu werden.', category: 'Rechte' },
        { text: 'Die Parteien bestätigen, dass sie die Rückkehr der Personen annehmen, die ihr Gebiet verlassen haben […]', category: 'Pflichten' },
        { text: 'Die Parteien gewährleisten, dass Flüchtlinge und Vertriebene in Sicherheit zurückkehren dürfen, ohne Gefahr von Schikane, Einschüchterung, Verfolgung oder Diskriminierung […]', category: 'Pflichten' },
      ],
      solution: 'Rechte: Rückkehr, Eigentum oder Entschädigung; Pflichten: Aufnahme annehmen, Sicherheit gewährleisten',
      explanation: 'Die Rückkehr verlief in vielen Gegenden schleppend, besonders für Angehörige einer örtlichen Minderheit. Ein Recht im Vertrag ist noch nicht seine Verwirklichung.',
    }),
    'dayton-rueckkehr',
  ],
  [
    'ottawa-quelle',
    'Die Ottawa-Konvention von 1997 verbietet Antipersonenminen. Eine Kampagne nichtstaatlicher Organisationen hatte dafür geworben.',
    source({
      mode: 'text',
      question: 'Ottawa-Konvention 1997: Welche Sätze verbieten etwas, welche lassen eine Ausnahme zu?',
      source: translated('Vertragsstaaten', 'Übereinkommen über das Verbot von Antipersonenminen, Artikel 1 und 3', 1997, 'eigene Übersetzung aus dem Englischen'),
      categories: ['Verbot', 'Ausnahme'],
      segments: [
        { text: 'Jeder Vertragsstaat verpflichtet sich, unter keinen Umständen jemals Antipersonenminen einzusetzen;', category: 'Verbot' },
        { text: '[Er verpflichtet sich ebenso, niemals] Antipersonenminen zu entwickeln, herzustellen, auf andere Weise zu erwerben, zu lagern, zurückzubehalten oder an irgendjemanden weiterzugeben […]', category: 'Verbot' },
        { text: '[…] ist die Zurückbehaltung oder Weitergabe einer Anzahl von Antipersonenminen für die Entwicklung von Verfahren zur Minensuche, -räumung oder -vernichtung und die Ausbildung darin zulässig.', category: 'Ausnahme' },
        { text: 'Die Weitergabe von Antipersonenminen zum Zweck der Vernichtung ist zulässig.', category: 'Ausnahme' },
      ],
      solution: 'Verbot: Einsatz, Herstellung und Lagerung; Ausnahme: Ausbildung zur Räumung, Weitergabe zur Vernichtung',
      explanation: 'Die Ausnahmen dienen dem Ziel des Vertrags. Die Wirkung bleibt begrenzt, weil mehrere große Militärmächte nicht beigetreten sind.',
    }),
    'ottawa-text',
  ],
  [
    'debatte',
    '1999 griff die NATO ohne Mandat des Sicherheitsrats Ziele in Jugoslawien an, um Gewalt gegen die albanische Bevölkerung im Kosovo zu stoppen. Darüber wird bis heute gestritten.',
    classify(
      'NATO-Luftangriffe im Kosovokrieg 1999: Stützt das Argument die Rechtfertigung oder die Kritik des Einsatzes?',
      ['Rechtfertigung', 'Kritik'],
      [
        ['Ein Vetorecht darf nicht dazu führen, schwere Verbrechen an Zivilisten hinzunehmen', 0],
        ['Ohne Mandat fehlt dem Einsatz nach der UN-Charta die Grundlage', 1],
        ['Verhandlungen waren gescheitert, während Menschen vertrieben wurden', 0],
        ['Luftangriffe töteten auch Zivilisten und schufen einen Präzedenzfall für andere Mächte', 1],
      ],
      'Recht, Moral und Folgen führen hier zu verschiedenen Urteilen. Ein begründetes Urteil legt offen, welchen Maßstab es vorrangig anlegt.',
    ),
    'eingreifen',
  ],
  [
    'erfolg',
    'Friedensabkommen werden unterschiedlich bewertet. Ein Abkommen beendet Kämpfe, klärt aber nicht immer Ursachen.',
    mc(
      'Das Abkommen von Dayton beendete 1995 den Krieg in Bosnien und Herzegowina. Welches Urteil unterscheidet Sach- und Werturteil sauber?',
      'Es stoppte die Kämpfe; ob die geschaffene Ordnung dauerhaft gerecht ist, muss man an Kriterien begründen.',
      [
        'Es war gerecht, weil die Kriegsparteien unterschrieben und damit die Ordnung als fair anerkannt haben.',
        'Es war ungerecht; das steht als Tatsache fest, weil es das Land in zwei Teilgebiete gliedert.',
        'Ob es gerecht war, lässt sich nicht untersuchen, weil die Geschichtswissenschaft nur Sachurteile kennt.',
      ],
      'Ein Sachurteil beschreibt, was feststeht; ein Werturteil braucht offengelegte Maßstäbe.',
    ),
    'dayton',
  ],
  [
    'souveraenitaet-urteil',
    'Die UN-Charta schützt in Artikel 2 die inneren Angelegenheiten der Staaten. 2005 bekannte sich ein Weltgipfel zu einer Schutzverantwortung gegenüber der eigenen Bevölkerung.',
    mc(
      'Die „Schutzverantwortung“ (Weltgipfel 2005) sollte den Konflikt zwischen Souveränität und Schutz vor Massenverbrechen bearbeiten. Welche Beschreibung trifft ihren Kern?',
      'Jeder Staat muss seine Bevölkerung schützen; versagt er, kann die Staatengemeinschaft über den Sicherheitsrat handeln.',
      [
        'Jeder Staat darf bei Massenverbrechen auch allein und ohne Beschluss des Sicherheitsrats in einem anderen Staat eingreifen.',
        'Stellt die Generalversammlung mit Mehrheit Massenverbrechen fest, darf danach jeder Staat militärisch eingreifen.',
        'Versagt ein Staat, ordnet der Internationale Strafgerichtshof die Entsendung von Friedenstruppen verbindlich an.',
      ],
      'Gemeint sind Völkermord, Kriegsverbrechen, ethnische Säuberung und Verbrechen gegen die Menschlichkeit. Über die Anwendung, etwa 2011 in Libyen, wird gestritten.',
    ),
    'r2p',
  ],
  [
    'nobel',
    'Auszeichnungen wie der Friedensnobelpreis würdigen Staatsleute, Organisationen und Privatpersonen. Sie machen Engagement öffentlich sichtbar.',
    match(
      'Friedensnobelpreis: Ordne jeder Preisträgerin oder jedem Preisträger den Bereich zu.',
      [
        ['Internationales Komitee vom Roten Kreuz', 'Schutz von Kriegsopfern'],
        ['Kampagne gegen Landminen (1997)', 'Verbot einer Waffenart'],
        ['Willy Brandt (1971)', 'Entspannungspolitik einer Regierung'],
        ['ICAN (2017)', 'Kampagne gegen Atomwaffen'],
      ],
      'Friedensschluss zwischen Staaten im Nahen Osten',
      'Die Preise zeigen die Vielfalt der Akteure: Staat, Organisation und Zivilgesellschaft.',
    ),
    'nobel',
  ],
])

// ---------------------------------------------------------------------------
// Wahlbereich  Kriegsgefangene, Zivilisten und Völkerrecht
// ---------------------------------------------------------------------------
const VOELKERRECHT = topic('recht', 'Humanitäres Völkerrecht', [
  [
    'zeit',
    'Regeln zum Schutz im Krieg entstanden schrittweise. Wichtige Abkommen wurden in Genf und Den Haag geschlossen.',
    timeline({
      mode: 'place',
      question: 'Lege vier Stationen des humanitären Rechts auf den Zeitstrahl.',
      axis: { min: 1850, max: 2010, step: 1, tickStep: 20 },
      events: [
        { label: 'Erste Genfer Konvention', year: 1864, tolerance: 3 },
        { label: 'Haager Landkriegsordnung', year: 1907, tolerance: 8 },
        { label: 'Vier Genfer Abkommen', year: 1949, tolerance: 2 },
        { label: 'Statut von Rom', year: 1998, tolerance: 3 },
      ],
      solution: '1864, 1907, 1949, 1998',
      explanation: 'Jede Stufe erweiterte den Schutz: zuerst für Verwundete, dann Kriegsregeln, 1949 auch für Zivilisten, 1998 ein ständiger Gerichtshof.',
    }),
    'zeit',
  ],
  [
    'martens',
    'Die Haager Friedenskonferenzen von 1899 und 1907 konnten nicht jeden Fall regeln. Im Vorwort des Abkommens steht deshalb eine Auffangformel, die man Martens’sche Klausel nennt.',
    source({
      mode: 'evidence',
      question: 'Haager Abkommen über den Landkrieg, Vorwort: Welche Worte zeigen, dass in nicht geregelten Fällen die Menschen nicht ohne Schutz sein sollen?',
      source: translated('Haager Friedenskonferenz', 'Abkommen betreffend die Gesetze und Gebräuche des Landkriegs, Präambel', 1899, 'zeitgenössische deutsche Fassung im Reichsgesetzblatt'),
      statement: 'Auch wo eine Vorschrift fehlt, bleiben Bevölkerung und Kriegführende unter dem Schutz von Grundsätzen.',
      segments: [
        { text: 'Solange, bis ein vollständigeres Kriegsgesetzbuch festgestellt werden kann,' },
        { text: 'halten es die hohen vertragschließenden Theile für zweckmäßig, festzusetzen, daß in den Fällen, die in den von ihnen angenommenen Bestimmungen nicht vorgesehen sind,' },
        { text: 'die Bevölkerungen und Kriegführenden unter dem Schutze und den herrschenden Grundsätzen des Völkerrechts bleiben,', evidence: true },
        { text: 'wie sie sich aus den unter gesitteten Staaten geltenden Gebräuchen, aus den Gesetzen der Menschlichkeit und aus den Forderungen des öffentlichen Gewissens herausgebildet haben.' },
      ],
      solution: 'Schutz und Grundsätze des Völkerrechts auch ohne eigene Bestimmung',
      explanation: 'Die Klausel verhindert, dass ein fehlender Artikel als Erlaubnis gelesen wird. Die Wortwahl „gesittete Staaten“ spiegelt das Denken der Zeit.',
    }),
    'martens',
  ],
  [
    'art3',
    'Die vier Genfer Abkommen von 1949 enthalten einen gemeinsamen Artikel 3. Er gilt auch für bewaffnete Konflikte, die nicht zwischen Staaten geführt werden.',
    source({
      mode: 'text',
      question: 'Gemeinsamer Artikel 3 der Genfer Abkommen 1949: Welche Sätze enthalten ein Verbot, welche ein Gebot oder eine Erlaubnis?',
      source: translated('Diplomatische Konferenz von Genf', 'Gemeinsamer Artikel 3 der Genfer Abkommen vom 12. August 1949', 1949, 'amtliche deutsche Fassung in der Schweizer Rechtssammlung'),
      categories: ['Verbot', 'Gebot/Erlaubnis'],
      segments: [
        { text: '[…] sind und bleiben in bezug auf die oben erwähnten Personen jederzeit und jedenorts verboten: […] die Gefangennahme von Geiseln;', category: 'Verbot' },
        { text: '[Verboten ist ebenso die] Beeinträchtigung der persönlichen Würde, namentlich erniedrigende und entwürdigende Behandlung;', category: 'Verbot' },
        { text: 'Die Verwundeten und Kranken sollen geborgen und gepflegt werden.', category: 'Gebot/Erlaubnis' },
        { text: 'Eine unparteiische humanitäre Organisation, wie das Internationale Komitee vom Roten Kreuz, kann den am Konflikt beteiligten Parteien ihre Dienste anbieten.', category: 'Gebot/Erlaubnis' },
      ],
      solution: 'Verbot: Geiselnahme, Würdeverletzung; Gebot/Erlaubnis: Pflege, Angebot humanitärer Dienste',
      explanation: 'Der Artikel setzt Mindestregeln für jeden bewaffneten Konflikt. Er ist die Grundlage für Hilfe in Bürgerkriegen.',
    }),
    'art3',
  ],
  [
    'lieber-quelle',
    '1863 erließ die Regierung der USA im Bürgerkrieg Verhaltensregeln für ihre Armee, den Lieber-Code. Er gilt als eine frühe Kodifikation des Kriegsrechts.',
    source({
      mode: 'evidence',
      question: 'Lieber-Code 1863: Das Genfer Abkommen von 1949 verbietet, Gefangene zu töten, ohne militärische Ausnahme. Welche Stelle zeigt, dass der Lieber-Code noch nicht so weit ging?',
      source: translated('Kriegsministerium der USA (Entwurf: Francis Lieber)', 'General Orders Nr. 100, Artikel 56, 60 und 61', 1863, 'eigene Übersetzung aus dem Englischen'),
      statement: 'Militärische Not kann den Schutz eines sich Ergebenden außer Kraft setzen.',
      segments: [
        { text: 'Ein Kriegsgefangener unterliegt keiner Strafe dafür, dass er ein öffentlicher Feind ist […]' },
        { text: 'Es widerspricht dem Brauch des modernen Krieges, aus Hass und Rache zu beschließen, kein Pardon zu geben.' },
        { text: '[…] aber ein Befehlshaber darf seine Truppen anweisen, in großer Bedrängnis kein Pardon zu geben, wenn seine eigene Rettung es unmöglich macht, sich mit Gefangenen zu belasten.', evidence: true },
        { text: 'Truppen, die kein Pardon geben, haben kein Recht, Feinde zu töten, die bereits kampfunfähig am Boden liegen, oder Gefangene, die andere Truppen gemacht haben.' },
      ],
      solution: 'Die Ausnahme für den Befehlshaber in großer Bedrängnis',
      explanation: 'Der Code begrenzte Gewalt, ließ aber militärische Notwendigkeit gelten. Die Haager Ordnung untersagte später die Erklärung, dass kein Pardon gegeben wird.',
    }),
    'lieber',
  ],
  [
    'grundsaetze',
    'Das Rote Kreuz bietet Hilfe an, ohne Partei zu ergreifen. Seine Grundsätze beschreiben, wie es das tun will.',
    match(
      'Grundsätze der Rotkreuzbewegung: Ordne jedem Grundsatz seine Bedeutung zu.',
      [
        ['Menschlichkeit', 'Leiden verhindern und lindern, Würde schützen'],
        ['Unparteilichkeit', 'Hilfe nach Not, nicht nach Herkunft oder Überzeugung'],
        ['Neutralität', 'sich nicht an Streitigkeiten der Parteien beteiligen'],
        ['Unabhängigkeit', 'eigenständig gegenüber staatlichen Weisungen handeln'],
      ],
      'Hilfe nur für die Seite, die im Recht ist',
      'Neutralität erleichtert den Zugang zu Gefangenen und Verwundeten auf allen Seiten.',
    ),
    'grundsaetze',
  ],
  [
    'kriegsgefangene-1941',
    'Die Sowjetunion hatte das Genfer Kriegsgefangenenabkommen von 1929 nicht unterzeichnet. Die deutsche Führung berief sich darauf, um sowjetischen Gefangenen den Schutz zu verweigern; sehr viele starben.',
    mc(
      'Warum trug das Argument, die Sowjetunion habe das Abkommen von 1929 nicht unterzeichnet, die Behandlung sowjetischer Kriegsgefangener durch Deutschland rechtlich nicht?',
      'Grundregeln zum Schutz Gefangener galten auch als Gewohnheitsrecht und banden Deutschland ohne diesen Vertrag.',
      [
        'Das Abkommen von 1929 verpflichtete alle Staaten der Welt, auch wenn sie selbst nie Vertragspartei wurden.',
        'Die Genfer Abkommen von 1949 galten ausdrücklich rückwirkend und erfassten deshalb auch die Gefangenen des vorherigen Krieges.',
        'Die Sowjetunion hatte das Abkommen durch einen Zusatzvertrag mit Deutschland 1939 für bindend erklärt.',
      ],
      'Auch der Internationale Militärgerichtshof in Nürnberg wies die Rechtfertigung zurück. Die Verbrechen gehörten zur nationalsozialistischen Kriegführung gegen die Sowjetunion.',
    ),
    'gewohnheitsrecht',
  ],
  [
    'rousseau',
    'Jean-Jacques Rousseau veröffentlichte 1762 die Schrift „Vom Gesellschaftsvertrag“. Im ersten Buch fragt er, ob aus einem Krieg ein Recht auf Versklavung folgen kann.',
    source({
      mode: 'evidence',
      question: 'Rousseau, „Vom Gesellschaftsvertrag“ (1762): Welche Stelle begründet, dass ein Soldat, der sich ergibt, nicht getötet werden darf?',
      source: translated('Jean-Jacques Rousseau', 'Vom Gesellschaftsvertrag, erstes Buch, viertes Kapitel', 1762, 'eigene Übersetzung aus dem Französischen'),
      statement: 'Mit dem Ende des Kampfes endet für den Einzelnen auch die Feindschaft.',
      segments: [
        { text: 'Der Krieg ist also keine Beziehung von Mensch zu Mensch, sondern eine Beziehung von Staat zu Staat, in der die Einzelnen nur zufällig Feinde sind […]' },
        { text: 'Da der Zweck des Krieges die Zerstörung des feindlichen Staates ist, hat man das Recht, dessen Verteidiger zu töten, solange sie die Waffen in der Hand haben;' },
        { text: 'sobald sie diese aber niederlegen und sich ergeben, […] werden sie wieder einfach Menschen, und man hat kein Recht mehr auf ihr Leben.', evidence: true },
        { text: '[…] der Krieg gibt aber kein Recht, das nicht für seinen Zweck notwendig ist.' },
      ],
      solution: 'Wer die Waffen niederlegt und sich ergibt, wird wieder einfach Mensch',
      explanation: 'Rousseau trennt die Person von der Rolle als Soldat. Der Gedanke bildete eine Grundlage für den Schutz, den spätere Abkommen rechtlich festschrieben.',
    }),
    'rousseau',
  ],
  [
    'zivilisten',
    'Vor 1949 schützten die Genfer Abkommen vor allem Verwundete und Gefangene. Die Konferenz von 1949 überarbeitete die älteren Regeln und ergänzte sie.',
    mc(
      'Warum wurde 1949 ein eigenes Genfer Abkommen zum Schutz von Zivilpersonen beschlossen?',
      'Besatzung, Deportationen und Geiselerschießungen im Weltkrieg hatten große Schutzlücken offengelegt.',
      [
        'Die Haager Ordnung von 1907 hatte Zivilisten in besetzten Gebieten überhaupt nicht erwähnt.',
        'Die UN-Charta von 1945 hatte alle älteren Abkommen aufgehoben, die nun zu ersetzen waren.',
        'Die Nürnberger Urteile hatten Angriffe auf Zivilisten für rechtlich zulässig erklärt, was zu ändern war.',
      ],
      'Das IV. Abkommen regelt besonders den Schutz in besetzten Gebieten und in Internierung.',
    ),
    'zivilisten',
  ],
  [
    'verbrechen',
    'Das Statut von Rom begrenzt die Zuständigkeit des Gerichtshofs auf besonders schwere Verbrechen. Der Gerichtshof handelt nicht bei gewöhnlichen Straftaten.',
    multi(
      'Über welche Verbrechen hat der Internationale Strafgerichtshof nach Artikel 5 des Statuts Gerichtsbarkeit? Wähle alle zutreffenden.',
      ['Völkermord', 'Verbrechen gegen die Menschlichkeit', 'Kriegsverbrechen', 'das Verbrechen der Aggression'],
      ['Terrorismus als eigener Tatbestand', 'organisierter Drogenhandel'],
      'Über Terrorismus und Drogenhandel wurde in Rom gesprochen, sie wurden aber nicht aufgenommen. Die nähere Regelung zur Aggression folgte erst später.',
    ),
    'verbrechen',
  ],
  [
    'gerichte',
    'Internationale Gerichte haben verschiedene Aufgaben: Manche verhandeln Streit zwischen Staaten, andere die Schuld einzelner Personen. Sie entstanden zu unterschiedlichen Zeiten.',
    match(
      'Internationale Gerichte: Ordne jedem Gericht seine Aufgabe zu.',
      [
        ['Internationaler Militärgerichtshof Nürnberg', 'Hauptverantwortliche des NS-Regimes anklagen'],
        ['Jugoslawien-Tribunal (ab 1993)', 'Verbrechen in den Kriegen auf dem Balkan'],
        ['Ruanda-Tribunal (ab 1994)', 'Völkermord in Ruanda'],
        ['Internationaler Gerichtshof', 'Streitfälle zwischen Staaten entscheiden'],
      ],
      'Wahlen in Mitgliedstaaten beaufsichtigen',
      'Die Tribunale der 1990er Jahre ebneten dem ständigen Gerichtshof den Weg.',
    ),
    'gerichte',
  ],
  [
    'status',
    'Das Völkerrecht schützt Personen je nach ihrer Lage im Konflikt. Wer kämpft, ist anders gestellt als wer nicht oder nicht mehr kämpft.',
    classify(
      'Erfundene Fälle: Genießt die Person in dieser Lage besonderen Schutz vor Angriffen?',
      ['geschützt', 'nicht geschützt'],
      [
        ['Ein Soldat liegt verwundet und kampfunfähig am Straßenrand', 0],
        ['Eine Lehrerin unterrichtet in einer Stadt nahe der Front', 0],
        ['Ein gefangener Soldat hat die Waffen abgegeben', 0],
        ['Eine Soldatin greift im Gefecht eine gegnerische Stellung an', 1],
      ],
      'Entscheidend ist die Teilnahme an den Kampfhandlungen, nicht die Seite, auf der jemand steht.',
    ),
    'status',
  ],
  [
    'geltung',
    'Das humanitäre Völkerrecht wird immer wieder verletzt. Über seinen Nutzen wird deshalb gestritten.',
    mc(
      'Jemand sagt: „Regeln im Krieg sind sinnlos, weil sie oft gebrochen werden.“ Welche Antwort ist am besten begründet?',
      'Auch gebrochenes Recht liefert Maßstäbe, ermöglicht Hilfe und erlaubt, Verantwortliche später anzuklagen.',
      [
        'Gebrochenes Recht verliert seine Geltung für die Gegenseite, die dann ebenfalls frei handeln darf.',
        'Gebrochenes Recht wirkt nur dort, wo ein Gericht die Kämpfe schon während des Krieges überwacht.',
        'Gebrochenes Recht bindet nur den Verlierer, weil Sieger sich der Verfolgung stets entziehen können.',
      ],
      'Auch das Strafrecht wird gebrochen und bleibt Maßstab. Entscheidend ist, ob Verstöße benannt und verfolgt werden.',
    ),
    'geltung',
  ],
  [
    'grenzen',
    'Die Wirkung internationaler Gerichte hängt davon ab, welche Staaten sie anerkennen. Mehrere große Mächte sind dem Statut von Rom nicht beigetreten.',
    classify(
      'Internationale Strafjustiz: Nennt der Befund eine Stärke oder eine Grenze?',
      ['Stärke', 'Grenze'],
      [
        ['Auch Staatsoberhäupter können angeklagt werden', 0],
        ['Ein ständiger Gerichtshof muss nicht für jeden Krieg neu gegründet werden', 0],
        ['Die USA, Russland und China sind dem Statut nicht beigetreten', 1],
        ['Der Gerichtshof hat keine eigene Polizei für Verhaftungen', 1],
      ],
      'Rechtsordnung und Macht stehen in Spannung; die Verfolgung hängt von der Mitarbeit der Staaten ab.',
    ),
    'grenzen',
  ],
  [
    'recht-vergleich',
    'Haager und Genfer Recht ergänzen sich. Das eine regelt vor allem die Kriegsführung, das andere vor allem den Schutz von Opfern.',
    classify(
      'Ordne jede Regel eher dem Haager Recht (Kriegsführung) oder dem Genfer Recht (Schutz von Opfern) zu.',
      ['Haag', 'Genf'],
      [
        ['Verbot bestimmter Waffen und Kampfmethoden', 0],
        ['Verbot, unverteidigte Städte zu beschießen', 0],
        ['Versorgung von Verwundeten und Kranken', 1],
        ['Behandlung von Kriegsgefangenen', 1],
      ],
      'Die Unterscheidung ist vereinfacht: Auch die Haager Ordnung schützt Gefangene, und beide Stränge sind eng verflochten.',
    ),
    'haag-genf',
  ],
  [
    'nichtstaatlich',
    'Viele heutige Konflikte sind Bürgerkriege oder werden mit nichtstaatlichen Gruppen geführt. Frühere Abkommen dachten vor allem an Kriege zwischen Staaten.',
    mc(
      'Der gemeinsame Artikel 3 der Genfer Abkommen gilt in Konflikten, die nicht zwischen Staaten geführt werden. Was leistet er?',
      'Er bindet jede Konfliktpartei an Mindestregeln, ohne damit ihren rechtlichen Status zu verändern.',
      [
        'Er stellt Aufständische den Kriegsgefangenen gleich, sodass sie für ihren Kampf nicht bestraft werden dürfen.',
        'Er gilt erst, wenn die Regierung die Aufständischen förmlich als Kriegspartei anerkannt hat.',
        'Er verpflichtet allein die Regierung, weil Aufständische den Abkommen nicht beigetreten sind.',
      ],
      'Der letzte Satz des Artikels hält fest, dass er die Rechtsstellung der Parteien nicht berührt. Das erleichtert Regierungen die Zustimmung.',
    ),
    'buergerkrieg',
  ],
])

// ---------------------------------------------------------------------------
// Wahlbereich  Entkolonialisierung
// ---------------------------------------------------------------------------
const ENTKOLONIALISIERUNG = topic('dekol', 'Dekolonisation', [
  [
    'zeit',
    'Nach 1945 wurden in wenigen Jahrzehnten viele Kolonien unabhängig. Die Wege dorthin waren sehr verschieden.',
    timeline({
      mode: 'place',
      question: 'Lege vier Unabhängigkeiten auf den Zeitstrahl.',
      axis: { min: 1940, max: 1970, step: 1, tickStep: 5 },
      events: [
        { label: 'Indien und Pakistan', year: 1947, tolerance: 0 },
        { label: 'Kongo', year: 1960, tolerance: 0 },
        { label: 'Tanganjika', year: 1961, tolerance: 0 },
        { label: 'Algerien', year: 1962, tolerance: 0 },
      ],
      solution: '1947, 1960, 1961, 1962',
      explanation: 'Indien zuerst, dann mehrere afrikanische Staaten. 1960 heißt deshalb „Jahr Afrikas“.',
    }),
    'zeit',
  ],
  [
    'resolution',
    'Im Dezember 1960 verabschiedete die Generalversammlung der Vereinten Nationen die Resolution 1514 zur Unabhängigkeit der Kolonien. Sie fand viel Zustimmung bei den neuen Mitgliedern.',
    source({
      mode: 'evidence',
      question: 'Resolution 1514 der UN-Generalversammlung (1960): Welcher Satz weist das Argument zurück, ein Volk sei für die Unabhängigkeit noch nicht reif?',
      source: translated('Generalversammlung der Vereinten Nationen', 'Resolution 1514 (XV), Ziffern 1 bis 4', 1960, 'eigene Übersetzung aus dem Englischen'),
      statement: 'Eine Kolonialmacht darf den Abschied nicht mit dem Entwicklungsstand eines Gebiets hinausschieben.',
      segments: [
        { text: 'Die Unterwerfung von Völkern unter fremde Unterjochung, Herrschaft und Ausbeutung stellt eine Verweigerung grundlegender Menschenrechte dar […]' },
        { text: 'Alle Völker haben das Recht auf Selbstbestimmung; kraft dieses Rechts bestimmen sie frei ihren politischen Status […]' },
        { text: 'Unzureichende politische, wirtschaftliche, soziale oder bildungsmäßige Vorbereitung sollte niemals als Vorwand dienen, die Unabhängigkeit zu verzögern.', evidence: true },
        { text: 'Alle bewaffneten Aktionen oder Unterdrückungsmaßnahmen jeder Art gegen abhängige Völker sind zu beenden […]' },
      ],
      solution: 'Unzureichende Vorbereitung sei kein Vorwand',
      explanation: 'Die Kolonialmächte hatten oft argumentiert, ein Gebiet sei noch nicht bereit. Die Resolution wies das zurück.',
    }),
    'resolution',
  ],
  [
    'iia',
    'Das britische Parlament beschloss im Juli 1947 ein Gesetz zur Unabhängigkeit Indiens. Es regelte auch das Ende alter Beziehungen.',
    source({
      mode: 'text',
      question: 'Indian Independence Act 1947: Welche Sätze schaffen neue Staaten, welche beenden alte Bindungen?',
      source: translated('Britisches Parlament', 'Indian Independence Act 1947, Abschnitte 1 und 7', 1947, 'eigene Übersetzung aus dem Englischen'),
      categories: ['neue Staaten', 'Ende alter Bindungen'],
      segments: [
        { text: 'Vom 15. August 1947 an werden in Indien zwei unabhängige Dominions errichtet, die Indien und Pakistan heißen sollen.', category: 'neue Staaten' },
        { text: 'Die genannten Dominions werden in diesem Gesetz als „die neuen Dominions“ bezeichnet […]', category: 'neue Staaten' },
        { text: 'Die Oberhoheit Seiner Majestät über die indischen Fürstenstaaten erlischt […]', category: 'Ende alter Bindungen' },
        { text: '[…] und mit ihr alle Verträge und Abmachungen zwischen Seiner Majestät und den Herrschern indischer Staaten […]', category: 'Ende alter Bindungen' },
      ],
      solution: 'neue Staaten: zwei Dominions; Ende: Oberhoheit und Verträge mit Fürstenstaaten',
      explanation: 'Mit dem Erlöschen der Oberhoheit mussten die Fürstenstaaten entscheiden, welchem Staat sie sich anschließen.',
    }),
    'indien',
  ],
  [
    'teilung',
    'Die Teilung Britisch-Indiens 1947 orientierte sich vor allem an religiösen Mehrheiten. Sie löste Flucht und Gewalt aus.',
    mc(
      'Historiker streiten, wie Verantwortung für die Gewalt bei der Teilung Indiens 1947 zu verteilen ist. Welche Aussage ist als Sachurteil gedeckt?',
      'Die hastige Grenzziehung, politische Gegensätze und örtliche Gewalttäter wirkten zusammen.',
      [
        'Die Gewalt entsprang einem alten religiösen Gegensatz, auf den die Entscheidungen von 1947 kaum Einfluss hatten.',
        'Die Gewalt ging vor allem von britischen Truppen aus, die die neue Grenze gegen die Bevölkerung durchsetzten.',
        'Die Gewalt blieb auf wenige Grenzorte beschränkt, weil die neue Linie Monate zuvor bekannt gewesen war.',
      ],
      'Der Grenzverlauf wurde erst nach der Unabhängigkeit bekanntgegeben. Die Zahlen der Toten und Vertriebenen werden unterschiedlich geschätzt.',
    ),
    'teilung',
  ],
  [
    'wege',
    'Unabhängigkeit konnte ausgehandelt oder in einem Krieg erkämpft werden. Oft gab es beides.',
    classify(
      'Wege zur Unabhängigkeit: Überwiegt bei diesem Beispiel die Verhandlung oder der bewaffnete Kampf?',
      ['Verhandlung', 'bewaffneter Kampf'],
      [
        ['Indien 1947', 0],
        ['Tanganjika 1961', 0],
        ['Algerien bis 1962', 1],
        ['Indonesien 1945 bis 1949', 1],
      ],
      'Auch wo verhandelt wurde, ging Druck voraus, etwa durch zivilen Widerstand.',
    ),
    'wege',
  ],
  [
    'algerien',
    'Algerien galt als Teil Frankreichs und hatte viele europäische Siedler. Die Unabhängigkeit war besonders umkämpft.',
    cause(
      'Algerienkrieg: Verbinde jeden Anlass mit der Folge.',
      [
        ['1954 beginnt die Befreiungsfront FLN den bewaffneten Aufstand', 'Frankreich führt jahrelang Krieg in Algerien'],
        ['Die Krise spitzt sich 1958 zu', 'Charles de Gaulle kehrt an die Regierung zurück'],
        ['De Gaulle lässt die Selbstbestimmung Algeriens zu', 'Teile der Armee und Siedler leisten Widerstand'],
        ['1962 werden die Verträge von Évian geschlossen', 'Algerien wird unabhängig, viele Siedler verlassen das Land'],
      ],
      'Der Krieg hatte Folgen für beide Gesellschaften und wirkt bis heute in der Erinnerung nach.',
    ),
    'algerien',
  ],
  [
    'bandung-quelle',
    '1955 trafen sich Vertreter vieler Staaten Asiens und Afrikas in Bandung in Indonesien. Am Ende verabschiedeten sie zehn Grundsätze für das Zusammenleben der Staaten.',
    source({
      mode: 'text',
      question: 'Schlusskommuniqué der Konferenz von Bandung 1955: Welche Grundsätze schützen die Eigenständigkeit der Staaten, welche verlangen friedliches Verhalten untereinander?',
      source: translated('Asiatisch-Afrikanische Konferenz', 'Schlusskommuniqué, Grundsätze 4, 6, 7 und 8', 1955, 'eigene Übersetzung aus dem Englischen'),
      categories: ['Eigenständigkeit', 'Friedlichkeit'],
      segments: [
        { text: 'Verzicht auf Intervention oder Einmischung in die inneren Angelegenheiten eines anderen Landes.', category: 'Eigenständigkeit' },
        { text: 'Verzicht darauf, Vereinbarungen kollektiver Verteidigung zu nutzen, die den besonderen Interessen einer Großmacht dienen.', category: 'Eigenständigkeit' },
        { text: 'Unterlassung von Angriffshandlungen oder Drohungen sowie der Gewaltanwendung gegen die territoriale Unversehrtheit oder politische Unabhängigkeit eines Landes.', category: 'Friedlichkeit' },
        { text: 'Beilegung aller internationalen Streitigkeiten mit friedlichen Mitteln wie Verhandlung, Vergleich, Schiedsspruch oder gerichtlicher Entscheidung […]', category: 'Friedlichkeit' },
      ],
      solution: 'Eigenständigkeit: keine Einmischung, keine Bündnisse für Großmachtinteressen; Friedlichkeit: keine Gewalt, friedliche Beilegung',
      explanation: 'Die Grundsätze richteten sich gegen Kolonialismus und gegen die Vereinnahmung durch die Blöcke; sie wurden später für die Bewegung der Blockfreien wichtig.',
    }),
    'bandung-text',
  ],
  [
    'akteure',
    'Die Unabhängigkeitsbewegungen wurden von verschiedenen Persönlichkeiten geprägt. Sie verfolgten unterschiedliche Wege.',
    match(
      'Entkolonialisierung: Ordne jeder Person den passenden Zusammenhang zu.',
      [
        ['Mahatma Gandhi', 'gewaltfreier Widerstand in Indien'],
        ['Julius Nyerere', 'erster Regierungschef Tanganjikas, später Tansania'],
        ['Sukarno', 'Ausrufung der Unabhängigkeit Indonesiens 1945'],
        ['Patrice Lumumba', 'erster Ministerpräsident des Kongo'],
      ],
      'erster Präsident Algeriens nach dem Unabhängigkeitskrieg',
      'Hinter jeder Person standen Bewegungen mit vielen Beteiligten.',
    ),
    'personen',
  ],
  [
    'jansen',
    'Die Historiker Jan C. Jansen und Jürgen Osterhammel („Dekolonisation“, 2013) beschreiben die Entkolonialisierung als Prozess, in dem Kolonialmächte ihre institutionelle und rechtliche Herrschaft aufgaben.',
    mc(
      'Jansen und Osterhammel (2013) verstehen Entkolonialisierung als Ende der institutionellen und rechtlichen Kolonialherrschaft. Was bleibt bei dieser Sicht zusätzlich zu prüfen?',
      'Ob wirtschaftliche Abhängigkeiten und politische Einflussnahme nach der Unabhängigkeit fortbestanden.',
      [
        'Ob die Unabhängigkeit ausgehandelt wurde, denn nur erkämpfte Unabhängigkeit beendet die Herrschaft.',
        'Ob die Kolonialmächte ihre Kolonien freiwillig gegründet hatten, bevor sie sie wieder aufgaben.',
        'Ob die neuen Staaten die früheren Kolonialgrenzen behielten, weil davon ihre Souveränität abhängt.',
      ],
      'Formale Souveränität und tatsächliche Unabhängigkeit können auseinanderfallen.',
    ),
    'jansen',
  ],
  [
    'abhaengigkeit',
    'Nach der Unabhängigkeit blieben viele Staaten wirtschaftlich und militärisch verbunden mit früheren Kolonialmächten. Manche Bindungen waren vertraglich geregelt.',
    classify(
      'Erfundene Befunde zu einem jungen Staat: Zeigt der Befund formale Selbstständigkeit oder fortbestehende Abhängigkeit?',
      ['Selbstständigkeit', 'Abhängigkeit'],
      [
        ['Die Regierung wird im Land gewählt und kann Gesetze beschließen', 0],
        ['Der Staat wird Mitglied der Vereinten Nationen', 0],
        ['Die wichtigsten Bergwerke gehören weiter Firmen der früheren Kolonialmacht', 1],
        ['Die frühere Kolonialmacht hält Militärstützpunkte und greift in Krisen ein', 1],
      ],
      'Selbstbestimmung hat rechtliche und materielle Seiten.',
    ),
    'abhaengigkeit',
  ],
  [
    'kongo-krise',
    'Belgien entließ den Kongo 1960 kurzfristig in die Unabhängigkeit. Kurz darauf meuterte die Armee, die rohstoffreiche Provinz Katanga spaltete sich ab, und Ministerpräsident Lumumba wurde 1961 ermordet.',
    mc(
      'Welche Deutung der Kongokrise ab 1960 berücksichtigt innere und äußere Ursachen?',
      'Schwache staatliche Strukturen trafen auf belgische Interessen in Katanga und die Konkurrenz der Blöcke.',
      [
        'Die Krise war im Kern die Folge davon, dass die Unabhängigkeit ohne vorherigen Befreiungskrieg gewährt wurde.',
        'Die Krise wurde im Kern durch UN-Truppen ausgelöst, die gegen den Willen der Regierung in das Land einrückten.',
        'Die Krise ging im Kern von der Sowjetunion aus, die Katanga zur Abspaltung drängte, um Rohstoffe zu sichern.',
      ],
      'Belgien hatte nur sehr wenige Kongolesen in Leitungsaufgaben ausgebildet. Die Regierung hatte die UN selbst um Hilfe gebeten.',
    ),
    'kongo',
  ],
  [
    'tansania',
    'Tanganjika wurde 1961 unabhängig und schloss sich 1964 mit Sansibar zu Tansania zusammen. Julius Nyerere warb 1967 in der Arusha-Erklärung für „Ujamaa“.',
    mc(
      'Nyereres Ujamaa-Politik ab 1967 zielte auf Gemeinschaftsdörfer und Eigenständigkeit. Welches Urteil trennt Ziel und Ergebnis?',
      'Das Ziel war Unabhängigkeit von äußerer Hilfe; Zwangsumsiedlungen und geringe Erträge stellten den Weg in Frage.',
      [
        'Das Ziel war die Rückkehr zu kolonialer Plantagenwirtschaft; die Dörfer erfüllten diesen Zweck vollständig.',
        'Das Ziel war Eingliederung in den westlichen Block; die Dörfer scheiterten am Widerstand der Sowjetunion.',
        'Das Ziel war allein ein rascher industrieller Aufschwung; die Freiwilligkeit der Dorfgründungen sicherte durchweg hohe Ernten.',
      ],
      'In den 1970er Jahren wurden viele Menschen unter Zwang umgesiedelt. Zugleich werden Fortschritte bei Schulbildung und nationalem Zusammenhalt genannt.',
    ),
    'ujamaa',
  ],
  [
    'indonesien',
    'Indonesien erklärte 1945 seine Unabhängigkeit. Die Niederlande wollten zunächst die Kontrolle zurückgewinnen.',
    cause(
      'Indonesien 1942 bis 1949: Verbinde jeden Anlass mit der Folge.',
      [
        ['Japan vertreibt im Krieg die niederländische Verwaltung', 'Die alte Kolonialordnung verliert ihre Selbstverständlichkeit'],
        ['Japan kapituliert und ein Machtvakuum entsteht', 'Sukarno ruft die Unabhängigkeit aus'],
        ['Die Niederlande wollen die Herrschaft zurückgewinnen', 'Es kommt zu jahrelangen Kämpfen und Verhandlungen'],
        ['Die USA und die Vereinten Nationen erhöhen den Druck', 'Die Niederlande übertragen die Souveränität'],
      ],
      'Kampf vor Ort und internationaler Druck wirkten zusammen.',
    ),
    'indonesien',
  ],
  [
    'deutung',
    'Ob Kolonialmächte ihre Kolonien „gaben“ oder ob Völker ihre Unabhängigkeit „erkämpften“, ist eine Frage der Darstellung. Sprache lenkt, wer als handelnd erscheint.',
    source({
      mode: 'text',
      question: 'Erfundene Festrede zur Unabhängigkeit: Welche Sätze stellen die Kolonialmacht, welche die Bevölkerung als handelnd dar?',
      source: example('Festrede zu einem Unabhängigkeitsjubiläum'),
      categories: ['Macht handelt', 'Volk handelt'],
      segments: [
        { text: 'Großzügig überließ die Metropole dem Land die Freiheit.', category: 'Macht handelt' },
        { text: 'Die Regierung in der Hauptstadt setzte den Termin fest.', category: 'Macht handelt' },
        { text: 'Die Gewerkschaften legten die Häfen lahm und erzwangen Gespräche.', category: 'Volk handelt' },
        { text: 'Frauen und Männer organisierten Wahlkämpfe und Versammlungen.', category: 'Volk handelt' },
      ],
      solution: 'Macht: überlassen, Termin festgesetzt; Volk: Streik, Organisation',
      explanation: 'Wer in Sätzen handelt, wird als Urheber der Geschichte dargestellt.',
    }),
    'perspektive',
  ],
  [
    'ursachen',
    'Für das Ende der Kolonialreiche werden Gründe in den Kolonien und Veränderungen in der Weltpolitik genannt. Meist wirkten sie zusammen.',
    classify(
      'Ursachen der Entkolonialisierung nach 1945: Entstand der Faktor vor allem in den Kolonien selbst oder von außen?',
      ['in den Kolonien', 'von außen'],
      [
        ['Unabhängigkeitsparteien gewinnen viele Anhänger', 0],
        ['Streiks und Proteste machen die Herrschaft teuer', 0],
        ['Die europäischen Mächte sind durch den Weltkrieg geschwächt', 1],
        ['Die USA und die Sowjetunion kritisieren den Kolonialismus', 1],
      ],
      'Die Trennung ist vereinfacht: Auch Weltkrieg und Vereinte Nationen wirkten in den Kolonien.',
    ),
    'ursachen',
  ],
])

// ---------------------------------------------------------------------------
// Wahlbereich  Terrorismus
// ---------------------------------------------------------------------------
const TERROR = topic('terror', 'Terrorismus', [
  [
    'waldmann',
    'Der Soziologe Peter Waldmann („Terrorismus. Provokation der Macht“, 1998) beschreibt Terrorismus als planmäßige, schockierende Gewaltanschläge aus dem Untergrund gegen eine politische Ordnung und als Kommunikationsstrategie.',
    mc(
      'Waldmann nennt Terrorismus eine „Kommunikationsstrategie“. Was ist damit gemeint?',
      'Anschläge sollen weniger militärisch siegen als eine Botschaft an Öffentlichkeit und Staat senden.',
      [
        'Die Täter wollen vor allem die Streitkräfte des Gegners im offenen Kampf zahlenmäßig entscheidend schwächen.',
        'Die Gewalt dient nur der Geldbeschaffung, die Erklärungen der Täter sind Nebensache.',
        'Die Täter wollen ein Gebiet besetzen und regieren wie eine Armee in der Schlacht.',
      ],
      'Die Gewalt soll Angst erzeugen und bei möglichen Anhängern Unterstützung wecken.',
    ),
    'definition',
  ],
  [
    'typen',
    'Terroristische Gruppen begründen ihre Gewalt unterschiedlich. Die Grenzen zwischen den Typen sind nicht immer scharf.',
    classify(
      'Ordne jedes Beispiel dem vorherrschenden Motiv zu.',
      ['nationalistisch', 'sozialrevolutionär', 'religiös', 'rechtsextrem'],
      [
        ['Die IRA wollte Nordirland mit Gewalt mit der Republik Irland vereinigen', 0],
        ['Die RAF verstand ihre Morde als Kampf für eine Revolution', 1],
        ['Al-Qaida begründete ihre Anschläge mit einer extremistischen Auslegung des Islam', 2],
        ['Der „Nationalsozialistische Untergrund“ ermordete neun Männer mit Migrationsgeschichte aus rassistischen Motiven sowie eine Polizistin', 3],
      ],
      'Religion, Nation oder Klasse dienen als Rechtfertigung; sie machen die Gewalt nicht legitim. Von den Deutungen der Täter ist keine Religion oder Gruppe als Ganzes betroffen.',
    ),
    'typen',
  ],
  [
    'zeit',
    'Der Nordirlandkonflikt und der internationale Terrorismus des 21. Jahrhunderts liegen zeitlich teils nebeneinander. Beide Fälle lassen sich vergleichen.',
    timeline({
      mode: 'place',
      question: 'Lege vier Ereignisse auf den Zeitstrahl.',
      axis: { min: 1965, max: 2010, step: 1, tickStep: 10 },
      events: [
        { label: 'Blutsonntag in Derry', year: 1972, tolerance: 2 },
        { label: 'Karfreitagsabkommen', year: 1998, tolerance: 1 },
        { label: 'Anschläge in New York und Washington', year: 2001, tolerance: 0 },
        { label: 'IRA erklärt Waffenkampf für beendet', year: 2005, tolerance: 1 },
      ],
      solution: '1972, 1998, 2001, 2005',
      explanation: 'Der Friedensprozess in Nordirland begann vor 2001, die Entwaffnung dauerte danach an.',
    }),
    'zeit',
  ],
  [
    'resolution',
    'Am 28. September 2001, gut zwei Wochen nach den Anschlägen in New York und Washington, nahm der Sicherheitsrat die Resolution 1373 an. Er stützte sich auf Kapitel VII der Charta.',
    source({
      mode: 'text',
      question: 'Resolution 1373 (2001): Welche Sätze begründen nach ihrem Wortlaut eine Pflicht für alle Staaten, welche sind nur eine Aufforderung?',
      source: translated('Sicherheitsrat der Vereinten Nationen', 'Resolution 1373, Ziffern 1 bis 3', 2001, 'eigene Übersetzung aus dem Englischen'),
      categories: ['Pflicht', 'Aufforderung'],
      segments: [
        { text: '[Der Sicherheitsrat] beschließt, dass alle Staaten die Finanzierung terroristischer Handlungen verhüten und bekämpfen werden.', category: 'Pflicht' },
        { text: '[Er] beschließt außerdem, dass alle Staaten die erforderlichen Maßnahmen ergreifen werden, um die Begehung terroristischer Handlungen zu verhüten, namentlich durch frühzeitige Warnung anderer Staaten im Wege des Informationsaustauschs.', category: 'Pflicht' },
        { text: '[Er] fordert alle Staaten auf, Wege zu finden, um den Austausch operativer Informationen zu intensivieren und zu beschleunigen […]', category: 'Aufforderung' },
        { text: '[Er] fordert alle Staaten auf, so bald wie möglich den einschlägigen internationalen Übereinkommen und Protokollen betreffend den Terrorismus beizutreten […]', category: 'Aufforderung' },
      ],
      solution: 'Pflicht: Finanzierung bekämpfen, Vorbeugung und Warnung; Aufforderung: Austausch beschleunigen, Abkommen beitreten',
      explanation: 'Beschlüsse nach Kapitel VII binden alle Mitglieder. Neu war, dass der Rat damit allgemeine Pflichten ohne Bezug auf einen einzelnen Staat auferlegte.',
    }),
    'resolution',
  ],
  [
    'gfa',
    'Das Karfreitagsabkommen von 1998 regelte den Status Nordirlands und den Weg, Streit zu lösen. Mehrere Parteien und zwei Regierungen trugen es.',
    source({
      mode: 'evidence',
      question: 'Karfreitagsabkommen 1998: In welchem Satz verpflichten sich die Unterzeichner selbst auf friedliche Mittel?',
      source: translated('Britische und irische Regierung, Parteien Nordirlands', 'Abkommen von Belfast (Karfreitagsabkommen)', 1998, 'eigene Übersetzung aus dem Englischen'),
      statement: 'Die Beteiligten binden ihr eigenes Handeln, nicht nur das anderer.',
      segments: [
        { text: 'Wir bekräftigen unser vollständiges und uneingeschränktes Bekenntnis zu ausschließlich demokratischen und friedlichen Mitteln bei der Lösung politischer Streitfragen […]', evidence: true },
        { text: '[…] und unseren Widerstand gegen jede Anwendung oder Androhung von Gewalt durch andere für irgendeinen politischen Zweck […]' },
        { text: '[Die beiden Regierungen] erkennen die Legitimität jeder Wahl an, die eine Mehrheit der Bevölkerung Nordirlands über den Status frei trifft […]' },
        { text: '[Die beiden Regierungen] erkennen das Geburtsrecht aller Menschen in Nordirland an, sich als Iren, als Briten oder als beides zu verstehen […]' },
      ],
      solution: 'Das eigene Bekenntnis zu ausschließlich demokratischen und friedlichen Mitteln',
      explanation: 'Das Abkommen verband Gewaltverzicht mit dem Zustimmungsprinzip: Der Status Nordirlands ändert sich nur mit Mehrheit.',
    }),
    'abkommen',
  ],
  [
    'nordirland',
    'Der Konflikt in Nordirland eskalierte Ende der 1960er Jahre. Gewalt ging von republikanischen und loyalistischen Gruppen aus, auch Sicherheitskräfte töteten Zivilisten.',
    cause(
      'Nordirland: Verbinde jeden Anlass mit der Folge.',
      [
        ['Unruhen und Gewalt eskalieren 1969', 'Die britische Regierung entsendet Truppen'],
        ['1972 erschießen britische Soldaten in Derry dreizehn unbewaffnete Menschen', 'Die IRA erhält Zulauf, und die Gewalt wächst'],
        ['1996 bricht die IRA ihre Waffenruhe von 1994 mit einem Anschlag in London', 'Ihre Partei Sinn Féin wird erst nach der erneuten Waffenruhe von 1997 an den Gesprächen beteiligt'],
        ['Die IRA erklärt 2005 den bewaffneten Kampf für beendet', '2007 wird die gemeinsame Selbstverwaltung wieder eingesetzt'],
      ],
      'Der Saville-Bericht von 2010 stellte fest, dass von den 1972 Erschossenen keine Bedrohung ausgegangen war. Ein weiteres Opfer starb später an den Verletzungen.',
    ),
    'nordirland',
  ],
  [
    'ueberreaktion',
    'Der Staat muss Menschen vor Anschlägen schützen. In der Forschung wird beschrieben, dass Terroristen eine harte, ungezielte Antwort des Staates einkalkulieren können.',
    cause(
      'Kalkül der Provokation: Verbinde jeden Schritt mit seiner möglichen Folge.',
      [
        ['Eine Gruppe verübt einen aufsehenerregenden Anschlag', 'Die Regierung gerät unter Druck, sofort Härte zu zeigen'],
        ['Die Polizei geht pauschal gegen ganze Wohnviertel vor', 'Viele Unbeteiligte erleben den Staat als Gegner'],
        ['Unbeteiligte erleben den Staat als Gegner', 'Die Gruppe findet leichter Helfer und neuen Nachwuchs'],
        ['Gerichte verlangen für Eingriffe einen begründeten Verdacht', 'Maßnahmen müssen sich gezielter gegen Verantwortliche richten'],
      ],
      'Die Folgen treten nicht zwangsläufig ein. Sie erklären aber, warum Verhältnismäßigkeit und gerichtliche Kontrolle auch der Sicherheit dienen.',
    ),
    'reaktion',
  ],
  [
    'massnahmen',
    'Demokratien begegnen Terrorismus mit verschiedenen Mitteln. Das Bundesverfassungsgericht hat mehrfach Grenzen gezogen, etwa 2006 beim Luftsicherheitsgesetz.',
    classify(
      'Maßnahmen gegen Terrorismus: Was lässt sich grundsätzlich mit dem Grundgesetz vereinbaren, was nicht?',
      ['vereinbar', 'unvereinbar'],
      [
        ['Telefonüberwachung auf richterliche Anordnung bei schwerem Tatverdacht', 0],
        ['Verbot eines Vereins, gegen das Gerichte angerufen werden können', 0],
        ['Gesetzliche Befugnis zum Abschuss eines entführten Flugzeugs mit Unbeteiligten an Bord', 1],
        ['Haft ohne Anklage und richterliche Prüfung für als gefährlich eingestufte Ausländer', 1],
      ],
      'Das Gericht erklärte 2006 die Abschussermächtigung für nichtig: Der Staat darf Unbeteiligte nicht zum bloßen Mittel machen, um andere zu retten.',
    ),
    'massnahmen',
  ],
  [
    'instrumente',
    'Nach 2001 reagierten Staaten und Organisationen mit verschiedenen Instrumenten. Manche davon sind bis heute umstritten.',
    match(
      'Reaktionen auf den 11. September 2001: Ordne jedem Akteur seinen Schritt zu.',
      [
        ['NATO', 'erstmals in der Geschichte den Bündnisfall feststellen'],
        ['UN-Sicherheitsrat', 'allen Staaten Pflichten gegen Terrorfinanzierung auferlegen'],
        ['Bundestag', 'neue Sicherheitsgesetze beschließen'],
        ['USA', 'Militäreinsatz in Afghanistan beginnen'],
      ],
      'Auflösung der Vereinten Nationen',
      'Die Reaktionen reichten von Recht über Sicherheitsgesetze bis zum Militäreinsatz.',
    ),
    'reaktionen',
  ],
  [
    'krieg-recht',
    'Die US-Regierung sprach nach 2001 von einem „Krieg gegen den Terror“. Ob man Terrorismus als Verbrechen oder als Krieg behandelt, entscheidet darüber, welche Regeln gelten.',
    classify(
      'Gehört die Vorgehensweise zur Logik der Strafverfolgung oder zur Logik des Krieges?',
      ['Strafverfolgung', 'Krieg'],
      [
        ['Verdächtige werden vor einem Gericht nach Strafgesetzen angeklagt', 0],
        ['Für jede Haft muss ein Richter den Haftgrund prüfen', 0],
        ['Gegner werden gezielt angegriffen, ohne dass zuvor eine Festnahme versucht wird', 1],
        ['Gefangene werden ohne Strafurteil bis zum Ende des Konflikts festgehalten', 1],
      ],
      'Am Lager Guantánamo wurde kritisiert, dass Gefangene weder die Rechte von Straftatverdächtigen noch die von Kriegsgefangenen erhielten. Der Oberste Gerichtshof der USA stärkte später ihre Rechte.',
    ),
    'ansatz',
  ],
  [
    'kontaktsperre',
    'Im September 1977 entführte die RAF den Arbeitgeberpräsidenten Hanns Martin Schleyer und ermordete dabei seine Begleiter. Der Bundestag beschloss binnen weniger Wochen das Kontaktsperregesetz.',
    mc(
      'Das Kontaktsperregesetz von 1977 erlaubt, bei akuter Gefahr die Verbindung bestimmter Gefangener untereinander und zur Außenwelt zu unterbrechen. Warum war es rechtsstaatlich umstritten?',
      'Es traf in seiner Anwendung auch den Kontakt zu den Verteidigern und damit ein Kernstück des fairen Verfahrens.',
      [
        'Es erlaubte erstmals in der Bundesrepublik, Verdächtige ohne richterlichen Haftbefehl auf unbestimmte Zeit festzuhalten.',
        'Es stellte die Mitgliedschaft in einer terroristischen Vereinigung rückwirkend unter Strafe.',
        'Es übertrug die Entscheidung über das Leben der Geisel vom Kabinett auf die Gerichte.',
      ],
      'Befürworter verwiesen auf den Verdacht, Inhaftierte steuerten über Anwälte Anschläge. Das Bundesverfassungsgericht billigte das Gesetz 1978.',
    ),
    'kontaktsperre',
  ],
  [
    'afghanistan',
    'Nach dem 11. September 2001 erkannte der Sicherheitsrat in Resolution 1368 das Recht auf Selbstverteidigung an, und die NATO stellte den Bündnisfall fest. Im Oktober begann der Militäreinsatz in Afghanistan.',
    mc(
      'Warum war die Berufung auf Selbstverteidigung gegen die Anschläge vom 11. September völkerrechtlich neuartig und umstritten?',
      'Angreifer war ein nichtstaatliches Netzwerk, die Gewalt aber traf das Gebiet eines Staates, der es beherbergte.',
      [
        'Der Sicherheitsrat hatte die Anschläge zur inneren Angelegenheit der USA erklärt und ein Eingreifen untersagt.',
        'Der Bündnisfall gilt nach dem NATO-Vertrag nur für Angriffe auf das europäische Gebiet der Mitglieder.',
        'Die UN-Charta erlaubt Selbstverteidigung erst, nachdem der Internationale Gerichtshof den Angreifer verurteilt hat.',
      ],
      'Das Selbstverteidigungsrecht war vor allem auf Angriffe von Staaten bezogen. Wie weit die Duldung von Terroristen einem Staat zurechenbar ist, blieb strittig.',
    ),
    'afghanistan',
  ],
  [
    'urteil',
    'Gelegentlich wird gesagt, der eine Terrorist sei des anderen Freiheitskämpfer. Ein Urteil braucht Kriterien.',
    multi(
      'Welche Kriterien helfen, terroristische Gewalt von anderem Widerstand zu unterscheiden? Wähle alle zutreffenden.',
      ['ob gezielt Unbeteiligte angegriffen werden', 'ob Angst in der Bevölkerung erzeugt werden soll', 'ob friedliche Wege offenstanden und genutzt wurden'],
      ['allein die Selbstbezeichnung der Gruppe als „Freiheitsbewegung“', 'allein die Frage, ob die eigene Regierung die Ziele gutheißt'],
      'Die Selbstdarstellung einer Gruppe ist kein Beweis; geprüft werden Mittel, Ziele und Umstände.',
    ),
    'kriterien',
  ],
  [
    'schleyer-urteil',
    'Während der Entführung Hanns Martin Schleyers 1977 beantragte dessen Familie beim Bundesverfassungsgericht, die Regierung solle die Forderungen der RAF erfüllen. Das Gericht lehnte ab; Schleyer wurde kurz darauf ermordet.',
    source({
      mode: 'text',
      question: 'Entscheidung des Bundesverfassungsgerichts im Fall Schleyer 1977: Welche Sätze nennen eine Pflicht des Staates, welche begründen seinen Entscheidungsspielraum?',
      source: original('Bundesverfassungsgericht', 'Urteil vom 16. Oktober 1977 (Schleyer)', 1977, 'BVerfGE 46, 160'),
      categories: ['Schutzpflicht', 'Spielraum'],
      segments: [
        { text: 'Art. 2 Abs. 2 Satz 1 in Verbindung mit Art. 1 Abs. 1 Satz 2 GG verpflichtet den Staat, jedes menschliche Leben zu schützen.', category: 'Schutzpflicht' },
        { text: 'Wie die staatlichen Organe ihre Verpflichtung zu einem effektiven Schutz des Lebens erfüllen, ist von ihnen grundsätzlich in eigener Verantwortung zu entscheiden.', category: 'Spielraum' },
        { text: 'Das Grundgesetz begründet eine Schutzpflicht nicht nur gegenüber dem Einzelnen, sondern auch gegenüber der Gesamtheit aller Bürger.', category: 'Schutzpflicht' },
        { text: 'Darüber hinaus kann eine solche Festlegung insbesondere deshalb nicht von Verfassungs wegen erfolgen, weil dann die Reaktion des Staates für Terroristen von vornherein kalkulierbar würde.', category: 'Spielraum' },
      ],
      solution: 'Schutzpflicht: jedes Leben, auch die Gesamtheit; Spielraum: eigene Verantwortung der Organe, keine berechenbare Reaktion',
      explanation: 'Die Pflicht gegenüber dem Entführten und gegenüber allen Bürgern standen gegeneinander. Ein Gericht schrieb der Regierung deshalb kein bestimmtes Mittel vor.',
    }),
    'schleyer',
  ],
  [
    'nsu',
    'Von 2000 bis 2007 ermordete der rechtsextreme „Nationalsozialistische Untergrund“ neun Männer mit Migrationsgeschichte und eine Polizistin. Bekannt wurde die Gruppe erst 2011.',
    mc(
      'Was gilt als zentrales Versagen der Ermittlungen zu den Morden des NSU bis 2011?',
      'Ein rassistisches Motiv wurde lange nicht ernsthaft verfolgt, stattdessen gerieten Angehörige der Opfer unter Verdacht.',
      [
        'Die Taten wurden sofort als rechtsextrem erkannt, die bekannten Täter aber mangels Gesetzen nicht angeklagt.',
        'Die Ermittler hielten die Gruppe für eine ausländische Organisation und überließen den Fall anderen Staaten.',
        'Die Behörden verschwiegen den Familien die Hintergründe der Morde, um laufende Gerichtsverfahren gegen die Täter nicht zu stören.',
      ],
      'Untersuchungsausschüsse kritisierten Ermittlungsfehler bei Polizei und Verfassungsschutz. Die Perspektive der Angehörigen wurde erst spät gehört.',
    ),
    'nsu',
  ],
])

export const GESCHICHTE_OS_LK12_LB1C_GENERATORS: Record<string, Topic['generate']> = {
  'ge-lk12-lb1-international': WEST,
  'ge-lk12-lb1-wirtschaft': EUROPA,
  'ge-lk12-lb1-quellen': OSTPOLITIK,
  'ge-lk12-lb1-erinnerung': KSZE,
  'ge-lk12-lb1-religion': FRIEDEN,
  'ge-lk12-lb1-kontinuitaet': EINHEIT,
  'ge-lk12-lb1-geschlecht': KONFLIKTE,
  'ge-lk12-lbw-voelkerrecht__neu': VOELKERRECHT,
  'ge-lk12-lbw-entkolonialisierung__neu': ENTKOLONIALISIERUNG,
  'ge-lk12-lbw-terror__neu': TERROR,
}
