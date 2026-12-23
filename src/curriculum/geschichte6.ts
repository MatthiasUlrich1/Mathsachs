/**
 * Geschichte Klasse 6 — LB1 Römische Zivilisation.
 * Themen scharf getrennt (wenig Überschneidung). Jahreszahlen nur im eigenen Thema.
 * Spoiler: Merkhilfen/Jahreszahlen stehen erst in der Erklärung nach dem Prüfen.
 * Fachwissen ist immer auf die *aktuelle* Frage bezogen (z. B. Jahr → Ereignis).
 */
import type { Rng } from '../lib/rng'
import {
  ITALY_MAP_PHASES,
  LATIUM_MAP_PHASES,
  ROM_MAP_ATTRIBUTION,
  ROM_MAP_PHASES,
  ROM_MAP_QUELLE,
  romanExpansionMapHtml,
  type ItalyMapPhase,
  type LatiumMapPhase,
  type RomMapPhase,
} from './geschichteRomMap'
import {
  choicePickTask,
  dragDropSlotsTask,
  dragDropSortTask,
  mixedVariants,
  multiSelectTask,
  textTask,
  valueTask,
} from './taskHelpers'
import type { Fachwissen, Topic } from './types'

const pick = <T,>(rng: Rng, arr: readonly T[]): T => arr[Math.floor(rng() * arr.length)]!

const shuffleChoices = (rng: Rng, choices: string[], correct: string): string[] => {
  const rest = choices.filter((c) => c !== correct)
  const out = [correct, ...rest]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[out[i], out[j]] = [out[j]!, out[i]!]
  }
  return out
}

const ROM_QUELLE: Pick<Fachwissen, 'quelle' | 'url'> = {
  quelle: 'Wikipedia: Römisches Reich',
  url: 'https://de.wikipedia.org/wiki/R%C3%B6misches_Reich',
}

const fw = (text: string): Fachwissen => ({ text, ...ROM_QUELLE })
const fwMap = (text: string): Fachwissen => ({
  text: `${text} ${ROM_MAP_ATTRIBUTION}`,
  ...ROM_MAP_QUELLE,
})

/** Kern-Jahreszahlen LB1 (v. Chr.) — wissen = fragebezogenes Fachwissen. */
const YEAR_FACTS = [
  {
    year: 753,
    option: 'Rom wird der Sage nach gegründet',
    event: 'Gründung Roms (Sage: Romulus und Remus)',
    hint: 'Merkhilfe: „Rom schlüpft aus dem Ei“ (7-5-3)',
    wissen:
      '753 v. Chr. gilt in der römischen Tradition als Gründungsjahr Roms. Der Sage nach gründeten die Zwillinge Romulus und Remus die Stadt am Tiber; Romulus wurde erster König. Historisch ist das ein Sagendatum, das der Gelehrte Varro errechnete. Manche Römer zählten die Jahre „ab urbe condita“ von da an, meist benannten sie die Jahre aber nach den Konsuln.',
  },
  {
    year: 1000,
    option: 'Am Tiber entstehen kleine Dörfer',
    event: 'Frühe Siedlung von Sabinern und Latinern am Tiber (ca.)',
    hint: 'Lange vor der Sage — Hirten und Bauern, Handelsplatz',
    wissen:
      'Um 1000 v. Chr. lebten im Gebiet des späteren Rom bereits Menschen in kleinen Dörfern: Latiner, der Überlieferung nach auch Sabiner. Aus diesen Dörfern wuchs später ein Handelsplatz. Das liegt lange vor der Gründungssage und erklärt, warum die Lage am Fluss und an den Hügeln so wichtig war.',
  },
  {
    year: 700,
    option: 'Die Etrusker beginnen Rom zu prägen',
    event: 'Etrusker prägen Rom (Steinbau, Wassertechnik, Metall) (ca.)',
    hint: 'Etruskerkönigtum vor der Republik',
    wissen:
      'Ungefähr ab 700 v. Chr. und vor allem im 7. und 6. Jahrhundert prägen die Etrusker Rom stark: Stein- und Ziegelbau, Wassertechnik und Metallverarbeitung. In der Königszeit hatten etruskische Könige Einfluss — neue Techniken und städtische Lebensweise vor dem Beginn der Republik.',
  },
  {
    year: 500,
    option: 'Rom wird laut Überlieferung Republik',
    event: 'Beginn der römischen Republik (ca.; Königssturz laut Überlieferung)',
    hint: 'Der Überlieferung nach stürzen Adlige den König — res publica',
    wissen:
      'Um 500 v. Chr. endet die Königszeit: Der Überlieferung nach (traditionell 509 v. Chr.) vertreiben adlige Römer den letzten König und begründen die res publica („öffentliche Sache“). Statt eines Königs regieren gewählte Magistrate; der Senat berät. Das ist der Start der römischen Republik.',
  },
  {
    year: 264,
    option: 'Der Erste Punische Krieg beginnt',
    event: 'Beginn des Ersten Punischen Krieges (Kampf um Sizilien)',
    hint: 'Rom gegen Karthago — Rom baut eine Flotte',
    wissen:
      '264 v. Chr. beginnt der Erste Punische Krieg: Rom und Karthago kämpfen um Sizilien. Rom muss erst eine Flotte aufbauen, um zur See zu bestehen. Der Krieg macht Rom zur Seemacht im westlichen Mittelmeer.',
  },
  {
    year: 241,
    option: 'Der Erste Punische Krieg endet',
    event: 'Ende des Ersten Punischen Krieges; Sizilien wird römische Provinz',
    hint: 'Rom siegt zur See / um Sizilien',
    wissen:
      '241 v. Chr. endet der Erste Punische Krieg: Rom siegt, Sizilien wird erste römische Provinz. Damit ist Rom nicht mehr nur Landmacht in Italien, sondern kontrolliert auch Seewege und eine Insel vor der Küste.',
  },
  {
    year: 218,
    option: 'Hannibal zieht über die Alpen',
    event: 'Beginn des Zweiten Punischen Krieges; Hannibal überquert die Alpen',
    hint: 'Hannibal mit Heer und Elefanten über die Alpen',
    wissen:
      '218 v. Chr. beginnt der Zweite Punische Krieg. Der karthagische Feldherr Hannibal führt sein Heer (mit Kriegselefanten) über die Alpen nach Italien — einer der berühmtesten Feldzüge der Antike und eine direkte Bedrohung für Rom.',
  },
  {
    year: 202,
    option: 'Scipio besiegt Hannibal bei Zama',
    event: 'Schlacht bei Zama: Scipio besiegt Hannibal',
    hint: 'Entscheidung in Afrika zugunsten Roms',
    wissen:
      '202 v. Chr. entscheidet die Schlacht bei Zama in Nordafrika: Der Römer Scipio besiegt Hannibal. Damit kippt der Zweite Punische Krieg endgültig zugunsten Roms; Karthago verliert seine Großmachtstellung.',
  },
  {
    year: 201,
    option: 'Der Zweite Punische Krieg endet',
    event: 'Ende des Zweiten Punischen Krieges',
    hint: 'Nach Zama — Karthago stark geschwächt',
    wissen:
      '201 v. Chr. endet der Zweite Punische Krieg (nach Zama). Karthago muss harte Friedensbedingungen akzeptieren und bleibt stark geschwächt — Rom steigt zur führenden Macht im westlichen Mittelmeer auf.',
  },
  {
    year: 149,
    option: 'Der Dritte Punische Krieg beginnt',
    event: 'Beginn des Dritten Punischen Krieges',
    hint: 'Cato soll immer wieder die Zerstörung Karthagos gefordert haben',
    wissen:
      '149 v. Chr. beginnt der Dritte Punische Krieg. In Rom soll Cato im Senat immer wieder die Zerstörung Karthagos gefordert haben; die berühmte Kurzform „Carthago delenda est“ ist so nicht wörtlich von ihm überliefert. Rom belagert die geschwächte Stadt Karthago — Ziel ist die endgültige Ausschaltung des Rivalen.',
  },
  {
    year: 146,
    option: 'Karthago wird von Rom zerstört',
    event: 'Zerstörung Karthagos (Ende des Dritten Punischen Krieges)',
    hint: 'Rom alleinige Vormacht im Mittelmeer',
    wissen:
      '146 v. Chr. wird Karthago zerstört; der Dritte Punische Krieg endet. Rom bleibt als alleinige Großmacht im westlichen Mittelmeer übrig — ein Meilenstein auf dem Weg vom Stadtstaat zur Weltmacht (Mare Nostrum).',
  },
] as const

type YearFact = (typeof YEAR_FACTS)[number]

/** Pool size for Jahreszahlen rounds (one task per year max). */
export const ROM_YEAR_FACT_COUNT = YEAR_FACTS.length

const yearFw = (fact: YearFact): Fachwissen => fw(fact.wissen)

const yearDedupeKey = (fact: YearFact): string => `rom-year:${fact.year}`

const otherYears = (fact: YearFact): number[] =>
  YEAR_FACTS.filter((f) => f.year !== fact.year).map((f) => f.year)

