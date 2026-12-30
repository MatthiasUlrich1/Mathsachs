/**
 * K5 Geschichte — hand-authored banks for former „Neu“ placeholders (Lehrplan Gym Sachsen).
 * Themen: Archäologie Sachsen, Jetztmensch, Gesellschaftspyramide, Polis,
 * Gruppen ohne Mitbestimmung, Ressourcen, Landschaftswandel.
 * Interaktionen aus dem Gesamtportfolio (Zuordnen, Klassifikation, Bildbeschriftung,
 * Sortieren, Ursache–Wirkung, MC/Multi, Richtig/Falsch).
 * Keine Bulk-Skripte — Inhalte bewusst pro Thema gesetzt.
 * Pack: neu:true + released:false bis expliziter Freigabe.
 */
import type { Rng } from '../lib/rng'
import {
  causeEffectTask,
  choicePickTask,
  imageLabelSlotsTask,
  mixedVariants,
  multiSelectTask,
} from './taskHelpers'
import {
  bioFw,
  classifySlotsTask,
  matchTermsTask,
  shuffle,
  shuffleChoices,
  sortChronologyTask,
  trueFalse,
} from './biologieHelpers'
import type { Topic } from './types'

const geFw = bioFw

/** Themen-Fachwissen — allgemeines Sachwissen, nie die konkrete Lösung. */
const TOPIC_FW = {
  archaeo: geFw(
    'Archäologie erschließt Vergangenheit über materielle Überreste aus dem Boden. Der Fundkontext (Lage, Schicht, Begleitfunde) ist oft wichtiger als das Einzelstück. Regionalgeschichte verbindet örtliche Funde mit größeren Epochen.',
    'Wikipedia: Archäologie',
    'https://de.wikipedia.org/wiki/Arch%C3%A4ologie',
  ),
  jetztmensch: geFw(
    'Der heutige Mensch bildet eine eigene Art innerhalb der Gattung Homo. Frühere Menschenformen unterscheiden sich in Körperbau, Werkzeugen und Lebensweise. Steinzeitliche Stufen (Alt-/Jungsteinzeit) beschreiben Technik und Ernährung, nicht nur „Jahre“.',
    'Wikipedia: Homo sapiens',
    'https://de.wikipedia.org/wiki/Homo_sapiens',
  ),
  pyramide: geFw(
    'Die altägyptische Gesellschaft wird oft als Pyramide beschrieben: Wenige an der Spitze, viele an der Basis. Schrift und Verwaltung stützten Herrschaft und Wirtschaft. Hieroglyphen waren vor allem eine Angelegenheit gebildeter Schreiber.',
    'Wikipedia: Altes Ägypten',
    'https://de.wikipedia.org/wiki/Altes_%C3%84gypten',
  ),
  polis: geFw(
    'Eine Polis war ein griechischer Stadtstaat: Stadt, Umland und oft ein Hafen bildeten eine politische Einheit. Typisch sind Agora (Markt und Versammlung) und Akropolis (Burgberg mit Heiligtümern). Die Bewohner fühlten sich vor allem ihrer Polis zugehörig.',
    'Wikipedia: Polis',
    'https://de.wikipedia.org/wiki/Polis',
  ),
  ohne: geFw(
    'In der attischen Demokratie galten nur erwachsene Männer mit Bürgerrecht als politisch berechtigt. Frauen, Metöken (Zugewanderte ohne Bürgerrecht) und Sklaven lebten in der Polis, hatten aber keine Stimme in der Volksversammlung.',
    'Wikipedia: Attische Demokratie',
    'https://de.wikipedia.org/wiki/Attische_Demokratie',
  ),
  ressourcen: geFw(
    'Ohne Trinkwasser, fruchtbaren Ackerboden und Essen konnte keine frühe Gesellschaft bestehen. Hochkulturen am Nil oder in Flusstälern nutzten Überschwemmung und Bewässerung. Knappheit und Technik prägen Siedlung und Herrschaft.',
    'Wikipedia: Ressource',
    'https://de.wikipedia.org/wiki/Ressource',
  ),
  landschaft: geFw(
    'Menschen verändern Landschaften durch Rodung, Ackerbau und Siedlung. Waldverlust kann Erosion begünstigen. Technik (Pflug, Metallwerkzeuge) beschleunigt Nutzung — Folgen für Boden und Umwelt sind historisch oft spürbar.',
    'Wikipedia: Landschaft',
    'https://de.wikipedia.org/wiki/Landschaft',
  ),
} as const

/**
 * Polis-Ansicht: Leo von Klenze, Ideale Ansicht der Akropolis (1846), Public Domain.
 * Gemälde ohne Textbeschriftung — keine Spoiler-Abdeckung nötig.
 * 1 Unterstadt · 2 Propyläen · 3 Parthenon · 4 Akropolis (Burgberg)
 */
const POLIS_DIAGRAM = {
  imageSrc: '/anatomy/polis-athen-uebersicht.jpg',
  imageAlt: 'Ideale Ansicht der Akropolis und des Areopags in Athen (Leo von Klenze, 1846)',
  attribution:
    'Leo von Klenze: Ideale Ansicht der Akropolis und des Areopag in Athen (1846), ' +
    'Neue Pinakothek / Wikimedia Commons, Public Domain — ' +
    'https://commons.wikimedia.org/wiki/File:Klenze,_Leo_von_-_Ideale_Ansicht_der_Akropolis_und_des_Areopag_in_Athen,_1846.jpg ' +
    '(Drop-Felder/Leader nur UI-Overlay; Bild unverändert).',
  slots: [
    // Felder liegen im freien Himmel, damit sie auf 375 px keinen Zielpunkt verdecken.
    { id: 'unterstadt', x: 15, y: 34, targetX: 10.0, targetY: 57.0, label: 'Unterstadt' },
    { id: 'propylaen', x: 30, y: 10, targetX: 44.0, targetY: 39.0, label: 'Propyläen' },
    { id: 'parthenon', x: 63, y: 9, targetX: 63.0, targetY: 33.0, label: 'Parthenon' },
    { id: 'akropolis', x: 83, y: 31, targetX: 74.0, targetY: 48.0, label: 'Akropolis' },
  ],
} as const

function knowledgeMc(
  rng: Rng,
  items: Array<{ q: string; correct: string; wrong: string[] }>,
  keyPrefix: string,
  topicFw: ReturnType<typeof geFw>,
) {
  const it = items[Math.floor(rng() * items.length)]!
  return choicePickTask({
    question: it.q,
    choices: shuffleChoices(rng, [it.correct, ...it.wrong], it.correct),
    correct: it.correct,
    solution: it.correct,
    explanation: 'Prüfe Begriffe und Zusammenhänge am Schulstoff.',
    fachwissen: topicFw,
    dedupeKey: `${keyPrefix}:${it.q.slice(0, 48)}`,
    contentIds: [`${keyPrefix}:${it.q.slice(0, 48)}`],
  })
}

function causePairs(
  rng: Rng,
  opts: {
    question: string
    pairs: Array<{ cause: string; effect: string }>
    distractorEffects: string[]
    explanation: string
    fachwissen: ReturnType<typeof geFw>
    dedupeKey: string
  },
) {
  const left = opts.pairs.map((p, i) => ({ id: `c${i}`, label: p.cause }))
  const rightCore = opts.pairs.map((p, i) => ({ id: `e${i}`, label: p.effect }))
  const distractors = opts.distractorEffects.map((label, i) => ({ id: `xd${i}`, label }))
  const right = shuffle(rng, [...rightCore, ...distractors])
  const correctLinks: Record<string, string> = {}
  opts.pairs.forEach((_, i) => {
    correctLinks[`c${i}`] = `e${i}`
  })
  // Lösung = echte Zuordnungen (nicht nur ein Merksatz).
  const solution = opts.pairs.map((p) => `${p.cause} → ${p.effect}`).join('; ')
  return causeEffectTask({
    question: opts.question,
    left,
    right,
    correctLinks,
    solution,
    explanation: opts.explanation,
    fachwissen: opts.fachwissen,
    dedupeKey: opts.dedupeKey,
    contentIds: [opts.dedupeKey],
  })
}

const pick = <T,>(rng: Rng, arr: readonly T[]): T =>
  arr[Math.floor(rng() * arr.length)]!

// ─── Archäologie Sachsen ─────────────────────────────────────────────────────

