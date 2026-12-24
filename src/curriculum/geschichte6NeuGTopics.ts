/**
 * Geschichte K6, Lernbereich 3 „Religionen und Kulturen“: neue Aufgaben (`__neu`-Kopien, Paket G).
 * Gesperrt bis zur Freigabe. Belege: docs/lehrplan-mapping/geschichte-belege-g.md
 *
 * Glaubensaussagen sind als solche gekennzeichnet („Nach christlichem Glauben …“).
 * Selbst geschriebene Quellentexte tragen den Hinweis „erfundener Beispieltext“.
 */
import type { Rng } from '../lib/rng'
import {
  bioFw,
  classifySlotsTask,
  matchTermsTask,
  mcTask,
  multiPickTask,
  pick,
  shuffle,
  sortChronologyTask,
} from './biologieHelpers'
import { historyMapTask } from './historyMapTaskHelpers'
import { sourceAnalysisTask } from './sourceAnalysisTaskHelpers'
import { causeEffectTask, textTask } from './taskHelpers'
import { timelineTask } from './timelineTaskHelpers'
import type { Fachwissen, Task, Topic } from './types'

type Build = (rng: Rng) => Task
/** [Schlüssel, Fachwissen, Aufgabe, gemeinsamer Fakt (höchstens einmal je Runde)] */
type Entry = [key: string, fachwissen: Fachwissen, build: Build, fact?: string]

const pool =
  (topic: string, entries: Entry[]): Topic['generate'] =>
  (rng) => {
    const [key, fachwissen, build, fact] = pick(rng, entries)
    const task = build(rng)
    return {
      ...task,
      fachwissen,
      dedupeKey: `ge:k6g:${topic}:${key}`,
      contentIds: [`ge:k6g:${topic}:${fact ?? key}`],
    }
  }

const wiki = (title: string, text: string): Fachwissen =>
  bioFw(text, `Wikipedia: ${title}`, `https://de.wikipedia.org/wiki/${encodeURIComponent(title.replace(/ /g, '_'))}`)

/* Platzhalter: `pool` setzt das Fachwissen jeder Aufgabe. */
const NONE: Fachwissen = { text: '', quelle: '', url: '' }

const mc = (question: string, correct: string, wrong: string[], explanation: string): Build => (rng) =>
  mcTask(rng, { question, correct, wrong, explanation, fachwissen: NONE })

const multi = (question: string, correct: string[], wrong: string[], explanation: string): Build => (rng) =>
  multiPickTask(rng, { question, correct, wrong, explanation, fachwissen: NONE })

const match = (
  question: string,
  pairs: Array<[string, string]>,
  distractor: string,
  explanation: string,
): Build => (rng) =>
  matchTermsTask(rng, {
    question,
    terms: pairs.map((p) => p[0]),
    meanings: pairs.map((p) => p[1]),
    distractor,
    solution: pairs.map((p) => `${p[0]} – ${p[1]}`).join('; '),
    explanation,
    fachwissen: NONE,
  })

/** `items`: [Aussage, Index der Kategorie] */
const classify = (
  question: string,
  categories: string[],
  items: Array<[string, number]>,
  explanation: string,
): Build => (rng) => {
  const mixed = shuffle(rng, items)
  return classifySlotsTask(rng, {
    question,
    slotLabels: categories,
    itemLabels: mixed.map((i) => i[0]),
    correctSlots: mixed.map((i) => i[1]),
    solution: items.map((i) => `${i[0]}: ${categories[i[1]]}`).join('; '),
    explanation,
    fachwissen: NONE,
  })
}

const sort = (question: string, labels: string[], explanation: string): Build => (rng) =>
  sortChronologyTask(rng, {
    question,
    labels,
    solution: labels.join(' → '),
    explanation,
    fachwissen: NONE,
  })

const cause = (question: string, pairs: Array<[string, string]>, explanation: string): Build => (rng) => {
  const left = shuffle(rng, pairs.map((p, i) => ({ id: `u${i}`, label: p[0] })))
  const right = shuffle(rng, pairs.map((p, i) => ({ id: `f${i}`, label: p[1] })))
  return causeEffectTask({
    question,
    left,
    right,
    correctLinks: Object.fromEntries(pairs.map((_, i) => [`u${i}`, `f${i}`])),
    solution: pairs.map((p) => `${p[0]} → ${p[1]}`).join('; '),
    explanation,
  })
}

const write = (question: string, accepted: string[], explanation: string): Build => () =>
  textTask({ question, accepted, solution: accepted[0]!, explanation })

/* ------------------------------------------------------------------ Überblick */

const REL_FW = {
  drei: wiki(
    'Abrahamitische Religionen',
    'Die drei Religionen sind im Gebiet des östlichen Mittelmeers und Arabiens entstanden. Sie haben Gemeinsamkeiten und deutliche Unterschiede. In jeder dieser Religionen gibt es außerdem mehrere Richtungen.',
  ),
  praxis: wiki(
    'Gotteshaus',
    'Religionen prägen den Alltag durch Gebete, Feste und feste Tage in der Woche. Gläubige treffen sich in eigenen Gebäuden. Wie streng jemand die Regeln befolgt, ist von Mensch zu Mensch verschieden.',
  ),
  zeit: wiki(
    'Kalender',
    'Ein Kalender braucht einen Startpunkt, von dem aus die Jahre gezählt werden. Religionen haben dafür Ereignisse gewählt, die ihnen besonders wichtig sind. Deshalb kann dasselbe Jahr verschiedene Zahlen tragen.',
  ),
  ort: wiki(
    'Pilgerreise',
    'Heilige Orte erinnern Gläubige an wichtige Ereignisse ihrer Religion. Manche Menschen reisen als Pilger weit, um sie zu besuchen. Wer über einen solchen Ort herrschte, war deshalb oft umstritten.',
  ),
}

const religionen = pool('rel', [
  [
    'match-schrift',
    REL_FW.drei,
    match(
      'Ordne jeder Religion ihre heilige Schrift zu.',
      [
        ['Judentum', 'Tora und weitere Bücher der hebräischen Bibel'],
        ['Christentum', 'Bibel mit Altem und Neuem Testament'],
        ['Islam', 'Koran in arabischer Sprache'],
      ],
      'Sammlung der Urkunden eines Bischofs',
      'Die Tora gehört zum Judentum, die Bibel aus zwei Testamenten zum Christentum und der Koran zum Islam.',
    ),
    'schrift',
  ],
  [
    'match-haus',
    REL_FW.praxis,
    match(
      'Wo treffen sich die Gläubigen zum Gebet oder Gottesdienst?',
      [
        ['Juden', 'Synagoge'],
        ['Christen', 'Kirche'],
        ['Muslime', 'Moschee'],
      ],
      'Rathaus',
      'Jüdische Gemeinden treffen sich in der Synagoge, christliche in der Kirche und muslimische in der Moschee.',
    ),
  ],
  [
    'class-feste',
    REL_FW.praxis,
    classify(
      'Zu welcher Religion gehört das Fest?',
      ['Judentum', 'Christentum', 'Islam'],
      [
        ['Pessach: Erinnerung an den Auszug aus Ägypten', 0],
        ['Ostern: Feier der Auferstehung Jesu', 1],
        ['Fest des Fastenbrechens am Ende des Ramadan', 2],
        ['Weihnachten: Feier der Geburt Jesu', 1],
        ['Jom Kippur: Versöhnungstag mit Fasten', 0],
        ['Opferfest während der Zeit der Pilgerfahrt', 2],
      ],
      'Pessach und Jom Kippur sind jüdisch, Ostern und Weihnachten christlich, Fastenbrechen und Opferfest islamisch.',
    ),
  ],
  [
    'class-tag',
    REL_FW.praxis,
    classify(
      'Welcher Wochentag ist besonders hervorgehoben? Ordne die Aussagen zu.',
      ['Freitag', 'Samstag', 'Sonntag'],
      [
        ['Muslime kommen zum gemeinsamen Gebet in die Moschee', 0],
        ['Juden halten den Sabbat als Ruhetag', 1],
        ['Christen erinnern an die Auferstehung Jesu', 2],
      ],
      'Das Freitagsgebet ist islamisch. Der Sabbat beginnt am Freitagabend und dauert bis Samstagabend. Christen feiern den Sonntag.',
    ),
  ],
  [
    'class-gemeinsam',
    REL_FW.drei,
    classify(
      'Gilt das für alle drei Religionen oder nur für eine?',
      ['alle drei', 'nur Christentum', 'nur Islam'],
      [
        ['Glaube an einen einzigen Gott', 0],
        ['Abraham ist ein wichtiges Vorbild', 0],
        ['Eine heilige Schrift wird gelesen und ausgelegt', 0],
        ['Jesus gilt als Sohn Gottes', 1],
        ['Mohammed gilt als letzter Prophet', 2],
      ],
      'Ein Gott, Abraham und eine heilige Schrift verbinden die drei. Jesus als Sohn Gottes ist christlicher Glaube, Mohammed als letzter Prophet islamischer Glaube.',
    ),
    'gemeinsam',
  ],
  [
    'sort-entstehung',
    REL_FW.drei,
    sort(
      'In welcher Reihenfolge sind die Religionen entstanden? Beginne mit der ältesten.',
      ['Judentum', 'Christentum', 'Islam'],
      'Das Judentum ist die älteste der drei. Das Christentum entstand im 1. Jahrhundert aus dem Judentum heraus, der Islam im 7. Jahrhundert.',
    ),
  ],
  [
    'tl-entstehung',
    REL_FW.zeit,
    () =>
      timelineTask({
        mode: 'place',
        question: 'Lege die Ereignisse auf den Zeitstrahl.',
        axis: { min: -100, max: 650, step: 1, tickStep: 100 },
        events: [
          { label: 'Mohammed zieht nach Medina', year: 622, tolerance: 40 },
          { label: 'Jesus wirkt in Galiläa', year: 30, tolerance: 40 },
          { label: 'Kaisererlass für das Christentum', year: 380, tolerance: 40 },
        ],
        solution: 'um 30 Jesus, 380 Kaisererlass, 622 Auszug nach Medina',
        explanation: 'Jesus wirkte um das Jahr 30. 380 verlangte Kaiser Theodosius von den Menschen im Römischen Reich, dem christlichen Bekenntnis von Nizäa zu folgen. Mohammed zog 622 nach Medina.',
      }),
    'zeitrechnung',
  ],
  [
    'map-orte',
    REL_FW.ort,
    () =>
      historyMapTask({
        mode: 'select',
        names: true,
        map: 'vorderasien',
        question: 'Tippe die Stadt an, die Juden, Christen und Muslimen heilig ist.',
        places: ['jerusalem', 'babylon', 'damaskus', 'mekka'],
        targets: ['jerusalem'],
        solution: 'Jerusalem',
        explanation: 'In Jerusalem liegen die Westmauer des Tempelbergs, die Grabeskirche und der Felsendom.',
      }),
    'jerusalem',
  ],
  [
    'class-orte',
    REL_FW.ort,
    classify(
      'Welcher Religion ist der Ort in Jerusalem vor allem heilig?',
      ['Judentum', 'Christentum', 'Islam'],
      [
        ['Westmauer (Klagemauer)', 0],
        ['Grabeskirche', 1],
        ['Felsendom und Al-Aqsa-Moschee', 2],
      ],
      'Die Westmauer ist ein Rest der Tempelanlage, die Grabeskirche erinnert nach christlichem Glauben an Tod und Auferstehung Jesu, Felsendom und Al-Aqsa sind islamische Heiligtümer.',
    ),
    'jerusalem',
  ],
  [
    'sa-vergleich',
    REL_FW.praxis,
    () =>
      sourceAnalysisTask({
        mode: 'text',
        question: 'Drei Kinder erzählen. Ordne die Sätze, die etwas über eine Religion verraten, der passenden Religion zu.',
        source: {
          author: 'TaskTrophy',
          title: 'Drei Kinder über ihren Alltag',
          year: 2026,
          reference: 'erfundener Beispieltext',
          kind: 'example',
        },
        categories: ['Judentum', 'Christentum', 'Islam'],
        segments: [
          { text: 'Am Freitagabend zünden wir zu Hause die Sabbatkerzen an.', category: 'Judentum' },
          { text: 'Mein Hund heißt Bello.' },
          { text: 'Vor Ostern bemalen wir Eier und gehen in die Kirche.', category: 'Christentum' },
          { text: 'Im Ramadan isst mein Vater erst nach Sonnenuntergang.', category: 'Islam' },
          { text: 'Am Wochenende spiele ich Fußball.' },
          { text: 'Mein Onkel pilgerte nach Mekka.', category: 'Islam' },
        ],
        solution: 'Satz 1 Judentum, Satz 3 Christentum, Sätze 4 und 6 Islam',
        explanation: 'Sabbat, Ostern, Ramadan und die Pilgerfahrt nach Mekka zeigen die jeweilige Religion.',
      }),
  ],
  [
    'ce-gemeinsam',
    REL_FW.zeit,
    cause(
      'Welches Ereignis ist der Ausgangspunkt welcher Zeitrechnung?',
      [
        ['Erschaffung der Welt nach religiöser Überlieferung', 'Startpunkt des jüdischen Kalenders'],
        ['Geburt Jesu nach einer späteren Berechnung', 'Startpunkt der christlichen Zeitrechnung'],
        ['Auszug Mohammeds nach Medina', 'Startpunkt des islamischen Kalenders'],
      ],
      'Der jüdische Kalender zählt ab der Erschaffung der Welt, wie sie die Überlieferung berechnet, der christliche ab der Geburt Jesu, der islamische ab der Hidschra im Jahr 622.',
    ),
    'zeitrechnung',
  ],
  [
    'write-hidschra',
    REL_FW.zeit,
    write(
      'Mit welchem Jahr christlicher Zeitrechnung beginnt der islamische Kalender?',
      ['622', '622 n. Chr.'],
      'Der islamische Kalender zählt ab der Hidschra, dem Auszug von Mekka nach Medina im Jahr 622.',
    ),
    'zeitrechnung',
  ],
  [
    'write-abraham',
    REL_FW.drei,
    write(
      'Wie heißt der Stammvater, auf den sich Juden, Christen und Muslime berufen?',
      ['Abraham', 'Ibrahim'],
      'Alle drei Religionen erzählen von Abraham und seinem Vertrauen auf den einen Gott. Man nennt sie deshalb abrahamitisch.',
    ),
    'gemeinsam',
  ],
  [
    'mc-vergleich',
    REL_FW.zeit,
    mc(
      'Dasselbe Jahr hat im islamischen Kalender eine kleinere Zahl als im christlichen. Woran liegt das vor allem?',
      'Die Zählung beginnt erst später',
      ['Die Zählung läuft rückwärts', 'Die Jahre haben nur sechs Monate', 'Jedes zehnte Jahr fehlt'],
      'Der islamische Kalender beginnt 622. Seine Mondjahre sind zwar etwas kürzer, der Hauptunterschied ist aber der Startpunkt.',
    ),
    'zeitrechnung',
  ],
  [
    'multi-schrift',
    REL_FW.drei,
    multi(
      'Welche Aussagen über das Verhältnis der Religionen treffen zu?',
      ['Jesus und seine ersten Anhänger waren Juden', 'Der Koran erzählt auch von Mose und Jesus'],
      ['Das Christentum entstand erst nach dem Islam', 'Nur eine der drei kennt heilige Schriften'],
      'Das Christentum ging aus dem Judentum hervor. Der Koran nennt viele Gestalten, die auch in der Bibel vorkommen.',
    ),
  ],
])