/** Nur Jahreszahl tippen — ohne Merkhilfe in der Frage (kein Spoiler). */
function yearValueTask(rng: Rng) {
  const fact = pick(rng, YEAR_FACTS)
  const forms = [
    `In welchem Jahr v. Chr. geschah Folgendes?\n\n${fact.event}\n\n(Nur die Jahreszahl tippen)`,
    `Wann geschah das? (Jahr v. Chr., nur die Zahl)\n\n${fact.event}`,
    `Jahreszahl: ${fact.event}\n\nJahr v. Chr.:`,
  ]
  return valueTask({
    question: pick(rng, forms),
    answerKind: 'integer',
    value: fact.year,
    solution: `${fact.year}`,
    explanation: `${fact.year} v. Chr. — ${fact.event}. ${fact.hint}`,
    fachwissen: yearFw(fact),
    dedupeKey: yearDedupeKey(fact),
  })
}

/** Welches Ereignis gehört zur Jahreszahl? */
function yearEventChoice(rng: Rng) {
  const fact = pick(rng, YEAR_FACTS)
  const distractors = YEAR_FACTS.filter((f) => f.year !== fact.year)
    .map((f) => f.option)
  const wrong = shuffleChoices(rng, distractors, distractors[0]!).slice(0, 3)
  return choicePickTask({
    question: `Was geschah ${fact.year} v. Chr.?`,
    choices: shuffleChoices(rng, [fact.option, ...wrong], fact.option),
    correct: fact.option,
    solution: fact.option,
    explanation: `${fact.year} v. Chr.: ${fact.event}. ${fact.hint}`,
    instruction: 'Tippe das passende Ereignis:',
    fachwissen: yearFw(fact),
    dedupeKey: yearDedupeKey(fact),
  })
}

/** Welche Jahreszahl passt? (MC) — ohne Hint in der Frage. */
function yearMcTask(rng: Rng) {
  const fact = pick(rng, YEAR_FACTS)
  const wrongYears = shuffleChoices(
    rng,
    otherYears(fact).map(String),
    String(fact.year),
  )
    .filter((y) => y !== String(fact.year))
    .slice(0, 3)
  const correct = `${fact.year} v. Chr.`
  return choicePickTask({
    question: `${fact.event}\n\nWelches Jahr?`,
    choices: shuffleChoices(
      rng,
      [correct, ...wrongYears.map((y) => `${y} v. Chr.`)],
      correct,
    ),
    correct,
    solution: correct,
    explanation: `${fact.year} v. Chr. — ${fact.hint}`,
    instruction: 'Tippe die Jahreszahl:',
    fachwissen: yearFw(fact),
    dedupeKey: yearDedupeKey(fact),
  })
}

/** Zuordnung: Begriffe links, Erklärungen rechts (Slot-Labels). */
function matchTermsTask(
  rng: Rng,
  opts: {
    question: string
    terms: string[]
    meanings: string[]
    distractor: string
    solution: string
    explanation: string
    fachwissen: Fachwissen
    visualContent?: string
  },
) {
  const items = [
    ...opts.meanings.map((label, value) => ({ label, value })),
    { label: opts.distractor, value: opts.meanings.length },
  ]
  return dragDropSlotsTask({
    question: opts.question,
    items,
    correctSlots: opts.meanings.map((_, i) => i),
    slotLabels: opts.terms,
    solution: opts.solution,
    explanation: opts.explanation,
    instruction: 'Ziehe rechts die passende Erklärung zum Begriff links. Einen Block brauchst du nicht.',
    rng,
    fachwissen: opts.fachwissen,
    ...(opts.visualContent ? { visualContent: opts.visualContent } : {}),
  })
}

// ─── Nur Jahreszahlen (gesamter LB1) ─────────────────────────────────────────

export const romJahreszahlen: Topic['generate'] = (rng) => {
  const roll = rng()
  if (roll < 0.5) return yearValueTask(rng)
  if (roll < 0.78) return yearMcTask(rng)
  return yearEventChoice(rng)
}

// ─── Chronologie: nur Reihenfolge (keine Ordnungszahlen als Spoiler) ─────────

export const romChronologie: Topic['generate'] = mixedVariants(
  (_rng) =>
    dragDropSortTask({
      question: 'Ordne die Ereignisse chronologisch (früh → spät):',
      items: [
        { label: 'Gründung Roms (Sage)', value: 0 },
        { label: 'Beginn der Republik', value: 1 },
        { label: 'Krieg um Sizilien beginnt', value: 2 },
        { label: 'Hannibal überquert die Alpen', value: 3 },
        { label: 'Zerstörung Karthagos', value: 4 },
      ],
      correctOrder: [0, 1, 2, 3, 4],
      solution: 'Gründung → Republik → Sizilien → Alpen → Karthago zerstört',
      explanation: 'So baut sich LB1 zeitlich auf — von den Anfängen bis zur Vormacht.',
      rng: _rng,
      fachwissen: fw(
        'Chronologie LB1 (früh → spät): Gründungssage Roms → Beginn der Republik (~500) → Krieg um Sizilien → Hannibal über die Alpen → Zerstörung Karthagos (146). So merkst du die Reihenfolge ohne jede Jahreszahl tippen zu müssen.',
      ),
    }),
  (_rng) =>
    dragDropSortTask({
      question: 'Ordne diese Ereignisse chronologisch (früh → spät):',
      items: [
        { label: 'Krieg um Sizilien', value: 0 },
        { label: 'Hannibal / Alpen / Zama', value: 1 },
        { label: 'Zerstörung Karthagos', value: 2 },
      ],
      correctOrder: [0, 1, 2],
      solution: 'Sizilien → Hannibal/Zama → Zerstörung Karthagos',
      explanation: 'Drei große Konflikte gegen Karthago folgen nacheinander.',
      rng: _rng,
      fachwissen: fw(
        'Reihenfolge der Konflikte mit Karthago: zuerst Kampf um Sizilien (Rom wird Seemacht); dann Hannibal über die Alpen und Entscheidung bei Zama; zuletzt Belagerung und Zerstörung Karthagos. Merke Inhalt: Sizilien → Hannibal → Zerstörung — ohne Nummern in der Aufgabe.',
      ),
    }),
  (_rng) =>
    dragDropSortTask({
      question: 'Ordne die Anfänge Roms chronologisch (früh → spät):',
      items: [
        { label: 'Sabiner & Latiner am Tiber', value: 0 },
        { label: 'Gründungssage (Romulus/Remus)', value: 1 },
        { label: 'Etrusker prägen Rom', value: 2 },
        { label: 'Beginn der Republik', value: 3 },
      ],
      correctOrder: [0, 1, 2, 3],
      solution: 'Siedlung → Sage (Tradition) → Etrusker → Republik',
      explanation:
        'Zuerst frühe Siedlung; die Sage datiert die Gründung auf 753; danach der Einfluss der Etrusker, zuletzt die Republik.',
      rng: _rng,
      fachwissen: fw(
        'Anfänge zeitlich: Sabiner und Latiner siedeln früh am Tiber; die Gründungssage setzt die mythische Stadtgründung auf 753; danach prägen die Etrusker Technik und Stadt; um 500 beginnt die Republik.',
      ),
    }),
  (_rng) =>
    dragDropSortTask({
      question: 'Ordne die Expansionsphasen (klein → groß):',
      items: [
        { label: 'Stadtstaat Rom', value: 0 },
        { label: 'Landmacht in Italien', value: 1 },
        { label: 'Vormacht im Westmittelmeer', value: 2 },
        { label: 'Mare Nostrum', value: 3 },
      ],
      correctOrder: [0, 1, 2, 3],
      solution: 'Stadtstaat → Italien → Westmittelmeer → Mare Nostrum',
      explanation: 'Rom wächst schrittweise vom Stadtstaat zur Mittelmeer-Vormacht.',
      rng: _rng,
      fachwissen: fw(
        'Expansionslinie: Stadtstaat → Kontrolle Italiens → Vormacht im westlichen Mittelmeer → Mare Nostrum („unser Meer“).',
      ),
    }),
  (rng) =>
    matchTermsTask(rng, {
      question: 'Ordne: Welcher Schwerpunkt passt zu welchem Konflikt?',
      terms: ['Krieg um Sizilien', 'Hannibal / Alpen / Zama', 'Zerstörung Karthagos'],
      meanings: [
        'Rom wird Seemacht; Insel vor der italienischen Küste',
        'Feldzug über die Alpen; Entscheidung in Afrika',
        'Belagerung; Rivale fällt endgültig',
      ],
      distractor: 'Gründung Roms durch Romulus und Remus',
      solution: 'Sizilien · Hannibal/Zama · Zerstörung',
      explanation: 'Jeder Konflikt hat einen klaren Schwerpunkt — so merkst du die Abfolge.',
      fachwissen: fw(
        'Schwerpunkte ohne Nummern-Spoiler: Sizilien und Flotte; Hannibal, Alpen, Zama (Scipio); Belagerung und Zerstörung Karthagos. Die Gründungssage gehört nicht in diese Kriegslinie.',
      ),
    }),
  (rng) => {
    const cases = [
      {
        q: 'Was kommt zeitlich zuerst?',
        correct: 'Beginn der Republik',
        wrong: ['Zerstörung Karthagos', 'Hannibal über die Alpen', 'Krieg um Sizilien'],
        wissen:
          'Die Republik beginnt um 500 v. Chr. — lange vor den Konflikten mit Karthago (Sizilien, Hannibal, Zerstörung).',
      },
      {
        q: 'Was kommt zeitlich zuletzt?',
        correct: 'Zerstörung Karthagos',
        wrong: ['Gründungssage Roms', 'Beginn der Republik', 'Krieg um Sizilien'],
        wissen:
          'Die großen Konflikte mit Karthago enden 146 v. Chr., als die Stadt fällt — nach Sizilien und Hannibal/Zama.',
      },
      {
        q: 'Was liegt zeitlich zwischen Republikbeginn und Zerstörung Karthagos?',
        correct: 'Krieg um Sizilien und Hannibals Alpenzug',
        wrong: ["Gründungssage und erste Siedlung am Tiber", "Herrschaft der Kaiser Augustus und Trajan", "Einfluss etruskischer Könige auf die Stadt"],
        wissen:
          'Zwischen Republikbeginn und Zerstörung Karthagos kämpft Rom mehrfach gegen Karthago: erst zur See um eine große Insel, später gegen Hannibal mit der Entscheidung bei Zama.',
      },
    ] as const
    const c = pick(rng, cases)
    return choicePickTask({
      question: c.q,
      choices: shuffleChoices(rng, [c.correct, ...c.wrong], c.correct),
      correct: c.correct,
      solution: c.correct,
      explanation: 'Chronologie: Anfänge → Republik → Konflikte mit Karthago → Vormacht.',
      instruction: 'Tippe die passende Antwort:',
      fachwissen: fw(c.wissen),
    })
  },
)