function archaeoMc(rng: Rng) {
  const items = [
    {
      q: 'Womit arbeitet Archäologie besonders?',
      correct: 'Mit materiellen Funden und Grabungen',
      wrong: [
        'Mit Berichten noch lebender Zeugen',
        'Mit Sagen, die man weitererzählt hat',
        'Mit Chroniken späterer Schreiber',
      ],
    },
    {
      q: 'Warum ist der Fundkontext wichtig?',
      correct: 'Lage und Begleitfunde helfen bei der Einordnung',
      wrong: [
        'Weil er den Verkaufswert eines Fundes erhöht',
        'Weil er den Finder zum Eigentümer macht',
        'Weil man dann nicht mehr graben muss',
      ],
    },
    {
      q: 'Was meint Regionalgeschichte bei Funden in Sachsen?',
      correct: 'Örtliche Funde in größere Epochen einordnen',
      wrong: [
        'Alle Funde als gleich alt zu behandeln',
        'Nur Sagen über einen Ort nachzuerzählen',
        'Funde ohne Fundort in Sammlungen zu ordnen',
      ],
    },
  ]
  const it = pick(rng, items)
  return choicePickTask({
    question: it.q,
    choices: shuffleChoices(rng, [it.correct, ...it.wrong], it.correct),
    correct: it.correct,
    solution: it.correct,
    explanation: 'Materielle Quellen und Kontext erschließen Vergangenheit.',
    fachwissen: TOPIC_FW.archaeo,
    dedupeKey: `ge:k5:archaeo:mc:${it.q.slice(0, 40)}`,
    contentIds: [`ge:k5:archaeo:mc:${it.q.slice(0, 40)}`],
  })
}

function archaeoMatch(rng: Rng) {
  const terms = ['Grabung', 'Fundkontext', 'Faustkeil']
  const meanings = [
    'Systematisches Freilegen von Schichten',
    'Lage und Begleitfunde eines Objekts',
    'Steinwerkzeug aus der Altsteinzeit',
  ]
  return matchTermsTask(rng, {
    question: 'Was gehört zusammen?',
    terms,
    meanings,
    distractor: 'Schriftlicher Bericht eines Augenzeugen',
    solution: terms.map((t, i) => `${t} → ${meanings[i]}`).join('; '),
    explanation: 'Begriffe der archäologischen Arbeit sauber trennen.',
    fachwissen: TOPIC_FW.archaeo,
    dedupeKey: 'ge:k5:archaeo:match',
    contentIds: ['ge:k5:archaeo:match'],
  })
}

function archaeoClassify(rng: Rng) {
  const pairs = [
    { a: 'Keramikscherbe in Schicht', b: 'Materielle Quelle' },
    { a: 'Heutiges Schulbuch über Steinzeit', b: 'Sekundärdarstellung' },
    { a: 'Grabungsfoto mit Maßstab', b: 'Dokumentation des Fundorts' },
  ]
  return classifySlotsTask(rng, {
    question: 'Ordne zu: Was beschreibt die Quelle / den Umgang?',
    slotLabels: pairs.map((p) => p.a),
    itemLabels: pairs.map((p) => p.b),
    correctSlots: [0, 1, 2],
    distractors: ['Schriftliche Überlieferung'],
    solution: pairs.map((p) => `${p.a} → ${p.b}`).join('; '),
    explanation: 'Quellenarten und Dokumentation unterscheiden.',
    fachwissen: TOPIC_FW.archaeo,
  })
}

function archaeoCause(rng: Rng) {
  return causePairs(rng, {
    question: 'Ursache und Folge in der Archäologie.',
    pairs: [
      { cause: 'Schichten sorgfältig getrennt', effect: 'Datierung wird zuverlässiger' },
      { cause: 'Fund ohne Lageangabe', effect: 'Einordnung wird schwieriger' },
      { cause: 'Regionale Funde verglichen', effect: 'Verbindungen zu Epochen werden sichtbar' },
    ],
    distractorEffects: ['Fundort bleibt unbekannt'],
    explanation: 'Methode und Dokumentation bestimmen die Aussagekraft.',
    fachwissen: TOPIC_FW.archaeo,
    dedupeKey: 'ge:k5:archaeo:cause',
  })
}

function archaeoTf(rng: Rng) {
  return trueFalse(rng, {
    statement: 'Ein einzelner schöner Fund ohne Fundort reicht für sichere Datierung völlig aus.',
    correct: false,
    explanation: 'Ohne Kontext fehlt oft die sichere zeitliche und räumliche Einordnung.',
    fachwissen: TOPIC_FW.archaeo,
    dedupeKey: 'ge:k5:archaeo:tf',
    contentIds: ['ge:k5:archaeo:tf'],
  })
}

function archaeoKnow(rng: Rng) {
  return knowledgeMc(
    rng,
    [
      {
        q: 'Warum eignen sich Steinwerkzeuge für die Vorgeschichte?',
        correct: 'Weil sie erhalten bleiben und Technik zeigen',
        wrong: [
          'Weil auf ihnen oft das Jahr eingeritzt ist',
          'Weil sie die ältesten Schriftzeichen tragen',
          'Weil nur Könige solche Werkzeuge besaßen',
        ],
      },
      {
        q: 'Was leistet eine Grabungsdokumentation?',
        correct: 'Sie hält Fundlage und Beobachtungen fest',
        wrong: [
          'Sie ersetzt alle späteren Untersuchungen',
          'Sie bestimmt den Verkaufspreis der Funde',
          'Sie stellt die Fundschichten wieder her',
        ],
      },
    ],
    'ge:k5:archaeo:know',
    TOPIC_FW.archaeo,
  )
}

function archaeoMc2(rng: Rng) {
  const items = [
    {
      q: 'Was ist ein typischer Fund aus der Steinzeit in Sachsen?',
      correct: 'Klinge oder Schaber aus Feuerstein',
      wrong: ['Eiserne Pflugschar von einem Acker', 'Silberne Münze aus einem Marktort', 'Bronzeschwert aus einem Grab'],
    },
    {
      q: 'Wie heißt das planmäßige Freilegen einer Fundstelle, Schicht für Schicht?',
      correct: 'Grabung',
      wrong: ['Sondierung', 'Restaurierung', 'Kartierung'],
    },
    {
      q: 'Was verrät die Fundschicht (Stratigraphie)?',
      correct: 'Relative Zeitfolge: tiefer ist meist älter',
      wrong: ['Das genaue Todesjahr: auf den Tag bestimmbar', 'Die Fundtiefe: ohne Bedeutung für das Alter', 'Die Zeitfolge: höher liegend = stets älter'],
    },
  ]
  const it = pick(rng, items)
  return choicePickTask({
    question: it.q,
    choices: shuffleChoices(rng, [it.correct, ...it.wrong], it.correct),
    correct: it.correct,
    solution: it.correct,
    explanation: 'Funde, Grabung und Schichten sind Kern der archäologischen Methode.',
    fachwissen: TOPIC_FW.archaeo,
    dedupeKey: `ge:k5:archaeo:mc2:${it.q.slice(0, 40)}`,
    contentIds: [`ge:k5:archaeo:mc2:${it.q.slice(0, 40)}`],
  })
}

function archaeoMatch2(rng: Rng) {
  const terms = ['Stratigraphie', 'Typologie', 'C14-Datierung']
  const meanings = [
    'Schichtenfolge lesen',
    'Formvergleich von Artefakten',
    'Alter von Holz, Knochen und Kohle messen',
  ]
  return matchTermsTask(rng, {
    question: 'Methode und Bedeutung.',
    terms,
    meanings,
    distractor: 'Bericht eines späteren Chronisten',
    solution: terms.map((t, i) => `${t} → ${meanings[i]}`).join('; '),
    explanation: 'Wichtige Verfahren zur zeitlichen Einordnung.',
    fachwissen: TOPIC_FW.archaeo,
    dedupeKey: 'ge:k5:archaeo:match2',
    contentIds: ['ge:k5:archaeo:match2'],
  })
}

function archaeoClassify2(rng: Rng) {
  const pairs = [
    { a: 'Keramikscherbe mit Verzierung', b: 'Kann auf Kultur/Kulturkreis hinweisen' },
    { a: 'Tierknochen mit Schnittspuren', b: 'Zeugnis für Ernährung und Werkzeugnutzung' },
    { a: 'Pflanzenreste (verkohlt)', b: 'Hinweis auf Anbau und Umwelt' },
  ]
  return classifySlotsTask(rng, {
    question: 'Ordne Fund und archäologische Aussage zu.',
    slotLabels: pairs.map((p) => p.a),
    itemLabels: pairs.map((p) => p.b),
    correctSlots: [0, 1, 2],
    distractors: ['Schriftliche Urkunde'],
    solution: pairs.map((p) => `${p.a} → ${p.b}`).join('; '),
    explanation: 'Verschiedene Fundarten liefern unterschiedliche Informationen.',
    fachwissen: TOPIC_FW.archaeo,
  })
}