/* ------------------------------------------------------------------ Juden */

const JUD_FW = {
  recht: wiki(
    'Privileg (Recht)',
    'Im Mittelalter galt nicht für alle Menschen dasselbe Recht. Herrscher stellten Gruppen eigene Urkunden aus, in denen Erlaubnisse und Pflichten standen. Solche Zusagen konnten später auch gebrochen werden.',
  ),
  schum: wiki(
    'SchUM-Städte',
    'Am Rhein lebten seit dem Hochmittelalter bedeutende jüdische Gemeinden. Ihre Gelehrten tauschten sich aus und wurden weit über die Region hinaus um Rat gefragt. Bauten und Friedhöfe aus dieser Zeit sind teilweise erhalten.',
  ),
  beruf: wiki(
    'Geschichte der Juden in Deutschland',
    'Welche Arbeit jemand ausüben durfte, hing im Mittelalter stark von Regeln anderer ab. Städte und Handwerksverbände bestimmten, wer bei ihnen mitmachen konnte. Juden hatten deshalb oft nur eine begrenzte Auswahl.',
  ),
  leben: wiki(
    'Judentum',
    'Eine jüdische Gemeinde organisierte vieles selbst, vom Gebet bis zum Unterricht. Regeln für Speisen und Ruhetage prägten den Alltag. Zugleich handelten und sprachen Juden täglich mit ihren christlichen Nachbarn.',
  ),
}

const juden = pool('jud', [
  [
    'sa-speyer',
    JUD_FW.recht,
    () =>
      sourceAnalysisTask({
        mode: 'text',
        question: 'Bischof Rüdiger von Speyer stellte 1084 Juden eine Urkunde aus. Ordne die Sätze ein.',
        source: {
          author: 'Bischof Rüdiger Huzmann von Speyer',
          title: 'Privileg für die Juden in Speyer (gekürzt, sinngemäß übersetzt)',
          year: 1084,
          reference: 'Internet Medieval Sourcebook, Charter of the Bishop of Speyer 1084',
          kind: 'translation',
        },
        categories: ['Absicht', 'Schutz', 'Recht', 'Pflicht'],
        segments: [
          { text: 'Ich glaubte, das Ansehen unseres Ortes tausendfach zu vergrößern, wenn ich auch Juden ansiedelte.', category: 'Absicht' },
          { text: 'Ich umgab ihr Viertel mit einer Mauer, damit die Menge sie nicht so leicht bedrängt.', category: 'Schutz' },
          { text: 'Sie dürfen Gold und Silber wechseln und Waren kaufen und verkaufen.', category: 'Recht' },
          { text: 'Für das Land sollen sie jedes Jahr dreieinhalb Pfund Speyrer Geld an die Geistlichen zahlen.', category: 'Pflicht' },
          { text: 'Ich gab ihnen Land der Kirche für einen Friedhof.', category: 'Recht' },
        ],
        solution: '1 Absicht, 2 Schutz, 3 Recht, 4 Pflicht, 5 Recht',
        explanation: 'Der Bischof wollte seine Stadt stärken. Er versprach Schutz und Rechte. Für das Land verlangte er eine jährliche Abgabe.',
      }),
    'speyer',
  ],
  [
    'sa-beleg',
    JUD_FW.recht,
    () =>
      sourceAnalysisTask({
        mode: 'evidence',
        question: 'Lies die Sätze aus der Urkunde von 1084.',
        statement: 'Der Bischof versprach sich von der Ansiedlung einen Nutzen für den Ort und seine Kirche.',
        source: {
          author: 'Bischof Rüdiger Huzmann von Speyer',
          title: 'Privileg für die Juden in Speyer (gekürzt, sinngemäß übersetzt)',
          year: 1084,
          reference: 'Internet Medieval Sourcebook, Charter of the Bishop of Speyer 1084',
          kind: 'translation',
        },
        segments: [
          { text: 'Ich wollte das Ansehen unseres Ortes tausendfach vergrößern.', evidence: true },
          { text: 'Ich gab ihnen Land der Kirche für einen Friedhof.' },
          { text: 'Jedes Jahr sollen sie dreieinhalb Pfund Speyrer Geld an die Geistlichen der Kirche zahlen.', evidence: true },
          { text: 'Ihr Vorsteher darf Streit unter ihnen entscheiden.' },
        ],
        solution: 'Sätze 1 und 3',
        explanation: 'Mehr Ansehen für den Ort und eine jährliche Zahlung an die Geistlichen sind ein Nutzen für Stadt und Kirche.',
      }),
    'speyer',
  ],
  [
    'map-schum',
    JUD_FW.schum,
    () =>
      historyMapTask({
        mode: 'select',
        names: true,
        map: 'mitteleuropa',
        question: 'Tippe die drei SchUM-Städte am Rhein an.',
        places: ['speyer', 'worms', 'mainz', 'trier', 'strassburg', 'fulda'],
        targets: ['speyer', 'worms', 'mainz'],
        window: [6.2, 48.4, 10, 50.8],
        solution: 'Speyer, Worms und Mainz',
        explanation: 'SchUM steht für die hebräischen Namen von Speyer, Worms und Mainz. Ihre Stätten sind seit 2021 Welterbe.',
      }),
    'schum',
  ],
  [
    'write-schum',
    JUD_FW.schum,
    write(
      'Der Kurzname „SchUM“ fasst drei Städte zusammen. Eine liegt am Rhein gegenüber von Wiesbaden. Wie heißt sie?',
      ['Mainz'],
      'Das M steht für Magenza, das ist Mainz. Dazu kommen Schpira (Speyer) und Warmaisa (Worms).',
    ),
    'schum',
  ],
  [
    'match-begriffe',
    JUD_FW.leben,
    match(
      'Ordne die Begriffe aus dem jüdischen Gemeindeleben zu.',
      [
        ['Rabbiner', 'Gelehrter, der die religiösen Regeln auslegt'],
        ['Mikwe', 'Bad mit natürlichem Wasser für die rituelle Reinigung'],
        ['Sabbat', 'wöchentlicher Ruhetag'],
      ],
      'Zusammenschluss von Fernhändlern an der Ostsee',
      'Rabbiner lehren und entscheiden Fragen, die Mikwe dient der rituellen Reinigung, der Sabbat ist der Ruhetag.',
    ),
  ],
  [
    'bild-mikwe',
    JUD_FW.leben,
    () =>
      sourceAnalysisTask({
        mode: 'image',
        question: 'Mikwe in Speyer, ein Tauchbad für die rituelle Reinigung: Was zeigen die markierten Stellen?',
        source: { author: 'Unbekannte Baumeister', title: 'Mikwe im Judenhof Speyer, Blick in den Badeschacht', year: '12. Jahrhundert', reference: 'Judenhof Speyer', kind: 'original' },
        image: { src: '/history/ge-k6-judenbad-speyer.jpg', alt: 'Blick von oben in einen tiefen Raum aus Stein', attribution: 'Chris 73, CC BY-SA 3.0, Wikimedia Commons', width: 960, height: 657 },
        points: [
          { x: 20, y: 80, meaning: 'Wasser zum Untertauchen' },
          { x: 50, y: 68, meaning: 'Steinstufen, die nach unten führen' },
          { x: 80, y: 50, meaning: 'Öffnung mit rundem Bogen' },
        ],
        distractors: ['Schrein für die Torarollen', 'Lesepult für die Tora'],
        solution: 'Wasser, Steinstufen, Öffnung mit rundem Bogen',
        explanation: 'Über Stufen stieg man hinab und tauchte ganz im Wasser unter. Dafür reicht der Schacht tief in den Boden.',
      }),
    'mikwe',
  ],
  [
    'write-mikwe',
    JUD_FW.leben,
    write(
      'Wie nennt man das jüdische Tauchbad für die rituelle Reinigung?',
      ['Mikwe', 'die Mikwe', 'Mikwa', 'Mikweh'],
      'Die Mikwe wird mit natürlichem Wasser gespeist. In Speyer ist eine sehr alte Mikwe erhalten.',
    ),
    'mikwe',
  ],
  [
    'ce-beruf',
    JUD_FW.beruf,
    cause(
      'Warum arbeiteten viele Juden in bestimmten Berufen? Verbinde Ursache und Folge.',
      [
        ['Zünfte nehmen nur Christen auf', 'Juden können die meisten Handwerke nicht ausüben'],
        ['Die Kirche verbietet Christen, Zinsen zu nehmen', 'Juden werden als Geldverleiher gebraucht'],
        ['Manche jüdische Kaufleute haben Verwandte in anderen Städten', 'Sie können über große Entfernungen Handel treiben'],
      ],
      'Die Berufe waren vor allem eine Folge von Verboten und Gelegenheiten, nicht einer besonderen Eigenschaft.',
    ),
    'beruf',
  ],
  [
    'mc-geldverleih',
    JUD_FW.beruf,
    mc(
      'Wie erklärt man am besten, dass manche Juden im Mittelalter Geld verliehen?',
      'Andere Berufe waren ihnen oft verschlossen',
      ['Ein Kaiser befahl allen Juden diesen Beruf', 'In den Städten gab es sonst keine Arbeit', 'Juden durften in den Städten nicht handeln'],
      'Zünfte schlossen Juden aus, und Christen sollten keine Zinsen nehmen. Nur ein Teil der Juden verlieh Geld, viele waren arm.',
    ),
    'beruf',
  ],
  [
    'class-leistung',
    JUD_FW.leben,
    classify(
      'Zu welchem Bereich gehört das Beispiel?',
      ['Gelehrsamkeit', 'Handel', 'Medizin'],
      [
        ['Raschi erklärt Bibel und Talmud', 0],
        ['Maimonides ordnet das jüdische Recht', 0],
        ['Kaufleute aus Mainz bringen Waren von Messen mit', 1],
        ['Ein jüdischer Arzt behandelt den Haushalt eines Fürsten', 2],
      ],
      'Juden wirkten in Wissenschaft, Handel und Heilkunde mit.',
    ),
  ],
  [
    'mc-raschi',
    JUD_FW.schum,
    mc(
      'Der Gelehrte Raschi studierte in Worms und Mainz. Wofür ist er bis heute berühmt?',
      'Für Erklärungen zu Bibel und Talmud',
      ['Für den Bau des Doms zu Speyer', 'Für eine Karte der Handelswege', 'Für die Gründung einer Zunft'],
      'Raschis Kommentare werden bis heute mit dem Bibel- und Talmudtext gedruckt.',
    ),
  ],
  [
    'class-recht',
    JUD_FW.recht,
    classify(
      'Erlaubnis oder Einschränkung?',
      ['Erlaubnis', 'Einschränkung'],
      [
        ['eine eigene Gemeinde mit eigenem Gericht führen', 0],
        ['einen Friedhof anlegen', 0],
        ['mit Waren handeln', 0],
        ['keiner christlichen Zunft beitreten dürfen', 1],
        ['ab 1215 nach Kirchenbeschluss besondere Kleidung tragen', 1],
        ['nur gegen Abgaben unter dem Schutz eines Herrn leben', 1],
      ],
      'Juden erhielten Rechte, waren aber Christen nicht gleichgestellt.',
    ),
  ],
  [
    'sort-speyer',
    JUD_FW.schum,
    sort(
      'Bringe die Ereignisse in die richtige Reihenfolge.',
      [
        'Raschi kommt zum Studium an den Rhein',
        'Bischof Rüdiger stellt den Juden in Speyer ein Privileg aus',
        'Überfälle von Kreuzfahrern treffen die Gemeinden am Rhein',
        'Die SchUM-Stätten werden Welterbe',
      ],
      'Raschi studierte um 1055, das Privileg stammt von 1084, die Überfälle von 1096, der Welterbetitel von 2021.',
    ),
  ],
  [
    'tl-daten',
    JUD_FW.schum,
    () =>
      timelineTask({
        mode: 'place',
        question: 'Lege die Ereignisse auf den Zeitstrahl.',
        axis: { min: 900, max: 1300, step: 1, tickStep: 100 },
        events: [
          { label: 'Konzil: Kleiderregel für Juden', year: 1215, tolerance: 30 },
          { label: 'Raschi wird geboren', year: 1040, tolerance: 15 },
          { label: 'Privileg für die Juden in Speyer', year: 1084, tolerance: 20 },
        ],
        solution: 'um 1040 Raschi, 1084 Privileg, 1215 Kleiderordnung',
        explanation: 'Auf die Blüte der Gemeinden am Rhein folgten neue Einschränkungen.',
      }),
  ],
  [
    'multi-mitgestalter',
    JUD_FW.leben,
    multi(
      'Was zeigt, dass Juden mittelalterliche Städte mitgestalteten?',
      ['Sie knüpften Handelsverbindungen in ferne Länder', 'Ihre Ärzte behandelten auch christliche Kranke'],
      ['Sie lebten ohne jeden Kontakt zu ihren Nachbarn', 'Sie durften in jeder Zunft Meister werden'],
      'Handel und Heilkunde zeigen Beiträge zum Stadtleben. Höchste Ämter blieben Juden meist verschlossen.',
    ),
  ],
  [
    'sa-gemeinde',
    JUD_FW.leben,
    () =>
      sourceAnalysisTask({
        mode: 'text',
        question: 'Ein Mädchen erzählt aus einer Stadt im Mittelalter. Ordne die Sätze ein.',
        source: {
          author: 'TaskTrophy',
          title: 'Ein Tag im jüdischen Viertel',
          year: 2026,
          reference: 'erfundener Beispieltext',
          kind: 'example',
        },
        categories: ['Religion und Lernen', 'Arbeit und Handel'],
        segments: [
          { text: 'Mein Bruder lernt Hebräisch, um die Tora zu lesen.', category: 'Religion und Lernen' },
          { text: 'Heute Morgen hat es geregnet.' },
          { text: 'Mutter verkauft Tuch an eine christliche Nachbarin.', category: 'Arbeit und Handel' },
          { text: 'Vater ist mit Gewürzen zur Messe gereist.', category: 'Arbeit und Handel' },
          { text: 'Am Abend geht die Familie in die Synagoge.', category: 'Religion und Lernen' },
          { text: 'Die Katze schläft am Herd.' },
        ],
        solution: 'Sätze 1 und 5 Religion und Lernen, Sätze 3 und 4 Arbeit und Handel',
        explanation: 'Gemeinde und Glaube prägten das Leben, die Arbeit verband Juden mit ihrer Umgebung.',
      }),
  ],
])