// ─── Anfänge: Sage, Siedlung, Etrusker (kein Senat/Krieg/Ämter) ───────────────

export const romAnfaenge: Topic['generate'] = mixedVariants(
  (rng) =>
    matchTermsTask(rng, {
      question: 'Ordne den frühen Phasen Roms die passende Aussage zu:',
      terms: ['Sage', 'Sabiner & Latiner', 'Etrusker', 'Sieben Hügel'],
      meanings: [
        'Romulus und Remus gründen die Stadt',
        'Hirten und Bauern siedeln am Tiber; Handelsplatz entsteht',
        'bringen Steinbau, Wassertechnik und Metallverarbeitung',
        'Lage der Stadt laut Überlieferung',
      ],
      distractor: 'Hannibal überquert die Alpen',
      solution: 'Sage · Siedlung · Etrusker · Hügel',
      explanation: 'Anfänge: Sage, frühe Siedlung, Etruskereinfluss, Lage auf sieben Hügeln.',
      fachwissen: fw(
        'Anfänge Roms in vier Schichten: Sage (Romulus/Remus); frühe Siedlung am Tiber; Etrusker (Steinbau, Wasser, Metall); sieben Hügel. Hannibal gehört nicht hierher.',
      ),
    }),
  (rng) =>
    matchTermsTask(rng, {
      question: 'Ordne Ort und Fluss den Anfängen zu:',
      terms: ['Tiber', 'Latium', 'Palatin', 'Forum'],
      meanings: [
        'Fluss, an dem Rom entsteht',
        'Landschaft Mittelitaliens um Rom',
        'einer der sieben Hügel (Sage: Gründung)',
        'späterer Markt- und Versammlungsplatz',
      ],
      distractor: 'Alpenpass Hannibals',
      solution: 'Tiber · Latium · Palatin · Forum',
      explanation: 'Lage: Tiber, Latium, Hügel — Forum wird später Zentrum.',
      fachwissen: fw(
        'Geografie der Anfänge: Tiber, Latium, Palatin; Forum wird später Zentrum. Hannibals Alpenpass gehört nicht zu den Anfängen.',
      ),
    }),
  (rng) => {
    const cases = [
      {
        q: 'Wer gründete Rom der Sage nach?',
        correct: 'Romulus und Remus',
        wrong: ["Scipio und Hannibal", "Die Konsuln Roms", "Etruskische Könige"],
        explanation: 'Zwillinge Romulus und Remus — Sage zur Stadtgründung.',
        wissen: 'Der Sage nach gründete ein Zwillingspaar die Stadt: Romulus gemeinsam mit seinem Bruder Remus. Historisch ist die Erzählung mythisch, nicht wörtlich belegbar.',
      },
      {
        q: 'Auf wie vielen Hügeln lag Rom der Sage nach?',
        correct: 'sieben',
        wrong: ['drei', 'zehn', 'zwei'],
        explanation: '„Stadt auf sieben Hügeln“.',
        wissen: 'Rom heißt in der Überlieferung die „Stadt auf sieben Hügeln“. Die Hügellage am Tiber bot Schutz und Überblick.',
      },
      {
        q: 'Was brachten die Etrusker nach Rom?',
        correct: "Steinbau, Wassertechnik, Metallarbeit",
        wrong: ["die lateinische Sprache", "den Senat, die Konsuln und Volkstribunen", "Kriegsflotten, Seehandel und Elefanten"],
        explanation: 'Etrusker: neue Lebensweise, Steinbau, Wasser, Metall.',
        wissen: 'Die Etrusker beeinflussten frühes Rom stark: Stein- und Ziegelbau, Wassertechnik und Metallverarbeitung.',
      },
      {
        q: 'Sabiner und Latiner (Hirten/Bauern) …',
        correct: "siedeln früh am Tiber in Dörfern",
        wrong: ["kommen als Siedler aus Karthago", "herrschen als Kaiser über Italien", "gründen Städte jenseits der Alpen"],
        explanation: 'Frühe Siedlung am Tiber → Handelsplatz.',
        wissen: 'Sabiner und Latiner siedelten früh als Hirten und Bauern am Tiber. Aus ihren Siedlungen wuchs ein Handelsplatz.',
      },
      {
        q: 'Warum endet die Königszeit in Rom (ca. 500 v. Chr.)?',
        correct: 'Der Überlieferung nach vertreiben Adlige den König',
        wrong: ["Der Überlieferung nach erobert Karthago die Stadt", "Der König übergibt seine Macht dem Kaiser", "Die Etrusker gründen an seiner Stelle den Senat"],
        explanation: 'Ende der Königszeit → Republik (res publica).',
        wissen: 'Um 500 v. Chr. vertreiben der Überlieferung nach adlige Römer den König; es entsteht die Republik (res publica).',
      },
      {
        q: 'Was bedeutet „ab urbe condita“ grob?',
        correct: "„seit der Gründung der Stadt“",
        wrong: ["„seit dem Sturz der Könige“", "„seit dem Sieg über Karthago“", "„seit dem Amtsantritt der Konsuln“"],
        explanation: 'Römische Zählung ab der (sagenhaften) Stadtgründung.',
        wissen: 'Ab urbe condita heißt „seit der Stadtgründung“. Manche Römer zählten die Jahre ab der sagenhaften Gründung (753); meist benannte man sie nach den beiden Konsuln.',
      },
      {
        q: 'Warum war die Lage am Tiber für frühes Rom günstig?',
        correct: "Flussweg, Hügelschutz und Handel",
        wrong: ["Hochgebirge ringsum als Schutz", "Lage direkt am offenen Meer", "Kurzer Seeweg nach Karthago allein"],
        explanation: 'Fluss + Hügel = Schutz und Handel.',
        wissen: 'Am Tiber gab es Wasserweg und Handel; die Hügel boten Schutz. Karthago lag in Nordafrika.',
      },
      {
        q: 'Die Königszeit Roms liegt …',
        correct: 'vor dem Beginn der Republik',
        wrong: ["nach dem Ende der Republik", "zur Zeit der Punischen Kriege", "zur Zeit des Kaisers Augustus"],
        explanation: 'Könige → danach Republik.',
        wissen: 'Die Königszeit liegt vor der Republik — nicht erst nach Karthago oder Hannibal.',
      },
      {
        q: 'Was ist an der Gründungssage historisch besonders?',
        correct: "Sie ist nicht wörtlich belegbar",
        wrong: ["Sie wurde im Jahr 753 mitgeschrieben", "Sie ist durch Ausgrabungen bewiesen", "Sie stammt von Augenzeugen der Gründung"],
        explanation: 'Sage = Ursprungsmythos, kein Protokoll.',
        wissen: 'Die Gründungssage ist mythische Tradition und kein historischer Tagesbericht.',
      },
      {
        q: 'Wer hatte in der Königszeit oft Einfluss auf Rom?',
        correct: "die Etrusker",
        wrong: ["die Karthager", "die Germanen", "die Gallier"],
        explanation: 'Etrusker prägen Königszeit und Technik.',
        wissen: 'In der Königszeit hatten etruskische Herrscher und Kultur starken Einfluss auf Rom.',
      },
    ] as const
    const c = pick(rng, cases)
    return choicePickTask({
      question: c.q,
      choices: shuffleChoices(rng, [c.correct, ...c.wrong], c.correct),
      correct: c.correct,
      solution: c.correct,
      explanation: c.explanation,
      instruction: 'Tippe die passende Aussage:',
      fachwissen: fw(c.wissen),
    })
  },
  (_rng) =>
    multiSelectTask({
      question: 'Was gehört zu den Anfängen Roms? (mehrere möglich)',
      choices: [
        'Sage von Romulus und Remus',
        'Siedlung am Tiber',
        'Etruskischer Einfluss',
        'Lage auf sieben Hügeln',
        'Gründung durch Siedler aus Karthago',
      ],
      correct: [
        'Sage von Romulus und Remus',
        'Siedlung am Tiber',
        'Etruskischer Einfluss',
        'Lage auf sieben Hügeln',
      ],
      solution: 'Sage, Tiber-Siedlung, Etrusker, sieben Hügel — keine Gründung durch Karthago.',
      explanation: 'Anfänge ≠ spätere Kriege gegen Karthago.',
      instruction: 'Tippe alle zutreffenden Punkte:',
      fachwissen: fw(
        'Zu den Anfängen gehören Sage, frühe Siedlung am Tiber, Etruskereinfluss und die sieben Hügel. Die Rom wurde nicht von Karthago aus gegründet.',
      ),
    }),
)