function archaeoSort(rng: Rng) {
  const labels = [
    'Fund wird im Gelände entdeckt',
    'Grabung mit Dokumentation',
    'Bestimmung und Datierung im Labor',
    'Einordnung in Regionalgeschichte',
  ]
  return sortChronologyTask(rng, {
    question: 'Ordne den archäologischen Arbeitsablauf.',
    labels,
    solution: labels.join(' → '),
    explanation: 'Vom Fund bis zur historischen Aussage.',
    fachwissen: TOPIC_FW.archaeo,
    dedupeKey: 'ge:k5:archaeo:sort',
  })
}

export const geArchaologieSachsen: Topic['generate'] = mixedVariants(
  archaeoMc,
  archaeoMatch,
  archaeoClassify,
  archaeoCause,
  archaeoTf,
  archaeoKnow,
  archaeoMc2,
  archaeoMatch2,
  archaeoClassify2,
  archaeoSort,
)

// ─── Entwicklungsstufen zum Jetztmenschen ────────────────────────────────────

function jetztMc(rng: Rng) {
  const items = [
    {
      q: 'Zu welcher Art gehört der heutige Mensch?',
      correct: 'Homo sapiens',
      wrong: ['Homo erectus', 'Homo habilis', 'Homo neanderthalensis'],
    },
    {
      q: 'Was kennzeichnet die Jungsteinzeit besonders?',
      correct: 'Ackerbau, Viehzucht und sesshafteres Leben',
      wrong: [
        'Wandern, Jagen und Sammeln in kleinen Gruppen',
        'Erste Werkzeuge und Waffen aus Eisen',
        'Städte, Schrift und Könige in Palästen',
      ],
    },
    {
      q: 'Wozu dienen Steinwerkzeuge als Quelle?',
      correct: 'Sie zeigen Technik und Lebensweise früher Menschen',
      wrong: [
        'Sie verraten die Namen früher Menschen',
        'Sie nennen das genaue Jahr ihrer Herstellung',
        'Sie zeigen, welche Sprache man sprach',
      ],
    },
  ]
  const it = pick(rng, items)
  return choicePickTask({
    question: it.q,
    choices: shuffleChoices(rng, [it.correct, ...it.wrong], it.correct),
    correct: it.correct,
    solution: it.correct,
    explanation: 'Art, Technik und Lebensweise gehören zusammen.',
    fachwissen: TOPIC_FW.jetztmensch,
    dedupeKey: `ge:k5:jetzt:mc:${it.q.slice(0, 40)}`,
    contentIds: [`ge:k5:jetzt:mc:${it.q.slice(0, 40)}`],
  })
}

function jetztSort(rng: Rng) {
  const labels = [
    'Frühe Menschenformen mit einfachen Steinwerkzeugen',
    'Ausbreitung von Homo sapiens',
    'Übergang zu Ackerbau und Viehzucht (Jungsteinzeit)',
  ]
  return sortChronologyTask(rng, {
    question: 'Ordne grob von früher nach später (Schulüberblick).',
    labels,
    solution: labels.join(' → '),
    explanation: 'Grobe Abfolge für die Orientierung — ohne Detailstreit.',
    fachwissen: TOPIC_FW.jetztmensch,
    dedupeKey: 'ge:k5:jetzt:sort',
  })
}

function jetztMatch(rng: Rng) {
  const terms = ['Homo sapiens', 'Altsteinzeit', 'Jungsteinzeit']
  const meanings = [
    'Art des heutigen Menschen',
    'Lange Phase mit Jagd/Sammeln und Steinwerkzeugen',
    'Phase mit Ackerbau und Sesshaftigkeit',
  ]
  return matchTermsTask(rng, {
    question: 'Begriff und Bedeutung.',
    terms,
    meanings,
    distractor: 'Werkzeug aus Eisen',
    solution: terms.map((t, i) => `${t} → ${meanings[i]}`).join('; '),
    explanation: 'Fachbegriffe der Menschheitsgeschichte in K5.',
    fachwissen: TOPIC_FW.jetztmensch,
    dedupeKey: 'ge:k5:jetzt:match',
    contentIds: ['ge:k5:jetzt:match'],
  })
}

function jetztCause(rng: Rng) {
  return causePairs(rng, {
    question: 'Ursache und Folge beim Übergang zur Sesshaftigkeit.',
    pairs: [
      { cause: 'Ackerbau und Viehzucht', effect: 'Festere Siedlungen werden möglich' },
      { cause: 'Vorratshaltung von Getreide', effect: 'Größere Gruppen können sich ernähren' },
      { cause: 'Polierte Steinbeile', effect: 'Rodung und Holzarbeit werden leichter' },
    ],
    distractorEffects: ['Aufgabe aller festen Wohnplätze'],
    explanation: 'Jungsteinzeitliche Veränderungen greifen ineinander.',
    fachwissen: TOPIC_FW.jetztmensch,
    dedupeKey: 'ge:k5:jetzt:cause',
  })
}

function jetztMulti(rng: Rng) {
  const correct = ['Ackerbau', 'Viehzucht', 'Sesshafteres Dorfleben']
  return multiSelectTask({
    question: 'Was gehört typisch zur Jungsteinzeit? (mehrere richtig)',
    choices: shuffle(rng, [...correct, 'Werkzeuge aus Eisen']),
    correct,
    solution: correct.join('; '),
    explanation: 'Technik und Wirtschaft der Jungsteinzeit — ohne Moderne.',
    fachwissen: TOPIC_FW.jetztmensch,
    dedupeKey: 'ge:k5:jetzt:multi',
    contentIds: ['ge:k5:jetzt:multi'],
  })
}

function jetztMc2(rng: Rng) {
  const items = [
    {
      key: 'Wie nennt man die frühe Menschenform mit auf',
      q: 'Welche frühe Menschenform stellte Faustkeile her und zog weit über Afrika hinaus?',
      correct: 'Homo erectus / Frühmensch',
      wrong: ['Homo sapiens / Jetztmensch', 'Schimpanse / Menschenaffe', 'Australopithecus / Vormensch'],
    },
    {
      q: 'Was unterscheidet Altsteinzeit und Jungsteinzeit grundlegend?',
      correct: 'Jagen und Sammeln statt Ackerbau und Viehzucht',
      wrong: ['Eisenwerkzeuge statt Werkzeuge nur aus Holz', 'Städte mit Königen statt Städte ohne Könige', 'Leben mit Schrift statt Leben ohne Feuer'],
    },
    {
      q: 'Welche Bedeutung hatte die Kontrolle über Feuer?',
      correct: 'Wärme, Schutz, gekochte Nahrung, Licht',
      wrong: ['Metalle gießen, Eisen schmieden, neue Waffen', 'Schrift, Zahlen, Kalender, neue Berufe', 'Ackerbau, Viehzucht, Vorräte, feste Häuser'],
    },
  ]
  const it = pick(rng, items)
  return choicePickTask({
    question: it.q,
    choices: shuffleChoices(rng, [it.correct, ...it.wrong], it.correct),
    correct: it.correct,
    solution: it.correct,
    explanation: 'Menschenformen, Epochen und Feuer sind zentrale Orientierungspunkte.',
    fachwissen: TOPIC_FW.jetztmensch,
    dedupeKey: `ge:k5:jetzt:mc2:${it.key ?? it.q.slice(0, 40)}`,
    contentIds: [`ge:k5:jetzt:mc2:${it.key ?? it.q.slice(0, 40)}`],
  })
}

function jetztMatch2(rng: Rng) {
  const terms = ['Homo erectus', 'Feuerbeherrschung', 'Sesshaftigkeit']
  const meanings = [
    'Frühe Menschenform mit aufrechtem Gang',
    'Kochen, Wärme, neue Räume erschließen',
    'Fester Wohnsitz durch Landwirtschaft',
  ]
  return matchTermsTask(rng, {
    question: 'Begriff und Bedeutung.',
    terms,
    meanings,
    distractor: 'Gerät zum Schmelzen von Eisen',
    solution: terms.map((t, i) => `${t} → ${meanings[i]}`).join('; '),
    explanation: 'Schlüsselbegriffe der Menschwerdung.',
    fachwissen: TOPIC_FW.jetztmensch,
    dedupeKey: 'ge:k5:jetzt:match2',
    contentIds: ['ge:k5:jetzt:match2'],
  })
}

