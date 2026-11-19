/**
 * Physik Gymnasium Sachsen, Klasse 9, Lernbereich 2: Energieversorgung.
 * Neu-Aufgabenbanken für bisher leere Themen (händisch formuliert; neu: true / released: false,
 * nur für Prüfer und Entwickler sichtbar).
 *
 *   - ph-k9-lb2-wirkungsgrad  Wirkungsgrad von Anlagen (Gesamtwirkungsgrad, Kraftwerke, Speicher)
 *   - ph-k9-lb2-generator  Generatorprinzip
 *   - ph-k9-lb2-induktion  Elektromagnetische Induktion
 *   - ph-k9-lb2-transformator  Transformator und Hochspannung
 *   - ph-k9-lb2-kernenergie  Kernenergie und Kernspaltung (qualitativ, sachlich)
 *   - ph-k9-lb2-netz  Energieverteilung (Spannungsebenen, Netzfrequenz)
 *   - ph-k9-lb2-erneuerbar  Erneuerbare Energien (ohne Sonne/Wind: die sind Wahlbereich)
 *
 * Konventionen:
 * - Ortsfaktor g ≈ 10 N/kg (wie physik7.ts); physik8.ts/physik9.ts rechnen in diesem Bereich ohne g.
 *   Wo g gebraucht wird, steht es in der Aufgabe.
 * - Hand geschriebene Geschwister (physik9.ts: ph-k9-lb2-versorgung, ph-k9-lb2-kraftwerk) bringen nur
 *   η = E_nutz/E_zu in MJ, die Kraftwerkskette und fossil/erneuerbar; hier stehen stattdessen
 *   Gesamtwirkungsgrad, Anlagen- und Netz-Tiefe. Abgrenzung zu K7 LB3: dort Wirkungsgrad einfacher
 *   Geräte, hier Teilwirkungsgrade, Leistungen in MW, Speicher- und Wärme-Kraft-Kopplung.
 * - Niveau K9: keine Polpaare/f = p·n, keine Halbwertszeit-Rechnung (K10 bzw. Wahlbereich Radioaktivität),
 *   Rechnungen ohne große Zehnerpotenzen. P_V = R·I² wird im Fachwissen aus P = U·I und U = R·I hergeleitet.
 *   Kernenergie rein sachlich/physikalisch, keine Bewertung. Sonne/Wind gehören zum Wahlbereich (LBW).
 * - Fachwissen vor dem Prüfen enthält keine Lösung der Aufgabe (nur Formeln/Begriffe); Wikipedia-Quellen
 *   nur, wo die Seite abgerufen und als passend geprüft wurde.
 * - Zufall wählt nur zwischen von Hand formulierten Szenarien (jede Aufgabe mit eigenem dedupeKey).
 *
 * Regeln (docs/PHYSIK-GYM-AUSBAU-PLAN.md, physik-agent-regeln):
 * - Alles bleibt neu: true / released: false; freigegebene Generatoren (physik9.ts) werden
 *   nicht angefasst. HAND_WRITTEN (physik9.ts) gewinnt bei Überschneidung.
 * - Jede Aufgabe hat einen eigenen dedupeKey (Präfix ph:k9n:), mindestens 10 unique Aufgaben je
 *   Thema, disjunkt zu den Geschwister-Themen (auch den handgeschriebenen) desselben Lernbereichs.
 * Prüfen: npx vitest run physikNeuQuality -t "K9 LB2"
 */
import type { Rng } from '../lib/rng'
import { classifySlotsTask } from './biologieHelpers'
import { meterReadTask } from './measureTaskHelpers'
import {
  barChartTask,
  causeEffectTask,
  choicePickTask,
  dragDropSortTask,
  mixedVariants,
  multiSelectTask,
  numberLineTask,
  pairMatchTask,
  valueTask,
} from './taskHelpers'
import type { Fachwissen, Task, Topic } from './types'

export const PHYSIK_K9_LB2_NEU_TOPIC_IDS: readonly string[] = [
  'ph-k9-lb2-wirkungsgrad',
  'ph-k9-lb2-generator',
  'ph-k9-lb2-induktion',
  'ph-k9-lb2-transformator',
  'ph-k9-lb2-kernenergie',
  'ph-k9-lb2-netz',
  'ph-k9-lb2-erneuerbar',
]

// ─── Hilfsfunktionen (nur in dieser Datei) ───────────────────────────────────

const WIKI = 'https://de.wikipedia.org/wiki/'

/** Quelle/URL nur mit geprüfter Wikipedia-Seite (abgerufen, Seite existiert und passt); sonst weglassen. */
const fw = (text: string, quelle?: string, page?: string): Fachwissen =>
  quelle && page ? { text, quelle: `Wikipedia: ${quelle}`, url: `${WIKI}${page}` } : { text }

const shuf = <T>(rng: Rng, items: readonly T[]): T[] => {
  const out = [...items]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[out[i], out[j]] = [out[j]!, out[i]!]
  }
  return out
}

type Gen = (rng: Rng) => Task

/** Widget-Aufgaben (meterReadTask) nehmen kein Fachwissen im Input: hier anhängen. */
const withFw = (t: Task, f: Fachwissen): Task => ({ ...t, fachwissen: f })

interface McInput {
  key: string
  q: string
  correct: string
  wrong: string[]
  explanation: string
  fachwissen: Fachwissen
  instruction?: string
}

const mc =
  (o: McInput): Gen =>
  (rng) =>
    choicePickTask({
      question: o.q,
      choices: shuf(rng, [o.correct, ...o.wrong]),
      correct: o.correct,
      solution: o.correct,
      explanation: o.explanation,
      instruction: o.instruction ?? 'Tippe die richtige Antwort:',
      fachwissen: o.fachwissen,
      dedupeKey: `ph:k9n:${o.key}`,
    })

interface MultiInput {
  key: string
  q: string
  correct: string[]
  wrong: string[]
  explanation: string
  fachwissen: Fachwissen
  instruction?: string
}

const multi =
  (o: MultiInput): Gen =>
  () =>
    multiSelectTask({
      question: o.q,
      choices: [...o.correct, ...o.wrong],
      correct: o.correct,
      solution: o.correct.join('; '),
      explanation: o.explanation,
      instruction: o.instruction ?? 'Tippe alle zutreffenden Aussagen:',
      fachwissen: o.fachwissen,
      dedupeKey: `ph:k9n:${o.key}`,
    })

interface PairsInput {
  key: string
  q: string
  pairs: ReadonlyArray<readonly [string, string]>
  extra: string
  explanation: string
  fachwissen: Fachwissen
  instruction?: string
}

const pairs =
  (o: PairsInput): Gen =>
  (rng) => {
    const left = o.pairs.map(([l], i) => ({ id: `l${i}`, label: l }))
    const rightCore = o.pairs.map(([, r], i) => ({ id: `r${i}`, label: r }))
    const right = shuf(rng, [...rightCore, { id: 'rx', label: o.extra }])
    const correctLinks: Record<string, string> = {}
    o.pairs.forEach((_, i) => {
      correctLinks[`l${i}`] = `r${i}`
    })
    return pairMatchTask({
      question: o.q,
      left,
      right,
      correctLinks,
      solution: o.pairs.map(([l, r]) => `${l} → ${r}`).join('; '),
      explanation: o.explanation,
      instruction:
        o.instruction ??
        'Tippe links einen Eintrag, dann rechts die passende Angabe. Eine Angabe rechts bleibt übrig.',
      fachwissen: o.fachwissen,
      dedupeKey: `ph:k9n:${o.key}`,
    })
  }

interface CauseInput {
  key: string
  q: string
  pairs: ReadonlyArray<readonly [string, string]>
  extra: string
  leftTitle: string
  rightTitle: string
  explanation: string
  fachwissen: Fachwissen
  instruction?: string
}

const cause =
  (o: CauseInput): Gen =>
  (rng) => {
    const left = o.pairs.map(([l], i) => ({ id: `c${i}`, label: l }))
    const rightCore = o.pairs.map(([, r], i) => ({ id: `e${i}`, label: r }))
    const right = shuf(rng, [...rightCore, { id: 'ex', label: o.extra }])
    const correctLinks: Record<string, string> = {}
    o.pairs.forEach((_, i) => {
      correctLinks[`c${i}`] = `e${i}`
    })
    return causeEffectTask({
      question: o.q,
      left,
      right,
      correctLinks,
      leftTitle: o.leftTitle,
      rightTitle: o.rightTitle,
      solution: o.pairs.map(([l, r]) => `${l} → ${r}`).join('; '),
      explanation: o.explanation,
      instruction:
        o.instruction ?? 'Tippe links eine Ursache, dann rechts die Wirkung. Eine Wirkung rechts bleibt übrig.',
      fachwissen: o.fachwissen,
      dedupeKey: `ph:k9n:${o.key}`,
    })
  }

interface SortInput {
  key: string
  q: string
  /** Etiketten in der richtigen Reihenfolge. */
  labels: string[]
  explanation: string
  fachwissen: Fachwissen
}

const sort =
  (o: SortInput): Gen =>
  (rng) =>
    dragDropSortTask({
      question: o.q,
      items: o.labels.map((label, value) => ({ label, value })),
      correctOrder: o.labels.map((_, i) => i),
      solution: o.labels.join(' → '),
      explanation: o.explanation,
      fachwissen: o.fachwissen,
      dedupeKey: `ph:k9n:${o.key}`,
      rng,
    })

interface ValueInput {
  key: string
  q: string
  value: number
  unit: string
  /** Lösungstext mit deutschem Dezimalkomma, z. B. „43,2 %“. */
  solution: string
  explanation: string
  fachwissen: Fachwissen
  eps?: number
}

const val =
  (o: ValueInput): Gen =>
  () =>
    valueTask({
      question: o.q,
      answerKind: Number.isInteger(o.value) ? 'integer' : 'decimal',
      unit: o.unit,
      value: o.value,
      solution: o.solution,
      explanation: o.explanation,
      fachwissen: o.fachwissen,
      dedupeKey: `ph:k9n:${o.key}`,
      ...(o.eps !== undefined ? { eps: o.eps } : {}),
    })

interface LineInput {
  key: string
  q: string
  min: number
  max: number
  step: number
  labelStep: number
  value: number
  eps: number
  solution: string
  explanation: string
  fachwissen: Fachwissen
}

const line =
  (o: LineInput): Gen =>
  () => ({
    ...numberLineTask({
      question: o.q,
      min: o.min,
      max: o.max,
      step: o.step,
      labelStep: o.labelStep,
      value: o.value,
      eps: o.eps,
      solution: o.solution,
      explanation: o.explanation,
    }),
    fachwissen: o.fachwissen,
    dedupeKey: `ph:k9n:${o.key}`,
  })

interface BarInput {
  key: string
  q: string
  categories: string[]
  data: number[]
  yMax: number
  step: number
  yLabel: string
  solution: string
  explanation: string
  fachwissen: Fachwissen
}

const bars =
  (o: BarInput): Gen =>
  () => ({
    ...barChartTask({
      question: o.q,
      categories: o.categories,
      data: o.data,
      yMax: o.yMax,
      step: o.step,
      yLabel: o.yLabel,
      solution: o.solution,
      explanation: o.explanation,
      dedupeKey: `ph:k9n:${o.key}`,
    }),
    fachwissen: o.fachwissen,
  })

interface MeterInput {
  key: string
  q: string
  instrument: 'voltmeter' | 'amperemeter' | 'thermometer'
  mode: 'read' | 'set'
  min: number
  max: number
  majorStep: number
  minorStep: number
  unit: string
  value: number
  range?: string
  solution: string
  explanation: string
  fachwissen: Fachwissen
}

const meter =
  (o: MeterInput): Gen =>
  () =>
    withFw(
      meterReadTask({
        question: o.q,
        instrument: o.instrument,
        mode: o.mode,
        min: o.min,
        max: o.max,
        majorStep: o.majorStep,
        minorStep: o.minorStep,
        unit: o.unit,
        value: o.value,
        ...(o.range ? { range: o.range } : {}),
        solution: o.solution,
        explanation: o.explanation,
        dedupeKey: `ph:k9n:${o.key}`,
      }),
      o.fachwissen,
    )

// ─── 1) Wirkungsgrad von Anlagen ─────────────────────────────────────────────

const FW_WG = {
  kette: fw(
    'Für Anlagen aus mehreren hintereinandergeschalteten Teilen gilt: η_ges = η₁ · η₂ · η₃. Teilwirkungsgrade werden dabei als Dezimalzahl eingesetzt, zum Beispiel 80 % = 0,80.',
    'Wirkungsgrad',
    'Wirkungsgrad',
  ),
  leistung: fw(
    'Der Wirkungsgrad gilt auch für Leistungen: η = P_nutz / P_zu. Daraus folgt P_zu = P_nutz / η, und die Abwärmeleistung ist P_Verlust = P_zu − P_nutz. Bei Kraftwerken werden Leistungen meist in Megawatt (MW) angegeben.',
    'Wirkungsgrad',
    'Wirkungsgrad',
  ),
  waerme: fw(
    'Wärmekraftwerke gewinnen ihre Energie aus heißem Dampf oder heißem Gas, das eine Turbine antreibt (Kühlturm und Kühlwasser gehören zur Anlage). Wasserkraftwerke dagegen nutzen die Lageenergie von herabfließendem Wasser.',
    'Wärmekraftmaschine',
    'Wärmekraftmaschine',
  ),
  brennstoff: fw(
    'Der Heizwert gibt an, wie viel Wärme beim Verbrennen von 1 kg Brennstoff frei wird; Steinkohle hat etwa 30 MJ/kg. Es gilt 1 kWh = 3,6 MJ. Die nötige Brennstoffenergie ist E_zu = E_nutz / η, die Brennstoffmasse m = E_zu / Heizwert.',
    'Heizwert',
    'Heizwert',
  ),
  kwk: fw(
    'Bei der Kraft-Wärme-Kopplung wird die Abwärme als Heizwärme genutzt, statt sie ins Kühlwasser abzugeben. Der Gesamtnutzungsgrad betrachtet Strom und genutzte Wärme zusammen, der elektrische Wirkungsgrad nur den Strom.',
    'Kraft-Wärme-Kopplung',
    'Kraft-Wärme-Kopplung',
  ),
  gud: fw(
    'In einem Gas-und-Dampf-Kraftwerk treibt zuerst eine Gasturbine einen Generator an. Ihr heißes Abgas erzeugt Dampf für eine zweite Turbine, sodass dieselbe Brennstoffenergie zweimal genutzt wird. Der Gesamtwirkungsgrad ist die Summe der elektrischen Nutzenergien geteilt durch die eingesetzte Brennstoffenergie.',
    'Gas-und-Dampf-Kombikraftwerk',
    'Gas-und-Dampf-Kombikraftwerk',
  ),
  speicher: fw(
    'Ein Energiespeicher verliert beim Laden und beim Entladen jeweils einen Teil der Energie. Der Wirkungsgrad des Speichers ist das Produkt aus Lade- und Entladewirkungsgrad.',
    'Pumpspeicherkraftwerk',
    'Pumpspeicherkraftwerk',
  ),
  lage: fw(
    'Fällt Wasser aus der Höhe h, wird Lageenergie frei: E_Lage = m · g · h. Dabei ist m die Masse in kg, g ≈ 10 N/kg und h die Fallhöhe in m; 1 m³ Wasser hat die Masse 1 000 kg. Turbine und Generator wandeln davon nur den Anteil η in elektrische Energie um.',
    'Lageenergie',
    'Potentielle_Energie',
  ),
  erhaltung: fw(
    'Der Wirkungsgrad η = E_nutz / E_zu vergleicht die genutzte mit der zugeführten Energie. Für Anlagen aus mehreren Stufen kann man den Gesamtwirkungsgrad an einem Zahlenbeispiel untersuchen, zum Beispiel mit zwei Stufen zu je 50 %.',
    'Wirkungsgrad',
    'Wirkungsgrad',
  ),
  typisch: fw(
    'Der Wirkungsgrad eines Kraftwerks hängt stark von der Technik ab. Wichtig sind die Temperatur des Dampfes oder Wassers, das die Turbine antreibt, und die Frage, ob Energie über mehrere Stufen oder unmittelbar umgewandelt wird.',
    'Kraftwerk',
    'Kraftwerk',
  ),
  bilanz: fw(
    'Eine Energie- oder Leistungsbilanz einer Anlage besteht aus drei Größen: zugeführt, genutzt und Verlust. Es gilt zugeführt = genutzt + Verlust, und der Wirkungsgrad ist genutzt / zugeführt.',
    'Wirkungsgrad',
    'Wirkungsgrad',
  ),
  p2g: fw(
    'Überschüssiger Strom kann über eine Elektrolyse in Wasserstoff umgewandelt und später in einer Brennstoffzelle oder einem Gaskraftwerk wieder verstromt werden. Jeder Schritt hat einen eigenen Wirkungsgrad, und der Gesamtwirkungsgrad dieser Speicherkette ist das Produkt der Schritte.',
    'Power-to-Gas',
    'Power-to-Gas',
  ),
} as const

