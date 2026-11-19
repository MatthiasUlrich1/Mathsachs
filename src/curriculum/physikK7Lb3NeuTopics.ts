/**
 * Physik Gymnasium Sachsen, Klasse 7, Lernbereich 3: Energiewandler.
 * Neu-Aufgabenbanken (händisch formuliert, nur __neu-Ergänzungen).
 *
 *   - ph-k7-lb3-energieformen__neu  Ergänzung zu ph-k7-lb3-energieformen (Energieformen)
 *   - ph-k7-lb3-energie__neu        Ergänzung zu ph-k7-lb3-energie (Energiewandler)
 *   - ph-k7-lb3-umwandlung__neu     Ergänzung zu ph-k7-lb3-umwandlung (Energieumwandlungsketten)
 *   - ph-k7-lb3-wirkungsgrad__neu   Ergänzung zu ph-k7-lb3-wirkungsgrad (Wirkungsgrad)
 *   - ph-k7-lb3-leistung__neu       Ergänzung zu ph-k7-lb3-leistung (Leistung P = E/t)
 *   - ph-k7-lb3-sparen__neu         Ergänzung zu ph-k7-lb3-sparen (Energie sparen)
 *
 * Regeln (siehe docs/PHYSIK-GYM-AUSBAU-PLAN.md und physik-agent-regeln):
 * - Alles bleibt neu: true / released: false (nur Prüfer und Entwickler sichtbar).
 * - Freigegebene Themen und Generatoren (physik7.ts) werden NICHT geändert; jede Bank
 *   bringt andere Szenarien/Aspekte als der Parent und hat eigene dedupeKeys.
 * - Jedes Szenario ist von Hand formuliert; Zufall wählt nur zwischen Szenarien
 *   (Antwortreihenfolge der Auswahlaufgaben, Szenarienauswahl).
 * - Prüfen: npx vitest run physikNeuQuality -t "K7 LB3"
 */
import { pick, type Rng } from '../lib/rng'
import { energyFlowSvg } from '../lib/physikSvg'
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

export const PHYSIK_K7_LB3_NEU_TOPIC_IDS: readonly string[] = [
  'ph-k7-lb3-energieformen__neu',
  'ph-k7-lb3-energie__neu',
  'ph-k7-lb3-umwandlung__neu',
  'ph-k7-lb3-wirkungsgrad__neu',
  'ph-k7-lb3-leistung__neu',
  'ph-k7-lb3-sparen__neu',
]

// ─── Hilfsfunktionen (nur in dieser Datei) ───────────────────────────────────

const fw = (text: string, quelle: string, url: string): Fachwissen => ({ text, quelle, url })

const shuf = <T>(rng: Rng, items: readonly T[]): T[] => {
  const out = [...items]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[out[i], out[j]] = [out[j]!, out[i]!]
  }
  return out
}

/** Zahl im deutschen Format: Komma als Dezimaltrenner, geschütztes Leerzeichen als Tausendertrenner. */
const de = (n: number, maxDecimals = 2): string => {
  const r = Number(n.toFixed(maxDecimals))
  const [int, dec] = String(r).split('.')
  const grouped = int!.replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
  return dec ? `${grouped},${dec}` : grouped
}

/** Geldbetrag mit zwei Nachkommastellen: „0,35 €“. */
const eur = (n: number): string => {
  const [int, dec] = (Math.round(n * 100) / 100).toFixed(2).split('.')
  return `${int!.replace(/\B(?=(\d{3})+(?!\d))/g, ' ')},${dec} €`
}

const cents = (n: number): number => Math.round(n * 100) / 100

interface McInput {
  key: string
  q: string
  correct: string
  wrong: string[]
  explanation: string
  fachwissen: Fachwissen
  instruction?: string
}

const mc = (rng: Rng, o: McInput): Task =>
  choicePickTask({
    question: o.q,
    choices: shuf(rng, [o.correct, ...o.wrong]),
    correct: o.correct,
    solution: o.correct,
    explanation: o.explanation,
    instruction: o.instruction ?? 'Tippe die richtige Antwort:',
    fachwissen: o.fachwissen,
    dedupeKey: o.key,
  })

interface MultiInput {
  key: string
  q: string
  correct: string[]
  wrong: string[]
  solution: string
  explanation: string
  fachwissen: Fachwissen
  instruction?: string
}