function jetztClassify(rng: Rng) {
  const pairs = [
    { a: 'Jäger und Sammler (Altsteinzeit)', b: 'Mobile Gruppen, kaum Vorräte' },
    { a: 'Bauern und Viehzüchter (Jungsteinzeit)', b: 'Sesshaft, Vorräte, Spezialisierung' },
    { a: 'Homo sapiens (heute)', b: 'Symbolisches Denken, komplexe Sprache, Technik' },
  ]
  return classifySlotsTask(rng, {
    question: 'Ordne Lebensweise und Epoche zu.',
    slotLabels: pairs.map((p) => p.a),
    itemLabels: pairs.map((p) => p.b),
    correctSlots: [0, 1, 2],
    distractors: ['Zeit der ersten Königreiche'],
    solution: pairs.map((p) => `${p.a} → ${p.b}`).join('; '),
    explanation: 'Entwicklungsstufen unterscheiden sich in Technik, Wirtschaft, Gesellschaft.',
    fachwissen: TOPIC_FW.jetztmensch,
  })
}

function jetztCause2(rng: Rng) {
  return causePairs(rng, {
    question: 'Weitere Ursachen und Folgen der Menschwerdung.',
    pairs: [
      { cause: 'Aufrechter Gang', effect: 'Hände frei für Werkzeug und Tragen' },
      { cause: 'Größeres Gehirn / Sprache', effect: 'Planung, Zusammenarbeit, Wissensweitergabe' },
      { cause: 'Feuer und Kochen', effect: 'Nahrung wird leichter verdaulich und liefert mehr Kraft' },
    ],
    distractorEffects: ['Verlust der aufrechten Haltung'],
    explanation: 'Körper, Kultur und Umwelt bedingen sich wechselseitig.',
    fachwissen: TOPIC_FW.jetztmensch,
    dedupeKey: 'ge:k5:jetzt:cause2',
  })
}

function jetztTf(rng: Rng) {
  return trueFalse(rng, {
    statement: 'Alle frühen Menschenformen lebten zur gleichen Zeit nebeneinander.',
    correct: false,
    explanation: 'Nicht alle Formen lebten gleichzeitig. Einige Menschenarten gab es aber zur selben Zeit, etwa Neandertaler und Homo sapiens.',
    fachwissen: TOPIC_FW.jetztmensch,
    dedupeKey: 'ge:k5:jetzt:tf',
    contentIds: ['ge:k5:jetzt:tf'],
  })
}

export const geJetztmensch: Topic['generate'] = mixedVariants(
  jetztMc,
  jetztSort,
  jetztMatch,
  jetztCause,
  jetztMulti,
  jetztMc2,
  jetztMatch2,
  jetztClassify,
  jetztCause2,
  jetztTf,
)

// ─── Ägypten: Gesellschaftspyramide ──────────────────────────────────────────

function pyramideMc(rng: Rng) {
  const items = [
    {
      q: 'Warum spricht man von einer Gesellschafts-„Pyramide“?',
      correct: 'Weil oben wenige und unten viele Menschen stehen',
      wrong: [
        'Weil alle Stände gleich viele Menschen hatten',
        'Weil nur die Erbauer der Pyramiden dazugehörten',
        'Weil unten die Mächtigsten das Land trugen',
      ],
    },
    {
      q: 'Wozu brauchte der Pharao Schreiber?',
      correct: 'Zur Verwaltung, Steuer und Aufzeichnung',
      wrong: [
        'Zum Bestellen der Felder am Nil',
        'Zur Führung des Heeres im Krieg',
        'Zum Behauen der Steine für Tempel',
      ],
    },
    {
      q: 'Was waren Hieroglyphen vor allem?',
      correct: 'Eine Schrift, die vor allem Gebildete beherrschten',
      wrong: [
        'Eine Schrift, die jeder Bauer lesen konnte',
        'Eine Bilderschrift ohne feste Bedeutung',
        'Eine Zählweise nur für Getreidesäcke',
      ],
    },
  ]
  const it = pick(rng, items)
  return choicePickTask({
    question: it.q,
    choices: shuffleChoices(rng, [it.correct, ...it.wrong], it.correct),
    correct: it.correct,
    solution: it.correct,
    explanation: 'Herrschaft, Verwaltung und Schrift hängen zusammen.',
    fachwissen: TOPIC_FW.pyramide,
    dedupeKey: `ge:k5:pyramide:mc:${it.q.slice(0, 40)}`,
    contentIds: [`ge:k5:pyramide:mc:${it.q.slice(0, 40)}`],
  })
}

function pyramideMatch(rng: Rng) {
  const terms = ['Pharao', 'Schreiber', 'Bauer']
  const meanings = [
    'Oberste Herrschaft und Kult',
    'Schrift und Verwaltung',
    'Felder bestellen, Abgaben liefern',
  ]
  return matchTermsTask(rng, {
    question: 'Stand und typische Aufgabe.',
    terms,
    meanings,
    distractor: 'Gewählter Vertreter der Bauern',
    solution: terms.map((t, i) => `${t} → ${meanings[i]}`).join('; '),
    explanation: 'Rollen in der Gesellschaftspyramide.',
    fachwissen: TOPIC_FW.pyramide,
    dedupeKey: 'ge:k5:pyramide:match',
    contentIds: ['ge:k5:pyramide:match'],
  })
}

function pyramideCause(rng: Rng) {
  return causePairs(rng, {
    question: 'Ursache und Folge in Ägypten.',
    pairs: [
      { cause: 'Schriftliche Verwaltung', effect: 'Abgaben und Vorräte lassen sich erfassen' },
      { cause: 'Nilüberschwemmung', effect: 'Fruchtbarer Boden für Getreide' },
      { cause: 'Viele Bauern an der Basis', effect: 'Versorgung der oberen Stände möglich' },
    ],
    distractorEffects: ['Herrschaft der Bauern über den Pharao'],
    explanation: 'Hochkultur braucht Ressourcen und Organisation.',
    fachwissen: TOPIC_FW.pyramide,
    dedupeKey: 'ge:k5:pyramide:cause',
  })
}

function pyramideClassify(rng: Rng) {
  const pairs = [
    { a: 'Pharao', b: 'Spitze der Pyramide' },
    { a: 'Bauern und Unfreie', b: 'Breite Basis' },
    { a: 'Hieroglyphen', b: 'Schrift der Verwaltung und Tempel' },
  ]
  return classifySlotsTask(rng, {
    question: 'Ordne Begriff und Einordnung zu.',
    slotLabels: pairs.map((p) => p.a),
    itemLabels: pairs.map((p) => p.b),
    correctSlots: [0, 1, 2],
    distractors: ['Gewählte Volksversammlung'],
    solution: pairs.map((p) => `${p.a} → ${p.b}`).join('; '),
    explanation: 'Struktur und Schriftlichkeit der Hochkultur.',
    fachwissen: TOPIC_FW.pyramide,
  })
}

function pyramideSort(rng: Rng) {
  const labels = [
    'Bauern bestellen Felder',
    'Schreiber erfassen Erträge',
    'Pharao und Hof verteilen und entscheiden',
  ]
  return sortChronologyTask(rng, {
    question: 'Ordne typische Schritte der Verwaltung (von unten nach oben).',
    labels,
    solution: labels.join(' → '),
    explanation: 'Pyramide: Basis arbeitet, Mitte verwaltet, Spitze entscheidet.',
    fachwissen: TOPIC_FW.pyramide,
    dedupeKey: 'ge:k5:pyramide:sort',
    contentIds: ['ge:k5:pyramide:sort'],
  })
}

function pyramideMatch2(rng: Rng) {
  const terms = ['Wesir', 'Priester', 'Handwerker']
  const meanings = [
    'Höchster Beamter unter dem Pharao',
    'Tempelkult und Rituale',
    'Werkstätten für Bau, Gerät, Luxus',
  ]
  return matchTermsTask(rng, {
    question: 'Weitere Stände und ihre Aufgaben.',
    terms,
    meanings,
    distractor: 'Vom Volk gewählter Richter',
    solution: terms.map((t, i) => `${t} → ${meanings[i]}`).join('; '),
    explanation: 'Verwaltung, Kult und Produktion in der Hochkultur.',
    fachwissen: TOPIC_FW.pyramide,
    dedupeKey: 'ge:k5:pyramide:match2',
    contentIds: ['ge:k5:pyramide:match2'],
  })
}