const wirkungsgrad: Topic['generate'] = mixedVariants(
  val({
    key: 'wg-kette-steinkohle',
    q: 'Ein Steinkohlekraftwerk besteht aus Dampfkessel (Wirkungsgrad 90 %), Dampfturbine (50 %) und Generator (96 %). Berechne den Gesamtwirkungsgrad der Anlage in Prozent.',
    value: 43.2,
    unit: '%',
    eps: 0.05,
    solution: '43,2 %',
    explanation: 'Die Teilwirkungsgrade werden multipliziert: η_ges = 0,90 · 0,50 · 0,96 = 0,432 = 43,2 %.',
    fachwissen: FW_WG.kette,
  }),
  val({
    key: 'wg-pumpspeicher-kreislauf',
    q: 'Ein Pumpspeicherwerk nimmt beim Hochpumpen 100 MWh Strom auf. Pumpen samt Motor arbeiten mit dem Wirkungsgrad 90 %, Turbine samt Generator beim Zurückgewinnen mit 85 %. Wie viel Strom kann das Werk später höchstens wieder abgeben?',
    value: 76.5,
    unit: 'MWh',
    solution: '76,5 MWh',
    explanation:
      'Beim Pumpen kommen 0,90 · 100 MWh = 90 MWh als Lageenergie im Oberbecken an. Daraus gewinnt die Turbine 0,85 · 90 MWh = 76,5 MWh zurück. Der Speicher hat also den Wirkungsgrad 0,90 · 0,85 = 76,5 %.',
    fachwissen: FW_WG.speicher,
  }),
  val({
    key: 'wg-braunkohle-brennstoffleistung',
    q: 'Ein Braunkohleblock gibt eine elektrische Leistung von 600 MW ab und arbeitet mit dem Wirkungsgrad 40 %. Welche Brennstoffleistung muss dem Kessel zugeführt werden?',
    value: 1500,
    unit: 'MW',
    solution: '1 500 MW',
    explanation: 'P_zu = P_nutz / η = 600 MW / 0,40 = 1 500 MW.',
    fachwissen: FW_WG.leistung,
  }),
  val({
    key: 'wg-kernkraftwerk-abwaerme',
    q: 'Der Block eines Kernkraftwerks liefert 1 260 MW elektrische Leistung bei einem Wirkungsgrad von 36 %. Wie groß ist die Abwärmeleistung, die an Kühlturm oder Fluss abgegeben wird?',
    value: 2240,
    unit: 'MW',
    solution: '2 240 MW',
    explanation:
      'Die zugeführte (thermische) Leistung beträgt P_zu = 1 260 MW / 0,36 = 3 500 MW. Davon werden 1 260 MW genutzt, die Abwärmeleistung ist 3 500 MW − 1 260 MW = 2 240 MW.',
    fachwissen: FW_WG.leistung,
  }),
  val({
    key: 'wg-steinkohle-masse-kwh',
    q: 'Ein Steinkohlekraftwerk mit dem Wirkungsgrad 40 % soll 1 kWh elektrische Energie erzeugen. Steinkohle hat den Heizwert 30 MJ/kg. Wie viel Steinkohle muss dafür verbrannt werden?',
    value: 0.3,
    unit: 'kg',
    solution: '0,3 kg',
    explanation:
      '1 kWh sind 3,6 MJ. Zugeführt werden müssen E_zu = 3,6 MJ / 0,40 = 9 MJ. Mit dem Heizwert 30 MJ/kg ergibt das m = 9 MJ / (30 MJ/kg) = 0,3 kg.',
    fachwissen: FW_WG.brennstoff,
  }),
  val({
    key: 'wg-gud-gesamt',
    q: 'In einem Gas-und-Dampf-Kraftwerk werden 1 000 MJ Erdgasenergie umgesetzt. Die Gasturbine liefert davon 350 MJ elektrische Energie. Ihr heißes Abgas treibt anschließend einen Dampfprozess, der weitere 240 MJ elektrische Energie liefert. Berechne den Gesamtwirkungsgrad.',
    value: 59,
    unit: '%',
    solution: '59 %',
    explanation:
      'Insgesamt entstehen 350 MJ + 240 MJ = 590 MJ elektrische Energie aus 1 000 MJ Gasenergie. η_ges = 590 MJ / 1 000 MJ = 0,59 = 59 %.',
    fachwissen: FW_WG.gud,
  }),
  val({
    key: 'wg-bhkw-gesamtnutzungsgrad',
    q: 'Ein Blockheizkraftwerk setzt 100 kWh Erdgasenergie um und gibt dabei 35 kWh Strom und 50 kWh nutzbare Heizwärme ab. Berechne den Gesamtnutzungsgrad für Strom und Wärme zusammen in Prozent.',
    value: 85,
    unit: '%',
    solution: '85 %',
    explanation:
      'Genutzt werden 35 kWh + 50 kWh = 85 kWh von 100 kWh. Der Gesamtnutzungsgrad ist 85 %, der elektrische Wirkungsgrad allein nur 35 %. Die übrigen 15 kWh gehen ungenutzt als Wärme verloren.',
    fachwissen: FW_WG.kwk,
  }),
  val({
    key: 'wg-pumpspeicher-kubikmeter',
    q: 'Ein Pumpspeicherwerk lässt 1 m³ Wasser (1 000 kg) aus 300 m Höhe auf die Turbine fallen. Turbine und Generator haben zusammen den Wirkungsgrad 90 % (g ≈ 10 N/kg). Wie viel elektrische Energie liefert dieser Kubikmeter Wasser?',
    value: 2.7,
    unit: 'MJ',
    solution: '2,7 MJ',
    explanation:
      'Die frei werdende Lageenergie ist E_Lage = 1 000 kg · 10 N/kg · 300 m = 3 000 000 J = 3 MJ. Davon werden 0,90 · 3 MJ = 2,7 MJ in elektrische Energie umgewandelt.',
    fachwissen: FW_WG.lage,
  }),
  mc({
    key: 'wg-waermekraft-vs-wasser',
    q: 'Wärmekraftwerke erreichen Wirkungsgrade von etwa 35 % bis 60 %, Wasserkraftwerke dagegen rund 90 %. Was ist der Hauptgrund für diesen Unterschied?',
    correct:
      'Wärmekraftwerke müssen Wärme in Bewegung umwandeln und geben dabei zwangsläufig viel Wärme an Kühlwasser oder Luft ab.',
    wrong: [
      'Die Generatoren von Wärmekraftwerken sind viel schlechter gebaut als die von Wasserkraftwerken.',
      'Wasserkraftwerke brauchen keinen Brennstoff, daher können bei ihnen keine Verluste auftreten.',
      'In Wärmekraftwerken geht der größte Teil der Energie in den Leitungen zu den Verbrauchern verloren.',
    ],
    explanation:
      'Der Generator ist in beiden Kraftwerkstypen sehr gut (über 95 %). Der große Verlust der Wärmekraftwerke entsteht im Kreisprozess, weil nicht alle Wärme in Bewegungsenergie umgewandelt werden kann. Wasserkraftwerke nutzen Lageenergie des Wassers direkt.',
    fachwissen: FW_WG.waerme,
  }),
  sort({
    key: 'wg-sortieren-anlagen',
    q: 'Ordne diese Anlagen nach ihrem typischen Gesamtwirkungsgrad bei der Stromerzeugung vom kleinsten zum größten.',
    labels: [
      'Geothermiekraftwerk',
      'Kernkraftwerk',
      'modernes Steinkohlekraftwerk',
      'Gas-und-Dampf-Kraftwerk',
      'Wasserkraftwerk',
    ],
    explanation:
      'Geothermiekraftwerke nutzen nur etwa 100 °C bis 150 °C heißes Wasser und erreichen etwa 10 % bis 15 %. Es folgen das Kernkraftwerk (etwa 35 %), das moderne Steinkohlekraftwerk (etwa 45 %) und das Gas-und-Dampf-Kraftwerk (etwa 58 %). Das Wasserkraftwerk liegt mit etwa 90 % am höchsten.',
    fachwissen: FW_WG.typisch,
  }),
  pairs({
    key: 'wg-zuordnung-anlage-wert',
    q: 'Ordne jeder Anlage ihren typischen Wirkungsgrad zu.',
    pairs: [
      ['Generator im Kraftwerk', 'über 95 %'],
      ['Kernkraftwerk (Stromerzeugung)', 'etwa 33 % bis 37 %'],
      ['Gas-und-Dampf-Kraftwerk', 'etwa 55 % bis 60 %'],
      ['Pumpspeicherwerk (Pumpen und Turbinieren zusammen)', 'etwa 75 % bis 80 %'],
    ],
    extra: 'unter 5 %',
    explanation:
      'Der Generator wandelt fast verlustfrei um. Das Kernkraftwerk und das Gas-und-Dampf-Kraftwerk sind Wärmekraftwerke mit den genannten Wirkungsgraden. Beim Pumpspeicherwerk multiplizieren sich Pump- und Turbinenwirkungsgrad zu etwa 75 % bis 80 %.',
    fachwissen: FW_WG.typisch,
  }),
  multi({
    key: 'wg-aussagen-gesamt',
    q: 'Welche Aussagen zum Wirkungsgrad von Anlagen mit mehreren hintereinandergeschalteten Teilen sind richtig?',
    correct: [
      'Der Gesamtwirkungsgrad entsteht durch Multiplikation der Teilwirkungsgrade.',
      'Der Gesamtwirkungsgrad ist kleiner als jeder einzelne Teilwirkungsgrad.',
      'Die nicht genutzte Energie wird als Wärme an die Umgebung abgegeben.',
    ],
    wrong: [
      'Der Gesamtwirkungsgrad ist so groß wie der beste Teilwirkungsgrad.',
      'Die Teilwirkungsgrade werden zum Gesamtwirkungsgrad addiert.',
      'Verlustenergie verschwindet und ist nach dem Betrieb nicht mehr vorhanden.',
    ],
    explanation:
      'Jede Stufe behält nur den Anteil η der Energie, deshalb wird das Produkt der Teilwirkungsgrade immer kleiner als jeder einzelne Faktor. Die Energie bleibt insgesamt erhalten, die Verluste erscheinen als Wärme.',
    fachwissen: FW_WG.erhaltung,
  }),
  line({
    key: 'wg-p2g-speicherkette',
    q: 'Überschüssiger Strom wird in einer Elektrolyse (Wirkungsgrad 70 %) zu Wasserstoff umgesetzt und später in einer Brennstoffzelle (Wirkungsgrad 60 %) wieder in Strom zurückverwandelt. Markiere den Gesamtwirkungsgrad dieser Speicherkette in Prozent.',
    min: 0,
    max: 100,
    step: 1,
    labelStep: 10,
    value: 42,
    eps: 1,
    solution: '42 %',
    explanation: 'η_ges = 0,70 · 0,60 = 0,42 = 42 %. Von 100 kWh Strom kommen also nur etwa 42 kWh zurück.',
    fachwissen: FW_WG.p2g,
  }),
  val({
    key: 'wg-turbine-rueckwaerts',
    q: 'Ein Biomasseheizkraftwerk hat den Gesamtwirkungsgrad 21,6 %. Der Kessel arbeitet mit 80 % und der Generator mit 90 %. Berechne den Wirkungsgrad der Turbine in Prozent.',
    value: 30,
    unit: '%',
    solution: '30 %',
    explanation:
      'Aus η_ges = η_Kessel · η_Turbine · η_Generator folgt η_Turbine = 0,216 / (0,80 · 0,90) = 0,216 / 0,72 = 0,30 = 30 %.',
    fachwissen: FW_WG.kette,
  }),
  bars({
    key: 'wg-bilanz-steinkohleblock',
    q: 'Ein Steinkohleblock wird mit der Brennstoffleistung 1 000 MW betrieben und hat den Wirkungsgrad 45 %. Trage die zugeführte Leistung, die elektrische Leistung und die Abwärmeleistung ein.',
    categories: ['zugeführt', 'elektrisch', 'Abwärme'],
    data: [1000, 450, 550],
    yMax: 1000,
    step: 50,
    yLabel: 'Leistung in MW',
    solution: 'zugeführt 1 000 MW, elektrisch 450 MW, Abwärme 550 MW',
    explanation: 'Elektrisch: 0,45 · 1 000 MW = 450 MW. Abwärme: 1 000 MW − 450 MW = 550 MW.',
    fachwissen: FW_WG.bilanz,
  }),
)

// ─── 2) Generatorprinzip ─────────────────────────────────────────────────────

const FW_GEN = {
  prinzip: fw(
    'Ein Generator besteht im Kern aus einem Magneten und einer Spule. Solche Maschinen arbeiten in Kraftwerken, in Fahrraddynamos und in Handkurbelgeneratoren. Wie bei jeder Maschine gilt der Energieerhaltungssatz.',
    'Elektrischer Generator',
    'Elektrischer_Generator',
  ),
  wechsel: fw(
    'Eine Wechselspannung ändert periodisch ihre Richtung. Die Haushaltsspannung ist eine Wechselspannung. Auf einem Oszilloskop zeigt sich der zeitliche Verlauf der Spannung als Wellenlinie um die Nulllinie.',
    'Wechselspannung',
    'Wechselspannung',
  ),
  frequenz: fw(
    'Die Frequenz f ist die Zahl der Perioden einer Wechselspannung pro Sekunde, gemessen in Hertz (Hz). In einem einfachen Generator mit einem Magneten gehört zu jeder Umdrehung des Rotors genau eine Periode. Für Umrechnungen gilt 1 min = 60 s.',
    'Wechselspannung',
    'Wechselspannung',
  ),
  groesse: fw(
    'Bei Handkurbelgeneratoren und Fahrraddynamos kann man untersuchen, wovon die erzeugte Spannung abhängt, indem man jeweils nur eine Größe ändert und die Spannung mit einem Voltmeter misst. Zwei Größen heißen proportional, wenn ihr Quotient gleich bleibt: Doppelter Wert der einen Größe gehört dann zu doppeltem Wert der anderen.',
    'Elektromagnetische Induktion',
    'Elektromagnetische_Induktion',
  ),
  belastung: fw(
    'Elektrische Energie kann dem Generator nur entnommen werden, wenn ihm mechanische Energie zugeführt wird. Das Spannungsmessgerät und die Lampe am Dynamo sind Verbraucher, die elektrische Energie aufnehmen.',
    'Lenzsche Regel',
    'Lenzsche_Regel',
  ),
  leistung: fw(
    'Für den Wirkungsgrad eines Generators gilt η = P_el / P_mech. Die elektrische Energie ergibt sich aus E = P · t. Verluste entstehen vor allem als Wärme in den Wicklungen und im Eisenkern.',
    'Elektrischer Generator',
    'Elektrischer_Generator',
  ),
  motorgen: fw(
    'Ein Fahrraddynamo enthält einen drehbaren Magneten und eine feststehende Spule. Auch ein Elektromotor besteht aus Magneten und Spulen. Magnete und stromdurchflossene Spulen üben Kräfte aufeinander aus.',
    'Elektrischer Generator',
    'Elektrischer_Generator',
  ),
  netzdrehzahl: fw(
    'Das europäische Verbundnetz arbeitet mit der Netzfrequenz 50 Hz. Alle Kraftwerksgeneratoren, die ins Netz einspeisen, sind mit diesem Netz gekoppelt. Die Turbinen sind für ihren Betriebspunkt ausgelegt.',
    'Netzfrequenz',
    'Netzfrequenz',
  ),
  kette: fw(
    'Beim Fahrradfahren mit Dynamobeleuchtung wird Energie von einer Form in andere umgewandelt. Bei jeder Umwandlung geht ein Teil der Energie als Wärme verloren.',
    'Nabendynamo',
    'Nabendynamo',
  ),
} as const