// ─── Begriffe: nur Republik / Senat / Patrizier / Plebejer ───────────────────

export const romBegriffe: Topic['generate'] = mixedVariants(
  (rng) =>
    matchTermsTask(rng, {
      question: 'Ordne: Begriff → Bedeutung',
      terms: ['Republik', 'Senat', 'Patrizier', 'Plebejer'],
      meanings: [
        'öffentliche Sache / gewählte Vertreter',
        'Rat der Ältesten (zunächst Adlige)',
        'Adlige / wohlhabende „Väter“',
        'Volk ohne Adelszugehörigkeit',
      ],
      distractor: 'König mit unbeschränkter Macht',
      solution: 'Republik · Senat · Patrizier · Plebejer',
      explanation: 'res publica = öffentliche Sache; Senat berät; Patrizier = Adel; Plebejer = Volk.',
      fachwissen: fw(
        'Kernbegriffe: res publica; Senat = Rat der Ältesten; Patrizier = Adlige; Plebejer = Volk ohne Adelszugehörigkeit. Ein König mit unbeschränkter Macht ist das Gegenteil.',
      ),
    }),
  (rng) =>
    matchTermsTask(rng, {
      question: 'Ordne weitere Republik-Begriffe:',
      terms: ['res publica', 'SPQR', 'Standeskampf', 'Klientel'],
      meanings: [
        'lateinisch: öffentliche Sache',
        'Senatus Populusque Romanus',
        'Auseinandersetzung Patrizier ↔ Plebejer',
        'Schutzverhältnis Patron — Klient',
      ],
      distractor: 'Alleinherrschaft eines Königs auf Lebenszeit',
      solution: 'res publica · SPQR · Standeskampf · Klientel',
      explanation: 'Weitere Schlüsselbegriffe der frühen Republik.',
      fachwissen: fw(
        'res publica; SPQR = Senatus Populusque Romanus; Standeskampf; Klientel. Königs-Alleinherrschaft ist das Gegenteil.',
      ),
    }),
  (rng) => {
    const cases = [
      {
        q: '„Republik“ kommt von lat. res publica und bedeutet …',
        correct: "öffentliche Sache",
        wrong: ["Herrschaft des Königs", "Volk ohne jeden Adel", "Versammlung der Alten"],
        wissen: 'Res publica meint eine Sache, die alle Bürger angeht. Gewählte Magistrate statt König auf Lebenszeit.',
      },
      {
        q: 'Was war der Senat in der frühen Republik?',
        correct: "ein Rat zunächst adliger Männer",
        wrong: ["die Versammlung aller Einwohner", "ein Gericht aus gewählten Plebejern", "das Heer unter Führung der Konsuln"],
        wissen: 'Der Senat war der Rat der Ältesten und beriet Magistrate zu Krieg, Frieden und Politik.',
      },
      {
        q: 'Wer waren die Patrizier?',
        correct: "die adligen Familien Roms",
        wrong: ["die einfachen Bauern Roms", "die freigelassenen Sklaven", "die zugezogenen Kaufleute"],
        wissen: 'Patrizier waren die adligen, wohlhabenden Familien mit großem Einfluss in der frühen Republik.',
      },
      {
        q: 'Wer waren die Plebejer?',
        correct: "das Volk außerhalb des Adels",
        wrong: ["die Sklaven reicher Familien", "die Mitglieder des ersten Senats", "die fremden Händler ohne Rechte"],
        wissen: 'Plebejer gehörten nicht zum Adel und erkämpften sich später Rechte (z. B. Volkstribune).',
      },
      {
        q: 'In der frühen Republik hatten zunächst vor allem … die Macht.',
        correct: "die Patrizier",
        wrong: ["die Plebejer", "die Volkstribunen", "die Freigelassenen"],
        wissen: 'Die Macht lag zunächst bei den Patriziern; Plebejer blieben lange benachteiligt.',
      },
      {
        q: 'Was bedeutet SPQR?',
        correct: "Senat und Volk von Rom",
        wrong: ["Senat und Priester Roms", "Sieg und Friede für Rom", "König und Volk von Rom"],
        wissen: 'SPQR = Senatus Populusque Romanus — Senat und römisches Volk.',
      },
      {
        q: 'Der Standeskampf war vor allem …',
        correct: "ein Streit um Rechte im Inneren",
        wrong: ["ein Krieg gegen die Stadt Karthago", "ein Aufstand der Sklaven auf Sizilien", "ein Kampf der Städte Italiens gegen Rom"],
        wissen: 'Im Standeskampf rangen Plebejer mit Patriziern um politische Rechte.',
      },
      {
        q: 'Ein Patron und sein Klient …',
        correct: "schulden einander Schutz und Treue",
        wrong: ["teilen sich als Konsuln ein Amtsjahr", "sind als Herr und Sklave verbunden", "führen getrennt die beiden Stände an"],
        wissen: 'Klientel: Patron gewährt Schutz; Klient schuldet Loyalität — soziales Netz der Republik.',
      },
      {
        q: 'Warum ist „König auf Lebenszeit“ das Gegenteil der Republik?',
        correct: "In der Republik wird die Macht auf Zeit vergeben",
        wrong: ["In der Republik entscheidet allein der Heerführer", "In der Republik wird das Amt des Königs vererbt", "In der Republik herrscht ein Priester ohne Senat"],
        wissen: 'Die Republik ersetzt den König durch befristete, gewählte Magistrate und Senatsberatung.',
      },
      {
        q: 'Plebejer erkämpften sich später u. a. …',
        correct: "eigene Vertreter: die Volkstribunen",
        wrong: ["die Abschaffung des römischen Senats", "das Recht, einen König zu ernennen", "die Vertreibung aller Patrizier aus Rom"],
        wissen: 'Plebejer gewannen Rechte und Ämter — etwa Volkstribune mit Veto.',
      },
    ] as const
    const c = pick(rng, cases)
    return choicePickTask({
      question: c.q,
      choices: shuffleChoices(rng, [c.correct, ...c.wrong], c.correct),
      correct: c.correct,
      solution: c.correct,
      explanation: 'Frühe Republik: res publica, Senat, Patrizier vs. Plebejer.',
      instruction: 'Tippe die passende Erklärung:',
      fachwissen: fw(c.wissen),
    })
  },
  (_rng) =>
    multiSelectTask({
      question: 'Welche Aussagen zur frühen Republik stimmen? (mehrere möglich)',
      choices: [
        'Res publica heißt öffentliche Sache',
        'Der Senat berät die Magistrate',
        'Patrizier sind adlige Familien',
        'Plebejer gehören nicht zum Adel',
        'Die Konsuln amtieren auf Lebenszeit',
      ],
      correct: [
        'Res publica heißt öffentliche Sache',
        'Der Senat berät die Magistrate',
        'Patrizier sind adlige Familien',
        'Plebejer gehören nicht zum Adel',
      ],
      solution: 'Res publica, Senat, Patrizier, Plebejer — keine Konsuln auf Lebenszeit.',
      explanation: 'Vier Kernaussagen; Konsuln amtierten nur ein Jahr, nicht auf Lebenszeit.',
      instruction: 'Tippe alle zutreffenden Aussagen:',
      fachwissen: fw(
        'Frühe Republik: res publica, Senat, Patrizier vs. Plebejer. Ämter wie das Konsulat galten nur befristet.',
      ),
    }),
  (rng) =>
    textTask({
      question: pick(rng, [
        'Lateinisch: Wie heißt „öffentliche Sache“? (zwei Wörter)',
        'Welcher lateinische Begriff bedeutet „öffentliche Sache“?',
      ]),
      accepted: ['res publica', 'Res publica', 'respublica'],
      solution: 'res publica',
      explanation: 'res publica = öffentliche Sache → Republik.',
      fachwissen: fw(
        'Res publica („öffentliche Sache“) ist der lateinische Ursprung von „Republik“.',
      ),
    }),
)

// ─── Ämter: nur Magistrate / Institutionen ───────────────────────────────────