function pyramideMc2(rng: Rng) {
  const items = [
    {
      q: 'Was sicherte dem Pharao seine Macht?',
      correct: 'Götterglaube, Beamte, Vorräte und Heer',
      wrong: [
        'Die Wahl durch das Volk für jeweils ein Jahr',
        'Der Besitz aller Schulen und Schreibstuben',
        'Ein Vertrag mit den Bauern über Abgaben',
      ],
    },
    {
      q: 'Warum waren Schreiber angesehen?',
      correct: 'Sie beherrschten Lesen, Schreiben und Rechnen',
      wrong: [
        'Sie durften als Einzige Waffen tragen',
        'Sie wurden vom Volk gewählt und regierten',
        'Sie bestellten die größten Felder selbst',
      ],
    },
    {
      q: 'Was kennzeichnete die Basis der Pyramide?',
      correct: 'Viele Bauern, Arbeiter und Unfreie',
      wrong: [
        'Wenige Beamte, Adlige und Priester',
        'Vor allem Schreiber und Steuereinnehmer',
        'Nur der Pharao mit seiner Familie',
      ],
    },
  ]
  const it = pick(rng, items)
  return choicePickTask({
    question: it.q,
    choices: shuffleChoices(rng, [it.correct, ...it.wrong], it.correct),
    correct: it.correct,
    solution: it.correct,
    explanation: 'Macht, Schrift und breite Basis — die drei Säulen der Pyramide.',
    fachwissen: TOPIC_FW.pyramide,
    dedupeKey: `ge:k5:pyramide:mc2:${it.q.slice(0, 40)}`,
    contentIds: [`ge:k5:pyramide:mc2:${it.q.slice(0, 40)}`],
  })
}

function pyramideTf(rng: Rng) {
  return trueFalse(rng, {
    statement: 'In der ägyptischen Gesellschaftspyramide hatten alle Stände gleiche Rechte.',
    correct: false,
    explanation: 'Rechte und Pflichten waren ungleich verteilt — oben wenige, unten viele.',
    fachwissen: TOPIC_FW.pyramide,
    dedupeKey: 'ge:k5:pyramide:tf',
    contentIds: ['ge:k5:pyramide:tf'],
  })
}

export const geGesellschaftspyramide: Topic['generate'] = mixedVariants(
  pyramideMc,
  pyramideMatch,
  pyramideCause,
  pyramideClassify,
  pyramideSort,
  pyramideMatch2,
  pyramideMc2,
  pyramideTf,
)

// ─── Griechische Polis ───────────────────────────────────────────────────────

function polisLabel(rng: Rng) {
  const slots = [...POLIS_DIAGRAM.slots]
  const distractors = shuffle(rng, ['Agora', 'Areopag', 'Pnyx']).slice(0, 2)
  return imageLabelSlotsTask({
    question:
      'Gemälde des antiken Athen (19. Jahrhundert): Ziehe zu den Feldern 1–4 die passenden Orte der Polis.',
    imageSrc: POLIS_DIAGRAM.imageSrc,
    imageAlt: POLIS_DIAGRAM.imageAlt,
    attribution: POLIS_DIAGRAM.attribution,
    drawLeaders: true,
    items: [...slots.map((s) => ({ label: s.label })), ...distractors.map((label) => ({ label }))],
    slots: slots.map(({ id, x, y, targetX, targetY }) => ({ id, x, y, targetX, targetY })),
    correctSlots: [0, 1, 2, 3],
    solution: slots.map((s, i) => `${i + 1} ${s.label}`).join('; '),
    explanation: 'Akropolis, Tempel und Unterstadt bilden die sichtbare Struktur der Polis.',
    fachwissen: TOPIC_FW.polis,
    dedupeKey: 'ge:k5:polis:label',
    contentIds: ['ge:k5:polis:label'],
    rng,
  })
}

function polisMc(rng: Rng) {
  const items = [
    {
      q: 'Was war eine Polis?',
      correct: 'Ein griechischer Stadtstaat mit Stadt und Umland',
      wrong: [
        'Ein Großreich unter einem einzigen Herrscher',
        'Ein Tempelbezirk ohne Bürger und Ordnung',
        'Ein Heerlager ohne feste Siedlung',
      ],
    },
    {
      q: 'Wozu diente die Agora?',
      correct: 'Als Markt- und Versammlungsplatz',
      wrong: [
        'Als Burgberg zur Verteidigung',
        'Als Wohnpalast des Königs',
        'Als Stadion für Wettläufe',
      ],
    },
    {
      q: 'Was war die Akropolis typischerweise?',
      correct: 'Ein Burgberg mit Heiligtümern',
      wrong: [
        'Ein Marktplatz unten in der Stadt',
        'Ein Hafen mit Lagerhäusern',
        'Ein Theater am Stadtrand',
      ],
    },
  ]
  const it = pick(rng, items)
  return choicePickTask({
    question: it.q,
    choices: shuffleChoices(rng, [it.correct, ...it.wrong], it.correct),
    correct: it.correct,
    solution: it.correct,
    explanation: 'Aufbau und Selbstverständnis der Polis.',
    fachwissen: TOPIC_FW.polis,
    dedupeKey: `ge:k5:polis:mc:${it.q.slice(0, 40)}`,
    contentIds: [`ge:k5:polis:mc:${it.q.slice(0, 40)}`],
  })
}

function polisMatch(rng: Rng) {
  const terms = ['Agora', 'Akropolis', 'Umland']
  const meanings = [
    'Markt und politische Versammlung',
    'Burgberg mit Tempeln / Schutz',
    'Felder und Dörfer zur Versorgung',
  ]
  return matchTermsTask(rng, {
    question: 'Ort und Funktion in der Polis.',
    terms,
    meanings,
    distractor: 'Königspalast eines Pharaos',
    solution: terms.map((t, i) => `${t} → ${meanings[i]}`).join('; '),
    explanation: 'Typische Elemente des Polis-Aufbaus.',
    fachwissen: TOPIC_FW.polis,
    dedupeKey: 'ge:k5:polis:match',
    contentIds: ['ge:k5:polis:match'],
  })
}

function polisCause(rng: Rng) {
  return causePairs(rng, {
    question: 'Ursache und Folge rund um die Polis.',
    pairs: [
      { cause: 'Gebirgiges Land und Inseln', effect: 'Viele kleine Stadtstaaten statt eines Großreichs' },
      { cause: 'Eigenes Umland und eigene Regeln', effect: 'Starke Zugehörigkeit zur eigenen Polis' },
      { cause: 'Hafen und Handel', effect: 'Kontakt und Austausch mit anderen Orten' },
    ],
    distractorEffects: ['Ein gemeinsamer König für alle Griechen'],
    explanation: 'Warum Griechenland viele Poleis kannte.',
    fachwissen: TOPIC_FW.polis,
    dedupeKey: 'ge:k5:polis:cause',
  })
}

function polisTf(rng: Rng) {
  return trueFalse(rng, {
    statement: 'Alle Bewohner einer Polis hatten dieselben politischen Rechte.',
    correct: false,
    explanation: 'Nur Bürger (meist erwachsene Männer mit Bürgerrecht) bestimmten mit.',
    fachwissen: TOPIC_FW.polis,
    dedupeKey: 'ge:k5:polis:tf',
    contentIds: ['ge:k5:polis:tf'],
  })
}

function polisKnow(rng: Rng) {
  return knowledgeMc(
    rng,
    [
      {
        q: 'Woraus leitet sich das Wort „Politik“ ab?',
        correct: 'Vom griechischen Wort Polis',
        wrong: [
          'Vom lateinischen Wort für Volk',
          'Vom griechischen Wort für Herrschaft',
          'Vom römischen Wort für Senat',
        ],
      },
      {
        q: 'Was gehörte oft zur Polis außer der Stadt selbst?',
        correct: 'Umland mit Feldern und manchmal ein Hafen',
        wrong: [
          'Ein Weltreich mit vielen Provinzen und Königen',
          'Nur die Tempel, aber keine Felder ringsum',
          'Ein zweites Parlament in einer fernen Stadt',
        ],
      },
    ],
    'ge:k5:polis:know',
    TOPIC_FW.polis,
  )
}

function polisMulti(rng: Rng) {
  const correct = ['Agora', 'Akropolis', 'Umland']
  return multiSelectTask({
    question: 'Welche drei Elemente gehören typischerweise zur Struktur einer Polis?',
    choices: shuffle(rng, [...correct, 'Pharaonenpalast', 'Römisches Forum']),
    correct,
    solution: correct.join('; '),
    explanation: 'Polis = Stadt (Agora, Akropolis) + Umland.',
    fachwissen: TOPIC_FW.polis,
    dedupeKey: 'ge:k5:polis:multi',
    contentIds: ['ge:k5:polis:multi'],
  })
}

function polisMatch2(rng: Rng) {
  const terms = ['Pnyx', 'Areopag', 'Agoranomen']
  const meanings = [
    'Versammlungsort des Volkes auf dem Hügel',
    'Gerichtshof für Mord und religiöse Delikte',
    'Beamte, die den Markt beaufsichtigten',
  ]
  return matchTermsTask(rng, {
    question: 'Weitere Orte und Ämter der Polis.',
    terms,
    meanings,
    distractor: 'Trainingsplatz für Olympiakämpfer',
    solution: terms.map((t, i) => `${t} → ${meanings[i]}`).join('; '),
    explanation: 'Politische und rechtliche Institutionen der Polis.',
    fachwissen: TOPIC_FW.polis,
    dedupeKey: 'ge:k5:polis:match2',
    contentIds: ['ge:k5:polis:match2'],
  })
}