const generator: Topic['generate'] = mixedVariants(
  mc({
    key: 'gen-umwandlung',
    q: 'Welche Energieumwandlung findet in einem Generator statt?',
    correct: 'Bewegungsenergie wird in elektrische Energie umgewandelt.',
    wrong: [
      'Elektrische Energie wird in Bewegungsenergie umgewandelt.',
      'Chemische Energie wird unmittelbar in elektrische Energie umgewandelt.',
      'Wärme wird ohne jede Bewegung in elektrische Energie umgewandelt.',
    ],
    explanation:
      'Der Antrieb dreht Spule und Magnet gegeneinander, dadurch wird Spannung induziert. Die umgekehrte Umwandlung leistet der Elektromotor, die chemische Umwandlung ohne Bewegung eine Batterie.',
    fachwissen: FW_GEN.prinzip,
  }),
  multi({
    key: 'gen-aussagen',
    q: 'Welche Aussagen zu Generatoren sind richtig?',
    correct: [
      'Ein Generator braucht einen Antrieb von außen, zum Beispiel eine Turbine oder Muskelkraft.',
      'Die Spannung entsteht, weil sich Magnetfeld und Spule gegeneinander bewegen.',
      'Ein Generator erzeugt keine Energie, sondern wandelt zugeführte Energie um.',
    ],
    wrong: [
      'Liegen Magnet und Spule ruhig nebeneinander, liefert der Generator dauerhaft Spannung.',
      'Mit einem sehr starken Magneten braucht der Generator keinen Antrieb mehr.',
      'Die entstehende Spannung hängt nicht von der Drehzahl ab.',
    ],
    explanation:
      'Ohne Bewegung ändert sich das Magnetfeld in der Spule nicht, also entsteht keine Spannung. Die elektrische Energie stammt aus der Antriebsenergie, ein starker Magnet ersetzt sie nicht. Die Spannung wächst mit der Drehzahl.',
    fachwissen: FW_GEN.prinzip,
  }),
  val({
    key: 'gen-drehzahl-50hz',
    q: 'Ein einfacher Generator mit einem drehbaren Magneten soll Wechselspannung mit der Frequenz 50 Hz liefern. Mit wie vielen Umdrehungen pro Minute muss sich sein Rotor drehen?',
    value: 3000,
    unit: '1/min',
    solution: '3 000 Umdrehungen pro Minute',
    explanation:
      'Beim einfachen Generator entspricht eine Umdrehung einer Periode. 50 Hz bedeuten 50 Perioden pro Sekunde, also 50 Umdrehungen pro Sekunde. In einer Minute sind das 50 · 60 = 3 000 Umdrehungen.',
    fachwissen: FW_GEN.frequenz,
  }),
  pairs({
    key: 'gen-zuordnung-bauteile',
    q: 'Ordne jedem Teil eines Fahrraddynamos zu, welche Rolle es bei der Stromerzeugung spielt.',
    pairs: [
      ['Drehbarer Dauermagnet', 'erzeugt das Magnetfeld, das sich beim Drehen an der Spule vorbeibewegt'],
      ['Feststehende Spule', 'in ihr wird die Spannung induziert'],
      ['Antriebsrolle am Reifen', 'überträgt die Bewegungsenergie des Rades auf den Magneten'],
      ['Angeschlossene Lampe', 'nimmt die elektrische Energie auf und wandelt sie in Licht und Wärme um'],
    ],
    extra: 'speichert die elektrische Energie für die Nacht',
    explanation:
      'Der Magnet dreht sich vor der Spule, sodass sich das Magnetfeld in der Spule ständig ändert und dort Spannung entsteht. Die Rolle am Reifen sorgt für den Antrieb. Die Lampe ist der Verbraucher. Ein Dynamo speichert keine Energie, er liefert nur, solange er angetrieben wird.',
    fachwissen: FW_GEN.prinzip,
  }),
  val({
    key: 'gen-leistung-turbine',
    q: 'Eine Dampfturbine gibt an ihren Generator die mechanische Leistung 500 MW ab. Der Generator arbeitet mit dem Wirkungsgrad 98 %. Welche elektrische Leistung gibt er ab?',
    value: 490,
    unit: 'MW',
    solution: '490 MW',
    explanation: 'P_el = η · P_mech = 0,98 · 500 MW = 490 MW. Die übrigen 10 MW erwärmen den Generator.',
    fachwissen: FW_GEN.leistung,
  }),
  val({
    key: 'gen-energie-300mw',
    q: 'Ein Generator gibt acht Stunden lang gleichmäßig die elektrische Leistung 300 MW ab. Wie viel elektrische Energie liefert er in dieser Zeit? Gib die Energie in GWh an.',
    value: 2.4,
    unit: 'GWh',
    solution: '2,4 GWh',
    explanation: 'E = P · t = 300 MW · 8 h = 2 400 MWh = 2,4 GWh.',
    fachwissen: FW_GEN.leistung,
  }),
  mc({
    key: 'gen-konstante-drehzahl',
    q: 'Warum laufen die Turbinen und Generatoren großer Kraftwerke mit einer festen, konstanten Drehzahl?',
    correct: 'Die Netzfrequenz von 50 Hz hängt unmittelbar von der Drehzahl der Generatoren ab.',
    wrong: [
      'Nur bei konstanter Drehzahl entsteht in einem Generator überhaupt eine Spannung.',
      'Bei höherer Drehzahl würde der Generator Gleichstrom statt Wechselstrom liefern.',
      'Bei konstanter Drehzahl erzeugt der Generator keine Wärme und hat den Wirkungsgrad 100 %.',
    ],
    explanation:
      'Die Frequenz der Wechselspannung ist an die Drehzahl des Rotors gekoppelt: Mehr Umdrehungen pro Sekunde bedeuten mehr Perioden pro Sekunde. Weil alle Generatoren im Verbundnetz im Takt laufen müssen, bleibt die Drehzahl konstant.',
    fachwissen: FW_GEN.netzdrehzahl,
  }),
  cause({
    key: 'gen-dynamo-aenderung',
    q: 'Ordne jeder Änderung am Fahrraddynamo die passende Folge zu.',
    pairs: [
      ['Der Rotor wird doppelt so schnell gedreht', 'Spannung und Frequenz werden größer'],
      [
        'Die Spule erhält bei gleicher Drehzahl doppelt so viele Windungen',
        'Die Spannung wird größer, die Frequenz bleibt gleich',
      ],
      ['Der Rotor bleibt stehen', 'Es entsteht keine Spannung'],
      ['An den Dynamo wird zusätzlich eine Lampe angeschlossen', 'Das Drehen wird schwerer, weil ein Strom fließt'],
    ],
    extra: 'Die Frequenz sinkt, die Spannung bleibt gleich',
    leftTitle: 'Änderung',
    rightTitle: 'Folge',
    explanation:
      'Schnelleres Drehen erhöht Spannung und Frequenz. Mehr Windungen erhöhen nur die Spannung, die Frequenz hängt von der Drehzahl ab. Ohne Bewegung gibt es keine Induktion. Ein fließender Strom bremst den Rotor nach der Lenzschen Regel.',
    fachwissen: FW_GEN.belastung,
  }),
  sort({
    key: 'gen-kette-nabendynamo',
    q: 'Ordne die Energieumwandlungen beim Fahren mit eingeschaltetem Nabendynamo-Licht in der richtigen Reihenfolge.',
    labels: [
      'Chemische Energie in den Muskeln',
      'Bewegungsenergie der Beine und des Rades',
      'Drehung des Magneten im Dynamo',
      'Elektrische Energie im Stromkreis',
      'Licht und Wärme der Lampe',
    ],
    explanation:
      'Die Muskeln setzen chemische Energie in Bewegung um. Das Rad dreht den Dynamo, dort wird Bewegungsenergie in elektrische Energie umgewandelt, und die Lampe wandelt diese in Licht und Wärme um.',
    fachwissen: FW_GEN.kette,
  }),
  meter({
    key: 'gen-voltmeter-ablesen',
    q: 'Ein Handkurbelgenerator ist an ein Voltmeter für Wechselspannung angeschlossen und wird gleichmäßig gedreht. Lies die angezeigte Spannung ab.',
    instrument: 'voltmeter',
    mode: 'read',
    min: 0,
    max: 6,
    majorStep: 1,
    minorStep: 0.2,
    unit: 'V',
    value: 4.2,
    range: 'Messbereich 0 … 6 V',
    solution: '4,2 V',
    explanation:
      'Zwischen zwei Zahlenmarken (Abstand 1 V) liegen fünf Teilstriche, ein Teilstrich steht also für 0,2 V. Der Zeiger steht auf dem ersten Teilstrich hinter der 4: 4,2 V.',
    fachwissen: FW_GEN.groesse,
  }),
  meter({
    key: 'gen-voltmeter-einstellen-drehzahl',
    q: 'Ein Handkurbelgenerator liefert bei 60 Kurbelumdrehungen pro Minute die Spannung 2,5 V. Die Spannung ist näherungsweise proportional zur Drehzahl. Stelle das Voltmeter so ein, wie es bei 120 Umdrehungen pro Minute anzeigt.',
    instrument: 'voltmeter',
    mode: 'set',
    min: 0,
    max: 10,
    majorStep: 2,
    minorStep: 0.5,
    unit: 'V',
    value: 5,
    range: 'Messbereich 0 … 10 V',
    solution: 'Zeiger bei 5 V',
    explanation:
      'Doppelte Drehzahl bedeutet doppelte Spannung: 2 · 2,5 V = 5 V. Auf der Skala liegen zwischen zwei Zahlenmarken (2 V) vier Teilstriche zu je 0,5 V, die 5 V liegen also zwei Teilstriche hinter der 4.',
    fachwissen: FW_GEN.groesse,
  }),
  mc({
    key: 'gen-dynamo-an-batterie',
    q: 'Ein Fahrraddynamo wird nicht an eine Lampe, sondern an eine Batterie angeschlossen. Was ist zu erwarten?',
    correct: 'Der Dynamo beginnt sich zu drehen, denn ein Generator lässt sich im Prinzip auch als Elektromotor betreiben.',
    wrong: [
      'Der Dynamo bleibt in Ruhe, weil ein Generator keinen Strom aufnehmen kann.',
      'Der Dynamo lädt die Batterie zusätzlich auf, weil er Strom erzeugt.',
      'Der Dynamo wird sofort zerstört, weil in ihm der Strom nur in eine Richtung fließen darf.',
    ],
    explanation:
      'Fließt ein Strom durch die Spule im Magnetfeld, wirkt eine Kraft auf sie, und die Anordnung dreht sich: Sie arbeitet als Motor. Die Umkehrung des Generatorprinzips ist der Elektromotor.',
    fachwissen: FW_GEN.motorgen,
  }),
  mc({
    key: 'gen-warum-wechselspannung',
    q: 'Warum liefert ein Generator mit rotierender Spule eine Wechselspannung und keine gleichbleibende Gleichspannung?',
    correct: 'Bei jeder halben Umdrehung kehrt sich die Bewegungsrichtung der Spulenseiten zum Magnetfeld um, und damit wechselt die Spannung ihre Richtung.',
    wrong: [
      'Die Spule wird beim Drehen abwechselnd stärker und schwächer magnetisiert.',
      'Der Magnet wechselt bei jeder Umdrehung seine Pole.',
      'Die Antriebsenergie schwankt, deshalb schwankt auch die Spannung.',
    ],
    explanation:
      'Eine Spulenseite bewegt sich erst am Nordpol, dann am Südpol vorbei. Dadurch ändert die induzierte Spannung nach jeder halben Umdrehung ihr Vorzeichen, auch bei völlig gleichmäßigem Antrieb.',
    fachwissen: FW_GEN.wechsel,
  }),
)

// ─── 3) Elektromagnetische Induktion ─────────────────────────────────────────

const FW_IND = {
  grund: fw(
    'Bewegt man einen Magneten und eine Spule gegeneinander, kann in der Spule eine Spannung entstehen. Dieser Vorgang heißt elektromagnetische Induktion. Man weist sie mit einem empfindlichen Voltmeter nach; entscheidend ist, wie sich das Magnetfeld in der Spule mit der Zeit verhält.',
    'Elektromagnetische Induktion',
    'Elektromagnetische_Induktion',
  ),
  groesse: fw(
    'Die Induktionsspannung hängt vom Aufbau der Spule, vom Magneten und von der Art der Bewegung ab. Um herauszufinden, wovon genau, ändert man im Versuch immer nur eine Größe und beobachtet den Ausschlag des Voltmeters.',
    'Elektromagnetische Induktion',
    'Elektromagnetische_Induktion',
  ),
  richtung: fw(
    'Ein Voltmeter mit Nullpunkt in der Mitte der Skala zeigt nicht nur die Größe, sondern auch die Richtung einer Spannung an. Der Zeiger schlägt je nach Richtung nach links oder nach rechts aus.',
    'Elektromagnetische Induktion',
    'Elektromagnetische_Induktion',
  ),
  lenz: fw(
    'Ein Strom in einer Spule erzeugt ein eigenes Magnetfeld. Nach der Lenzschen Regel wirkt ein Induktionsstrom immer seiner Ursache entgegen. Damit bleibt der Energieerhaltungssatz erfüllt.',
    'Lenzsche Regel',
    'Lenzsche_Regel',
  ),
  wirbel: fw(
    'Auch in massiven Metallstücken kann Induktion auftreten: Ändert sich das Magnetfeld im Metall, entstehen kreisförmige Induktionsströme, die Wirbelströme. Sie erwärmen das Metall. Kunststoff leitet den elektrischen Strom nicht.',
    'Wirbelstrom',
    'Wirbelstrom',
  ),
  leiter: fw(
    'Auch in einem geraden Leiter, der sich in einem Magnetfeld bewegt, kann zwischen seinen Enden eine Spannung entstehen. Entscheidend ist, ob sich das Magnetfeld im Leiter bei der Bewegung ändert, anschaulich: ob der Leiter dabei Feldlinien schneidet.',
    'Elektromagnetische Induktion',
    'Elektromagnetische_Induktion',
  ),
  anwend: fw(
    'Bei der Induktion trifft immer ein sich änderndes Magnetfeld auf eine Spule oder einen Leiter, in dem dadurch Spannung oder Strom entsteht. Das Prinzip wird in Kraftwerken, in Haushaltsgeräten und in der Messtechnik genutzt.',
    'Elektromagnetische Induktion',
    'Elektromagnetische_Induktion',
  ),
  schalten: fw(
    'Das Magnetfeld eines Elektromagneten hängt von der Stromstärke in seiner Spule ab. Eine benachbarte Spule erfasst dieses Feld mit; eine Induktionsspannung kann dort nur entstehen, solange sich das Feld ändert.',
    'Elektromagnetische Induktion',
    'Elektromagnetische_Induktion',
  ),
  proportional: fw(
    'Die Induktionsspannung ist proportional zur Windungszahl N der Spule und proportional zur Geschwindigkeit, mit der der Magnet bewegt wird. Proportional heißt: Wird die eine Größe mit einem Faktor multipliziert, wird auch die Spannung mit diesem Faktor multipliziert. Wirken mehrere proportionale Größen zusammen, multiplizieren sich ihre Faktoren.',
    'Elektromagnetische Induktion',
    'Elektromagnetische_Induktion',
  ),
} as const