/* ------------------------------------------------------------------ Verfolgung */

const VER_FW = {
  pest: wiki(
    'Schwarzer Tod',
    'Die Pest wird durch Bakterien übertragen, was man im Mittelalter nicht wissen konnte. Viele Menschen suchten aus Angst nach Schuldigen. Seuchen treffen Menschen aller Religionen.',
  ),
  gewalt: wiki(
    'Judenfeindlichkeit',
    'Feindschaft gegen Juden hatte im Mittelalter religiöse und wirtschaftliche Gründe. Gerüchte ohne Beweis konnten rasch zu Gewalt führen. Manche Menschen halfen auch oder widersprachen öffentlich.',
  ),
  schutz: wiki(
    'Kammerknechtschaft',
    'Juden standen unter dem Schutz eines Herrschers und zahlten dafür. Ob dieser Schutz wirkte, hing von Macht und Willen des Herrn ab. Manchmal verdienten Herren auch daran, ihn aufzugeben.',
  ),
  ort: wiki(
    'Judengasse',
    'In vielen Städten lebten Juden in eigenen Gassen oder Vierteln. Zunächst geschah das oft freiwillig, um nah bei Synagoge und Nachbarn zu sein. Später schrieben manche Obrigkeiten den Wohnort vor.',
  ),
}

const verfolgung = pool('ver', [
  [
    'sa-closener',
    VER_FW.gewalt,
    () =>
      sourceAnalysisTask({
        mode: 'evidence',
        question: 'Fritsche Closener, ein Priester aus Straßburg, berichtet über die Ermordung der Juden 1349.',
        statement: 'Beim Mord an den Juden ging es auch um Geld.',
        source: {
          author: 'Fritsche Closener',
          title: 'Straßburger Chronik (Auszüge, aus dem Mittelhochdeutschen übertragen)',
          year: '14. Jahrhundert',
          reference: 'Chroniken der deutschen Städte, Leipzig 1870, S. 126–130 (Text nach epimeddat.net/1349-02-09-Strasbourg)',
          kind: 'translation',
        },
        segments: [
          { text: 'Man beschuldigte die Juden, sie hätten die Brunnen und das Wasser vergiftet.' },
          { text: 'Doch sie gaben nie zu, an einer Vergiftung schuldig zu sein.' },
          { text: 'Was man den Juden schuldete, das war alles erledigt.', evidence: true },
          { text: 'Ihr bares Geld nahm der Rat und verteilte es an die Handwerker.', evidence: true },
          { text: 'Das war auch das Gift, das die Juden tötete.', evidence: true },
        ],
        solution: 'Sätze 3, 4 und 5',
        explanation: 'Schulden waren gelöscht und Geld wurde verteilt. Der Chronist nennt das selbst das „Gift“, an dem die Juden starben, nicht die erfundene Vergiftung.',
      }),
    'strassburg',
  ],
  [
    'sa-vorwurf',
    VER_FW.pest,
    () =>
      sourceAnalysisTask({
        mode: 'text',
        question: 'Trenne die Tatsachen von den erfundenen Beschuldigungen der Pestzeit.',
        source: {
          author: 'TaskTrophy',
          title: 'Zettel zur Pestzeit',
          year: 2026,
          reference: 'erfundener Beispieltext',
          kind: 'example',
        },
        context: 'Die Brunnenvergiftung ist eine erfundene Beschuldigung. Sie diente als Vorwand für Verbrechen.',
        categories: ['gesicherte Tatsache', 'erfundene Beschuldigung'],
        segments: [
          { text: 'Ab 1347 breitete sich die Pest in Europa aus.', category: 'gesicherte Tatsache' },
          { text: 'Der Vorwurf, Juden hätten die Brunnen vergiftet.', category: 'erfundene Beschuldigung' },
          { text: 'Auch in jüdischen Gemeinden starben Menschen an der Pest.', category: 'gesicherte Tatsache' },
          { text: 'Die Behauptung, die Seuche sei ein Anschlag der Juden.', category: 'erfundene Beschuldigung' },
          { text: 'Liebe Leser, merkt euch dies.' },
        ],
        solution: 'Sätze 1 und 3 gesichert, Sätze 2 und 4 erfundene Beschuldigungen',
        explanation: 'Die Pest wurde durch Bakterien verursacht. Die Beschuldigungen waren erfunden.',
      }),
  ],
  [
    'mc-beweis',
    VER_FW.pest,
    mc(
      'Zur Zeit der Pest wurde Juden vorgeworfen, Brunnen vergiftet zu haben. Welche Beobachtung sprach schon damals dagegen?',
      'Auch Juden erkrankten und starben an der Pest',
      ['Die Pest trat nur in einer einzigen Stadt auf', 'Nur Christen wurden von der Pest getroffen', 'Die Pest begann erst hundert Jahre später'],
      'Papst Clemens VI. wies 1348 darauf hin, dass die Pest auch Juden traf und auch Gegenden, in denen keine Juden lebten.',
    ),
    'papst',
  ],
  [
    'write-suendenbock',
    VER_FW.gewalt,
    write(
      'Wie nennt man jemanden, dem man ohne Grund die Schuld für ein Unglück gibt?',
      ['Sündenbock', 'ein Sündenbock', 'der Sündenbock'],
      'Ein Sündenbock trägt die Schuld, die andere ihm zuschieben. So lenkt man von Angst und Unwissen ab.',
    ),
  ],
  [
    'write-pogrom',
    VER_FW.gewalt,
    write(
      'Wie heißt eine gewaltsame Ausschreitung gegen eine Minderheit, etwa gegen eine jüdische Gemeinde?',
      ['Pogrom', 'ein Pogrom', 'das Pogrom', 'der Pogrom', 'Pogrome'],
      'Das Wort Pogrom kommt aus dem Russischen und bedeutet Verwüstung.',
    ),
  ],
  [
    'ce-ursachen',
    VER_FW.gewalt,
    cause(
      'Verbinde jede Ursache mit ihrer Folge.',
      [
        ['Niemand kennt die Ursache der Pest', 'Gerüchte über Schuldige verbreiten sich'],
        ['Manche Bürger und Herren haben Schulden bei Juden', 'Sie hoffen, durch Gewalt die Schulden loszuwerden'],
        ['Kreuzzugsprediger hetzen gegen Andersgläubige', '1096 werden Gemeinden am Rhein überfallen'],
      ],
      'Angst, Habgier und religiöse Feindschaft wirkten zusammen. Verantwortlich waren diejenigen, die Gewalt übten oder zuließen.',
    ),
  ],
  [
    'class-handeln',
    VER_FW.schutz,
    classify(
      'Schutz oder Verfolgung? Ordne die historischen Handlungen ein.',
      ['Schutz', 'Verfolgung'],
      [
        ['Papst Clemens VI. wendet sich 1348 gegen die Gewalt an Juden', 0],
        ['Der Bischof von Speyer lässt 1084 eine Mauer um das Viertel errichten', 0],
        ['England weist 1290 alle Juden aus', 1],
        ['In Straßburg werden 1349 Juden ermordet', 1],
        ['Spanien vertreibt 1492 die nicht getauften Juden', 1],
      ],
      'Es gab Schutzversuche, doch Vertreibungen und Morde zeigen, wie unsicher das Leben der Juden war.',
    ),
    'papst',
  ],
  [
    'tl-verfolgung',
    VER_FW.gewalt,
    () =>
      timelineTask({
        mode: 'place',
        question: 'Lege die Ereignisse auf den Zeitstrahl.',
        axis: { min: 1000, max: 1600, step: 1, tickStep: 100 },
        events: [
          { label: 'Vertreibung aus Spanien', year: 1492, tolerance: 30 },
          { label: 'Überfälle beim Ersten Kreuzzug', year: 1096, tolerance: 30 },
          { label: 'Pogrome zur Zeit der Pest', year: 1349, tolerance: 20 },
          { label: 'Ausweisung aus England', year: 1290, tolerance: 20 },
        ],
        solution: '1096 Rhein, 1290 England, 1349 Pestpogrome, 1492 Spanien',
        explanation: 'Verfolgung gab es über Jahrhunderte, nicht nur zur Zeit der Pest.',
      }),
  ],
  [
    'sort-strassburg',
    VER_FW.pest,
    sort(
      'Wie kam es zu den Pestpogromen? Ordne die Schritte.',
      [
        'Die Pest erreicht den Süden Europas',
        'Gerüchte beschuldigen Juden der Brunnenvergiftung',
        'In Straßburg und anderen Städten werden Juden ermordet',
        'Jahre später lassen manche Städte wieder Juden zuziehen',
      ],
      'Die Pest begann 1347 in Südeuropa, die Gerüchte liefen ihr teils voraus. Später durften Juden mancherorts zurückkehren, meist zu schlechteren Bedingungen.',
    ),
    'strassburg',
  ],
  [
    'map-strassburg',
    VER_FW.schutz,
    () =>
      historyMapTask({
        mode: 'select',
        names: true,
        map: 'mitteleuropa',
        question: 'Tippe die Stadt an, über deren Pogrom von 1349 der Chronist Fritsche Closener berichtet.',
        places: ['strassburg', 'prag', 'wien', 'luebeck', 'nuernberg'],
        targets: ['strassburg'],
        solution: 'Straßburg',
        explanation: 'Am 14. Februar 1349 wurden in Straßburg sehr viele Juden der Stadt ermordet. Closener lebte dort als Priester.',
      }),
    'strassburg',
  ],
  [
    'match-begriffe',
    VER_FW.ort,
    match(
      'Ordne die Begriffe zu.',
      [
        ['Vertreibung', 'Menschen müssen ihre Stadt oder ihr Land verlassen'],
        ['Ghetto', 'vorgeschriebenes, abgeschlossenes Wohnviertel'],
        ['Zwangstaufe', 'Taufe, zu der Menschen gezwungen werden'],
      ],
      'Recht eines Herrn auf Abgaben der Bauern',
      'Alle drei Maßnahmen nahmen Juden die freie Entscheidung über ihr Leben.',
    ),
    'ghetto',
  ],
  [
    'write-ghetto',
    VER_FW.ort,
    write(
      'In Venedig mussten Juden ab 1516 in einem abgeschlossenen Viertel wohnen. Welchen Namen trug es, der später für solche Viertel üblich wurde?',
      ['Ghetto', 'Getto', 'das Ghetto'],
      'Das Viertel in Venedig hieß Ghetto. Seine Tore wurden nachts geschlossen.',
    ),
    'ghetto',
  ],
  [
    'mc-schutz',
    VER_FW.schutz,
    mc(
      'Warum war der Schutz durch einen Herrscher für Juden unsicher?',
      'Er konnte ihn entziehen oder nicht durchsetzen',
      ['Er galt nur für die Rabbiner der Gemeinde', 'Er musste jedes Jahr vom Papst erneuert werden', 'Er galt nur außerhalb der Stadtmauern'],
      'Schutz war eine Zusage gegen Geld. Änderten sich die Interessen oder fehlte die Macht, waren Juden der Gewalt ausgeliefert.',
    ),
  ],
  [
    'multi-kritik',
    VER_FW.gewalt,
    multi(
      'Welche Fragen helfen, einen Bericht über eine Verfolgung kritisch zu prüfen?',
      ['Wer hat den Bericht wann geschrieben?', 'Was hat der Verfasser selbst erlebt?'],
      ['Wie schön ist die Handschrift verziert?', 'Wie viele Seiten hat das Buch?'],
      'Zeit, Verfasser und eigene Nähe zum Geschehen zeigen, wie verlässlich ein Bericht ist.',
    ),
  ],
  [
    'write-papst',
    VER_FW.schutz,
    write(
      'Welcher Papst wandte sich 1348 dagegen, Juden die Schuld an der Pest zu geben? Nenne seinen Namen.',
      ['Clemens VI.', 'Clemens VI', 'Clemens', 'Klemens VI.', 'Klemens VI', 'Papst Clemens VI.', 'Papst Clemens', 'Clemens der Sechste', 'Clemens 6'],
      'Clemens VI. wandte sich gegen die Gewalt. In vielen Städten half das aber nicht.',
    ),
    'papst',
  ],
])

/* ------------------------------------------------------------------ Islam */

const ISL_FW = {
  anfang: wiki(
    'Mohammed',
    'Arabien war um 600 ein Land mit Oasen, Städten und Stämmen. Kaufleute zogen mit Karawanen durch die Wüste und brachten Waren und Ideen mit. In dieser Umgebung entstand der Islam.',
  ),
  glaube: wiki(
    'Islam',
    'Muslime glauben an einen einzigen Gott, auf Arabisch Allah genannt. Der Glaube zeigt sich auch in festen Handlungen im Alltag und im Jahr. Wie Menschen ihren Glauben leben, ist verschieden.',
  ),
  reich: wiki(
    'Islamische Expansion',
    'Nach dem Tod des Propheten führten neue Anführer die muslimische Gemeinschaft an. Ihre Heere eroberten in kurzer Zeit weite Gebiete. Viele Menschen dort behielten noch lange ihre Religion.',
  ),
  koran: wiki(
    'Koran',
    'Der Text der heiligen Schrift des Islam ist in viele Abschnitte eingeteilt. Gläubige lesen und rezitieren ihn auf Arabisch. Wie einzelne Verse auszulegen sind, haben Gelehrte oft unterschiedlich beantwortet.',
  ),
}