export const gePolis: Topic['generate'] = mixedVariants(
  polisLabel,
  polisMc,
  polisMatch,
  polisCause,
  polisTf,
  polisKnow,
  polisMulti,
  polisMatch2,
)

// ─── Gruppen ohne Mitbestimmung ──────────────────────────────────────────────

function ohneMc(rng: Rng) {
  const items = [
    {
      q: 'Wer durfte in der attischen Demokratie typischerweise mitbestimmen?',
      correct: 'Volljährige männliche Bürger',
      wrong: [
        'Alle Einwohner, auch Sklaven',
        'Alle Erwachsenen, auch Frauen',
        'Nur Männer aus Adelsfamilien',
      ],
    },
    {
      q: 'Wer waren Metöken?',
      correct: 'Zugewanderte Freie ohne Bürgerrecht',
      wrong: [
        'Unfreie Bauern im Gebiet Spartas',
        'Gewählte Beamte der Volksversammlung',
        'Freigeborene mit vollem Bürgerrecht',
      ],
    },
    {
      q: 'Warum ist „Demokratie“ in Athen nicht „alle Menschen“?',
      correct: 'Weil große Gruppen ausgeschlossen blieben',
      wrong: [
        'Weil ein König alle Beschlüsse aufheben konnte',
        'Weil nur der Rat der 500 abstimmen durfte',
        'Weil die Beamten ihr Amt stets erbten',
      ],
    },
  ]
  const it = pick(rng, items)
  return choicePickTask({
    question: it.q,
    choices: shuffleChoices(rng, [it.correct, ...it.wrong], it.correct),
    correct: it.correct,
    solution: it.correct,
    explanation: 'Bürgerrecht und Ausschluss gehören zusammen gedacht.',
    fachwissen: TOPIC_FW.ohne,
    dedupeKey: `ge:k5:ohne:mc:${it.q.slice(0, 40)}`,
    contentIds: [`ge:k5:ohne:mc:${it.q.slice(0, 40)}`],
  })
}

function ohneClassify(rng: Rng) {
  const pairs = [
    { a: 'Männlicher Vollbürger', b: 'Darf in der Volksversammlung mitstimmen' },
    { a: 'Frau in Athen', b: 'Lebt in der Polis, ohne politisches Stimmrecht' },
    { a: 'Sklave', b: 'Unfrei, keine politischen Rechte' },
    { a: 'Metöke', b: 'Frei, aber ohne Bürgerrecht' },
  ]
  const three = shuffle(rng, pairs).slice(0, 3)
  return classifySlotsTask(rng, {
    question: 'Ordne Gruppe und politische Lage zu.',
    slotLabels: three.map((p) => p.a),
    itemLabels: three.map((p) => p.b),
    correctSlots: [0, 1, 2],
    distractors: ['Unfrei, aber mit Stimmrecht in der Polis'],
    solution: three.map((p) => `${p.a} → ${p.b}`).join('; '),
    explanation: 'Mitbestimmung war an das Bürgerrecht gebunden.',
    fachwissen: TOPIC_FW.ohne,
  })
}

function ohneMatch(rng: Rng) {
  const terms = ['Bürger', 'Metöken', 'Sklaven']
  const meanings = [
    'Politisch berechtigte Vollmitglieder',
    'Zugewanderte ohne Bürgerrecht',
    'Unfreie ohne politische Rechte',
  ]
  return matchTermsTask(rng, {
    question: 'Gruppe und Kurzbeschreibung.',
    terms,
    meanings,
    distractor: 'Könige, die ihr Amt vererben',
    solution: terms.map((t, i) => `${t} → ${meanings[i]}`).join('; '),
    explanation: 'Zentrale Gruppen der attischen Gesellschaft.',
    fachwissen: TOPIC_FW.ohne,
    dedupeKey: 'ge:k5:ohne:match',
    contentIds: ['ge:k5:ohne:match'],
  })
}

function ohneMulti(rng: Rng) {
  const correct = ['Frauen aus Bürgerfamilien', 'Zugezogene Metöken', 'Sklavinnen und Sklaven']
  return multiSelectTask({
    question: 'Welche Gruppen hatten in Athen typisch keine politische Mitbestimmung?',
    choices: shuffle(rng, [...correct, 'Bürger ohne eigenes Land', 'Handwerker mit Bürgerrecht']),
    correct,
    solution: correct.join('; '),
    explanation: 'Nur männliche Bürger mit Bürgerrecht bestimmten mit.',
    fachwissen: TOPIC_FW.ohne,
    dedupeKey: 'ge:k5:ohne:multi',
    contentIds: ['ge:k5:ohne:multi'],
  })
}

function ohneCause(rng: Rng) {
  return causePairs(rng, {
    question: 'Ursache und Folge bei politischer Teilhabe.',
    pairs: [
      { cause: 'Kein Bürgerrecht', effect: 'Keine Stimme in der Volksversammlung' },
      { cause: 'Unfreiheit (Sklaverei)', effect: 'Körperliche und rechtliche Abhängigkeit' },
      { cause: 'Bürgerrecht männlicher Athener', effect: 'Teilnahme an Abstimmungen möglich' },
    ],
    distractorEffects: ['Stimmrecht für alle Zugezogenen'],
    explanation: 'Attische Demokratie war begrenzt.',
    fachwissen: TOPIC_FW.ohne,
    dedupeKey: 'ge:k5:ohne:cause',
  })
}

function ohneMatch2(rng: Rng) {
  const terms = ['Archonten', 'Boule', 'Heloten']
  const meanings = [
    'Hohe Beamte Athens, jedes Jahr neu bestimmt',
    'Rat von 500, bereitete Versammlungen vor',
    'Unfreie Bauern in Sparta (Vergleich)',
  ]
  return matchTermsTask(rng, {
    question: 'Ämter und Gruppen — auch zum Vergleich mit Sparta.',
    terms,
    meanings,
    distractor: 'König, der sein Amt vererbt',
    solution: terms.map((t, i) => `${t} → ${meanings[i]}`).join('; '),
    explanation: 'Athener Ämter; Heloten zeigen spartanisches Gegenbild.',
    fachwissen: TOPIC_FW.ohne,
    dedupeKey: 'ge:k5:ohne:match2',
    contentIds: ['ge:k5:ohne:match2'],
  })
}

function ohneSort(rng: Rng) {
  const labels = [
    'Bürgerrecht wird erworben (Geburt, Eltern)',
    'Bürger nimmt an Volksversammlung teil',
    'Entscheidung wirkt auf ganze Polis',
  ]
  return sortChronologyTask(rng, {
    question: 'Ordne: Wie wirkt Bürgerrecht auf Entscheidungen?',
    labels,
    solution: labels.join(' → '),
    explanation: 'Bürgerrecht → Teilnahme → politische Wirkung.',
    fachwissen: TOPIC_FW.ohne,
    dedupeKey: 'ge:k5:ohne:sort',
    contentIds: ['ge:k5:ohne:sort'],
  })
}

function ohneMc2(rng: Rng) {
  const items = [
    {
      q: 'Was war die Boule in Athen?',
      correct: 'Rat von 500, der die Volksversammlung vorbereitete',
      wrong: [
        'Versammlung aller Bürger, die die Gesetze beschloss',
        'Gericht aus gelosten Bürgern, das Urteile fällte',
        'Rat der Ältesten, der Sparta mit den Königen lenkte',
      ],
    },
    {
      key: 'Warum wurden Heloten in Sparta nicht wie ',
      q: 'Was unterschied die Heloten Spartas von den Sklaven in Athen?',
      correct: 'Sie waren an den Boden gebundene Bauern, keine gekauften Sklaven',
      wrong: [
        'Sie waren freie Zugezogene, die nur kein Stimmrecht besaßen',
        'Sie waren gekaufte Haussklaven einzelner Familien wie in Athen',
        'Sie waren Bürger Spartas, die ihr Ackerland verloren hatten',
      ],
    },
    {
      key: 'Wie konnte man in Athen gegen einen geset',
      q: 'Wie wurden in Athen die meisten Ämter vergeben?',
      correct: 'Durch das Los unter den Bürgern',
      wrong: [
        'Durch Vererbung vom Vater auf den Sohn',
        'Durch Ernennung durch einen König',
        'Durch Kauf für viel Geld',
      ],
    },
  ]
  const it = pick(rng, items)
  return choicePickTask({
    question: it.q,
    choices: shuffleChoices(rng, [it.correct, ...it.wrong], it.correct),
    correct: it.correct,
    solution: it.correct,
    explanation: 'Ämter, Gremien und abhängige Gruppen im Vergleich.',
    fachwissen: TOPIC_FW.ohne,
    dedupeKey: `ge:k5:ohne:mc2:${it.key ?? it.q.slice(0, 40)}`,
    contentIds: [`ge:k5:ohne:mc2:${it.key ?? it.q.slice(0, 40)}`],
  })
}