const induktion: Topic['generate'] = mixedVariants(
  mc({
    key: 'ind-magnet-ruht',
    q: 'Ein Stabmagnet liegt ruhig im Inneren einer Spule, die an ein empfindliches Voltmeter angeschlossen ist. Was zeigt das Voltmeter?',
    correct: 'Es zeigt keine Spannung an, weil sich das Magnetfeld in der Spule nicht ändert.',
    wrong: [
      'Es zeigt eine dauerhafte Spannung an, weil der Magnet in der Spule steckt.',
      'Es zeigt eine besonders große Spannung an, weil das Magnetfeld im Inneren der Spule am stärksten ist.',
      'Es zeigt eine Spannung an, die langsam abnimmt, bis der Magnet entmagnetisiert ist.',
    ],
    explanation:
      'Induziert wird nur, solange sich das Magnetfeld in der Spule ändert. Ein ruhender Magnet bewirkt keine Änderung, auch wenn das Feld im Inneren stark ist.',
    fachwissen: FW_IND.grund,
  }),
  multi({
    key: 'ind-spannung-groesser',
    q: 'Bei einem Induktionsversuch wird ein Stabmagnet in eine Spule geschoben. Durch welche Änderungen wird die Induktionsspannung größer?',
    correct: [
      'Der Magnet wird schneller in die Spule geschoben.',
      'Die Spule hat bei sonst gleichem Aufbau mehr Windungen.',
      'Ein stärkerer Magnet wird verwendet.',
    ],
    wrong: [
      'Der Magnet bleibt nach dem Hineinschieben länger in der Spule liegen.',
      'Die Spule wird mit dickerem Draht, aber gleicher Windungszahl gewickelt.',
      'Der Magnet wird langsamer bewegt.',
    ],
    explanation:
      'Schnellere Bewegung, mehr Windungen und ein stärkerer Magnet vergrößern die Induktionsspannung. Liegt der Magnet still, ist die Spannung null. Der Drahtquerschnitt beeinflusst den Widerstand der Spule, nicht die induzierte Spannung.',
    fachwissen: FW_IND.groesse,
  }),
  cause({
    key: 'ind-versuche-beobachtung',
    q: 'Ein Stabmagnet wird in eine Spule gesteckt, die an ein Voltmeter angeschlossen ist. Ordne jedem Vorgehen die Beobachtung am Voltmeter zu.',
    pairs: [
      ['Der Magnet wird schnell in die Spule gestoßen', 'Kurzer, großer Ausschlag'],
      ['Der Magnet bleibt in der Spule ruhig liegen', 'Kein Ausschlag'],
      ['Der Magnet wird wieder herausgezogen', 'Ausschlag in die entgegengesetzte Richtung'],
      ['Der Magnet wird in eine Spule mit doppelter Windungszahl gestoßen', 'Doppelt so großer Ausschlag wie vorher'],
    ],
    extra: 'Dauerhafter Ausschlag in eine Richtung',
    leftTitle: 'Vorgehen',
    rightTitle: 'Beobachtung',
    explanation:
      'Spannung entsteht nur bei Bewegung des Magneten, beim Herausziehen mit umgekehrtem Vorzeichen. Die doppelte Windungszahl verdoppelt die Spannung.',
    fachwissen: FW_IND.richtung,
  }),
  meter({
    key: 'ind-millivolt-ablesen',
    q: 'Ein Magnet wird in eine Spule mit 500 Windungen gestoßen. Ein Millivoltmeter zeigt dabei den Höchstausschlag. Lies die Spannung ab.',
    instrument: 'voltmeter',
    mode: 'read',
    min: 0,
    max: 60,
    majorStep: 10,
    minorStep: 2,
    unit: 'mV',
    value: 38,
    range: 'Messbereich 0 … 60 mV',
    solution: '38 mV',
    explanation:
      'Zwischen zwei Zahlenmarken (Abstand 10 mV) liegen fünf Teilstriche, ein Teilstrich steht also für 2 mV. Der Zeiger steht auf dem vierten Teilstrich hinter der 30: 38 mV.',
    fachwissen: FW_IND.groesse,
  }),
  meter({
    key: 'ind-millivolt-einstellen-schnell',
    q: 'Wird der Magnet langsam in die Spule eingeführt, zeigt das Millivoltmeter 8 mV. Die Induktionsspannung ist proportional zur Geschwindigkeit des Magneten. Stelle den Zeiger so ein, wie er beim viermal so schnellen Einführen ausschlägt.',
    instrument: 'voltmeter',
    mode: 'set',
    min: 0,
    max: 40,
    majorStep: 10,
    minorStep: 2,
    unit: 'mV',
    value: 32,
    range: 'Messbereich 0 … 40 mV',
    solution: 'Zeiger bei 32 mV',
    explanation:
      'Die vierfache Geschwindigkeit bedeutet die vierfache Spannung: 4 · 8 mV = 32 mV. Zwischen zwei Zahlenmarken (10 mV) liegen fünf Teilstriche zu je 2 mV, die 32 mV liegen also einen Teilstrich hinter der 30.',
    fachwissen: FW_IND.proportional,
  }),
  val({
    key: 'ind-windungen-proportional',
    q: 'Eine Spule mit 250 Windungen liefert bei einer bestimmten Magnetbewegung die Spannung 6 mV. Welche Spannung liefert bei derselben Bewegung und demselben Magneten eine Spule mit 750 Windungen?',
    value: 18,
    unit: 'mV',
    solution: '18 mV',
    explanation: 'Die Windungszahl wird verdreifacht (750 / 250 = 3), also auch die Spannung: 3 · 6 mV = 18 mV.',
    fachwissen: FW_IND.proportional,
  }),
  mc({
    key: 'ind-lenz-annaehern',
    q: 'Der Nordpol eines Stabmagneten wird auf eine geschlossene Spule zubewegt. Wie wirkt das Magnetfeld des dabei fließenden Induktionsstroms auf den Magneten?',
    correct: 'Es stößt den Magneten ab und wirkt damit der Annäherung entgegen.',
    wrong: [
      'Es zieht den Magneten an und unterstützt die Annäherung.',
      'Es wirkt nicht auf den Magneten, denn nur der Magnet selbst erzeugt ein Magnetfeld.',
      'Es dreht den Magneten um, sodass sein Südpol zur Spule zeigt.',
    ],
    explanation:
      'Nach der Lenzschen Regel wirkt der Induktionsstrom seiner Ursache entgegen: Er baut ein Feld auf, das die Annäherung bremst. Würde es die Bewegung verstärken, entstünde Energie aus dem Nichts.',
    fachwissen: FW_IND.lenz,
  }),
  mc({
    key: 'ind-kupferrohr',
    q: 'Ein Stabmagnet fällt durch ein senkrechtes Kupferrohr und braucht deutlich länger als beim Fall durch ein gleich langes Kunststoffrohr. Wie kommt das?',
    correct: 'In der Rohrwand aus Kupfer werden Ströme induziert, deren Magnetfeld die Bewegung des Magneten bremst.',
    wrong: [
      'Kupfer ist magnetisch und zieht den fallenden Magneten nach oben.',
      'Im Kupferrohr ist die Luftreibung viel größer als im Kunststoffrohr.',
      'Das Kupferrohr ist schwerer und verlangsamt deshalb den Fall.',
    ],
    explanation:
      'Der fallende Magnet verändert das Magnetfeld im Metall, dort entstehen Wirbelströme. Diese wirken nach der Lenzschen Regel der Bewegung entgegen und erwärmen das Rohr. Kunststoff leitet nicht, daher fällt der Magnet dort fast frei.',
    fachwissen: FW_IND.wirbel,
  }),
  multi({
    key: 'ind-anwendungen',
    q: 'Bei welchen Geräten wird elektromagnetische Induktion genutzt?',
    correct: [
      'Fahrraddynamo',
      'Induktionsherd, der den Topfboden erhitzt',
      'Dynamisches Mikrofon mit beweglicher Spule',
    ],
    wrong: [
      'Glühlampe',
      'Elektromagnet am Kran eines Schrottplatzes',
      'Kompassnadel',
    ],
    explanation:
      'Fahrraddynamo, Induktionsherd (Wirbelströme im Topfboden) und dynamisches Mikrofon (Spule bewegt sich im Magnetfeld) beruhen auf Induktion. Die Glühlampe wandelt Strom in Wärme und Licht um, der Elektromagnet erzeugt nur ein Magnetfeld, die Kompassnadel richtet sich im Erdfeld aus.',
    fachwissen: FW_IND.anwend,
  }),
  sort({
    key: 'ind-sortieren-spannung',
    q: 'Ordne die Versuche nach der induzierten Spannung vom kleinsten zum größten Wert. Es wird immer derselbe Stabmagnet verwendet.',
    labels: [
      'Der Magnet ruht in der Spule.',
      'Der Magnet wird langsam in die Spule geschoben.',
      'Der Magnet wird schnell in dieselbe Spule geschoben.',
      'Der Magnet wird schnell in eine Spule mit doppelter Windungszahl geschoben.',
    ],
    explanation:
      'Ruht der Magnet, ist die Spannung null. Schnelles Einschieben induziert mehr als langsames, und die doppelte Windungszahl verdoppelt die Spannung noch einmal.',
    fachwissen: FW_IND.groesse,
  }),
  val({
    key: 'ind-faktor-acht',
    q: 'Bei einem Induktionsversuch wird die Windungszahl der Spule von 300 auf 1 200 erhöht und der Magnet doppelt so schnell bewegt. Auf das Wievielfache steigt die Induktionsspannung?',
    value: 8,
    unit: '',
    solution: 'auf das 8-Fache',
    explanation:
      'Die Windungszahl wird vervierfacht (1 200 / 300 = 4), die Geschwindigkeit verdoppelt. Beide Faktoren wirken sich aus: 4 · 2 = 8. Die Spannung wird achtmal so groß.',
    fachwissen: FW_IND.proportional,
  }),
  mc({
    key: 'ind-leiter-parallel',
    q: 'Ein gerades Leiterstück ist über Kabel mit einem Voltmeter verbunden und liegt in einem homogenen Magnetfeld. Bei welcher Bewegung entsteht keine Spannung?',
    correct: 'Wenn das Leiterstück parallel zu den Feldlinien bewegt wird.',
    wrong: [
      'Wenn das Leiterstück senkrecht zu den Feldlinien schnell bewegt wird.',
      'Wenn das Leiterstück quer zu den Feldlinien langsam bewegt wird.',
      'Wenn das Leiterstück quer zu den Feldlinien erst hin- und dann zurückbewegt wird.',
    ],
    explanation:
      'Nur bei einer Bewegung quer zu den Feldlinien schneidet der Leiter Feldlinien, und es entsteht Spannung. Bei Bewegung parallel zu den Feldlinien ändert sich nichts, und die Spannung bleibt null.',
    fachwissen: FW_IND.leiter,
  }),
  mc({
    key: 'ind-gleichstrom-schalten',
    q: 'Neben einem Elektromagneten, der an eine Gleichspannungsquelle angeschlossen ist, liegt eine Spule mit Voltmeter. Wann zeigt das Voltmeter einen kurzen Ausschlag?',
    correct: 'Nur beim Einschalten und beim Ausschalten des Stroms im Elektromagneten.',
    wrong: [
      'Die ganze Zeit, solange der Strom im Elektromagneten fließt.',
      'Nur wenn der Strom im Elektromagneten besonders groß ist.',
      'Nie, weil Gleichstrom keine Magnetfelder erzeugt.',
    ],
    explanation:
      'Nur beim Ein- und Ausschalten ändert sich das Magnetfeld des Elektromagneten und damit das Feld in der Spule. Fließt der Gleichstrom gleichmäßig, bleibt das Feld konstant und es wird nichts induziert.',
    fachwissen: FW_IND.schalten,
  }),
)

// ─── 4) Transformator und Hochspannung ───────────────────────────────────────

const FW_TR = {
  formel: fw(
    'Beim Transformator gilt für die Spannungen und Windungszahlen U₁ / U₂ = N₁ / N₂. Hat die Sekundärspule weniger Windungen als die Primärspule, ist die Sekundärspannung kleiner (heruntertransformieren), bei mehr Windungen größer (hochtransformieren).',
    'Transformator',
    'Transformator',
  ),
  strom: fw(
    'Für einen idealen, verlustfreien Transformator gilt U₁ · I₁ = U₂ · I₂, wobei U₁ und I₁ zur Primärseite und U₂ und I₂ zur Sekundärseite gehören. Die Gleichung folgt aus der Leistung P = U · I auf beiden Seiten.',
    'Transformator',
    'Transformator',
  ),
  ideal: fw(
    'Der ideale Transformator ist ein Modell, bei dem Verluste vernachlässigt werden. Reale Transformatoren kommen diesem Modell sehr nahe. Für die elektrische Leistung gilt P = U · I.',
    'Transformator',
    'Transformator',
  ),
  wechselfeld: fw(
    'Ein Transformator besteht aus zwei Spulen auf einem gemeinsamen Eisenkern. Die Primärspule wird an die Spannungsquelle angeschlossen, an der Sekundärspule wird die Spannung abgegriffen. Der Eisenkern verstärkt das Magnetfeld und führt es von einer Spule zur anderen.',
    'Transformator',
    'Transformator',
  ),
  hoch: fw(
    'Für die elektrische Leistung gilt P = U · I. Eine Leitung hat den Widerstand R. Fließt der Strom I durch sie, fällt an ihr die Spannung U = R · I ab. Die in der Leitung in Wärme umgesetzte Verlustleistung ist daher P_V = U · I = R · I · I = R · I². Dabei ist I die Stromstärke in der Leitung, nicht in den Geräten.',
  ),
  verlust: fw(
    'Reale Transformatoren erreichen Wirkungsgrade von über 98 %. Verluste entstehen durch den Widerstand der Wicklungen und durch Wirbelströme im Eisenkern, die ihn erwärmen. Deshalb besteht der Kern aus gegeneinander isolierten Blechen, und die Sekundärspannung liegt etwas unter dem idealen Wert.',
    'Transformator',
    'Transformator',
  ),
  anwend: fw(
    'Das Verhältnis der Windungszahlen bestimmt die Spannungsübersetzung: N₁ / N₂ = U₁ / U₂. Transformatoren findet man in Netzteilen, in Ortsnetzstationen, in Umspannwerken und an Kraftwerksgeneratoren. 1 kV = 1 000 V.',
    'Transformator',
    'Transformator',
  ),
  aenderung: fw(
    'Für den Transformator gilt U₂ = U₁ · N₂ / N₁. Man ändert eine Größe, setzt die neuen Werte in diese Gleichung ein und vergleicht das Ergebnis mit dem ursprünglichen Wert.',
    'Transformator',
    'Transformator',
  ),
} as const