const islam = pool('isl', [
  [
    'tl-anfang',
    ISL_FW.anfang,
    () =>
      timelineTask({
        mode: 'place',
        question: 'Lege die Ereignisse der Frühzeit des Islam auf den Zeitstrahl.',
        axis: { min: 550, max: 800, step: 1, tickStep: 50 },
        events: [
          { label: 'Bagdad wird gegründet', year: 762, tolerance: 15 },
          { label: 'Hidschra nach Medina', year: 622, tolerance: 15 },
          { label: 'Heere setzen nach Spanien über', year: 711, tolerance: 15 },
        ],
        solution: '622 Hidschra, 711 Spanien, 762 Bagdad',
        explanation: 'In weniger als hundert Jahren reichte die Herrschaft von Medina bis nach Spanien.',
      }),
  ],
  [
    'sort-leben',
    ISL_FW.anfang,
    sort(
      'Ordne die Stationen im Leben Mohammeds.',
      [
        'Geburt in Mekka',
        'Nach muslimischem Glauben erste Offenbarungen',
        'Auszug nach Medina',
        'Einzug in das eroberte Mekka',
        'Tod in Medina',
      ],
      'Mohammed wurde um 570 geboren, erlebte um 610 die ersten Offenbarungen, zog 622 nach Medina, gewann 630 Mekka und starb 632.',
    ),
    'leben',
  ],
  [
    'map-mekka',
    ISL_FW.anfang,
    () =>
      historyMapTask({
        mode: 'route',
        map: 'vorderasien',
        question: 'Lege den Weg: Mohammeds Geburtsstadt, dann das Ziel der Hidschra, dann die spätere Kalifenstadt in Syrien.',
        places: ['mekka', 'medina', 'damaskus', 'jerusalem', 'babylon'],
        route: ['mekka', 'medina', 'damaskus'],
        solution: 'Mekka → Medina → Damaskus',
        explanation: 'Mohammed stammte aus Mekka und zog 622 nach Medina. Die Umayyaden regierten ab 661 von Damaskus aus.',
      }),
    'leben',
  ],
  [
    'map-ausbreitung',
    ISL_FW.reich,
    () =>
      historyMapTask({
        mode: 'select',
        names: true,
        map: 'mittelmeer',
        question: 'Welche dieser Städte standen um 750 unter muslimischer Herrschaft? Tippe alle an.',
        places: ['alexandria', 'cordoba', 'damaskus', 'rom', 'byzanz', { id: 'marseille', name: 'Marseille', lon: 5.37, lat: 43.3 }],
        targets: ['alexandria', 'cordoba', 'damaskus'],
        solution: 'Alexandria, Córdoba, Damaskus',
        explanation: 'Syrien, Ägypten und der größte Teil Spaniens waren erobert. Konstantinopel, Rom und Marseille blieben christlich.',
      }),
    'ausbreitung',
  ],
  [
    'sort-ausbreitung',
    ISL_FW.reich,
    sort(
      'In welcher Reihenfolge kamen die Gebiete unter muslimische Herrschaft?',
      ['die Stadt Mekka', 'die Stadt Damaskus', 'der größte Teil Ägyptens', 'der größte Teil Spaniens'],
      'Mekka 630, Damaskus 635/636, Ägypten bis 642, Spanien ab 711.',
    ),
    'ausbreitung',
  ],
  [
    'match-saeulen',
    ISL_FW.glaube,
    match(
      'Ordne drei der fünf Säulen ihre Bedeutung zu.',
      [
        ['Schahada', 'Glaubensbekenntnis'],
        ['Salat', 'fünf tägliche Gebete'],
        ['Zakat', 'Abgabe für Bedürftige'],
      ],
      'Fasten im Monat Ramadan',
      'Bekenntnis, Gebet und Abgabe gehören zu den fünf Säulen, ebenso Fasten und Pilgerfahrt.',
    ),
    'saeulen',
  ],
  [
    'class-saeulen',
    ISL_FW.glaube,
    classify(
      'Pflichten im Islam: Wie oft ist diese Pflicht vorgesehen?',
      ['jeden Tag', 'jedes Jahr im Ramadan', 'einmal im Leben'],
      [
        ['die Gebete Richtung Mekka', 0],
        ['das Fasten von Morgendämmerung bis Sonnenuntergang', 1],
        ['die Pilgerfahrt nach Mekka, wenn es möglich ist', 2],
      ],
      'Gebetet wird täglich fünfmal, gefastet im Monat Ramadan. Die Pilgerfahrt soll einmal im Leben erfolgen, wer es kann.',
    ),
    'saeulen',
  ],
  [
    'write-hadsch',
    ISL_FW.glaube,
    write(
      'Wie nennt man die große Pilgerfahrt der Muslime nach Mekka?',
      ['Hadsch', 'Haddsch', 'Hadj', 'die Hadsch', 'der Hadsch', 'Haj', 'Hajj', 'Haddsch-Pilgerfahrt'],
      'Die Hadsch gehört zu den fünf Säulen. Ihr Ziel ist die Kaaba in Mekka.',
    ),
  ],
  [
    'write-kalif',
    ISL_FW.reich,
    write(
      'Welchen Titel trugen die Nachfolger Mohammeds an der Spitze der Gemeinschaft?',
      ['Kalif', 'Kalifen', 'Chalif'],
      'Kalif bedeutet Nachfolger oder Stellvertreter. Kalifen waren keine Propheten.',
    ),
  ],
  [
    'write-koran',
    ISL_FW.koran,
    write(
      'Wie heißen die Abschnitte, in die der Koran eingeteilt ist?',
      ['Suren', 'Sure', 'die Suren'],
      'Der Koran hat 114 Suren. Sie bestehen aus einzelnen Versen.',
    ),
  ],
  [
    'sa-koran',
    ISL_FW.koran,
    () =>
      sourceAnalysisTask({
        mode: 'text',
        question: 'Koranzitat, Glaubensaussage oder geschichtliche Angabe? Ordne ein.',
        source: {
          author: 'TaskTrophy',
          title: 'Aus einem Schülerheft, mit einem Vers aus Sure 2,256',
          year: 2026,
          reference: 'erfundener Beispieltext; Vers sinngemäß übersetzt',
          kind: 'example',
        },
        categories: ['Zitat aus dem Koran', 'Glaubensaussage', 'geschichtliche Angabe'],
        segments: [
          { text: '„In der Religion gibt es keinen Zwang.“', category: 'Zitat aus dem Koran' },
          { text: 'Muslime glauben, dass Gott zu Mohammed durch den Engel Gabriel sprach.', category: 'Glaubensaussage' },
          { text: 'Im Jahr 622 zog Mohammed nach Medina.', category: 'geschichtliche Angabe' },
          { text: 'Mohammed starb im Jahr 632.', category: 'geschichtliche Angabe' },
          { text: 'Heute schreibe ich sauber ins Heft.' },
          { text: 'Für Gläubige ist der Koran Gottes Wort.', category: 'Glaubensaussage' },
        ],
        solution: 'Satz 1 Zitat, Sätze 2 und 6 Glaubensaussagen, Sätze 3 und 4 geschichtliche Angaben',
        explanation: 'Was Menschen glauben, kann man beschreiben. Ereignisse wie die Hidschra lassen sich datieren.',
      }),
  ],
  [
    'ce-reich',
    ISL_FW.reich,
    cause(
      'Verbinde Ursache und Folge.',
      [
        ['Byzanz und Perser sind durch lange Kriege geschwächt', 'Die arabischen Heere stoßen auf weniger Widerstand'],
        ['Andersgläubige zahlen eine besondere Steuer', 'Sie dürfen ihre Religion meist weiter ausüben'],
        ['Arabisch wird Sprache der Verwaltung', 'Menschen in vielen Ländern lernen diese Sprache'],
      ],
      'Die schnelle Ausbreitung hatte auch militärische Gründe. Die Menschen wurden nicht auf einen Schlag zu Muslimen.',
    ),
  ],
  [
    'mc-beginn',
    ISL_FW.anfang,
    mc(
      'Warum beginnt die islamische Zeitrechnung gerade mit dem Jahr 622?',
      'Damals entstand in Medina eine eigene Gemeinde',
      ['Damals wurde Mohammed in Mekka geboren', 'Damals eroberten Araber die Stadt Rom', 'Damals wurde Bagdad gegründet'],
      'Mit der Hidschra konnte die Gemeinde erstmals frei und selbstständig leben. Deshalb gilt sie als Wendepunkt.',
    ),
  ],
  [
    'multi-ausbreitung',
    ISL_FW.reich,
    multi(
      'Wie kam der Islam zu vielen Menschen?',
      ['durch Eroberungen und neue Herrschaft', 'durch Kontakte mit muslimischen Händlern'],
      ['durch einen Befehl des Kaisers von Byzanz', 'durch die Kreuzfahrer aus Europa'],
      'Eroberungen schufen die Herrschaft. Übertritte geschahen oft erst allmählich, auch durch Handel und Zusammenleben.',
    ),
  ],
  [
    'class-begriffe',
    ISL_FW.glaube,
    classify(
      'Gebäude, Schrift oder Person?',
      ['Gebäude oder Ort', 'Schrift', 'Amt oder Person'],
      [
        ['Kaaba', 0],
        ['Minarett', 0],
        ['Koran', 1],
        ['Kalif', 2],
        ['Prophet', 2],
      ],
      'Die Kaaba steht in Mekka, vom Minarett wird zum Gebet gerufen. Kalifen waren politische Nachfolger Mohammeds.',
    ),
  ],
  [
    'mc-kaaba',
    ISL_FW.glaube,
    mc(
      'Wohin wenden sich Muslime beim Gebet?',
      'Zur Kaaba in der Stadt Mekka',
      ['Zum Grab des Propheten in Medina', 'Zum Felsendom in Jerusalem', 'Zum Kalifenpalast in Bagdad'],
      'Die Gebetsrichtung heißt Qibla. Sie weist zur Kaaba. In der Anfangszeit war es Jerusalem.',
    ),
    'saeulen',
  ],
])

/* ------------------------------------------------------------------ Kreuzzüge */

const KRE_FW = {
  ruf: wiki(
    'Erster Kreuzzug',
    'Ende des 11. Jahrhunderts bat der Kaiser von Byzanz im Westen um Hilfe. Die Päpste wollten ihren Einfluss stärken. Viele Menschen waren tief religiös und sorgten sich um ihr Seelenheil.',
  ),
  orient: wiki(
    'Kreuzfahrerstaaten',
    'Im östlichen Mittelmeerraum lebten Muslime, Juden und verschiedene christliche Gruppen. Neuankömmlinge aus dem Westen trafen dort auf fremde Sitten. Im Alltag gab es neben Krieg auch Handel und Verträge.',
  ),
  sicht: wiki(
    'Kreuzzug',
    'Über dieselben Kriege haben Christen, Muslime und Juden sehr unterschiedlich berichtet. Jeder Bericht zeigt, was der Verfasser wichtig fand. Erst der Vergleich ergibt ein genaueres Bild.',
  ),
}