export const geOhneMitbestimmung: Topic['generate'] = mixedVariants(
  ohneMc,
  ohneClassify,
  ohneMatch,
  ohneMulti,
  ohneCause,
  ohneMatch2,
  ohneSort,
  ohneMc2,
)

// ─── Ressourcen: Wasser, Boden, Ernährung ────────────────────────────────────

function resMc(rng: Rng) {
  const items = [
    {
      q: 'Warum war der Nil für Ägypten zentral?',
      correct: 'Weil Überschwemmung fruchtbaren Boden und Wasser brachte',
      wrong: [
        'Weil er das Land vor jeder Dürre völlig schützte',
        'Weil seine Flut das Ackerland jedes Jahr versalzte',
        'Weil er als Grenze jeden Handel im Land verhinderte',
      ],
    },
    {
      q: 'Was sind grundlegende Ressourcen früher Gesellschaften?',
      correct: 'Wasser, Boden und Nahrung',
      wrong: [
        'Gold, Silber und Edelsteine',
        'Eisen, Kohle und Erdöl',
        'Schrift, Münzen und Tempel',
      ],
    },
    {
      q: 'Wozu dient Bewässerung?',
      correct: 'Felder gezielt mit Wasser zu versorgen',
      wrong: [
        'Felder trockenzulegen und zu entwässern',
        'Städte mit Mauern vor Feinden zu schützen',
        'Vorräte für den Winter kühl zu lagern',
      ],
    },
  ]
  const it = pick(rng, items)
  return choicePickTask({
    question: it.q,
    choices: shuffleChoices(rng, [it.correct, ...it.wrong], it.correct),
    correct: it.correct,
    solution: it.correct,
    explanation: 'Ressourcen bestimmen Siedlung und Wirtschaft.',
    fachwissen: TOPIC_FW.ressourcen,
    dedupeKey: `ge:k5:res:mc:${it.q.slice(0, 40)}`,
    contentIds: [`ge:k5:res:mc:${it.q.slice(0, 40)}`],
  })
}

function resMatch(rng: Rng) {
  const terms = ['Wasser', 'Fruchtbarer Boden', 'Getreidevorrat']
  const meanings = [
    'Trinken, Bewässern, Transport',
    'Anbau von Nahrungspflanzen',
    'Ernährung und Absicherung bei Knappheit',
  ]
  return matchTermsTask(rng, {
    question: 'Ressource und Nutzen.',
    terms,
    meanings,
    distractor: 'Zeichen zum Schreiben von Texten',
    solution: terms.map((t, i) => `${t} → ${meanings[i]}`).join('; '),
    explanation: 'Grundressourcen früher Kulturen.',
    fachwissen: TOPIC_FW.ressourcen,
    dedupeKey: 'ge:k5:res:match',
    contentIds: ['ge:k5:res:match'],
  })
}

function resCause(rng: Rng) {
  return causePairs(rng, {
    question: 'Ursache und Folge bei Ressourcen.',
    pairs: [
      { cause: 'Regelmäßige Überschwemmung', effect: 'Nährstoffreicher Boden' },
      { cause: 'Dürre oder Wassermangel', effect: 'Ernten und Siedlungen geraten in Gefahr' },
      { cause: 'Vorratshaltung', effect: 'Gruppen überstehen knappe Zeiten besser' },
    ],
    distractorEffects: ['Überfluss an Getreide trotz Dürre'],
    explanation: 'Ressourcenkrisen und Technik gehören zum Längsschnitt.',
    fachwissen: TOPIC_FW.ressourcen,
    dedupeKey: 'ge:k5:res:cause',
  })
}

function resClassify(rng: Rng) {
  const pairs = [
    { a: 'Nilüberschwemmung', b: 'Natürliche Fruchtbarkeit nutzen' },
    { a: 'Bewässerungskanal', b: 'Technik zur Wasserverteilung' },
    { a: 'Getreidespeicher', b: 'Vorräte sichern' },
  ]
  return classifySlotsTask(rng, {
    question: 'Ordne Maßnahme / Vorgang und Zweck zu.',
    slotLabels: pairs.map((p) => p.a),
    itemLabels: pairs.map((p) => p.b),
    correctSlots: [0, 1, 2],
    distractors: ['Zahlungsmittel aus Metall'],
    solution: pairs.map((p) => `${p.a} → ${p.b}`).join('; '),
    explanation: 'Ressourcenmanagement in frühen Gesellschaften.',
    fachwissen: TOPIC_FW.ressourcen,
  })
}

function resTf(rng: Rng) {
  return trueFalse(rng, {
    statement: 'Frühe Hochkulturen waren unabhängig von Wasser und Boden.',
    correct: false,
    explanation: 'Ohne Wasser und fruchtbaren Boden keine stabile Ernährung.',
    fachwissen: TOPIC_FW.ressourcen,
    dedupeKey: 'ge:k5:res:tf',
    contentIds: ['ge:k5:res:tf'],
  })
}

function resMatch2(rng: Rng) {
  const terms = ['Lehm', 'Holz', 'Salz']
  const meanings = [
    'Baustoff für Ziegel und Häuser',
    'Brennstoff, Werkzeug, Schiffbau',
    'Konservierung, Handel, Steuerquelle',
  ]
  return matchTermsTask(rng, {
    question: 'Weitere wichtige Rohstoffe früher Gesellschaften.',
    terms,
    meanings,
    distractor: 'Gefäß zum Kochen aus Eisen',
    solution: terms.map((t, i) => `${t} → ${meanings[i]}`).join('; '),
    explanation: 'Rohstoffe prägen Bauweise, Ernährung und Handel.',
    fachwissen: TOPIC_FW.ressourcen,
    dedupeKey: 'ge:k5:res:match2',
    contentIds: ['ge:k5:res:match2'],
  })
}

function resSort(rng: Rng) {
  const labels = [
    'Fluss führt Wasser und Schlamm',
    'Felder werden bewässert und bestellt',
    'Ernte füllt Speicher für schlechte Jahre',
  ]
  return sortChronologyTask(rng, {
    question: 'Ordne den typischen Jahresablauf am Nil.',
    labels,
    solution: labels.join(' → '),
    explanation: 'Wasser → Ackerbau → Vorrat — der Jahreslauf im alten Ägypten.',
    fachwissen: TOPIC_FW.ressourcen,
    dedupeKey: 'ge:k5:res:sort',
    contentIds: ['ge:k5:res:sort'],
  })
}

function resMc2(rng: Rng) {
  const items = [
    {
      q: 'Was passiert bei langer Dürre mit den Vorräten?',
      correct: 'Sie werden knapp, Preise steigen, Unruhen drohen',
      wrong: [
        'Sie wachsen, weil die Sonne alles schneller reifen lässt',
        'Sie bleiben gleich, weil Dürre nur die Flüsse trifft',
        'Sie werden billiger, weil niemand mehr Brot kauft',
      ],
    },
    {
      q: 'Warum war Salz in der Antike wertvoll?',
      correct: 'Zum Konservieren von Fleisch und Fisch, als Handelsware',
      wrong: [
        'Als Dünger, der jeden Acker sofort fruchtbar machte',
        'Als Baustoff für die Mauern großer Städte',
        'Als Metall für Werkzeuge und Waffen',
      ],
    },
    {
      q: 'Welche Ressource wurde durch Rodung knapp?',
      correct: 'Holz für Bau, Feuer, Werkzeug',
      wrong: [
        'Salz aus Bergwerken und Salzquellen',
        'Ton für Gefäße und Ziegel',
        'Feuerstein für Messer und Schaber',
      ],
    },
  ]
  const it = pick(rng, items)
  return choicePickTask({
    question: it.q,
    choices: shuffleChoices(rng, [it.correct, ...it.wrong], it.correct),
    correct: it.correct,
    solution: it.correct,
    explanation: 'Knappheit und Handel treiben Geschichte an.',
    fachwissen: TOPIC_FW.ressourcen,
    dedupeKey: `ge:k5:res:mc2:${it.q.slice(0, 40)}`,
    contentIds: [`ge:k5:res:mc2:${it.q.slice(0, 40)}`],
  })
}

export const geRessourcen: Topic['generate'] = mixedVariants(
  resMc,
  resMatch,
  resCause,
  resClassify,
  resTf,
  resMatch2,
  resSort,
  resMc2,
)