export const romAemter: Topic['generate'] = mixedVariants(
  (rng) =>
    matchTermsTask(rng, {
      question: 'Ordne den Ämtern die Zuständigkeit zu:',
      terms: ['Konsuln', 'Prätoren', 'Ädile', 'Quästoren'],
      meanings: [
        'oberste Beamte Roms (zwei)',
        'Gerichtswesen',
        'Stadt-/Marktverwaltung',
        'Finanzen',
      ],
      distractor: 'Zerstörung Karthagos',
      solution: 'Konsuln · Prätoren · Ädile · Quästoren',
      explanation: 'Klassische Magistraturen der Republik — je ein klarer Aufgabenbereich.',
      fachwissen: fw(
        'Zwei Konsuln (oberste Beamte), Prätoren (Gericht), Ädile (Stadt/Markt), Quästoren (Finanzen).',
      ),
    }),
  (rng) =>
    matchTermsTask(rng, {
      question: 'Ordne weitere Ämter und Organe:',
      terms: ['Zensoren', 'Volkstribune', 'Diktator', 'Senat'],
      meanings: [
        'Sittenkontrolle und Bürgerlisten',
        'Veto zum Schutz der Plebejer',
        'auf Zeit in Notzeiten mit großer Macht',
        'berät Magistrate; Krieg und Frieden',
      ],
      distractor: 'Hannibal als ständiger König Roms',
      solution: 'Zensoren · Volkstribune · Diktator · Senat',
      explanation: 'Kontrolle, Plebejerschutz, Notstand, Senat.',
      fachwissen: fw(
        'Zensoren, Volkstribune (Veto), Diktator (befristet), Senat. Kein ständiger König.',
      ),
    }),
  (rng) =>
    matchTermsTask(rng, {
      question: 'Ordne Prinzipien der Ämterordnung:',
      terms: ['Annuität', 'Kollegialität', 'Veto', 'Imperium'],
      meanings: [
        'Ämter meist nur für ein Jahr',
        'zwei Amtsinhaber teilen die Führung',
        'Einspruch / Blockade einer Entscheidung',
        'Befehlsmacht der hohen Magistrate',
      ],
      distractor: 'Königswürde auf Lebenszeit für alle',
      solution: 'Annuität · Kollegialität · Veto · Imperium',
      explanation: 'Befristung, Doppelbesetzung, Einspruch, Befehlsmacht.',
      fachwissen: fw(
        'Annuität, Kollegialität, Veto, Imperium — Republikprinzipien gegen Alleinherrschaft.',
      ),
    }),
  (rng) => {
    const cases = [
      {
        q: 'Welche Aufgabe hatten die beiden Konsuln?',
        correct: "die oberste Leitung des Staates",
        wrong: ["die Verwaltung der Staatskasse", "das Veto für die Plebejer", "die Zählung der Bürger"],
        wissen: 'Zwei Konsuln waren die obersten Beamten — gemeinsam und befristet, nicht als Könige.',
      },
      {
        q: 'Wofür waren die Prätoren zuständig?',
        correct: 'das Gerichtswesen',
        wrong: ["die Staatskasse", "die Bürgerlisten", "die Marktaufsicht"],
        wissen: 'Prätoren: Gerichtswesen. Sitten = Zensoren; Finanzen = Quästoren.',
      },
      {
        q: 'Was konnten Volkstribune?',
        correct: "ein Veto einlegen",
        wrong: ["ein Heer als König führen", "die Bürger zählen", "die Staatskasse leiten"],
        wissen: 'Volkstribune schützten Plebejer mit Veto — ohne den Senat abzuschaffen.',
      },
      {
        q: 'Ein Diktator in der Republik …',
        correct: "bekam in der Not auf Zeit große Macht",
        wrong: ["wurde als König auf Lebenszeit eingesetzt", "übernahm jedes Jahr die Finanzen der Stadt", "wurde von den Sklaven zum Anführer gewählt"],
        wissen: 'Diktator: große Macht auf begrenzte Zeit in Notlagen — kein dauerhaftes Königtum.',
      },
      {
        q: 'Wofür waren Quästoren zuständig?',
        correct: "die Staatskasse",
        wrong: ["das Gerichtswesen", "die Sittenaufsicht", "die Heeresführung"],
        wissen: 'Quästoren verwalteten Finanzen und Staatskasse.',
      },
      {
        q: 'Was machten die Ädile?',
        correct: "Sie beaufsichtigten Stadt und Märkte",
        wrong: ["Sie verwalteten allein die Staatskasse", "Sie führten die Listen aller Bürger", "Sie befehligten das Heer im Krieg"],
        wissen: 'Ädile: Stadt und Markt — Ordnung, oft Spiele und Versorgung.',
      },
      {
        q: 'Zensoren waren zuständig für …',
        correct: "Bürgerlisten und Sittenaufsicht",
        wrong: ["die Gerichte und ihre Urteile", "die Staatskasse und Ausgaben", "die Märkte und öffentliche Spiele"],
        wissen: 'Zensoren: Census und öffentliche Sitte.',
      },
      {
        q: 'Warum gab es zwei Konsuln?',
        correct: "damit keiner allein herrschen konnte",
        wrong: ["weil jeder Stand einen König stellte", "weil einer stets die Kasse verwaltete", "damit einer dauerhaft Diktator blieb"],
        wissen: 'Zwei Konsuln teilen die Macht — Kollegialität gegen Alleinherrschaft.',
      },
      {
        q: 'Annuität bei Magistraten bedeutet …',
        correct: "das Amt dauert ein Jahr",
        wrong: ["das Amt wird an Söhne vererbt", "das Amt teilen sich zwei Männer", "das Amt wird vom König verliehen"],
        wissen: 'Annuität: typische Befristung auf ein Jahr.',
      },
      {
        q: 'Der Senat …',
        correct: "berät die Magistrate",
        wrong: ["wird jährlich vom Volk gewählt", "führt das Heer in die Schlacht", "kann als Tribun ein Veto einlegen"],
        wissen: 'Der Senat berät Magistrate und beeinflusst Politik, Krieg und Frieden.',
      },
    ] as const
    const c = pick(rng, cases)
    return choicePickTask({
      question: c.q,
      choices: shuffleChoices(rng, [c.correct, ...c.wrong], c.correct),
      correct: c.correct,
      solution: c.correct,
      explanation: 'Republik: Magistrate, Senat, Volkstribune, Diktator auf Zeit.',
      instruction: 'Tippe die passende Zuordnung:',
      fachwissen: fw(c.wissen),
    })
  },
  (_rng) =>
    multiSelectTask({
      question: 'Welche Ämter/Organe gehören zur römischen Republik? (mehrere möglich)',
      choices: ['Konsuln', 'Prätoren', 'Volkstribune', 'Senat', 'Kaiser'],
      correct: ['Konsuln', 'Prätoren', 'Volkstribune', 'Senat'],
      solution: 'Konsuln, Prätoren, Tribune, Senat — Kaiser gab es erst nach der Republik.',
      explanation: 'Klassische Organe der Republik; Kaiser herrschten erst nach ihrem Ende.',
      instruction: 'Tippe alle zutreffenden:',
      fachwissen: fw(
        'Zur Republik gehören Konsuln, Prätoren, Volkstribune und der Senat — Kaiser gab es erst nach dem Ende der Republik.',
      ),
    }),
)

// ─── Punische Kriege: Inhalt (keine Jahreszahl tippen) ───────────────────────