const transformator: Topic['generate'] = mixedVariants(
  val({
    key: 'tr-u2-netzteil',
    q: 'Ein Spielzeug-Netzteil enthält einen Transformator, dessen Primärspule 1 200 Windungen und dessen Sekundärspule 60 Windungen hat. Die Primärspule liegt an 230 V. Berechne die Sekundärspannung.',
    value: 11.5,
    unit: 'V',
    solution: '11,5 V',
    explanation: 'U₂ = U₁ · N₂ / N₁ = 230 V · 60 / 1 200 = 11,5 V.',
    fachwissen: FW_TR.formel,
  }),
  val({
    key: 'tr-n2-gesucht',
    q: 'Ein Transformator soll die Netzspannung 230 V auf 12 V herabsetzen. Seine Primärspule hat 1 150 Windungen. Wie viele Windungen muss die Sekundärspule haben?',
    value: 60,
    unit: 'Windungen',
    solution: '60 Windungen',
    explanation: 'Aus U₁ / U₂ = N₁ / N₂ folgt N₂ = N₁ · U₂ / U₁ = 1 150 · 12 V / 230 V = 60.',
    fachwissen: FW_TR.formel,
  }),
  val({
    key: 'tr-primaerstrom-ladegeraet',
    q: 'Ein Ladegerät mit idealem Transformator liegt an 230 V und liefert sekundär 12 V bei der Stromstärke 2,3 A. Welche Stromstärke fließt in der Primärspule?',
    value: 0.12,
    unit: 'A',
    solution: '0,12 A',
    explanation:
      'Beim idealen Transformator sind die Leistungen gleich: U₁ · I₁ = U₂ · I₂. Also I₁ = 12 V · 2,3 A / 230 V = 27,6 W / 230 V = 0,12 A.',
    fachwissen: FW_TR.strom,
  }),
  meter({
    key: 'tr-voltmeter-einstellen-ideal',
    q: 'Die Primärspule eines Experimentiertransformators hat 600 Windungen und liegt an 12 V Wechselspannung. Die Sekundärspule hat 150 Windungen. Stelle das Voltmeter so ein, wie es an der Sekundärspule eines idealen Transformators anzeigt.',
    instrument: 'voltmeter',
    mode: 'set',
    min: 0,
    max: 6,
    majorStep: 1,
    minorStep: 0.2,
    unit: 'V',
    value: 3,
    range: 'Messbereich 0 … 6 V',
    solution: 'Zeiger bei 3 V',
    explanation:
      'U₂ = U₁ · N₂ / N₁ = 12 V · 150 / 600 = 3 V. Zwischen zwei Zahlenmarken (1 V) liegen fünf Teilstriche zu je 0,2 V, die 3 V liegen genau auf der Zahlenmarke 3.',
    fachwissen: FW_TR.formel,
  }),
  meter({
    key: 'tr-voltmeter-ablesen-real',
    q: 'Die Primärspule eines Experimentiertransformators mit 500 Windungen liegt an 10 V Wechselspannung. An der Sekundärspule mit 350 Windungen ist ein Voltmeter angeschlossen. Lies die gemessene Sekundärspannung ab.',
    instrument: 'voltmeter',
    mode: 'read',
    min: 0,
    max: 10,
    majorStep: 2,
    minorStep: 0.2,
    unit: 'V',
    value: 6.6,
    range: 'Messbereich 0 … 10 V',
    solution: '6,6 V',
    explanation:
      'Ein Teilstrich steht für 0,2 V, der Zeiger steht auf dem dritten Teilstrich hinter der 6: 6,6 V. Ein idealer Transformator würde 10 V · 350 / 500 = 7,0 V liefern. Der gemessene Wert liegt darunter, weil reale Transformatoren Verluste haben.',
    fachwissen: FW_TR.verlust,
  }),
  val({
    key: 'tr-strom-110kv',
    q: 'Eine Stadt benötigt die elektrische Leistung 11 MW, die über eine 110-kV-Leitung herangeführt wird. Welche Stromstärke fließt in der Leitung?',
    value: 100,
    unit: 'A',
    solution: '100 A',
    explanation: 'Aus P = U · I folgt I = P / U = 11 000 000 W / 110 000 V = 100 A.',
    fachwissen: FW_TR.hoch,
  }),
  val({
    key: 'tr-verlustleistung-leitung',
    q: 'Eine 110-kV-Leitung hat den Widerstand 10 Ω und führt die Stromstärke 100 A. Wie groß ist die Verlustleistung, die in der Leitung als Wärme entsteht? Gib sie in kW an.',
    value: 100,
    unit: 'kW',
    solution: '100 kW',
    explanation:
      'P_V = R · I² = 10 Ω · (100 A)² = 10 Ω · 10 000 A² = 100 000 W = 100 kW. Das sind etwa 0,9 % der übertragenen 11 MW.',
    fachwissen: FW_TR.hoch,
  }),
  val({
    key: 'tr-verlust-zehnfache-spannung',
    q: 'Dieselbe Leistung wird einmal bei 11 kV und einmal bei 110 kV über dieselbe Leitung übertragen. Auf wie viel Prozent der Verlustleistung bei 11 kV sinkt die Verlustleistung bei 110 kV?',
    value: 1,
    unit: '%',
    solution: '1 %',
    explanation:
      'Bei zehnfacher Spannung ist die Stromstärke nur ein Zehntel (P = U · I). Die Verlustleistung P_V = R · I² sinkt dann auf (1/10)² = 1/100, also auf 1 %.',
    fachwissen: FW_TR.hoch,
  }),
  mc({
    key: 'tr-warum-hochspannung',
    q: 'Warum werden elektrische Leistungen über weite Strecken mit Hochspannung übertragen?',
    correct:
      'Bei hoher Spannung genügt für dieselbe Leistung eine kleine Stromstärke, und damit sind die Wärmeverluste in den Leitungen gering.',
    wrong: [
      'Bei hoher Spannung fließt der Strom schneller, sodass er früher beim Verbraucher ankommt.',
      'Hochspannung erzeugt zusätzliche Energie, die die Leitungsverluste ausgleicht.',
      'Bei hoher Spannung ist der Widerstand der Leitung kleiner, weil sie dünner sein darf.',
    ],
    explanation:
      'Die Leistung P = U · I bleibt gleich, wenn die Spannung steigt und die Stromstärke sinkt. Die Verluste P_V = R · I² nehmen mit dem Quadrat der Stromstärke ab. Der Widerstand der Leitung bleibt gleich.',
    fachwissen: FW_TR.hoch,
  }),
  mc({
    key: 'tr-gleichspannung',
    q: 'Ein Transformator wird an eine 12-V-Batterie angeschlossen. Nach dem Einschalten liegt am Ausgang keine dauerhafte Spannung an. Warum?',
    correct:
      'Nur ein sich änderndes Magnetfeld induziert in der Sekundärspule eine Spannung, ein Gleichstrom erzeugt aber ein gleichbleibendes Magnetfeld.',
    wrong: [
      'Gleichstrom fließt nicht durch die Primärspule, weil Spulen Gleichstrom sperren.',
      'Eine Batterie liefert zu wenig Leistung, um den Eisenkern überhaupt zu magnetisieren.',
      'Die Sekundärspule kann nur Wechselstrom aufnehmen, weil sie dünner gewickelt ist.',
    ],
    explanation:
      'Der Gleichstrom fließt durch die Primärspule (begrenzt nur durch ihren Widerstand), erzeugt aber nur ein konstantes Feld. Induziert wird nur beim Einschalten kurz eine Spannung, danach nicht mehr.',
    fachwissen: FW_TR.wechselfeld,
  }),
  pairs({
    key: 'tr-zuordnung-uebersetzung',
    q: 'Ordne jedem Transformator das passende Windungsverhältnis zu.',
    pairs: [
      ['Steckernetzteil für ein Smartphone (230 V auf 5 V)', 'Primärspule hat 46-mal so viele Windungen wie die Sekundärspule'],
      ['Ortsnetztransformator (20 kV auf 400 V)', 'Primärspule hat 50-mal so viele Windungen wie die Sekundärspule'],
      ['Maschinentransformator am Kraftwerk (20 kV auf 380 kV)', 'Sekundärspule hat 19-mal so viele Windungen wie die Primärspule'],
      ['Trenntransformator (230 V auf 230 V)', 'Beide Spulen haben gleich viele Windungen'],
    ],
    extra: 'Primärspule hat 5-mal so viele Windungen wie die Sekundärspule',
    explanation:
      'Das Windungsverhältnis entspricht dem Spannungsverhältnis: 230 V / 5 V = 46, 20 000 V / 400 V = 50, 380 kV / 20 kV = 19 und 230 V / 230 V = 1.',
    fachwissen: FW_TR.anwend,
  }),
  multi({
    key: 'tr-aussagen-ideal',
    q: 'Welche Aussagen gelten für einen idealen (verlustfreien) Transformator?',
    correct: [
      'Das Verhältnis der Spannungen entspricht dem Verhältnis der Windungszahlen.',
      'Die Leistung auf der Sekundärseite ist so groß wie die Leistung auf der Primärseite.',
      'Bei hoher Sekundärspannung ist die Sekundärstromstärke klein.',
    ],
    wrong: [
      'Beim Hochtransformieren der Spannung steigt auch die Leistung.',
      'Der Transformator verändert die Frequenz der Wechselspannung.',
      'Ein Transformator arbeitet an Gleichspannung genauso gut wie an Wechselspannung.',
    ],
    explanation:
      'Beim idealen Transformator bleibt die Leistung erhalten (U · I gleich auf beiden Seiten), deshalb gehört zu hoher Spannung eine kleine Stromstärke. Die Frequenz bleibt unverändert, und ohne sich änderndes Feld gibt es keine Induktion.',
    fachwissen: FW_TR.ideal,
  }),
  cause({
    key: 'tr-aenderung-u2',
    q: 'Bei einem Transformator wird eine Größe geändert, alle anderen bleiben gleich. Ordne jeder Änderung die Folge für die Sekundärspannung U₂ zu.',
    pairs: [
      ['Die Windungszahl N₁ wird verdoppelt', 'U₂ sinkt auf die Hälfte'],
      ['Die Windungszahl N₂ wird verdoppelt', 'U₂ steigt auf das Doppelte'],
      ['N₁ und N₂ werden beide verdoppelt', 'U₂ bleibt gleich'],
      ['U₁ und N₂ werden beide verdoppelt', 'U₂ steigt auf das Vierfache'],
    ],
    extra: 'U₂ wird null',
    leftTitle: 'Änderung',
    rightTitle: 'Folge für U₂',
    explanation:
      'Aus U₂ = U₁ · N₂ / N₁ folgt: Doppeltes N₁ halbiert U₂, doppeltes N₂ verdoppelt U₂. Verdoppeln sich N₁ und N₂ zusammen, kürzt sich der Faktor heraus. Verdoppeln sich U₁ und N₂, wirken zwei Faktoren 2 zusammen: 2 · 2 = 4.',
    fachwissen: FW_TR.aenderung,
  }),
  val({
    key: 'tr-wirkungsgrad-reell',
    q: 'Ein Transformator nimmt die Leistung 50 kW auf und gibt 49,5 kW ab. Berechne seinen Wirkungsgrad.',
    value: 99,
    unit: '%',
    solution: '99 %',
    explanation:
      'η = P_ab / P_auf = 49,5 kW / 50 kW = 0,99 = 99 %. Die fehlenden 0,5 kW erwärmen Wicklungen und Eisenkern.',
    fachwissen: FW_TR.verlust,
  }),
)

// ─── 5) Kernenergie und Kernspaltung ─────────────────────────────────────────

const FW_KE = {
  spaltung: fw(
    'Uran-235 ist ein schwerer Atomkern, der unter bestimmten Bedingungen gespalten werden kann. Kernkraftwerke nutzen die dabei frei werdende Energie zur Wärmeerzeugung.',
    'Kernspaltung',
    'Kernspaltung',
  ),
  kette: fw(
    'Bei jeder Kernspaltung werden Neutronen frei, die auf andere Atomkerne treffen können. Im Reaktor muss die Zahl der Spaltungen pro Zeit gleich bleiben, wenn die Leistung konstant sein soll.',
    'Kettenreaktion',
    'Kettenreaktion',
  ),
  bauteile: fw(
    'Ein Kernreaktor enthält Brennstäbe, einen Moderator, Regelstäbe und ein Kühlmittel. Jedes dieser Bauteile hat im Reaktor eine eigene Aufgabe. Neutronen spielen dabei die zentrale Rolle.',
    'Kernreaktor',
    'Kernreaktor',
  ),
  moderator: fw(
    'Die bei der Spaltung frei werdenden Neutronen sind zunächst sehr schnell. Schnelle und langsame Neutronen verhalten sich bei Stößen mit Atomkernen unterschiedlich. Als Moderator dienen zum Beispiel Wasser oder Graphit.',
    'Moderator (Physik)',
    'Moderator_(Physik)',
  ),
  druckwasser: fw(
    'Im Druckwasserreaktor gibt es zwei getrennte Wasserkreisläufe, den Primär- und den Sekundärkreislauf. Beide sind über den Dampferzeuger miteinander verbunden. Das Wasser des Primärkreislaufs steht unter hohem Druck und bleibt dadurch flüssig.',
    'Druckwasserreaktor',
    'Druckwasserreaktor',
  ),
  energie: fw(
    'Bei der vollständigen Spaltung von 1 g Uran-235 werden etwa 80 GJ Energie frei. Die frei werdende Energie je Kilogramm Brennstoff lässt sich vergleichen, indem man dieselbe Energiemenge mit den jeweiligen Heizwerten bzw. Energiegehalten ausdrückt. Es gilt 1 GJ = 1 000 MJ.',
    'Kernspaltung',
    'Kernspaltung',
  ),
  abfall: fw(
    'Bei der Kernspaltung entstehen Spaltprodukte. Radioaktive Stoffe senden Strahlung aus, die Lebewesen schädigen kann. Für den Umgang mit radioaktiven Abfällen gibt es deshalb Vorschriften zu Abschirmung und Lagerung.',
    'Radioaktiver Abfall',
    'Radioaktiver_Abfall',
  ),
  huelle: fw(
    'Ein Kernkraftwerk besitzt mehrere ineinandergreifende Sicherheitseinrichtungen. Dazu gehören der Reaktordruckbehälter und der Sicherheitsbehälter aus Stahl und Beton.',
    'Kernkraftwerk',
    'Kernkraftwerk',
  ),
  anreicherung: fw(
    'Natururan besteht zu etwa 99,3 % aus Uran-238 und nur zu etwa 0,7 % aus dem spaltbaren Uran-235. Für Brennstäbe wird der Anteil von Uran-235 durch Anreicherung erhöht. Den Massenanteil berechnet man aus Gesamtmasse mal Prozentsatz.',
    'Uran-Anreicherung',
    'Uran-Anreicherung',
  ),
  generationen: fw(
    'In einer ungeregelten Kettenreaktion löst jede Spaltung im Mittel eine bestimmte Zahl neuer Spaltungen aus. Man zählt die Spaltungen Generation für Generation: In der ersten Generation findet eine Spaltung statt, die nächste Generation entsteht aus den Neutronen der vorigen.',
    'Kettenreaktion',
    'Kettenreaktion',
  ),
  neutronen: fw(
    'Bei jeder Spaltung eines Uran-235-Kerns werden im Mittel mehr als zwei Neutronen frei. Neutronen können von Brennstoff, Regelstäben, Kühlmittel und Bauteilen des Reaktors eingefangen werden oder den Reaktorkern verlassen.',
    'Kernreaktor',
    'Kernreaktor',
  ),
  regeln: fw(
    'Die Leistung eines Reaktors hängt davon ab, wie viele Spaltungen pro Sekunde stattfinden. Dafür ist die Zahl der Neutronen entscheidend, die im Reaktorkern weitere Uran-235-Kerne treffen.',
    'Kernreaktor',
    'Kernreaktor',
  ),
  leistung: fw(
    'Aus der thermischen Leistung P_th ergibt sich die Wärme in der Zeit t als E = P_th · t, zum Beispiel 1 MW · 1 s = 1 MJ. Teilt man diese Energie durch die Energie je Gramm Uran-235 (etwa 80 GJ), erhält man die gespaltene Masse. Es gilt 1 g = 1 000 mg.',
    'Kernkraftwerk',
    'Kernkraftwerk',
  ),
} as const