// ─── Landschaftswandel: Rodung und Nutzung ───────────────────────────────────

function landMc(rng: Rng) {
  const items = [
    {
      q: 'Was bedeutet Rodung?',
      correct: 'Wald entfernen, um Fläche zu nutzen',
      wrong: [
        'Neue Bäume pflanzen und hegen',
        'Felder mit Wasser versorgen',
        'Land durch Deiche gewinnen',
      ],
    },
    {
      q: 'Was kann nach starker Rodung am Hang folgen?',
      correct: 'Erosion — Boden wird leichter abgetragen',
      wrong: [
        'Verdichtung — der Boden hält nun mehr Wasser',
        'Neuer Wald — er wächst sofort dichter nach',
        'Versalzung — Meerwasser steigt den Hang hinauf',
      ],
    },
    {
      q: 'Wie beeinflusst Technik die Landschaft?',
      correct: 'Werkzeuge und Methoden beschleunigen Nutzung und Veränderung',
      wrong: [
        'Sie verändert die Landschaft erst seit den Fabriken',
        'Sie schützt die Natur stets vor jeder Nutzung',
        'Sie macht Böden und Wasser für Menschen unwichtig',
      ],
    },
  ]
  const it = pick(rng, items)
  return choicePickTask({
    question: it.q,
    choices: shuffleChoices(rng, [it.correct, ...it.wrong], it.correct),
    correct: it.correct,
    solution: it.correct,
    explanation: 'Menschliche Nutzung formt Landschaften.',
    fachwissen: TOPIC_FW.landschaft,
    dedupeKey: `ge:k5:land:mc:${it.q.slice(0, 40)}`,
    contentIds: [`ge:k5:land:mc:${it.q.slice(0, 40)}`],
  })
}

function landSort(rng: Rng) {
  const labels = [
    'Waldfläche wird gerodet',
    'Acker oder Weide entsteht',
    'Bei Hanglage droht Erosion',
  ]
  return sortChronologyTask(rng, {
    question: 'Ordne einen typischen Ablauf (Ursachekette).',
    labels,
    solution: labels.join(' → '),
    explanation: 'Nutzungsschritte und mögliche Folgen.',
    fachwissen: TOPIC_FW.landschaft,
    dedupeKey: 'ge:k5:land:sort',
  })
}

function landCause(rng: Rng) {
  return causePairs(rng, {
    question: 'Ursache und Folge beim Landschaftswandel.',
    pairs: [
      { cause: 'Rodung für Ackerland', effect: 'Offene Fläche statt Wald' },
      { cause: 'Fehlender Bewuchs am Hang', effect: 'Bodenabtrag durch Regen steigt' },
      { cause: 'Bessere Werkzeuge', effect: 'Größere Flächen lassen sich erschließen' },
    ],
    distractorEffects: ['Sofort nachwachsender Wald'],
    explanation: 'Längsschnitt Mensch–Natur.',
    fachwissen: TOPIC_FW.landschaft,
    dedupeKey: 'ge:k5:land:cause',
  })
}

function landMatch(rng: Rng) {
  const terms = ['Rodung', 'Erosion', 'Nutzung']
  const meanings = [
    'Wald entfernen',
    'Abtrag von Boden',
    'Fläche für Ackerbau, Weide oder Siedlung',
  ]
  return matchTermsTask(rng, {
    question: 'Begriff und Bedeutung.',
    terms,
    meanings,
    distractor: 'Neuer Wald auf vorher freier Fläche',
    solution: terms.map((t, i) => `${t} → ${meanings[i]}`).join('; '),
    explanation: 'Grundbegriffe des Landschaftswandels.',
    fachwissen: TOPIC_FW.landschaft,
    dedupeKey: 'ge:k5:land:match',
    contentIds: ['ge:k5:land:match'],
  })
}

function landMulti(rng: Rng) {
  const correct = [
    'Mehr offene Ackerfläche',
    'Höheres Erosionsrisiko am Hang',
    'Verlust von Waldlebensraum',
  ]
  return multiSelectTask({
    question: 'Welche Folgen kann Rodung haben?',
    choices: shuffle(rng, [...correct, 'Dichterer Wald am selben Ort']),
    correct,
    solution: correct.join('; '),
    explanation: 'Chancen der Nutzung und Risiken für den Boden.',
    fachwissen: TOPIC_FW.landschaft,
    dedupeKey: 'ge:k5:land:multi',
    contentIds: ['ge:k5:land:multi'],
  })
}

function landMatch2(rng: Rng) {
  const terms = ['Pflug', 'Deich', 'Terrasse']
  const meanings = [
    'Werkzeug zum Umbrechen des Bodens',
    'Wall zum Schutz vor Überschwemmung',
    'Stufenförmiger Ackerbau am Hang gegen Erosion',
  ]
  return matchTermsTask(rng, {
    question: 'Technik und Schutzmaßnahmen im Landschaftswandel.',
    terms,
    meanings,
    distractor: 'Graben, der Wasser auf die Felder leitet',
    solution: terms.map((t, i) => `${t} → ${meanings[i]}`).join('; '),
    explanation: 'Mensch passt Landschaft an — mit Werkzeugen und Bauwerken.',
    fachwissen: TOPIC_FW.landschaft,
    dedupeKey: 'ge:k5:land:match2',
    contentIds: ['ge:k5:land:match2'],
  })
}

function landCause2(rng: Rng) {
  return causePairs(rng, {
    question: 'Weitere Ursache und Folge beim Landschaftswandel.',
    pairs: [
      { cause: 'Terrassenbau am Hang', effect: 'Erosion wird gebremst, Acker möglich' },
      { cause: 'Deichbau an Flüssen', effect: 'Siedlungen und Felder sind vor Hochwasser geschützt' },
      { cause: 'Eisenpflug statt Holzpflug', effect: 'Härtere Böden lassen sich besser bearbeiten' },
    ],
    distractorEffects: ['Felder brauchen kein Wasser mehr'],
    explanation: 'Technik mindert oder verschärft Naturgefahren.',
    fachwissen: TOPIC_FW.landschaft,
    dedupeKey: 'ge:k5:land:cause2',
  })
}

function landMc2(rng: Rng) {
  const items = [
    {
      q: 'Was bewirkt Terrassenbau an Hängen?',
      correct: 'Er verringert Erosion und schafft Ackerfläche',
      wrong: [
        'Er leitet Regenwasser möglichst schnell ins Tal',
        'Er verhindert, dass der Boden bepflanzt wird',
        'Er schützt das Tal vor Hochwasser aus dem Meer',
      ],
    },
    {
      q: 'Warum bauten Menschen Deiche?',
      correct: 'Zum Schutz von Orten und Feldern vor Flut',
      wrong: [
        'Zum Bewässern trockener Felder in der Wüste',
        'Zum Stauen von Trinkwasser für lange Dürren',
        'Zum Anlegen von Schiffen beim Handel',
      ],
    },
    {
      q: 'Was ändert der Eisenpflug gegenüber dem Holzpflug?',
      correct: 'Er kommt besser durch harte, feste Böden',
      wrong: [
        'Er zieht sich ganz ohne Zugtiere über das Feld',
        'Er eignet sich nur für lockeren, sandigen Boden',
        'Er macht das Düngen der Felder überflüssig',
      ],
    },
  ]
  const it = pick(rng, items)
  return choicePickTask({
    question: it.q,
    choices: shuffleChoices(rng, [it.correct, ...it.wrong], it.correct),
    correct: it.correct,
    solution: it.correct,
    explanation: 'Technischer Fortschritt ändert, wie Menschen Landschaften nutzen.',
    fachwissen: TOPIC_FW.landschaft,
    dedupeKey: `ge:k5:land:mc2:${it.q.slice(0, 40)}`,
    contentIds: [`ge:k5:land:mc2:${it.q.slice(0, 40)}`],
  })
}

export const geLandschaft: Topic['generate'] = mixedVariants(
  landMc,
  landSort,
  landCause,
  landMatch,
  landMulti,
  landMatch2,
  landCause2,
  landMc2,
)

/** Registry — wiring in geschichteGenerators. */
export const GESCHICHTE_K5_NEU_TOPIC_GENERATORS: Record<string, Topic['generate']> = {
  'ge-k5-lb1-archaologie-sachsen': geArchaologieSachsen,
  'ge-k5-lb2-jetztmensch': geJetztmensch,
  'ge-k5-lb2-gesellschaftspyramide': geGesellschaftspyramide,
  'ge-k5-lb3-polis': gePolis,
  'ge-k5-lb3-ohne-mitbestimmung': geOhneMitbestimmung,
  'ge-k5-lb4-ressourcen': geRessourcen,
  'ge-k5-lb4-landschaft': geLandschaft,
}