export const romPunisch: Topic['generate'] = mixedVariants(
  (rng) =>
    matchTermsTask(rng, {
      question: 'Ordne Personen und Orte den Konflikten mit Karthago zu:',
      terms: ['Karthago', 'Hannibal', 'Scipio', 'Cato'],
      meanings: [
        'Stadt in Nordafrika; Rivale Roms',
        'Feldherr Karthagos; Alpenübergang',
        'römischer Feldherr; Sieg bei Zama',
        'forderte die Zerstörung Karthagos',
      ],
      distractor: 'Romulus gründet Rom',
      solution: 'Karthago · Hannibal · Scipio · Cato',
      explanation: 'Kernfiguren und Schauplatz der Kriege gegen Karthago.',
      fachwissen: fw(
        'Karthago (Nordafrika), Hannibal (Alpen), Scipio (Zama), Cato (Zerstörungsforderung). Gründungssage gehört nicht hierher.',
      ),
    }),
  (rng) =>
    matchTermsTask(rng, {
      question: 'Ordne Schauplätze und Stichworte:',
      terms: ['Sizilien', 'Alpen', 'Zama', 'Nordafrika'],
      meanings: [
        'Insel — Streitobjekt; Rom wird Seemacht',
        'Übergang Hannibals nach Italien',
        'Entscheidungsschlacht; Scipio siegt',
        'Lage Karthagos; später Kriegsschauplatz',
      ],
      distractor: 'Sieben Hügel als Gründungssage',
      solution: 'Sizilien · Alpen · Zama · Nordafrika',
      explanation: 'Geografie der Konflikte mit Karthago.',
      fachwissen: fw(
        'Sizilien: Streitobjekt und Seemacht-Einstieg; Alpen: Hannibal; Zama: Scipio; Nordafrika: Karthago.',
      ),
    }),
  (rng) => {
    const cases = [
      {
        q: 'Wo lag die Stadt Karthago?',
        correct: 'in Nordafrika',
        wrong: ["auf Sizilien", "in Spanien", "in Griechenland"],
        wissen: 'Karthago lag an der Küste Afrikas, nahe dem heutigen Tunis — Rivale Roms.',
      },
      {
        q: 'Wer war Hannibal in den Kriegen gegen Karthago?',
        correct: "ein Feldherr Karthagos",
        wrong: ["ein Konsul der Römer", "ein König der Etrusker", "ein Feldherr Siziliens"],
        wissen: 'Hannibal führte sein Heer über die Alpen nach Italien und bedrohte Rom jahrelang.',
      },
      {
        q: 'Was leistete der Römer Scipio?',
        correct: "Er besiegte Hannibal bei Zama",
        wrong: ["Er führte Elefanten über die Alpen", "Er eroberte als Erster ganz Gallien", "Er stürzte den letzten König Roms"],
        wissen: 'Scipio besiegte Hannibal bei Zama in Nordafrika.',
      },
      {
        q: 'Was forderte Cato immer wieder im Senat?',
        correct: 'Karthago solle zerstört werden',
        wrong: ["Karthago solle Bündner werden", "Rom solle Sizilien aufgeben", "Rom solle mit Karthago handeln"],
        wissen: 'Cato soll immer wieder die Zerstörung Karthagos gefordert haben. Die Kurzform „Carthago delenda est“ ist so nicht wörtlich von ihm überliefert.',
      },
      {
        q: 'Worum ging es im Konflikt um Sizilien zuerst?',
        correct: "um die Herrschaft über die Insel",
        wrong: ["um die Nachfolge im Königtum Roms", "um Hannibals Lager in den Alpen", "um das Bürgerrecht der Plebejer"],
        wissen: 'Um Sizilien: Rom baut eine Flotte und wird Seemacht; Sizilien wird Provinz.',
      },
      {
        q: 'Warum waren die Kriege gegen Karthago für Rom wichtig?',
        correct: "Rom wurde Vormacht am Mittelmeer",
        wrong: ["Rom bekam dadurch wieder Könige", "Rom verlor seine Macht zur See", "Rom schloss die Plebejer vom Heer aus"],
        wissen: 'Siege gegen Karthago machen Rom zur Mittelmeer-Vormacht.',
      },
      {
        q: 'Richtig oder falsch? „Rom verlor alle Kriege gegen Karthago.“',
        correct: "falsch — Rom siegte am Ende",
        wrong: ["richtig — Karthago siegte stets"],
        wissen: 'Rom gewann die großen Konflikte; am Ende stand die Zerstörung Karthagos.',
      },
      {
        q: 'Was kennzeichnet Hannibals Zug nach Italien?',
        correct: "der Marsch über die Alpen",
        wrong: ["die Landung auf Sizilien", "die Fahrt direkt nach Rom", "der Zug durch Griechenland"],
        wissen: 'Hannibal führte sein Heer über die Alpen nach Italien.',
      },
      {
        q: 'Welche Rolle spielte Sizilien?',
        correct: "Streitobjekt und erste Provinz Roms",
        wrong: ["Heimat und Machtzentrum Hannibals", "Ort der letzten Schlacht bei Zama", "Ursprungsland der Etrusker in Italien"],
        wissen: 'Sizilien war Streitobjekt und wurde römische Provinz.',
      },
      {
        q: 'Was passierte am Ende mit Karthago?',
        correct: "Die Stadt wurde zerstört",
        wrong: ["Die Stadt wurde Bündnerin Roms", "Die Stadt eroberte Sizilien zurück", "Die Stadt wurde neue Hauptstadt"],
        wissen: 'Karthago wurde belagert und zerstört; Rom blieb Vormacht im Westmittelmeer.',
      },
      {
        q: 'Scipio und Hannibal treffen entscheidend …',
        correct: "bei Zama in Afrika",
        wrong: ["auf Sizilien vor der Küste", "vor den Mauern Roms", "beim Übergang über die Alpen"],
        wissen: 'Die Entscheidung fiel bei Zama in Nordafrika.',
      },
      {
        q: '„Punisch“ bezieht sich auf …',
        correct: "die Karthager",
        wrong: ["die Etrusker", "die Griechen", "die Sizilianer"],
        wissen: '„Punisch“ kommt vom lateinischen Wort Poeni (Punier). So nannten die Römer ihre Gegner aus Nordafrika.',
      },
    ] as const
    const c = pick(rng, cases)
    return choicePickTask({
      question: c.q,
      choices: shuffleChoices(rng, [c.correct, ...c.wrong], c.correct),
      correct: c.correct,
      solution: c.correct,
      explanation: 'Konflikte mit Karthago: Sizilien → Hannibal/Zama → Zerstörung.',
      instruction: 'Tippe die passende Antwort:',
      fachwissen: fw(c.wissen),
    })
  },
  (_rng) =>
    multiSelectTask({
      question: 'Was gehört zu den Kriegen gegen Karthago? (mehrere möglich)',
      choices: [
        'Kampf um Sizilien',
        'Hannibals Alpenzug',
        'Schlacht bei Zama',
        'Zerstörung Karthagos',
        'Eroberung Galliens durch Caesar',
      ],
      correct: [
        'Kampf um Sizilien',
        'Hannibals Alpenzug',
        'Schlacht bei Zama',
        'Zerstörung Karthagos',
      ],
      solution: 'Sizilien, Hannibal, Zama, Zerstörung — Gallien gehört nicht dazu.',
      explanation: 'Vier Kriegsinhalte; Caesar eroberte Gallien erst fast hundert Jahre später.',
      instruction: 'Tippe alle zutreffenden:',
      fachwissen: fw(
        'Zu den Konflikten gehören Sizilien, Hannibal, Zama und die Zerstörung Karthagos — nicht Caesars Krieg in Gallien.',
      ),
    }),
)

// ─── Weltreich: Stadtstaat → Italien → Mare Nostrum (+ echte Commons-Karten) ─
// Kartenaufgaben: Legende lesen (Farbe ↔ Jahr + Entwicklungsphase).
// Keine Spoiler über der Karte; Attribution nur unter dem Bild; keine Kartenvergleiche.

function weltreichMapChoice(rng: Rng) {
  type Case = {
    map: 'stadtstaat' | 'italy' | 'extent'
    ask: string
    correct: string
    wrong: string[]
    wissen: string
  }
  const cases: Case[] = []

  for (const key of Object.keys(LATIUM_MAP_PHASES) as LatiumMapPhase[]) {
    const p = LATIUM_MAP_PHASES[key]
    const others = Object.values(LATIUM_MAP_PHASES).filter((o) => o.choice !== p.choice)
    cases.push({
      map: 'stadtstaat',
      ask: `Was zeigt ${p.colorAsk} auf dieser Karte?`,
      correct: p.choice,
      wrong: others.map((o) => o.choice),
      wissen: `${p.colorShort}: ${p.choice}. ${p.meaning}`,
    })
  }

  for (const key of Object.keys(ITALY_MAP_PHASES) as ItalyMapPhase[]) {
    const p = ITALY_MAP_PHASES[key]
    const others = Object.values(ITALY_MAP_PHASES).filter((o) => o.choice !== p.choice)
    cases.push({
      map: 'italy',
      ask: `Was zeigt ${p.colorAsk} auf dieser Karte?`,
      correct: p.choice,
      wrong: others.map((o) => o.choice).slice(0, 3),
      wissen: `${p.colorShort}: ${p.choice}. ${p.meaning}`,
    })
  }

  for (const key of Object.keys(ROM_MAP_PHASES) as RomMapPhase[]) {
    const p = ROM_MAP_PHASES[key]
    const others = Object.values(ROM_MAP_PHASES).filter((o) => o.choice !== p.choice)
    cases.push({
      map: 'extent',
      ask: `Was zeigt ${p.colorAsk} auf dieser Karte?`,
      correct: p.choice,
      wrong: others.map((o) => o.choice).slice(0, 3),
      wissen: `${p.colorShort}: ${p.choice}. ${p.meaning}`,
    })
  }

  const c = pick(rng, cases)
  return choicePickTask({
    question: c.ask,
    choices: shuffleChoices(rng, [c.correct, ...c.wrong], c.correct),
    correct: c.correct,
    solution: c.correct,
    explanation: `${c.wissen} ${ROM_MAP_ATTRIBUTION}`,
    instruction: 'Schau in die Legende und tippe die passende Antwort:',
    visualContent: romanExpansionMapHtml(c.map),
    fachwissen: fwMap(
      'Jede Farbe in der Legende steht für ein Jahr und eine Entwicklungsphase. Lies die Legende auf der Karte.',
    ),
  })
}