const kreuzzuege = pool('kre', [
  [
    'sa-fulcher',
    KRE_FW.ruf,
    () =>
      sourceAnalysisTask({
        mode: 'text',
        question: 'Fulcher von Chartres gibt die Rede von Papst Urban II. wieder. Ordne die Sätze ein.',
        source: {
          author: 'Fulcher von Chartres',
          title: 'Bericht über die Rede in Clermont 1095 (gekürzt, sinngemäß übersetzt)',
          year: 'nach 1100',
          reference: 'Internet Medieval Sourcebook, Urban II: Speech at Clermont, Fassung Fulcher',
          kind: 'translation',
        },
        categories: ['Aufruf zum Handeln', 'versprochener Lohn'],
        segments: [
          { text: 'Helft den Christen im Osten.', category: 'Aufruf zum Handeln' },
          { text: 'Wer auf dem Weg oder im Kampf stirbt, dem werden sofort die Sünden vergeben.', category: 'versprochener Lohn' },
          { text: 'Wer früher Räuber war, soll jetzt Ritter werden.', category: 'Aufruf zum Handeln' },
          { text: 'Die Geistlichen sollen gute Hirten sein.' },
          { text: 'Die Kirche soll frei von weltlicher Macht bleiben.' },
        ],
        solution: 'Sätze 1 und 3 Aufruf, Satz 2 Lohn',
        explanation: 'Der Papst verband den Aufruf zum Krieg mit einem religiösen Versprechen.',
      }),
    'clermont',
  ],
  [
    'write-clermont',
    KRE_FW.ruf,
    write(
      'In welcher französischen Stadt rief Papst Urban II. 1095 zum Kreuzzug auf?',
      ['Clermont', 'in Clermont', 'Clermont-Ferrand'],
      'Das Konzil von Clermont tagte im November 1095.',
    ),
    'clermont',
  ],
  [
    'map-route',
    KRE_FW.orient,
    () =>
      historyMapTask({
        mode: 'route',
        map: 'mittelmeer',
        question: 'Erster Kreuzzug: Tippe an – Ort des Aufrufs, Sammelpunkt der Heere am Bosporus, 1098 eroberte Stadt in Syrien, Ziel des Zuges.',
        places: ['clermont', 'byzanz', 'antiochia', 'jerusalem', 'rom'],
        route: ['clermont', 'byzanz', 'antiochia', 'jerusalem'],
        solution: 'Clermont → Konstantinopel → Antiochia → Jerusalem',
        explanation: 'Aufruf in Clermont, Sammlung in Konstantinopel, 1098 Eroberung Antiochias, 1099 Jerusalem.',
      }),
  ],
  [
    'tl-daten',
    KRE_FW.orient,
    () =>
      timelineTask({
        mode: 'place',
        question: 'Lege die Ereignisse der Kreuzzugszeit auf den Zeitstrahl.',
        axis: { min: 1050, max: 1300, step: 1, tickStep: 50 },
        events: [
          { label: 'Fall von Akkon', year: 1291, tolerance: 12 },
          { label: 'Aufruf in Clermont', year: 1095, tolerance: 12 },
          { label: 'Muslime gewinnen Jerusalem zurück', year: 1187, tolerance: 8 },
          { label: 'Kreuzfahrer plündern Konstantinopel', year: 1204, tolerance: 8 },
        ],
        solution: '1095 Clermont, 1187 Jerusalem, 1204 Plünderung Konstantinopels, 1291 Akkon',
        explanation: 'Die Kreuzzugszeit dauerte etwa zweihundert Jahre.',
      }),
    'clermont',
  ],
  [
    'class-motive',
    KRE_FW.ruf,
    classify(
      'Warum zogen Menschen auf Kreuzzug? Ordne die Beweggründe.',
      ['Glaube', 'Besitz und Macht', 'Abenteuer und Ansehen'],
      [
        ['auf Vergebung der Sünden hoffen', 0],
        ['heilige Stätten besuchen und in christliche Hand bringen', 0],
        ['als jüngerer Sohn eigenes Land erwerben', 1],
        ['als Herrscher den Einfluss vergrößern', 1],
        ['als Ritter Ruhm gewinnen', 2],
        ['fremde Länder sehen', 2],
      ],
      'Meist wirkten mehrere Gründe zusammen.',
    ),
  ],
  [
    'ce-folgen',
    KRE_FW.orient,
    cause(
      'Verbinde Ereignis und Folge.',
      [
        ['Die Kreuzfahrer erobern Städte im Osten', 'Es entstehen Kreuzfahrerstaaten'],
        ['Italienische Städte liefern Schiffe', 'Ihre Kaufleute erhalten Handelsvorteile'],
        ['Kreuzfahrer überfallen 1096 jüdische Gemeinden', 'Viele Juden am Rhein verlieren ihr Leben'],
      ],
      'Die Kreuzzüge brachten Gewalt und Leid. Zugleich wuchs der Handel italienischer Städte mit dem Osten.',
    ),
  ],
  [
    'class-sichten',
    KRE_FW.sicht,
    classify(
      'Aus welcher Sicht wird berichtet? Die Sätze sind vereinfachte Zusammenfassungen.',
      ['christlicher Teilnehmer', 'muslimischer Zeitgenosse', 'jüdische Chronik'],
      [
        ['Unser Zug nach Jerusalem ist ein Weg zum Seelenheil.', 0],
        ['Fremde Heere aus dem Westen haben unsere Städte erobert.', 1],
        ['Wir trauern um die Gemeinden am Rhein.', 2],
      ],
      'Fulcher zog selbst mit. Muslime sahen Eindringlinge. Jüdische Chroniken erinnern an die Opfer von 1096.',
    ),
    'sichten',
  ],
  [
    'sa-usama',
    KRE_FW.sicht,
    () =>
      sourceAnalysisTask({
        mode: 'evidence',
        question: 'Der syrische Edelmann Usama ibn Munqidh (1095–1188) berichtete über Begegnungen mit den „Franken“.',
        statement: 'Zwischen Muslimen und Kreuzfahrern gab es auch freundliche Kontakte.',
        source: {
          author: 'TaskTrophy nach Usama ibn Munqidh',
          title: 'Nacherzählung aus seinem Buch der Erinnerungen',
          year: 2026,
          reference: 'erfundener Beispieltext nach Usama, Kitab al-Iʿtibar',
          kind: 'example',
        },
        segments: [
          { text: 'Usama nannte einige Tempelritter in Jerusalem seine Freunde.', evidence: true },
          { text: 'Sie räumten ihm eine kleine Gebetsstätte frei, damit er beten konnte.', evidence: true },
          { text: 'Die Heilkunst der Franken fand er oft seltsam.' },
          { text: 'Er lebte in einer Zeit vieler Kriege.' },
        ],
        solution: 'Sätze 1 und 2',
        explanation: 'Freundschaft und Rücksicht kamen auch mitten in der Kriegszeit vor, ohne die Kriege zu beenden.',
      }),
    'usama',
  ],
  [
    'write-saladin',
    KRE_FW.orient,
    write(
      'Welcher Sultan gewann 1187 Jerusalem für die Muslime zurück?',
      ['Saladin', 'Sultan Saladin', 'Salah ad-Din'],
      'Saladin siegte 1187 bei Hattin und zog danach in Jerusalem ein.',
    ),
    'saladin',
  ],
  [
    'sort-verlauf',
    KRE_FW.orient,
    sort(
      'Ordne den Verlauf.',
      [
        'Papst Urban II. ruft zum Kreuzzug auf',
        'Die Kreuzfahrer erobern Jerusalem',
        'Saladin nimmt Jerusalem ein',
        'Saladin und der englische König schließen einen Waffenstillstand',
        'Die Kreuzfahrer verlieren Akkon',
      ],
      '1095, 1099, 1187, 1192, 1291.',
    ),
    'saladin',
  ],
  [
    'match-begriffe',
    KRE_FW.sicht,
    match(
      'Ordne die Begriffe zu.',
      [
        ['Ablass', 'von der Kirche zugesagter Nachlass von Sündenstrafen'],
        ['Franken', 'Name der Muslime für die Europäer aus dem Westen'],
        ['Kreuzfahrerstaat', 'von Europäern beherrschtes Gebiet im Osten'],
      ],
      'Steuer für Andersgläubige unter muslimischer Herrschaft',
      'Der Ablass lockte viele. „Franken“ hieß bei den Muslimen fast jeder Westeuropäer.',
    ),
  ],
  [
    'mc-heilig',
    KRE_FW.sicht,
    mc(
      'Was tut jemand, der einen Krieg „heilig“ nennt?',
      'Er stellt die Gewalt als von Gott gewollt dar',
      ['Er verspricht, dass niemand verletzt wird', 'Er sagt, dass es allein um Geld geht', 'Er lehnt Religion als Kriegsgrund ab'],
      'Wer Krieg „heilig“ nennt, will Zweifel an der Gewalt verhindern.',
    ),
  ],
  [
    'mc-dschihad',
    KRE_FW.sicht,
    mc(
      'Was bedeutet das arabische Wort „Dschihad“ zunächst?',
      'Anstrengung für den Glauben',
      ['Pilgerreise zu heiligen Stätten', 'Abgabe für arme Menschen', 'Fasten während eines Monats'],
      'Das Wort meint eine Anstrengung. Es kann das Ringen um ein gutes Leben bezeichnen, wurde aber auch für den Kampf gebraucht.',
    ),
  ],
  [
    'multi-1099',
    KRE_FW.sicht,
    multi(
      'Was geschah bei oder nach der Eroberung Jerusalems 1099?',
      ['Viele muslimische und jüdische Einwohner wurden getötet', 'Die Eroberer errichteten ein eigenes Königreich'],
      ['Alle Bewohner durften unbehelligt bleiben', 'Die Stadt wurde dem Kaiser von Byzanz übergeben'],
      'Die Eroberung war von Gewalt gegen die Bevölkerung begleitet. Die Eroberer errichteten eine eigene Herrschaft, das Königreich Jerusalem.',
    ),
  ],
  [
    'map-akkon',
    KRE_FW.orient,
    () =>
      historyMapTask({
        mode: 'select',
        names: true,
        map: 'mittelmeer',
        question: 'Tippe die Hafenstadt an, deren Verlust 1291 das Ende der Kreuzfahrerherrschaft im Heiligen Land bedeutete.',
        places: ['akkon', 'alexandria', 'byzanz', 'venedig', 'athen'],
        targets: ['akkon'],
        solution: 'Akkon',
        explanation: 'Akkon war die letzte große Festung der Kreuzfahrer dort. 1291 fiel die Stadt an die Mamluken.',
      }),
  ],
  [
    'write-loewenherz',
    KRE_FW.sicht,
    write(
      'Welcher englische König schloss 1192 mit Saladin ein Abkommen für christliche Pilger?',
      ['Richard Löwenherz', 'Richard I', 'Richard I.', 'Richard', 'König Richard', 'Löwenherz'],
      'Christliche Pilger durften danach Jerusalem besuchen, die Stadt blieb bei Saladin.',
    ),
    'saladin',
  ],
])

/* ------------------------------------------------------------------ Al-Andalus */

const AND_FW = {
  herr: wiki(
    'Geschichte Spaniens',
    'Die Iberische Halbinsel war vor 711 ein christliches Reich der Westgoten. Danach wechselten dort über Jahrhunderte Herrschaften und Grenzen. Christliche Reiche im Norden bestanden neben den muslimischen weiter.',
  ),
  leben: wiki(
    'Dhimma',
    'Unter muslimischer Herrschaft lebten Menschen verschiedener Religionen in denselben Städten. Ihre Rechte waren nicht gleich. Wie gut das Zusammenleben gelang, hing von Zeit und Herrscher ab.',
  ),
  kultur: wiki(
    'Córdoba',
    'Córdoba war im 10. Jahrhundert eine der größten Städte Europas. Herrscher förderten Gelehrte, Bauwerke und Bibliotheken. Besucher aus anderen Ländern staunten über die Stadt.',
  ),
}