const kernenergie: Topic['generate'] = mixedVariants(
  mc({
    key: 'ke-spaltung-vorgang',
    q: 'Was geschieht bei der Spaltung eines Uran-235-Kerns im Kernreaktor?',
    correct:
      'Der Kern nimmt ein Neutron auf und zerfällt in zwei mittelschwere Kerne; dabei werden weitere Neutronen und Energie frei.',
    wrong: [
      'Zwei leichte Kerne verschmelzen zu einem schwereren Kern.',
      'Der Kern verliert seine Elektronen und wird zu einem positiv geladenen Ion.',
      'Der Kern wird durch hohe Temperatur ohne jedes Neutron in einzelne Protonen und Neutronen zerlegt.',
    ],
    explanation:
      'Spaltung bedeutet, dass ein schwerer Kern in zwei mittelschwere Kerne zerfällt, nachdem er ein Neutron eingefangen hat. Das Verschmelzen leichter Kerne wäre eine Kernfusion, und das Ionisieren betrifft nur die Atomhülle.',
    fachwissen: FW_KE.spaltung,
  }),
  pairs({
    key: 'ke-zuordnung-reaktorbauteile',
    q: 'Ordne jedem Bauteil eines Kernreaktors seine Aufgabe zu.',
    pairs: [
      ['Brennstäbe', 'enthalten das spaltbare Uran'],
      ['Moderator', 'bremst die Neutronen ab'],
      ['Regelstäbe', 'fangen Neutronen ein und regeln so die Leistung'],
      ['Kühlmittel', 'führt die Wärme aus dem Reaktorkern ab'],
    ],
    extra: 'wandelt die Wärme unmittelbar in elektrische Energie um',
    explanation:
      'Die Brennstäbe liefern die Spaltungen, der Moderator macht die Neutronen langsam, die Regelstäbe steuern über die Zahl der Neutronen die Leistung, und das Kühlmittel transportiert die Wärme zum Dampferzeuger. Die Umwandlung in Strom leistet erst der Generator.',
    fachwissen: FW_KE.bauteile,
  }),
  sort({
    key: 'ke-kette-druckwasser',
    q: 'Ordne die Vorgänge in einem Kernkraftwerk mit Druckwasserreaktor in der Reihenfolge, in der die Energie weitergegeben wird.',
    labels: [
      'Kernspaltung im Reaktorkern erzeugt Wärme',
      'Wasser im Primärkreislauf nimmt die Wärme auf',
      'Der Dampferzeuger verdampft Wasser im Sekundärkreislauf',
      'Der Dampf treibt die Turbine an',
      'Der Generator erzeugt elektrische Energie',
    ],
    explanation:
      'Die Wärme der Spaltung wandert vom Primärkreislauf über den Dampferzeuger in den Sekundärkreislauf. Der Dampf dreht die Turbine, die den Generator antreibt.',
    fachwissen: FW_KE.druckwasser,
  }),
  mc({
    key: 'ke-kettenreaktion-begriff',
    q: 'Warum spricht man bei der Kernspaltung von einer Kettenreaktion?',
    correct:
      'Bei jeder Spaltung entstehen Neutronen, die weitere Kerne spalten können, sodass sich der Vorgang selbst fortsetzt.',
    wrong: [
      'Die Spaltprodukte bilden eine Kette aus aneinanderhängenden Atomen.',
      'Die Urankerne in den Brennstäben sind in langen Ketten angeordnet.',
      'Die Spaltung läuft nur, wenn man sie immer wieder von außen neu anstößt.',
    ],
    explanation:
      'Jede Spaltung setzt zwei bis drei Neutronen frei. Treffen sie auf weitere Urankerne, spalten diese ebenfalls: Die Reaktion erhält sich selbst, ohne dass man von außen eingreifen muss.',
    fachwissen: FW_KE.kette,
  }),
  cause({
    key: 'ke-regelung-wirkung',
    q: 'Im Betrieb eines Kernreaktors wird die Leistung über die Zahl der Neutronen geregelt, die weitere Spaltungen auslösen. Ordne jedem Eingriff die Wirkung zu.',
    pairs: [
      ['Die Regelstäbe werden tiefer in den Reaktorkern geschoben', 'Weniger Neutronen lösen Spaltungen aus, die Leistung sinkt'],
      ['Die Regelstäbe werden ein Stück herausgezogen', 'Mehr Neutronen lösen Spaltungen aus, die Leistung steigt'],
      ['Alle Regelstäbe werden vollständig in den Kern eingefahren', 'Die Kettenreaktion bricht ab'],
      ['Die Kühlmittelpumpen fördern mehr Wasser durch den Kern', 'Mehr Wärme wird aus dem Kern abgeführt'],
    ],
    extra: 'Die Neutronen werden zusätzlich beschleunigt',
    leftTitle: 'Eingriff',
    rightTitle: 'Wirkung',
    explanation:
      'Regelstäbe bestehen aus Stoffen wie Bor, die Neutronen einfangen. Je tiefer sie im Kern stecken, desto weniger Neutronen lösen Spaltungen aus. Das Kühlmittel transportiert die Wärme ab, es ändert die Zahl der Spaltungen nicht unmittelbar.',
    fachwissen: FW_KE.regeln,
  }),
  multi({
    key: 'ke-abfall-aussagen',
    q: 'Welche Aussagen zu den radioaktiven Abfällen aus Kernkraftwerken sind richtig?',
    correct: [
      'Die Spaltprodukte sind überwiegend radioaktiv.',
      'Hochradioaktive Abfälle müssen über sehr lange Zeit sicher von der Umwelt abgeschirmt werden.',
      'Die Aktivität einer radioaktiven Probe nimmt mit der Zeit ab.',
    ],
    wrong: [
      'Radioaktive Abfälle verlieren ihre Strahlung, wenn man sie verbrennt.',
      'Nach einem Jahr Lagerung strahlt jeder Abfall nicht mehr.',
      'Die Strahlung der Abfälle lässt sich durch Abkühlen abstellen.',
    ],
    explanation:
      'Die Radioaktivität liegt im Atomkern und wird durch Verbrennen, Kühlen oder Lagern nicht beeinflusst. Sie nimmt nur durch den Zerfall der Kerne ab, bei manchen Stoffen über Jahrtausende.',
    fachwissen: FW_KE.abfall,
  }),
  val({
    key: 'ke-kohle-vergleich',
    q: 'Bei der vollständigen Spaltung von 1 g Uran-235 werden etwa 80 GJ Energie frei. Steinkohle liefert beim Verbrennen etwa 30 MJ pro Kilogramm. Wie viele Tonnen Steinkohle liefern dieselbe Energie wie 1 g Uran-235?',
    value: 2.7,
    unit: 't',
    eps: 0.05,
    solution: 'etwa 2,7 t',
    explanation:
      '80 GJ = 80 000 MJ. Mit 30 MJ pro Kilogramm sind dafür 80 000 MJ / 30 MJ/kg ≈ 2 667 kg ≈ 2,7 t Steinkohle nötig.',
    fachwissen: FW_KE.energie,
  }),
  val({
    key: 'ke-anreicherung-masse',
    q: 'Natururan enthält nur etwa 0,7 % spaltbares Uran-235. Für Brennstäbe wird der Anteil auf 4 % angereichert. Wie viele Tonnen Uran-235 sind in 100 t angereichertem Uran enthalten?',
    value: 4,
    unit: 't',
    solution: '4 t',
    explanation: 'Der Massenanteil von 4 % ergibt 0,04 · 100 t = 4 t Uran-235. Der Rest ist überwiegend Uran-238.',
    fachwissen: FW_KE.anreicherung,
  }),
  val({
    key: 'ke-sekundenverbrauch-uran',
    q: 'Ein Kernreaktor erzeugt die thermische Leistung 4 000 MW. Bei der Spaltung von 1 g Uran-235 werden etwa 80 GJ frei. Wie viel Uran-235 wird dabei in jeder Sekunde gespalten? Gib die Masse in mg an.',
    value: 50,
    unit: 'mg',
    solution: '50 mg',
    explanation:
      'In einer Sekunde entsteht die Wärme E = 4 000 MW · 1 s = 4 000 MJ. 80 GJ sind 80 000 MJ je Gramm. Also werden 4 000 / 80 000 g = 0,05 g gespalten, das sind 50 mg.',
    fachwissen: FW_KE.leistung,
  }),
  val({
    key: 'ke-generationen-ungeregelt',
    q: 'In einer ungeregelten Kettenreaktion löst jede Spaltung genau zwei weitere Spaltungen aus. In der ersten Generation findet eine einzige Spaltung statt. Wie viele Spaltungen finden in der vierten Generation statt?',
    value: 8,
    unit: '',
    solution: '8 Spaltungen',
    explanation:
      'Erste Generation: 1 Spaltung. Zweite: 2 · 1 = 2. Dritte: 2 · 2 = 4. Vierte: 2 · 4 = 8 Spaltungen. Die Zahl verdoppelt sich in jeder Generation, im Reaktor wird das durch Regelstäbe verhindert.',
    fachwissen: FW_KE.generationen,
  }),
  mc({
    key: 'ke-moderator-zweck',
    q: 'Warum werden die bei der Spaltung entstehenden schnellen Neutronen im Reaktor durch einen Moderator abgebremst?',
    correct: 'Langsame Neutronen werden von Uran-235-Kernen viel leichter eingefangen und lösen dann Spaltungen aus.',
    wrong: [
      'Schnelle Neutronen sind radioaktiv und würden die Brennstäbe zerstören.',
      'Abgebremste Neutronen erzeugen beim Aufprall zusätzliche Wärme.',
      'Langsame Neutronen werden von den Regelstäben nicht eingefangen.',
    ],
    explanation:
      'Die Wahrscheinlichkeit, dass ein Uran-235-Kern ein Neutron einfängt und spaltet, ist bei langsamen Neutronen viel größer. Deshalb bremst der Moderator sie durch Stöße ab.',
    fachwissen: FW_KE.moderator,
  }),
  mc({
    key: 'ke-energie-unterschied-verbrennung',
    q: 'Aus 1 kg Uran lässt sich viel mehr Energie gewinnen als aus 1 kg Steinkohle. Was ist der Grund?',
    correct:
      'Bei der Kernspaltung werden Atomkerne umgebaut, beim Verbrennen nur chemische Bindungen zwischen den Atomen gelöst und neu geknüpft.',
    wrong: [
      'Uran verbrennt bei einer viel höheren Temperatur als Kohle.',
      'Im Kernreaktor wird die Energie mit einem viel besseren Wirkungsgrad genutzt.',
      'Uran ist sehr viel schwerer, deshalb steckt in 1 kg mehr Lageenergie.',
    ],
    explanation:
      'Kernprozesse setzen je Atom viel mehr Energie frei als chemische Reaktionen, weil die Kräfte im Atomkern viel größer sind als die zwischen den Atomhüllen. Der Wirkungsgrad der Stromerzeugung ist in beiden Kraftwerken ähnlich.',
    fachwissen: FW_KE.energie,
  }),
  mc({
    key: 'ke-sicherheitsbehaelter',
    q: 'Welche Aufgabe hat der Sicherheitsbehälter aus Stahl und Beton, der den Reaktor umgibt?',
    correct: 'Er schirmt die Strahlung ab und hält radioaktive Stoffe im Fall einer Störung zurück.',
    wrong: [
      'Er kühlt den Reaktorkern, indem er Wärme an die Luft abgibt.',
      'Er bremst die Neutronen im Reaktorkern ab.',
      'Er treibt mit dem Dampf die Turbine an.',
    ],
    explanation:
      'Der Behälter ist eine Barriere zwischen Reaktor und Umwelt. Die Kühlung übernimmt das Kühlmittel, das Abbremsen der Moderator, und die Turbine wird vom Dampf aus dem Sekundärkreislauf angetrieben.',
    fachwissen: FW_KE.huelle,
  }),
  val({
    key: 'ke-neutronenbilanz-normalbetrieb',
    q: 'Ein Kernreaktor liefert im Normalbetrieb eine gleichbleibende Leistung. Dazu muss im Mittel genau eines der bei einer Spaltung frei werdenden Neutronen eine neue Spaltung auslösen. Pro Spaltung entstehen im Mittel 2,5 Neutronen. Wie viele dieser Neutronen lösen im Mittel keine neue Spaltung aus?',
    value: 1.5,
    unit: 'Neutronen',
    solution: '1,5 Neutronen',
    explanation:
      '2,5 Neutronen entstehen, 1 Neutron löst eine neue Spaltung aus. Die übrigen 2,5 − 1 = 1,5 Neutronen werden von Regelstäben, Kühlmittel und Bauteilen eingefangen oder verlassen den Kern.',
    fachwissen: FW_KE.neutronen,
  }),
)

// ─── 6) Energieverteilung ────────────────────────────────────────────────────

const FW_NZ = {
  ebenen: fw(
    'Das Stromnetz ist in Spannungsebenen gegliedert, die man Höchstspannungs-, Hochspannungs-, Mittelspannungs- und Niederspannungsnetz nennt. Transformatoren in Umspannwerken und Ortsnetzstationen verbinden diese Ebenen.',
    'Stromnetz',
    'Stromnetz',
  ),
  kette: fw(
    'Zwischen dem Kraftwerksgenerator und der Steckdose im Haus liegen mehrere Leitungsabschnitte und Transformatorstationen. Sie verbinden Netzebenen unterschiedlicher Spannung.',
    'Stromnetz',
    'Stromnetz',
  ),
  frequenz: fw(
    'Im europäischen Verbundnetz beträgt die Netzfrequenz 50 Hz. Alle angeschlossenen Generatoren laufen im Takt dieser Frequenz, sie weicht im Betrieb nur geringfügig davon ab.',
    'Netzfrequenz',
    'Netzfrequenz',
  ),
  verbund: fw(
    'Im Verbundnetz sind die Stromnetze und Kraftwerke vieler Länder miteinander verbunden. Alle angeschlossenen Teilnehmer arbeiten mit derselben Wechselspannung und derselben Netzfrequenz.',
    'Verbundnetz',
    'Verbundnetz',
  ),
  regel: fw(
    'Strom lässt sich im Netz kaum speichern. Es gibt Kraftwerke und Speicher, die ihre Leistung unterschiedlich schnell ändern oder Energie zwischenspeichern können.',
    'Regelleistung (Stromnetz)',
    'Regelleistung_(Stromnetz)',
  ),
  verluste: fw(
    'Beim Transport und Verteilen gehen einige Prozent der Energie als Wärme in Leitungen und Transformatoren verloren. Der Netzwirkungsgrad ist das Verhältnis aus abgegebener und eingespeister Energie.',
  ),
  haushalt: fw(
    'Im Haushaltsnetz liegt zwischen Außenleiter und Neutralleiter die Spannung 230 V. Die elektrische Leistung eines Geräts ist P = U · I. Ein Leitungsschutzschalter unterbricht den Stromkreis, wenn die Stromstärke den Nennwert (häufig 16 A) überschreitet, und schützt so die Leitungen vor Überhitzung.',
    'Leitungsschutzschalter',
    'Leitungsschutzschalter',
  ),
  niederspannung: fw(
    'Aus P = U · I folgt I = P / U. Es gilt 1 kW = 1 000 W.',
    'Stromnetz',
    'Stromnetz',
  ),
  freileitung: fw(
    'Eine Hochspannungsfreileitung besteht aus Masten, Leiterseilen und Isolatoren. Über den Leitern verläuft häufig ein weiteres Seil, das Erdseil. Als Alternative zu Freileitungen gibt es Erdkabel.',
    'Freileitung',
    'Freileitung',
  ),
  dezentral: fw(
    'Früher speisten wenige Großkraftwerke in die oberen Netzebenen ein. Heute gibt es zusätzlich viele kleine Erzeugungsanlagen, die an Mittel- und Niederspannungsnetze angeschlossen sind.',
    'Stromnetz',
    'Stromnetz',
  ),
  umspann: fw(
    'Ein Umspannwerk ist eine Anlage im Stromnetz mit Transformatoren, Schaltern und Schutzeinrichtungen. Es steht an der Stelle, an der zwei Netzebenen zusammentreffen.',
    'Umspannwerk',
    'Umspannwerk',
  ),
  spitze: fw(
    'Der Leistungsbedarf einer Region schwankt im Tagesverlauf. Die Kraftwerke müssen zusammen mindestens die höchste Last (Spitzenlast) abdecken. Die Anzahl benötigter Blöcke ergibt sich aus Spitzenlast geteilt durch die Leistung eines Blocks, aufgerundet.',
    'Spitzenlast',
    'Spitzenlast',
  ),
} as const