export const romWeltreich: Topic['generate'] = mixedVariants(
  (rng) => weltreichMapChoice(rng),
  (rng) => weltreichMapChoice(rng),
  (rng) =>
    matchTermsTask(rng, {
      question: 'Ordne den Phasen die passende Beschreibung zu:',
      terms: ['Stadtstaat', 'Landmacht Italien', 'Westmittelmeer', 'Mare Nostrum'],
      meanings: [
        'nur die Stadt Rom und näheres Umland',
        'Kontrolle der italienischen Halbinsel',
        'starke Macht im westlichen Mittelmeer',
        '„unser Meer“ — beherrschtes Mittelmeer',
      ],
      distractor: 'Romulus und Remus als Konsuln',
      solution: 'Stadtstaat → Italien → Westmittelmeer → Mare Nostrum',
      explanation: `Rom wächst Schritt für Schritt. ${ROM_MAP_ATTRIBUTION}`,
      fachwissen: fwMap(
        'Stadtstaat → Landmacht Italien → Westmittelmeer → Mare Nostrum („unser Meer“).',
      ),
    }),
  (rng) => {
    const cases = [
      {
        q: 'Wie nannten die Römer das beherrschte Mittelmeer?',
        correct: "Mare Nostrum",
        wrong: ["Mare Adriaticum", "Mare Germanicum", "Pontus Euxinus"],
        wissen: 'Die Römer gaben dem Mittelmeer einen lateinischen Namen, der übersetzt „unser Meer“ heißt.',
      },
      {
        q: '„Vom Stadtstaat zum Weltreich“ bedeutet …',
        correct: "Eine Stadt wird zur Großmacht am Meer",
        wrong: ["Viele Städte wählen gemeinsam einen König", "Ein Großreich zerfällt in kleine Städte", "Karthago übernimmt die Herrschaft in Rom"],
        wissen: 'Rom wächst vom Stadtstaat am Tiber zur Macht um das Mittelmeer.',
      },
      {
        q: 'Was bedeutet Mare Nostrum wörtlich?',
        correct: 'unser Meer',
        wrong: ['fremdes Meer', 'kaltes Meer', 'leeres Meer'],
        wissen: 'Mare = Meer, Nostrum = unser.',
      },
    ] as const
    const c = pick(rng, cases)
    return choicePickTask({
      question: c.q,
      choices: shuffleChoices(rng, [c.correct, ...c.wrong], c.correct),
      correct: c.correct,
      solution: c.correct,
      explanation: `${c.wissen} ${ROM_MAP_ATTRIBUTION}`,
      instruction: 'Tippe die passende Aussage:',
      fachwissen: fwMap(c.wissen),
    })
  },
  (_rng) =>
    textTask({
      question: 'Lateinisch: Wie nannten die Römer das Mittelmeer? (zwei Wörter)',
      accepted: ['mare nostrum', 'Mare Nostrum'],
      solution: 'Mare Nostrum',
      explanation: `Mare Nostrum = „unser Meer“. ${ROM_MAP_ATTRIBUTION}`,
      fachwissen: fwMap(
        'Mare Nostrum („unser Meer“) — lateinischer Name für das beherrschte Mittelmeer.',
      ),
    }),
  (_rng) =>
    multiSelectTask({
      question: 'Was gehört zur Expansion Roms? (mehrere möglich)',
      choices: [
        'Stadtstaat am Tiber',
        'Kontrolle Italiens',
        'starke Macht im Westmittelmeer',
        'Mare Nostrum',
        'Unterwerfung ganz Germaniens',
      ],
      correct: [
        'Stadtstaat am Tiber',
        'Kontrolle Italiens',
        'starke Macht im Westmittelmeer',
        'Mare Nostrum',
      ],
      solution: 'Stadtstaat → Italien → Westmittelmeer → Mare Nostrum.',
      explanation: `Vier Expansionsstufen; Ganz Germanien hat Rom nie unterworfen. ${ROM_MAP_ATTRIBUTION}`,
      instruction: 'Tippe alle zutreffenden Phasen:',
      fachwissen: fwMap('Expansion: Stadtstaat → Italien → Westmittelmeer → Mare Nostrum.'),
    }),
)

// ─── Bürgerrecht: nur Rechte / Schutz ────────────────────────────────────────

export const romBuergerrecht: Topic['generate'] = mixedVariants(
  (_rng) =>
    multiSelectTask({
      question: 'Was gehörte zum römischen Bürgerrecht? (mehrere möglich)',
      choices: [
        'Schutz vor Willkür / Folter',
        'Testamente verfassen',
        'Geschäftsverträge abschließen',
        'Wahlrecht in der Volksversammlung',
        'ein fester Sitz im Senat für jeden Bürger',
      ],
      correct: [
        'Schutz vor Willkür / Folter',
        'Testamente verfassen',
        'Geschäftsverträge abschließen',
        'Wahlrecht in der Volksversammlung',
      ],
      solution: 'Rechte und Schutz — aber kein Sitz im Senat für jeden.',
      explanation: 'Bürgerrecht schützt und berechtigt; in den Senat kamen nur wenige.',
      instruction: 'Tippe alle zutreffenden Rechte:',
      fachwissen: fw(
        'Bürgerrecht: Schutz vor Willkür, Testamente, Verträge, Wahlrecht (nur für Männer). Ein Sitz im Senat gehörte nicht dazu.',
      ),
    }),
  (rng) =>
    matchTermsTask(rng, {
      question: 'Ordne: Welches Recht gehört wohin?',
      terms: ['Schutz', 'Verträge', 'Testament', 'Wahlrecht'],
      meanings: [
        'Schutz vor Willkür (z. B. Folter)',
        'Geschäftsverträge abschließen',
        'letzter Wille schriftlich festlegen',
        'Mitbestimmung in der Volksversammlung',
      ],
      distractor: 'Jeder Bürger wird automatisch König',
      solution: 'Schutz · Verträge · Testament · Wahlrecht',
      explanation: 'Bürgerrecht = Schutz + rechtliche und politische Teilhabe.',
      fachwissen: fw(
        'Schutz, Verträge, Testament, Wahlrecht — keine automatische Königsmacht.',
      ),
    }),
  (rng) => {
    const cases = [
      {
        q: 'Das Bürgerrecht schützte vor …',
        correct: "willkürlicher Gewalt durch Beamte",
        wrong: ["jeder Form von Abgaben an den Staat", "dem Dienst als Soldat im Heer", "jeder Anklage vor einem Gericht"],
        wissen: 'Schutz vor Willkür (Folter, willkürliches Todesurteil) — nicht Steuerfreiheit weltweit.',
      },
      {
        q: 'Durften Bürger Geschäftsverträge schließen?',
        correct: "ja, das gehörte zu ihren Rechten",
        wrong: ["nein, das durfte nur der Senat", "nein, das war den Konsuln erlaubt", "ja, aber nur während eines Amtsjahres"],
        wissen: 'Bürger durften Geschäftsverträge abschließen — Kernbestandteil des Status.',
      },
      {
        q: 'Hatten Bürger Wahlrecht in der Volksversammlung?',
        correct: "ja, die Männer, mit Abstufungen",
        wrong: ["ja, alle Männer und Frauen gleich", "nein, gewählt hat allein der Senat", "nein, nur Sklaven durften abstimmen"],
        wissen: 'Männliche Bürger hatten Wahlrecht in der Volksversammlung (mit Abstufungen). Frauen durften nicht wählen.',
      },
      {
        q: 'Ein Testament verfassen …',
        correct: "war ein Recht der Bürger",
        wrong: ["war allein Sache des Senats", "war nur Sklaven gestattet", "war den Konsuln vorbehalten"],
        wissen: 'Bürger konnten ihren letzten Willen in einem Testament festlegen.',
      },
      {
        q: 'Was bedeutet „Schutz vor Willkür“ praktisch?',
        correct: "Beamte müssen Recht und Verfahren beachten",
        wrong: ["Beamte dürfen Strafen nach Laune verhängen", "Bürger dürfen Urteile selbst aufheben", "Bürger müssen vor kein Gericht kommen"],
        wissen: 'Rechtliche Grenzen und Verfahren — nicht Steuerfreiheit oder lebenslanges Amt.',
      },
      {
        q: 'Wer hatte typischerweise kein volles römisches Bürgerrecht?',
        correct: "Sklaven und viele Nichtbürger",
        wrong: ["Plebejer und ihre Volkstribunen", "Konsuln während ihres Amtsjahres", "Patrizier und ihre Senatoren"],
        wissen: 'Sklaven hatten kein Bürgerrecht; viele Nichtbürger waren eingeschränkt.',
      },
      {
        q: 'Warum war das Bürgerrecht attraktiv?',
        correct: "Es gab Schutz und Mitbestimmung",
        wrong: ["Es befreite von jedem Kriegsdienst", "Es sicherte jedem einen Sitz im Senat", "Es machte jeden Bürger zum Patrizier"],
        wissen: 'Attraktiv wegen Schutz und Teilhabe — nicht wegen Königswürde.',
      },
      {
        q: 'Das Bürgerrecht macht aus einem Menschen …',
        correct: "eine Person mit Rechten und Pflichten",
        wrong: ["ein Mitglied des Adels auf Lebenszeit", "einen Beamten mit eigener Befehlsmacht", "einen Klienten ohne eigene Rechte"],
        wissen: 'Bürgerstatus = Rechte und Pflichten — nicht Alleinherrschaft.',
      },
    ] as const
    const c = pick(rng, cases)
    return choicePickTask({
      question: c.q,
      choices: shuffleChoices(rng, [c.correct, ...c.wrong], c.correct),
      correct: c.correct,
      solution: c.correct,
      explanation: 'Bürgerrecht: Schutz, Verträge, Testament, Wahlrecht.',
      instruction: 'Tippe die passende Antwort:',
      fachwissen: fw(c.wissen),
    })
  },
  (rng) =>
    matchTermsTask(rng, {
      question: 'Ordne: Wer hat typischerweise welches Verhältnis zum Bürgerrecht?',
      terms: ['römischer Bürger', 'Sklave', 'Peregrinus', 'Freigelassener'],
      meanings: [
        'volle/teilweise Bürgerrechte je nach Zeit',
        'kein Bürgerrecht; Eigentum eines Herrn',
        'freier Nichtbürger mit eingeschränkten Rechten',
        'ehemals Sklave; oft eingeschränktes Bürgerrecht',
      ],
      distractor: 'Jeder Einwohner ist automatisch König',
      solution: 'Bürger · Sklave · Peregrinus · Freigelassener',
      explanation: 'Statusunterschiede erklären, warum Bürgerrecht so wichtig war.',
      fachwissen: fw(
        'Bürger mit Rechten; Sklaven ohne; Peregrine eingeschränkt; Freigelassene oft eingeschränkt.',
      ),
    }),
)