const multi = (o: MultiInput): Task =>
  multiSelectTask({
    question: o.q,
    choices: [...o.correct, ...o.wrong],
    correct: o.correct,
    solution: o.solution,
    explanation: o.explanation,
    instruction: o.instruction ?? 'Tippe alle zutreffenden Aussagen:',
    fachwissen: o.fachwissen,
    dedupeKey: o.key,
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

const pairsTask = (rng: Rng, o: PairsInput): Task => {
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
      o.instruction ?? 'Tippe links einen Eintrag, dann rechts die passende Angabe. Ein Eintrag rechts bleibt übrig.',
    fachwissen: o.fachwissen,
    dedupeKey: o.key,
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

const causeTask = (rng: Rng, o: CauseInput): Task => {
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
    instruction: o.instruction,
    fachwissen: o.fachwissen,
    dedupeKey: o.key,
  })
}

interface SortInput {
  key: string
  q: string
  /** Etiketten in der richtigen Reihenfolge. */
  labels: string[]
  solution: string
  explanation: string
  fachwissen: Fachwissen
}

const sortTask = (rng: Rng, o: SortInput): Task =>
  dragDropSortTask({
    question: o.q,
    items: o.labels.map((label, value) => ({ label, value })),
    correctOrder: o.labels.map((_, i) => i),
    solution: o.solution,
    explanation: o.explanation,
    fachwissen: o.fachwissen,
    dedupeKey: o.key,
    rng,
  })

interface ValueInput {
  key: string
  q: string
  value: number
  unit: string
  kind?: 'integer' | 'decimal'
  solution?: string
  explanation: string
  fachwissen: Fachwissen
  visualContent?: string
  eps?: number
}

const val = (o: ValueInput): Task =>
  valueTask({
    question: o.q,
    answerKind: o.kind ?? (Number.isInteger(o.value) ? 'integer' : 'decimal'),
    unit: o.unit,
    value: o.value,
    solution: o.solution ?? `${de(o.value)} ${o.unit}`,
    explanation: o.explanation,
    fachwissen: o.fachwissen,
    dedupeKey: o.key,
    ...(o.visualContent ? { visualContent: o.visualContent } : {}),
    ...(o.eps !== undefined ? { eps: o.eps } : {}),
  })

/** Wertaufgabe mit Geldantwort: Lösung im Format „0,35 €“, Eingaben 0,35 / 0.35 / 0,350 werden akzeptiert. */
const money = (o: Omit<ValueInput, 'unit' | 'kind' | 'solution' | 'eps'>): Task =>
  valueTask({
    question: o.q,
    answerKind: 'decimal',
    unit: '€',
    value: cents(o.value),
    solution: eur(o.value),
    explanation: o.explanation,
    fachwissen: o.fachwissen,
    dedupeKey: o.key,
    eps: 0.004,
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
  instruction?: string
}

const bars = (o: BarInput): Task => ({
  ...barChartTask({
    question: o.q,
    categories: o.categories,
    data: o.data,
    yMax: o.yMax,
    step: o.step,
    yLabel: o.yLabel,
    solution: o.solution,
    explanation: o.explanation,
    dedupeKey: o.key,
    ...(o.instruction ? { instruction: o.instruction } : {}),
  }),
  fachwissen: o.fachwissen,
})

interface LineInput {
  key: string
  q: string
  min: number
  max: number
  step: number
  value: number
  decimals?: number
  labelStep?: number
  solution: string
  explanation: string
  fachwissen: Fachwissen
}

const line = (o: LineInput): Task => ({
  ...numberLineTask({
    question: o.q,
    min: o.min,
    max: o.max,
    step: o.step,
    value: o.value,
    decimals: o.decimals ?? 0,
    ...(o.labelStep !== undefined ? { labelStep: o.labelStep } : {}),
    solution: o.solution,
    explanation: o.explanation,
  }),
  fachwissen: o.fachwissen,
  dedupeKey: o.key,
})

const WIKI = 'https://de.wikipedia.org/wiki/'

// ─── 1) Energieformen ────────────────────────────────────────────────────────

const FW_EF = {
  pendel: fw(
    'Bei einem Pendel wandelt sich Lageenergie ständig in Bewegungsenergie um und zurück. In den Umkehrpunkten ruht die Kugel kurz und ist am höchsten, im tiefsten Punkt ist sie am schnellsten. Ohne Reibung bleibt die Summe E_Lage + E_Bewegung gleich.',
    'Wikipedia: Mechanische Energie',
    `${WIKI}Mechanische_Energie`,
  ),
  mech: fw(
    'Mechanische Energie gibt es als Lageenergie (Körper in der Höhe), als Spannenergie (verformte Feder, gespanntes Seil) und als Bewegungsenergie (bewegter Körper). Die Lageenergie wächst mit Masse und Höhe, die Bewegungsenergie mit Masse und Geschwindigkeit.',
    'Wikipedia: Mechanische Energie',
    `${WIKI}Mechanische_Energie`,
  ),
  speicher: fw(
    'Energie steckt in verschiedenen Speichern: in der Höhe eines Körpers (Lageenergie), in verformten Federn (Spannenergie), in Brennstoffen und Nahrung (chemische Energie) und in Atomkernen (Kernenergie). Bewegte Körper besitzen Bewegungsenergie, heiße Körper thermische Energie.',
    'Wikipedia: Energie',
    `${WIKI}Energie`,
  ),
  erhaltung: fw(
    'In einem abgeschlossenen System bleibt die Gesamtenergie erhalten (Energieerhaltung). Fällt oder schwingt ein Körper ohne Reibung, ist die Summe aus Lageenergie und Bewegungsenergie zu jedem Zeitpunkt gleich groß: E_ges = E_Lage + E_Bewegung. Mit Reibung wird ein Teil in thermische Energie umgewandelt.',
    'Wikipedia: Energieerhaltungssatz',
    `${WIKI}Energieerhaltungssatz`,
  ),
  einheiten: fw(
    'Energie wird in Joule (J) gemessen. Es gilt 1 kJ = 1 000 J und 1 MJ = 1 000 kJ = 1 000 000 J. Auf Lebensmitteln steht der Energiegehalt oft auch in Kilokalorien: 1 kcal entspricht etwa 4,2 kJ.',
    'Wikipedia: Joule',
    `${WIKI}Joule`,
  ),
  vergleich: fw(
    'Die Lageenergie eines Körpers wächst mit seiner Masse und seiner Höhe: Doppelte Masse bedeutet doppelt so viel Lageenergie, doppelte Höhe ebenfalls. Die Bewegungsenergie wächst mit Masse und Geschwindigkeit: Ein schnellerer Körper gleicher Masse besitzt mehr Bewegungsenergie.',
    'Wikipedia: Mechanische Energie',
    `${WIKI}Mechanische_Energie`,
  ),
  chem: fw(
    'Chemische Energie ist in Stoffen gespeichert und wird bei chemischen Reaktionen frei, zum Beispiel beim Verbrennen oder bei der Verdauung. Typische Energieträger sind Erdgas, Kohle, Holz, Wasserstoff und Zucker. Stoffe wie Sand, Glas oder Kohlenstoffdioxid liefern keine nutzbare chemische Energie mehr.',
    'Wikipedia: Chemische Energie',
    `${WIKI}Chemische_Energie`,
  ),
  groessen: fw(
    'Zum Vergleich von Energiemengen hilft die Größenordnung: Das Anheben eines Apfels um 1 m kostet etwa 1 J, eine LED-Lampe (10 W) setzt in einer Minute 600 J um, ein Handy-Akku speichert etwa 50 kJ, eine Tafel Schokolade enthält über 2 000 kJ. Beim Vergleichen müssen alle Werte in dieselbe Einheit umgerechnet werden (1 kJ = 1 000 J).',
    'Wikipedia: Energie',
    `${WIKI}Energie`,
  ),
  nahrung: fw(
    'Lebensmittel speichern chemische Energie, die der Körper beim Verdauen und Atmen freisetzt. Fettreiche und trockene Lebensmittel wie Öl oder Haferflocken enthalten je 100 g viel mehr Energie als wasserreiche wie Salat oder Äpfel.',
    'Wikipedia: Brennwert',
    `${WIKI}Brennwert`,
  ),
  aenderung: fw(
    'Die Energie eines Körpers ändert sich, wenn sich eine bestimmende Größe ändert: höher heben vergrößert die Lageenergie, schneller werden die Bewegungsenergie, stärkeres Verformen die Spannenergie, Erwärmen die thermische Energie. Die Masse des Körpers ändert sich dabei nicht.',
    'Wikipedia: Energie',
    `${WIKI}Energie`,
  ),
} as const

const energieformen: Topic['generate'] = mixedVariants(
  // Pendel: wo ist welche Energie groß?
  (rng) => {
    const s = pick(rng, [
      {
        key: 'k7l3-ef-pendel-tiefpunkt',
        q: 'Eine Pendelkugel schwingt ohne nennenswerte Reibung hin und her. An welcher Stelle der Bahn ist ihre Bewegungsenergie am größten?',
        correct: 'im tiefsten Punkt der Bahn',
        wrong: [
          'in den beiden Umkehrpunkten',
          'genau auf halber Höhe zwischen tiefstem Punkt und Umkehrpunkt',
          'an allen Stellen gleich groß',
        ],
        explanation:
          'Im tiefsten Punkt ist die Kugel am schnellsten, dort ist die gesamte Lageenergie (bezogen auf den tiefsten Punkt) in Bewegungsenergie umgewandelt.',
      },
      {
        key: 'k7l3-ef-pendel-umkehr',
        q: 'Eine Pendelkugel erreicht einen ihrer Umkehrpunkte. Welche Aussage über ihre Energie in diesem Augenblick stimmt?',
        correct: 'Die Lageenergie ist am größten, die Bewegungsenergie ist null.',
        wrong: [
          'Die Bewegungsenergie ist am größten, die Lageenergie ist null.',
          'Lageenergie und Bewegungsenergie sind beide null.',
          'Die Kugel besitzt keine Energie, weil sie kurz stillsteht.',
        ],
        explanation:
          'Im Umkehrpunkt ruht die Kugel für einen Moment (Bewegungsenergie null) und befindet sich zugleich am höchsten Punkt (größte Lageenergie).',
      },
    ])
    return mc(rng, { ...s, fachwissen: FW_EF.pendel })
  },
  // Speicher → Energieform (Zuordnung)
  (rng) => {
    const set = pick(rng, [
      {
        key: 'k7l3-ef-speicher-a',
        q: 'Ordne jedem Energiespeicher die Energieform zu, in der die Energie vor allem vorliegt.',
        pairs: [
          ['Gewicht einer Standuhr, ganz oben aufgezogen', 'Lageenergie'],
          ['Brennstab im Kernkraftwerk', 'Kernenergie'],
          ['Holzpellets im Heizkessel', 'chemische Energie'],
          ['Aufgezogene Spiralfeder einer Spieluhr', 'Spannenergie'],
        ] as const,
        extra: 'elektrische Energie',
        explanation:
          'Das hochgezogene Gewicht speichert Lageenergie, die verformte Feder Spannenergie, die Pellets chemische Energie und der Brennstab Kernenergie.',
      },
      {
        key: 'k7l3-ef-speicher-b',
        q: 'Welche Energieform kennzeichnet den jeweiligen Zustand am besten? Ordne zu.',
        pairs: [
          ['Benzin im Tank', 'chemische Energie'],
          ['Laufender Heizkörper', 'thermische Energie'],
          ['Strahl eines Laserpointers', 'Strahlungsenergie'],
          ['Rollende Kegelkugel', 'Bewegungsenergie'],
        ] as const,
        extra: 'Kernenergie',
        explanation:
          'Benzin speichert chemische Energie, ein warmer Heizkörper thermische Energie, Laserlicht transportiert Strahlungsenergie und die rollende Kugel besitzt Bewegungsenergie.',
      },
    ])
    return pairsTask(rng, { ...set, fachwissen: FW_EF.speicher })
  },
  // Mechanische Energie klassifizieren
  (rng) => {
    const s = pick(rng, [
      {
        key: 'k7l3-ef-mech-a',
        items: [
          ['Ein Kran hält eine Betonplatte 30 m über dem Boden.', 0],
          ['Ein Regionalzug rollt mit 100 km/h durch den Bahnhof.', 1],
          ['Ein Bogenschütze hält den gespannten Bogen, der Pfeil liegt noch auf der Sehne.', 2],
          ['Ein Blumentopf steht auf dem Fensterbrett im fünften Stock.', 0],
        ] as const,
        explanation:
          'Kran und Blumentopf besitzen wegen ihrer Höhe Lageenergie, der fahrende Zug Bewegungsenergie und der gespannte Bogen Spannenergie.',
      },
      {
        key: 'k7l3-ef-mech-b',
        items: [
          ['Eine Wanderin steht auf dem Gipfel des Brockens.', 0],
          ['Ein Sprinter läuft im Ziel mit voller Geschwindigkeit.', 1],
          ['Das Sprungtuch eines Trampolins ist tief eingedrückt.', 2],
          ['Eine Kugel rollt über den Billardtisch.', 1],
        ] as const,
        explanation:
          'Die Wanderin hat durch ihre Höhe Lageenergie, Sprinter und Billardkugel besitzen Bewegungsenergie, das eingedrückte Tuch ist verformt und speichert Spannenergie.',
      },
    ])
    return {
      ...classifySlotsTask(rng, {
        question: 'Welche Form mechanischer Energie ist in der jeweiligen Situation vorherrschend? Ordne zu.',
        slotLabels: ['Lageenergie', 'Bewegungsenergie', 'Spannenergie'],
        itemLabels: s.items.map(([t]) => t),
        correctSlots: s.items.map(([, k]) => k),
        solution: s.items.map(([t, k]) => `${t} → ${['Lageenergie', 'Bewegungsenergie', 'Spannenergie'][k]}`).join('; '),
        explanation: s.explanation,
        fachwissen: FW_EF.mech,
        instruction: 'Ziehe jedem Satz die passende Energieform zu.',
      }),
      dedupeKey: s.key,
    }
  },
  // Lage- und Bewegungsenergie gleichzeitig
  () =>
    multi({
      key: 'k7l3-ef-gleichzeitig',
      q: 'Bei welchen Körpern sind im angegebenen Moment sowohl Lageenergie als auch Bewegungsenergie vorhanden? (Bezugshöhe ist jeweils der Boden bzw. die Straße.)',
      correct: [
        'Fallschirmspringer kurz nach dem Absprung',
        'Skispringer in der Luft',
        'Flugzeug im Reiseflug in 10 km Höhe',
      ],
      wrong: [
        'Buch im Regal',
        'Auto auf waagerechter Straße',
        'Senkrecht geworfener Ball im höchsten Punkt',
      ],
      solution: 'Fallschirmspringer, Skispringer, Flugzeug im Reiseflug.',
      explanation:
        'Beide Energien gibt es nur, wenn der Körper hoch ist und sich zugleich bewegt. Das Buch ruht, das Auto liegt auf Bezugshöhe, und der Ball ist im höchsten Punkt kurz in Ruhe.',
      fachwissen: FW_EF.mech,
      instruction: 'Tippe alle passenden Körper:',
    }),
  // Energieerhaltung rechnen
  (rng) => {
    const s = pick(rng, [
      {
        key: 'k7l3-ef-erh-pendel',
        q: 'Eine Pendelkugel hat im Umkehrpunkt 0,8 J Lageenergie (bezogen auf den tiefsten Punkt) und ruht dort. Wie groß ist ihre Bewegungsenergie im tiefsten Punkt, wenn man die Reibung vernachlässigt?',
        value: 0.8,
        unit: 'J',
        explanation:
          'Ohne Reibung bleibt die Gesamtenergie gleich. Oben ist sie 0,8 J Lageenergie, unten ist sie vollständig Bewegungsenergie: 0,8 J.',
      },
      {
        key: 'k7l3-ef-erh-bahn',
        q: 'Ein Wagen einer Kinderachterbahn hat am höchsten Punkt 50 kJ Lageenergie und rollt dort gerade los. An einer tieferen Stelle besitzt er noch 18 kJ Lageenergie. Wie groß ist dort seine Bewegungsenergie (ohne Reibung)?',
        value: 32,
        unit: 'kJ',
        explanation: 'E_Bewegung = E_ges − E_Lage = 50 kJ − 18 kJ = 32 kJ.',
      },
      {
        key: 'k7l3-ef-erh-halfpipe',
        q: 'Eine Skaterin startet aus der Ruhe am Rand einer Halfpipe mit 450 J Lageenergie (bezogen auf den tiefsten Punkt). Im tiefsten Punkt misst man nur 380 J Bewegungsenergie. Wie viel Energie wurde durch Reibung in thermische Energie umgewandelt?',
        value: 70,
        unit: 'J',
        explanation: 'Die Gesamtenergie bleibt erhalten: 450 J − 380 J = 70 J gingen als thermische Energie an Rollen und Umgebung.',
      },
    ])
    return val({ ...s, fachwissen: FW_EF.erhaltung })
  },
  // Einheiten und Umrechnungen
  (rng) => {
    const s = pick(rng, [
      {
        key: 'k7l3-ef-einh-riegel',
        q: 'Ein Müsliriegel enthält etwa 600 kJ chemische Energie. Gib diese Energie in Joule an.',
        value: 600000,
        unit: 'J',
        solution: '600 000 J',
        explanation: '1 kJ = 1 000 J, also 600 kJ = 600 · 1 000 J = 600 000 J.',
      },
      {
        key: 'k7l3-ef-einh-schoko',
        q: 'Eine Tafel Schokolade (100 g) liefert etwa 2 300 kJ. Gib die Energie in Megajoule an.',
        value: 2.3,
        unit: 'MJ',
        explanation: '1 MJ = 1 000 kJ, also 2 300 kJ : 1 000 = 2,3 MJ.',
      },
      {
        key: 'k7l3-ef-einh-waermflasche',
        q: 'Eine Wärmflasche gibt beim Abkühlen 340 000 J an das Bett ab. Wie viele Kilojoule sind das?',
        value: 340,
        unit: 'kJ',
        explanation: '340 000 J : 1 000 = 340 kJ.',
      },
      {
        key: 'k7l3-ef-einh-kcal',
        q: 'Auf einem großen Fruchtjoghurt (250 g) stehen 150 kcal. Rechne mit 1 kcal ≈ 4,2 kJ und gib den Energiegehalt in kJ an.',
        value: 630,
        unit: 'kJ',
        explanation: '150 · 4,2 kJ = 630 kJ.',
      },
    ])
    return val({ ...s, fachwissen: FW_EF.einheiten })
  },
  // Energiebilanz als Säulendiagramm
  (rng) => {
    const s = pick(rng, [
      {
        key: 'k7l3-ef-bilanz-bahn',
        q: 'Ein Achterbahnwagen hat am höchsten Punkt 6 000 J Lageenergie und rollt aus der Ruhe los. An einer Stelle weiter unten besitzt er nur noch 1 500 J Lageenergie. Trage die Energiebilanz an dieser Stelle ein (ohne Reibung): Lageenergie, Bewegungsenergie und Summe beider.',
        categories: ['Lageenergie', 'Bewegung', 'Summe'],
        data: [1500, 4500, 6000],
        yMax: 6000,
        step: 500,
        solution: 'Lageenergie 1 500 J, Bewegungsenergie 4 500 J, Summe 6 000 J',
        explanation:
          'Die Summe bleibt 6 000 J. Von der Lageenergie 1 500 J bleibt für die Bewegungsenergie 6 000 J − 1 500 J = 4 500 J.',
      },
      {
        key: 'k7l3-ef-bilanz-halfpipe',
        q: 'Ein Skater startet aus der Ruhe mit 600 J Lageenergie am Rand einer Halfpipe. An einer Stelle weiter unten hat er noch 200 J Lageenergie. Trage die Energiebilanz dort ein (ohne Reibung): Lageenergie, Bewegungsenergie und Summe beider.',
        categories: ['Lageenergie', 'Bewegung', 'Summe'],
        data: [200, 400, 600],
        yMax: 600,
        step: 100,
        solution: 'Lageenergie 200 J, Bewegungsenergie 400 J, Summe 600 J',
        explanation: 'Gesamtenergie 600 J. Bewegungsenergie = 600 J − 200 J = 400 J.',
      },
    ])
    return bars({ ...s, yLabel: 'Energie in J', fachwissen: FW_EF.erhaltung })
  },
  // Energieträger / Speicherformen (MC)
  (rng) => {
    const s = pick(rng, [
      {
        key: 'k7l3-ef-traeger-kern',
        q: 'Ein Kernkraftwerk nutzt als Energiequelle letztlich …',
        correct: 'die in den Atomkernen der Brennstäbe gespeicherte Kernenergie',
        wrong: [
          'die chemische Energie von Kohle',
          'die Lageenergie des Kühlwassers',
          'die Strahlungsenergie der Sonne',
        ],
        explanation: 'Beim Spalten der Urankerne wird Kernenergie frei, die zuerst als thermische Energie auftritt.',
      },
      {
        key: 'k7l3-ef-traeger-fossil',
        q: 'Erdöl, Erdgas und Kohle sind Energieträger, weil sie …',
        correct: 'chemische Energie speichern, die beim Verbrennen frei wird',
        wrong: [
          'Lageenergie wegen der Tiefe der Lagerstätten besitzen',
          'Kernenergie in ihren Atomen enthalten',
          'Strahlungsenergie dauerhaft aufbewahren',
        ],
        explanation: 'Beim Verbrennen reagieren Kohlenstoff und Wasserstoff mit Sauerstoff, dabei wird chemische Energie als Wärme und Licht frei.',
      },
      {
        key: 'k7l3-ef-traeger-feder',
        q: 'Ein aufgezogenes Federwerk, wie es in mechanischen Uhren steckt, speichert seine Energie als …',
        correct: 'Spannenergie der verformten Feder',
        wrong: ['Lageenergie des Zifferblatts', 'chemische Energie des Metalls', 'thermische Energie der Zahnräder'],
        explanation: 'Die zusammengedrehte Spiralfeder ist verformt; beim Entspannen treibt sie die Zahnräder an.',
      },
    ])
    return mc(rng, { ...s, fachwissen: FW_EF.speicher })
  },
  // Größenordnungen sortieren
  (rng) => {
    const s = pick(rng, [
      {
        key: 'k7l3-ef-sort-groesse',
        q: 'Ordne die Energiemengen nach ihrer Größe (kleinste zuerst).',
        labels: [
          'Apfel (100 g) um 1 m anheben: etwa 1 J',
          'LED-Schreibtischlampe (10 W) eine Minute lang: etwa 600 J',
          'Voll geladener Handy-Akku: etwa 50 kJ',
          'Tafel Schokolade (100 g): etwa 2 300 kJ',
        ],
        solution: '1 J < 600 J < 50 kJ < 2 300 kJ',
        explanation: 'In Joule: 1 J, 600 J, 50 000 J und 2 300 000 J. Erst nach dem Umrechnen von kJ in J lassen sich die Werte vergleichen.',
        fachwissen: FW_EF.groessen,
      },
      {
        key: 'k7l3-ef-sort-nahrung',
        q: 'Ordne die Lebensmittel nach ihrem Energiegehalt (kleinster zuerst).',
        labels: [
          'Kopfsalat (100 g): etwa 60 kJ',
          'Apfel (150 g): etwa 330 kJ',
          'Brötchen (50 g): etwa 600 kJ',
          'Haferflocken (100 g): etwa 1 500 kJ',
          'Olivenöl (100 g): etwa 3 700 kJ',
        ],
        solution: '60 kJ < 330 kJ < 600 kJ < 1 500 kJ < 3 700 kJ',
        explanation: 'Wasserreiche Lebensmittel haben wenig, fettreiche wie Öl sehr viel Energie. Maßgeblich sind die angegebenen kJ-Werte.',
        fachwissen: FW_EF.nahrung,
      },
    ])
    return sortTask(rng, s)
  },
  // Welche Stoffe speichern chemische Energie?
  () =>
    multi({
      key: 'k7l3-ef-chem-stoffe',
      q: 'Welche Stoffe speichern chemische Energie, die beim Verbrennen oder Verdauen frei werden kann?',
      correct: ['Erdgas', 'Traubenzucker', 'Holzkohle', 'Wasserstoff'],
      wrong: ['Kieselstein', 'Kohlenstoffdioxid', 'Fensterglas'],
      solution: 'Erdgas, Traubenzucker, Holzkohle, Wasserstoff.',
      explanation:
        'Erdgas, Traubenzucker, Holzkohle und Wasserstoff können mit Sauerstoff reagieren und dabei Energie abgeben. Kohlenstoffdioxid ist ein Verbrennungsprodukt und kann nicht weiter verbrennen.',
      fachwissen: FW_EF.chem,
      instruction: 'Tippe alle Energieträger:',
    }),
  // Wie ändern sich Energien? / Vergleich
  (rng) => {
    const s = pick(rng, [
      {
        key: 'k7l3-ef-aend-fall',
        q: 'Ein Stein fällt aus 5 m Höhe frei nach unten (ohne Luftwiderstand). Wie ändern sich seine Energien während des Falls?',
        correct: 'Die Lageenergie nimmt ab, die Bewegungsenergie nimmt zu.',
        wrong: ['Beide Energien nehmen zu.', 'Beide Energien nehmen ab.', 'Die Lageenergie nimmt zu, die Bewegungsenergie nimmt ab.'],
        explanation: 'Beim Fallen sinkt die Höhe, die Geschwindigkeit wächst: Lageenergie wird in Bewegungsenergie umgewandelt.',
        fachwissen: FW_EF.pendel,
      },
      {
        key: 'k7l3-ef-aend-wurf',
        q: 'Ein Ball wird senkrecht nach oben geworfen und steigt (ohne Luftwiderstand). Wie ändern sich seine Energien beim Aufstieg?',
        correct: 'Die Bewegungsenergie nimmt ab, die Lageenergie nimmt zu.',
        wrong: ['Beide Energien nehmen zu.', 'Beide Energien nehmen ab.', 'Die Bewegungsenergie nimmt zu, die Lageenergie nimmt ab.'],
        explanation: 'Der Ball wird langsamer und steigt höher: Bewegungsenergie wird in Lageenergie umgewandelt.',
        fachwissen: FW_EF.pendel,
      },
      {
        key: 'k7l3-ef-aend-kisten',
        q: 'Zwei Kisten stehen auf einem Regal in gleicher Höhe. Die eine hat 10 kg Masse, die andere 20 kg. Welche Aussage über ihre Lageenergie stimmt?',
        correct: 'Die 20-kg-Kiste hat mehr Lageenergie, weil die Lageenergie mit der Masse wächst.',
        wrong: [
          'Beide haben gleich viel, weil die Höhe gleich ist.',
          'Die 10-kg-Kiste hat mehr, weil sie leichter anzuheben war.',
          'Man kann das ohne die Geschwindigkeit nicht sagen.',
        ],
        explanation: 'Bei gleicher Höhe wächst die Lageenergie mit der Masse: Die 20-kg-Kiste hat doppelt so viel Lageenergie wie die 10-kg-Kiste.',
        fachwissen: FW_EF.vergleich,
      },
      {
        key: 'k7l3-ef-aend-autos',
        q: 'Zwei gleiche Autos fahren auf derselben Straße, das eine mit 50 km/h, das andere mit 100 km/h. Was gilt für ihre Bewegungsenergie?',
        correct: 'Das schnellere Auto hat mehr Bewegungsenergie.',
        wrong: [
          'Beide haben gleich viel, weil die Massen gleich sind.',
          'Das langsamere Auto hat mehr, weil es länger für die Strecke braucht.',
          'Die Bewegungsenergie hängt nur von der Höhe der Straße ab.',
        ],
        explanation: 'Bei gleicher Masse wächst die Bewegungsenergie mit der Geschwindigkeit; das 100-km/h-Auto hat deutlich mehr.',
        fachwissen: FW_EF.vergleich,
      },
    ])
    return mc(rng, s)
  },
  // Veränderung → Folge für die Energie
  (rng) =>
    causeTask(rng, {
      key: 'k7l3-ef-ursache',
      q: 'Was geschieht mit der Energie des Körpers, wenn sich seine Situation ändert? Ordne zu.',
      pairs: [
        ['Du hebst eine Kiste doppelt so hoch.', 'Ihre Lageenergie wird größer.'],
        ['Ein Wagen wird schneller.', 'Seine Bewegungsenergie wird größer.'],
        ['Du drückst eine Feder weiter zusammen.', 'Ihre Spannenergie wird größer.'],
        ['Du erhitzt Wasser im Topf.', 'Seine thermische Energie wird größer.'],
      ],
      extra: 'Seine Masse wird größer.',
      leftTitle: 'Änderung',
      rightTitle: 'Folge',
      explanation:
        'Höhe bestimmt die Lageenergie, Geschwindigkeit die Bewegungsenergie, Verformung die Spannenergie und Temperatur die thermische Energie. Die Masse bleibt dabei unverändert.',
      fachwissen: FW_EF.aenderung,
    }),
)

// ─── 2) Energiewandler ───────────────────────────────────────────────────────

const FW_EN = {
  wandler: fw(
    'Ein Energiewandler nimmt Energie in einer Form auf und gibt sie überwiegend in einer anderen Form ab. Dabei entsteht fast immer auch ungenutzte thermische Energie. Die Gesamtenergie bleibt erhalten, sie wird weder erzeugt noch vernichtet.',
    'Wikipedia: Energieumwandlung',
    `${WIKI}Energieumwandlung`,
  ),
  umkehr: fw(
    'Viele Wandler arbeiten in zwei Richtungen: Ein Elektromotor wandelt elektrische Energie in Bewegungsenergie, ein Generator Bewegungsenergie in elektrische Energie. Ein Akku wandelt beim Laden elektrische in chemische Energie und beim Entladen chemische in elektrische Energie um.',
    'Wikipedia: Energieumwandlung',
    `${WIKI}Energieumwandlung`,
  ),
  strahlung: fw(
    'Strahlungsenergie des Sonnenlichts kann auf drei Wegen genutzt werden: Solarzellen wandeln sie in elektrische Energie, Solarkollektoren in thermische Energie und grüne Pflanzen in chemische Energie. Die Pflanze speichert sie bei der Fotosynthese zum Beispiel als Stärke.',
    'Wikipedia: Solarenergie',
    `${WIKI}Solarenergie`,
  ),
  nutzen: fw(
    'Geräte werden nach ihrer Nutzenergie unterschieden: Heizgeräte sollen thermische Energie, Lampen Strahlungsenergie (Licht) und Motoren Bewegungsenergie liefern. Jede andere Form, die nebenbei entsteht, ist Verlust, meist Wärme.',
    'Wikipedia: Nutzenergie',
    `${WIKI}Nutzenergie`,
  ),
  bilanz: fw(
    'Für jeden Wandler gilt die Energiebilanz E_zu = E_nutz + E_Verlust. Die nicht genutzte Energie geht nicht verloren, sie verlässt das Gerät meist als thermische Energie, aber auch als Schall.',
    'Wikipedia: Energieerhaltungssatz',
    `${WIKI}Energieerhaltungssatz`,
  ),
  erhaltung: fw(
    'Energie kann weder aus dem Nichts entstehen noch verschwinden; sie wird nur von einer Form in eine andere umgewandelt oder übertragen. Mit „Energieverbrauch“ ist gemeint, dass Energie in weniger nützliche Formen übergeht. Eine Maschine, die dauerhaft mehr Energie abgibt, als sie aufnimmt, ist unmöglich.',
    'Wikipedia: Energieerhaltungssatz',
    `${WIKI}Energieerhaltungssatz`,
  ),
  rekup: fw(
    'Elektroautos können beim Bremsen den Antriebsmotor als Generator nutzen (Rekuperation). Dann wird Bewegungsenergie in elektrische Energie umgewandelt, die den Akku lädt, statt in den Bremsen als Wärme verloren zu gehen.',
    'Wikipedia: Rekuperation',
    `${WIKI}Rekuperation`,
  ),
  ursache: fw(
    'Ein Energiewandler arbeitet, wenn ihm Energie zugeführt wird: Strömendes Wasser oder Wind treibt Turbinen an, Strom erhitzt einen Draht, Licht liefert Energie für Pflanzen. Reibung wandelt Bewegungsenergie in thermische Energie um.',
    'Wikipedia: Energieumwandlung',
    `${WIKI}Energieumwandlung`,
  ),
} as const

const energie: Topic['generate'] = mixedVariants(
  // Wandlung benennen
  (rng) => {
    const s = pick(rng, [
      {
        key: 'k7l3-en-toaster',
        q: 'Welche Energieumwandlung steht im Mittelpunkt, wenn ein Toaster Brot röstet?',
        correct: 'elektrische Energie → thermische Energie und Strahlungsenergie',
        wrong: [
          'elektrische Energie → Bewegungsenergie',
          'chemische Energie → elektrische Energie',
          'thermische Energie → elektrische Energie',
        ],
        explanation: 'Die Heizdrähte glühen: Elektrische Energie wird in Wärme und sichtbare Wärmestrahlung umgewandelt.',
      },
      {
        key: 'k7l3-en-akku-laden',
        q: 'Ein Handy hängt am Ladegerät. Welche Umwandlung läuft im Akku ab?',
        correct: 'elektrische Energie → chemische Energie',
        wrong: ['chemische Energie → elektrische Energie', 'elektrische Energie → Lageenergie', 'Strahlungsenergie → chemische Energie'],
        explanation: 'Beim Laden wird elektrische Energie im Akku chemisch gespeichert; beim Entladen läuft es umgekehrt.',
      },
      {
        key: 'k7l3-en-mikrofon',
        q: 'Ein Mikrofon nimmt deine Stimme auf. Welche Umwandlung findet dabei hauptsächlich statt?',
        correct: 'Schall (Bewegungsenergie der Luft) → elektrische Energie',
        wrong: ['elektrische Energie → Schall', 'Strahlungsenergie → elektrische Energie', 'chemische Energie → Schall'],
        explanation: 'Die schwingende Luft bewegt eine Membran; daraus wird ein elektrisches Signal – das ist die Umkehrung des Lautsprechers.',
      },
      {
        key: 'k7l3-en-dampfturbine',
        q: 'In einer Dampfturbine strömt heißer Wasserdampf gegen die Schaufeln. Welche Umwandlung findet in der Turbine statt?',
        correct: 'thermische Energie des Dampfes → Bewegungsenergie der Turbine',
        wrong: [
          'Bewegungsenergie → thermische Energie des Dampfes',
          'chemische Energie → elektrische Energie',
          'Strahlungsenergie → Bewegungsenergie',
        ],
        explanation: 'Der heiße, schnelle Dampf gibt Energie an die Schaufeln ab und versetzt die Turbine in Drehung.',
      },
    ])
    return mc(rng, { ...s, fachwissen: FW_EN.wandler })
  },
  // Gerät ↔ Wandlung
  (rng) => {
    const set = pick(rng, [
      {
        key: 'k7l3-en-paare-a',
        q: 'Ordne jedem Gerät die Umwandlung zu, für die es gebaut ist.',
        pairs: [
          ['Solarkollektor auf dem Dach', 'Strahlungsenergie → thermische Energie'],
          ['Verbrennungsmotor', 'chemische Energie → Bewegungsenergie'],
          ['Elektrolokomotive', 'elektrische Energie → Bewegungsenergie'],
          ['Fahrradbremse', 'Bewegungsenergie → thermische Energie'],
        ] as const,
        extra: 'thermische Energie → Lageenergie',
        explanation:
          'Der Kollektor erwärmt Wasser mit Sonnenlicht, der Motor verbrennt Kraftstoff, die Lok nutzt Strom, und die Bremse erwärmt sich durch Reibung.',
      },
      {
        key: 'k7l3-en-paare-b',
        q: 'Welche Umwandlung leistet das jeweilige Gerät oder Lebewesen? Ordne zu.',
        pairs: [
          ['Tauchsieder', 'elektrische Energie → thermische Energie'],
          ['Piezo-Zünder am Gasherd', 'Bewegungsenergie → elektrische Energie'],
          ['Blatt einer Pflanze', 'Strahlungsenergie → chemische Energie'],
          ['Brennstoffzelle', 'chemische Energie → elektrische Energie'],
        ] as const,
        extra: 'Lageenergie → Strahlungsenergie',
        explanation:
          'Der Tauchsieder erhitzt Wasser mit Strom, der Zünder erzeugt durch Druck einen Funken, das Blatt baut mit Licht Stärke auf, und die Brennstoffzelle liefert Strom aus Wasserstoff.',
      },
    ])
    return pairsTask(rng, { ...set, fachwissen: FW_EN.wandler })
  },
  // Aussagen über Wandler
  () =>
    multi({
      key: 'k7l3-en-aussagen',
      q: 'Welche Aussagen über Energiewandler stimmen?',
      correct: [
        'Ein Generator und ein Elektromotor wandeln in entgegengesetzter Richtung um.',
        'Bei jedem Wandler entsteht auch ungenutzte, meist thermische Energie.',
        'Auch Lebewesen, zum Beispiel Muskeln, sind Energiewandler.',
      ],
      wrong: [
        'Ein guter Wandler gibt mehr Energie ab, als er aufnimmt.',
        'In jedem Wandler nimmt die Gesamtenergie ab.',
        'Nur elektrische Geräte sind Energiewandler.',
      ],
      solution: 'Gegenrichtung Generator/Motor, ungenutzte Wärme, Lebewesen als Wandler.',
      explanation:
        'Energie bleibt insgesamt erhalten; weder wird mehr abgegeben als aufgenommen noch geht sie verloren. Auch Muskeln und Pflanzen wandeln Energie um.',
      fachwissen: FW_EN.umkehr,
    }),
  // Strahlungsenergie als Eingang
  () =>
    multi({
      key: 'k7l3-en-strahlung',
      q: 'Welche Geräte oder Lebewesen nutzen als aufgenommene Energie das Sonnenlicht?',
      correct: ['Solarkollektor auf dem Dach', 'Blatt einer Pflanze', 'Solarzelle im Taschenrechner'],
      wrong: ['Dynamo am Fahrrad', 'Heizlüfter', 'Benzinmotor'],
      solution: 'Solarkollektor, Pflanzenblatt, Solarzelle.',
      explanation:
        'Kollektor, Blatt und Solarzelle nehmen Strahlungsenergie auf. Dynamo, Heizlüfter und Benzinmotor beziehen ihre Energie aus Bewegung, Strom beziehungsweise Kraftstoff.',
      fachwissen: FW_EN.strahlung,
      instruction: 'Tippe alle passenden Einträge:',
    }),
  // Nutzenergie klassifizieren
  (rng) => {
    const cats = ['Wärme', 'Bewegung', 'Licht']
    const items: Array<readonly [string, number]> = [
      ['Bügeleisen', 0],
      ['Ventilator', 1],
      ['Leuchtstoffröhre', 2],
      ['Herdplatte', 0],
      ['Handrührgerät', 1],
    ]
    return {
      ...classifySlotsTask(rng, {
        question: 'Welche Energieform soll das jeweilige Gerät vor allem liefern (Nutzenergie)? Ordne zu.',
        slotLabels: cats,
        itemLabels: items.map(([t]) => t),
        correctSlots: items.map(([, k]) => k),
        solution: items.map(([t, k]) => `${t} → ${cats[k]}`).join('; '),
        explanation:
          'Bügeleisen und Herdplatte sollen heizen, Ventilator und Rührgerät Teile bewegen, die Leuchtstoffröhre soll leuchten.',
        fachwissen: FW_EN.nutzen,
        instruction: 'Ziehe jedem Gerät seine Nutzenergie zu.',
      }),
      dedupeKey: 'k7l3-en-nutzen',
    }
  },
  // Energiebilanz rechnen
  (rng) => {
    const s = pick(rng, [
      {
        key: 'k7l3-en-bilanz-dynamo',
        q: 'Ein Nabendynamo erhält beim Fahren 60 J Bewegungsenergie und gibt 48 J elektrische Energie ab. Wie viel Energie verlässt ihn als Wärme?',
        value: 12,
        unit: 'J',
        explanation: 'E_Wärme = E_zu − E_elektrisch = 60 J − 48 J = 12 J.',
      },
      {
        key: 'k7l3-en-bilanz-akku',
        q: 'Ein Handy-Akku wird mit 40 kJ elektrischer Energie geladen, speichert aber nur 34 kJ chemisch. Wie viel Energie wurde in thermische Energie umgewandelt?',
        value: 6,
        unit: 'kJ',
        explanation: 'Der Rest ist Wärme: 40 kJ − 34 kJ = 6 kJ. Deshalb wird ein Ladegerät beim Laden warm.',
      },
      {
        key: 'k7l3-en-bilanz-sauger',
        q: 'Ein Staubsauger nimmt in einer Sekunde 800 J elektrische Energie auf. Davon werden 520 J für Gebläse und Luftstrom genutzt. Wie viel Energie geht als Wärme und Schall ab?',
        value: 280,
        unit: 'J',
        explanation: '800 J − 520 J = 280 J gehen als thermische Energie und Schall an die Umgebung.',
      },
    ])
    return val({ ...s, fachwissen: FW_EN.bilanz })
  },
  // Ursache → Wirkung
  (rng) =>
    causeTask(rng, {
      key: 'k7l3-en-ursache',
      q: 'Welche Umwandlung bewirkt der jeweilige Vorgang? Ordne zu.',
      pairs: [
        ['Wind dreht die Rotorblätter einer Anlage.', 'Es fließt elektrische Energie ins Netz.'],
        ['Strom fließt durch den Heizdraht einer Herdplatte.', 'Der Draht erwärmt sich und glüht.'],
        ['Licht fällt auf das Blatt einer Pflanze.', 'Es wird Stärke aufgebaut.'],
        ['Du reibst die Hände kräftig aneinander.', 'Die Hände werden warm.'],
      ],
      extra: 'Die Energie verschwindet spurlos.',
      leftTitle: 'Vorgang',
      rightTitle: 'Ergebnis',
      explanation:
        'Der Rotor treibt einen Generator an, der Strom erhitzt den Draht, das Licht liefert Energie für den Stärkeaufbau, und Reibung wandelt Bewegungs- in Wärmeenergie um.',
      fachwissen: FW_EN.ursache,
    }),
  // Energie „verbrauchen“, Perpetuum mobile, Rekuperation
  (rng) => {
    const s = pick(rng, [
      {
        key: 'k7l3-en-verbrauch',
        q: 'Man sagt: „Mein Smartphone verbraucht Energie.“ Was geschieht physikalisch?',
        correct: 'Die elektrische Energie wird in andere Formen umgewandelt, zum Beispiel Licht, Schall und Wärme.',
        wrong: [
          'Die Energie verschwindet endgültig.',
          'Die Energie wird in Masse umgewandelt.',
          'Die Energie bleibt für immer im Gerät gespeichert.',
        ],
        explanation: 'Energie geht nicht verloren: Das Display strahlt Licht ab, der Lautsprecher Schall, und das Gerät wird warm.',
        fachwissen: FW_EN.erhaltung,
      },
      {
        key: 'k7l3-en-perpetuum',
        q: 'Ein Erfinder behauptet, sein Schwungrad liefere dauerhaft mehr Energie, als es aufnimmt. Was sagt die Physik dazu?',
        correct: 'Das ist unmöglich: Die abgegebene Energie ist höchstens so groß wie die aufgenommene.',
        wrong: [
          'Das ist möglich, wenn das Rad groß genug gebaut wird.',
          'Das ist möglich, wenn man die Reibung ganz weglässt.',
          'Das ist möglich, wenn das Rad aus besonders leichtem Metall besteht.',
        ],
        explanation: 'Energie entsteht nicht aus dem Nichts. Selbst ohne Reibung könnte ein Rad nie mehr Energie abgeben, als in ihm steckt.',
        fachwissen: FW_EN.erhaltung,
      },
      {
        key: 'k7l3-en-rekuperation',
        q: 'Ein Elektroauto bremst und lädt dabei seinen Akku (Rekuperation). Welche Umwandlung findet statt?',
        correct: 'Bewegungsenergie → elektrische Energie → chemische Energie im Akku',
        wrong: [
          'chemische Energie → Bewegungsenergie → elektrische Energie',
          'elektrische Energie → thermische Energie in den Bremsen',
          'Lageenergie → Strahlungsenergie',
        ],
        explanation: 'Der Motor arbeitet als Generator: Die Bewegungsenergie wird zu Strom, der den Akku chemisch auflädt.',
        fachwissen: FW_EN.rekup,
      },
    ])
    return mc(rng, s)
  },
  // Energiebilanz Elektromotor als Säulendiagramm
  () =>
    bars({
      key: 'k7l3-en-bilanz-motor',
      q: 'Ein Elektromotor nimmt 600 J elektrische Energie auf und gibt davon 450 J als Bewegungsenergie ab. Trage ein: aufgenommene Energie, Bewegungsenergie und die Energie, die als Wärme abgegeben wird.',
      categories: ['aufgenommen', 'Bewegung', 'Wärme'],
      data: [600, 450, 150],
      yMax: 600,
      step: 50,
      yLabel: 'Energie in J',
      solution: 'aufgenommen 600 J, Bewegung 450 J, Wärme 150 J',
      explanation: 'Die Wärme ergibt sich aus der Bilanz: 600 J − 450 J = 150 J.',
      fachwissen: FW_EN.bilanz,
    }),
)

// ─── 3) Energieumwandlungsketten ─────────────────────────────────────────────

const FW_UM = {
  kette: fw(
    'Eine Energieumwandlungskette beschreibt, wie Energie nacheinander ihre Form wechselt. Jeder Pfeil steht für einen Wandler, zum Beispiel Turbine, Generator, Motor oder Solarzelle. Bei jedem Schritt geht ein Teil der Energie als thermische Energie in die Umgebung.',
    'Wikipedia: Energieumwandlung',
    `${WIKI}Energieumwandlung`,
  ),
  kraftwerk: fw(
    'In Wärmekraftwerken wird Brennstoff verbrannt oder gespalten, um Wasser zu verdampfen. Der Dampf treibt eine Turbine an, die Turbine einen Generator. So entsteht die Kette: Brennstoff-Energie, thermische Energie, Bewegungsenergie, elektrische Energie.',
    'Wikipedia: Wärmekraftwerk',
    `${WIKI}W%C3%A4rmekraftwerk`,
  ),
  pump: fw(
    'Ein Pumpspeicherkraftwerk speichert elektrische Energie als Lageenergie von Wasser: Bei Stromüberschuss pumpt es Wasser in ein hoch gelegenes Becken, bei Bedarf lässt es das Wasser über Turbinen wieder ab. Pro Umlauf gehen etwa ein Viertel bis ein Fünftel der Energie als Wärme verloren.',
    'Wikipedia: Pumpspeicherkraftwerk',
    `${WIKI}Pumpspeicherkraftwerk`,
  ),
  mechanik: fw(
    'Bei mechanischen Vorgängen wechselt die Energie zwischen Lage-, Spann- und Bewegungsenergie. Ein Springer auf dem Trampolin verliert beim Fallen Lageenergie, gewinnt Bewegungsenergie, spannt das Tuch (Spannenergie) und wird wieder nach oben beschleunigt.',
    'Wikipedia: Mechanische Energie',
    `${WIKI}Mechanische_Energie`,
  ),
  glied: fw(
    'Um eine Kette zu ergänzen, fragt man bei jedem Glied: Welcher Wandler folgt, und welche Energieform liefert er? Turbinen und Motoren liefern Bewegungsenergie, Generatoren elektrische Energie, Lampen Strahlungsenergie.',
    'Wikipedia: Energieumwandlung',
    `${WIKI}Energieumwandlung`,
  ),
  wertlos: fw(
    'Thermische Energie, die sich auf viele Körper verteilt hat, ist nur wenig wärmer als die Umgebung und lässt sich kaum noch nutzen. Man nennt diesen Übergang Energieentwertung. Die Energie ist nicht weg, aber nicht mehr nützlich einsetzbar.',
    'Wikipedia: Energieentwertung',
    `${WIKI}Energieentwertung`,
  ),
  verlust: fw(
    'Bei jedem Schritt einer Kette gilt: Aufgenommene Energie = nutzbare Energie + Wärmeverlust. Im Ganzen ist der Verlust die Differenz zwischen der Energie am Anfang und am Ende der Kette.',
    'Wikipedia: Energieerhaltungssatz',
    `${WIKI}Energieerhaltungssatz`,
  ),
} as const

const umwandlung: Topic['generate'] = mixedVariants(
  // Echte Ketten sortieren
  (rng) => {
    const s = pick(rng, [
      {
        key: 'k7l3-um-sort-kohle',
        q: 'Bringe die Energieumwandlungskette eines Kohlekraftwerks in die richtige Reihenfolge (erstes Glied zuerst).',
        labels: [
          'chemische Energie der Kohle',
          'thermische Energie des Wasserdampfs',
          'Bewegungsenergie der Turbine',
          'elektrische Energie aus dem Generator',
        ],
        solution: 'chemisch (Kohle) → thermisch (Dampf) → Bewegung (Turbine) → elektrisch',
        explanation: 'Die Kohle verbrennt und erhitzt Wasser. Der Dampf treibt die Turbine, die Turbine den Generator.',
        fachwissen: FW_UM.kraftwerk,
      },
      {
        key: 'k7l3-um-sort-solar',
        q: 'Ein Elektroauto wird mit Strom vom eigenen Hausdach geladen und fährt. Bringe die Kette in die richtige Reihenfolge (erstes Glied zuerst).',
        labels: [
          'Strahlungsenergie des Sonnenlichts',
          'elektrische Energie der Solarmodule',
          'chemische Energie im Akku des Autos',
          'Bewegungsenergie des fahrenden Autos',
        ],
        solution: 'Strahlung → elektrisch → chemisch (Akku) → Bewegung',
        explanation: 'Das Modul wandelt Licht in Strom, der Akku speichert ihn chemisch, der Motor macht daraus Bewegung.',
        fachwissen: FW_UM.kette,
      },
      {
        key: 'k7l3-um-sort-wind',
        q: 'Ein Toaster wird mit Strom aus einer Windkraftanlage betrieben. Bringe die Kette in die richtige Reihenfolge (erstes Glied zuerst).',
        labels: [
          'Bewegungsenergie der strömenden Luft',
          'Bewegungsenergie des Rotors',
          'elektrische Energie des Generators',
          'thermische Energie im Toaster',
        ],
        solution: 'Bewegung (Wind) → Bewegung (Rotor) → elektrisch → thermisch (Toaster)',
        explanation: 'Der Wind dreht den Rotor, der Generator macht Strom, im Toaster erhitzt der Strom die Heizdrähte.',
        fachwissen: FW_UM.kette,
      },
      {
        key: 'k7l3-um-sort-pump',
        q: 'Ein Pumpspeicherkraftwerk nimmt überschüssigen Strom auf und gibt ihn später wieder ab. Bringe die Kette in die richtige Reihenfolge (erstes Glied zuerst).',
        labels: [
          'elektrische Energie aus dem Netz',
          'Bewegungsenergie der Pumpe',
          'Lageenergie des Wassers im Oberbecken',
          'Bewegungsenergie des Wassers in der Turbine',
          'elektrische Energie für das Netz',
        ],
        solution: 'elektrisch → Pumpe → Lageenergie → Turbine → elektrisch',
        explanation: 'Der Pumpenmotor hebt Wasser nach oben; später treibt das herabströmende Wasser eine Turbine mit Generator an.',
        fachwissen: FW_UM.pump,
      },
      {
        key: 'k7l3-um-sort-trampolin',
        q: 'Eine Springerin lässt sich aus dem höchsten Punkt auf ein Trampolin fallen und wird wieder nach oben geschleudert. Bringe die Energieformen in die richtige Reihenfolge (erstes Glied zuerst).',
        labels: [
          'Lageenergie der Springerin oben',
          'Bewegungsenergie im Fall',
          'Spannenergie des eingedrückten Sprungtuchs',
          'Bewegungsenergie beim Hochschleudern',
        ],
        solution: 'Lage → Bewegung (Fall) → Spannenergie → Bewegung (Aufwärts)',
        explanation: 'Beim Fall wird aus Lage- Bewegungsenergie, das Tuch nimmt sie als Spannenergie auf und gibt sie als Bewegungsenergie zurück.',
        fachwissen: FW_UM.mechanik,
      },
      {
        key: 'k7l3-um-sort-armbrust',
        q: 'Eine Schützin spannt eine Armbrust und schießt auf eine Zielscheibe. Bringe die Energieformen in die richtige Reihenfolge (erstes Glied zuerst).',
        labels: [
          'chemische Energie in den Muskeln',
          'Spannenergie der gespannten Sehne',
          'Bewegungsenergie des Bolzens',
          'thermische Energie nach dem Einschlag',
        ],
        solution: 'chemisch → Spannenergie → Bewegung → thermisch',
        explanation: 'Die Muskeln spannen die Sehne, die Sehne beschleunigt den Bolzen, und beim Abbremsen im Ziel entsteht Wärme.',
        fachwissen: FW_UM.mechanik,
      },
      {
        key: 'k7l3-um-sort-fahrrad',
        q: 'Ein Fahrrad fährt abends mit eingeschaltetem Dynamolicht. Bringe die Kette von der Nahrung bis zum Licht in die richtige Reihenfolge (erstes Glied zuerst).',
        labels: [
          'chemische Energie der Nahrung',
          'Bewegungsenergie der Beine und Pedale',
          'elektrische Energie des Dynamos',
          'Strahlungsenergie des Scheinwerfers',
        ],
        solution: 'chemisch → Bewegung → elektrisch → Strahlung',
        explanation: 'Die Muskeln wandeln chemische Energie in Bewegung um, der Dynamo macht daraus Strom, und die Lampe strahlt Licht ab.',
        fachwissen: FW_UM.kette,
      },
      {
        key: 'k7l3-um-sort-wasserkraft',
        q: 'Ein Wasserkraftwerk an einem Stausee liefert Strom für eine Herdplatte. Bringe die Kette in die richtige Reihenfolge (erstes Glied zuerst).',
        labels: [
          'Lageenergie des Wassers im Stausee',
          'Bewegungsenergie des strömenden Wassers',
          'elektrische Energie des Generators',
          'thermische Energie der Herdplatte',
        ],
        solution: 'Lage → Bewegung → elektrisch → thermisch',
        explanation: 'Das herabströmende Wasser treibt die Turbine und den Generator an, der Strom erhitzt die Herdplatte.',
        fachwissen: FW_UM.kraftwerk,
      },
    ])
    return sortTask(rng, s)
  },
  // Fehlendes Kettenglied
  (rng) => {
    const s = pick(rng, [
      {
        key: 'k7l3-um-glied-motor',
        q: 'Kette: Sonnenlicht → Solarzelle → elektrische Energie → ? → Bewegungsenergie eines Modellautos. Welches Gerät steht an der Stelle des Fragezeichens?',
        correct: 'Elektromotor',
        wrong: ['Generator', 'Heizspirale', 'Dampfturbine'],
        explanation: 'Der Elektromotor wandelt elektrische Energie in Bewegungsenergie um.',
      },
      {
        key: 'k7l3-um-glied-kurbel',
        q: 'Kette bei einer Kurbel-Taschenlampe: Bewegungsenergie der Hand → ? → Strahlungsenergie der Lampe. Was steht dazwischen?',
        correct: 'elektrische Energie aus einem kleinen Generator',
        wrong: ['chemische Energie aus einer Batterie', 'Lageenergie der Kurbel', 'Spannenergie des Gehäuses'],
        explanation: 'Das Kurbeln dreht einen Generator, der Strom für die Lampe liefert.',
      },
      {
        key: 'k7l3-um-glied-spieluhr',
        q: 'Kette bei einer Spieluhr: Spannenergie der Feder → ? → Schall der Melodie. Was fehlt in der Mitte?',
        correct: 'Bewegungsenergie der Walze und der Zahnräder',
        wrong: ['elektrische Energie des Antriebs', 'chemische Energie der Feder', 'Strahlungsenergie des Gehäuses'],
        explanation: 'Die sich entspannende Feder dreht die Walze, deren Stifte die Zinken anzupfen und so Schall erzeugen.',
      },
      {
        key: 'k7l3-um-glied-kernkraft',
        q: 'Kette im Kernkraftwerk: Kernenergie → thermische Energie → ? → elektrische Energie. Welche Form steht an der Stelle des Fragezeichens?',
        correct: 'Bewegungsenergie der Turbine',
        wrong: ['Lageenergie des Dampfes', 'chemische Energie des Urans', 'Strahlungsenergie des Kühlturms'],
        explanation: 'Der erhitzte Wasserdampf versetzt die Turbine in Drehung, erst dann kann der Generator Strom erzeugen.',
      },
    ])
    return mc(rng, { ...s, fachwissen: FW_UM.glied })
  },
  // Energieentwertung
  (rng) =>
    mc(rng, {
      key: 'k7l3-um-entwertung',
      q: 'Am Ende einer Umwandlungskette ist die Umgebung ein wenig wärmer geworden. Warum lässt sich diese Wärme kaum noch nutzen?',
      correct: 'Sie hat sich auf viele Körper und Luft verteilt und ist nur wenig wärmer als die Umgebung.',
      wrong: [
        'Wärme ist gar keine Energieform.',
        'Die Energie ist bei der Umwandlung vernichtet worden.',
        'Wärme lässt sich nur in Bewegungsenergie, nie in andere Formen umwandeln.',
      ],
      explanation: 'Die Energie ist weiterhin vorhanden, aber so verteilt und so gering in der Temperatur, dass kein Wandler sie sinnvoll aufnehmen kann.',
      fachwissen: FW_UM.wertlos,
    }),
  // Verluste in der Kette rechnen
  (rng) => {
    const s = pick(rng, [
      {
        key: 'k7l3-um-verlust-pump',
        q: 'Ein Pumpspeicherkraftwerk nimmt zum Hochpumpen 100 MWh elektrische Energie auf und gibt später 75 MWh wieder ins Netz ab. Wie viele MWh gingen in der gesamten Kette als Wärme verloren?',
        value: 25,
        unit: 'MWh',
        explanation: '100 MWh − 75 MWh = 25 MWh Verlust (Pumpe, Rohre, Turbine, Generator).',
        fachwissen: FW_UM.verlust,
      },
      {
        key: 'k7l3-um-verlust-auto',
        q: 'Ein Elektroauto zieht beim Laden 20 kWh aus der Steckdose; im Akku sind danach 18 kWh gespeichert. Wie viel Energie ging beim Laden als Wärme verloren?',
        value: 2,
        unit: 'kWh',
        explanation: 'Verlust = 20 kWh − 18 kWh = 2 kWh, entstanden im Ladegerät und im Akku.',
        fachwissen: FW_UM.verlust,
      },
      {
        key: 'k7l3-um-verlust-zweistufig',
        q: 'Ein Windrad nimmt 400 kJ Bewegungsenergie aus dem Wind auf. Im Rotor und Getriebe gehen 100 kJ als Wärme verloren, im Generator weitere 60 kJ. Wie viel elektrische Energie gibt die Anlage am Ende ab?',
        value: 240,
        unit: 'kJ',
        explanation: 'Insgesamt gehen 100 kJ + 60 kJ = 160 kJ als Wärme verloren. Am Ende bleiben 400 kJ − 160 kJ = 240 kJ elektrische Energie.',
        fachwissen: FW_UM.verlust,
      },
    ])
    return val(s)
  },
  // Aussagen zum Pumpspeicherwerk
  () =>
    multi({
      key: 'k7l3-um-pump-aussagen',
      q: 'Welche Aussagen über die Energieumwandlungen im Pumpspeicherkraftwerk stimmen?',
      correct: [
        'Beim Hochpumpen wird elektrische Energie in Lageenergie des Wassers umgewandelt.',
        'Beim Ablassen treibt das fließende Wasser eine Turbine an.',
        'Bei jedem Schritt geht ein Teil der Energie als Wärme verloren.',
      ],
      wrong: [
        'Das Kraftwerk erzeugt dabei zusätzliche Energie.',
        'Das Wasser im Oberbecken besitzt keine Energie, weil es ruht.',
        'Aus 100 MWh Strom lassen sich später mehr als 100 MWh zurückgewinnen.',
      ],
      solution: 'Pumpen → Lageenergie, Turbine, Wärmeverluste.',
      explanation:
        'Ruhendes Wasser in der Höhe hat Lageenergie. Es kommt weniger Energie zurück als hineingesteckt wurde, denn Reibung und Wärmeverluste lassen sich nicht vermeiden.',
      fachwissen: FW_UM.pump,
    }),
  // Welche Energieformen kommen in der Kette vor?
  () =>
    multi({
      key: 'k7l3-um-eauto-formen',
      q: 'Ein Elektroauto wird an der Steckdose geladen und fährt dann los. Welche Energieformen treten in der gesamten Kette auf?',
      correct: ['elektrische Energie', 'chemische Energie im Akku', 'Bewegungsenergie', 'thermische Energie'],
      wrong: ['Kernenergie im Akku', 'Spannenergie der Reifen als Hauptform', 'Strahlungsenergie als Antrieb'],
      solution: 'elektrisch, chemisch, Bewegung, thermisch.',
      explanation:
        'Strom lädt den Akku (chemisch), der Motor erzeugt Bewegung, und überall entsteht Wärme. Kernenergie, Spannenergie und Strahlung spielen als Hauptformen keine Rolle.',
      fachwissen: FW_UM.kette,
      instruction: 'Tippe alle Energieformen der Kette:',
    }),
  // Welche Kette ist sinnvoll bzw. was fehlt?
  (rng) => {
    const s = pick(rng, [
      {
        key: 'k7l3-um-kette-richtig',
        q: 'Welche Energieumwandlungskette beschreibt eine Taschenlampe mit Batterie richtig?',
        correct: 'chemische Energie der Batterie → elektrische Energie → Strahlungsenergie',
        wrong: [
          'elektrische Energie → chemische Energie der Batterie → Strahlungsenergie',
          'Strahlungsenergie → elektrische Energie → chemische Energie',
          'chemische Energie der Batterie → Bewegungsenergie → Strahlungsenergie',
        ],
        explanation: 'Die Batterie liefert aus chemischer Energie Strom, die Lampe wandelt ihn in Licht um. Eine Bewegung ist nicht beteiligt.',
      },
      {
        key: 'k7l3-um-kette-fehler',
        q: 'Bei der Beschreibung eines Kohlekraftwerks wurde ein Glied der Kette vergessen: chemische Energie der Kohle → thermische Energie des Dampfes → ? → elektrische Energie. Was muss an der Stelle des Fragezeichens stehen?',
        correct: 'Bewegungsenergie von Turbine und Generator',
        wrong: ['Strahlungsenergie des Kühlturms', 'Lageenergie des Dampfes', 'Spannenergie der Rohrleitungen'],
        explanation: 'Zwischen Dampf und Strom steht die Drehbewegung: Der Dampf dreht die Turbine, und diese treibt den Generator an.',
      },
    ])
    return mc(rng, { ...s, fachwissen: FW_UM.glied })
  },
  // Übergang ↔ Bauteil
  (rng) =>
    pairsTask(rng, {
      key: 'k7l3-um-bauteile',
      q: 'Welches Bauteil stellt den jeweiligen Übergang in einer Kette her? Ordne zu.',
      pairs: [
        ['Strahlungsenergie → elektrische Energie', 'Solarzelle'],
        ['elektrische Energie → Bewegungsenergie', 'Elektromotor'],
        ['Bewegungsenergie → elektrische Energie', 'Generator'],
        ['elektrische Energie → thermische Energie', 'Heizspirale'],
      ],
      extra: 'Thermometer',
      explanation: 'Solarzelle, Motor, Generator und Heizspirale sind die typischen Wandler für diese vier Übergänge. Ein Thermometer misst nur.',
      fachwissen: FW_UM.glied,
    }),
)

// ─── 4) Wirkungsgrad ─────────────────────────────────────────────────────────

const FW_WG = {
  def: fw(
    'Der Wirkungsgrad η gibt an, welcher Anteil der zugeführten Energie genutzt wird: η = E_nutz / E_zu. Er wird meist in Prozent angegeben (η · 100 %) und hat keine Einheit. Da immer ein Teil als Wärme verloren geht, ist η kleiner als 100 %.',
    'Wikipedia: Wirkungsgrad',
    `${WIKI}Wirkungsgrad`,
  ),
  umstellen: fw(
    'Aus der Definition η = E_nutz / E_zu folgt durch Umstellen E_nutz = η · E_zu und E_zu = E_nutz / η. Der Verlust ist E_Verlust = E_zu − E_nutz. Rechne den Prozentwert vor dem Einsetzen in einen Faktor um: 85 % entsprechen 0,85.',
    'Wikipedia: Wirkungsgrad',
    `${WIKI}Wirkungsgrad`,
  ),
  diagramm: fw(
    'Ein Energieflussdiagramm zeigt die zugeführte Energie als breiten Pfeil, der sich in einen Nutzpfeil und einen Verlustpfeil aufteilt. Der Anteil des Nutzpfeils an der Gesamtbreite ist der Wirkungsgrad.',
    'Wikipedia: Sankey-Diagramm',
    `${WIKI}Sankey-Diagramm`,
  ),
  richtwerte: fw(
    'Typische Wirkungsgrade: Glühlampe (Licht) etwa 5 %, Benzinmotor etwa 25 bis 35 %, Dampfkraftwerk etwa 40 %, Solarmodul etwa 20 %, Elektromotor 80 bis 95 %. Elektromotoren sind also wesentlich effizienter als Verbrennungsmotoren.',
    'Wikipedia: Wirkungsgrad',
    `${WIKI}Wirkungsgrad`,
  ),
  gesamt: fw(
    'Arbeiten Geräte hintereinander, multiplizieren sich ihre Wirkungsgrade: η_ges = η₁ · η₂. Der Gesamtwirkungsgrad ist dadurch kleiner als der schlechteste Einzelwert. Dabei rechnet man mit den Faktoren, nicht mit den Prozentzahlen.',
    'Wikipedia: Wirkungsgrad',
    `${WIKI}Wirkungsgrad`,
  ),
  heizen: fw(
    'Der Wirkungsgrad hängt davon ab, welche Energie als Nutzen gilt. Ein Heizlüfter soll Wärme liefern, und auch die Bewegungsenergie des Ventilators wird am Ende zu Wärme, deshalb ist sein Wirkungsgrad für das Heizen nahezu 100 %. Eine Lampe soll dagegen Licht liefern, die entstehende Wärme ist Verlust.',
    'Wikipedia: Wirkungsgrad',
    `${WIKI}Wirkungsgrad`,
  ),
  aussagen: fw(
    'Wirkungsgrad und Energien hängen über η = E_nutz / E_zu zusammen. Weil nichts verloren geht, aber Wärme entsteht, gilt stets E_nutz ≤ E_zu. Ein Wirkungsgrad über 100 % würde bedeuten, dass ein Gerät Energie erzeugt.',
    'Wikipedia: Wirkungsgrad',
    `${WIKI}Wirkungsgrad`,
  ),
} as const

const wirkungsgrad: Topic['generate'] = mixedVariants(
  // η aus E_nutz und E_zu berechnen
  (rng) => {
    const s = pick(rng, [
      {
        key: 'k7l3-wg-pumpe',
        q: 'Eine Wasserpumpe nimmt 2 500 J elektrische Energie auf und fördert damit Wasser, was einer Nutzenergie von 1 800 J entspricht. Berechne den Wirkungsgrad.',
        value: 72,
        unit: '%',
        explanation: 'η = 1 800 J / 2 500 J = 0,72 = 72 %.',
      },
      {
        key: 'k7l3-wg-kraftwerk',
        q: 'Ein Dampfkraftwerk setzt 900 MJ Brennstoffenergie um und liefert 369 MJ elektrische Energie. Berechne den Wirkungsgrad.',
        value: 41,
        unit: '%',
        explanation: 'η = 369 MJ / 900 MJ = 0,41 = 41 %.',
      },
      {
        key: 'k7l3-wg-otto',
        q: 'Ein Benzinmotor nimmt aus dem Kraftstoff 60 MJ auf und gibt 15 MJ als Bewegungsenergie ab. Berechne den Wirkungsgrad.',
        value: 25,
        unit: '%',
        explanation: 'η = 15 MJ / 60 MJ = 0,25 = 25 %. Die übrigen 45 MJ werden als Wärme abgegeben.',
      },
      {
        key: 'k7l3-wg-solar',
        q: 'Auf ein Solarmodul fällt Strahlung mit der Leistung 1 000 W. Das Modul gibt 190 W elektrische Leistung ab. Berechne den Wirkungsgrad.',
        value: 19,
        unit: '%',
        explanation: 'Auch mit Leistungen gilt η = P_nutz / P_zu = 190 W / 1 000 W = 0,19 = 19 %.',
      },
      {
        key: 'k7l3-wg-akku',
        q: 'In einen Akku werden 50 Wh geladen, später können ihm 45 Wh entnommen werden. Berechne den Wirkungsgrad des Speichers.',
        value: 90,
        unit: '%',
        explanation: 'η = 45 Wh / 50 Wh = 0,90 = 90 %.',
      },
      {
        key: 'k7l3-wg-led',
        q: 'Eine LED-Lampe nimmt 8 W elektrische Leistung auf und strahlt 1,6 W als Licht ab. Berechne den Wirkungsgrad für das Licht.',
        value: 20,
        unit: '%',
        explanation: 'η = 1,6 W / 8 W = 0,20 = 20 %. Der Rest ist Wärme.',
      },
    ])
    return val({ ...s, fachwissen: FW_WG.def })
  },
  // Nutzenergie aus η
  (rng) => {
    const s = pick(rng, [
      {
        key: 'k7l3-wg-nutz-motor',
        q: 'Ein Elektromotor hat einen Wirkungsgrad von 85 % und nimmt 2 000 J elektrische Energie auf. Wie viel Bewegungsenergie gibt er ab?',
        value: 1700,
        unit: 'J',
        solution: '1 700 J',
        explanation: 'E_nutz = η · E_zu = 0,85 · 2 000 J = 1 700 J.',
      },
      {
        key: 'k7l3-wg-nutz-turbine',
        q: 'Eine Wasserturbine mit Generator hat einen Wirkungsgrad von 90 %. Dem Wasser werden 4 000 MJ Lageenergie entnommen. Wie viel elektrische Energie entsteht?',
        value: 3600,
        unit: 'MJ',
        solution: '3 600 MJ',
        explanation: 'E_nutz = 0,90 · 4 000 MJ = 3 600 MJ.',
      },
      {
        key: 'k7l3-wg-nutz-dynamo',
        q: 'Ein Nabendynamo arbeitet mit einem Wirkungsgrad von 60 %. Du trittst und führst ihm 150 J Bewegungsenergie zu. Wie viel elektrische Energie liefert er?',
        value: 90,
        unit: 'J',
        explanation: 'E_nutz = 0,60 · 150 J = 90 J.',
      },
    ])
    return val({ ...s, fachwissen: FW_WG.umstellen })
  },
  // Zugeführte Energie aus η und Nutzen
  (rng) => {
    const s = pick(rng, [
      {
        key: 'k7l3-wg-zu-kocher',
        q: 'Ein Wasserkocher hat einen Wirkungsgrad von 90 %. Das Wasser soll 360 kJ Wärme aufnehmen. Wie viel elektrische Energie muss zugeführt werden?',
        value: 400,
        unit: 'kJ',
        explanation: 'E_zu = E_nutz / η = 360 kJ / 0,90 = 400 kJ.',
      },
      {
        key: 'k7l3-wg-zu-kessel',
        q: 'Ein Gasheizkessel mit dem Wirkungsgrad 85 % soll an einem Tag 17 kWh Wärme für die Heizung liefern. Wie viel Gasenergie muss er dafür aufnehmen?',
        value: 20,
        unit: 'kWh',
        explanation: 'E_zu = 17 kWh / 0,85 = 20 kWh.',
      },
    ])
    return val({ ...s, fachwissen: FW_WG.umstellen })
  },
  // Verlustenergie aus η
  (rng) => {
    const s = pick(rng, [
      {
        key: 'k7l3-wg-verlust-lok',
        q: 'Eine historische Dampflokomotive hat einen Wirkungsgrad von nur 10 %. Dem Kessel werden 12 MJ Brennstoffenergie zugeführt. Wie viel Energie geht als Wärme verloren?',
        value: 10.8,
        unit: 'MJ',
        explanation: 'Nutzenergie 0,10 · 12 MJ = 1,2 MJ, Verlust 12 MJ − 1,2 MJ = 10,8 MJ.',
      },
      {
        key: 'k7l3-wg-verlust-gasmotor',
        q: 'Ein Gasmotor in einem Blockheizkraftwerk hat einen Wirkungsgrad von 36 % für die Bewegung. Er nimmt 500 kJ Gasenergie auf. Wie viel Energie wird nicht als Bewegungsenergie genutzt?',
        value: 320,
        unit: 'kJ',
        explanation: 'Nutzenergie 0,36 · 500 kJ = 180 kJ, ungenutzt bleiben 500 kJ − 180 kJ = 320 kJ.',
      },
    ])
    return val({ ...s, fachwissen: FW_WG.umstellen })
  },
  // η auf einer Skala einstellen
  (rng) => {
    const s = pick(rng, [
      {
        key: 'k7l3-wg-skala-motor',
        q: 'Ein Elektromotor nimmt 250 J auf und gibt 200 J Bewegungsenergie ab. Berechne den Wirkungsgrad und markiere ihn auf der Skala (in %).',
        value: 80,
        solution: '80 %',
        explanation: 'η = 200 J / 250 J = 0,8 = 80 %.',
      },
      {
        key: 'k7l3-wg-skala-heizung',
        q: 'Ein Heizkessel nimmt 40 kWh Gasenergie auf und gibt 36 kWh Wärme an das Heizwasser ab. Berechne den Wirkungsgrad und markiere ihn auf der Skala (in %).',
        value: 90,
        solution: '90 %',
        explanation: 'η = 36 kWh / 40 kWh = 0,9 = 90 %.',
      },
    ])
    return line({ ...s, min: 0, max: 100, step: 5, labelStep: 10, fachwissen: FW_WG.def })
  },
  // Energiebilanz als Säulendiagramm
  (rng) => {
    const s = pick(rng, [
      {
        key: 'k7l3-wg-bars-motor',
        q: 'Ein Elektromotor mit dem Wirkungsgrad 75 % nimmt 400 J elektrische Energie auf. Trage ein: zugeführte Energie, genutzte Energie und Verlust.',
        data: [400, 300, 100],
        yMax: 400,
        step: 50,
        solution: 'zugeführt 400 J, genutzt 300 J, Verlust 100 J',
        explanation: 'Genutzt: 0,75 · 400 J = 300 J. Verlust: 400 J − 300 J = 100 J.',
      },
      {
        key: 'k7l3-wg-bars-dynamo',
        q: 'Ein Dynamo mit dem Wirkungsgrad 50 % erhält 120 J Bewegungsenergie. Trage ein: zugeführte Energie, genutzte Energie und Verlust.',
        data: [120, 60, 60],
        yMax: 120,
        step: 20,
        solution: 'zugeführt 120 J, genutzt 60 J, Verlust 60 J',
        explanation: 'Genutzt: 0,5 · 120 J = 60 J. Der Verlust ist ebenfalls 60 J.',
      },
      {
        key: 'k7l3-wg-bars-benziner',
        q: 'Ein Benzinmotor mit dem Wirkungsgrad 30 % nimmt 200 J Energie aus dem Kraftstoff auf. Trage ein: zugeführte Energie, genutzte Energie und Verlust.',
        data: [200, 60, 140],
        yMax: 200,
        step: 20,
        solution: 'zugeführt 200 J, genutzt 60 J, Verlust 140 J',
        explanation: 'Genutzt: 0,30 · 200 J = 60 J. Verlust: 200 J − 60 J = 140 J.',
      },
    ])
    return bars({ ...s, categories: ['zugeführt', 'genutzt', 'Verlust'], yLabel: 'Energie in J', fachwissen: FW_WG.diagramm })
  },
  // Sortieren nach Wirkungsgrad
  (rng) => {
    const s = pick(rng, [
      {
        key: 'k7l3-wg-sort-richtwerte',
        q: 'Ordne die Energiewandler nach ihrem typischen Wirkungsgrad (kleinster zuerst).',
        labels: [
          'Glühlampe (als Lichtquelle)',
          'Benzinmotor im Pkw',
          'Dampfkraftwerk (insgesamt)',
          'Elektromotor im Haushalt',
        ],
        solution: 'Glühlampe (≈ 5 %) < Benzinmotor (≈ 30 %) < Dampfkraftwerk (≈ 40 %) < Elektromotor (≈ 90 %)',
        explanation: 'Die Glühlampe gibt fast alles als Wärme ab, Verbrennungsmotoren und Dampfkraftwerke bleiben unter 50 %, Elektromotoren erreichen etwa 90 %.',
        fachwissen: FW_WG.richtwerte,
      },
      {
        key: 'k7l3-wg-sort-rechnen',
        q: 'Vier Geräte nutzen die zugeführte Energie unterschiedlich gut. Ordne sie nach ihrem Wirkungsgrad (kleinster zuerst).',
        labels: [
          'Gerät D: 1 J genutzt von 4 J zugeführt',
          'Gerät A: 30 J genutzt von 100 J zugeführt',
          'Gerät B: 45 J genutzt von 60 J zugeführt',
          'Gerät C: 9 J genutzt von 10 J zugeführt',
        ],
        solution: 'D (25 %) < A (30 %) < B (75 %) < C (90 %)',
        explanation: 'D: 1/4 = 25 %, A: 30/100 = 30 %, B: 45/60 = 75 %, C: 9/10 = 90 %.',
        fachwissen: FW_WG.def,
      },
    ])
    return sortTask(rng, s)
  },
  // Typische Werte zuordnen
  (rng) =>
    pairsTask(rng, {
      key: 'k7l3-wg-paare-richtwerte',
      q: 'Ordne jedem Gerät seinen typischen Wirkungsgrad zu.',
      pairs: [
        ['Glühlampe (Licht)', 'etwa 5 %'],
        ['Benzinmotor', 'etwa 30 %'],
        ['Solarmodul', 'etwa 20 %'],
        ['Elektromotor', 'etwa 90 %'],
      ],
      extra: 'über 100 %',
      explanation: 'Die Werte stammen aus Messungen typischer Geräte. Ein Wirkungsgrad über 100 % ist physikalisch unmöglich.',
      fachwissen: FW_WG.richtwerte,
    }),
  // Begriffsfragen
  (rng) => {
    const s = pick(rng, [
      {
        key: 'k7l3-wg-einheit',
        q: 'Welche Einheit hat der Wirkungsgrad?',
        correct: 'keine – er ist ein Verhältnis zweier Energien und wird oft in Prozent angegeben',
        wrong: ['Joule, weil er eine Energie angibt', 'Watt, weil er etwas über die Geschwindigkeit der Umwandlung aussagt', 'Prozent pro Sekunde'],
        explanation: 'Joule geteilt durch Joule kürzt sich weg, übrig bleibt eine Zahl, die man als Prozentwert angibt.',
        fachwissen: FW_WG.def,
      },
      {
        key: 'k7l3-wg-heizluefter',
        q: 'Ein Heizlüfter soll einen Raum wärmen. Welcher Wirkungsgrad ist für das Heizen realistisch?',
        correct: 'nahezu 100 %, weil fast die ganze elektrische Energie zu Wärme wird',
        wrong: ['etwa 50 %, weil die Hälfte im Ventilator verloren geht', 'etwa 20 %, wie bei einer LED-Lampe', 'über 100 %, weil er Energie hinzugewinnt'],
        explanation: 'Beim Heizlüfter ist die Wärme der Nutzen. Auch die Ventilatorenergie endet als Wärme im Raum.',
        fachwissen: FW_WG.heizen,
      },
    ])
    return mc(rng, s)
  },
  // Aussagen zum Wirkungsgrad
  () =>
    multi({
      key: 'k7l3-wg-aussagen',
      q: 'Welche Aussagen zum Wirkungsgrad sind richtig?',
      correct: [
        'Aus η und E_zu lässt sich die Nutzenergie berechnen: E_nutz = η · E_zu.',
        'Die Energie E_zu − E_nutz geht meist als Wärme an die Umgebung.',
        'Ein Wirkungsgrad von 0,6 entspricht 60 %.',
      ],
      wrong: [
        'Ein Gerät mit hohem Preis hat immer einen Wirkungsgrad über 100 %.',
        'Der Wirkungsgrad wird in Joule gemessen.',
        'E_nutz kann größer sein als E_zu, wenn das Gerät gut gebaut ist.',
      ],
      solution: 'E_nutz = η·E_zu, Rest als Wärme, 0,6 = 60 %.',
      explanation: 'Die Nutzenergie kann nie größer sein als die zugeführte Energie. η ist eine Zahl ohne Einheit.',
      fachwissen: FW_WG.aussagen,
    }),
  // Gesamtwirkungsgrad hintereinander geschalteter Geräte
  (rng) => {
    const s = pick(rng, [
      {
        key: 'k7l3-wg-gesamt-pumpe',
        q: 'Ein Elektromotor (η = 90 %) treibt eine Pumpe (η = 70 %) an. Wie groß ist der Gesamtwirkungsgrad der Anlage?',
        value: 63,
        unit: '%',
        explanation: 'η_ges = 0,90 · 0,70 = 0,63 = 63 %.',
      },
      {
        key: 'k7l3-wg-gesamt-licht',
        q: 'Ein Nabendynamo (η = 60 %) versorgt eine LED-Lampe (η = 20 % für das Licht). Wie groß ist der Gesamtwirkungsgrad von der Bewegung bis zum Licht?',
        value: 12,
        unit: '%',
        explanation: 'η_ges = 0,60 · 0,20 = 0,12 = 12 %.',
      },
    ])
    return val({ ...s, fachwissen: FW_WG.gesamt })
  },
  // Wert aus dem Energieflussdiagramm
  (rng) => {
    const s = pick(rng, [
      {
        key: 'k7l3-wg-diagramm-benzin',
        q: 'Das Diagramm zeigt den Energiefluss eines Benzinmotors. Dem Motor werden 200 kJ Energie aus dem Kraftstoff zugeführt. Wie viel Energie wird als Bewegung genutzt?',
        eta: 30,
        inputLabel: 'Benzin',
        usefulLabel: 'Bewegung',
        wasteLabel: 'Wärme',
        value: 60,
        unit: 'kJ',
        explanation: 'Das Diagramm zeigt η = 30 %: E_nutz = 0,30 · 200 kJ = 60 kJ.',
      },
      {
        key: 'k7l3-wg-diagramm-motor',
        q: 'Das Diagramm zeigt den Energiefluss eines Elektromotors. Ihm werden 200 J elektrische Energie zugeführt. Wie viel Bewegungsenergie gibt er ab?',
        eta: 85,
        inputLabel: 'Strom',
        usefulLabel: 'Bewegung',
        wasteLabel: 'Wärme',
        value: 170,
        unit: 'J',
        explanation: 'Das Diagramm zeigt η = 85 %: E_nutz = 0,85 · 200 J = 170 J.',
      },
    ])
    return val({
      key: s.key,
      q: s.q,
      value: s.value,
      unit: s.unit,
      explanation: s.explanation,
      fachwissen: FW_WG.diagramm,
      visualContent: energyFlowSvg({
        inputLabel: s.inputLabel,
        usefulLabel: s.usefulLabel,
        wasteLabel: s.wasteLabel,
        usefulPct: s.eta,
      }),
    })
  },
)

// ─── 5) Leistung P = E/t ─────────────────────────────────────────────────────

const FW_LE = {
  formel: fw(
    'Die Leistung P gibt an, wie schnell Energie umgewandelt wird: P = E / t. Umgestellt gilt E = P · t und t = E / P. Die Einheit ist das Watt: 1 W = 1 J / 1 s, außerdem 1 kW = 1 000 W.',
    'Wikipedia: Leistung (Physik)',
    `${WIKI}Leistung_(Physik)`,
  ),
  kwh: fw(
    'Die Energie, die Haushaltsgeräte aufnehmen, wird in Kilowattstunden angegeben: 1 kWh ist die Energie, die ein Gerät mit 1 kW in 1 h umsetzt (E = P · t). Es gilt 1 kWh = 1 000 Wh = 3 600 000 J = 3,6 MJ. Stromzähler messen Energie in kWh, nicht die Leistung.',
    'Wikipedia: Kilowattstunde',
    `${WIKI}Kilowattstunde`,
  ),
  geraete: fw(
    'Typische Leistungen: LED-Lampe 5 bis 10 W, Fernseher etwa 100 W, Staubsauger etwa 700 W, Wasserkocher etwa 2 000 W, Wallbox für Elektroautos 11 kW. Auf dem Typenschild eines Geräts steht seine Leistung in W oder kW.',
    'Wikipedia: Leistung (Physik)',
    `${WIKI}Leistung_(Physik)`,
  ),
  hub: fw(
    'Wird eine Last gehoben, nimmt ihre Lageenergie zu. Teilt man diese Energiezunahme durch die Hubzeit, erhält man die Leistung: P = E / t. Der Mensch kann kurzzeitig 200 bis 300 W leisten, dauerhaft nur etwa 100 W.',
    'Wikipedia: Leistung (Physik)',
    `${WIKI}Leistung_(Physik)`,
  ),
  vergleich: fw(
    'Leistung und Energie sind verschiedene Größen: Die Energie sagt, wie viel umgewandelt wird, die Leistung, wie schnell. Bei gleicher Energie bedeutet die halbe Zeit die doppelte Leistung; bei gleicher Leistung bedeutet die doppelte Zeit die doppelte Energie.',
    'Wikipedia: Leistung (Physik)',
    `${WIKI}Leistung_(Physik)`,
  ),
  mensch: fw(
    'Auch der Mensch setzt ständig Energie um. Im Ruhezustand beträgt seine Leistung etwa 80 W (Grundumsatz). Über E = P · t lässt sich damit der Tagesbedarf berechnen, der etwa dem Energiegehalt der Nahrung eines Tages entspricht.',
    'Wikipedia: Grundumsatz',
    `${WIKI}Grundumsatz`,
  ),
} as const

const leistung: Topic['generate'] = mixedVariants(
  // Energie aus Leistung und Zeit (Wh/kWh)
  (rng) => {
    const s = pick(rng, [
      {
        key: 'k7l3-le-e-foehn',
        q: 'Ein Haartrockner mit der Leistung 1 800 W läuft 10 Minuten. Wie viel Energie nimmt er auf?',
        value: 0.3,
        unit: 'kWh',
        explanation: '10 min = 1/6 h und 1 800 W = 1,8 kW. E = P · t = 1,8 kW · 1/6 h = 0,3 kWh.',
      },
      {
        key: 'k7l3-le-e-fernseher',
        q: 'Ein Fernseher mit 100 W Leistungsaufnahme läuft 4 Stunden. Wie viel Energie nimmt er auf?',
        value: 0.4,
        unit: 'kWh',
        explanation: 'E = P · t = 0,1 kW · 4 h = 0,4 kWh.',
      },
      {
        key: 'k7l3-le-e-laptop',
        q: 'Ein Laptop mit 45 W Leistung wird 8 Stunden lang betrieben. Wie viele Wattstunden nimmt er auf?',
        value: 360,
        unit: 'Wh',
        solution: '360 Wh',
        explanation: 'E = P · t = 45 W · 8 h = 360 Wh.',
      },
      {
        key: 'k7l3-le-e-led',
        q: 'Eine LED-Lampe mit 9 W leuchtet an einem Abend 5 Stunden lang. Wie viele Wattstunden nimmt sie auf?',
        value: 45,
        unit: 'Wh',
        explanation: 'E = 9 W · 5 h = 45 Wh.',
      },
      {
        key: 'k7l3-le-e-wallbox',
        q: 'Ein Elektroauto wird 3 Stunden lang an einer Wallbox mit 11 kW geladen. Wie viel Energie wird dabei umgesetzt?',
        value: 33,
        unit: 'kWh',
        explanation: 'E = P · t = 11 kW · 3 h = 33 kWh.',
      },
    ])
    return val({ ...s, fachwissen: FW_LE.kwh })
  },
  // Leistung berechnen (J und s)
  (rng) => {
    const s = pick(rng, [
      {
        key: 'k7l3-le-p-toaster',
        q: 'Ein Toaster wandelt in 2 Minuten 96 kJ elektrische Energie um. Welche Leistung hat er?',
        value: 800,
        unit: 'W',
        explanation: '96 kJ = 96 000 J und 2 min = 120 s. P = E / t = 96 000 J / 120 s = 800 W.',
      },
      {
        key: 'k7l3-le-p-mikrowelle',
        q: 'Eine Mikrowelle gibt in 90 Sekunden 108 kJ Energie ab. Welche Leistung hat sie?',
        value: 1200,
        unit: 'W',
        explanation: 'P = 108 000 J / 90 s = 1 200 W.',
      },
      {
        key: 'k7l3-le-p-rad',
        q: 'Eine Radfahrerin gibt in 2 Minuten 18 kJ Energie an die Pedale ab. Welche Leistung bringt sie auf?',
        value: 150,
        unit: 'W',
        explanation: 'P = 18 000 J / 120 s = 150 W.',
      },
    ])
    return val({ ...s, fachwissen: FW_LE.formel })
  },
  // Zeit berechnen
  (rng) => {
    const s = pick(rng, [
      {
        key: 'k7l3-le-t-kocher',
        q: 'Ein Wasserkocher (2 000 W) soll dem Wasser 300 kJ Energie zuführen, ohne Verluste zu berücksichtigen. Wie lange dauert das?',
        value: 150,
        unit: 's',
        explanation: 't = E / P = 300 000 J / 2 000 W = 150 s.',
      },
      {
        key: 'k7l3-le-t-ladegeraet',
        q: 'Ein Handy-Ladegerät liefert 10 W. Der Akku soll 54 kJ aufnehmen. Wie viele Minuten dauert das Laden, wenn man Verluste vernachlässigt?',
        value: 90,
        unit: 'min',
        explanation: 't = 54 000 J / 10 W = 5 400 s = 90 min.',
      },
    ])
    return val({ ...s, fachwissen: FW_LE.formel })
  },
  // Energie in Joule aus Leistung und Zeit
  (rng) => {
    const s = pick(rng, [
      {
        key: 'k7l3-le-kj-kocher',
        q: 'Ein Wasserkocher mit 2 200 W läuft 2 Minuten. Wie viel Energie wandelt er um? Gib das Ergebnis in Kilojoule an.',
        value: 264,
        unit: 'kJ',
        explanation: 't = 120 s. E = P · t = 2 200 W · 120 s = 264 000 J = 264 kJ.',
      },
      {
        key: 'k7l3-le-kj-mensch',
        q: 'Ein ruhender Mensch setzt mit der Leistung 80 W Energie um. Wie viele Kilojoule sind das an einem ganzen Tag (86 400 s)?',
        value: 6912,
        unit: 'kJ',
        explanation: 'E = 80 W · 86 400 s = 6 912 000 J = 6 912 kJ. Das entspricht etwa 1 650 kcal.',
        fachwissen: FW_LE.mensch,
      },
    ])
    return val({ fachwissen: FW_LE.formel, ...s })
  },
  // kWh ↔ MJ
  (rng) => {
    const s = pick(rng, [
      {
        key: 'k7l3-le-umrech-kwh',
        q: 'Ein Haushalt verbraucht an einem Tag 8 kWh elektrische Energie. Wie viele Megajoule sind das?',
        value: 28.8,
        unit: 'MJ',
        explanation: '1 kWh = 3,6 MJ, also 8 · 3,6 MJ = 28,8 MJ.',
      },
      {
        key: 'k7l3-le-umrech-mj',
        q: 'Ein Gasbrenner setzt 18 MJ Wärme um. Wie viele Kilowattstunden sind das?',
        value: 5,
        unit: 'kWh',
        explanation: '18 MJ : 3,6 MJ/kWh = 5 kWh.',
      },
    ])
    return val({ ...s, fachwissen: FW_LE.kwh })
  },
  // Leistung beim Heben (Energiezunahme gegeben)
  (rng) => {
    const s = pick(rng, [
      {
        key: 'k7l3-le-hub-kran',
        q: 'Ein Baukran hebt in 10 s eine Last so hoch, dass ihre Lageenergie dabei um 300 kJ zunimmt. Welche Leistung bringt der Kran auf? Gib sie in Kilowatt an.',
        value: 30,
        unit: 'kW',
        explanation: 'Die zugeführte Energie ist die Zunahme der Lageenergie. P = E / t = 300 000 J / 10 s = 30 000 W = 30 kW.',
      },
      {
        key: 'k7l3-le-hub-schuelerin-lageenergie',
        q: 'Beim Treppensteigen nimmt die Lageenergie einer Schülerin um 2 000 J zu. Sie braucht dafür 8 s. Welche Leistung bringt sie dabei auf?',
        value: 250,
        unit: 'W',
        explanation: 'Die Lageenergie nimmt um 2 000 J zu. P = E / t = 2 000 J / 8 s = 250 W.',
      },
    ])
    return val({ ...s, fachwissen: FW_LE.hub })
  },
  // Säulendiagramm: Energie von Geräten
  () =>
    bars({
      key: 'k7l3-le-bars-abend',
      q: 'Vier Geräte laufen einen Abend lang jeweils 5 Stunden: eine LED-Lampe (10 W), ein Radio (20 W), ein Laptop (50 W) und ein Fernseher (100 W). Trage die aufgenommene Energie jedes Geräts in Wattstunden ein.',
      categories: ['LED-Lampe', 'Radio', 'Laptop', 'Fernseher'],
      data: [50, 100, 250, 500],
      yMax: 500,
      step: 50,
      yLabel: 'Energie in Wh',
      solution: 'LED-Lampe 50 Wh, Radio 100 Wh, Laptop 250 Wh, Fernseher 500 Wh',
      explanation: 'E = P · 5 h: 10 W · 5 h = 50 Wh, 20 W · 5 h = 100 Wh, 50 W · 5 h = 250 Wh, 100 W · 5 h = 500 Wh.',
      fachwissen: FW_LE.kwh,
    }),
  // Leistung auf einer Skala einstellen
  (rng) => {
    const s = pick(rng, [
      {
        key: 'k7l3-le-skala-herd',
        q: 'Eine Herdplatte wandelt in 60 s genau 90 kJ elektrische Energie um. Berechne ihre Leistung und markiere sie auf der Skala (in kW).',
        value: 1.5,
        solution: '1,5 kW',
        explanation: 'P = 90 000 J / 60 s = 1 500 W = 1,5 kW.',
      },
      {
        key: 'k7l3-le-skala-toaster',
        q: 'Ein Brötchenröster wandelt in 60 s genau 48 kJ elektrische Energie um. Berechne seine Leistung und markiere sie auf der Skala (in kW).',
        value: 0.8,
        solution: '0,8 kW',
        explanation: 'P = 48 000 J / 60 s = 800 W = 0,8 kW.',
      },
    ])
    return line({ ...s, min: 0, max: 3, step: 0.1, decimals: 1, labelStep: 0.5, fachwissen: FW_LE.formel })
  },
  // Geräte ↔ typische Leistung
  (rng) => {
    const set = pick(rng, [
      {
        key: 'k7l3-le-paare-a',
        q: 'Ordne jedem Gerät seine typische Leistung zu.',
        pairs: [
          ['LED-Lampe', 'etwa 8 W'],
          ['Fernseher', 'etwa 100 W'],
          ['Staubsauger', 'etwa 700 W'],
          ['Wasserkocher', 'etwa 2 000 W'],
        ] as const,
        extra: 'etwa 50 000 W',
        explanation: 'Geräte, die Wärme erzeugen oder Luft bewegen, brauchen viel mehr Leistung als Lampen und Elektronik.',
      },
      {
        key: 'k7l3-le-paare-b',
        q: 'Welche Leistung passt zu welchem Vorgang oder Gerät? Ordne zu.',
        pairs: [
          ['Handy-Ladegerät', 'etwa 10 W'],
          ['Mensch in Ruhe', 'etwa 80 W'],
          ['Haartrockner', 'etwa 1 800 W'],
          ['Wallbox für Elektroautos', 'etwa 11 kW'],
        ] as const,
        extra: 'etwa 500 W',
        explanation: 'Der ruhende Mensch benötigt etwa 80 W, ein Ladegerät nur 10 W, der Haartrockner viel mehr und die Wallbox noch deutlich mehr.',
      },
    ])
    return pairsTask(rng, { ...set, fachwissen: FW_LE.geraete })
  },
  // Sortieren
  (rng) => {
    const s = pick(rng, [
      {
        key: 'k7l3-le-sort-leistung',
        q: 'Ordne die Geräte nach ihrer typischen Leistung (kleinste zuerst).',
        labels: ['Handy-Ladegerät', 'Fernseher', 'Staubsauger', 'Wasserkocher', 'Wallbox für Elektroautos'],
        solution: 'Ladegerät (10 W) < Fernseher (100 W) < Staubsauger (700 W) < Wasserkocher (2 kW) < Wallbox (11 kW)',
        explanation: 'Die Leistungen steigen von etwa 10 W über 100 W und 700 W bis 2 kW und 11 kW.',
        fachwissen: FW_LE.geraete,
      },
      {
        key: 'k7l3-le-sort-energie',
        q: 'Vier Geräte laufen unterschiedlich lange. Ordne sie nach der Energie, die sie dabei aufnehmen (kleinste zuerst).',
        labels: [
          'Laptop-Netzteil mit 40 W, 30 min',
          'Wasserkocher mit 2 kW, 3 min',
          'Toaster mit 800 W, 15 min',
          'Router mit 10 W, 24 h',
        ],
        solution: '20 Wh < 100 Wh < 200 Wh < 240 Wh',
        explanation: 'Netzteil: 40 W · 0,5 h = 20 Wh. Wasserkocher: 2 000 W · 0,05 h = 100 Wh. Toaster: 800 W · 0,25 h = 200 Wh. Router: 10 W · 24 h = 240 Wh.',
        fachwissen: FW_LE.kwh,
      },
    ])
    return sortTask(rng, s)
  },
  // Begriffe und Vergleiche
  (rng) => {
    const s = pick(rng, [
      {
        key: 'k7l3-le-pumpen',
        q: 'Zwei Pumpen füllen dasselbe Becken. Pumpe A braucht dafür 5 Minuten, Pumpe B 10 Minuten. Was gilt?',
        correct: 'Pumpe A hat die doppelte Leistung.',
        wrong: ['Pumpe B hat die doppelte Leistung.', 'Beide haben dieselbe Leistung, weil die Arbeit gleich ist.', 'Pumpe A hat die halbe Energie umgesetzt.'],
        explanation: 'Gleiche Energie in der halben Zeit bedeutet die doppelte Leistung (P = E / t).',
        fachwissen: FW_LE.vergleich,
      },
      {
        key: 'k7l3-le-kwh-einheit',
        q: 'Auf der Stromrechnung steht „Verbrauch: 2 400 kWh“. Welche Größe ist das?',
        correct: 'Energie; 1 kWh entspricht 3,6 MJ',
        wrong: ['Leistung; 1 kWh entspricht 1 000 W', 'Zeit; 1 kWh entspricht 1 h', 'Spannung; 1 kWh entspricht 1 000 V'],
        explanation: 'Kilowatt mal Stunde ergibt eine Energie. Die Leistung hätte die Einheit W oder kW.',
        fachwissen: FW_LE.kwh,
      },
      {
        key: 'k7l3-le-gleiche-energie',
        q: 'Ein Gerät mit 100 W läuft 10 Stunden, ein anderes mit 1 000 W läuft 1 Stunde. Welches nimmt mehr Energie auf?',
        correct: 'Beide nehmen gleich viel auf, nämlich je 1 kWh.',
        wrong: ['Das 1 000-W-Gerät, weil es die größere Leistung hat.', 'Das 100-W-Gerät, weil es länger läuft.', 'Das lässt sich ohne die Spannung nicht sagen.'],
        explanation: '100 W · 10 h = 1 000 Wh = 1 kWh und 1 000 W · 1 h = 1 000 Wh = 1 kWh.',
        fachwissen: FW_LE.kwh,
      },
    ])
    return mc(rng, s)
  },
  // Aussagen zu kWh
  () =>
    multi({
      key: 'k7l3-le-kwh-aussagen',
      q: 'Welche Aussagen über die Kilowattstunde (kWh) sind richtig?',
      correct: [
        '1 kWh ist die Energie, die ein Gerät mit 1 kW in einer Stunde umsetzt.',
        'Ein Stromzähler zeigt Energie an, nicht Leistung.',
        '1 kWh entspricht 3 600 000 J.',
      ],
      wrong: [
        'Die Kilowattstunde ist eine Einheit der Leistung.',
        '1 kWh entspricht 1 000 J.',
        'Je länger ein Gerät läuft, desto größer wird seine Leistung.',
      ],
      solution: '1 kW · 1 h, Zähler misst Energie, 3,6 MJ.',
      explanation: 'Die Laufzeit ändert die aufgenommene Energie, nicht die Leistung des Geräts.',
      fachwissen: FW_LE.kwh,
    }),
  // Änderung → Folge
  (rng) =>
    causeTask(rng, {
      key: 'k7l3-le-ursache',
      q: 'Was folgt aus der jeweiligen Änderung? Ordne zu.',
      pairs: [
        ['Gleiche Energie wird in halber Zeit umgesetzt.', 'Die Leistung verdoppelt sich.'],
        ['Ein Gerät läuft bei gleicher Leistung doppelt so lange.', 'Es nimmt doppelt so viel Energie auf.'],
        ['In gleicher Zeit wird dreimal so viel Energie umgesetzt.', 'Die Leistung ist dreimal so groß.'],
        ['Gleiche Energie wird in doppelter Zeit umgesetzt.', 'Die Leistung halbiert sich.'],
      ],
      extra: 'Die Leistung bleibt gleich.',
      leftTitle: 'Änderung',
      rightTitle: 'Folge',
      explanation: 'P = E / t: Mehr Energie oder weniger Zeit erhöhen die Leistung, mehr Zeit senkt sie. E = P · t: Doppelte Zeit bedeutet doppelte Energie.',
      fachwissen: FW_LE.vergleich,
    }),
)

// ─── 6) Energie sparen ───────────────────────────────────────────────────────

const FW_SP = {
  kosten: fw(
    'Die Stromkosten ergeben sich aus der Energie in Kilowattstunden und dem Preis je kWh: Kosten = E · Preis. Die Energie berechnet man aus E = P · t, wobei die Leistung in kW und die Zeit in h einzusetzen sind. Typische Haushaltspreise liegen bei 0,30 € bis 0,40 € je kWh.',
    'Wikipedia: Kilowattstunde',
    `${WIKI}Kilowattstunde`,
  ),
  standby: fw(
    'Geräte im Bereitschaftsbetrieb (Standby) nehmen rund um die Uhr Leistung auf, auch wenn sie nichts leisten. Ein Jahr hat 8 760 Stunden; schon 10 W Dauerleistung ergeben 87,6 kWh. Schaltbare Steckdosenleisten trennen die Geräte vollständig vom Netz.',
    'Wikipedia: Standby',
    `${WIKI}Standby`,
  ),
  heizung: fw(
    'Heizenergie sparen heißt, Wärmeverluste zu verringern und nicht zu überheizen. Als Faustregel spart 1 °C weniger Raumtemperatur etwa 6 % der Heizenergie. Dämmung, geschlossene Rollläden in der Nacht und Stoßlüften verringern die Wärmeverluste.',
    'Wikipedia: Energieeinsparung',
    `${WIKI}Energieeinsparung`,
  ),
  effizienz: fw(
    'Ein höherer Wirkungsgrad spart Energie: Für dieselbe Nutzenergie wird weniger Energie zugeführt, E_zu = E_nutz / η. Die Differenz der zugeführten Energien von altem und neuem Gerät ist die Einsparung. Energieeffizienzklassen auf Geräten zeigen, wie wenig Energie ein Gerät für denselben Nutzen braucht.',
    'Wikipedia: Energieeffizienz',
    `${WIKI}Energieeffizienz`,
  ),
  amortisation: fw(
    'Teurere, sparsame Geräte zahlen sich nach einer bestimmten Zeit aus (Amortisation): Zeit = Mehrpreis / jährliche Ersparnis. Bei einer Ersparnis von 12 € im Jahr dauert es für einen Mehrpreis von 6 € ein halbes Jahr.',
    'Wikipedia: Amortisation',
    `${WIKI}Amortisation`,
  ),
  kwk: fw(
    'Bei der Kraft-Wärme-Kopplung wird die Abwärme eines Kraftwerks als Fernwärme zum Heizen genutzt, statt sie über Kühltürme abzugeben. So wird ein großer Teil der Brennstoffenergie genutzt, in der Summe aus Strom und Wärme oft über 80 %.',
    'Wikipedia: Kraft-Wärme-Kopplung',
    `${WIKI}Kraft-W%C3%A4rme-Kopplung`,
  ),
  verhalten: fw(
    'Sparsames Verhalten verringert die zugeführte Energie bei gleichem Nutzen: Geräte ausschalten, nur die benötigte Wassermenge erhitzen, Wärmeverluste vermeiden. Welche Maßnahme am meisten bringt, zeigt erst die Rechnung E = P · t.',
    'Wikipedia: Energieeinsparung',
    `${WIKI}Energieeinsparung`,
  ),
  kuehlen: fw(
    'Kühlgeräte pumpen Wärme aus ihrem Innenraum nach außen und brauchen dafür elektrische Energie. Je mehr Wärme von außen eindringt, desto mehr Energie braucht das Gerät. Eisschichten und Wärmequellen in der Nähe erhöhen den Bedarf.',
    'Wikipedia: Kühlschrank',
    `${WIKI}K%C3%BChlschrank`,
  ),
} as const

const sparen: Topic['generate'] = mixedVariants(
  // Stromkosten berechnen (Geldformat)
  (rng) => {
    const s = pick(rng, [
      {
        key: 'k7l3-sp-kosten-backofen',
        q: 'Ein Backofen mit 2,4 kW Leistung läuft 50 Minuten. Eine Kilowattstunde kostet 0,35 €. Wie viel kostet der Backvorgang?',
        value: 0.7,
        explanation: '50 min = 5/6 h. E = 2,4 kW · 5/6 h = 2,0 kWh. Kosten: 2,0 kWh · 0,35 €/kWh = 0,70 €.',
      },
      {
        key: 'k7l3-sp-kosten-warmhalten',
        q: 'Die Warmhalteplatte einer Kaffeemaschine hat 100 W und ist jeden Tag 2 Stunden eingeschaltet, 365 Tage im Jahr. Eine kWh kostet 0,35 €. Wie hoch sind die jährlichen Kosten?',
        value: 25.55,
        explanation: 'E = 0,1 kW · 2 h · 365 = 73 kWh. Kosten: 73 kWh · 0,35 €/kWh = 25,55 €.',
      },
      {
        key: 'k7l3-sp-kosten-router',
        q: 'Ein WLAN-Router nimmt rund um die Uhr 10 W auf. Das Jahr hat 8 760 Stunden, eine kWh kostet 0,35 €. Was kostet der Router im Jahr?',
        value: 30.66,
        explanation: 'E = 0,01 kW · 8 760 h = 87,6 kWh. Kosten: 87,6 kWh · 0,35 €/kWh = 30,66 €.',
      },
      {
        key: 'k7l3-sp-kosten-waesche',
        q: 'Ein Waschgang bei 60 °C braucht 1,2 kWh, bei 30 °C nur 0,5 kWh. Eine kWh kostet 0,40 €. Wie viel spart man pro Waschgang, wenn man bei 30 °C wäscht?',
        value: 0.28,
        explanation: 'Differenz: 1,2 kWh − 0,5 kWh = 0,7 kWh. Ersparnis: 0,7 kWh · 0,40 €/kWh = 0,28 €.',
      },
      {
        key: 'k7l3-sp-kosten-halogen',
        q: 'Eine 50-W-Halogenlampe wird durch eine 7-W-LED ersetzt. Die Lampe brennt im Jahr 1 000 Stunden, eine kWh kostet 0,35 €. Wie viel Stromkosten spart man im Jahr?',
        value: 15.05,
        explanation: 'Leistungsunterschied 43 W = 0,043 kW. E = 0,043 kW · 1 000 h = 43 kWh. Ersparnis: 43 kWh · 0,35 €/kWh = 15,05 €.',
      },
      {
        key: 'k7l3-sp-kosten-heizung',
        q: 'Die jährlichen Heizkosten einer Wohnung betragen 1 500,00 €. Als Faustregel spart 1 °C weniger Raumtemperatur etwa 6 % Heizenergie. Wie viel spart man damit im Jahr?',
        value: 90,
        explanation: '6 % von 1 500,00 € sind 0,06 · 1 500,00 € = 90,00 €.',
        fachwissen: FW_SP.heizung,
      },
      {
        key: 'k7l3-sp-kosten-kuehl',
        q: 'Ein altes Kühlgerät verbraucht 300 kWh im Jahr, ein neues 120 kWh. Eine kWh kostet 0,35 €. Wie viel Stromkosten spart man mit dem neuen Gerät pro Jahr?',
        value: 63,
        explanation: 'Differenz: 300 kWh − 120 kWh = 180 kWh. Ersparnis: 180 kWh · 0,35 €/kWh = 63,00 €.',
        fachwissen: FW_SP.effizienz,
      },
      {
        key: 'k7l3-sp-kosten-standby',
        q: 'Im Wohnzimmer stehen sechs Geräte, die im Standby je 5 W aufnehmen und nie vom Netz getrennt werden. Eine kWh kostet 0,35 €. Wie hoch sind die Standby-Kosten im Jahr (8 760 Stunden)?',
        value: 91.98,
        explanation: 'Gesamtleistung 6 · 5 W = 30 W = 0,03 kW. E = 0,03 kW · 8 760 h = 262,8 kWh. Kosten: 262,8 kWh · 0,35 €/kWh = 91,98 €.',
        fachwissen: FW_SP.standby,
      },
      {
        key: 'k7l3-sp-kosten-buegeln',
        q: 'Ein Bügeleisen mit 2 kW ist eine halbe Stunde in Betrieb. Eine kWh kostet 0,30 €. Wie viel kostet das Bügeln?',
        value: 0.3,
        explanation: 'E = 2 kW · 0,5 h = 1 kWh. Kosten: 1 kWh · 0,30 €/kWh = 0,30 €.',
      },
    ])
    return money({ fachwissen: FW_SP.kosten, ...s })
  },
  // Heizkessel: Gasersparnis
  (rng) => {
    const s = pick(rng, [
      {
        key: 'k7l3-sp-kessel-kwh',
        q: 'Ein Haus braucht im Jahr 18 900 kWh Nutzwärme. Der alte Gaskessel hat einen Wirkungsgrad von 70 %, ein neuer Kessel 90 %. Wie viel Gasenergie spart man im Jahr durch den neuen Kessel?',
        kind: 'energy' as const,
      },
      {
        key: 'k7l3-sp-kessel-euro',
        q: 'Ein Haus braucht im Jahr 18 900 kWh Nutzwärme. Durch einen neuen Gaskessel mit 90 % statt 70 % Wirkungsgrad werden 6 000 kWh Gas gespart. Der Gaspreis beträgt 0,10 € je kWh. Wie viel Geld spart die Familie im Jahr?',
        kind: 'money' as const,
      },
    ])
    if (s.kind === 'energy') {
      return val({
        key: s.key,
        q: s.q,
        value: 6000,
        unit: 'kWh',
        solution: '6 000 kWh',
        explanation: 'Alt: 18 900 kWh / 0,70 = 27 000 kWh. Neu: 18 900 kWh / 0,90 = 21 000 kWh. Ersparnis: 27 000 kWh − 21 000 kWh = 6 000 kWh.',
        fachwissen: FW_SP.effizienz,
      })
    }
    return money({
      key: s.key,
      q: s.q,
      value: 600,
      explanation: '6 000 kWh · 0,10 €/kWh = 600,00 € Ersparnis pro Jahr.',
      fachwissen: FW_SP.kosten,
    })
  },
  // Amortisation
  (rng) => {
    const s = pick(rng, [
      {
        key: 'k7l3-sp-amort-led',
        q: 'Eine LED-Lampe kostet 5,00 € mehr als eine Halogenlampe und spart im Jahr 15,00 € Stromkosten. Nach wie vielen Monaten ist der Mehrpreis durch die Ersparnis ausgeglichen?',
        value: 4,
        explanation: 'Ersparnis pro Monat: 15,00 € / 12 = 1,25 €. 5,00 € / 1,25 € = 4 Monate.',
      },
      {
        key: 'k7l3-sp-amort-leiste',
        q: 'Eine schaltbare Steckdosenleiste kostet 6,00 € und spart durch das Abschalten von Standby-Geräten 24,00 € im Jahr. Nach wie vielen Monaten hat sie sich bezahlt gemacht?',
        value: 3,
        explanation: 'Ersparnis pro Monat: 24,00 € / 12 = 2,00 €. 6,00 € / 2,00 € = 3 Monate.',
      },
    ])
    return val({ ...s, unit: 'Monate', solution: `${s.value} Monate`, fachwissen: FW_SP.amortisation })
  },
  // Maßnahmen begründen
  (rng) => {
    const s = pick(rng, [
      {
        key: 'k7l3-sp-lueften',
        q: 'Im Winter soll ein Zimmer gelüftet werden. Welche Art zu lüften spart Heizenergie?',
        correct: 'Fenster mehrmals täglich einige Minuten ganz öffnen (Stoßlüften)',
        wrong: ['Fenster den ganzen Tag gekippt lassen', 'Heizung aufdrehen und das Fenster gekippt lassen', 'Fenster nie öffnen, damit keine Wärme entweicht'],
        explanation: 'Beim Stoßlüften wird die Luft schnell ausgetauscht, Wände und Möbel kühlen kaum aus. Ein gekipptes Fenster lässt dauernd Wärme entweichen.',
        fachwissen: FW_SP.heizung,
      },
      {
        key: 'k7l3-sp-kocher',
        q: 'Für eine Tasse Tee werden nur 250 mL heißes Wasser gebraucht. Warum spart es Energie, nur diese Menge im Wasserkocher zu erhitzen?',
        correct: 'Es muss weniger Wasser erwärmt werden, also wird weniger elektrische Energie zugeführt.',
        wrong: ['Der Wirkungsgrad des Kochers steigt dadurch über 100 %.', 'Kaltes Wasser enthält mehr Energie als warmes.', 'Die Leistung des Kochers sinkt automatisch auf die Hälfte.'],
        explanation: 'Die nötige Wärme ist proportional zur Wassermenge. Wer nur 250 mL erhitzt, braucht deutlich weniger Energie als für einen vollen Liter.',
        fachwissen: FW_SP.verhalten,
      },
      {
        key: 'k7l3-sp-klasse',
        q: 'Zwei Kühlschränke bieten denselben Nutzen. Einer trägt die Energieeffizienzklasse A, der andere die Klasse D. Was folgt daraus?',
        correct: 'Der Kühlschrank der Klasse A braucht für denselben Nutzen weniger Energie.',
        wrong: ['Der Kühlschrank der Klasse A kühlt stärker.', 'Der Kühlschrank der Klasse A hat die größere Leistung.', 'Der Kühlschrank der Klasse D hat den höheren Wirkungsgrad.'],
        explanation: 'Die Klasse sagt nicht, wie stark gekühlt wird, sondern wie wenig Energie für gleichen Nutzen nötig ist.',
        fachwissen: FW_SP.effizienz,
      },
      {
        key: 'k7l3-sp-neben-ofen',
        q: 'Warum sollte ein Kühlschrank nicht direkt neben dem Backofen stehen?',
        correct: 'Die Wärme des Ofens zwingt den Kühlschrank, mehr Energie zum Kühlen aufzuwenden.',
        wrong: ['Der Ofen entzieht dem Kühlschrank Strom.', 'Der Kühlschrank wird durch den Ofen schwerer.', 'Kälte und Wärme heben sich auf, dann spart man Energie.'],
        explanation: 'Dringt mehr Wärme von außen ein, muss der Kompressor länger laufen und nimmt mehr elektrische Energie auf.',
        fachwissen: FW_SP.kuehlen,
      },
      {
        key: 'k7l3-sp-leine',
        q: 'Wäsche trocknet im Sommer an der Leine ohne Strom. Warum spart das Energie gegenüber dem Wäschetrockner?',
        correct: 'Sonne und Luft liefern die nötige Wärme kostenlos, der Trockner braucht dafür elektrische Energie.',
        wrong: ['Die Leine wandelt elektrische Energie effizienter um.', 'Nasse Wäsche enthält mehr Energie als trockene.', 'Der Trockner erzeugt seine Wärme aus dem Nichts.'],
        explanation: 'Der Trockner wandelt elektrische Energie in Wärme um, an der Leine übernimmt die Sonne diese Aufgabe.',
        fachwissen: FW_SP.verhalten,
      },
      {
        key: 'k7l3-sp-kwk',
        q: 'Bei der Kraft-Wärme-Kopplung wird die Abwärme eines Kraftwerks zum Heizen genutzt. Warum nutzt das den Brennstoff besser aus?',
        correct: 'Ein Teil der Energie, die sonst ungenutzt entweicht, wird zusätzlich als Heizwärme genutzt.',
        wrong: ['Dadurch entsteht zusätzliche Energie aus dem Nichts.', 'Der Wirkungsgrad der Turbine steigt dadurch auf 100 %.', 'Die Abwärme verschwindet, weil sie sich mit Wasser vermischt.'],
        explanation: 'Die Abwärme war schon vorher vorhanden. Wird sie genutzt, steigt der Anteil der Brennstoffenergie, der als Nutzen ankommt.',
        fachwissen: FW_SP.kwk,
      },
      {
        key: 'k7l3-sp-rebound',
        q: 'Nach dem Umstieg auf LED-Lampen lässt eine Familie das Licht doppelt so lange brennen wie zuvor. Wie wirkt sich das auf die Energieeinsparung aus?',
        correct: 'Die Einsparung fällt kleiner aus, weil die längere Laufzeit zusätzliche Energie kostet.',
        wrong: ['Die Einsparung wird größer, weil LED-Lampen mehr Energie liefern.', 'Die Einsparung bleibt gleich, weil sich die Leistung nicht ändert.', 'Die Lampen erzeugen dadurch zusätzliche Energie.'],
        explanation: 'E = P · t: Die Leistung sinkt zwar, aber die doppelte Laufzeit verdoppelt die Energie der LED. Die Einsparung ist kleiner als bei gleicher Brenndauer.',
        fachwissen: FW_SP.effizienz,
      },
      {
        key: 'k7l3-sp-eis',
        q: 'Im Gefrierschrank hat sich eine dicke Eisschicht gebildet. Wie wirkt sich das auf den Energiebedarf aus?',
        correct: 'Das Eis isoliert, das Gerät muss mehr Energie zum Kühlen aufwenden.',
        wrong: ['Er sinkt, weil Eis kalt ist.', 'Er bleibt gleich, weil Eis nichts mit dem Kühlen zu tun hat.', 'Er sinkt, weil weniger Luft im Gerät ist.'],
        explanation: 'Die Eisschicht behindert den Wärmetransport aus dem Innenraum. Regelmäßiges Abtauen senkt den Verbrauch.',
        fachwissen: FW_SP.kuehlen,
      },
    ])
    return mc(rng, s)
  },
  // Raumthermometer ablesen bzw. einstellen
  (rng) => {
    const s = pick(rng, [
      {
        key: 'k7l3-sp-thermo-lesen-wohn',
        mode: 'read' as const,
        question: 'Im Wohnzimmer hängt ein Raumthermometer. Die Familie will prüfen, ob überheizt wird. Wie warm ist es im Raum?',
        value: 23,
        solution: '23 °C',
        explanation: 'Der Flüssigkeitsfaden endet bei 23 °C. Das sind 3 °C mehr als die üblichen 20 °C; schon 1 °C weniger würde etwa 6 % Heizenergie sparen.',
      },
      {
        key: 'k7l3-sp-thermo-lesen-schlaf',
        mode: 'read' as const,
        question: 'Im Schlafzimmer zeigt das Thermometer die Temperatur nach dem Lüften. Lies sie ab.',
        value: 17,
        solution: '17 °C',
        explanation: 'Der Flüssigkeitsfaden steht bei 17 °C. Für ein Schlafzimmer ist das ein sparsamer Wert, denn jedes Grad weniger senkt den Heizbedarf.',
      },
      {
        key: 'k7l3-sp-thermo-absenken',
        mode: 'set' as const,
        question: 'Das Wohnzimmer wird auf 23 °C geheizt. Die Familie senkt die Raumtemperatur um 3 °C ab. Stelle das Thermometer auf die neue Raumtemperatur.',
        value: 20,
        startValue: 23,
        solution: '20 °C',
        explanation: '23 °C − 3 °C = 20 °C. Mit der Faustregel spart die Familie damit etwa 3 · 6 % = 18 % der Heizenergie.',
      },
      {
        key: 'k7l3-sp-thermo-nacht',
        mode: 'set' as const,
        question: 'Tagsüber hat das Arbeitszimmer 21 °C. Nachts wird die Heizung so gedrosselt, dass es 4 °C kühler ist. Stelle das Thermometer auf die Nachttemperatur.',
        value: 17,
        startValue: 21,
        solution: '17 °C',
        explanation: '21 °C − 4 °C = 17 °C. Der Raum verliert nachts weniger Wärme, weil der Temperaturunterschied zur Außenluft kleiner ist.',
      },
    ])
    return {
      ...meterReadTask({ instrument: 'thermometer', min: 0, max: 40, majorStep: 5, minorStep: 1, unit: '°C', ...s, dedupeKey: s.key }),
      fachwissen: FW_SP.heizung,
    }
  },
  // Heizenergie-Maßnahmen
  () =>
    multi({
      key: 'k7l3-sp-heiz-multi',
      q: 'Welche Maßnahmen sparen Heizenergie?',
      correct: [
        'Rollläden in der Nacht schließen',
        'Heizkörper frei lassen und nicht mit Möbeln zustellen',
        'Schlafzimmer weniger stark heizen als das Wohnzimmer',
      ],
      wrong: [
        'Dicke Gardinen vor den Heizkörper hängen',
        'Türen zu unbeheizten Räumen offen lassen',
        'Heizung hochdrehen und gleichzeitig lüften',
      ],
      solution: 'Rollläden zu, Heizkörper frei, Schlafzimmer kühler.',
      explanation: 'Rollläden bremsen den Wärmeverlust am Fenster, freie Heizkörper geben ihre Wärme an den Raum ab, und weniger geheizte Räume verlieren weniger Energie.',
      fachwissen: FW_SP.heizung,
      instruction: 'Tippe alle sinnvollen Maßnahmen:',
    }),
  // Strom sparen
  () =>
    multi({
      key: 'k7l3-sp-strom-multi',
      q: 'Welche Maßnahmen senken den Stromverbrauch im Haushalt?',
      correct: [
        'Geräte mit einer schaltbaren Steckdosenleiste ganz ausschalten',
        'Wäsche, wenn sie nicht stark verschmutzt ist, bei 30 °C waschen',
        'Den Gefrierschrank regelmäßig abtauen',
      ],
      wrong: [
        'Den Kühlschrank auf die kälteste Stufe stellen',
        'Wäsche im Sommer im Trockner statt an der Leine trocknen',
        'Licht im leeren Raum brennen lassen',
      ],
      solution: 'Steckdosenleiste, 30 °C, Abtauen.',
      explanation: 'Eine zu kalte Einstellung, der Trockner und unnötiges Licht erhöhen die aufgenommene Energie ohne zusätzlichen Nutzen.',
      fachwissen: FW_SP.verhalten,
    }),
  // Maßnahme ↔ Prinzip
  (rng) => {
    const set = pick(rng, [
      {
        key: 'k7l3-sp-paare-a',
        q: 'Welches Sparprinzip steckt hinter der Maßnahme? Ordne zu.',
        pairs: [
          ['Schaltbare Steckdosenleiste', 'Standby-Verbrauch vermeiden'],
          ['Thermostat am Heizkörper', 'Raum nicht überheizen'],
          ['Doppelverglasung', 'Wärmeverlust nach außen verringern'],
          ['Bewegungsmelder im Flur', 'Licht nur bei Bedarf einschalten'],
        ] as const,
        extra: 'Reibung im Lager vergrößern',
        explanation: 'Jede Maßnahme senkt die zugeführte Energie bei gleichem Nutzen: durch Abschalten, Begrenzen, Dämmen oder Steuern.',
      },
      {
        key: 'k7l3-sp-paare-b',
        q: 'Wozu dient die Maßnahme physikalisch? Ordne zu.',
        pairs: [
          ['Rollladen nachts schließen', 'Wärmeabgabe durch die Scheibe verringern'],
          ['Gefrierschrank abtauen', 'Eisschicht entfernen, die die Kühlung behindert'],
          ['Kühlschrank von der Heizung wegrücken', 'Wärmezufuhr von außen verringern'],
          ['Wasserkocher nur mit der nötigen Menge füllen', 'weniger Wasser muss erwärmt werden'],
        ] as const,
        extra: 'Wirkungsgrad über 100 % erreichen',
        explanation: 'In allen Fällen wird entweder die Wärmezufuhr oder der Wärmeverlust verringert oder weniger Stoff erwärmt.',
      },
    ])
    return pairsTask(rng, { ...set, fachwissen: FW_SP.verhalten })
  },
  // Gewohnheit → Folge
  (rng) =>
    causeTask(rng, {
      key: 'k7l3-sp-ursache',
      q: 'Welche Folge hat das jeweilige Verhalten für den Energiebedarf? Ordne zu.',
      pairs: [
        ['Das Fenster bleibt den ganzen Tag gekippt.', 'Ständig entweicht Wärme, die Wände kühlen aus.'],
        ['Die Raumtemperatur wird um 1 °C gesenkt.', 'Es werden etwa 6 % Heizenergie gespart.'],
        ['Der Stecker eines selten genutzten Geräts wird gezogen.', 'Es gibt keinen Standby-Verbrauch mehr.'],
        ['Die Wäsche wird bei 30 statt bei 60 °C gewaschen.', 'Das Wasser muss weniger stark erwärmt werden.'],
      ],
      extra: 'Der Wirkungsgrad der Heizung steigt auf 100 %.',
      leftTitle: 'Verhalten',
      rightTitle: 'Folge',
      explanation: 'Wärmeverluste, Temperatur und Standby bestimmen den Energiebedarf. Der Wirkungsgrad der Heizung bleibt dabei unverändert.',
      fachwissen: FW_SP.verhalten,
    }),
  // Säulendiagramme: Verbrauch alt/neu
  (rng) => {
    const s = pick(rng, [
      {
        key: 'k7l3-sp-bars-kuehl',
        q: 'Ein altes Kühlgerät verbraucht 300 kWh im Jahr, ein neues Gerät 120 kWh. Trage ein: Verbrauch des alten Geräts, Verbrauch des neuen Geräts und die jährliche Einsparung.',
        categories: ['altes Gerät', 'neues Gerät', 'Einsparung'],
        data: [300, 120, 180],
        yMax: 300,
        step: 20,
        yLabel: 'Energie in kWh',
        solution: 'alt 300 kWh, neu 120 kWh, Einsparung 180 kWh',
        explanation: 'Die Einsparung ist die Differenz: 300 kWh − 120 kWh = 180 kWh.',
      },
      {
        key: 'k7l3-sp-bars-sanierung',
        q: 'Die Heizkosten einer Wohnung betrugen vor der Dämmung der Außenwand 1 500 € im Jahr, danach 1 100 €. Trage ein: Kosten vorher, Kosten nachher und die jährliche Ersparnis.',
        categories: ['vorher', 'nachher', 'Ersparnis'],
        data: [1500, 1100, 400],
        yMax: 1500,
        step: 100,
        yLabel: 'Kosten in €',
        solution: 'vorher 1 500 €, nachher 1 100 €, Ersparnis 400 €',
        explanation: 'Die Ersparnis ist die Differenz: 1 500 € − 1 100 € = 400 €.',
      },
    ])
    return bars({ ...s, fachwissen: FW_SP.effizienz })
  },
  // Maßnahmen nach Einsparung sortieren
  (rng) =>
    sortTask(rng, {
      key: 'k7l3-sp-sort-ersparnis',
      q: 'Ordne die Maßnahmen nach ihrer Energieersparnis im Jahr (kleinste zuerst).',
      labels: [
        'Router nachts 8 h ausschalten (10 W, 365 Nächte)',
        'LED statt Glühlampe (52 W weniger, 1 000 h im Jahr)',
        'Wäsche bei 30 statt 60 °C (0,7 kWh weniger, 150 Waschgänge)',
        'Altes Kühlgerät (300 kWh) durch neues (120 kWh) ersetzen',
      ],
      solution: '29,2 kWh < 52 kWh < 105 kWh < 180 kWh',
      explanation: 'Router: 0,01 kW · 8 h · 365 = 29,2 kWh. LED: 0,052 kW · 1 000 h = 52 kWh. Waschen: 0,7 kWh · 150 = 105 kWh. Kühlgerät: 300 kWh − 120 kWh = 180 kWh.',
      fachwissen: FW_SP.verhalten,
    }),
  // Jahreskosten auf einer Skala einstellen
  (rng) => {
    const s = pick(rng, [
      {
        key: 'k7l3-sp-skala-konsole',
        q: 'Eine Spielekonsole nimmt 100 W auf und läuft im Jahr insgesamt 1 000 Stunden. Eine kWh kostet 0,35 €. Berechne die Stromkosten und markiere sie auf der Skala (in €).',
        value: 35,
        explanation: 'E = 0,1 kW · 1 000 h = 100 kWh. Kosten: 100 kWh · 0,35 €/kWh = 35,00 €.',
      },
      {
        key: 'k7l3-sp-skala-pc',
        q: 'Ein Computer nimmt 200 W auf und läuft im Jahr insgesamt 200 Stunden. Eine kWh kostet 0,35 €. Berechne die Stromkosten und markiere sie auf der Skala (in €).',
        value: 14,
        explanation: 'E = 0,2 kW · 200 h = 40 kWh. Kosten: 40 kWh · 0,35 €/kWh = 14,00 €.',
      },
    ])
    return line({
      key: s.key,
      q: s.q,
      min: 0,
      max: 60,
      step: 1,
      labelStep: 10,
      value: s.value,
      solution: eur(s.value),
      explanation: s.explanation,
      fachwissen: FW_SP.kosten,
    })
  },
)

// ─── Export ──────────────────────────────────────────────────────────────────

export const PHYSIK_K7_LB3_NEU_GENERATORS: Record<string, Topic['generate']> = {
  'ph-k7-lb3-energieformen__neu': energieformen,
  'ph-k7-lb3-energie__neu': energie,
  'ph-k7-lb3-umwandlung__neu': umwandlung,
  'ph-k7-lb3-wirkungsgrad__neu': wirkungsgrad,
  'ph-k7-lb3-leistung__neu': leistung,
  'ph-k7-lb3-sparen__neu': sparen,
}