const netz: Topic['generate'] = mixedVariants(
  sort({
    key: 'nz-sortieren-weg-strom',
    q: 'Ordne die Stationen, die der Strom vom Kraftwerk bis zur Steckdose durchläuft, in der richtigen Reihenfolge.',
    labels: [
      'Generator im Kraftwerk (etwa 20 kV)',
      'Maschinentransformator (auf 380 kV)',
      'Überlandleitung im Höchstspannungsnetz',
      'Umspannwerk (auf 110 kV und weiter auf 20 kV)',
      'Ortsnetzstation (auf 400 V)',
      'Hausanschluss (230 V an der Steckdose)',
    ],
    explanation:
      'Die Spannung wird zuerst hochtransformiert, damit der Strom mit kleinen Verlusten weit fließen kann, und dann in mehreren Stufen bis auf 230 V herabgesetzt.',
    fachwissen: FW_NZ.kette,
  }),
  pairs({
    key: 'nz-zuordnung-spannungsebenen',
    q: 'Ordne jeder Spannungsebene die übliche Spannung im deutschen Stromnetz zu.',
    pairs: [
      ['Höchstspannung (Übertragungsnetz)', '220 kV und 380 kV'],
      ['Hochspannung (regionale Verteilung)', '110 kV'],
      ['Mittelspannung (Städte, Industriebetriebe)', '10 kV bis 30 kV'],
      ['Niederspannung (Haushalte)', '230 V und 400 V'],
    ],
    extra: 'etwa 5 V',
    explanation:
      'Je weiter der Strom vom Kraftwerk zum Haushalt kommt, desto niedriger wird die Spannung: Höchstspannung für weite Strecken, danach Hoch-, Mittel- und zuletzt Niederspannung.',
    fachwissen: FW_NZ.ebenen,
  }),
  val({
    key: 'nz-leitungsschutz-leistung',
    q: 'In einem Haushaltsstromkreis ist ein Leitungsschutzschalter für höchstens 16 A eingebaut. An der Steckdose liegen 230 V an. Welche elektrische Leistung dürfen die angeschlossenen Geräte zusammen höchstens aufnehmen, ohne dass der Schalter auslöst?',
    value: 3680,
    unit: 'W',
    solution: '3 680 W',
    explanation: 'P = U · I = 230 V · 16 A = 3 680 W.',
    fachwissen: FW_NZ.haushalt,
  }),
  val({
    key: 'nz-netzverluste-region',
    q: 'Ein Kraftwerksverbund speist an einem Tag 800 MWh in ein regionales Netz ein. Beim Transport und Verteilen gehen 4,5 % der Energie als Wärme verloren. Wie viel Energie kommt bei den Verbrauchern an?',
    value: 764,
    unit: 'MWh',
    solution: '764 MWh',
    explanation:
      'Verlust: 0,045 · 800 MWh = 36 MWh. Bei den Verbrauchern kommen 800 MWh − 36 MWh = 764 MWh an. Das entspricht dem Netzwirkungsgrad 95,5 %.',
    fachwissen: FW_NZ.verluste,
  }),
  val({
    key: 'nz-ortsnetz-strom-400v',
    q: 'Eine Ortsnetzstation gibt an die Haushalte der Umgebung die Leistung 200 kW bei der Spannung 400 V ab. Welche Stromstärke fließt dabei insgesamt in den Kabeln?',
    value: 500,
    unit: 'A',
    solution: '500 A',
    explanation:
      'I = P / U = 200 000 W / 400 V = 500 A. Bei 20 kV wären für dieselbe Leistung nur 10 A nötig, deshalb nutzt man Niederspannung nur auf kurzen Strecken.',
    fachwissen: FW_NZ.niederspannung,
  }),
  val({
    key: 'nz-spitzenlast-bloecke',
    q: 'Eine Region braucht zur Spitzenlast die Leistung 2,1 GW. Ein Kraftwerksblock liefert 700 MW. Wie viele solcher Blöcke werden mindestens benötigt?',
    value: 3,
    unit: 'Blöcke',
    solution: '3 Blöcke',
    explanation: '2,1 GW = 2 100 MW. Geteilt durch 700 MW je Block sind das genau 3 Blöcke.',
    fachwissen: FW_NZ.spitze,
  }),
  mc({
    key: 'nz-frequenz-unter-50',
    q: 'Die Frequenz im europäischen Verbundnetz sinkt kurzzeitig leicht unter 50 Hz. Was zeigt das an?',
    correct: 'Es wird im Moment mehr elektrische Leistung verbraucht als erzeugt.',
    wrong: [
      'Es wird im Moment mehr elektrische Leistung erzeugt als verbraucht.',
      'Die Spannung der Höchstspannungsleitungen ist zu hoch.',
      'Die Transformatoren in den Umspannwerken sind überhitzt.',
    ],
    explanation:
      'Ist der Verbrauch größer als die Erzeugung, werden die Generatoren etwas abgebremst und die Frequenz sinkt. Bei einem Überschuss der Erzeugung dreht es sich um, die Frequenz steigt.',
    fachwissen: FW_NZ.frequenz,
  }),
  mc({
    key: 'nz-verbundnetz-zweck',
    q: 'Warum werden die Stromnetze vieler Länder zu einem Verbundnetz zusammengeschaltet?',
    correct:
      'Fällt ein Kraftwerk aus, können andere einspringen, und Erzeugung und Verbrauch lassen sich über große Gebiete ausgleichen.',
    wrong: [
      'Damit der Strom in allen Ländern dieselbe Gleichspannung hat.',
      'Damit die Leitungsverluste im Netz ganz verschwinden.',
      'Damit jedes Land nur noch genau so viel Strom verbraucht, wie es selbst erzeugt.',
    ],
    explanation:
      'Der Verbund erhöht die Versorgungssicherheit. Verluste bleiben bestehen, und das Netz arbeitet mit Wechselspannung der gemeinsamen Frequenz 50 Hz.',
    fachwissen: FW_NZ.verbund,
  }),
  multi({
    key: 'nz-freileitung-aussagen',
    q: 'Welche Aussagen zu Hochspannungsfreileitungen sind richtig?',
    correct: [
      'Die Leiterseile sind nicht umhüllt, die Luft zwischen ihnen isoliert.',
      'Isolatoren an den Masten verhindern, dass Strom über den Mast zur Erde fließt.',
      'Das oberste Seil führt keinen Betriebsstrom, sondern leitet Blitze ab.',
    ],
    wrong: [
      'Alle Seile sind mit einer dicken Gummischicht umgeben, damit kein Strom in die Luft entweicht.',
      'Der Betriebsstrom fließt durch die Stahlmasten zur Erde.',
      'Die Seile hängen durch, weil Hochspannung sie schwerer macht.',
    ],
    explanation:
      'Freileitungen sind blank, weil die Luft bei ausreichendem Abstand isoliert. Die Isolatoren halten die Seile vom Mast fern, und das Erdseil schützt vor Blitzen. Das Durchhängen kommt vom Gewicht der Seile.',
    fachwissen: FW_NZ.freileitung,
  }),
  cause({
    key: 'nz-regelung-situation',
    q: 'Erzeugung und Verbrauch im Netz müssen ständig im Gleichgewicht stehen. Ordne jeder Situation die passende Reaktion zu.',
    pairs: [
      ['Ein Kraftwerk fällt aus, die Frequenz sinkt unter 50 Hz', 'Reserveleistung wird zugeschaltet'],
      ['Es wird viel erzeugt und wenig verbraucht, die Frequenz steigt über 50 Hz', 'Kraftwerke drosseln ihre Leistung'],
      ['Nachts ist der Bedarf gering und es gibt Stromüberschuss', 'Pumpspeicherwerke pumpen Wasser ins Oberbecken'],
      ['Am frühen Abend steigt der Bedarf stark an', 'Speicherwerke lassen Wasser durch die Turbinen laufen'],
    ],
    extra: 'Die Leitungen werden vorübergehend abgeschaltet',
    leftTitle: 'Situation im Netz',
    rightTitle: 'Reaktion',
    explanation:
      'Bei zu wenig Erzeugung wird Leistung zugeschaltet, bei zu viel gedrosselt. Pumpspeicherwerke speichern den nächtlichen Überschuss als Lageenergie und geben ihn bei Bedarf wieder ab.',
    fachwissen: FW_NZ.regel,
  }),
  meter({
    key: 'nz-voltmeter-steckdose',
    q: 'An einer Haushaltssteckdose ist ein Voltmeter für Wechselspannung angeschlossen. Lies die Spannung ab.',
    instrument: 'voltmeter',
    mode: 'read',
    min: 0,
    max: 300,
    majorStep: 50,
    minorStep: 10,
    unit: 'V',
    value: 230,
    range: 'Messbereich 0 … 300 V',
    solution: '230 V',
    explanation:
      'Zwischen zwei Zahlenmarken (Abstand 50 V) liegen fünf Teilstriche, ein Teilstrich steht also für 10 V. Der Zeiger steht auf dem dritten Teilstrich hinter der 200: 230 V, der Spannung der Niederspannungsebene im Haushalt.',
    fachwissen: FW_NZ.haushalt,
  }),
  mc({
    key: 'nz-dezentrale-einspeisung',
    q: 'Immer mehr kleine Anlagen speisen Strom direkt in Mittel- und Niederspannungsnetze ein. Was ändert sich dadurch im Netz?',
    correct:
      'Strom kann zeitweise auch von den unteren Spannungsebenen nach oben fließen, nicht nur von den Großkraftwerken nach unten.',
    wrong: [
      'Die Netzfrequenz wird dadurch in jeder Ortschaft verschieden.',
      'Transformatoren zwischen den Spannungsebenen werden überflüssig.',
      'Die Haushalte erhalten statt Wechselspannung nun Gleichspannung.',
    ],
    explanation:
      'Die Netze waren ursprünglich für Stromfluss von oben nach unten gebaut. Mit vielen kleinen Einspeisern fließt der Strom auch umgekehrt, die Frequenz bleibt im ganzen Verbund 50 Hz, und die Transformatoren werden weiterhin gebraucht.',
    fachwissen: FW_NZ.dezentral,
  }),
  mc({
    key: 'nz-umspannwerk-aufgabe',
    q: 'Welche Aufgabe haben die Transformatoren in einem Umspannwerk?',
    correct: 'Sie verbinden Netzebenen mit unterschiedlicher Spannung, indem sie die Spannung herauf- oder heruntersetzen.',
    wrong: [
      'Sie wandeln die Wechselspannung des Netzes in Gleichspannung um.',
      'Sie speichern elektrische Energie für Zeiten mit hohem Bedarf.',
      'Sie erhöhen die Frequenz, damit der Strom schneller zu den Verbrauchern kommt.',
    ],
    explanation:
      'Transformatoren ändern nur die Spannung und die Stromstärke, nicht die Frequenz. Sie speichern keine Energie und wandeln nicht in Gleichspannung um.',
    fachwissen: FW_NZ.umspann,
  }),
)

// ─── 7) Erneuerbare Energien ─────────────────────────────────────────────────

const FW_ER = {
  einordnung: fw(
    'Eine Energiequelle heißt erneuerbar, wenn sie in menschlichen Zeiträumen ständig zur Verfügung steht oder sich laufend erneuert. Eine Energiequelle, die beim Nutzen verbraucht wird und nur in endlicher Menge vorhanden ist, heißt nicht erneuerbar.',
    'Erneuerbare Energien',
    'Erneuerbare_Energien',
  ),
  wasser: fw(
    'Ein Wasserkraftwerk wandelt Lageenergie des Wassers in elektrische Energie um. Die Leistung folgt aus P = η · (m / t) · g · h. Dabei ist m / t die Masse des Wassers, die pro Sekunde durch die Turbine fließt; 1 m³ Wasser hat die Masse 1 000 kg. Es gilt g ≈ 10 N/kg.',
    'Wasserkraftwerk',
    'Wasserkraftwerk',
  ),
  speicherEnergie: fw(
    'Die Energie eines Stausees folgt aus E = m · g · h mit der mittleren Fallhöhe h. Dabei ist 1 m³ Wasser 1 000 kg schwer, und es gilt g ≈ 10 N/kg. Zur Umrechnung gilt 1 MWh = 3 600 MJ. Von der Lageenergie wandeln Turbine und Generator nur den Anteil η in elektrische Energie um.',
    'Pumpspeicherkraftwerk',
    'Pumpspeicherkraftwerk',
  ),
  speicher: fw(
    'Ein Energiespeicher nimmt Energie auf und gibt sie später wieder ab. Pumpspeicherwerke arbeiten mit zwei Becken in unterschiedlicher Höhe, Akkus und Wasserstoffspeicher mit chemischen Stoffen.',
    'Energiespeicher',
    'Energiespeicher',
  ),
  biogas: fw(
    'Biogas entsteht, wenn Bakterien Pflanzenreste und Gülle unter Luftabschluss abbauen, und besteht vor allem aus Methan. Sein Energiegehalt liegt bei etwa 6 kWh je m³. In einem Blockheizkraftwerk wird das Gas verbrannt, etwa 35 % der Energie werden zu Strom, ein großer Teil der übrigen Energie dient als Heizwärme.',
    'Biogas',
    'Biogas',
  ),
  geothermie: fw(
    'Die Temperatur der Erde nimmt mit der Tiefe zu, in Mitteleuropa um etwa 3 K je 100 m. Aus tiefen Bohrungen kann heißes Wasser gefördert und zum Heizen oder in Kraftwerken genutzt werden. Die Wärme stammt aus dem heißen Erdinneren.',
    'Geothermie',
    'Geothermie',
  ),
  biomasse: fw(
    'Biomasse ist organisches Material wie Holz, Pflanzenreste und Gülle. Pflanzen bauen ihre Stoffe beim Wachsen durch Photosynthese auf. Fossile Brennstoffe wie Kohle und Erdgas sind dagegen vor Millionen von Jahren entstanden.',
    'Biomasse',
    'Biomasse',
  ),
  ursprung: fw(
    'Erneuerbare Energiequellen haben unterschiedliche physikalische Ursprünge. Die Energie kann aus Vorgängen in der Atmosphäre und im Wasserkreislauf, aus Lebewesen, aus dem Erdinneren oder aus der Anziehung zwischen Himmelskörpern stammen.',
    'Erneuerbare Energien',
    'Erneuerbare_Energien',
  ),
  regelbar: fw(
    'Es gibt Speicherkraftwerke, Laufwasserkraftwerke, Gezeitenkraftwerke und Geothermiekraftwerke. Sie unterscheiden sich darin, was ihre Leistung bestimmt und ob sie einen Vorrat besitzen.',
    'Wasserkraftwerk',
    'Wasserkraftwerk',
  ),
  haushalte: fw(
    'Ein Haushalt verbraucht in Deutschland im Mittel etwa 3 500 kWh elektrische Energie im Jahr. Die versorgbare Haushaltszahl ergibt sich aus der Jahresenergie des Kraftwerks geteilt durch diesen Wert. Es gilt 1 GWh = 1 000 000 kWh.',
    'Bedarf an elektrischer Energie',
    'Bedarf_an_elektrischer_Energie',
  ),
  thermo: fw(
    'Ein Flüssigkeitsthermometer zeigt die Temperatur an der Höhe der Flüssigkeitssäule. Bei der Skala liest man zuerst ab, wie viel Grad ein Teilstrich bedeutet. Geothermisch erhitztes Wasser hat je nach Bohrtiefe Temperaturen von etwa 40 °C bis über 150 °C.',
    'Geothermie',
    'Geothermie',
  ),
} as const