// ─── Prägende Wirkung für Europa (Legacy — kein Kriegs-/Ämter-Drill) ─────────

export const romUeberblick: Topic['generate'] = mixedVariants(
  (rng) =>
    matchTermsTask(rng, {
      question: 'Was wirkt aus Rom bis heute in Europa nach?',
      terms: ['Latein', 'Recht', 'Straßen', 'Städte'],
      meanings: [
        'Wurzel vieler europäischer Sprachen / Fachwörter',
        'Ideen von Gesetz, Vertrag und Bürgerstatus',
        'Fernwege und Infrastruktur als Vorbild',
        'städtisches Leben, Forum, öffentliche Bauten',
      ],
      distractor: 'Hannibal als heutiger EU-Präsident',
      solution: 'Latein · Recht · Straßen · Städte',
      explanation: 'Prägend: Sprache, Recht, Infrastruktur, Stadtidee — nicht nur Kriege.',
      fachwissen: fw(
        'Nachwirkungen: Latein, Recht, Straßen/Infrastruktur, städtisches Leben. Kriege allein erklären das nicht.',
      ),
    }),
  (rng) =>
    matchTermsTask(rng, {
      question: 'Ordne weitere Nachwirkungen:',
      terms: ['Kalender', 'Schriftkultur', 'Architektur', 'Verwaltung'],
      meanings: [
        'Monatsnamen und Jahresstruktur wirken nach',
        'lateinische Schrift und Bildungstradition',
        'Bögen, Kuppel, öffentliche Gebäude',
        'Provinzen, Beamte, Steuern als Vorbild',
      ],
      distractor: 'Abschaffung jeder Stadt in Europa',
      solution: 'Kalender · Schrift · Architektur · Verwaltung',
      explanation: 'Weitere Spuren: Zeitrechnung, Schrift, Bauen, Verwaltung.',
      fachwissen: fw(
        'Kalender, lateinische Schriftkultur, Architektur und Verwaltungsmodelle wirken nach.',
      ),
    }),
  (rng) => {
    const cases = [
      {
        q: 'Warum gilt die römische Zivilisation als prägend für Europa?',
        correct: "Sprache, Recht und Bauten wirken nach",
        wrong: ["Die Könige Roms regieren bis heute", "Alle Europäer sprechen noch Latein", "Rom beherrschte jedes Land Europas"],
        wissen: 'Prägend wegen Latein, Recht, Städtebau und Infrastruktur.',
      },
      {
        q: 'Welche Idee verbindet man oft mit römischem Recht?',
        correct: 'klare Regeln, Verträge und Rechte von Bürgern',
        wrong: ["Strafen nach Belieben der Beamten ohne Regeln", "gleiche Rechte für Sklaven und freie Bürger", "Verträge gelten nur zwischen Senatoren"],
        wissen: 'Römisches Recht: klare Regeln, Verträge, Bürgerrechte.',
      },
      {
        q: 'Latein ist für Europa wichtig, weil …',
        correct: "viele Wörter darauf zurückgehen",
        wrong: ["es heute überall Amtssprache ist", "es aus dem Deutschen entstanden ist", "es nur von Sklaven gesprochen wurde"],
        wissen: 'Latein ist Wurzel vieler Sprachen und Fachbegriffe.',
      },
      {
        q: 'Römische Straßen stehen sinnbildlich für …',
        correct: "die Verbindung eines großen Reiches",
        wrong: ["den Rückzug Roms auf sieben Hügel", "die Herrschaft Karthagos über Italien", "das Ende von Handel und Verwaltung"],
        wissen: 'Straßen ermöglichten Militär, Handel und Verwaltung.',
      },
      {
        q: 'Das Forum steht für …',
        correct: "den öffentlichen Mittelpunkt der Stadt",
        wrong: ["das private Wohnhaus reicher Familien", "das Lager des Heeres an der Grenze", "die Mauer rund um die sieben Hügel"],
        wissen: 'Das Forum war öffentlicher Mittelpunkt: Markt, Politik, Begegnung.',
      },
      {
        q: 'Welche Sprachenfamilie ist aus dem Latein hervorgegangen?',
        correct: "die romanischen Sprachen",
        wrong: ["die germanischen Sprachen", "die slawischen Sprachen", "die keltischen Sprachen"],
        wissen: 'Aus dem Lateinischen entwickelten sich Sprachen wie Italienisch, Französisch und Spanisch. Man nennt sie romanisch.',
      },
      {
        q: 'Bürgerstatus und Vertragsideen wirken nach, weil …',
        correct: "spätere Rechtsordnungen daran anknüpften",
        wrong: ["in Europa noch römische Konsuln regieren", "das römische Recht nie verändert wurde", "jeder heute römischer Bürger werden muss"],
        wissen: 'Ideen von Rechtsperson, Vertrag und Bürgerstatus beeinflussten spätere Ordnungen.',
      },
      {
        q: 'Öffentliche Bauten (Thermen, Theater, Aquädukte) zeigen …',
        correct: "ein gut versorgtes Stadtleben",
        wrong: ["reines Leben auf dem Land", "die Macht einzelner Sklaven", "ein Verbot öffentlicher Feste"],
        wissen: 'Thermen, Theater und Aquädukte = öffentliche Infrastruktur.',
      },
      {
        q: '„Prägend für Europa“ meint vor allem …',
        correct: "langfristige Nachwirkungen",
        wrong: ["eine heutige Herrschaft Roms", "ein einzelnes berühmtes Ereignis", "die gleiche Lage wie Latium"],
        wissen: 'Langfristige Spuren in Sprache, Recht, Stadt und Infrastruktur.',
      },
      {
        q: 'Welche Aussage ist richtig?',
        correct: "Europa hat römische und andere Wurzeln",
        wrong: ["Europa verdankt alles allein den Römern", "Europa hat von Rom nichts übernommen", "Europa sprach nach Rom nur noch Latein"],
        wissen: 'Römische Einflüsse sind wichtig, aber Europa hat viele Wurzeln.',
      },
    ] as const
    const c = pick(rng, cases)
    return choicePickTask({
      question: c.q,
      choices: shuffleChoices(rng, [c.correct, ...c.wrong], c.correct),
      correct: c.correct,
      solution: c.correct,
      explanation: 'Nachwirkung: Latein, Recht, Städte, Straßen — „prägend für Europa“.',
      instruction: 'Tippe die passende Aussage:',
      fachwissen: fw(c.wissen),
    })
  },
  (_rng) =>
    multiSelectTask({
      question: 'Was wirkt aus der römischen Zivilisation nach? (mehrere möglich)',
      choices: [
        'Latein / romanische Sprachen',
        'Rechtsideen (Vertrag, Bürger)',
        'Straßen und Infrastruktur',
        'städtisches Leben / Forum',
        'die römischen Konsuln als heutiges Amt',
      ],
      correct: [
        'Latein / romanische Sprachen',
        'Rechtsideen (Vertrag, Bürger)',
        'Straßen und Infrastruktur',
        'städtisches Leben / Forum',
      ],
      solution: 'Sprache, Recht, Infrastruktur, Stadt — Konsuln gibt es so heute nicht mehr.',
      explanation: 'Vier Nachwirkungen; das römische Konsulamt besteht nicht fort.',
      instruction: 'Tippe alle zutreffenden:',
      fachwissen: fw(
        'Nachwirkungen: Latein, Recht, Straßen, städtisches Leben. Das römische Konsulamt selbst gibt es nicht mehr.',
      ),
    }),
)


export const GESCHICHTE_K6_GENERATORS: Record<string, Topic['generate']> = {
  'ge-k6-lb1-rom': romUeberblick,
  'ge-k6-lb1-jahreszahlen': romJahreszahlen,
  'ge-k6-lb1-anfaenge': romAnfaenge,
  'ge-k6-lb1-begriffe': romBegriffe,
  'ge-k6-lb1-aemter': romAemter,
  'ge-k6-lb1-punische-kriege': romPunisch,
  'ge-k6-lb1-weltreich': romWeltreich,
  'ge-k6-lb1-buergerrecht': romBuergerrecht,
  'ge-k6-lb1-chronologie': romChronologie,
}