const andalus = pool('and', [
  [
    'tl-daten',
    AND_FW.herr,
    () =>
      timelineTask({
        mode: 'place',
        question: 'Lege die Ereignisse der Geschichte Spaniens auf den Zeitstrahl.',
        axis: { min: 600, max: 1600, step: 1, tickStep: 200 },
        events: [
          { label: 'Granada ergibt sich', year: 1492, tolerance: 20 },
          { label: 'Heere aus Nordafrika landen', year: 711, tolerance: 20 },
          { label: 'Kalifat von Córdoba ausgerufen', year: 929, tolerance: 20 },
          { label: 'Christen erobern Toledo', year: 1085, tolerance: 20 },
        ],
        solution: '711 Landung, 929 Kalifat, 1085 Toledo, 1492 Granada',
        explanation: 'Die muslimische Herrschaft dauerte fast 800 Jahre, aber mit wechselnder Ausdehnung.',
      }),
    'granada',
  ],
  [
    'tl-dauer',
    AND_FW.herr,
    () =>
      timelineTask({
        mode: 'duration',
        question: 'Wie viele Jahre liegen zwischen der Landung in Spanien und der Übergabe Granadas?',
        axis: { min: 600, max: 1600, step: 1, tickStep: 200 },
        from: 711,
        to: 1492,
        solution: '781 Jahre',
        explanation: '1492 minus 711 ergibt 781 Jahre.',
      }),
    'granada',
  ],
  [
    'map-staedte',
    AND_FW.herr,
    () =>
      historyMapTask({
        mode: 'route',
        map: 'mittelmeer',
        question: 'Tippe Toledo, Córdoba und Granada in der Reihenfolge an, in der christliche Könige sie eroberten.',
        places: ['toledo', 'cordoba', 'granada', { id: 'valencia', name: 'Valencia', lon: -0.38, lat: 39.47 }, { id: 'saragossa', name: 'Saragossa', lon: -0.88, lat: 41.65 }],
        route: ['toledo', 'cordoba', 'granada'],
        window: [-10, 35, 4, 43],
        solution: 'Toledo → Córdoba → Granada',
        explanation: 'Toledo fiel 1085, Córdoba 1236, Granada 1492. Die Eroberungen rückten nach Süden vor.',
      }),
    'granada',
  ],
  [
    'write-granada',
    AND_FW.herr,
    write(
      'Welches Emirat bestand als letzte muslimische Herrschaft in Spanien bis 1492? Nenne die Stadt, nach der es benannt ist.',
      ['Granada', 'Emirat Granada', 'das Emirat Granada'],
      'Das Emirat Granada zahlte lange Abgaben an Kastilien und ergab sich im Januar 1492.',
    ),
    'granada',
  ],
  [
    'write-name',
    AND_FW.herr,
    write(
      'Wie nannten die Araber das muslimisch beherrschte Spanien?',
      ['al-Andalus', 'Al Andalus', 'Andalus', 'Alandalus'],
      'Von al-Andalus kommt auch der Name der heutigen Region Andalusien.',
    ),
  ],
  [
    'class-rechte',
    AND_FW.leben,
    classify(
      'Christen und Juden als „Schutzbefohlene“: erlaubt oder Einschränkung?',
      ['erlaubt', 'Einschränkung'],
      [
        ['den eigenen Glauben behalten', 0],
        ['eigene Angelegenheiten in der Gemeinde regeln', 0],
        ['als Händler oder Ärzte arbeiten', 0],
        ['eine besondere Steuer zahlen', 1],
        ['neue Kirchen oder Synagogen nur eingeschränkt bauen', 1],
        ['nicht gleichberechtigt mit Muslimen sein', 1],
      ],
      'Duldung bedeutete Schutz, aber keine Gleichberechtigung.',
    ),
    'dhimmi',
  ],
  [
    'mc-duldung',
    AND_FW.leben,
    mc(
      'Was unterscheidet die Duldung in al-Andalus von heutiger Religionsfreiheit?',
      'Nicht alle Religionen hatten gleiche Rechte',
      ['Christen und Juden durften gar nicht dort leben', 'Jeder durfte ohne Folgen die Religion wechseln', 'Es gab keinerlei Steuern für Andersgläubige'],
      'Christen und Juden waren geschützt, standen aber unter den Muslimen. Nach dem Grundgesetz gelten heute gleiche Rechte für alle.',
    ),
    'dhimmi',
  ],
  [
    'sa-alvarus',
    AND_FW.leben,
    () =>
      sourceAnalysisTask({
        mode: 'text',
        question: 'Um 854 klagte der Christ Alvarus aus Córdoba über junge Christen. Ordne die Sätze ein.',
        source: {
          author: 'TaskTrophy nach Alvarus von Córdoba',
          title: 'Nacherzählung aus dem „Indiculus luminosus“',
          year: 2026,
          reference: 'erfundener Beispieltext nach Alvarus, Indiculus luminosus (854)',
          kind: 'example',
        },
        categories: ['Beobachtung', 'Wertung'],
        segments: [
          { text: 'Viele junge Christen lesen arabische Gedichte.', category: 'Beobachtung' },
          { text: 'Sie sprechen die arabische Sprache gewandt.', category: 'Beobachtung' },
          { text: 'Es ist eine Schande, wie sie das Latein vernachlässigen.', category: 'Wertung' },
          { text: 'Leider vergessen sie, was wirklich zählt.', category: 'Wertung' },
          { text: 'Ich schreibe dies in Córdoba.' },
        ],
        solution: 'Sätze 1 und 2 Beobachtungen, Sätze 3 und 4 Wertungen',
        explanation: 'Die Klage zeigt, wie anziehend die arabische Kultur war, und dass Alvarus das ablehnte.',
      }),
    'alvarus',
  ],
  [
    'mc-alvarus',
    AND_FW.kultur,
    mc(
      'Um 854 klagte der Christ Alvarus aus Córdoba, junge Christen läsen lieber arabische als lateinische Bücher. Was verrät das?',
      'Arabische Kultur zog auch Christen an',
      ['Christen war die arabische Sprache verboten', 'Niemand konnte in der Stadt lesen', 'Latein war die Sprache der Kalifen'],
      'Wer sich beklagt, dass andere etwas übernehmen, zeigt, dass es diese Übernahme gab.',
    ),
    'alvarus',
  ],
  [
    'match-personen',
    AND_FW.kultur,
    match(
      'Ordne die Begriffe zu.',
      [
        ['Mezquita', 'große Moschee von Córdoba, später Kathedrale'],
        ['Maimonides', 'in Córdoba geborener jüdischer Gelehrter und Arzt'],
        ['Ibn Ruschd (Averroes)', 'muslimischer Gelehrter, der Aristoteles erklärte'],
      ],
      'König von Kastilien, der ein Buch über Spiele anfertigen ließ',
      'Die Mezquita, Maimonides und Ibn Ruschd stehen für die Kultur Córdobas.',
    ),
  ],
  [
    'bild-mihrab',
    AND_FW.kultur,
    () =>
      sourceAnalysisTask({
        mode: 'image',
        question: 'Große Moschee von Córdoba: Was zeigen die markierten Stellen?',
        source: { author: 'Unbekannte Baumeister und Handwerker', title: 'Wand in der Großen Moschee von Córdoba', year: '10. Jahrhundert', reference: 'Mezquita-Catedral, Córdoba', kind: 'original' },
        image: { src: '/history/ge-k6-mezquita-cordoba.jpg', alt: 'Reich verzierte Wand in Gold und Stein mit einer Öffnung in der Mitte', attribution: 'Alvaro.vinuela.carnicero, CC BY-SA 4.0, Wikimedia Commons', width: 960, height: 720 },
        points: [
          { x: 55, y: 19, meaning: 'Band mit arabischer Schrift' },
          { x: 55, y: 39, meaning: 'Hufeisenbogen mit Pflanzenmustern' },
          { x: 54, y: 84, meaning: 'Gebetsnische, die die Gebetsrichtung anzeigt' },
        ],
        distractors: ['Glockenturm mit Glocke', 'Taufbecken'],
        solution: 'Schriftband, Hufeisenbogen, Gebetsnische',
        explanation: 'Die Gebetsnische (Mihrab) zeigt an, in welche Richtung gebetet wird. Schrift und Muster schmücken sie, Bilder von Menschen sind hier nicht zu sehen.',
      }),
  ],
  [
    'sort-mezquita',
    AND_FW.kultur,
    sort(
      'Ordne die Geschichte der großen Moschee von Córdoba.',
      [
        'Bau der Moschee beginnt unter Abd ar-Rahman I.',
        'Die Moschee wird mehrfach erweitert',
        'Nach der Eroberung der Stadt wird sie zur Kirche geweiht',
        'In das Gebäude wird ein Kirchenschiff eingebaut',
      ],
      'Baubeginn um 784, Erweiterungen bis um 990, Weihe 1236, Kirchenschiff ab 1523.',
    ),
  ],
  [
    'ce-wandel',
    AND_FW.herr,
    cause(
      'Verbinde Ursache und Folge.',
      [
        ['Das Kalifat zerfällt 1031 in Kleinstaaten', 'Christliche Reiche können leichter vordringen'],
        ['Strenge Herrscher aus Nordafrika übernehmen die Macht', 'Der Druck auf Christen und Juden wächst'],
        ['Christliche Könige erobern Toledo', 'Dort treffen arabische Bücher auf lateinische Gelehrte'],
      ],
      'Macht und Herrschaft veränderten die Bedingungen für das Zusammenleben.',
    ),
  ],
  [
    'multi-urteil',
    AND_FW.leben,
    multi(
      'Welche Urteile über al-Andalus sind gut begründet?',
      ['Es gab Zeiten fruchtbaren Austauschs', 'Es gab auch Zeiten von Druck und Gewalt'],
      ['Alle lebten stets in voller Gleichheit', 'Es gab niemals Kontakt zwischen den Gruppen'],
      'Forscher streiten über das Bild eines friedlichen Zusammenlebens. Beides kam vor.',
    ),
  ],
  [
    'write-kalif',
    AND_FW.kultur,
    write(
      'Abd ar-Rahman III. nahm 929 in Córdoba welchen Titel an?',
      ['Kalif', 'den Titel Kalif', 'Chalif'],
      'Damit stellte er sich gleichberechtigt neben die Herrscher in Bagdad.',
    ),
  ],
  [
    'class-quelle',
    AND_FW.kultur,
    classify(
      'Quelle aus der Zeit oder spätere Darstellung?',
      ['Quelle aus der Zeit', 'spätere Darstellung'],
      [
        ['die Schrift des Alvarus von 854', 0],
        ['eine Münze aus der Zeit des Kalifats', 0],
        ['der Gebetssaal der Mezquita', 0],
        ['ein Jugendbuch von heute über Córdoba', 1],
        ['ein Erklärfilm über al-Andalus', 1],
      ],
      'Quellen stammen aus der Zeit selbst. Darstellungen entstehen später und deuten.',
    ),
  ],
  [
    'mc-konvivenz',
    AND_FW.leben,
    mc(
      'Manche nennen das Leben in al-Andalus „Konvivenz“, also Zusammenleben. Warum ist Vorsicht nötig?',
      'Das Wort kann Konflikte und Ungleichheit verdecken',
      ['Das Wort stammt von den Kreuzfahrern', 'In al-Andalus lebte nur eine Religion', 'Es gibt aus der Zeit keine Zeugnisse'],
      'Ein schönes Schlagwort darf nicht übersehen lassen, dass Rechte ungleich waren und es Gewalt gab.',
    ),
  ],
])

/* ------------------------------------------------------------------ Kulturtransfer */

const TRA_FW = {
  wissen: wiki(
    'Haus der Weisheit',
    'Wissen wandert mit Menschen, Büchern und Übersetzungen. Gelehrte bauen dabei auf dem auf, was andere vor ihnen herausgefunden haben. Im Mittelalter geschah das über Sprach- und Religionsgrenzen hinweg.',
  ),
  medizin: wiki(
    'Medizin des Mittelalters',
    'Ärzte im Mittelalter stützten sich stark auf alte Lehrbücher. Wer solche Bücher lesen wollte, brauchte oft eine Übersetzung. An einigen Orten entstanden Schulen, die für ihre Heilkunde bekannt waren.',
  ),
  handel: wiki(
    'Fernhandel',
    'Waren legten im Mittelalter oft Tausende Kilometer zurück und wechselten dabei mehrmals den Händler. Mit ihnen reisten auch Kenntnisse und Wörter. Städte am Mittelmeer verdienten daran besonders.',
  ),
  zahlen: wiki(
    'Indische Zahlschrift',
    'Zahlen kann man auf verschiedene Weisen schreiben. Manche Schreibweisen erleichtern das Rechnen auf dem Papier sehr. Neue Verfahren setzten sich oft nur langsam durch.',
  ),
}

const transfer = pool('tra', [
  [
    'map-papier',
    TRA_FW.handel,
    () =>
      historyMapTask({
        mode: 'route',
        map: 'welt',
        question: 'Die Kunst der Papierherstellung wanderte nach Westen. Lege den Weg: Mittelasien, dann Irak, dann Spanien, dann Süddeutschland.',
        places: [{ id: 'samarkand-stadt', name: 'Samarkand', lon: 66.97, lat: 39.65 }, 'bagdad', { id: 'xativa', name: 'Xàtiva (Spanien)', lon: -0.52, lat: 38.99 }, 'nuernberg', 'moskau', 'mekka'],
        route: ['samarkand-stadt', 'bagdad', 'xativa', 'nuernberg'],
        window: [-14, 18, 76, 62],
        solution: 'Samarkand → Bagdad → Xàtiva → Nürnberg',
        explanation: 'Papier kam aus China nach Samarkand, weiter über Bagdad und Spanien. 1390 entstand in Nürnberg eine Papiermühle.',
      }),
    'papier',
  ],
  [
    'sort-papier',
    TRA_FW.handel,
    sort(
      'Ordne den Weg des Papiers.',
      [
        'Papier wird in China erfunden',
        'Papiermacher arbeiten in Samarkand',
        'In Spanien wird in Xàtiva Papier hergestellt',
        'In Nürnberg läuft eine Papiermühle',
      ],
      'China vor etwa 2000 Jahren, Samarkand im 8. Jahrhundert, Xàtiva spätestens im 12. Jahrhundert, Nürnberg 1390.',
    ),
    'papier',
  ],
  [
    'map-uebersetzer',
    TRA_FW.wissen,
    () =>
      historyMapTask({
        mode: 'select',
        names: true,
        map: 'mittelmeer',
        question: 'Tippe die Stadt in Spanien an, in der viele arabische Bücher ins Lateinische übersetzt wurden.',
        places: ['toledo', 'rom', 'byzanz', 'alexandria'],
        targets: ['toledo'],
        solution: 'Toledo',
        explanation: 'In Toledo arbeiteten im 12. und 13. Jahrhundert Christen, Juden und Kenner des Arabischen zusammen.',
      }),
    'toledo',
  ],
  [
    'sort-kette',
    TRA_FW.wissen,
    sort(
      'So kam ein antikes Werk nach Westeuropa. Ordne die Schritte.',
      [
        'Ein Gelehrter schreibt auf Griechisch',
        'In Bagdad wird das Werk ins Arabische übertragen',
        'In Toledo entsteht eine lateinische Fassung',
        'An Universitäten in Europa wird sie gelesen',
      ],
      'Viele griechische Werke nahmen den Umweg über das Arabische. Die Bagdader Gelehrten ergänzten dabei auch Eigenes.',
    ),
    'toledo',
  ],
  [
    'match-personen',
    TRA_FW.medizin,
    match(
      'Ordne die Gelehrten ihrer Leistung zu.',
      [
        ['Ibn Sina', 'Er schrieb den „Kanon der Medizin“'],
        ['al-Chwarizmi', 'Er erklärte in Bagdad das Rechnen mit indischen Ziffern'],
        ['Constantinus Africanus', 'Er übersetzte in Süditalien arabische Medizinbücher'],
      ],
      'Er schrieb in Pisa ein Buch über das Rechnen',
      'Ibn Sina war Arzt und Philosoph, al-Chwarizmi Mathematiker, Constantinus Übersetzer.',
    ),
  ],
  [
    'write-ibnsina',
    TRA_FW.medizin,
    write(
      'Unter welchem Namen kannte man in Europa den Arzt Ibn Sina?',
      ['Avicenna'],
      'Sein „Kanon der Medizin“ blieb in Europa jahrhundertelang ein wichtiges Lehrbuch.',
    ),
    'ibnsina',
  ],
  [
    'write-algebra',
    TRA_FW.zahlen,
    write(
      'Welches Wort für das Rechnen mit Gleichungen stammt aus dem arabischen Buchtitel mit „al-dschabr“?',
      ['Algebra', 'die Algebra'],
      'Al-Chwarizmis Buch gab der Algebra den Namen. Aus seinem eigenen Namen wurde das Wort Algorithmus.',
    ),
    'algebra',
  ],
  [
    'sa-fibonacci',
    TRA_FW.zahlen,
    () =>
      sourceAnalysisTask({
        mode: 'evidence',
        question: 'Lies den Bericht über Leonardo von Pisa, genannt Fibonacci.',
        statement: 'Leonardo lernte die neuen Ziffern durch den Kontakt mit Nordafrika.',
        source: {
          author: 'TaskTrophy',
          title: 'Der Kaufmannssohn aus Pisa',
          year: 2026,
          reference: 'erfundener Beispieltext nach den Angaben zum Liber abbaci (1202)',
          kind: 'example',
        },
        segments: [
          { text: 'Sein Vater arbeitete für Kaufleute aus Pisa in der Hafenstadt Bougie im heutigen Algerien.', evidence: true },
          { text: 'Dort erhielt der junge Leonardo Unterricht im Rechnen.', evidence: true },
          { text: 'Pisa ist eine Stadt in Italien.' },
          { text: 'Sein Buch hat viele Kapitel.' },
        ],
        solution: 'Sätze 1 und 2',
        explanation: 'Handelsbeziehungen brachten Leonardo nach Nordafrika, wo er die indisch-arabischen Ziffern lernte.',
      }),
    'fibonacci',
  ],
  [
    'mc-ziffern',
    TRA_FW.zahlen,
    mc(
      'Woher stammt das Zahlensystem, das wir oft „arabische Ziffern“ nennen?',
      'Aus Indien, weitergegeben durch arabische Gelehrte',
      ['Aus Rom, weitergegeben durch christliche Mönche', 'Aus Ägypten, weitergegeben durch griechische Händler', 'Aus Skandinavien, weitergegeben durch Seefahrer'],
      'Die Ziffern wurden in Indien entwickelt. Über die arabische Welt kamen sie nach Europa.',
    ),
  ],
  [
    'class-woerter',
    TRA_FW.handel,
    classify(
      'In welchen Lebensbereich gehört das Wort, das aus dem Arabischen stammt?',
      ['Mathematik', 'Waren und Haushalt', 'Seefahrt'],
      [
        ['Ziffer', 0],
        ['Algebra', 0],
        ['Zucker', 1],
        ['Matratze', 1],
        ['Admiral', 2],
      ],
      'Die Wörter zeigen, was Europäer über die arabische Welt kennenlernten: Rechnen, Waren und Seewesen.',
    ),
    'algebra',
  ],
  [
    'ce-transfer',
    TRA_FW.wissen,
    cause(
      'Verbinde Ursache und Wirkung.',
      [
        ['Papier ist billiger als Pergament', 'Bücher lassen sich leichter vervielfältigen'],
        ['Übersetzer kennen mehrere Sprachen', 'Wissen kann in eine neue Sprache gelangen'],
        ['Kaufleute müssen viel rechnen', 'Sie nutzen gern die einfachen indischen Ziffern'],
      ],
      'Techniken, Sprachkenntnisse und Bedarf trieben den Austausch voran.',
    ),
  ],
  [
    'mc-salerno',
    TRA_FW.medizin,
    mc(
      'Wofür war Salerno in Süditalien im Mittelalter berühmt?',
      'Für eine Schule der Heilkunde',
      ['Für eine Schule der Baukunst', 'Für den Sitz des Kalifen', 'Für eine große Papiermühle'],
      'In Salerno lernten Ärzte auch aus Büchern, die aus dem Arabischen übersetzt waren.',
    ),
  ],
  [
    'tl-transfer',
    TRA_FW.wissen,
    () =>
      timelineTask({
        mode: 'place',
        question: 'Lege die Stationen des Wissens auf den Zeitstrahl.',
        axis: { min: 700, max: 1500, step: 1, tickStep: 200 },
        events: [
          { label: 'Fibonacci schreibt sein Rechenbuch', year: 1202, tolerance: 20 },
          { label: 'al-Chwarizmi erklärt indische Zahlen', year: 825, tolerance: 25 },
          { label: 'Papiermühle in Nürnberg', year: 1390, tolerance: 30 },
          { label: 'Ibn Sina stirbt', year: 1037, tolerance: 25 },
        ],
        solution: 'um 825 al-Chwarizmi, 1037 Ibn Sina, 1202 Fibonacci, 1390 Nürnberg',
        explanation: 'Zwischen den Stationen liegen oft Jahrhunderte: Wissen wanderte langsam.',
      }),
  ],
  [
    'multi-wege',
    TRA_FW.handel,
    multi(
      'Auf welchen Wegen kam Wissen aus der islamischen Welt nach Europa?',
      ['über das muslimisch geprägte Spanien', 'über Sizilien und Süditalien'],
      ['über die Hansestädte an der Ostsee', 'über die Häfen Islands und Norwegens'],
      'Spanien und Süditalien waren Kontaktzonen, in denen mehrere Sprachen gesprochen wurden.',
    ),
  ],
  [
    'class-gueter',
    TRA_FW.handel,
    classify(
      'Ware, Technik oder Wissen?',
      ['Ware', 'Technik', 'Wissen'],
      [
        ['Pfeffer aus Indien', 0],
        ['Seide aus dem Osten', 0],
        ['das Herstellen von Papier', 1],
        ['Heilkunde aus Arztbüchern', 2],
        ['Sternkunde', 2],
      ],
      'Waren werden verbraucht, Techniken nachgeahmt, Wissen weitergedacht.',
    ),
  ],
  [
    'write-toledo',
    TRA_FW.wissen,
    write(
      'In welcher spanischen Stadt arbeiteten berühmte Übersetzer, nachdem Christen sie 1085 erobert hatten?',
      ['Toledo', 'in Toledo'],
      'In Toledo gab es arabische Bücher und Menschen, die Arabisch konnten. Gerhard von Cremona reiste eigens dorthin.',
    ),
    'toledo',
  ],
])