const erneuerbar: Topic['generate'] = mixedVariants(
  (rng) => ({
    ...classifySlotsTask(rng, {
      question: 'Ordne die Energiequellen den Kategorien erneuerbar und nicht erneuerbar zu.',
      slotLabels: ['erneuerbar', 'nicht erneuerbar'],
      itemLabels: ['Steinkohle', 'Erdgas', 'Uran', 'Wasserkraft', 'Biomasse', 'Erdwärme'],
      correctSlots: [1, 1, 1, 0, 0, 0],
      solution:
        'Steinkohle → nicht erneuerbar; Erdgas → nicht erneuerbar; Uran → nicht erneuerbar; Wasserkraft → erneuerbar; Biomasse → erneuerbar; Erdwärme → erneuerbar',
      explanation:
        'Kohle, Erdgas und Uran sind Vorräte, die beim Nutzen verbraucht werden. Wasserkraft, Biomasse und Erdwärme stehen ständig zur Verfügung oder wachsen nach.',
      fachwissen: FW_ER.einordnung,
      instruction: 'Ziehe jeden Begriff in die passende Kategorie.',
    }),
    dedupeKey: 'ph:k9n:er-klassifizieren-quellen',
  }),
  val({
    key: 'er-laufwasser-leistung',
    q: 'Ein Laufwasserkraftwerk nutzt einen Durchfluss von 50 m³ Wasser pro Sekunde bei 6 m Fallhöhe. Turbine und Generator haben zusammen den Wirkungsgrad 85 % (Dichte des Wassers 1 000 kg/m³, g ≈ 10 N/kg). Wie groß ist die elektrische Leistung des Kraftwerks?',
    value: 2.55,
    unit: 'MW',
    solution: '2,55 MW',
    explanation:
      'Pro Sekunde fließen 50 000 kg Wasser durch die Turbine. Die Lageleistung beträgt 50 000 kg/s · 10 N/kg · 6 m = 3 000 000 W = 3 MW. Mit dem Wirkungsgrad 0,85 ergibt das 2,55 MW.',
    fachwissen: FW_ER.wasser,
  }),
  val({
    key: 'er-stausee-energie',
    q: 'Ein kleiner Stausee fasst 36 000 m³ Wasser, das im Mittel 100 m tief durch die Turbinen eines Speicherkraftwerks fällt (Wirkungsgrad von Turbine und Generator 90 %, g ≈ 10 N/kg). Wie viel elektrische Energie kann dem Stausee entnommen werden? Gib sie in MWh an.',
    value: 9,
    unit: 'MWh',
    solution: '9 MWh',
    explanation:
      'Für 1 m³ (1 000 kg) gilt E = 1 000 kg · 10 N/kg · 100 m = 1 000 000 J = 1 MJ. Für 36 000 m³ sind das 36 000 MJ. Davon werden 90 % genutzt: 32 400 MJ. Wegen 1 MWh = 3 600 MJ sind das 32 400 / 3 600 = 9 MWh.',
    fachwissen: FW_ER.speicherEnergie,
  }),
  val({
    key: 'er-biogas-leistung',
    q: 'Eine Biogasanlage liefert 100 m³ Biogas pro Stunde. Jeder Kubikmeter enthält etwa 6 kWh Energie. Das Blockheizkraftwerk der Anlage wandelt 35 % davon in elektrische Energie um. Welche elektrische Leistung gibt die Anlage im Mittel ab?',
    value: 210,
    unit: 'kW',
    solution: '210 kW',
    explanation:
      'Die Gasenergie je Stunde beträgt 100 · 6 kWh = 600 kWh, also eine zugeführte Leistung von 600 kW. Elektrisch werden 0,35 · 600 kW = 210 kW abgegeben.',
    fachwissen: FW_ER.biogas,
  }),
  val({
    key: 'er-erdwaerme-temperatur',
    q: 'In Mitteleuropa steigt die Temperatur im Untergrund um etwa 3 K je 100 m Tiefe. An der Erdoberfläche herrschen 10 °C. Welche Temperatur ist in 3 000 m Tiefe zu erwarten?',
    value: 100,
    unit: '°C',
    solution: '100 °C',
    explanation:
      '3 000 m sind 30 Schritte zu je 100 m, die Temperatur steigt also um 30 · 3 K = 90 K. Zusammen mit der Oberflächentemperatur ergibt das 10 °C + 90 K = 100 °C.',
    fachwissen: FW_ER.geothermie,
  }),
  mc({
    key: 'er-pumpspeicher-einordnung',
    q: 'Ein Pumpspeicherwerk pumpt nachts Wasser in ein hoch gelegenes Becken und lässt es tagsüber wieder durch Turbinen strömen. Wie ist das Werk physikalisch einzuordnen?',
    correct:
      'Es ist ein Energiespeicher: Es gibt nur die Energie ab, die beim Pumpen zugeführt wurde, und zwar mit Verlusten.',
    wrong: [
      'Es ist eine erneuerbare Energiequelle, denn das Wasser liefert die Energie, der Strom zum Pumpen spielt keine Rolle.',
      'Es erzeugt mehr Energie, als es beim Pumpen aufnimmt, weil das Wasser oben gelagert wird.',
      'Es ist ein Kraftwerk, das nur bei starkem Regen Energie liefert.',
    ],
    explanation:
      'Die Energie im Oberbecken stammt aus dem Strom, mit dem das Wasser hochgepumpt wurde. Beim Pumpen und beim Turbinieren entstehen Verluste, deshalb kommt weniger Energie zurück, als hineingesteckt wurde.',
    fachwissen: FW_ER.speicher,
  }),
  mc({
    key: 'er-biomasse-co2-bilanz',
    q: 'Holz und Biogas gelten als erneuerbare Energieträger, obwohl beim Verbrennen Kohlenstoffdioxid entsteht. Wie lässt sich das begründen?',
    correct:
      'Die Pflanzen haben beim Wachsen Kohlenstoffdioxid aus der Luft aufgenommen. Wachsen sie nach, wird das freigesetzte Kohlenstoffdioxid wieder gebunden.',
    wrong: [
      'Beim Verbrennen von Holz entsteht überhaupt kein Kohlenstoffdioxid.',
      'Beim Verbrennen von Holz wird das Kohlenstoffdioxid sofort wieder vollständig in Sauerstoff umgewandelt.',
      'Holz verbrennt vollständig zu Energie, ohne dass dabei Stoffe entstehen.',
    ],
    explanation:
      'Die Kohlenstoffatome im Holz stammen aus dem Kohlenstoffdioxid der Luft. Der Kreislauf ist geschlossen, solange die Menge der nachwachsenden Pflanzen der verbrannten Menge entspricht. Bei Kohle und Erdgas wird dagegen seit Jahrmillionen gebundener Kohlenstoff freigesetzt.',
    fachwissen: FW_ER.biomasse,
  }),
  cause({
    key: 'er-ursprung-quelle',
    q: 'Ordne jeder erneuerbaren Energiequelle zu, woher ihre Energie letztlich stammt.',
    pairs: [
      ['Wasserkraft', 'Sonnenwärme treibt den Wasserkreislauf an (Verdunstung, Regen)'],
      ['Biomasse', 'Sonnenlicht wird bei der Photosynthese in Pflanzen gespeichert'],
      ['Erdwärme', 'Wärme aus dem heißen Erdinneren'],
      ['Gezeitenkraft', 'Anziehung von Mond und Sonne auf das Meerwasser'],
    ],
    extra: 'Kernspaltung in einem Reaktor',
    leftTitle: 'Energiequelle',
    rightTitle: 'Ursprung der Energie',
    explanation:
      'Das Wasser, das in Stauseen fließt, wurde von der Sonne verdunstet und stieg auf. Pflanzen speichern Sonnenenergie. Erdwärme und Gezeiten haben andere Ursprünge: Erdinneres und Gravitation.',
    fachwissen: FW_ER.ursprung,
  }),
  sort({
    key: 'er-kette-geothermie',
    q: 'Ordne die Schritte in einem Geothermiekraftwerk in der Reihenfolge, in der die Energie weitergegeben wird.',
    labels: [
      'Heißes Wasser wird aus der Tiefbohrung gefördert',
      'Ein Wärmeübertrager verdampft ein Arbeitsmittel',
      'Der Dampf treibt eine Turbine an',
      'Der Generator erzeugt elektrische Energie',
    ],
    explanation:
      'Die Wärme des Tiefenwassers wird im Wärmeübertrager an das Arbeitsmittel abgegeben, das verdampft. Der Dampf dreht die Turbine, diese den Generator.',
    fachwissen: FW_ER.geothermie,
  }),
  multi({
    key: 'er-speicher-aussagen',
    q: 'Welche Aussagen zu Energiespeichern sind richtig?',
    correct: [
      'Pumpspeicherwerke speichern Energie als Lageenergie des Wassers im Oberbecken.',
      'Ein Akku speichert Energie in chemischer Form.',
      'Jeder Speicher gibt weniger Energie ab, als ihm zugeführt wurde.',
    ],
    wrong: [
      'Ein Speicher erzeugt zusätzliche Energie, die vorher nicht vorhanden war.',
      'Wasserstoff aus der Elektrolyse ist selbst eine neue Energiequelle.',
      'Beim Speichern und Entnehmen geht keine Energie verloren.',
    ],
    explanation:
      'Speicher geben nur zurück, was sie aufgenommen haben, und wegen der Verluste weniger. Wasserstoff aus der Elektrolyse ist ein Speicher für den zuvor eingesetzten Strom, keine Quelle.',
    fachwissen: FW_ER.speicher,
  }),
  meter({
    key: 'er-thermometer-bohrloch',
    q: 'Am Bohrloch einer Geothermieanlage zeigt ein Thermometer die Temperatur des geförderten Wassers. Lies sie ab.',
    instrument: 'thermometer',
    mode: 'read',
    min: 0,
    max: 120,
    majorStep: 20,
    minorStep: 5,
    unit: '°C',
    value: 85,
    range: 'Messbereich 0 … 120 °C',
    solution: '85 °C',
    explanation:
      'Zwischen zwei Zahlenmarken (Abstand 20 °C) liegen vier Teilstriche, ein Teilstrich steht also für 5 °C. Die Flüssigkeitssäule endet auf dem ersten Teilstrich hinter der 80: 85 °C.',
    fachwissen: FW_ER.thermo,
  }),
  val({
    key: 'er-haushalte-laufwasser',
    q: 'Ein Laufwasserkraftwerk liefert im Jahr 21 GWh elektrische Energie. Ein Haushalt verbraucht im Jahr durchschnittlich 3 500 kWh. Für wie viele Haushalte reicht das rechnerisch?',
    value: 6000,
    unit: 'Haushalte',
    solution: '6 000 Haushalte',
    explanation: '21 GWh = 21 000 000 kWh. Geteilt durch 3 500 kWh je Haushalt ergibt das 6 000 Haushalte.',
    fachwissen: FW_ER.haushalte,
  }),
  mc({
    key: 'er-regelbarkeit',
    q: 'Ein Netzbetreiber braucht innerhalb weniger Minuten mehr Leistung. Welche Anlage kann sie bei Bedarf liefern?',
    correct: 'Ein Speicherkraftwerk mit gefülltem Stausee, das mehr Wasser durch die Turbinen laufen lässt.',
    wrong: [
      'Ein Laufwasserkraftwerk, dessen Leistung vom Durchfluss des Flusses bestimmt wird.',
      'Ein Gezeitenkraftwerk, dessen Leistung vom Rhythmus von Ebbe und Flut bestimmt wird.',
      'Ein Geothermiekraftwerk, dessen Leistung an die Menge des geförderten Tiefenwassers gebunden ist.',
    ],
    explanation:
      'Nur das Speicherkraftwerk hat einen Vorrat, den es nach Bedarf schnell einsetzen kann. Bei Laufwasser- und Gezeitenkraftwerken gibt die Natur die Leistung vor, und Geothermiekraftwerke laufen meist gleichmäßig.',
    fachwissen: FW_ER.regelbar,
  }),
)

// ─── Export ──────────────────────────────────────────────────────────────────

/**
 * Szenario-Gruppen: Aufgaben derselben Gruppe teilen eine Content-Identität (contentIds), damit
 * höchstens eine davon in einer Runde vorkommt (Regel 0c, uniqueRound.taskContentIds). Die
 * dedupeKeys bleiben verschieden. Jedes Thema behält danach mindestens 10 eindeutige Slots.
 */
const SCENARIO_GROUPS: Record<string, string> = {
  // wirkungsgrad
  'ph:k9n:wg-pumpspeicher-kubikmeter': 'k9lb2-szenario-pumpspeicherwerk',
  'ph:k9n:wg-pumpspeicher-kreislauf': 'k9lb2-szenario-pumpspeicherwerk',
  // generator
  'ph:k9n:gen-zuordnung-bauteile': 'k9lb2-szenario-fahrraddynamo',
  'ph:k9n:gen-dynamo-aenderung': 'k9lb2-szenario-fahrraddynamo',
  'ph:k9n:gen-dynamo-an-batterie': 'k9lb2-szenario-fahrraddynamo',
  // transformator
  'ph:k9n:tr-verlust-zehnfache-spannung': 'k9lb2-szenario-110kv-leitung',
  'ph:k9n:tr-verlustleistung-leitung': 'k9lb2-szenario-110kv-leitung',
  'ph:k9n:tr-strom-110kv': 'k9lb2-szenario-110kv-leitung',
  // kernenergie
  'ph:k9n:ke-kohle-vergleich': 'k9lb2-szenario-uran-gegen-steinkohle',
  'ph:k9n:ke-energie-unterschied-verbrennung': 'k9lb2-szenario-uran-gegen-steinkohle',
  // erneuerbar
  'ph:k9n:er-laufwasser-leistung': 'k9lb2-szenario-laufwasserkraftwerk',
  'ph:k9n:er-haushalte-laufwasser': 'k9lb2-szenario-laufwasserkraftwerk',
}

const withScenarioGroups =
  (gen: Topic['generate']): Topic['generate'] =>
  (rng) => {
    const task = gen(rng)
    const group = task.dedupeKey ? SCENARIO_GROUPS[task.dedupeKey] : undefined
    return group ? { ...task, contentIds: [...(task.contentIds ?? []), group] } : task
  }

export const PHYSIK_K9_LB2_NEU_GENERATORS: Record<string, Topic['generate']> = {
  'ph-k9-lb2-wirkungsgrad': withScenarioGroups(wirkungsgrad),
  'ph-k9-lb2-generator': withScenarioGroups(generator),
  'ph-k9-lb2-induktion': withScenarioGroups(induktion),
  'ph-k9-lb2-transformator': withScenarioGroups(transformator),
  'ph-k9-lb2-kernenergie': withScenarioGroups(kernenergie),
  'ph-k9-lb2-netz': withScenarioGroups(netz),
  'ph-k9-lb2-erneuerbar': withScenarioGroups(erneuerbar),
}