/* ------------------------------------------------------------------ Begegnung */

const BEG_FW = {
  haltung: wiki(
    'Religionspolitik',
    'Wenn Religionen aufeinandertreffen, können Menschen sehr verschieden reagieren. Manche lehnen das Fremde ab, andere lassen es gelten oder lernen davon. Dieselbe Person kann sich je nach Lage anders verhalten.',
  ),
  urteil: wiki(
    'Historisches Urteil',
    'Ein Sachurteil fragt, was Menschen damals taten und warum. Ein Werturteil fragt, wie wir das heute bewerten. Beides sollte man voneinander unterscheiden und begründen.',
  ),
  beispiele: wiki(
    'Friedrich II. (HRR)',
    'Zwischen Christen und Muslimen gab es im Mittelalter Kriege, aber auch Gespräche, Verträge und Handel. Herrscher handelten oft aus mehreren Gründen zugleich. Einzelne Beispiele zeigen nie das ganze Bild.',
  ),
}

const HALTUNGEN = ['nur eigener Glaube gilt', 'Duldung mit Grenzen', 'Austausch und Lernen']

const begegnung = pool('beg', [
  [
    'class-faelle1',
    BEG_FW.haltung,
    classify(
      'Welche Haltung zeigt der Fall?',
      HALTUNGEN,
      [
        ['Andersgläubige werden gezwungen, sich taufen zu lassen', 0],
        ['Eine Minderheit darf beten, zahlt aber eine Sondersteuer', 1],
        ['Gelehrte verschiedener Religionen übersetzen gemeinsam ein Buch', 2],
      ],
      'Zwang, begrenzte Erlaubnis und gemeinsames Arbeiten sind drei verschiedene Haltungen.',
    ),
  ],
  [
    'class-faelle2',
    BEG_FW.haltung,
    classify(
      'Welche Haltung zeigt der Fall?',
      HALTUNGEN,
      [
        ['Ein Prediger fordert, alle Ungläubigen zu bekämpfen', 0],
        ['Eine Stadt erlaubt ein Gotteshaus, aber keinen Turm', 1],
        ['Ein christlicher Arzt liest das Werk eines muslimischen Arztes', 2],
      ],
      'Entscheidend ist, ob das Andere bekämpft, ertragen oder genutzt und geschätzt wird.',
    ),
  ],
  [
    'match-begriffe',
    BEG_FW.haltung,
    match(
      'Ordne die Begriffe zu.',
      [
        ['Absolutheitsanspruch', 'Nur die eigene Überzeugung kann wahr sein'],
        ['Duldung', 'Anderes wird ertragen, aber nicht gleichgestellt'],
        ['Austausch', 'Beide Seiten geben etwas weiter und lernen'],
      ],
      'Alle Menschen haben dieselben Rechte',
      'Die drei Begriffe helfen, Begegnungen zu beurteilen.',
    ),
  ],
  [
    'sa-friedrich',
    BEG_FW.beispiele,
    () =>
      sourceAnalysisTask({
        mode: 'text',
        question: '1229 schloss Kaiser Friedrich II. mit Sultan al-Kamil einen Vertrag über Jerusalem.',
        source: {
          author: 'TaskTrophy',
          title: 'Zum Vertrag von 1229',
          year: 2026,
          reference: 'erfundener Beispieltext',
          kind: 'example',
        },
        categories: ['Sachurteil', 'Werturteil'],
        segments: [
          { text: 'Der Kaiser erhielt Jerusalem durch Verhandlungen.', category: 'Sachurteil' },
          { text: 'Der Tempelberg blieb unter muslimischer Verwaltung.', category: 'Sachurteil' },
          { text: 'Verhandeln war klüger als Kämpfen.', category: 'Werturteil' },
          { text: 'Ich finde, der Vertrag ist ein gutes Vorbild.', category: 'Werturteil' },
          { text: 'Heute lesen wir darüber.' },
        ],
        solution: 'Sätze 1 und 2 Sachurteile, Sätze 3 und 4 Werturteile',
        explanation: 'Was geschah, lässt sich belegen. Ob es gut war, ist eine Bewertung, die man begründen muss.',
      }),
    'friedrich',
  ],
  [
    'mc-friedrich',
    BEG_FW.beispiele,
    mc(
      'Was zeigt der Vertrag von 1229 zwischen Friedrich II. und al-Kamil?',
      'Ein Streit ließ sich auch durch Verhandeln regeln',
      ['Die Kreuzzüge endeten damit für immer', 'Beide Herrscher wechselten ihre Religion', 'Jerusalem gehörte danach für immer den Christen'],
      'Der Vertrag galt nur auf Zeit, und auf beiden Seiten gab es Kritik daran. Er zeigt aber, dass Gespräche möglich waren.',
    ),
    'friedrich',
  ],
  [
    'map-friedrich',
    BEG_FW.beispiele,
    () =>
      historyMapTask({
        mode: 'select',
        names: true,
        map: 'vorderasien',
        question: 'Tippe die Stadt an, um deren Verwaltung es im Vertrag von 1229 ging.',
        places: ['jerusalem', 'damaskus', 'babylon', 'medina'],
        targets: ['jerusalem'],
        solution: 'Jerusalem',
        explanation: 'Christen erhielten den größten Teil der Stadt, der Tempelberg blieb muslimisch.',
      }),
    'friedrich',
  ],
  [
    'sa-schach',
    BEG_FW.beispiele,
    () =>
      sourceAnalysisTask({
        mode: 'evidence',
        question: 'Ein Buch über Spiele entstand 1283 im Auftrag von König Alfons X. von Kastilien.',
        statement: 'Das Buch zeigt, dass Menschen verschiedener Religionen miteinander Zeit verbringen konnten.',
        source: {
          author: 'TaskTrophy',
          title: 'Ein Bild aus dem Buch der Spiele, beschrieben',
          year: 2026,
          reference: 'erfundener Beispieltext nach dem Libro de los juegos (1283)',
          kind: 'example',
        },
        segments: [
          { text: 'Auf einem Bild spielen ein Jude und ein Muslim Schach.', evidence: true },
          { text: 'Sie sitzen sich am selben Brett gegenüber.', evidence: true },
          { text: 'Das Buch behandelt auch Würfelspiele.' },
          { text: 'Die Handschrift wird heute in Spanien aufbewahrt.' },
        ],
        solution: 'Sätze 1 und 2',
        explanation: 'Das gemeinsame Spiel ist ein Zeichen für Begegnung. Über gleiche Rechte sagt das Bild nichts.',
      }),
    'schach',
  ],
  [
    'mc-schach',
    BEG_FW.urteil,
    mc(
      'Ein Bild zeigt Muslim und Jude beim Schach. Was kann man daraus NICHT schließen?',
      'Dass alle Menschen gleiche Rechte hatten',
      ['Dass so eine Szene denkbar war', 'Dass Schach damals bekannt war', 'Dass jemand solche Szenen malte'],
      'Ein einzelnes Bild belegt keine Rechtslage. Dafür braucht man weitere Quellen.',
    ),
    'schach',
  ],
  [
    'class-urteil',
    BEG_FW.urteil,
    classify(
      'Sachurteil oder Werturteil?',
      ['Sachurteil', 'Werturteil'],
      [
        ['Die Kreuzfahrer töteten 1099 viele Einwohner Jerusalems', 0],
        ['Diese Gewalt war ein schweres Unrecht', 1],
        ['In Toledo wurden Bücher übersetzt', 0],
        ['So eine Zusammenarbeit wünsche ich mir heute auch', 1],
      ],
      'Sachurteile beschreiben und erklären, Werturteile bewerten.',
    ),
  ],
  [
    'ce-haltung',
    BEG_FW.haltung,
    cause(
      'Verbinde Haltung und mögliche Folge.',
      [
        ['Eine Seite hält sich allein im Recht', 'Gewalt und Zwang werden leichter gerechtfertigt'],
        ['Eine Minderheit wird nur geduldet', 'Ihre Sicherheit hängt vom Willen der Herrschenden ab'],
        ['Kaufleute und Gelehrte begegnen sich', 'Waren und Ideen werden weitergegeben'],
      ],
      'Haltungen haben Folgen für das Zusammenleben.',
    ),
  ],
  [
    'sa-stimmen',
    BEG_FW.haltung,
    () =>
      sourceAnalysisTask({
        mode: 'text',
        question: 'Drei Stimmen auf einem Marktplatz. Welche Haltung sprechen sie aus?',
        source: {
          author: 'TaskTrophy',
          title: 'Gespräch in einer Hafenstadt',
          year: 2026,
          reference: 'erfundener Beispieltext',
          kind: 'example',
        },
        categories: ['nur eigener Glaube gilt', 'Duldung', 'Austausch'],
        segments: [
          { text: 'Fremde Bräuche gehören verboten.', category: 'nur eigener Glaube gilt' },
          { text: 'Sollen sie beten, solange sie zahlen und still sind.', category: 'Duldung' },
          { text: 'Zeig mir, wie du rechnest, dann zeige ich dir meine Waage.', category: 'Austausch' },
          { text: 'Der Fisch ist heute teuer.' },
          { text: 'Das Schiff kommt am Abend.' },
          { text: 'Wer anders glaubt, kann niemals recht haben.', category: 'nur eigener Glaube gilt' },
        ],
        solution: 'Sätze 1 und 6 nur eigener Glaube, Satz 2 Duldung, Satz 3 Austausch',
        explanation: 'Verbieten, ertragen und voneinander lernen unterscheiden sich deutlich.',
      }),
  ],
  [
    'multi-gutesurteil',
    BEG_FW.urteil,
    multi(
      'Was gehört zu einem gut begründeten Urteil über Begegnungen im Mittelalter?',
      ['Beispiele für Konflikt und für Austausch prüfen', 'Die Sicht der verschiedenen Seiten vergleichen'],
      ['Nur die Berichte einer Seite lesen', 'Zuerst das Urteil festlegen, dann Belege auswählen'],
      'Ein faires Urteil stützt sich auf mehrere Belege und Blickwinkel.',
    ),
  ],
  [
    'write-duldung',
    BEG_FW.haltung,
    write(
      'Wie nennt man eine Haltung, die andere Überzeugungen gelten lässt und achtet? Das Wort beginnt mit T.',
      ['Toleranz', 'die Toleranz'],
      'Toleranz kommt vom lateinischen Wort für „ertragen“. Heute meint man damit auch Achtung.',
    ),
  ],
  [
    'sort-friedrich',
    BEG_FW.beispiele,
    sort(
      'Ordne die Begegnungen nach der Zeit.',
      [
        'Die Kreuzfahrer erobern Jerusalem',
        'Friedrich II. verhandelt mit al-Kamil',
        'Das Schachbild im Buch der Spiele entsteht',
        'Granada ergibt sich den christlichen Königen',
      ],
      '1099, 1229, 1283, 1492.',
    ),
  ],
  [
    'tl-begegnung',
    BEG_FW.beispiele,
    () =>
      timelineTask({
        mode: 'duration',
        question: 'Wie viele Jahre liegen zwischen der Eroberung Jerusalems 1099 und dem Vertrag von 1229?',
        axis: { min: 1000, max: 1300, step: 1, tickStep: 50 },
        from: 1099,
        to: 1229,
        solution: '130 Jahre',
        explanation: '1229 minus 1099 ergibt 130 Jahre.',
      }),
  ],
  [
    'mc-duldungheute',
    BEG_FW.urteil,
    mc(
      'Warum darf man Duldung im Mittelalter nicht mit heutiger Gleichberechtigung verwechseln?',
      'Geduldete Gruppen hatten weniger Rechte',
      ['Geduldete Gruppen durften nirgends wohnen', 'Gleiche Rechte gab es damals für alle', 'Duldung galt damals nur für Christen'],
      'Duldung war eine widerrufbare Erlaubnis. Gleichberechtigung ist ein Anspruch auf gleiche Rechte.',
    ),
  ],
])

/* ------------------------------------------------------------------ Toleranz heute */

const HEU_FW = {
  grund: wiki(
    'Grundgesetz für die Bundesrepublik Deutschland',
    'Die ersten Artikel des Grundgesetzes enthalten Grundrechte. Sie schützen jeden Menschen auch gegenüber dem Staat. Wo die Rechte verschiedener Menschen aufeinandertreffen, muss ein Ausgleich gesucht werden.',
  ),
  welt: wiki(
    'Allgemeine Erklärung der Menschenrechte',
    'Nach dem Zweiten Weltkrieg suchten viele Staaten nach gemeinsamen Regeln zum Schutz der Menschen. Die Vereinten Nationen beschlossen dazu 1948 eine Erklärung. Sie wird bis heute in vielen Ländern zitiert, aber nicht überall eingehalten.',
  ),
  alltag: wiki(
    'Religionsfreiheit',
    'In Deutschland leben Menschen mit vielen Religionen und ohne Religion zusammen. In Schule, Nachbarschaft und Verein entstehen dabei auch Fragen. Gespräche und faire Regeln helfen, sie zu klären.',
  ),
  fanatismus: wiki(
    'Fundamentalismus',
    'Überzeugungen zu haben ist etwas Gutes. Problematisch wird es, wenn jemand keine andere Meinung mehr zulässt. Solche Haltungen gibt es in verschiedenen Religionen und auch ohne Religion.',
  ),
}

const GG4 = {
  author: 'Parlamentarischer Rat',
  title: 'Grundgesetz, Artikel 4 Absatz 1 und 2',
  year: 1949,
  reference: 'gesetze-im-internet.de/gg/art_4.html',
  kind: 'original' as const,
}

const heute = pool('heu', [
  [
    'sa-art4',
    HEU_FW.grund,
    () =>
      sourceAnalysisTask({
        mode: 'text',
        question: 'Lies Artikel 4 des Grundgesetzes. Was wird in welchem Satzteil geschützt?',
        source: GG4,
        categories: ['Überzeugung haben und sagen', 'Religion praktizieren, etwa beten und feiern'],
        segments: [
          { text: 'Die Freiheit des Glaubens, des Gewissens', category: 'Überzeugung haben und sagen' },
          { text: 'und die Freiheit des religiösen und weltanschaulichen Bekenntnisses', category: 'Überzeugung haben und sagen' },
          { text: 'sind unverletzlich.' },
          { text: 'Die ungestörte Religionsausübung', category: 'Religion praktizieren, etwa beten und feiern' },
          { text: 'wird gewährleistet.' },
        ],
        solution: 'Teile 1 und 2 Überzeugung, Teil 4 Ausübung',
        explanation: 'Artikel 4 schützt die Überzeugung und auch, sie auszuüben, etwa durch Gebet oder Feste.',
      }),
    'art4',
  ],
  [
    'write-gg',
    HEU_FW.alltag,
    write(
      'Wie heißt die Verfassung der Bundesrepublik Deutschland, die die Glaubensfreiheit schützt?',
      ['Grundgesetz', 'das Grundgesetz', 'GG'],
      'Das Grundgesetz gilt seit 1949. Artikel 4 schützt Glauben und Bekenntnis.',
    ),
  ],
  [
    'sa-aemr',
    HEU_FW.welt,
    () =>
      sourceAnalysisTask({
        mode: 'evidence',
        question: 'Allgemeine Erklärung der Menschenrechte, Artikel 18 (Auszug).',
        statement: 'Ein Mensch darf seine Religion auch ändern.',
        source: {
          author: 'Vereinte Nationen',
          title: 'Allgemeine Erklärung der Menschenrechte, Artikel 18, deutsche Fassung',
          year: 1948,
          reference: 'Resolution 217 A (III) der UN-Generalversammlung, deutsche Fassung',
          kind: 'translation',
        },
        segments: [
          { text: 'Jeder hat das Recht auf Gedanken-, Gewissens- und Religionsfreiheit;' },
          { text: 'dieses Recht schließt die Freiheit ein, seine Religion oder Überzeugung zu wechseln,', evidence: true },
          { text: 'sowie die Freiheit, seine Religion oder Weltanschauung allein oder in Gemeinschaft mit anderen … zu bekennen.' },
        ],
        solution: 'Satzteil 2',
        explanation: 'Der Wechsel wird ausdrücklich genannt.',
      }),
  ],
  [
    'class-faelle',
    HEU_FW.alltag,
    classify(
      'Erfundene Fälle: Durch Religionsfreiheit geschützt oder nicht?',
      ['geschützt', 'nicht geschützt'],
      [
        ['Amira fastet freiwillig im Ramadan', 0],
        ['David feiert mit seiner Familie den Sabbat', 0],
        ['Lena besucht keinen Gottesdienst und glaubt an keinen Gott', 0],
        ['Jemand zwingt einen Mitschüler, an seinem Gebet teilzunehmen', 1],
        ['Jemand beschädigt ein Gotteshaus, weil er die Religion ablehnt', 1],
      ],
      'Religionsfreiheit schützt das Glauben und das Nichtglauben. Sie erlaubt nicht, anderen zu schaden oder sie zu zwingen.',
    ),
    'faelle',
  ],
  [
    'sa-klasse',
    HEU_FW.alltag,
    () =>
      sourceAnalysisTask({
        mode: 'text',
        question: 'Die Klasse 6b plant ein Schulfest. Ordne die Beiträge ein.',
        source: {
          author: 'TaskTrophy',
          title: 'Klassenrat der 6b',
          year: 2026,
          reference: 'erfundener Beispieltext',
          kind: 'example',
        },
        categories: ['achtet andere', 'grenzt aus'],
        segments: [
          { text: 'Wir bieten auch Essen ohne Schweinefleisch an.', category: 'achtet andere' },
          { text: 'Wer anders isst, soll eben wegbleiben.', category: 'grenzt aus' },
          { text: 'Fragen wir, wann niemand einen wichtigen Feiertag hat.', category: 'achtet andere' },
          { text: 'Wir treffen uns um drei Uhr.' },
          { text: 'Die Musik ist laut.' },
        ],
        solution: 'Sätze 1 und 3 achtend, Satz 2 ausgrenzend',
        explanation: 'Rücksicht heißt, Bedürfnisse anderer mitzudenken. Ausgrenzung schließt Menschen wegen ihrer Gewohnheiten aus.',
      }),
  ],
  [
    'match-begriffe',
    HEU_FW.fanatismus,
    match(
      'Ordne die Begriffe zu.',
      [
        ['Religionsfreiheit', 'Recht, zu glauben, zu wechseln oder nicht zu glauben'],
        ['Fundamentalismus', 'starres Festhalten an einer einzigen Auslegung'],
        ['Diskriminierung', 'Benachteiligung wegen eines Merkmals wie der Religion'],
      ],
      'Pflicht, einer bestimmten Religion anzugehören',
      'Die Begriffe helfen, Fälle aus dem Alltag einzuordnen.',
    ),
  ],
  [
    'mc-alter',
    HEU_FW.alltag,
    mc(
      'Ab welchem Alter entscheidet ein Kind in Deutschland selbst über sein religiöses Bekenntnis?',
      'ab 14 Jahren',
      ['ab 6 Jahren', 'ab 10 Jahren', 'ab 21 Jahren'],
      'Das Gesetz über die religiöse Kindererziehung nennt das vollendete 14. Lebensjahr.',
    ),
  ],
  [
    'mc-grenze',
    HEU_FW.grund,
    mc(
      'Wo endet die Freiheit, die eigene Religion auszuüben?',
      'Wo die Rechte anderer verletzt werden',
      ['Wo jemand eine Religion nicht kennt', 'Wo eine Religion nur wenige Anhänger hat', 'Wo die Mehrheit etwas ungewohnt findet'],
      'Ungewohntes muss man aushalten. Zwang und Gewalt schützt kein Grundrecht.',
    ),
    'faelle',
  ],
  [
    'tl-rechte',
    HEU_FW.welt,
    () =>
      timelineTask({
        mode: 'place',
        question: 'Lege die Texte auf den Zeitstrahl.',
        axis: { min: 1900, max: 2025, step: 1, tickStep: 20 },
        events: [
          { label: 'Grundgesetz tritt in Kraft', year: 1949, tolerance: 8 },
          { label: 'Weimarer Verfassung', year: 1919, tolerance: 8 },
          { label: 'Grundgesetz gilt in Ost und West', year: 1990, tolerance: 8 },
        ],
        solution: '1919 Weimar, 1949 Grundgesetz, 1990 ganz Deutschland',
        explanation: 'Schon die Weimarer Verfassung schützte den Glauben. Das Grundgesetz von 1949 tut es seit 1990 in ganz Deutschland.',
      }),
  ],
  [
    'sort-schritte',
    HEU_FW.alltag,
    sort(
      'Ein Streit um religiöse Kleidung in der Klasse: Ordne ein sinnvolles Vorgehen.',
      [
        'nachfragen und zuhören',
        'klären, welche Rechte und Regeln gelten',
        'gemeinsam eine Lösung suchen',
        'nach einiger Zeit prüfen, ob sie trägt',
      ],
      'Erst verstehen, dann die Regeln klären, dann gemeinsam handeln.',
    ),
  ],
  [
    'ce-verlauf',
    HEU_FW.fanatismus,
    cause(
      'Verbinde Ursache und mögliche Wirkung.',
      [
        ['Menschen kennen die Feste anderer nicht', 'Vorurteile entstehen leichter'],
        ['Nachbarn laden sich gegenseitig ein', 'Sie lernen Gewohnheiten aus erster Hand kennen'],
        ['Eine Gruppe lässt keine andere Meinung zu', 'Gespräche werden schwierig oder brechen ab'],
      ],
      'Begegnung und Offenheit beeinflussen, wie Menschen miteinander umgehen.',
    ),
  ],
  [
    'multi-hilfe',
    HEU_FW.alltag,
    multi(
      'Jemand wird wegen seiner Religion verspottet. Was hilft?',
      ['deutlich sagen, dass das nicht in Ordnung ist', 'eine Lehrkraft um Unterstützung bitten'],
      ['mitlachen, damit niemand böse wird', 'so tun, als sei nichts geschehen'],
      'Widerspruch und Hilfe holen schützen die betroffene Person.',
    ),
  ],
  [
    'class-gesch',
    HEU_FW.grund,
    classify(
      'Vergleiche: Gilt das für die Duldung im Mittelalter oder für die Religionsfreiheit heute?',
      ['Duldung im Mittelalter', 'Grundrecht heute'],
      [
        ['Ein Herrscher gewährt die Erlaubnis und kann sie entziehen', 0],
        ['Eine Minderheit zahlt für ihren Schutz eine Sonderabgabe', 0],
        ['Jeder kann vor Gericht sein Recht einklagen', 1],
        ['Das Recht gilt für alle Religionen gleich', 1],
      ],
      'Früher war Duldung oft ein Vorrecht auf Widerruf. Heute ist die Glaubensfreiheit ein Grundrecht für alle.',
    ),
  ],
  [
    'mc-fundament',
    HEU_FW.fanatismus,
    mc(
      'Woran erkennt man eine fanatische Haltung?',
      'Sie duldet keinen Widerspruch',
      ['Sie feiert gern religiöse Feste', 'Sie betet mehrmals am Tag', 'Sie trägt ein religiöses Zeichen'],
      'Frömmigkeit ist kein Fanatismus. Fanatisch ist, wer andere Meinungen nicht gelten lässt.',
    ),
  ],
  [
    'write-diskriminierung',
    HEU_FW.alltag,
    write(
      'Wie lautet das Fremdwort dafür, dass jemand wegen seiner Religion benachteiligt wird?',
      ['Diskriminierung', 'eine Diskriminierung', 'diskriminiert'],
      'Artikel 3 des Grundgesetzes verbietet, Menschen wegen ihres Glaubens zu benachteiligen.',
    ),
  ],
  [
    'mc-aemr',
    HEU_FW.welt,
    mc(
      'Was unterscheidet die Menschenrechtserklärung von 1948 vom Grundgesetz?',
      'Sie richtet sich an Menschen in aller Welt',
      ['Sie gilt nur in den Staaten Europas', 'Sie wurde vor dem Ersten Weltkrieg verfasst', 'Sie nennt keine Freiheit der Religion'],
      'Die Erklärung der Vereinten Nationen ist ein weltweiter Maßstab. Das Grundgesetz ist die Verfassung Deutschlands und einklagbar.',
    ),
  ],
])

export const GESCHICHTE_6_NEU_G_GENERATORS: Record<string, Topic['generate']> = {
  'ge-k6-lb3-religionen__neu': religionen,
  'ge-k6-lb3-juden__neu': juden,
  'ge-k6-lb3-juden-verfolgung__neu': verfolgung,
  'ge-k6-lb3-islam__neu': islam,
  'ge-k6-lb3-kreuzzuege__neu': kreuzzuege,
  'ge-k6-lb3-al-andalus__neu': andalus,
  'ge-k6-lb3-kulturtransfer__neu': transfer,
  'ge-k6-lb3-begegnung__neu': begegnung,
  'ge-k6-lb3-toleranz-heute__neu': heute,
}
