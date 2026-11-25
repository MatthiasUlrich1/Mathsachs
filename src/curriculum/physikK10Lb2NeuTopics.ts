/**
 * Physik Gymnasium Sachsen, Klasse 10, Lernbereich 2: Kosmos, Erde und Mensch.
 * Neu-Aufgabenbanken für bisher leere Themen (händisch formuliert; neu: true / released: false,
 * nur für Prüfer und Entwickler sichtbar).
 *
 * Diese Datei liefert Generatoren für alle IDs in PHYSIK_K10_LB2_NEU_TOPIC_IDS:
 *
 *   - ph-k10-lb2-sonnensystem  Sonnensystem
 *   - ph-k10-lb2-mond  Mond und Finsternisse
 *   - ph-k10-lb2-jahreszeiten  Jahreszeiten
 *   - ph-k10-lb2-lichtjahr  Entfernungen und Lichtjahr
 *   - ph-k10-lb2-beobachtung  Astronomische Beobachtung
 *   - ph-k10-lb2-gravitation  Gravitationsgesetz
 *   - ph-k10-lb2-kepler  Kepler’sche Gesetze
 *   - ph-k10-lb2-weltbild  Geo- und heliozentrisches Weltbild
 *   - ph-k10-lb2-hrd  Hertzsprung-Russell-Diagramm
 *
 * Handgeschriebenes Geschwister (physik10.ts): ph-k10-lb2-kosmos (Mischthema mit einfachen
 * Einfachauswahl-Aufgaben zu Sonnensystem, Jahreszeiten und Lichtjahr). HAND_WRITTEN gewinnt bei
 * Überschneidung; dessen Fragen kommen hier nicht vor.
 *
 * Abgrenzung:
 * - Mond: K6 `sonne-mond-erde` (Phasenbilder, Schatten-Szenarien) bleibt außen vor; hier Bahngeometrie,
 *   Knotenlinie qualitativ, Finsternis-Bedingungen, Aufgangszeiten, Gezeiten-Einblick.
 * - Entfernungen: K6 LB2 `lichtgeschwindigkeit` (Lichtminute, Definition Lichtjahr, Polarstern,
 *   Raumschiff mit Bruchteil von c) wird nicht wiederholt; hier AE/Lj/pc-Umrechnung, Größenordnungen
 *   auf der Zahlenstrahl-Skala (Hochzahl n von 10ⁿ m), Parallaxe.
 * - Gravitation: K9 LB3 (freier Fall, g) nicht wiederholt; hier F = G·m₁·m₂/r² und Verhältnisrechnung.
 * - Beobachtung: Fernrohrtypen (Linse/Spiegel) gehören in den Lernbereich Wahl; hier nur Grundidee.
 *
 * Konventionen: Dezimalkomma, Einheiten. g = 9,81 N/kg (physik10.ts nennt kein g; in jeder Aufgabe, die g
 * braucht, steht der Wert in der Frage). c = 3,0·10⁸ m/s. Zehnerpotenzen sind sparsam eingesetzt und in
 * der Frage erklärt. G = 6,67·10⁻¹¹ N·m²/kg². 1 AE = 1,5·10⁸ km, 1 Lj = 9,5·10¹² km (gerundet).
 * Hochzahl-Skalen (numberLineMultiTask): ganze Hochzahlen n der wissenschaftlichen Schreibweise a·10ⁿ (1 ≤ a < 10), kein Logarithmus nötig.
 * Sinus/Tangens-Werte stehen in der Aufgabe; Deklination wird nicht verwendet (Winkelabstand/Breite statt dessen).
 * HRD: Temperatur-Achse fällt nach rechts (30 000 K … 3 000 K), Leuchtkraft als Zehnerpotenz von L☉.
 *
 * Regeln (docs/PHYSIK-GYM-AUSBAU-PLAN.md, physik-agent-regeln):
 * - Alles bleibt neu: true / released: false; freigegebene Generatoren werden nicht angefasst.
 * - Jede Aufgabe hat einen eigenen dedupeKey (Präfix ph:k10n:); Aufgaben zum selben Szenario teilen über
 *   SCENARIO_GROUPS eine Content-Identität (höchstens eine pro Runde); mindestens 11 unabhängige
 *   Identitäten je Thema.
 * - Das vor dem Prüfen sichtbare Fachwissen nennt nie die konkrete Antwort.
 * Prüfen: npx vitest run physikNeuQuality -t "K10 LB2"
 */
import type { Rng } from '../lib/rng'
import {
  causeEffectTask,
  choicePickTask,
  coordinateClickTask,
  dragDropSortTask,
  mixedVariants,
  multiSelectTask,
  numberLineMultiTask,
  pairMatchTask,
  valueTask,
} from './taskHelpers'
import type { Task, Topic } from './types'

export const PHYSIK_K10_LB2_NEU_TOPIC_IDS: readonly string[] = [
  'ph-k10-lb2-sonnensystem',
  'ph-k10-lb2-mond',
  'ph-k10-lb2-jahreszeiten',
  'ph-k10-lb2-lichtjahr',
  'ph-k10-lb2-beobachtung',
  'ph-k10-lb2-gravitation',
  'ph-k10-lb2-kepler',
  'ph-k10-lb2-weltbild',
  'ph-k10-lb2-hrd',
]

// ─── lokale Helfer (nur in dieser Datei) ──────────────────────────────────────

const shuffled = <T>(rng: Rng, items: readonly T[]): T[] => {
  const out = [...items]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[out[i], out[j]] = [out[j]!, out[i]!]
  }
  return out
}

/** Dezimalkomma für Lösungstexte. */
const de = (n: number): string => String(n).replace('.', ',')

interface McSpec {
  key: string
  q: string
  right: string
  wrong: string[]
  why: string
  fw: string
}

/** Einfachauswahl; Antwortreihenfolge wird je Seed gemischt. */
const mc =
  (s: McSpec) =>
  (rng: Rng): Task =>
    choicePickTask({
      question: s.q,
      choices: shuffled(rng, [s.right, ...s.wrong]),
      correct: s.right,
      solution: s.right,
      explanation: s.why,
      fachwissen: { text: s.fw },
      dedupeKey: s.key,
      instruction: 'Wähle die zutreffende Aussage:',
    })

interface MsSpec {
  key: string
  q: string
  right: string[]
  wrong: string[]
  why: string
  fw: string
}

const ms =
  (s: MsSpec) =>
  (): Task =>
    multiSelectTask({
      question: s.q,
      choices: [...s.right, ...s.wrong],
      correct: s.right,
      solution: s.right.join('; '),
      explanation: s.why,
      fachwissen: { text: s.fw },
      dedupeKey: s.key,
      instruction: 'Tippe alle zutreffenden Aussagen an:',
    })

interface PairSpec {
  key: string
  q: string
  pairs: Array<[string, string]>
  why: string
  fw: string
}

const pm =
  (s: PairSpec) =>
  (rng: Rng): Task => {
    const left = s.pairs.map(([l], i) => ({ id: `l${i}`, label: l }))
    const rightAll = s.pairs.map(([, r], i) => ({ id: `r${i}`, label: r }))
    const correctLinks: Record<string, string> = {}
    s.pairs.forEach((_, i) => {
      correctLinks[`l${i}`] = `r${i}`
    })
    return pairMatchTask({
      question: s.q,
      left,
      right: shuffled(rng, rightAll),
      correctLinks,
      solution: s.pairs.map(([l, r]) => `${l} → ${r}`).join('; '),
      explanation: s.why,
      fachwissen: { text: s.fw },
      dedupeKey: s.key,
      instruction: 'Tippe links einen Begriff, dann rechts die passende Zuordnung.',
    })
  }

interface CeSpec {
  key: string
  q: string
  /** [Ursache, Wirkung] */
  pairs: Array<[string, string]>
  why: string
  fw: string
  leftTitle?: string
  rightTitle?: string
}

/** Ursache-Wirkung-Zuordnung; die Wirkungen werden je Seed gemischt. */
const ce =
  (s: CeSpec) =>
  (rng: Rng): Task => {
    const left = s.pairs.map(([l], i) => ({ id: `l${i}`, label: l }))
    const rightAll = s.pairs.map(([, r], i) => ({ id: `r${i}`, label: r }))
    const correctLinks: Record<string, string> = {}
    s.pairs.forEach((_, i) => {
      correctLinks[`l${i}`] = `r${i}`
    })
    return causeEffectTask({
      question: s.q,
      left,
      right: shuffled(rng, rightAll),
      correctLinks,
      solution: s.pairs.map(([l, r]) => `${l} → ${r}`).join('; '),
      explanation: s.why,
      fachwissen: { text: s.fw },
      dedupeKey: s.key,
      ...(s.leftTitle ? { leftTitle: s.leftTitle } : {}),
      ...(s.rightTitle ? { rightTitle: s.rightTitle } : {}),
    })
  }

interface ValSpec {
  key: string
  q: string
  value: number
  unit: string
  kind: 'integer' | 'decimal'
  why: string
  fw: string
  eps?: number
}

const val =
  (s: ValSpec) =>
  (): Task =>
    valueTask({
      question: s.q,
      answerKind: s.kind,
      unit: s.unit,
      value: s.value,
      solution: `${de(s.value)} ${s.unit}`.trim(),
      explanation: s.why,
      fachwissen: { text: s.fw },
      dedupeKey: s.key,
      eps: s.eps ?? 1e-6,
    })

interface SortSpec {
  key: string
  q: string
  /** Bereits in der richtigen Reihenfolge; die Anzeige wird gemischt. */
  inOrder: string[]
  why: string
  fw: string
}

const srt =
  (s: SortSpec) =>
  (): Task =>
    dragDropSortTask({
      question: s.q,
      items: s.inOrder.map((label, i) => ({ label, value: i })),
      correctOrder: s.inOrder.map((_, i) => i),
      solution: s.inOrder.join(' → '),
      explanation: s.why,
      fachwissen: { text: s.fw },
      dedupeKey: s.key,
    })

/** Hochzahl-Skala (numberLineMultiTask): Fachwissen wird angehängt, das Helfer-Input hat kein Feld dafür. */
const withFw = (t: Task, text: string): Task => ({ ...t, fachwissen: { text } })

// ─── ph-k10-lb2-sonnensystem: Sonnensystem ────────────────────────────────────

const sonnensystem: Topic['generate'] = mixedVariants(
  mc({
    key: 'ph:k10n:sys-masseanteil',
    q: 'Wie verteilt sich die Gesamtmasse des Sonnensystems auf die Sonne und auf alle anderen Körper (Planeten, Monde, Kleinkörper) zusammen?',
    right: 'Die Sonne enthält über 99 % der Masse, alle übrigen Körper zusammen weniger als 1 %.',
    wrong: [
      'Die Sonne enthält etwa die Hälfte der Masse, die Planeten zusammen die andere Hälfte.',
      'Die Sonne enthält etwa 90 % der Masse, die restlichen 10 % stecken überwiegend in den Planeten.',
      'Die Masse verteilt sich ungefähr gleichmäßig, weil alle Körper einander umkreisen.',
    ],
    why: 'Mehr als 99 % der Masse sind in der Sonne vereint. Selbst Jupiter, der massereichste Planet, bringt nur etwa ein Tausendstel der Sonnenmasse auf die Waage. Deshalb liegt der gemeinsame Schwerpunkt praktisch in der Sonne, und alle anderen Körper umkreisen sie.',
    fw: 'Im Sonnensystem vergleicht man Massen meist mit der Erdmasse oder der Sonnenmasse. Die Masse eines Körpers bestimmt über die Gravitation, welche Körper ihn umkreisen.',
  }),
  val({
    key: 'ph:k10n:sys-sonne-erdmassen',
    q: 'Die Sonne hat die Masse 2,0·10³⁰ kg, die Erde 6,0·10²⁴ kg (beide Werte gerundet; Zehnerpotenz: 10⁶ = 1 000 000). Wie viele Erdmassen entsprechen der Sonnenmasse? Gib das Ergebnis in Tausend Erdmassen an, auf ganze Tausend gerundet.',
    value: 333,
    unit: 'Tausend Erdmassen',
    kind: 'integer',
    why: 'Es gilt 2,0·10³⁰ kg : 6,0·10²⁴ kg = 0,333·10⁶ = 3,3·10⁵. Das sind rund 333 000 Erdmassen, also 333 Tausend. Die Sonne ist damit mehr als dreihunderttausendmal so massereich wie die Erde.',
    fw: 'Verhältnisse von Zehnerpotenzen berechnet man, indem man die Faktoren teilt und die Hochzahlen subtrahiert: 10ᵃ : 10ᵇ = 10ᵃ⁻ᵇ. Die Sonnenmasse dient als Einheit für Sternmassen, die Erdmasse für die Massen der Planeten.',
  }),
  mc({
    key: 'ph:k10n:sys-kometenschweif',
    q: 'Ein Komet nähert sich der Sonne und bildet einen langen Schweif. In welche Richtung zeigt der Schweif?',
    right: 'Er zeigt immer von der Sonne weg, auch wenn der Komet sich von der Sonne entfernt.',
    wrong: [
      'Er zeigt gegen die Flugrichtung des Kometen, weil der Komet auf seiner Bahn gebremst wird.',
      'Er zeigt stets zur Sonne hin, weil die Sonne das Material des Kometen anzieht.',
      'Er zeigt immer in Flugrichtung, weil das Material dem Kometen vorauseilt.',
    ],
    why: 'Strahlung und Teilchenstrom der Sonne (Sonnenwind) treiben Gas und Staub aus dem Kometen nach außen. Deshalb weist der Schweif von der Sonne weg, auf dem Rückweg also sogar vor dem Kometenkern her. Im Weltraum gibt es keine Luft, die den Schweif bremsen könnte.',
    fw: 'Ein Komet besteht aus einem Kern aus Eis, Staub und Gestein. Bei Annäherung an die Sonne verdampft Material und bildet eine Hülle und einen Schweif.',
  }),
  mc({
    key: 'ph:k10n:sys-saturndichte',
    q: 'Saturn hat die mittlere Dichte 0,69 g/cm³, die Erde 5,5 g/cm³. Was folgt daraus für den Aufbau der beiden Planeten?',
    right: 'Saturn besteht überwiegend aus leichten Gasen wie Wasserstoff und Helium, die Erde überwiegend aus Gestein und Eisen.',
    wrong: [
      'Saturn ist viel kleiner als die Erde und hat deshalb eine geringere mittlere Dichte.',
      'Saturn besteht überwiegend aus Wasser, nur im Kern befindet sich etwas Gestein.',
      'Saturn hat wie die Erde eine feste Gesteinsoberfläche, aber eine viel dünnere Eisenschicht.',
    ],
    why: 'Eine Dichte unter der von Wasser (1 g/cm³) zeigt, dass der Planet überwiegend aus sehr leichten Stoffen bestehen muss. Saturn ist im Durchmesser etwa neunmal so groß wie die Erde, trotzdem ist seine mittlere Dichte viel kleiner. Das passt zu einem Gasriesen aus Wasserstoff und Helium.',
    fw: 'Die mittlere Dichte eines Himmelskörpers ergibt sich aus ρ = m / V. Aus ihr kann man auf die Zusammensetzung des Körpers schließen, weil verschiedene Stoffe sehr unterschiedliche Dichten haben.',
  }),
  ms({
    key: 'ph:k10n:sys-planetenkriterien',
    q: 'Nach der Definition der Internationalen Astronomischen Union (2006) gilt ein Himmelskörper im Sonnensystem als Planet. Welche Bedingungen muss er dafür erfüllen?',
    right: [
      'Er umkreist die Sonne und ist kein Mond eines anderen Körpers.',
      'Seine Masse reicht aus, um ihn durch die eigene Schwerkraft annähernd kugelförmig zu formen.',
      'Er hat die Umgebung seiner Bahn von anderen größeren Körpern freigeräumt.',
    ],
    wrong: [
      'Er besitzt mindestens einen eigenen Mond.',
      'Er besteht überwiegend aus Gestein und hat eine feste Oberfläche.',
    ],
    why: 'Planet ist nach der IAU-Definition ein Körper, der die Sonne umkreist, annähernd kugelförmig ist und seine Bahnumgebung freigeräumt hat. Merkur und Venus haben keinen Mond, Jupiter und Saturn keine feste Oberfläche, und doch sind alle Planeten. Pluto erfüllt das dritte Kriterium nicht und zählt deshalb zu den Zwergplaneten.',
    fw: 'Die Internationale Astronomische Union legte 2006 Kriterien für den Begriff Planet fest. Körper, die einige dieser Kriterien erfüllen, aber nicht alle, nennt man Zwergplaneten, etwa Ceres oder Pluto.',
  }),
  ms({
    key: 'ph:k10n:sys-bahnobjekte',
    q: 'Welche dieser Körper laufen auf einer eigenen Bahn um die Sonne und sind nicht Begleiter eines Planeten?',
    right: ['die Erde', 'Ceres (Zwergplanet im Asteroidengürtel)', 'der Halley’sche Komet'],
    wrong: ['der Mond der Erde', 'Ganymed (größter Mond des Jupiter)'],
    why: 'Erde, Ceres und der Halley’sche Komet umlaufen die Sonne selbst. Der Mond und Ganymed sind Begleiter eines Planeten: Ihr Bahnzentrum ist die Erde beziehungsweise der Jupiter, auch wenn sie mit ihrem Planeten gemeinsam um die Sonne wandern.',
    fw: 'Für die Bewegung aller Himmelskörper im Sonnensystem sorgt die Gravitation. Man unterscheidet das Zentrum, um das sich ein Körper bewegt, und die Form seiner Bahn.',
  }),
  pm({
    key: 'ph:k10n:sys-planetenmerkmale',
    q: 'Ordne jedem Planeten das passende Merkmal zu.',
    pairs: [
      ['Mars', 'dünne Atmosphäre aus Kohlenstoffdioxid, rötlicher Staub, feste Oberfläche'],
      ['Venus', 'sehr dichte Kohlenstoffdioxid-Atmosphäre, heißeste Planetenoberfläche'],
      ['Jupiter', 'größter Planet, besteht überwiegend aus Wasserstoff und Helium'],
      ['Uranus', 'Eisriese, dessen Rotationsachse fast in der Bahnebene liegt'],
    ],
    why: 'Mars hat nur eine dünne Atmosphäre, die Venus dagegen eine so dichte, dass ihre Oberfläche mit rund 460 °C heißer ist als die des sonnennäheren Merkur. Jupiter ist ein Gasriese, Uranus ein Eisriese, der praktisch auf der Seite liegend die Sonne umkreist.',
    fw: 'Man unterscheidet erdähnliche Planeten mit fester Oberfläche von Gasriesen und Eisriesen. Atmosphäre, Größe und Rotation unterscheiden sich von Planet zu Planet stark.',
  }),
  pm({
    key: 'ph:k10n:sys-kleinkoerper',
    q: 'Ordne jedem Begriff die passende Beschreibung zu.',
    pairs: [
      ['Asteroid', 'felsiger Kleinkörper, die meisten laufen zwischen Mars und Jupiter'],
      ['Komet', 'Körper aus Eis und Staub, der nahe der Sonne einen Schweif bildet'],
      ['Meteor', 'Leuchterscheinung, wenn ein kleines Teilchen in der Atmosphäre verglüht'],
      ['Meteorit', 'Gesteins- oder Metallbrocken, der die Erdoberfläche erreicht hat'],
    ],
    why: 'Asteroiden bestehen aus Gestein oder Metall, Kometen enthalten viel Eis. Ein Meteor ist die Leuchtspur in der Atmosphäre, ein Meteorit das Stück, das davon am Boden liegen bleibt.',
    fw: 'Kleine Körper des Sonnensystems unterscheiden sich in Zusammensetzung, Bahn und Erscheinung. Die Begriffe Meteor und Meteorit werden oft verwechselt, bezeichnen aber verschiedene Dinge.',
  }),
  ce({
    key: 'ph:k10n:sys-entstehung',
    q: 'Das Sonnensystem entstand aus einer Wolke aus Gas und Staub. Ordne jeder Ausgangsbedingung die Folge zu, die wir heute beobachten.',
    leftTitle: 'Bedingung bei der Entstehung',
    rightTitle: 'heutige Beobachtung',
    pairs: [
      [
        'Die Wolke rotierte und flachte zu einer Scheibe ab.',
        'Die Planeten umlaufen die Sonne in nahezu einer Ebene und im gleichen Drehsinn.',
      ],
      [
        'Nahe der jungen Sonne war es zu heiß für Eis und leichte Gase.',
        'Die inneren Planeten sind klein und bestehen aus Gestein und Metall.',
      ],
      [
        'Weit von der Sonne konnten Eis und große Gasmengen gebunden werden.',
        'Die äußeren Planeten sind große Gas- und Eisriesen.',
      ],
      [
        'Die Schwerkraft des Jupiter störte die Brocken zwischen Mars und Jupiter.',
        'Dort entstand kein Planet, sondern der Asteroidengürtel.',
      ],
    ],
    why: 'Die Rotation der Wolke erklärt die gemeinsame Bahnebene und den gleichen Drehsinn. Die Temperatur der Scheibe bestimmte, welche Stoffe in welchem Abstand zu Planeten zusammenklumpen konnten. Jupiters Schwerkraft verhinderte, dass die Brocken des Gürtels zu einem Planeten wuchsen.',
    fw: 'Das Sonnensystem entstand vor etwa 4,6 Milliarden Jahren aus einer rotierenden Wolke aus Gas und Staub. Wärme und Strahlung der jungen Sonne beeinflussten, welche Stoffe in welchem Abstand zusammenklumpen konnten.',
  }),
  srt({
    key: 'ph:k10n:sys-sort-abstand',
    q: 'Ordne die Himmelskörper nach ihrem mittleren Abstand von der Sonne. Beginne mit dem sonnennächsten.',
    inOrder: ['Merkur', 'Erde', 'Ceres (Zwergplanet)', 'Saturn', 'Neptun'],
    why: 'Merkur umkreist die Sonne in rund 0,4 AE, die Erde in 1,0 AE, Ceres im Asteroidengürtel in rund 2,8 AE, Saturn in rund 9,5 AE und Neptun in rund 30 AE.',
    fw: 'Die Planeten laufen in einer festen Reihenfolge vom Zentrum nach außen. Zwischen den Planetenbahnen und jenseits davon gibt es Bereiche, in denen sich viele Kleinkörper aufhalten.',
  }),
  val({
    key: 'ph:k10n:sys-modell-neptun',
    q: 'In einem Park wird das Sonnensystem maßstabsgetreu aufgebaut. Die Erde steht dort 15 m von der Sonne entfernt. In Wirklichkeit ist die Erde 1,5·10⁸ km von der Sonne entfernt und Neptun 4,5·10⁹ km (gerundete Werte; Zehnerpotenzen: 10⁸ = 100 Millionen, 10⁹ = 1 Milliarde). In welchem Abstand von der Sonne muss Neptun im Modell stehen?',
    value: 450,
    unit: 'm',
    kind: 'integer',
    why: 'Neptun ist 4,5·10⁹ km : 1,5·10⁸ km = 30-mal so weit von der Sonne entfernt wie die Erde. Im Modell sind das 30 · 15 m = 450 m. Der Maßstab zeigt, wie leer das Sonnensystem ist: Die Erde wäre dabei nur etwa 1 mm groß.',
    fw: 'In einem Maßstabsmodell werden alle Längen mit demselben Faktor verkleinert. Der Abstand Erde–Sonne (rund 150 Millionen km) ist als Astronomische Einheit (AE) die Längeneinheit des Sonnensystems.',
  }),
  val({
    key: 'ph:k10n:sys-neptun-strahlung',
    q: 'Auf der Erde (1 AE von der Sonne entfernt) beträgt die Bestrahlungsstärke der Sonne 1 360 W/m². Sie nimmt mit dem Quadrat des Abstands von der Sonne ab. Neptun ist 30 AE von der Sonne entfernt. Berechne die Bestrahlungsstärke dort.',
    value: 1.5,
    unit: 'W/m²',
    kind: 'decimal',
    eps: 0.05,
    why: 'Im 30-fachen Abstand verteilt sich die Strahlung auf eine 30² = 900-mal so große Kugelfläche. Deshalb ist die Bestrahlungsstärke 1 360 W/m² : 900 ≈ 1,5 W/m². Das ist weniger als ein Tausendstel des Werts auf der Erde.',
    fw: 'Die Strahlung der Sonne verteilt sich auf Kugelflächen, deren Inhalt mit dem Quadrat des Radius wächst. Verdoppelt man den Abstand, so verteilt sich dieselbe Leistung auf die vierfache Fläche.',
  }),
  mc({
    key: 'ph:k10n:sys-jupiter-kein-stern',
    q: 'Jupiter besteht wie die Sonne überwiegend aus Wasserstoff und Helium, leuchtet aber nicht selbst. Warum ist er kein Stern?',
    right: 'Seine Masse ist viel zu klein: Im Kern werden Druck und Temperatur nicht hoch genug, damit Wasserstoff zu Helium fusioniert.',
    wrong: [
      'Er ist zu weit von der Sonne entfernt, deshalb kann sein Kern nicht zünden.',
      'Gase können grundsätzlich nicht brennen, Sterne bestehen deshalb aus flüssigem Metall.',
      'Er dreht sich so schnell um seine Achse, dass die Fusion im Kern ständig unterbrochen wird.',
    ],
    why: 'Ein Stern leuchtet, weil in seinem Kern Wasserstoff fusioniert. Dafür sind Temperaturen von etwa 10 Millionen Kelvin nötig, die erst bei sehr großer Masse durch die eigene Schwerkraft erreicht werden. Jupiter hat nur etwa ein Tausendstel der Sonnenmasse, sein Kern bleibt deutlich zu kühl. Der Abstand zur Sonne spielt dabei keine Rolle.',
    fw: 'Die Leuchtkraft eines Sterns stammt aus Prozessen im Inneren des Sterns, nicht aus der Wärme von außen. Himmelskörper unterschiedlicher Masse entwickeln sich ganz verschieden.',
  }),
  srt({
    key: 'ph:k10n:sys-sort-durchmesser',
    q: 'Ordne die Planeten nach ihrem Durchmesser. Beginne mit dem kleinsten.',
    inOrder: ['Mars', 'Venus', 'Erde', 'Neptun', 'Jupiter'],
    why: 'Die Durchmesser betragen (gerundet) für Mars 6 800 km, Venus 12 100 km, Erde 12 700 km, Neptun 49 200 km und Jupiter 139 800 km. Die Venus ist fast so groß wie die Erde, Jupiter hat rund den elffachen Erddurchmesser.',
    fw: 'Der Durchmesser eines Planeten ist die Länge einer Strecke durch den Mittelpunkt von einem Rand zum anderen. Bei Gasplaneten bezieht man ihn auf die Schicht, in der der Druck etwa dem irdischen Luftdruck entspricht.',
  }),
)

// ─── ph-k10-lb2-mond: Mond und Finsternisse ───────────────────────────────────

const mond: Topic['generate'] = mixedVariants(
  val({
    key: 'ph:k10n:mond-grad-pro-tag',
    q: 'Der Mond umkreist die Erde in 27,3 Tagen einmal vollständig. Um wie viel Grad wandert er auf seiner Bahn im Mittel pro Tag weiter?',
    value: 13.2,
    unit: '°',
    kind: 'decimal',
    eps: 0.1,
    why: 'Eine volle Runde sind 360°. Pro Tag legt der Mond im Mittel 360° : 27,3 ≈ 13,2° zurück. Das erklärt, warum er pro Tag deutlich mehr als die eigene Breite zwischen den Sternen weiterwandert.',
    fw: 'Bei einer gleichförmigen Kreisbewegung ist der überstrichene Winkel proportional zur Zeit. Eine volle Runde entspricht 360°.',
  }),
  val({
    key: 'ph:k10n:mond-sonnendurchmesser',
    q: 'Sonne und Mond erscheinen am Himmel gleich groß. Der Mond hat den Durchmesser 3 480 km und ist 384 000 km von der Erde entfernt, die Sonne ist 150 Millionen km entfernt. Berechne daraus den Durchmesser der Sonne in Millionen Kilometern.',
    value: 1.36,
    unit: 'Mio. km',
    kind: 'decimal',
    eps: 0.02,
    why: 'Die Sonne ist 150 000 000 km : 384 000 km ≈ 390-mal so weit entfernt wie der Mond. Bei gleichem Sehwinkel muss ihr Durchmesser 390-mal so groß sein: 3 480 km · 390,6 ≈ 1,36 Millionen km. Der tatsächliche Wert beträgt 1,39 Millionen km; die kleine Abweichung stammt von den gerundeten Angaben.',
    fw: 'Zwei Körper erscheinen unter demselben Sehwinkel, wenn das Verhältnis aus Durchmesser und Entfernung bei beiden gleich ist (Strahlensatz). Damit kann man aus Entfernungen und einem bekannten Durchmesser einen unbekannten Durchmesser bestimmen.',
  }),
  val({
    key: 'ph:k10n:mond-modell-abstand',
    q: 'In einem Modell ist die Erde eine Kugel mit dem Durchmesser 1,0 cm (in Wirklichkeit 12 700 km). Der Mond ist in Wirklichkeit 384 000 km von der Erde entfernt. In welchem Abstand von der Erdkugel muss der Mond im Modell stehen?',
    value: 30,
    unit: 'cm',
    kind: 'integer',
    eps: 1,
    why: 'Der Maßstab ergibt sich aus dem Erddurchmesser: 12 700 km entsprechen 1,0 cm. Damit entsprechen 384 000 km dem Wert 384 000 : 12 700 ≈ 30 cm. Der Mond ist also rund 30 Erddurchmesser entfernt.',
    fw: 'In einem Modell werden alle Längen durch denselben Faktor geteilt. Aus dem Verhältnis zweier bekannter Längen erhält man den Maßstab, mit dem man weitere Längen umrechnet.',
  }),
  val({
    key: 'ph:k10n:mond-bahnneigung-abstand',
    q: 'Die Bahnebene des Mondes ist gegen die Ebene der Erdbahn um 5,1° geneigt. Der Mond ist im Mittel 384 000 km von der Erde entfernt. Wie weit steht er an der am weitesten von dieser Ebene entfernten Stelle seiner Bahn höchstens über oder unter ihr? Rechne mit sin 5,1° ≈ 0,089 und gib das Ergebnis in Tausend Kilometern an.',
    value: 34.2,
    unit: 'Tausend km',
    kind: 'decimal',
    eps: 0.3,
    why: 'Der Abstand zur Erde ist die Hypotenuse, der gesuchte Höhenunterschied die Gegenkathete des Winkels 5,1°. Es gilt 384 000 km · sin 5,1° ≈ 384 000 km · 0,089 ≈ 34 200 km. Das sind etwa 5,4 Erdradien: Steht der Neumond so weit über oder unter der Erdbahnebene, geht sein Schatten weit an der Erde vorbei.',
    fw: 'In einem rechtwinkligen Dreieck gilt sin α = Gegenkathete / Hypotenuse. Die Hypotenuse ist hier der Abstand des Mondes von der Erde.',
  }),
  val({
    key: 'ph:k10n:mond-synodischer-monat',
    q: 'Der Mond umkreist die Erde in 27,3 Tagen einmal (bezogen auf die Sterne), die Erde die Sonne in 365,25 Tagen. Pro Tag legt der Mond 1/27,3 eines Umlaufs zurück, die Erde auf ihrer Bahn 1/365,25 eines Umlaufs, beide in derselben Richtung. Gegenüber der Verbindungslinie Sonne–Erde gewinnt der Mond pro Tag die Differenz dieser beiden Anteile. Nach wie vielen Tagen hat er einen ganzen Umlauf gewonnen und steht wieder zwischen Sonne und Erde (Neumond zu Neumond)? Gib das Ergebnis mit einer Nachkommastelle an.',
    value: 29.5,
    unit: 'Tage',
    kind: 'decimal',
    eps: 0.1,
    why: 'Der Mond gewinnt pro Tag 1/27,3 − 1/365,25 ≈ 0,03663 − 0,00274 ≈ 0,03389 Umläufe. Ein ganzer Umlauf Vorsprung ist nach 1 : 0,03389 ≈ 29,5 Tagen erreicht. Von Neumond zu Neumond vergeht also etwa zwei Tage mehr als ein Umlauf des Mondes um die Erde, denn die Erde ist inzwischen auf ihrer Bahn weitergewandert.',
    fw: 'Ein Umlauf in der Zeit T entspricht dem Anteil 1/T eines Umlaufs pro Tag. Bewegen sich zwei Körper in derselben Richtung auf Kreisbahnen, so ist ihre Bewegung relativ zueinander durch die Differenz dieser Anteile bestimmt.',
  }),
  ms({
    key: 'ph:k10n:mond-finsternissaison',
    q: 'Neumond und Vollmond treten alle 14,8 Tage auf, dennoch gibt es nur wenige Finsternisse pro Jahr, und sie häufen sich in zwei Zeitfenstern. Welche Aussagen dazu sind richtig?',
    right: [
      'Die Knotenlinie der Mondbahn zeigt nur zweimal im Jahr ungefähr zur Sonne; nur dann kann ein Neu- oder Vollmond nahe an einem Knoten liegen.',
      'Auf eine Sonnenfinsternis folgt oft etwa zwei Wochen später eine Mondfinsternis (oder umgekehrt).',
      'Zusammen gibt es pro Jahr mindestens vier und höchstens sieben Finsternisse.',
    ],
    wrong: [
      'Sonne, Erde und Mond liegen nur dann auf einer Linie, wenn die Erde der Sonne am nächsten ist, also Anfang Januar.',
      'Finsternisse sind gleichmäßig über das Jahr verteilt, weil sie bei jedem Neu- und Vollmond möglich sind.',
    ],
    why: 'Die Knotenlinie verbindet die beiden Punkte, in denen die Mondbahn die Erdbahnebene schneidet. Ihre Richtung ändert sich nur langsam (ein Umlauf dauert 18,6 Jahre). Während die Erde die Sonne umkreist, zeigt die Knotenlinie deshalb zweimal im Jahr ungefähr zur Sonne, und es gibt zwei Finsternisfenster. Liegt in einem Fenster ein Neumond nahe am Knoten, so passt zwei Wochen später oft auch der Vollmond. Insgesamt sind es vier bis sieben Finsternisse pro Jahr.',
    fw: 'Die Verbindungslinie der beiden Punkte, in denen die Mondbahn die Erdbahnebene schneidet, heißt Knotenlinie. Ihre Richtung ändert sich nur sehr langsam.',
  }),
  ms({
    key: 'ph:k10n:mond-eigenschaften',
    q: 'Welche Aussagen zur Oberfläche und zu den Bedingungen auf dem Mond sind richtig?',
    right: [
      'Der Mond hat praktisch keine Atmosphäre, deshalb schwankt die Oberflächentemperatur zwischen Tag und Nacht um mehrere hundert Grad.',
      'Die dunklen Flächen sind erstarrte Lavaebenen, die meisten Krater stammen von Einschlägen.',
      'Eine Mondnacht dauert etwa zwei Wochen.',
    ],
    wrong: [
      'Die dunklen Flächen sind Meere aus Wasser, die man schon mit einem Fernglas erkennt.',
      'Der Mond leuchtet selbst schwach, weil sein Gestein tagsüber Sonnenlicht speichert und nachts abgibt.',
    ],
    why: 'Ohne Lufthülle gibt es keinen Temperaturausgleich: Am Mondtag steigt die Temperatur auf etwa 120 °C, in der Mondnacht fällt sie auf unter −150 °C. Die „Meere“ sind große Ebenen aus erstarrter Lava, und die Krater entstanden durch Einschläge, die keine Atmosphäre abbremst. Ein Mondtag von Sonnenaufgang bis Sonnenaufgang dauert 29,5 Erdentage, deshalb sind Tag und Nacht je etwa zwei Wochen lang. Er leuchtet nur, weil er Sonnenlicht reflektiert.',
    fw: 'Der Mond ist ein Gesteinskörper mit etwa einem Viertel des Erddurchmessers. Seine Oberfläche wurde über Milliarden Jahre von Einschlägen und früherem Vulkanismus geformt.',
  }),
  ms({
    key: 'ph:k10n:mond-gezeiten',
    q: 'Welche Aussagen zu Ebbe und Flut sind richtig?',
    right: [
      'An den meisten Küsten tritt etwa alle 12 Stunden und 25 Minuten ein Hochwasser auf.',
      'Bei Neumond und bei Vollmond sind die Fluten besonders hoch (Springflut).',
      'Die Anziehungskraft des Mondes auf das Meerwasser ist auf der Mondseite der Erde größer als auf der abgewandten Seite.',
    ],
    wrong: [
      'Der Mond saugt das Wasser der Meere so weit zu sich hin, dass an der abgewandten Seite Ebbe herrscht.',
      'Die beiden Flutberge zeigen immer zur Sonne und von ihr weg.',
    ],
    why: 'Pro Mondtag von 24 h 50 min gibt es zwei Flutberge, also etwa alle 12 h 25 min Hochwasser. Bei Neu- und Vollmond liegen Sonne, Erde und Mond auf einer Linie, die Wirkungen von Mond und Sonne verstärken sich. Die Anziehung nimmt mit dem Abstand ab, deshalb wirkt sie auf der Mondseite stärker als auf der Gegenseite.',
    fw: 'Gezeiten entstehen durch Unterschiede in der Gravitationskraft von Mond und Sonne auf verschiedene Teile der Erde. Der Mond hat dabei wegen seiner geringen Entfernung den größeren Einfluss.',
  }),
  pm({
    key: 'ph:k10n:mond-aufgang',
    q: 'Ordne jeder Mondphase zu, wann und wo man den Mond beobachten kann.',
    pairs: [
      ['Neumond', 'geht etwa zusammen mit der Sonne auf und ist nachts nicht zu sehen'],
      ['Zunehmender Halbmond (erstes Viertel)', 'steht am Abend gegen 18 Uhr im Süden'],
      ['Vollmond', 'geht etwa bei Sonnenuntergang auf und steht um Mitternacht im Süden'],
      ['Abnehmender Halbmond (letztes Viertel)', 'steht am Morgen gegen 6 Uhr im Süden'],
    ],
    why: 'Die Mondphase hängt vom Winkel zwischen Sonne und Mond am Himmel ab. Beim ersten Viertel steht der Mond 90° östlich der Sonne und erreicht den Süden daher 6 Stunden nach der Sonne, also gegen 18 Uhr. Beim Vollmond liegt er der Sonne gegenüber, beim letzten Viertel 90° westlich von ihr.',
    fw: 'Der Mond wandert in einem Monat einmal durch alle Himmelsrichtungen relativ zur Sonne. Die Sonne steht mittags im Süden und ist ein guter Bezugspunkt für die Tageszeit.',
  }),
  ce({
    key: 'ph:k10n:mond-finsternistypen',
    q: 'Ordne jeder Stellung von Sonne, Mond und Erde die Erscheinung zu, die man beobachtet.',
    leftTitle: 'Stellung',
    rightTitle: 'Erscheinung',
    pairs: [
      [
        'Neumond, der Kernschatten des Mondes erreicht die Erde.',
        'totale Sonnenfinsternis in einem schmalen Streifen',
      ],
      [
        'Neumond, der Mond ist gerade erdfern, sein Kernschatten endet vor der Erde.',
        'ringförmige Sonnenfinsternis',
      ],
      [
        'Vollmond, der Mond steht vollständig im Kernschatten der Erde.',
        'totale Mondfinsternis mit rötlichem Mond',
      ],
      [
        'Vollmond, der Mond streift nur den Halbschatten der Erde.',
        'schwache Verdunkelung ohne deutliche Abschattung',
      ],
    ],
    why: 'Die Mondbahn ist eine Ellipse. Ist der Mond erdnah, erscheint er groß genug, um die Sonne ganz zu bedecken. Ist er erdfern, erscheint er etwas kleiner, und ein Ring der Sonne bleibt sichtbar. Bei Vollmond hängt es davon ab, ob der Mond durch Kern- oder Halbschatten der Erde läuft.',
    fw: 'Der Schatten eines Himmelskörpers besteht aus Kernschatten und Halbschatten. Der Mond bewegt sich auf einer Ellipse um die Erde, sein Abstand zur Erde schwankt deshalb.',
  }),
  mc({
    key: 'ph:k10n:mond-erdlicht',
    q: 'Einige Tage nach Neumond sieht man abends eine schmale helle Mondsichel. Der Rest der Mondscheibe ist nicht ganz dunkel, sondern leuchtet schwach aschgrau. Woher kommt dieses schwache Licht?',
    right: 'Die Erde steht vom Mond aus gesehen fast voll am Himmel und beleuchtet seine Nachtseite mit reflektiertem Sonnenlicht.',
    wrong: [
      'Der Mond leuchtet auf seiner Nachtseite selbst schwach, weil sein Gestein Wärme abstrahlt.',
      'Die Sterne beleuchten die Nachtseite des Mondes so stark, dass man sie noch erkennen kann.',
      'Die Erdatmosphäre streut Sonnenlicht hinter der Erde um und lenkt es auf die Nachtseite des Mondes.',
    ],
    why: 'Wenn wir von der Erde aus den Mond als schmale Sichel sehen, sieht ein Beobachter auf dem Mond die Erde fast als volle, hell erleuchtete Scheibe. Sie ist am Mondhimmel etwa 50-mal heller als der Vollmond bei uns. Dieses Erdlicht beleuchtet die Nachtseite des Mondes und macht sie schwach sichtbar.',
    fw: 'Der Mond leuchtet nicht selbst, sondern reflektiert Licht. Auch die Erde reflektiert einen großen Teil des Sonnenlichts, das auf sie fällt.',
  }),
  val({
    key: 'ph:k10n:mond-erdschatten-breite',
    q: 'Der Kernschatten der Erde ist ein Kegel. Er beginnt an der Erde mit dem Erddurchmesser 12 700 km und läuft nach 1,4 Millionen km (gerundet) in einer Spitze zusammen. Wie breit ist der Kernschatten in der Entfernung des Mondes (384 000 km von der Erde)? Gib das Ergebnis in Tausend Kilometern mit einer Nachkommastelle an.',
    value: 9.2,
    unit: 'Tausend km',
    kind: 'decimal',
    eps: 0.1,
    why: 'Der Durchmesser des Kegels nimmt gleichmäßig vom Wert 12 700 km auf null ab. Nach 384 000 km von 1 400 000 km Gesamtlänge ist der Anteil 384 : 1 400 ≈ 0,274 verbraucht, es bleiben 0,726. Die Breite ist 12 700 km · 0,726 ≈ 9 200 km. Das ist mehr als das Zweieinhalbfache des Monddurchmessers von 3 480 km, deshalb kann der Mond bei einer totalen Mondfinsternis vollständig im Kernschatten liegen und kann dort bis zu knapp zwei Stunden verweilen.',
    fw: 'Hinter einer beleuchteten Kugel entsteht ein Kernschatten in Form eines Kegels. Sein Durchmesser nimmt mit dem Abstand von der Kugel gleichmäßig ab, bis er an der Spitze null wird.',
  }),
  pm({
    key: 'ph:k10n:mond-begriffe',
    q: 'Ordne jedem Begriff der Mondbewegung die passende Beschreibung zu.',
    pairs: [
      ['Perigäum', 'erdnächster Punkt der Mondbahn'],
      ['Apogäum', 'erdfernster Punkt der Mondbahn'],
      ['Knoten der Mondbahn', 'Punkt, an dem die Mondbahn die Ebene der Erdbahn durchstößt'],
      ['Siderischer Monat', 'Umlaufzeit des Mondes bezogen auf die Sterne, 27,3 Tage'],
    ],
    why: 'Die Mondbahn ist eine Ellipse, deshalb schwankt der Abstand zwischen etwa 356 000 km im Perigäum und etwa 407 000 km im Apogäum. Die Knoten sind die beiden Schnittpunkte der Mondbahn mit der Erdbahnebene, an ihnen können Finsternisse entstehen. Der siderische Monat misst einen Umlauf bezogen auf die Sterne, der synodische (29,5 Tage) von Neumond zu Neumond.',
    fw: 'Zur Beschreibung von Bahnen verwendet man eigene Fachbegriffe. Sie legen fest, auf welchen Punkt der Bahn oder auf welche Bezugsrichtung man sich bezieht.',
  }),
)

// ─── ph-k10-lb2-jahreszeiten: Jahreszeiten ────────────────────────────────────

const jahreszeiten: Topic['generate'] = mixedVariants(
  val({
    key: 'ph:k10n:jz-sommer-dresden',
    q: 'Dresden liegt auf 51° nördlicher Breite. Zur Sommersonnenwende steht die Sonne mittags senkrecht über dem Breitenkreis 23,4° nördlicher Breite (nördlicher Wendekreis). Wie hoch steht die Sonne mittags in Dresden über dem Horizont?',
    value: 62.4,
    unit: '°',
    kind: 'decimal',
    eps: 0.1,
    why: 'Dresden liegt 51° − 23,4° = 27,6° nördlich des Breitenkreises, über dem die Sonne senkrecht steht. Die Mittagshöhe ist deshalb 90° − 27,6° = 62,4°.',
    fw: 'Über einem bestimmten Breitenkreis steht die Sonne mittags senkrecht (90° hoch). Für andere Orte verringert sich die Mittagshöhe um den Breitenunterschied: h = 90° − |φ − δ|. Dabei ist φ die geografische Breite des Orts und δ die Breite des Orts mit senkrechtem Sonnenstand.',
  }),
  val({
    key: 'ph:k10n:jz-winter-dresden',
    q: 'Zur Wintersonnenwende steht die Sonne mittags senkrecht über dem Breitenkreis 23,4° südlicher Breite (südlicher Wendekreis). Wie hoch steht die Sonne dann mittags in Dresden (51° nördliche Breite) über dem Horizont?',
    value: 15.6,
    unit: '°',
    kind: 'decimal',
    eps: 0.1,
    why: 'Der Breitenunterschied zwischen Dresden (+51°) und dem südlichen Wendekreis (−23,4°) beträgt 74,4°. Die Mittagshöhe ist 90° − 74,4° = 15,6°. Die Sonne steht mittags also nur wenig über dem Horizont.',
    fw: 'Über einem bestimmten Breitenkreis steht die Sonne mittags senkrecht (90° hoch). Für andere Orte verringert sich die Mittagshöhe um den Breitenunterschied: h = 90° − |φ − δ|. Dabei ist δ die Breite des Orts mit senkrechtem Sonnenstand; Breiten auf der Südhalbkugel zählen negativ.',
  }),
  val({
    key: 'ph:k10n:jz-tromso-winter',
    q: 'Tromsø liegt auf 69,7° nördlicher Breite. Zur Wintersonnenwende steht die Sonne mittags senkrecht über 23,4° südlicher Breite. Berechne die Mittagshöhe der Sonne in Tromsø. Ein negativer Wert bedeutet, dass die Sonne unter dem Horizont bleibt.',
    value: -3.1,
    unit: '°',
    kind: 'decimal',
    eps: 0.1,
    why: 'Der Breitenunterschied beträgt 69,7° + 23,4° = 93,1°. Die Mittagshöhe ist 90° − 93,1° = −3,1°. Die Sonne bleibt in Tromsø im Dezember den ganzen Tag unter dem Horizont: Polarnacht.',
    fw: 'Die Mittagshöhe der Sonne ergibt sich aus h = 90° − |φ − δ|. Ein negativer Wert bedeutet, dass die Sonne zur Mittagszeit unter dem Horizont steht und an diesem Tag gar nicht aufgeht.',
  }),
  mc({
    key: 'ph:k10n:jz-abstand-sonne',
    q: 'Die Erde ist Anfang Januar etwa 147 Millionen km von der Sonne entfernt, Anfang Juli etwa 152 Millionen km. Was folgt daraus für die Jahreszeiten auf der Nordhalbkugel?',
    right: 'Der Abstandsunterschied beträgt nur etwa 3 % und spielt für die Jahreszeiten keine wesentliche Rolle; entscheidend ist der Einstrahlwinkel.',
    wrong: [
      'Im Januar ist es wegen der Sonnennähe auf der Nordhalbkugel am wärmsten.',
      'Der Sommer entsteht, weil die Erde im Juli der Sonne am nächsten ist.',
      'Auf der Südhalbkugel ist im Januar Winter, weil dort die Sonne zu weit entfernt ist.',
    ],
    why: 'Die Erde ist im Januar der Sonne am nächsten, trotzdem ist dann auf der Nordhalbkugel Winter. Der Abstand ändert sich nur um etwa 3 %, die Bestrahlung deshalb nur um wenige Prozent. Die Jahreszeiten entstehen durch die geneigte Erdachse: Sonnenhöhe und Tageslänge ändern sich stark.',
    fw: 'Die Erde läuft auf einer fast kreisförmigen Ellipse um die Sonne. Der sonnennächste Punkt heißt Perihel, der sonnenfernste Aphel.',
  }),
  val({
    key: 'ph:k10n:jz-einstrahlung-verhaeltnis',
    q: 'Ein Sonnenlichtbündel trifft einmal unter der Sonnenhöhe 60° und einmal unter der Sonnenhöhe 20° auf den ebenen Boden. Wievielmal größer ist die Bestrahlungsstärke (Leistung pro Fläche) im ersten Fall? Rechne mit sin 60° ≈ 0,866 und sin 20° ≈ 0,342 und gib das Ergebnis mit einer Nachkommastelle an.',
    value: 2.5,
    unit: '',
    kind: 'decimal',
    eps: 0.05,
    why: 'Die Bestrahlungsstärke ist proportional zu sin h. Mit sin 60° ≈ 0,866 und sin 20° ≈ 0,342 ist das Verhältnis 0,866 : 0,342 ≈ 2,5. Bei der flachen Sonne verteilt sich dieselbe Leistung auf eine größere Bodenfläche.',
    fw: 'Ein Lichtbündel mit dem Querschnitt A trifft bei der Sonnenhöhe h auf eine Bodenfläche der Größe A / sin h. Die Bestrahlungsstärke ist deshalb proportional zu sin h.',
  }),
  ms({
    key: 'ph:k10n:jz-sommersonnenwende',
    q: 'Welche Aussagen gelten für Dresden (51° nördliche Breite) am Tag der Sommersonnenwende (etwa 21. Juni)?',
    right: [
      'Die Mittagshöhe der Sonne ist größer als an jedem anderen Tag des Jahres.',
      'Die Sonne geht im Nordosten auf und im Nordwesten unter.',
      'Der Tag ist deutlich länger als die Nacht, er dauert etwa 16 bis 17 Stunden.',
    ],
    wrong: [
      'Die Sonne steht mittags senkrecht über Dresden.',
      'Die Erde hat an diesem Tag ihren geringsten Abstand zur Sonne.',
    ],
    why: 'Zur Sommersonnenwende ist die Nordhalbkugel am stärksten der Sonne zugeneigt: Die Sonne erreicht in Dresden ihre größte Mittagshöhe des Jahres, geht im Nordosten auf, im Nordwesten unter und ist rund 16,5 Stunden sichtbar. Senkrecht steht sie nur über dem nördlichen Wendekreis, nicht über Dresden. Der Abstand zur Sonne spielt keine Rolle: Die Erde ist Anfang Juli sogar am weitesten von der Sonne entfernt.',
    fw: 'Die Erdachse ist gegen die Bahnebene der Erde geneigt und behält ihre Richtung im Raum bei. Deshalb ändern sich im Jahreslauf Höhe und Bahn der Sonne am Himmel.',
  }),
  pm({
    key: 'ph:k10n:jz-datum-ereignis',
    q: 'Ordne jedem Datum bzw. Ort die zutreffende Aussage zu.',
    pairs: [
      ['21. Juni', 'Die Sonne steht mittags senkrecht über dem nördlichen Wendekreis.'],
      ['21. Dezember', 'Die Sonne steht mittags senkrecht über dem südlichen Wendekreis.'],
      ['21. März und 23. September', 'Die Sonne steht mittags senkrecht über dem Äquator, Tag und Nacht sind fast überall gleich lang.'],
      ['Nördlich des Polarkreises im Juni', 'Die Sonne geht nicht unter (Polartag).'],
    ],
    why: 'Der senkrechte Sonnenstand wandert im Lauf des Jahres zwischen den beiden Wendekreisen hin und her. Zur Tagundnachtgleiche liegt er auf dem Äquator. Auf der Nordhalbkugel ist im Juni nördlich des Polarkreises Polartag.',
    fw: 'Die Wendekreise liegen bei 23,4° nördlicher und südlicher Breite. Zusammen mit den Polarkreisen begrenzen sie die Zonen mit unterschiedlichem Sonnenverlauf.',
  }),
  ce({
    key: 'ph:k10n:jz-ursache-wirkung',
    q: 'Ordne jeder Ursache die passende Wirkung für die Jahreszeiten zu.',
    leftTitle: 'Ursache',
    rightTitle: 'Wirkung',
    pairs: [
      [
        'Die Erdachse behält ihre Neigung im Raum bei, während die Erde die Sonne umkreist.',
        'Abwechselnd ist die Nord- und die Südhalbkugel der Sonne zugeneigt.',
      ],
      [
        'Im Winter fällt das Sonnenlicht flach auf den Boden.',
        'Dieselbe Strahlungsleistung verteilt sich auf eine größere Fläche, der Boden wird weniger stark erwärmt.',
      ],
      [
        'Wasser hat eine große spezifische Wärmekapazität.',
        'Die wärmsten Wochen liegen nach der Sommersonnenwende, weil sich das Meer nur langsam erwärmt.',
      ],
      [
        'Im Sommer ist der Tag länger als die Nacht.',
        'Der Boden empfängt an einem Tag mehr Strahlungsenergie.',
      ],
    ],
    why: 'Die Neigung der Erdachse führt zu wechselnder Sonnenhöhe und Tageslänge. Flaches Licht verteilt dieselbe Leistung auf mehr Fläche. Das Meer speichert viel Wärme und reagiert träge, deshalb hinkt die Temperatur der Sonnenhöhe hinterher.',
    fw: 'Die Jahreszeiten werden von der Einstrahlung bestimmt, die von der Sonnenhöhe und der Tageslänge abhängt. Wärmespeicher wie Meere und Boden verzögern die Temperaturänderung.',
  }),
  (): Task =>
    withFw(
      numberLineMultiTask({
        question:
          'Ein Ort liegt auf 50° nördlicher Breite. Trage auf der Skala die Mittagshöhe der Sonne über dem Horizont an der Wintersonnenwende, der Tagundnachtgleiche und der Sommersonnenwende ein. Die Sonne steht dann senkrecht über 23,4° S, 0° bzw. 23,4° N.',
        min: 0,
        max: 90,
        step: 10,
        snap: 5,
        tolerance: 2.5,
        labelEvery: 3,
        items: [
          { id: 'w', label: '21.12.', value: 15 },
          { id: 'g', label: '21.3.', value: 40 },
          { id: 's', label: '21.6.', value: 65 },
        ],
        solution: '21.12.: etwa 15° (16,6°); 21.3.: 40°; 21.6.: etwa 65° (63,4°)',
        explanation:
          'Mit h = 90° − |φ − δ| ergibt sich im Dezember 90° − 73,4° = 16,6°, zur Tagundnachtgleiche 90° − 50° = 40° und im Juni 90° − 26,6° = 63,4°. Auf 5° gerundet liegen die Marken bei 15°, 40° und 65°.',
        instruction: 'Ziehe jede Beschriftung an die passende Stelle der Skala (auf 5° genau).',
        dedupeKey: 'ph:k10n:jz-zahlenstrahl-mittagshoehe',
      }),
      'Die Mittagshöhe der Sonne folgt aus h = 90° − |φ − δ|. Dabei ist δ die Breite, über der die Sonne an dem Tag senkrecht steht.',
    ),
  mc({
    key: 'ph:k10n:jz-suedhalbkugel',
    q: 'In Australien feiert man Weihnachten im Hochsommer. Welche Erklärung trifft zu?',
    right: 'Im Dezember ist die Südhalbkugel der Sonne zugeneigt, die Sonne steht dort mittags hoch und die Tage sind lang.',
    wrong: [
      'Australien liegt im Dezember näher an der Sonne als Europa, deshalb ist es dort heißer.',
      'Australien liegt am Äquator, dort ist das ganze Jahr über Sommer.',
      'Im Dezember dreht sich die Erde auf der Südhalbkugel schneller, was zu mehr Sonnenstrahlung führt.',
    ],
    why: 'Die Erdachse behält ihre Richtung im Raum bei. Im Dezember ist die Südhalbkugel der Sonne zugeneigt, die Sonne steht dort hoch und die Tage sind lang. Gleichzeitig ist auf der Nordhalbkugel Winter. Der Abstand zur Sonne ist für beide Halbkugeln gleich.',
    fw: 'Die beiden Halbkugeln der Erde erleben die Jahreszeiten zeitversetzt. Wenn auf der einen Halbkugel Sommer ist, ist auf der anderen Winter.',
  }),
  srt({
    key: 'ph:k10n:jz-sort-sommerhoehe',
    q: 'Ordne die Orte nach der Mittagshöhe der Sonne am 21. Juni. Beginne mit der kleinsten Höhe. Breiten: Tromsø 69,7° N, Dresden 51° N, Quito 0°, Rom 41,9° N, Kairo 30° N. Die Sonne steht am 21. Juni mittags senkrecht über 23,4° N.',
    inOrder: ['Tromsø', 'Dresden', 'Quito', 'Rom', 'Kairo'],
    why: 'Mit h = 90° − |φ − 23,4°| ergibt sich für Tromsø 43,7°, Dresden 62,4°, Quito 66,6°, Rom 71,5° und Kairo 83,4°. Quito liegt trotz seiner Lage am Äquator nicht an der Spitze, denn die Sonne steht im Juni über 23,4° N, nicht über dem Äquator.',
    fw: 'Die Mittagshöhe der Sonne hängt vom Breitenunterschied zwischen dem Ort und dem Breitenkreis des senkrechten Sonnenstands ab. Es kommt auf den Abstand der Breiten an, nicht auf die Breite allein.',
  }),
  val({
    key: 'ph:k10n:jz-polarkreis-breite',
    q: 'Die Erdachse ist um 23,4° gegen die Senkrechte zur Erdbahnebene geneigt. Bei welcher geografischen Breite liegt der nördliche Polarkreis?',
    value: 66.6,
    unit: '° N',
    kind: 'decimal',
    eps: 0.05,
    why: 'Am Polarkreis bleibt die Sonne zur Sonnenwende gerade noch den ganzen Tag über dem Horizont. Ihr Breitenabstand vom Pol entspricht der Achsneigung: 90° − 23,4° = 66,6°. Nördlich dieser Breite gibt es Polartag und Polarnacht.',
    fw: 'Am Polarkreis erreicht die Sonne zur Sonnenwende gerade noch den Horizont, ohne darunter zu sinken beziehungsweise ohne darüber aufzugehen. Daraus ergibt sich ein fester Zusammenhang mit der Neigung der Erdachse.',
  }),
  val({
    key: 'ph:k10n:jz-schattenlaenge',
    q: 'Ein Mast ist 8,0 m hoch. Im Winter steht die Sonne mittags 15° über dem Horizont (tan 15° ≈ 0,268). Wie lang ist der Schatten des Mastes auf ebenem Boden? Gib das Ergebnis in Metern mit einer Nachkommastelle an.',
    value: 29.9,
    unit: 'm',
    kind: 'decimal',
    eps: 0.2,
    why: 'Mastlänge, Schatten und Sonnenstrahl bilden ein rechtwinkliges Dreieck. Es gilt tan 15° = 8,0 m / Schattenlänge, also Schattenlänge = 8,0 m / 0,268 ≈ 29,9 m. Im Sommer, bei 62° Sonnenhöhe (tan 62° ≈ 1,88), wäre der Schatten nur etwa 4,3 m lang.',
    fw: 'In einem rechtwinkligen Dreieck gilt tan α = Gegenkathete / Ankathete. Der Schatten ist die Ankathete des Sonnenhöhen-Winkels, der Mast die Gegenkathete.',
  }),
  ms({
    key: 'ph:k10n:jz-zenit-orte',
    q: 'An welchen Orten steht die Sonne im Lauf eines Jahres mittags mindestens einmal genau senkrecht (im Zenit)? Breiten: Singapur 1,3° N, Mumbai 19,1° N, Lima 12,0° S, Kairo 30,0° N, Dresden 51° N, Kapstadt 34° S.',
    right: ['Singapur', 'Mumbai', 'Lima'],
    wrong: ['Kairo', 'Dresden', 'Kapstadt'],
    why: 'Die Sonne steht im Zenit nur zwischen den Wendekreisen, also zwischen 23,4° S und 23,4° N. Singapur, Mumbai und Lima liegen in diesem Gürtel. Kairo, Dresden und Kapstadt liegen außerhalb, dort steht die Sonne nie senkrecht.',
    fw: 'Der senkrechte Sonnenstand wandert im Jahreslauf zwischen zwei Breitenkreisen hin und her. Außerhalb dieses Bereichs erreicht die Sonne den Zenit nie.',
  }),
  mc({
    key: 'ph:k10n:jz-achse-senkrecht',
    q: 'Gedankenexperiment: Die Erdachse stünde senkrecht auf der Bahnebene der Erde (keine Achsneigung), die Bahn bliebe unverändert. Was würde sich für Dresden ändern?',
    right: 'Mittagshöhe der Sonne und Tageslänge blieben das ganze Jahr nahezu gleich, es gäbe keine ausgeprägten Jahreszeiten.',
    wrong: [
      'Auf der Nordhalbkugel wäre dauerhaft Sommer, weil die Sonne immer gleich hoch steht wie im Juni.',
      'Die Jahreszeiten würden deutlich stärker, weil sich allein der Abstand zur Sonne auswirkt.',
      'Am Nordpol gäbe es dann das ganze Jahr Polartag, weil die Sonne nie untergeht.',
    ],
    why: 'Ohne Achsneigung stünde die Sonne mittags jeden Tag über dem Äquator senkrecht, und überall wäre der Tag das ganze Jahr etwa 12 Stunden lang. Die geringen Abstandsänderungen von rund 3 % würden nur schwache Schwankungen bewirken. Die Jahreszeiten entstehen also durch die Achsneigung, nicht durch den Abstand.',
    fw: 'Die Erdachse ist gegen die Senkrechte zur Bahnebene geneigt. Die Neigung bestimmt, über welchem Breitenkreis die Sonne mittags senkrecht stehen kann.',
  }),
  mc({
    key: 'ph:k10n:jz-aequator-tageslaenge',
    q: 'Am Äquator ist der Tag das ganze Jahr über etwa 12 Stunden lang. Wie lässt sich das erklären?',
    right: 'Die Bahn der Sonne am Himmel steht dort senkrecht zum Horizont und wird von ihm das ganze Jahr in zwei gleich lange Hälften geteilt.',
    wrong: [
      'Die Sonne steht am Äquator das ganze Jahr mittags senkrecht und scheint deshalb immer gleich lange.',
      'Am Äquator ist die Erde der Sonne am nächsten, deshalb ändert sich die Tageslänge nicht.',
      'Am Äquator dreht sich die Erde schneller, deshalb bleibt der Tag gleich lang.',
    ],
    why: 'Am Äquator liegt die Erdachse parallel zum Horizont. Die Sonne steigt deshalb jeden Tag senkrecht zum Horizont auf und wieder ab, und der Horizont teilt ihre Tagesbahn in zwei gleich große Teile. Senkrecht steht die Sonne mittags nur an zwei Tagen im Jahr, im März und September.',
    fw: 'Die Tageslänge hängt davon ab, wie weit die Tagesbahn der Sonne über dem Horizont verläuft. Dieser Anteil ändert sich mit der geografischen Breite und der Jahreszeit.',
  }),
)

// ─── ph-k10-lb2-lichtjahr: Entfernungen und Lichtjahr ─────────────────────────

const lichtjahr: Topic['generate'] = mixedVariants(
  val({
    key: 'ph:k10n:ent-voyager-ae-pro-jahr',
    q: 'Die Raumsonde Voyager 1 entfernt sich mit der Geschwindigkeit 17 km/s von der Sonne. Rechne mit 1 AE = 1,5·10⁸ km und einem Jahr von 3,15·10⁷ s (Zehnerpotenz: 10⁸ = 100 Millionen). Um wie viele AE entfernt sich die Sonde pro Jahr? Gib das Ergebnis mit einer Nachkommastelle an.',
    value: 3.6,
    unit: 'AE',
    kind: 'decimal',
    eps: 0.08,
    why: 'In einem Jahr legt die Sonde 17 km/s · 3,15·10⁷ s ≈ 5,4·10⁸ km zurück. Geteilt durch 1,5·10⁸ km pro AE ergibt das etwa 3,6 AE pro Jahr.',
    fw: 'Die Astronomische Einheit (AE) ist der mittlere Abstand zwischen Erde und Sonne. Zum Umrechnen teilt man die Strecke in Kilometern durch die Länge einer AE in Kilometern.',
  }),
  val({
    key: 'ph:k10n:ent-voyager-proxima',
    q: 'Die Raumsonde Voyager 1 fliegt mit 17 km/s. Der Stern Proxima Centauri ist 4,0·10¹³ km entfernt (10¹³ = 10 Billionen). Rechne mit einem Jahr von 3,15·10⁷ s. Wie viele Jahre würde die Sonde bei gleicher Geschwindigkeit dorthin brauchen? Gib das Ergebnis in Tausend Jahren an.',
    value: 75,
    unit: 'Tausend Jahre',
    kind: 'integer',
    eps: 1,
    why: 'Die Flugdauer ist t = s / v = 4,0·10¹³ km : 17 km/s ≈ 2,35·10¹² s. Geteilt durch 3,15·10⁷ s pro Jahr ergibt das etwa 74 700 Jahre, also rund 75 Tausend Jahre. Mit heutiger Raumfahrttechnik sind Sterne unerreichbar fern.',
    fw: 'Bei gleichförmiger Bewegung gilt t = s / v. Beim Rechnen mit Zehnerpotenzen teilt man die Faktoren und subtrahiert die Hochzahlen.',
  }),
  val({
    key: 'ph:k10n:ent-andromeda-km',
    q: 'Die Andromedagalaxie ist 2,5 Millionen Lichtjahre entfernt. Rechne mit 1 Lj = 9,5·10¹² km. Gib die Entfernung in der Einheit 10¹⁹ km an (Hilfe: 10⁶ · 10¹² = 10¹⁸).',
    value: 2.4,
    unit: '· 10¹⁹ km',
    kind: 'decimal',
    eps: 0.05,
    why: 'Es gilt 2,5·10⁶ · 9,5·10¹² km = 23,75·10¹⁸ km = 2,4·10¹⁹ km. Die Entfernung zur Andromedagalaxie beträgt also rund 24 Trillionen Kilometer.',
    fw: 'Ein Lichtjahr ist die Strecke, die Licht in einem Jahr zurücklegt. Zum Umrechnen multipliziert man die Entfernung in Lichtjahren mit der Länge eines Lichtjahrs.',
  }),
  val({
    key: 'ph:k10n:ent-lj-in-ae',
    q: 'Wie viele Astronomische Einheiten (AE) entspricht ein Lichtjahr? Rechne mit 1 Lj = 9,5·10¹² km und 1 AE = 1,5·10⁸ km. Gib das Ergebnis in Tausend AE an.',
    value: 63.3,
    unit: 'Tausend AE',
    kind: 'decimal',
    eps: 0.5,
    why: 'Es gilt 9,5·10¹² km : 1,5·10⁸ km ≈ 6,3·10⁴ = 63 000. Ein Lichtjahr entspricht also rund 63 000 Abständen Erde–Sonne. Das erklärt, warum man zwischen den Sternen nicht mehr in AE rechnet.',
    fw: 'Zum Umrechnen zwischen zwei Längeneinheiten teilt man ihre Längen in einer gemeinsamen Einheit, hier in Kilometern. Das Ergebnis gibt an, wie oft die kleinere Einheit in die größere passt.',
  }),
  val({
    key: 'ph:k10n:ent-sirius-funk',
    q: 'Der Stern Sirius ist 8,6 Lichtjahre von der Erde entfernt. Von der Erde wird eine Funkbotschaft zu einem Planeten bei Sirius gesendet, der sofort antwortet. Nach wie vielen Jahren kommt die Antwort frühestens auf der Erde an?',
    value: 17.2,
    unit: 'Jahre',
    kind: 'decimal',
    eps: 0.05,
    why: 'Funkwellen breiten sich mit Lichtgeschwindigkeit aus und brauchen 8,6 Jahre für den Hinweg. Die Antwort braucht für den Rückweg dieselbe Zeit. Zusammen sind das 2 · 8,6 Jahre = 17,2 Jahre.',
    fw: 'Radiowellen und Licht sind elektromagnetische Wellen und breiten sich im Vakuum mit derselben Geschwindigkeit aus. Die Zeit, die ein Signal für eine Strecke braucht, ist die Strecke geteilt durch die Lichtgeschwindigkeit.',
  }),
  (): Task =>
    withFw(
      numberLineMultiTask({
        question:
          'Schreibe jede Entfernung in Metern in der Form a · 10ⁿ m mit 1 ≤ a < 10 (Beispiel: 25 km = 2,5 · 10⁴ m, also n = 4). Trage die Hochzahl n auf der Skala ein für: Erdradius 6 400 km, Entfernung Erde–Mond 384 000 km, Entfernung Erde–Sonne 150 Millionen km, Entfernung Sonne–Neptun 4,5 Milliarden km (alle Werte gerundet).',
        min: 5,
        max: 13,
        step: 1,
        snap: 1,
        labelEvery: 8,
        items: [
          { id: 'r', label: 'Erdrad.', value: 6 },
          { id: 'm', label: 'Mond', value: 8 },
          { id: 's', label: 'Sonne', value: 11 },
          { id: 'n', label: 'Neptun', value: 12 },
        ],
        solution: 'Erdradius n = 6; Erde–Mond n = 8; Erde–Sonne n = 11; Sonne–Neptun n = 12',
        explanation:
          '6 400 km = 6,4·10⁶ m (n = 6). 384 000 km = 3,84·10⁸ m (n = 8). 150 Millionen km = 1,5·10¹¹ m (n = 11). 4,5 Milliarden km = 4,5·10¹² m (n = 12). Man rechnet zuerst in Meter um (1 km = 10³ m) und liest dann die Hochzahl ab. Von der Erde bis Neptun überspannen die Entfernungen sechs Zehnerpotenzen.',
        instruction: 'Ziehe jede Beschriftung an die passende Stelle der Skala.',
        dedupeKey: 'ph:k10n:ent-zahlenstrahl-sonnensystem',
      }),
      'Zehnerpotenzen erlauben es, sehr verschiedene Längen auf einer Skala darzustellen. Bei einer Zahl a·10ⁿ mit 1 ≤ a < 10 gibt n die Größenordnung an. Beim Umrechnen von km in m addiert man 3 zur Hochzahl.',
    ),
  (): Task =>
    withFw(
      numberLineMultiTask({
        question:
          'Rechne mit 1 Lj = 9,5·10¹⁵ m. Schreibe jede Entfernung in Metern in der Form a · 10ⁿ m mit 1 ≤ a < 10 und trage die Hochzahl n auf der Skala ein für: Proxima Centauri 4,2 Lj, Wega 25 Lj, Zentrum der Milchstraße 26 000 Lj und Andromedagalaxie (M31) 2,5 Millionen Lj (alle Werte gerundet).',
        min: 15,
        max: 23,
        step: 1,
        snap: 1,
        labelEvery: 8,
        items: [
          { id: 'p', label: 'Proxima', value: 16 },
          { id: 'w', label: 'Wega', value: 17 },
          { id: 'z', label: 'Zentrum', value: 20 },
          { id: 'a', label: 'M31', value: 22 },
        ],
        solution: 'Proxima n = 16; Wega n = 17; Zentrum n = 20; M31 n = 22',
        explanation:
          'Umgerechnet in Meter: Proxima 4,2 · 9,5·10¹⁵ m ≈ 4,0·10¹⁶ m (n = 16), Wega 25 · 9,5·10¹⁵ m ≈ 2,4·10¹⁷ m (n = 17), das Zentrum der Milchstraße 26 000 · 9,5·10¹⁵ m ≈ 2,5·10²⁰ m (n = 20) und M31 2,5·10⁶ · 9,5·10¹⁵ m ≈ 2,4·10²² m (n = 22). Wichtig ist, dass der Faktor a zwischen 1 und 10 liegt: 39,9·10¹⁵ m schreibt man als 3,99·10¹⁶ m.',
        instruction: 'Ziehe jede Beschriftung an die passende Stelle der Skala.',
        dedupeKey: 'ph:k10n:ent-zahlenstrahl-galaxien',
      }),
      'Zum Einordnen rechnet man die Entfernung zuerst in Meter um und bringt sie dann in die Form a·10ⁿ mit 1 ≤ a < 10. Mit jeder Hochzahl um eins größer wird die Entfernung zehnmal so groß.',
    ),
  srt({
    key: 'ph:k10n:ent-sort-einheiten',
    q: 'Ordne die Längen nach ihrer Größe. Beginne mit der kürzesten.',
    inOrder: ['1 000 AE', '1 Lichtjahr', '1 Parsec', '1 Kiloparsec', '1 Megaparsec'],
    why: '1 000 AE sind rund 1,5·10¹¹ km. Ein Lichtjahr hat etwa 9,5·10¹² km, ein Parsec rund 3,1·10¹³ km (3,26 Lj). Ein Kiloparsec sind 1 000 Parsec (rund 3 300 Lj), ein Megaparsec eine Million Parsec (rund 3,3 Millionen Lj).',
    fw: 'In der Astronomie werden Längen in Astronomischen Einheiten, Lichtjahren oder Parsec angegeben. Die Vorsilben Kilo (10³) und Mega (10⁶) vervielfachen eine Einheit.',
  }),
  mc({
    key: 'ph:k10n:ent-parsec-lichtjahr',
    q: 'Astronomen geben Entfernungen oft in Parsec (pc) an. Wie verhält sich ein Parsec zu einem Lichtjahr?',
    right: 'Ein Parsec ist größer als ein Lichtjahr und entspricht etwa 3,3 Lichtjahren.',
    wrong: [
      'Ein Parsec ist kleiner als ein Lichtjahr und entspricht etwa 0,3 Lichtjahren.',
      'Beide Einheiten sind gleich lang, nur der Name unterscheidet sich.',
      'Ein Parsec ist eine Zeiteinheit, ein Lichtjahr dagegen eine Längeneinheit.',
    ],
    why: 'Ein Parsec ist die Entfernung, aus der man die Erdbahnhalbachse (1 AE) unter dem Winkel einer Bogensekunde sieht. Das sind etwa 3,26 Lichtjahre oder 3,1·10¹³ km. Beide Einheiten messen Längen, das Parsec ist die größere.',
    fw: 'Das Parsec leitet sich aus der Parallaxe ab: der Verschiebung der Richtung zu einem Stern, wenn die Erde ihre Bahn durchläuft. Man misst solche Winkel in Bogensekunden; eine Bogensekunde ist 1/3600 Grad.',
  }),
  mc({
    key: 'ph:k10n:ent-parallaxe-halbjahr',
    q: 'Beobachtet man einen nahen Stern im Abstand eines halben Jahres, so ist seine Richtung gegenüber den fernen Hintergrundsternen leicht verschoben. Was ist die Ursache?',
    right: 'Die Erde befindet sich auf gegenüberliegenden Seiten ihrer Bahn und blickt aus verschiedenen Richtungen auf den Stern.',
    wrong: [
      'Der Stern bewegt sich selbst im Jahreslauf hin und her und kehrt nach einem Jahr zurück.',
      'Die Erdatmosphäre lenkt das Licht je nach Jahreszeit unterschiedlich ab.',
      'Das Licht des Sterns braucht ein halbes Jahr, bis es den Hintergrund erreicht.',
    ],
    why: 'Von zwei Punkten der Erdbahn, die 2 AE auseinanderliegen, erscheint ein naher Stern vor dem Hintergrund an verschiedenen Orten. Der Effekt heißt Parallaxe. Je näher ein Stern ist, desto größer ist die Verschiebung.',
    fw: 'Die scheinbare Richtungsänderung eines Objekts vor einem fernen Hintergrund nennt man Parallaxe. Man misst sie als Winkel, in der Astronomie meist in Bogensekunden (1″ = 1/3600 Grad).',
  }),
  mc({
    key: 'ph:k10n:ent-parallaxe-grenze',
    q: 'Mit der Parallaxe lassen sich nur die Entfernungen verhältnismäßig naher Sterne bestimmen. Was ist der Grund?',
    right: 'Bei weit entfernten Sternen ist die Richtungsänderung so klein, dass man sie nicht mehr messen kann.',
    wrong: [
      'Weit entfernte Sterne bewegen sich nicht und zeigen deshalb keine Verschiebung.',
      'Das Licht weit entfernter Sterne wird von der Atmosphäre so stark abgeschwächt, dass man es nicht erkennt.',
      'Weit entfernte Sterne leuchten schwächer, deshalb kann man ihre Helligkeit nicht mehr ablesen.',
    ],
    why: 'Der Parallaxenwinkel wird mit zunehmender Entfernung immer kleiner. Selbst für den nächsten Stern beträgt er weniger als eine Bogensekunde. Für sehr ferne Sterne reicht die Messgenauigkeit nicht mehr aus, dann benutzt man andere Methoden.',
    fw: 'Winkel am Himmel kann man nur mit begrenzter Genauigkeit messen. Wie genau, hängt unter anderem vom Teleskop und von der Luftunruhe ab.',
  }),
  pm({
    key: 'ph:k10n:ent-einheiten-einsatz',
    q: 'Ordne jeder Einheit zu, wofür sie typischerweise verwendet wird.',
    pairs: [
      ['Astronomische Einheit (AE)', 'Abstände der Planeten von der Sonne'],
      ['Lichtjahr (Lj)', 'anschauliche Angaben zu Entfernungen von Sternen in der Milchstraße'],
      ['Parsec (pc)', 'fachübliche Sternentfernung, aus der Parallaxe abgeleitet'],
      ['Megaparsec (Mpc)', 'Abstände zwischen Galaxien'],
    ],
    why: 'Im Sonnensystem sind Astronomische Einheiten handlich. Für Sterne verwendet man Lichtjahre in der Öffentlichkeit und Parsec in der Fachliteratur. Zwischen Galaxien sind Millionen Parsec (Megaparsec) üblich.',
    fw: 'Man wählt die Einheit so, dass die Zahlen handlich bleiben. Große Einheiten bekommen Vorsilben wie Kilo, Mega oder Giga für Faktoren von 10³, 10⁶ oder 10⁹.',
  }),
  ce({
    key: 'ph:k10n:ent-parallaxe-zusammenhang',
    q: 'Ordne jeder Messung die Folgerung für die Entfernung zu.',
    leftTitle: 'Messung',
    rightTitle: 'Folgerung',
    pairs: [
      ['Ein Stern zeigt eine doppelt so große Parallaxe wie ein anderer.', 'Er ist nur halb so weit entfernt.'],
      ['Die Parallaxe eines Sterns ist zehnmal kleiner als die eines anderen.', 'Er ist zehnmal weiter entfernt.'],
      ['Ein Stern hat die Parallaxe 1 Bogensekunde.', 'Er ist genau 1 Parsec entfernt.'],
      ['Die Parallaxe ist zu klein, um sie zu messen.', 'Die Entfernung muss mit einer anderen Methode bestimmt werden.'],
    ],
    why: 'Die Parallaxe ist umgekehrt proportional zur Entfernung: doppelte Parallaxe heißt halbe Entfernung, ein Zehntel der Parallaxe zehnfache Entfernung. Eine Bogensekunde entspricht per Definition 1 Parsec. Für noch kleinere Winkel braucht man andere Verfahren.',
    fw: 'Die Parallaxe misst man in Bogensekunden (1″ = 1/3600 Grad). Zwischen Parallaxe und Entfernung besteht ein fester Zusammenhang, der die Einheit Parsec definiert.',
  }),
  pm({
    key: 'ph:k10n:ent-messmethoden',
    q: 'Für unterschiedliche Entfernungen braucht man unterschiedliche Messverfahren. Ordne jedem Verfahren das Gebiet zu, für das es geeignet ist.',
    pairs: [
      ['Laufzeit eines Radar- oder Laserpulses', 'Entfernungen im Sonnensystem, zum Beispiel zum Mond'],
      ['Parallaxe', 'Sterne in der näheren Umgebung der Sonne'],
      ['Helligkeitsvergleich mit Sternen bekannter Leuchtkraft', 'Sterne und Galaxien in großer Entfernung'],
      ['3. Kepler’sches Gesetz mit gemessenen Umlaufzeiten', 'Abstände der Planeten im Verhältnis zum Erdbahnradius'],
    ],
    why: 'Zu Mond und Planeten schickt man Radar- oder Laserpulse und misst die Laufzeit. Die Parallaxe funktioniert nur für nahe Sterne, weil die Winkel sonst zu klein werden. Weit entfernte Objekte schätzt man aus ihrer Helligkeit, wenn man ihre wahre Leuchtkraft kennt. Aus den Umlaufzeiten der Planeten erhält man mit dem 3. Kepler’schen Gesetz ihre Bahnradien in AE.',
    fw: 'Jedes Messverfahren hat einen begrenzten Anwendungsbereich. Man baut deshalb eine Leiter von Verfahren auf: Mit den Ergebnissen der Verfahren für kleine Entfernungen eicht man die Verfahren für größere.',
  }),
  mc({
    key: 'ph:k10n:ent-sonne-milchstrasse',
    q: 'Die Milchstraße hat einen Durchmesser von etwa 100 000 Lichtjahren. Wo befindet sich unser Sonnensystem in ihr?',
    right: 'In einem Spiralarm der flachen Scheibe, deutlich außerhalb des Zentrums, aber noch weit vor dem Rand.',
    wrong: [
      'Im Zentrum der Milchstraße, deshalb erscheint uns das Band der Milchstraße rund um den Himmel.',
      'Ganz am Rand der Scheibe, deshalb sehen wir die Milchstraße nur in einer Richtung.',
      'In einem Kugelsternhaufen oberhalb der Scheibe, deshalb sehen wir die Scheibe von oben.',
    ],
    why: 'Die Sonne liegt etwa 26 000 Lichtjahre vom Zentrum entfernt in einem Spiralarm der Scheibe. Wir blicken von innen in die flache Scheibe und sehen deshalb ein Band aus vielen Sternen rund um den Himmel. In Richtung des Zentrums ist das Band besonders breit und hell.',
    fw: 'Die Milchstraße ist eine Spiralgalaxie mit einer flachen Scheibe aus Sternen, Gas und Staub. Sie enthält einige hundert Milliarden Sterne.',
  }),
)

// ─── ph-k10-lb2-beobachtung: Astronomische Beobachtung ────────────────────────

const beobachtung: Topic['generate'] = mixedVariants(
  val({
    key: 'ph:k10n:beo-strichspur',
    q: 'Eine Kamera ist nach Norden gerichtet und belichtet 2,5 Stunden lang. Die Sterne ziehen Leuchtspuren um den Himmelspol. Um welchen Winkel dreht sich der Sternhimmel in dieser Zeit? Rechne mit einer vollen Drehung in 24 Stunden.',
    value: 37.5,
    unit: '°',
    kind: 'decimal',
    eps: 0.1,
    why: 'Eine volle Drehung (360°) dauert 24 h, pro Stunde dreht sich der Himmel also um 15°. In 2,5 h sind das 2,5 · 15° = 37,5°. Die Leuchtspuren sind Kreisbögen dieser Öffnung.',
    fw: 'Die scheinbare Drehung des Sternhimmels entsteht durch die Drehung der Erde um ihre Achse. Bei gleichförmiger Drehung ist der Drehwinkel proportional zur Zeit.',
  }),
  val({
    key: 'ph:k10n:beo-untere-kulmination',
    q: 'Ein Beobachter steht auf 51° nördlicher Breite. Der Himmelspol steht dort 51° über dem Horizont. Ein Stern kreist im Winkelabstand 28° um den Himmelspol. In welcher Höhe über dem Horizont steht er an seinem tiefsten Punkt (untere Kulmination)?',
    value: 23,
    unit: '°',
    kind: 'integer',
    why: 'Der Stern steht an seinem tiefsten Punkt 28° unterhalb des Himmelspols. Der Pol steht 51° hoch, also liegt der tiefste Punkt bei 51° − 28° = 23° über dem Horizont. Er bleibt immer über dem Horizont und geht nie unter: Er ist zirkumpolar.',
    fw: 'Die Höhe des Himmelspols über dem Horizont ist gleich der geografischen Breite des Beobachters. Ein Stern, der im Winkelabstand p um den Himmelspol kreist, erreicht an seinem tiefsten Punkt die Höhe φ − p, am höchsten Punkt die Höhe φ + p.',
  }),
  mc({
    key: 'ph:k10n:beo-sternbilder',
    q: 'Die hellen Sterne des Großen Bären sind zu einem Sternbild zusammengefasst. Wie hängen die Sterne eines Sternbilds in der Regel zusammen?',
    right: 'Sie sind verschieden weit von uns entfernt und bilden nur aus unserer Blickrichtung eine Figur.',
    wrong: [
      'Sie bilden einen echten Sternhaufen, dessen Sterne gemeinsam durch den Raum wandern.',
      'Sie sind alle ungefähr gleich weit von der Erde entfernt und umkreisen einander.',
      'Sie sind alle etwa gleich alt und haben sich aus derselben Wolke gebildet.',
    ],
    why: 'Sternbilder sind Figuren, die sich Menschen am Himmel gedacht haben. Die Sterne liegen in sehr unterschiedlichen Entfernungen und gehören meist nicht zusammen. Von einem anderen Ort der Milchstraße sähe die Figur ganz anders aus.',
    fw: 'Sternbilder helfen bei der Orientierung am Himmel. Welche Sterne zusammen eine Figur bilden, ist eine Frage der Blickrichtung und der Tradition.',
  }),
  mc({
    key: 'ph:k10n:beo-sternbilder-jahreslauf',
    q: 'Im Winter sieht man nachts andere Sternbilder als im Sommer. Wie erklärt man das?',
    right: 'Die Erde umläuft die Sonne, deshalb blickt man nachts im Lauf des Jahres in verschiedene Richtungen des Alls.',
    wrong: [
      'Die Sterne umlaufen im Lauf des Jahres die Sonne und sind nicht immer in Erdnähe.',
      'Die Erdachse ändert im Jahr ihre Richtung, deshalb zeigt sie auf andere Sterne.',
      'Im Sommer sind die Nächte so kurz, dass die meisten Sternbilder nicht aufgehen.',
    ],
    why: 'Nachts blickt man von der Sonne weg. Auf der Erdbahn zeigt diese Richtung im Lauf des Jahres zu verschiedenen Teilen des Himmels. So wandern die Sternbilder im Jahr scheinbar einmal um die Erde, während die Sonne durch den Tierkreis zu ziehen scheint.',
    fw: 'Die Erde umläuft die Sonne in einem Jahr. Welche Sternbilder nachts sichtbar sind, hängt davon ab, in welche Richtung die Nachtseite der Erde gerade zeigt.',
  }),
  ms({
    key: 'ph:k10n:beo-himmel-nord',
    q: 'Welche Aussagen zum Sternhimmel für einen Beobachter in Mitteleuropa sind richtig?',
    right: [
      'Der Polarstern bewegt sich kaum, weil er nahe der Verlängerung der Erdachse liegt.',
      'Sterne nahe dem Himmelspol gehen nie unter.',
      'Alle Sterne scheinen sich im Lauf von knapp 24 Stunden einmal um den Himmelspol zu drehen.',
    ],
    wrong: [
      'Der Polarstern ist der hellste Stern am Nachthimmel.',
      'Der Polarstern steht genau im Zenit über dem Beobachter.',
    ],
    why: 'Die Erdachse zeigt fast genau auf den Polarstern, deshalb bleibt er praktisch ruhig am Himmel. Alle anderen Sterne drehen sich im Lauf eines Sterntags (23 h 56 min) um den Himmelspol. Der Polarstern ist ein mittelheller Stern, und seine Höhe entspricht der geografischen Breite, in Mitteleuropa also etwa 50°.',
    fw: 'Der Himmelspol ist der Punkt, auf den die verlängerte Erdachse zeigt. Seine Höhe über dem Horizont hängt vom Beobachtungsort ab.',
  }),
  ce({
    key: 'ph:k10n:beo-scheinbare-bewegungen',
    q: 'Ordne jeder Bewegung der Erde oder des Mondes die zugehörige scheinbare Himmelserscheinung zu.',
    leftTitle: 'wirkliche Ursache',
    rightTitle: 'scheinbare Erscheinung',
    pairs: [
      ['Die Erde dreht sich in 24 Stunden einmal von West nach Ost.', 'Sonne und Sterne gehen im Osten auf und im Westen unter.'],
      ['Die Erde umläuft die Sonne in einem Jahr.', 'Die Sonne wandert im Lauf des Jahres durch die Sternbilder des Tierkreises.'],
      ['Der Mond umkreist die Erde in 27,3 Tagen.', 'Der Mond wandert vor dem Sternhintergrund täglich um etwa 13° nach Osten.'],
      ['Die verlängerte Erdachse zeigt nahezu auf den Polarstern.', 'Der Polarstern bleibt im Lauf der Nacht fast am selben Ort.'],
    ],
    why: 'Die scheinbaren Bewegungen am Himmel spiegeln die Bewegungen der Erde und des Mondes wider. Der tägliche Lauf entsteht durch die Erdrotation, der jährliche Lauf der Sonne durch den Umlauf der Erde. Der Mond bewegt sich durch seinen eigenen Umlauf pro Tag deutlich gegenüber den Sternen weiter.',
    fw: 'Am Himmel sieht man nur Richtungen, keine Entfernungen. Die scheinbaren Bewegungen hängen deshalb von der Bewegung des Beobachters mit der Erde ab.',
  }),
  pm({
    key: 'ph:k10n:beo-fernrohr-faktoren',
    q: 'Ordne jeder Maßnahme oder Einrichtung die Wirkung bei der Himmelsbeobachtung zu.',
    pairs: [
      ['Großer Objektivdurchmesser', 'mehr gesammeltes Licht, lichtschwächere Objekte werden sichtbar'],
      ['Rotlicht-Taschenlampe beim Beobachten', 'schont die Anpassung der Augen an die Dunkelheit'],
      ['Sonnenfilter vor dem Objektiv', 'schützt Augen und Instrument bei der Sonnenbeobachtung'],
      ['Nachführung der Montierung', 'gleicht die Erddrehung bei langer Belichtung aus'],
    ],
    why: 'Der Durchmesser des Objektivs bestimmt die gesammelte Lichtmenge. Rotes Licht blendet das an die Dunkelheit angepasste Auge kaum. Ohne geprüften Filter darf man nie in die Sonne blicken, auch nicht mit einem Fernrohr. Eine Nachführung dreht das Fernrohr gegen die Erddrehung, damit die Sterne bei langer Belichtung nicht verwischen.',
    fw: 'Ein Fernrohr sammelt Licht und vergrößert den Sehwinkel eines Objekts. Je nach Beobachtungsziel sind unterschiedliche Eigenschaften der Ausrüstung und des Beobachtungsorts wichtig.',
  }),
  mc({
    key: 'ph:k10n:beo-planeten-sterne',
    q: 'Am Abendhimmel stehen ein heller Planet und mehrere Sterne. Woran erkennt man bei wiederholter Beobachtung über mehrere Wochen den Planeten?',
    right: 'Er ändert seine Lage gegenüber den Sternbildern, während die Sterne ihre Lage zueinander beibehalten.',
    wrong: [
      'Er leuchtet selbst, während Sterne nur Sonnenlicht reflektieren.',
      'Er steht immer im Süden, während Sterne im Osten aufgehen.',
      'Er funkelt viel stärker als die Sterne, weil er der Erde näher ist.',
    ],
    why: 'Planeten laufen auf ihren Bahnen um die Sonne und wandern deshalb vor dem Hintergrund der fernen Sterne langsam hin und her. Die Sterne dagegen behalten ihre Anordnung. Planeten leuchten nicht selbst, sondern reflektieren Sonnenlicht, Sterne dagegen strahlen selbst. Das alte Wort „Planet“ bedeutet „Wanderer“.',
    fw: 'Mit bloßem Auge kann man fünf Planeten sehen: Merkur, Venus, Mars, Jupiter und Saturn. Sie erscheinen als helle Punkte, die oft ruhiger leuchten als Sterne.',
  }),
  val({
    key: 'ph:k10n:beo-lichtsammlung',
    q: 'Die Pupille des Auges hat im Dunkeln den Durchmesser 7 mm. Ein Fernrohr hat eine Objektivöffnung mit dem Durchmesser 70 mm. Wievielmal mehr Licht sammelt das Objektiv im Vergleich zur Pupille?',
    value: 100,
    unit: 'mal',
    kind: 'integer',
    why: 'Die gesammelte Lichtmenge ist proportional zur Fläche, also zum Quadrat des Durchmessers. Es gilt (70 mm : 7 mm)² = 10² = 100. Das Objektiv sammelt 100-mal so viel Licht wie die Pupille, deshalb werden schwächere Sterne sichtbar.',
    fw: 'Die Lichtmenge, die ein Objektiv sammelt, ist proportional zu seiner Fläche, also zum Quadrat seines Durchmessers. Mit mehr gesammeltem Licht werden schwächere Sterne sichtbar.',
  }),
  val({
    key: 'ph:k10n:beo-stern-frueher',
    q: 'Ein Stern geht heute um 23:00 Uhr auf. Er geht jeden Tag 4 Minuten früher auf als am Vortag. Um wie viele Stunden früher geht er nach 45 Tagen auf?',
    value: 3,
    unit: 'h',
    kind: 'integer',
    why: 'In 45 Tagen summieren sich 45 · 4 min = 180 min. Das sind 3 Stunden, der Stern geht dann um 20:00 Uhr auf. Der Unterschied entsteht, weil die Erde in einem Sterntag von 23 h 56 min einmal relativ zu den Sternen rotiert, ein Sonnentag aber 24 h dauert.',
    fw: 'Ein Sterntag (Drehung relativ zu den Sternen) ist etwas kürzer als ein Sonnentag. Ein Stern kehrt deshalb täglich etwas früher an dieselbe Stelle am Himmel zurück.',
  }),
  ms({
    key: 'ph:k10n:beo-standort-teleskope',
    q: 'Warum stehen große Sternwarten auf hohen Bergen oder werden Teleskope in den Weltraum geschickt?',
    right: [
      'Die Luft ist dünner und ruhiger, das Bild wird weniger verwischt.',
      'Es gibt weniger Streulicht von Städten, der Himmel ist dunkler.',
      'Im Weltraum erreicht auch Strahlung das Teleskop, die die Atmosphäre sonst absorbiert.',
    ],
    wrong: [
      'Die Sterne sind dort näher und erscheinen deshalb größer.',
      'In großer Höhe ist die Lichtgeschwindigkeit größer, das Licht kommt schneller an.',
    ],
    why: 'Eine dünnere Atmosphäre und ruhige Luft liefern schärfere Bilder, abseits der Städte ist der Himmel dunkler. Im Weltraum kann auch ultraviolette und infrarote Strahlung beobachtet werden. Die Sterne sind selbst für Gebirge und Satelliten praktisch genauso weit entfernt wie am Boden.',
    fw: 'Das Licht fremder Himmelskörper durchläuft die Erdatmosphäre, bevor es das Fernrohr erreicht. Dabei wird es abgeschwächt, abgelenkt und teilweise absorbiert.',
  }),
  pm({
    key: 'ph:k10n:beo-sternbilder-orientierung',
    q: 'Ordne jedem Orientierungsobjekt am Himmel die passende Beschreibung zu.',
    pairs: [
      ['Großer Wagen', 'Verlängert man den Abstand der beiden hinteren Kastensterne um das Fünffache, findet man den Polarstern.'],
      ['Kassiopeia', 'W-förmiges Sternbild auf der dem Großen Wagen gegenüberliegenden Seite des Polarsterns.'],
      ['Orion', 'Wintersternbild mit drei eng beieinander liegenden Gürtelsternen in einer Reihe.'],
      ['Sommerdreieck', 'Dreieck aus den hellen Sternen Wega, Deneb und Atair.'],
    ],
    why: 'Der Große Wagen und Kassiopeia umkreisen den Himmelspol und helfen, den Polarstern zu finden. Orion ist das auffälligste Sternbild des Winterhimmels, das Sommerdreieck prägt den Sommerhimmel in Mitteleuropa.',
    fw: 'Zur Orientierung am Himmel verwendet man auffällige Figuren, an denen man weitere Sterne findet. Welche davon sichtbar sind, hängt von Jahreszeit und Uhrzeit ab.',
  }),
  pm({
    key: 'ph:k10n:beo-winkelmasse',
    q: 'Mit dem ausgestreckten Arm kann man Winkel am Himmel grob abschätzen. Ordne jedem Maß den ungefähren Winkel zu.',
    pairs: [
      ['Breite des Daumens', 'etwa 2°'],
      ['Breite der Faust', 'etwa 10°'],
      ['gespreizte Hand (Daumenspitze bis Kleinfingerspitze)', 'etwa 20°'],
      ['Vollmond und Sonne', 'etwa 0,5°'],
    ],
    why: 'Bei ausgestrecktem Arm erscheint die Faust unter etwa 10°, der Daumen unter rund 2° und die gespreizte Hand unter rund 20°. Mond und Sonne sind mit 0,5° so klein, dass ihre Breite viermal in die Daumenbreite passt. Die Werte sind Richtwerte und unterscheiden sich von Mensch zu Mensch.',
    fw: 'Die Größe eines Objekts am Himmel gibt man als Winkel an. Ein Vollkreis hat 360°, vom Horizont bis zum Zenit sind es 90°.',
  }),
)

// ─── ph-k10-lb2-gravitation: Gravitationsgesetz ───────────────────────────────

const gravitation: Topic['generate'] = mixedVariants(
  val({
    key: 'ph:k10n:gra-hoehe-2r',
    q: 'Ein Astronaut hat auf der Erdoberfläche (Abstand R vom Erdmittelpunkt) die Gewichtskraft 900 N. Wie groß ist die Gravitationskraft der Erde auf ihn in einer Höhe von 2 R über der Erdoberfläche, also im Abstand 3 R vom Erdmittelpunkt?',
    value: 100,
    unit: 'N',
    kind: 'integer',
    why: 'Der Abstand vom Erdmittelpunkt wird dreimal so groß. Die Kraft sinkt dabei mit dem Quadrat des Abstands auf 1/3² = 1/9. Es ergibt sich 900 N : 9 = 100 N. Die Höhe über dem Boden ist nicht entscheidend, sondern der Abstand zum Erdmittelpunkt.',
    fw: 'Nach dem Gravitationsgesetz gilt F = G · m₁ · m₂ / r². Dabei ist r der Abstand der Schwerpunkte der beiden Körper.',
  }),
  val({
    key: 'ph:k10n:gra-iss-kraft',
    q: 'Die ISS fliegt in 400 km Höhe über der Erdoberfläche. Der Erdradius beträgt 6 371 km, die Fallbeschleunigung an der Oberfläche g = 9,81 N/kg. Wie groß ist in dieser Höhe die Gravitationskraft der Erde auf einen Astronauten mit der Masse 80 kg?',
    value: 695,
    unit: 'N',
    kind: 'integer',
    eps: 3,
    why: 'Der Abstand vom Erdmittelpunkt beträgt 6 371 km + 400 km = 6 771 km. An der Oberfläche wirkt 80 kg · 9,81 N/kg = 785 N. In 6 771 km sinkt die Kraft im Verhältnis (6 371 : 6 771)² = 0,885. Das ergibt 785 N · 0,885 ≈ 695 N, nur etwa 11 % weniger als am Boden.',
    fw: 'Die Gravitationskraft auf eine Masse m ist an der Erdoberfläche F = m · g. Mit dem Abstand r vom Erdmittelpunkt nimmt sie mit 1 / r² ab.',
  }),
  val({
    key: 'ph:k10n:gra-mond-ortsfaktor',
    q: 'Der Mond hat die Masse 7,35·10²² kg und den Radius 1,74·10⁶ m. Mit G = 6,67·10⁻¹¹ N·m²/kg² (Zehnerpotenz: 10⁻¹¹ = 0,000 000 000 01) soll die Fallbeschleunigung an der Mondoberfläche berechnet werden. Gib das Ergebnis in N/kg an.',
    value: 1.62,
    unit: 'N/kg',
    kind: 'decimal',
    eps: 0.02,
    why: 'Es gilt g = G · M / R² = 6,67·10⁻¹¹ · 7,35·10²² / (1,74·10⁶)² N/kg ≈ 4,90·10¹² / 3,03·10¹² N/kg ≈ 1,62 N/kg. Auf dem Mond wiegt man damit nur etwa ein Sechstel des Werts auf der Erde.',
    fw: 'An der Oberfläche eines Himmelskörpers der Masse M und des Radius R wirkt auf einen Körper der Masse m die Kraft F = G · M · m / R². Teilt man durch m, erhält man den Ortsfaktor g = G · M / R².',
  }),
  val({
    key: 'ph:k10n:gra-erde-mond-kraft',
    q: 'Berechne die Gravitationskraft zwischen Erde (5,97·10²⁴ kg) und Mond (7,35·10²² kg) im Abstand 3,84·10⁸ m. Rechne mit G = 6,67·10⁻¹¹ N·m²/kg². Gib das Ergebnis in der Einheit 10²⁰ N an.',
    value: 1.98,
    unit: '· 10²⁰ N',
    kind: 'decimal',
    eps: 0.03,
    why: 'Es gilt F = G · m₁ · m₂ / r² = 6,67·10⁻¹¹ · 5,97·10²⁴ · 7,35·10²² / (3,84·10⁸)² N ≈ 2,93·10³⁷ / 1,47·10¹⁷ N ≈ 1,98·10²⁰ N. Diese Kraft hält den Mond auf seiner Bahn um die Erde.',
    fw: 'Nach dem Gravitationsgesetz gilt F = G · m₁ · m₂ / r² mit der Gravitationskonstante G. Man setzt alle Größen in SI-Einheiten ein und rechnet mit Zehnerpotenzen: Faktoren multiplizieren, Hochzahlen addieren.',
  }),
  mc({
    key: 'ph:k10n:gra-wechselwirkung',
    q: 'Die Erde zieht den Mond mit der Kraft F an. Welche Aussage über die Kraft, mit der der Mond die Erde anzieht, ist richtig?',
    right: 'Sie ist genauso groß wie F und zeigt in die entgegengesetzte Richtung.',
    wrong: [
      'Sie ist kleiner als F, weil der Mond weniger Masse als die Erde hat.',
      'Sie ist größer als F, weil der Mond sich auf seiner Bahn schneller bewegt als die Erde.',
      'Der Mond zieht die Erde gar nicht an, weil die Erde viel schwerer ist.',
    ],
    why: 'Die beiden Körper ziehen sich mit gleich großen Kräften an (Wechselwirkungsprinzip). Die Beschleunigungen sind verschieden, weil die Erde viel mehr Masse hat und deshalb kaum auf die Kraft reagiert. Beide Körper umkreisen ihren gemeinsamen Schwerpunkt.',
    fw: 'Kräfte treten immer paarweise auf. Zieht ein Körper A einen Körper B an, so zieht B den Körper A mit gleich großer Kraft in die entgegengesetzte Richtung an.',
  }),
  val({
    key: 'ph:k10n:gra-gleichgewichtspunkt',
    q: 'Zwischen Erde und Mond liegt ein Punkt, an dem sich die Anziehungskräfte beider Körper auf eine Raumsonde aufheben. Die Erde hat 81-mal so viel Masse wie der Mond. Wievielmal weiter ist dieser Punkt von der Erde entfernt als vom Mond?',
    value: 9,
    unit: 'mal',
    kind: 'integer',
    why: 'Die Kräfte sind gleich groß, wenn M(Erde) / r(Erde)² = M(Mond) / r(Mond)². Daraus folgt r(Erde)² : r(Mond)² = 81, also r(Erde) : r(Mond) = 9. Der Punkt liegt etwa 346 000 km von der Erde und 38 000 km vom Mond entfernt.',
    fw: 'Zwei Kräfte heben sich auf, wenn sie gleich groß und entgegengesetzt gerichtet sind. Die Gravitationskraft einer Masse M auf eine Probemasse m im Abstand r ist F = G · M · m / r².',
  }),
  ms({
    key: 'ph:k10n:gra-abhaengigkeiten',
    q: 'Von welchen Größen hängt die Gravitationskraft zwischen zwei Körpern ab?',
    right: [
      'von der Masse des einen Körpers',
      'von der Masse des anderen Körpers',
      'vom Abstand der Schwerpunkte der beiden Körper',
    ],
    wrong: [
      'vom Material der Körper, zum Beispiel ist Eisen anziehender als Holz gleicher Masse',
      'davon, ob sich die Körper gerade bewegen oder ruhen',
    ],
    why: 'Im Gravitationsgesetz F = G · m₁ · m₂ / r² tauchen nur die beiden Massen und der Abstand der Schwerpunkte auf. Das Material der Körper und ihr Bewegungszustand spielen keine Rolle.',
    fw: 'Das Gravitationsgesetz beschreibt die Anziehung beliebiger Körper aufgrund ihrer Masse. Die Gravitationskonstante G ist eine Naturkonstante und hängt nicht von den Körpern ab.',
  }),
  mc({
    key: 'ph:k10n:gra-iss-schwerelos',
    q: 'Astronauten in der ISS schweben, obwohl die Erde sie dort noch stark anzieht. Wie erklärt man das?',
    right: 'Die ISS und die Astronauten befinden sich im freien Fall um die Erde, deshalb drückt nichts gegen einen Boden.',
    wrong: [
      'In 400 km Höhe ist die Anziehungskraft der Erde bereits null.',
      'Außerhalb der Atmosphäre wirkt keine Gravitation mehr.',
      'Die Anziehung der Erde wird dort durch die Anziehung des Mondes genau aufgehoben.',
    ],
    why: 'In 400 km Höhe beträgt die Anziehungskraft noch etwa 89 % des Werts am Boden. Die ISS fällt mit ihren Insassen ständig um die Erde herum. Weil alles gleich schnell fällt, drücken die Astronauten nicht auf den Boden der Station, und sie fühlen sich schwerelos.',
    fw: 'Die Gravitationskraft nimmt mit dem Abstand ab, wird aber nie null. Ein Körper im freien Fall erfährt keine Kraft vom Boden, auf dem er stehen könnte.',
  }),
  ce({
    key: 'ph:k10n:gra-faktoren',
    q: 'Zwei Körper ziehen einander mit der Kraft F an. Ordne jeder Änderung die neue Kraft zu.',
    leftTitle: 'Änderung',
    rightTitle: 'neue Kraft',
    pairs: [
      ['Der Abstand wird verdreifacht.', 'ein Neuntel von F'],
      ['Der Abstand wird halbiert.', 'das Vierfache von F'],
      ['Eine der beiden Massen wird verdreifacht.', 'das Dreifache von F'],
      ['Beide Massen und der Abstand werden verdoppelt.', 'unverändert F'],
    ],
    why: 'Die Kraft ist proportional zu m₁ · m₂ und umgekehrt proportional zu r². Dreifacher Abstand gibt 1/9, halber Abstand das Vierfache und eine verdreifachte Masse das Dreifache. Bei verdoppelten Massen steigt der Zähler auf das Vierfache, der Abstand verdoppelt den Nenner auf das Vierfache, also bleibt F gleich.',
    fw: 'Aus F = G · m₁ · m₂ / r² folgen Verhältnisse, ohne dass man G oder die Massen kennen muss. Man vergleicht Zähler und Nenner des Bruchs.',
  }),
  (): Task => ({
    ...coordinateClickTask({
      question:
        'Ein Probekörper wird von der Erdoberfläche weiter vom Erdmittelpunkt entfernt. An der Erdoberfläche (Abstand r = 1 Erdradius vom Erdmittelpunkt) beträgt die Gravitationskraft auf ihn 16 N. Trage die Kraft F für die Abstände r = 1, 2 und 4 Erdradien als Punkte ein. Waagerechte Achse: Abstand r vom Erdmittelpunkt in Erdradien, senkrechte Achse: Kraft F in N.',
      x: 1,
      y: 16,
      points: [
        { x: 1, y: 16 },
        { x: 2, y: 4 },
        { x: 4, y: 1 },
      ],
      xRange: [0, 5],
      yRange: [0, 16],
      cellSize: 24,
      solution: 'Punkte (1 | 16), (2 | 4) und (4 | 1)',
      explanation:
        'Die Kraft nimmt mit 1/r² ab. Bei r = 2 beträgt sie 16 N / 4 = 4 N, bei r = 4 ist sie 16 N / 16 = 1 N. Die Punkte liegen auf einer Kurve, die zuerst steil und dann immer flacher fällt, nicht auf einer Geraden.',
      instruction: 'Tippe nacheinander die drei gesuchten Punkte im Koordinatensystem an:',
      dedupeKey: 'ph:k10n:gra-diagramm-kraft-abstand',
      fachwissen: {
        text: 'Nach dem Gravitationsgesetz gilt F = G · m₁ · m₂ / r². Trägt man F gegen r auf, so entsteht keine Gerade.',
      },
    }),
  }),
  srt({
    key: 'ph:k10n:gra-sort-kraefte',
    q: 'Vier Körperpaare ziehen sich an. Paar A: Massen m und m im Abstand r. Paar B: Massen 2m und m im Abstand r. Paar C: Massen m und m im Abstand r/2. Paar D: Massen 3m und m im Abstand 2r. Ordne die Paare nach der Stärke der Anziehungskraft. Beginne mit der kleinsten.',
    inOrder: ['Paar D', 'Paar A', 'Paar B', 'Paar C'],
    why: 'Mit F ∝ m₁ · m₂ / r² ergibt sich, auf Paar A bezogen: A = 1, B = 2 (doppelte Masse), C = 4 (halber Abstand, also 1/(1/2)² = 4) und D = 3/4 (dreifache Masse, doppelter Abstand: 3 / 2² = 0,75). Die Reihenfolge ist also D < A < B < C.',
    fw: 'Aus F ∝ m₁ · m₂ / r² kann man Kräfte vergleichen, ohne G zu kennen. Man bestimmt für jedes Paar den Wert von m₁ · m₂ / r² relativ zu einem Bezugspaar.',
  }),
  val({
    key: 'ph:k10n:gra-sonne-jupiter-verhaeltnis',
    q: 'Jupiter hat 318-mal so viel Masse wie die Erde und ist 5,2-mal so weit von der Sonne entfernt wie die Erde. Wievielmal so groß wie die Gravitationskraft der Sonne auf die Erde ist die Gravitationskraft der Sonne auf Jupiter? Gib das Ergebnis mit einer Nachkommastelle an.',
    value: 11.8,
    unit: 'mal',
    kind: 'decimal',
    eps: 0.1,
    why: 'Die Kraft ist proportional zur Masse des Planeten und umgekehrt proportional zum Quadrat des Abstands. Es ergibt sich 318 / 5,2² = 318 / 27,04 ≈ 11,8. Trotz des großen Abstands wirkt auf Jupiter die rund zwölffache Kraft.',
    fw: 'Die Gravitationskraft der Sonne auf einen Planeten ist F = G · M(Sonne) · m / r². Beim Vergleich zweier Planeten kürzen sich G und die Sonnenmasse heraus.',
  }),
  val({
    key: 'ph:k10n:gra-mars-ortsfaktor',
    q: 'Der Mars hat 0,107-mal die Masse und 0,53-mal den Radius der Erde. Wie groß ist die Fallbeschleunigung auf dem Mars? Rechne mit g(Erde) = 9,81 N/kg und gib das Ergebnis in N/kg mit einer Nachkommastelle an.',
    value: 3.7,
    unit: 'N/kg',
    kind: 'decimal',
    eps: 0.05,
    why: 'Die Fallbeschleunigung ist g = G · M / R². Gegenüber der Erde ist M um den Faktor 0,107 kleiner und R² um den Faktor 0,53² = 0,281. Es gilt 9,81 N/kg · 0,107 / 0,281 ≈ 3,7 N/kg.',
    fw: 'Der Ortsfaktor eines Himmelskörpers ist g = G · M / R², wobei M seine Masse und R sein Radius ist. Beim Vergleich zweier Himmelskörper kürzt sich die Gravitationskonstante G heraus.',
  }),
  pm({
    key: 'ph:k10n:gra-formelgroessen',
    q: 'Im Gravitationsgesetz F = G · m₁ · m₂ / r² stehen mehrere Größen. Ordne jeder Größe ihre Bedeutung zu.',
    pairs: [
      ['G', 'Gravitationskonstante, eine Naturkonstante, die von den beteiligten Körpern nicht abhängt'],
      ['m₁ und m₂', 'die Massen der beiden Körper, die einander anziehen'],
      ['r', 'Abstand der Schwerpunkte der beiden Körper, nicht der Abstand ihrer Oberflächen'],
      ['F', 'Betrag der Kraft, mit der jeder der beiden Körper den anderen anzieht'],
    ],
    why: 'Die Gravitationskonstante G hat für alle Körper denselben Wert, nämlich 6,67·10⁻¹¹ N·m²/kg². Eingesetzt werden die beiden Massen und der Abstand der Schwerpunkte, bei einem Astronauten auf der Erdoberfläche also der Erdradius. Die berechnete Kraft wirkt auf beide Körper gleich stark.',
    fw: 'Das Gravitationsgesetz beschreibt, wie stark sich zwei Körper allein aufgrund ihrer Massen anziehen. Alle Größen müssen in Einheiten des SI eingesetzt werden: Masse in kg, Abstand in m, Kraft in N.',
  }),
  mc({
    key: 'ph:k10n:gra-geostationaer',
    q: 'Ein Fernsehsatellit steht von der Erde aus gesehen scheinbar still am Himmel (geostationärer Satellit). Welche Bedingung muss seine Bahn dafür erfüllen?',
    right: 'Die Bahn liegt über dem Äquator, der Satellit läuft in derselben Richtung wie die Erddrehung und braucht für einen Umlauf einen Tag.',
    wrong: [
      'Die Bahn führt über beide Pole, der Satellit braucht für einen Umlauf etwa 90 Minuten wie die ISS.',
      'Der Satellit bewegt sich überhaupt nicht, weil sich Anziehung der Erde und Anziehung der Sonne dort aufheben.',
      'Die Bahn liegt in 400 km Höhe über dem Äquator, der Satellit läuft entgegen der Erddrehung.',
    ],
    why: 'Der Satellit muss sich mit der Erde mitdrehen und deshalb einen Umlauf in einem Tag vollenden. Das gelingt nur auf einer Kreisbahn über dem Äquator, weil nur dann sein Bahnmittelpunkt mit dem Erdmittelpunkt zusammenfällt und er immer über demselben Punkt bleibt. Nach dem 3. Kepler’schen Gesetz gehört zu dieser Umlaufzeit eine Höhe von rund 36 000 km. Er bewegt sich also sehr wohl, nur im Gleichschritt mit der Erde.',
    fw: 'Satelliten werden für Fernsehen, Wetterbeobachtung und Navigation eingesetzt. Ihre Bahnen unterscheiden sich in Höhe und Neigung zum Äquator.',
  }),
  mc({
    key: 'ph:k10n:gra-newton-universal',
    q: 'Newton erkannte, dass dieselbe Kraft einen Apfel zum Boden fallen lässt und den Mond auf seiner Bahn um die Erde hält. Was war die wichtige Folgerung?',
    right: 'Die Gravitation wirkt zwischen allen Körpern, auf der Erde genauso wie im Weltraum; die Himmelskörper folgen denselben Gesetzen wie irdische Körper.',
    wrong: [
      'Himmlische und irdische Körper folgen verschiedenen Gesetzen, nur die Gravitation verbindet sie.',
      'Die Gravitation wirkt nur auf Körper in der Nähe der Erdoberfläche, im Weltraum gibt es sie nicht.',
      'Die Gravitationskraft wächst mit dem Abstand der Körper, weil sie auf größere Strecken wirkt.',
    ],
    why: 'Mit dem Gravitationsgesetz konnte Newton den Fall eines Apfels und die Bewegung des Mondes mit derselben Kraft erklären. Damit fiel die alte Trennung zwischen irdischer und himmlischer Physik. Dasselbe Gesetz erklärt auch die Kepler’schen Gesetze der Planetenbewegung.',
    fw: 'Isaac Newton veröffentlichte sein Gravitationsgesetz 1687. Es ist eine der wichtigsten Grundlagen der klassischen Physik.',
  }),
  mc({
    key: 'ph:k10n:gra-schwerpunkt',
    q: 'Die Erde hat 81-mal so viel Masse wie der Mond. Beide umkreisen einen gemeinsamen Schwerpunkt auf der Verbindungslinie. Wo liegt dieser Schwerpunkt?',
    right: 'Er liegt 81-mal näher an der Erde als am Mond und damit noch im Inneren der Erde.',
    wrong: [
      'Er liegt genau in der Mitte zwischen Erde und Mond.',
      'Er liegt im Mittelpunkt der Erde, weil sich der Mond nur um die Erde bewegt.',
      'Er liegt 81-mal näher am Mond als an der Erde, weil der Mond schneller läuft.',
    ],
    why: 'Der Schwerpunkt teilt die Verbindungslinie im umgekehrten Verhältnis der Massen wie beim Hebel: Die schwerere Erde ist näher dran. Bei 384 000 km Abstand liegt er rund 4 700 km vom Erdmittelpunkt entfernt, der Erdradius beträgt 6 371 km. Die Erde „wackelt“ also nur ein wenig um diesen Punkt, der Mond umkreist ihn auf einer großen Bahn.',
    fw: 'Zwei Körper, die einander anziehen, umkreisen ihren gemeinsamen Schwerpunkt. Bei sehr unterschiedlichen Massen liegt er nahe am schwereren Körper.',
  }),
  ms({
    key: 'ph:k10n:gra-aussagen',
    q: 'Welche Aussagen zur Gravitation sind richtig?',
    right: [
      'Sie wirkt immer anziehend, nie abstoßend.',
      'Ihre Reichweite ist unbegrenzt, sie nimmt aber mit wachsendem Abstand ab.',
      'Sie wirkt auch durch den leeren Raum, ein Medium dazwischen ist nicht nötig.',
    ],
    wrong: [
      'Sie lässt sich durch eine dicke Bleiplatte abschirmen, wie Röntgenstrahlung.',
      'Sie wirkt nur zwischen Himmelskörpern, nicht zwischen kleinen Körpern wie zwei Kugeln.',
    ],
    why: 'Zwischen allen Körpern mit Masse wirkt eine anziehende Gravitationskraft, auch zwischen zwei Kugeln im Labor, nur ist sie dort winzig. Man kann sie nicht abschirmen. Mit dem Abstand nimmt sie ab, wird aber nie null, und sie braucht kein Medium.',
    fw: 'Die Gravitation ist die schwächste der bekannten Grundkräfte. Sie wird nur deshalb bemerkbar, weil sich die Wirkungen aller Teilchen eines großen Körpers addieren.',
  }),
)

// ─── ph-k10-lb2-kepler: Kepler’sche Gesetze ───────────────────────────────────

const kepler: Topic['generate'] = mixedVariants(
  val({
    key: 'ph:k10n:kep-halley-halbachse',
    q: 'Der Halley’sche Komet umkreist die Sonne einmal in 76 Jahren. Berechne die große Halbachse seiner Bahn in AE. Rechne für Bahnen um die Sonne mit T in Jahren und a in AE.',
    value: 17.9,
    unit: 'AE',
    kind: 'decimal',
    eps: 0.15,
    why: 'Für Bahnen um die Sonne gilt T² = a³ (T in Jahren, a in AE). Mit T = 76 a ist a³ = 76² = 5 776, also a = ∛5 776 ≈ 17,9 AE. Das ist etwas weniger als die Entfernung des Planeten Uranus.',
    fw: 'Das 3. Kepler’sche Gesetz lautet T₁² / T₂² = a₁³ / a₂³. Für Körper, die die Sonne umkreisen, gilt mit T in Jahren und a in AE einfach T² = a³, weil die Erde (T = 1 Jahr, a = 1 AE) als Vergleich dient.',
  }),
  val({
    key: 'ph:k10n:kep-halley-aphel',
    q: 'Die Bahn des Halley’schen Kometen hat die große Halbachse 17,9 AE. Im sonnennächsten Punkt (Perihel) ist er 0,59 AE von der Sonne entfernt. Wie weit ist er im sonnenfernsten Punkt (Aphel) von der Sonne entfernt?',
    value: 35.2,
    unit: 'AE',
    kind: 'decimal',
    eps: 0.1,
    why: 'Perihel und Aphel liegen auf der Hauptachse der Ellipse einander gegenüber, ihre Abstände ergeben zusammen 2a = 35,8 AE. Das Aphel ist also 35,8 AE − 0,59 AE ≈ 35,2 AE entfernt, weiter als Neptun.',
    fw: 'Die Summe aus Perihelabstand und Aphelabstand ist die Länge der großen Achse der Bahnellipse, also 2a. Die Sonne steht in einem der beiden Brennpunkte.',
  }),
  val({
    key: 'ph:k10n:kep-mars-umlauf',
    q: 'Der Mars umkreist die Sonne mit der großen Halbachse 1,52 AE. Berechne seine Umlaufzeit in Jahren. Rechne für Bahnen um die Sonne mit T in Jahren und a in AE und gib das Ergebnis mit zwei Nachkommastellen an.',
    value: 1.87,
    unit: 'Jahre',
    kind: 'decimal',
    eps: 0.02,
    why: 'Aus T² = a³ folgt T = √(1,52³) = √3,51 ≈ 1,87 Jahre. Der Mars braucht für einen Umlauf also fast zwei Erdjahre, rund 687 Tage.',
    fw: 'Aus dem 3. Kepler’schen Gesetz folgt für Bahnen um die Sonne T² = a³ (T in Jahren, a in AE). Die Umlaufzeit bestimmt man als Wurzel aus der dritten Potenz der Halbachse.',
  }),
  val({
    key: 'ph:k10n:kep-erdsatellit',
    q: 'Ein Erdsatellit umläuft die Erde in 1,5 Stunden auf einer Kreisbahn mit dem Radius r. Ein zweiter Satellit umläuft die Erde auf einer Kreisbahn mit dem Radius 4 r. Berechne seine Umlaufzeit.',
    value: 12,
    unit: 'h',
    kind: 'integer',
    why: 'Für Satelliten um dieselbe Erde gilt T₁² / T₂² = r₁³ / r₂³. Bei vierfachem Radius ist T₂² = 4³ · T₁² = 64 · T₁², also T₂ = 8 · T₁ = 12 h.',
    fw: 'Das 3. Kepler’sche Gesetz gilt für alle Körper, die denselben Zentralkörper umkreisen: T₁² / T₂² = a₁³ / a₂³. Bei Kreisbahnen ist a der Bahnradius.',
  }),
  val({
    key: 'ph:k10n:kep-saturn-konstante',
    q: 'Saturn umkreist die Sonne in 29,5 Jahren auf einer Bahn mit der großen Halbachse 9,54 AE (gerundete Werte). Berechne den Wert T² / a³ (Einheit Jahr²/AE³) mit zwei Nachkommastellen.',
    value: 1.0,
    unit: 'Jahr²/AE³',
    kind: 'decimal',
    eps: 0.01,
    why: 'Es gilt T² = 29,5² ≈ 870,3 und a³ = 9,54³ ≈ 868,3. Der Quotient 870,3 : 868,3 ≈ 1,00 stimmt im Rahmen der Rundung mit dem Wert der Erde (1,00) überein. Das ist die Aussage des 3. Kepler’schen Gesetzes.',
    fw: 'Das Verhältnis T² / a³ ist für alle Körper, die dieselbe Sonne umkreisen, gleich. Es ist eine Konstante des Zentralkörpers.',
  }),
  mc({
    key: 'ph:k10n:kep-flaechensatz',
    q: 'Ein Planet umkreist die Sonne auf einer Ellipse. Wo auf seiner Bahn bewegt er sich am schnellsten?',
    right: 'Im sonnennächsten Punkt, denn dort überstreicht der Fahrstrahl in gleicher Zeit dieselbe Fläche mit längerem Bogen.',
    wrong: [
      'Im sonnenfernsten Punkt, denn dort ist die Anziehung am schwächsten und bremst ihn am wenigsten.',
      'Überall gleich schnell, weil die Bahn nahezu ein Kreis ist.',
      'An den Enden der kleinen Halbachse, denn dort ist die Bahn am stärksten gekrümmt.',
    ],
    why: 'Nach dem 2. Kepler’schen Gesetz überstreicht der Fahrstrahl Sonne–Planet in gleichen Zeiten gleiche Flächen. Nahe der Sonne ist der Fahrstrahl kurz, deshalb muss der Bogen länger sein und der Planet schneller laufen. Im sonnenfernsten Punkt ist er am langsamsten.',
    fw: 'Der Fahrstrahl ist die Verbindungslinie von der Sonne zum Planeten. Die Fläche, die er in einer bestimmten Zeit überstreicht, ist ein Maß für die Bewegung auf der Bahn.',
  }),
  mc({
    key: 'ph:k10n:kep-brennpunkt',
    q: 'Wo befindet sich die Sonne in der Ellipsenbahn eines Planeten nach dem 1. Kepler’schen Gesetz?',
    right: 'In einem der beiden Brennpunkte der Ellipse.',
    wrong: [
      'Im Mittelpunkt der Ellipse.',
      'In beiden Brennpunkten zugleich.',
      'Auf dem Bahnpunkt, der der Sonne am nächsten ist.',
    ],
    why: 'Die Bahnen der Planeten sind Ellipsen, und die Sonne steht in einem der beiden Brennpunkte. Der andere Brennpunkt ist leer. Beim Kreis fielen beide Brennpunkte im Mittelpunkt zusammen.',
    fw: 'Eine Ellipse hat zwei Brennpunkte und einen Mittelpunkt. Die Summe der Abstände eines Ellipsenpunkts zu den beiden Brennpunkten ist für alle Punkte gleich.',
  }),
  ms({
    key: 'ph:k10n:kep-aussagen-drittes-gesetz',
    q: 'Welche Aussagen zum 3. Kepler’schen Gesetz sind richtig?',
    right: [
      'Je größer die große Halbachse, desto länger die Umlaufzeit.',
      'Das Verhältnis T² / a³ ist für alle Planeten um die Sonne gleich.',
      'Das Gesetz gilt auch für Kometen, die die Sonne umkreisen.',
    ],
    wrong: [
      'Planeten mit größerer Masse brauchen für einen Umlauf länger.',
      'Die Umlaufzeit ist proportional zur großen Halbachse.',
    ],
    why: 'Mit T² ~ a³ wächst die Umlaufzeit mit der Halbachse, aber stärker als proportional (T ~ a^1,5). Die Masse des umlaufenden Körpers spielt keine Rolle, und auch Kometen folgen dem Gesetz.',
    fw: 'Das 3. Kepler’sche Gesetz verknüpft Umlaufzeit T und große Halbachse a: T₁² / T₂² = a₁³ / a₂³. Es beschreibt die Bahnbewegung um einen gemeinsamen Zentralkörper.',
  }),
  pm({
    key: 'ph:k10n:kep-gesetze-zuordnung',
    q: 'Ordne jedem Begriff die zutreffende Aussage zu.',
    pairs: [
      ['1. Kepler’sches Gesetz', 'Die Bahnen sind Ellipsen, die Sonne steht in einem Brennpunkt.'],
      ['2. Kepler’sches Gesetz', 'Der Fahrstrahl überstreicht in gleichen Zeiten gleiche Flächen.'],
      ['3. Kepler’sches Gesetz', 'T² / a³ hat für alle Planeten um die Sonne denselben Wert.'],
      ['Perihel', 'der sonnennächste Punkt der Bahn'],
    ],
    why: 'Die drei Kepler’schen Gesetze beschreiben Form, Bewegungsablauf und Umlaufzeiten der Planetenbahnen. Das Perihel ist der Punkt der Bahn, an dem der Planet der Sonne am nächsten ist.',
    fw: 'Johannes Kepler fand seine Gesetze zu Beginn des 17. Jahrhunderts, indem er die genauen Messdaten von Tycho Brahe auswertete. Newton konnte sie später mit seinem Gravitationsgesetz begründen.',
  }),
  (): Task => ({
    ...coordinateClickTask({
      question:
        'Drei Planeten umkreisen einen sonnenähnlichen Stern. Ihre großen Halbachsen betragen 1 AE, 4 AE und 9 AE. Trage ihre Umlaufzeiten als Punkte ein. Waagerechte Achse: große Halbachse a in AE, senkrechte Achse: Umlaufzeit T in Jahren. Es gilt T² = a³.',
      x: 1,
      y: 1,
      points: [
        { x: 1, y: 1 },
        { x: 4, y: 8 },
        { x: 9, y: 27 },
      ],
      xRange: [0, 10],
      yRange: [0, 30],
      cellSize: 18,
      solution: 'Punkte (1 | 1), (4 | 8) und (9 | 27)',
      explanation:
        'Aus T² = a³ folgt T = a^1,5. Für a = 1 AE ist T = 1 Jahr, für a = 4 AE ist T = √64 = 8 Jahre, für a = 9 AE ist T = √729 = 27 Jahre. Die Punkte liegen nicht auf einer Geraden: Die Umlaufzeit wächst stärker als die Halbachse.',
      instruction: 'Tippe nacheinander die drei gesuchten Punkte im Koordinatensystem an:',
      dedupeKey: 'ph:k10n:kep-diagramm-umlaufzeit',
      fachwissen: {
        text: 'Aus dem 3. Kepler’schen Gesetz T² = a³ (T in Jahren, a in AE) berechnet man die Umlaufzeit als Wurzel aus a³. Dabei ist a die große Halbachse der Bahn.',
      },
    }),
  }),
  (): Task =>
    withFw(
      numberLineMultiTask({
        question:
          'Drei Planeten umkreisen einen sonnenähnlichen Stern. Ihre Umlaufzeiten betragen: Alpha 8 Jahre, Beta 27 Jahre, Gamma 125 Jahre. Trage ihre große Halbachse in AE auf der Skala ein. Es gilt T² = a³.',
        min: 0,
        max: 30,
        step: 1,
        snap: 1,
        labelEvery: 10,
        items: [
          { id: 'a', label: 'Alpha', value: 4 },
          { id: 'b', label: 'Beta', value: 9 },
          { id: 'c', label: 'Gamma', value: 25 },
        ],
        solution: 'Alpha 4 AE; Beta 9 AE; Gamma 25 AE',
        explanation:
          'Aus T² = a³ folgt a = ∛(T²). Für T = 8 ist T² = 64 und a = 4, für T = 27 ist T² = 729 und a = 9, für T = 125 ist T² = 15 625 und a = 25. Eine mehr als 15-mal so lange Umlaufzeit bedeutet nur eine etwa sechsmal so große Halbachse.',
        instruction: 'Ziehe jede Beschriftung an die passende Stelle der Skala.',
        dedupeKey: 'ph:k10n:kep-zahlenstrahl-halbachse',
      }),
      'Aus T² = a³ folgt für die große Halbachse a = ∛(T²) mit T in Jahren und a in AE. Die Halbachse wächst langsamer als die Umlaufzeit.',
    ),
  mc({
    key: 'ph:k10n:kep-monde-gesetz',
    q: 'Gilt das 3. Kepler’sche Gesetz auch für die Monde des Jupiter, die den Planeten umkreisen?',
    right: 'Ja, aber mit einer anderen Konstante T² / a³, die von der Masse des Jupiter abhängt.',
    wrong: [
      'Ja, und zwar mit derselben Konstante T² / a³ = 1 Jahr²/AE³ wie bei den Planeten um die Sonne.',
      'Nein, es gilt nur für Körper, die die Sonne umkreisen.',
      'Nein, bei Monden wächst die Umlaufzeit proportional zur Halbachse.',
    ],
    why: 'Das Gesetz gilt für alle Körper, die denselben Zentralkörper umkreisen. Der Wert von T² / a³ hängt aber von dessen Masse ab. Für die Jupitermonde ist er daher anders als für die Planeten um die Sonne, innerhalb des Jupitersystems aber für alle Monde gleich.',
    fw: 'Das Verhältnis T² / a³ beschreibt die Bahnen um einen Zentralkörper. Für die Planeten um die Sonne beträgt es 1 Jahr²/AE³ (T in Jahren, a in AE).',
  }),
  srt({
    key: 'ph:k10n:kep-sort-geschwindigkeit',
    q: 'Ordne die Planeten nach ihrer mittleren Bahngeschwindigkeit um die Sonne. Beginne mit dem langsamsten.',
    inOrder: ['Neptun', 'Jupiter', 'Mars', 'Erde', 'Merkur'],
    why: 'Je näher ein Planet an der Sonne ist, desto schneller läuft er. Die Bahngeschwindigkeiten betragen etwa 5,4 km/s für Neptun, 13 km/s für Jupiter, 24 km/s für Mars, 30 km/s für die Erde und 48 km/s für Merkur. Das folgt aus dem 3. Kepler’schen Gesetz: Weit außen ist der Weg länger und die Umlaufzeit größer.',
    fw: 'Die Bahngeschwindigkeit ist bei einer Kreisbahn der Quotient aus Umfang der Bahn und Umlaufzeit. Bei den Planeten unterscheiden sich sowohl Bahnumfang als auch Umlaufzeit sehr stark.',
  }),
  mc({
    key: 'ph:k10n:kep-erde-schnellste',
    q: 'Die Erde läuft auf einer Ellipse um die Sonne und ist Anfang Januar der Sonne am nächsten. Wann bewegt sie sich auf ihrer Bahn am schnellsten?',
    right: 'Anfang Januar, denn im sonnennächsten Punkt überstreicht der kürzere Fahrstrahl nur mit größerer Bahngeschwindigkeit dieselbe Fläche pro Zeit.',
    wrong: [
      'Anfang Juli, denn dann ist auf der Nordhalbkugel Sommer und die Sonne liefert die meiste Energie.',
      'Zu den Tagundnachtgleichen im März und September, denn dort liegen Sonne und Erde auf der kleinen Halbachse.',
      'Die Geschwindigkeit ist das ganze Jahr gleich, denn die Erdbahn ist fast ein Kreis.',
    ],
    why: 'Nach dem 2. Kepler’schen Gesetz überstreicht der Fahrstrahl in gleichen Zeiten gleiche Flächen. Im Perihel Anfang Januar ist er am kürzesten, also muss die Bahngeschwindigkeit dort am größten sein (rund 30,3 km/s gegenüber 29,3 km/s im Aphel). Der Unterschied ist klein, weil die Erdbahn fast kreisförmig ist, aber er ist vorhanden.',
    fw: 'Der Fahrstrahl ist die Verbindungslinie von der Sonne zu einem Planeten. Auf einer Ellipse ändert sich der Abstand zwischen Planet und Sonne ständig.',
  }),
  ce({
    key: 'ph:k10n:kep-gesetz-folge',
    q: 'Ordne jeder Beobachtung oder Bedingung die zugehörige Folgerung nach den Kepler’schen Gesetzen zu.',
    leftTitle: 'Beobachtung oder Bedingung',
    rightTitle: 'Folgerung',
    pairs: [
      ['Ein Komet nähert sich auf seiner Bahn der Sonne.', 'Er wird immer schneller.'],
      ['Ein Planet hat eine doppelt so große Halbachse wie ein anderer.', 'Seine Umlaufzeit ist mehr als doppelt so lang.'],
      ['Zwei Planeten gleicher Halbachse haben sehr verschiedene Massen.', 'Beide haben dieselbe Umlaufzeit.'],
      ['Die Bahn eines Planeten ist nahezu ein Kreis.', 'Seine Bahngeschwindigkeit ist fast konstant.'],
    ],
    why: 'Nach dem 2. Gesetz laufen Körper nahe der Sonne schneller. Nach dem 3. Gesetz gilt T ~ a^1,5, bei doppelter Halbachse ist T das 2,8-Fache. Die Masse des umlaufenden Körpers kommt im 3. Gesetz nicht vor. Bei einer Kreisbahn ist der Abstand zur Sonne immer gleich, also auch die Geschwindigkeit.',
    fw: 'Die drei Kepler’schen Gesetze beschreiben Form, Geschwindigkeit und Umlaufzeit von Bahnen um einen Zentralkörper. Kometen und Planeten folgen denselben Gesetzen.',
  }),
  ms({
    key: 'ph:k10n:kep-newton-begruendung',
    q: 'Newton konnte die von Kepler gefundenen Gesetze mit dem Gravitationsgesetz erklären. Welche Aussagen dazu sind richtig?',
    right: [
      'Die Gravitationskraft der Sonne ist die Kraft, die einen Planeten auf seiner Bahn hält.',
      'Dasselbe Gesetz erklärt auch die Bahnen der Monde um ihre Planeten und der Satelliten um die Erde.',
      'Aus der Abnahme der Kraft mit 1/r² folgt das Verhältnis T² / a³ als Konstante.',
    ],
    wrong: [
      'Kepler hatte seine Gesetze selbst aus dem Gravitationsgesetz hergeleitet.',
      'Die Kepler’schen Gesetze gelten nur im Sonnensystem, nicht für Satelliten.',
    ],
    why: 'Kepler fand seine Gesetze zu Beginn des 17. Jahrhunderts aus Messdaten, das Gravitationsgesetz stammt erst von Newton (1687). Mit ihm lässt sich zeigen, dass die Gesetze für alle Körper um einen Zentralkörper gelten. Die Konstante T² / a³ hängt dabei von der Masse des Zentralkörpers ab.',
    fw: 'Die Kepler’schen Gesetze beschreiben die Bahnen, das Gravitationsgesetz erklärt die Ursache. Wie weit eine Beschreibung reicht, zeigt sich daran, welche Fälle sie umfasst.',
  }),
)

// ─── ph-k10-lb2-weltbild: Geo- und heliozentrisches Weltbild ──────────────────

const weltbild: Topic['generate'] = mixedVariants(
  mc({
    key: 'ph:k10n:wb-venusphasen',
    q: 'Galilei beobachtete die Venus mit dem Fernrohr und sah sie in allen Phasen von der schmalen Sichel bis zur fast vollen Scheibe. Warum passt das nicht zum ptolemäischen Weltbild?',
    right: 'Die volle Phase erfordert, dass die Venus hinter der Sonne steht; im ptolemäischen Modell steht sie aber immer zwischen Erde und Sonne.',
    wrong: [
      'Im ptolemäischen Modell leuchtet die Venus selbst und kann deshalb keine Phasen zeigen.',
      'Im ptolemäischen Modell ist die Venus zu weit von der Erde entfernt, um Phasen zu zeigen.',
      'Phasen entstehen nur, wenn ein Himmelskörper näher an der Erde ist als der Mond.',
    ],
    why: 'Eine fast volle Venus sehen wir nur, wenn die Sonne zwischen ihr und der Erde steht. Das ist nur möglich, wenn die Venus die Sonne umkreist. Im Modell des Ptolemäus liegt ihr Epizykel stets zwischen Erde und Sonne, dort könnte sie höchstens Sichelphasen zeigen.',
    fw: 'Die Phasen eines nicht selbst leuchtenden Himmelskörpers hängen von der Stellung von Sonne, Körper und Beobachter ab. Auch Venus und Merkur werden nur von der Sonne beleuchtet.',
  }),
  ms({
    key: 'ph:k10n:wb-galilei-beobachtungen',
    q: 'Welche Entdeckungen gelangen Galilei ab 1609 mit dem Fernrohr?',
    right: [
      'vier Monde, die den Jupiter umkreisen',
      'die Phasen der Venus',
      'Berge und Krater auf dem Mond',
    ],
    wrong: [
      'die Ellipsenform der Planetenbahnen',
      'die jährliche Verschiebung (Parallaxe) naher Sterne',
    ],
    why: 'Galilei sah mit dem Fernrohr die vier hellsten Jupitermonde, die Venusphasen und die Gebirge des Mondes. Die Ellipsenbahnen fand Kepler aus den Messungen Tycho Brahes, die erste Sternparallaxe wurde erst 1838 von Bessel gemessen.',
    fw: 'Das Fernrohr eröffnete im frühen 17. Jahrhundert neue Beobachtungsmöglichkeiten. Viele Entdeckungen dieser Zeit gaben Hinweise darauf, wie Himmelskörper aufgebaut sind und sich bewegen.',
  }),
  pm({
    key: 'ph:k10n:wb-personen',
    q: 'Ordne jeder Person ihren Beitrag zum Weltbild zu.',
    pairs: [
      ['Aristarch von Samos', 'schlug schon im 3. Jahrhundert v. Chr. vor, dass die Erde die Sonne umkreist'],
      ['Ptolemäus', 'beschrieb ein geozentrisches System mit Epizykeln'],
      ['Kopernikus', 'entwickelte im 16. Jahrhundert ein ausgearbeitetes heliozentrisches System'],
      ['Tycho Brahe', 'maß Positionen von Planeten mit hoher Genauigkeit, noch ohne Fernrohr'],
      ['Kepler', 'beschrieb die Planetenbahnen als Ellipsen'],
      ['Newton', 'erklärte die Planetenbewegung mit dem Gravitationsgesetz'],
    ],
    why: 'Aristarch hatte die Idee eines Weltbildes mit der Sonne im Zentrum bereits im Altertum, sie fand aber kaum Anhänger. Ptolemäus fasste das geozentrische Weltbild zusammen, Kopernikus legte erneut ein heliozentrisches System vor und arbeitete es aus. Tychos Messungen waren die Grundlage für Keplers Gesetze, und Newton erklärte sie mit der Gravitation.',
    fw: 'Das Weltbild der Physik hat sich über viele Jahrhunderte entwickelt. Neue Messungen und neue Erklärungen bauten dabei aufeinander auf.',
  }),
  srt({
    key: 'ph:k10n:wb-sort-chronologie',
    q: 'Ordne die Beiträge zum Weltbild in der zeitlichen Reihenfolge. Beginne mit dem ältesten.',
    inOrder: [
      'Aristarch: Sonne im Zentrum',
      'Ptolemäus: Almagest mit dem geozentrischen System',
      'Kopernikus: ausgearbeitetes heliozentrisches System',
      'Tycho Brahe: genaue Planetenmessungen',
      'Kepler: Ellipsenbahnen der Planeten',
      'Newton: Gravitationsgesetz',
    ],
    why: 'Aristarch lebte im 3. Jahrhundert v. Chr. Der Almagest des Ptolemäus entstand um 150 n. Chr., das Hauptwerk des Kopernikus erschien 1543. Tychos Beobachtungen reichen bis 1601, Kepler veröffentlichte 1609 seine ersten beiden Gesetze, Newton 1687 das Gravitationsgesetz.',
    fw: 'Die Entwicklung des Weltbildes verlief nicht geradlinig. Jede neue Idee baute auf Beobachtungen und Erklärungen früherer Forscher auf.',
  }),
  mc({
    key: 'ph:k10n:wb-planetenschleife',
    q: 'Der Mars scheint am Himmel zeitweise rückwärts zu laufen und eine Schleife zu beschreiben. Wie erklärt das heliozentrische Weltbild diese Beobachtung?',
    right: 'Die Erde, die auf der inneren Bahn schneller läuft, überholt den Mars; von der Erde aus erscheint er zeitweise zurückzubleiben.',
    wrong: [
      'Der Mars läuft auf einem Epizykel, dessen Mittelpunkt die Erde umkreist.',
      'Der Mars kehrt zeitweise tatsächlich seine Bewegungsrichtung auf der Bahn um.',
      'Die Erdatmosphäre bricht das Licht des Mars so, dass er scheinbar zurückwandert.',
    ],
    why: 'Die Erde überholt den Mars auf der Innenbahn, und die Blickrichtung zu ihm verschiebt sich dadurch zeitweise rückwärts. Das erinnert an ein Auto, das ein langsameres überholt und scheinbar zurückfällt. Das ptolemäische Modell benötigte dafür Epizykel.',
    fw: 'Die scheinbare Bewegung eines Körpers vor dem Hintergrund hängt auch von der Bewegung des Beobachters ab. Man sieht am Himmel nur Richtungen, keine Entfernungen.',
  }),
  mc({
    key: 'ph:k10n:wb-parallaxe-einwand',
    q: 'Gegen das heliozentrische Weltbild wurde lange eingewandt, dass man keine jährliche Verschiebung der Sterne sieht. Wie erklärt man das heute?',
    right: 'Die Sterne sind so weit entfernt, dass die Verschiebung viel zu klein ist, um sie ohne Fernrohr zu messen.',
    wrong: [
      'Die Sterne bewegen sich genau mit der Erde und behalten dadurch ihre Richtung.',
      'Die Erdbahn ist in Wirklichkeit so klein, dass sie als Punkt erscheint.',
      'Die Sterne sind auf einer Kugelschale festgeheftet und können sich nicht verschieben.',
    ],
    why: 'Die Parallaxe des nächsten Sterns beträgt weniger als eine Bogensekunde. Das ist mehr als fünfzigmal weniger als die Bogenminute (60 Bogensekunden), die das bloße Auge gerade noch trennen kann. Erst 1838 gelang Bessel die erste Messung an dem Stern 61 Cygni.',
    fw: 'Winkel am Himmel kann man nur mit begrenzter Genauigkeit messen. Ohne Fernrohr trennt das Auge zwei Punkte nur, wenn sie mehr als etwa eine Bogenminute auseinanderliegen.',
  }),
  ms({
    key: 'ph:k10n:wb-erdbewegung-belege',
    q: 'Welche Beobachtungen oder Experimente sprechen eindeutig für eine bewegte Erde (Drehung oder Umlauf)?',
    right: [
      'Die Schwingungsebene eines Foucault-Pendels dreht sich im Lauf eines Tages.',
      'Nahe Sterne zeigen im Jahreslauf eine kleine Richtungsverschiebung (Parallaxe).',
      'Die Erde ist an den Polen abgeplattet.',
    ],
    wrong: [
      'Die Sonne geht jeden Morgen im Osten auf.',
      'Der Mond zeigt der Erde immer dieselbe Seite.',
    ],
    why: 'Das Foucault-Pendel und die Abplattung zeigen die Rotation der Erde, die Parallaxe ihren Umlauf um die Sonne. Der tägliche Sonnenaufgang lässt sich in beiden Weltbildern deuten, und die gebundene Rotation des Mondes betrifft nur den Mond.',
    fw: 'Eine Beobachtung spricht nur dann für ein Weltbild, wenn sie im anderen Weltbild nicht ebenso gut erklärbar ist. Wichtig ist deshalb, was jedes Modell tatsächlich voraussagt.',
  }),
  ms({
    key: 'ph:k10n:wb-ptolemaeus-system',
    q: 'Welche Aussagen gelten für das Weltbild des Ptolemäus?',
    right: [
      'Die Erde ruht im Zentrum.',
      'Zusatzkreise (Epizykel) erklären die Schleifenbewegung der Planeten.',
      'Es sagt Planetenörter mit für damalige Verhältnisse brauchbarer Genauigkeit voraus.',
    ],
    wrong: [
      'Die Planeten laufen auf Ellipsen um die Erde.',
      'Die Venus umkreist die Sonne, die Sonne umkreist die Erde.',
    ],
    why: 'Im System des Ptolemäus ruht die Erde im Zentrum. Mit Kreisbahnen und Epizykeln konnte man die Planetenörter gut vorhersagen. Ellipsen führte erst Kepler ein, und die Idee, dass Venus die Sonne umkreist, gehört zum Modell von Tycho Brahe.',
    fw: 'Ein Weltbild ist ein Modell, das Beobachtungen ordnet und Vorhersagen erlaubt. Auch ältere Modelle konnten brauchbar rechnen, obwohl sie später durch bessere ersetzt wurden.',
  }),
  ce({
    key: 'ph:k10n:wb-beobachtung-deutung',
    q: 'Ordne jeder Beobachtung die Folgerung zu, die sich daraus ergibt.',
    leftTitle: 'Annahme des Modells',
    rightTitle: 'Voraussage des Modells',
    pairs: [
      ['Im geozentrischen Weltbild ruht die Erde im Zentrum.', 'Sonne und Sterne müssen sich täglich um die Erde drehen.'],
      ['Im heliozentrischen Weltbild dreht sich die Erde täglich um ihre Achse.', 'Der tägliche Lauf von Sonne und Sternen ist nur scheinbar.'],
      ['Im heliozentrischen Weltbild umkreist die Erde die Sonne.', 'Nahe Sterne müssen im Jahreslauf eine kleine Parallaxe zeigen.'],
      ['Im geozentrischen Weltbild laufen die Planeten auf Kreisen um die Erde.', 'Rückläufige Schleifen der Planeten brauchen zusätzliche Epizykel.'],
    ],
    why: 'Beide Modelle erklären den täglichen Lauf der Gestirne, aber auf verschiedene Weise. Nur das heliozentrische Modell sagt eine jährliche Parallaxe der Sterne voraus, die erst 1838 gemessen werden konnte. Das geozentrische Modell kommt bei den Planetenschleifen nicht ohne Zusatzkreise aus.',
    fw: 'Ein Modell ist eine Annahme über den Aufbau, aus der man Voraussagen ableitet. Eine Beobachtung entscheidet zwischen Modellen nur, wenn ihre Voraussagen sich unterscheiden.',
  }),
  val({
    key: 'ph:k10n:wb-eratosthenes-umfang',
    q: 'Eratosthenes (um 240 v. Chr.) beobachtete: Wenn die Sonne in Syene senkrecht stand, warf ein senkrechter Stab in Alexandria einen Schatten unter dem Winkel 7,2° zur Senkrechten. Die beiden Orte liegen etwa 800 km voneinander entfernt (Nord–Süd). Berechne den Erdumfang in Tausend Kilometern.',
    value: 40,
    unit: 'Tausend km',
    kind: 'integer',
    why: 'Der Winkel 7,2° ist der 50. Teil des Vollkreises (360° : 7,2° = 50). Der Erdumfang ist daher 50 · 800 km = 40 000 km. Dieser Wert stimmt erstaunlich gut mit dem heutigen überein.',
    fw: 'Eratosthenes nahm an, dass die Erde eine Kugel ist und die Sonnenstrahlen parallel einfallen. Dann verhält sich der gemessene Winkel zu 360° wie die Bogenlänge zwischen den Orten zum Erdumfang.',
  }),
  val({
    key: 'ph:k10n:wb-venus-bahnradius',
    q: 'Kopernikus bestimmte Bahnradien innerer Planeten. Der größte Winkel zwischen Sonne und Venus, von der Erde aus gesehen, beträgt 46°. Dann ist der Winkel an der Venus ein rechter Winkel. Die Erde ist 1,00 AE von der Sonne entfernt. Rechne mit sin 46° ≈ 0,72 und berechne den Bahnradius der Venus in AE mit zwei Nachkommastellen.',
    value: 0.72,
    unit: 'AE',
    kind: 'decimal',
    eps: 0.01,
    why: 'Im rechtwinkligen Dreieck Sonne–Venus–Erde ist der Abstand Sonne–Erde die Hypotenuse (1,00 AE). Der Bahnradius der Venus ist die Gegenkathete des Winkels 46°: r = 1,00 AE · sin 46° ≈ 0,72 AE. So erhielt man erstmals Planetenabstände im Verhältnis zur Erdbahn.',
    fw: 'Im rechtwinkligen Dreieck gilt sin α = Gegenkathete / Hypotenuse. Mit dem größten Winkelabstand eines inneren Planeten von der Sonne lässt sich so sein Bahnradius bestimmen.',
  }),
  mc({
    key: 'ph:k10n:wb-warum-heliozentrisch',
    q: 'Man spürt die Bewegung der Erde nicht. Warum gilt trotzdem heute das heliozentrische Weltbild?',
    right: 'Es erklärt viele Beobachtungen einfach und ohne Widerspruch, etwa Venusphasen, Jupitermonde, Parallaxe und die Bahnen mit dem Gravitationsgesetz.',
    wrong: [
      'Das geozentrische Modell konnte nie Positionen von Planeten vorhersagen.',
      'Man kann die Bewegung der Erde heute mit Messgeräten deutlich spüren.',
      'Eine Abstimmung der Astronomen im 17. Jahrhundert hat es so festgelegt.',
    ],
    why: 'Gleichförmige Bewegung bemerkt man nicht. Entscheidend sind Beobachtungen und Erklärungen: Das heliozentrische Modell erklärt Venusphasen, Jupitermonde, Parallaxe und Planetenbahnen mit dem Gravitationsgesetz. Das geozentrische Modell konnte Planetenörter durchaus berechnen, brauchte dafür aber viele Zusatzannahmen.',
    fw: 'Physikalische Modelle werden daran gemessen, wie gut sie Beobachtungen erklären und Vorhersagen ermöglichen. Ein einfacheres Modell, das mehr erklärt, ist einem komplizierteren überlegen.',
  }),
  ms({
    key: 'ph:k10n:wb-aristarch',
    q: 'Welche Aussagen zu Aristarch von Samos (3. Jahrhundert v. Chr.) sind richtig?',
    right: [
      'Er schlug vor, dass die Erde die Sonne umkreist und sich täglich um ihre Achse dreht.',
      'Er schloss aus der Stellung bei Halbmond, dass die Sonne viel weiter entfernt und größer als die Erde ist.',
      'Sein Weltbild fand im Altertum kaum Anhänger.',
    ],
    wrong: [
      'Er entdeckte mit einem Fernrohr die Jupitermonde.',
      'Ptolemäus übernahm sein Weltbild und baute es aus.',
    ],
    why: 'Aristarch gilt als der erste bekannte Vertreter eines heliozentrischen Weltbildes. Seine Messung des Winkels bei Halbmond war ungenau, zeigte aber qualitativ, dass die Sonne größer als die Erde ist. Ptolemäus bevorzugte das geozentrische Modell, Fernrohre gab es erst ab 1608.',
    fw: 'Aus dem Altertum sind nur wenige Schriften zur Astronomie erhalten. Vieles über frühe Weltbilder kennt man nur aus Berichten späterer Autoren.',
  }),
  mc({
    key: 'ph:k10n:wb-tycho-system',
    q: 'Tycho Brahe lehnte das Weltbild des Kopernikus ab, weil er keine Sternparallaxe messen konnte. Welches System schlug er stattdessen vor?',
    right: 'Sonne und Mond umkreisen die ruhende Erde, alle anderen Planeten umkreisen die Sonne.',
    wrong: [
      'Alle Planeten einschließlich der Erde umkreisen die Sonne auf Ellipsen.',
      'Alle Planeten, auch Merkur und Venus, laufen auf Epizykeln um die ruhende Erde.',
      'Die Erde dreht sich täglich um ihre Achse, umkreist die Sonne aber nicht.',
    ],
    why: 'Tychos System verbindet beide Ideen: Die Erde ruht im Zentrum, aber die Planeten kreisen um die Sonne. Es erklärt die Venusphasen ebenso wie das Modell des Kopernikus. Seine Messdaten wurden die Grundlage für Keplers Ellipsengesetze.',
    fw: 'Tycho Brahe (1546–1601) beobachtete ohne Fernrohr und erreichte eine Genauigkeit von etwa einer Bogenminute. Seine Mitarbeiter und Nachfolger werteten seine Daten später aus.',
  }),
)

// ─── ph-k10-lb2-hrd: Hertzsprung-Russell-Diagramm ─────────────────────────────

/** Gemeinsame Achsenbeschreibung der Koordinaten-Aufgaben (nur Skala, keine Lösung). */
const HRD_ACHSEN =
  'Waagerechte Achse: Oberflächentemperatur, nach rechts fallend (0 = 30 000 K, 1 = 20 000 K, 2 = 10 000 K, 3 = 7 500 K, 4 = 6 000 K, 5 = 5 000 K, 6 = 4 000 K, 7 = 3 000 K). Senkrechte Achse: Hochzahl n der Leuchtkraft 10ⁿ L☉ (L☉ = Leuchtkraft der Sonne).'

const hrd: Topic['generate'] = mixedVariants(
  (): Task => ({
    ...coordinateClickTask({
      question: `Trage drei Sterne in ein Hertzsprung-Russell-Diagramm ein: Stern A mit 6 000 K und 1 L☉, Stern B mit 4 000 K und 100 000 L☉, Stern C mit 20 000 K und 0,01 L☉. ${HRD_ACHSEN}`,
      x: 4,
      y: 0,
      points: [
        { x: 4, y: 0 },
        { x: 6, y: 5 },
        { x: 1, y: -2 },
      ],
      xRange: [0, 7],
      yRange: [-4, 6],
      solution: 'A (4 | 0), B (6 | 5), C (1 | −2)',
      explanation:
        'Stern A: 6 000 K liegt bei 4, 1 L☉ = 10⁰ liegt bei 0. Stern B: 4 000 K liegt bei 6, 100 000 L☉ = 10⁵ liegt bei 5. Stern C: 20 000 K liegt bei 1, 0,01 L☉ = 10⁻² liegt bei −2. Im Diagramm liegt A in der Mitte, B oben rechts und C unten links.',
      instruction: 'Tippe nacheinander die drei gesuchten Punkte im Koordinatensystem an:',
      dedupeKey: 'ph:k10n:hrd-drei-sterne',
      fachwissen: {
        text: 'Im Hertzsprung-Russell-Diagramm trägt man die Leuchtkraft der Sterne gegen ihre Oberflächentemperatur auf. Die Temperatur-Achse ist dabei üblicherweise so gezeichnet, dass sie nach rechts abnimmt.',
      },
    }),
  }),
  (): Task => ({
    ...coordinateClickTask({
      question: `Die Sonne ist im Diagramm markiert. Ein Stern X hat dieselbe Oberflächentemperatur wie die Sonne, aber den zehnfachen Radius. Bei gleicher Temperatur strahlt jeder Quadratmeter der Oberfläche gleich viel ab, die Leuchtkraft ist deshalb proportional zur Oberfläche. Trage Stern X ein. ${HRD_ACHSEN}`,
      x: 4,
      y: 2,
      xRange: [0, 7],
      yRange: [-4, 6],
      markers: [{ x: 4, y: 0, label: 'Sonne' }],
      solution: 'Stern X bei (4 | 2)',
      explanation:
        'Der zehnfache Radius bedeutet die 10² = 100-fache Oberfläche und damit die 100-fache Leuchtkraft, also 10² L☉. Bei gleicher Temperatur bleibt x = 4, die Höhe steigt auf y = 2. Solche Sterne liegen im Diagramm über der Hauptreihe bei den Riesen.',
      instruction: 'Tippe auf den gesuchten Punkt im Koordinatensystem:',
      dedupeKey: 'ph:k10n:hrd-stern-zehnfacher-radius',
      fachwissen: {
        text: 'Bei gleicher Oberflächentemperatur ist die Leuchtkraft eines Sterns proportional zur Fläche seiner Oberfläche, also zum Quadrat seines Radius: L ∝ R². Auf der Leuchtkraft-Achse bedeutet jede Stufe nach oben einen Faktor 10.',
      },
    }),
  }),
  (): Task => ({
    ...coordinateClickTask({
      question: `Die Sonne ist im Diagramm markiert. Ein Stern Z hat dieselbe Oberflächentemperatur wie die Sonne, aber nur ein Hundertstel ihres Radius (etwa Erdgröße). Bei gleicher Temperatur strahlt jeder Quadratmeter der Oberfläche gleich viel ab, die Leuchtkraft ist deshalb proportional zur Oberfläche. Trage Stern Z ein. ${HRD_ACHSEN}`,
      x: 4,
      y: -4,
      xRange: [0, 7],
      yRange: [-4, 6],
      markers: [{ x: 4, y: 0, label: 'Sonne' }],
      solution: 'Stern Z bei (4 | −4)',
      explanation:
        'Ein Hundertstel des Radius bedeutet (1/100)² = 1/10 000 der Oberfläche und damit 10⁻⁴ L☉. Die Temperatur bleibt bei x = 4, die Höhe sinkt auf y = −4. Ein solcher Stern wäre sehr lichtschwach.',
      instruction: 'Tippe auf den gesuchten Punkt im Koordinatensystem:',
      dedupeKey: 'ph:k10n:hrd-stern-hundertstel-radius',
      fachwissen: {
        text: 'Bei gleicher Oberflächentemperatur ist die Leuchtkraft eines Sterns proportional zur Fläche seiner Oberfläche, also zum Quadrat seines Radius: L ∝ R². Auf der Leuchtkraft-Achse bedeutet jede Stufe nach unten einen Faktor 1/10.',
      },
    }),
  }),
  mc({
    key: 'ph:k10n:hrd-sonne-einordnen',
    q: 'Die Sonne hat die Oberflächentemperatur etwa 5 800 K und definiert die Leuchtkraft 1 L☉. Wo liegt sie im Hertzsprung-Russell-Diagramm?',
    right: 'Auf der Hauptreihe, etwa in der Mitte.',
    wrong: [
      'Bei den Roten Riesen, oben rechts im Diagramm.',
      'Bei den Weißen Zwergen, unten links im Diagramm.',
      'Oberhalb der Hauptreihe bei den heißen Überriesen.',
    ],
    why: 'Die Sonne fusioniert in ihrem Kern Wasserstoff zu Helium und liegt damit auf der Hauptreihe, die vom heißen, leuchtkräftigen Bereich links oben zum kühlen, lichtschwachen Bereich rechts unten verläuft. Mit 5 800 K und 1 L☉ nimmt sie dort eine mittlere Position ein.',
    fw: 'Im Hertzsprung-Russell-Diagramm sind Sterne nicht gleichmäßig verteilt, sondern bilden Gruppen. Die Lage eines Sterns im Diagramm verrät seinen Entwicklungszustand.',
  }),
  pm({
    key: 'ph:k10n:hrd-gruppen',
    q: 'Ordne jeder Sterngruppe das passende Merkmal zu.',
    pairs: [
      ['Hauptreihensterne', 'fusionieren im Kern Wasserstoff zu Helium'],
      ['Rote Riesen', 'kühle, stark aufgeblähte Sterne mit großer Leuchtkraft'],
      ['Weiße Zwerge', 'heiße, sehr kleine Sterne ohne Kernfusion, die langsam auskühlen'],
      ['Überriesen', 'seltene, extrem massereiche und extrem leuchtkräftige Sterne'],
    ],
    why: 'Die meisten Sterne, auch die Sonne, liegen auf der Hauptreihe. Rote Riesen und Überriesen sind aufgeblähte, leuchtkräftige Sterne, Weiße Zwerge die kleinen, heißen Überreste sonnenähnlicher Sterne.',
    fw: 'Die Lage im Diagramm hängt von Temperatur und Radius ab. Daraus ergeben sich Gruppen, die verschiedene Entwicklungsstufen von Sternen darstellen.',
  }),
  ce({
    key: 'ph:k10n:hrd-ursache-wirkung',
    q: 'Ordne jeder Eigenschaft eines Sterns die Folgerung zu.',
    leftTitle: 'Eigenschaft',
    rightTitle: 'Folgerung',
    pairs: [
      ['kühle Oberfläche und sehr hohe Leuchtkraft', 'sehr großer Radius (Riese)'],
      ['heiße Oberfläche und sehr geringe Leuchtkraft', 'sehr kleiner Radius (Weißer Zwerg)'],
      ['hohe Masse auf der Hauptreihe', 'hohe Leuchtkraft und kurze Lebensdauer'],
      ['geringe Masse auf der Hauptreihe', 'geringe Leuchtkraft und sehr lange Lebensdauer'],
    ],
    why: 'Die Leuchtkraft hängt von Temperatur und Oberfläche ab. Ein kühler Stern, der trotzdem sehr hell ist, muss eine riesige Oberfläche haben, ein heißer, aber lichtschwacher Stern eine sehr kleine. Massereiche Sterne verbrauchen ihren Brennstoff viel schneller, massearme leben sehr lange.',
    fw: 'Die Leuchtkraft eines Sterns hängt von seiner Oberfläche und seiner Oberflächentemperatur ab. Die Masse eines Sterns bestimmt, wie viel Brennstoff er besitzt und wie schnell er ihn verbraucht.',
  }),
  ms({
    key: 'ph:k10n:hrd-aussagen',
    q: 'Welche Aussagen zum Hertzsprung-Russell-Diagramm sind richtig?',
    right: [
      'Entlang der Hauptreihe haben heißere Sterne die größere Leuchtkraft.',
      'Rote Riesen sind kühler als die Sonne, aber viel leuchtkräftiger.',
      'In Hauptreihensternen wird im Kern Wasserstoff zu Helium fusioniert.',
    ],
    wrong: [
      'Je weiter links im Diagramm ein Stern liegt, desto kühler ist er.',
      'Weiße Zwerge haben einen größeren Radius als Rote Riesen.',
    ],
    why: 'Auf der Hauptreihe nehmen Temperatur und Leuchtkraft gemeinsam zu. Rote Riesen sind kühl, aber wegen ihrer riesigen Oberfläche sehr hell. Die Temperatur-Achse ist üblicherweise nach rechts fallend gezeichnet, deshalb liegen die heißen Sterne links. Weiße Zwerge sind etwa so groß wie die Erde und damit viel kleiner als Rote Riesen.',
    fw: 'Das Diagramm verknüpft Leuchtkraft, Temperatur und Radius der Sterne. Die Anordnung der Achsen ist Konvention und muss beim Lesen beachtet werden.',
  }),
  val({
    key: 'ph:k10n:hrd-lebensdauer',
    q: 'Die Sonne bleibt etwa 10 Milliarden Jahre auf der Hauptreihe. Ein Stern hat die zehnfache Sonnenmasse und die Leuchtkraft 10 000 L☉. Wie lange bleibt er auf der Hauptreihe? Gib das Ergebnis in Millionen Jahren an.',
    value: 10,
    unit: 'Millionen Jahre',
    kind: 'integer',
    why: 'Der Brennstoffvorrat ist 10-mal so groß wie bei der Sonne, der Verbrauch aber 10 000-mal so groß. Die Lebensdauer beträgt 10 Milliarden Jahre · 10 / 10 000 = 10 Millionen Jahre. Massereiche Sterne leben also viel kürzer als die Sonne.',
    fw: 'Die Lebensdauer auf der Hauptreihe ist proportional zum Verhältnis aus Brennstoffvorrat und Verbrauch: t ∝ M / L. Als Bezugswert dient die Sonne.',
  }),
  val({
    key: 'ph:k10n:hrd-radius-aus-leuchtkraft',
    q: 'Ein Stern hat dieselbe Oberflächentemperatur wie die Sonne, aber die Leuchtkraft 400 L☉. Wievielmal größer als der Sonnenradius ist sein Radius?',
    value: 20,
    unit: 'mal',
    kind: 'integer',
    why: 'Bei gleicher Temperatur ist L proportional zu R². Aus 400 = R² (in Sonnenradien) folgt R = √400 = 20. Der Stern hat also den 20-fachen Sonnenradius.',
    fw: 'Bei gleicher Oberflächentemperatur gilt L ∝ R². Daraus folgt, dass man aus dem Leuchtkraft-Verhältnis das Radien-Verhältnis erhält, indem man die Wurzel zieht.',
  }),
  mc({
    key: 'ph:k10n:hrd-zukunft-sonne',
    q: 'Welchen Weg nimmt die Sonne in den nächsten Milliarden Jahren im Hertzsprung-Russell-Diagramm?',
    right: 'Sie wird zum Roten Riesen (kühler, viel leuchtkräftiger) und endet als Weißer Zwerg (heiß, schwach).',
    wrong: [
      'Sie bleibt für alle Zeit auf der Hauptreihe, weil ihr Wasserstoffvorrat nie aufgebraucht wird.',
      'Sie explodiert als Supernova und wird anschließend zu einem Überriesen.',
      'Sie wird zuerst zum Weißen Zwerg und anschließend zum Roten Riesen.',
    ],
    why: 'Wenn der Wasserstoff im Kern der Sonne aufgebraucht ist, bläht sie sich in etwa 5 Milliarden Jahren zum Roten Riesen auf. Danach stößt sie ihre Hülle ab, und der Kern bleibt als Weißer Zwerg zurück. Für eine Supernova ist die Sonne zu massearm.',
    fw: 'Die Entwicklung eines Sterns hängt hauptsächlich von seiner Anfangsmasse ab. Im Diagramm wandert ein Stern im Lauf der Zeit von einem Bereich in den nächsten.',
  }),
  srt({
    key: 'ph:k10n:hrd-sort-radius',
    q: 'Ordne die Sterntypen nach ihrem typischen Radius. Beginne mit dem kleinsten.',
    inOrder: ['Weißer Zwerg', 'Roter Zwerg', 'Sonne', 'Roter Riese', 'Roter Überriese'],
    why: 'Ein Weißer Zwerg ist nur etwa erdgroß (1/100 Sonnenradius), ein Roter Zwerg misst etwa ein Drittel des Sonnenradius. Rote Riesen haben das 10- bis 100-Fache, Rote Überriesen bis zum 1 000-Fachen des Sonnenradius.',
    fw: 'Der Radius eines Sterns folgt aus seiner Leuchtkraft und seiner Temperatur. Sterntypen unterscheiden sich im Radius um mehrere Größenordnungen.',
  }),
  srt({
    key: 'ph:k10n:hrd-sort-temperatur-farbe',
    q: 'Ordne Sterne nach der Farbe ihrer Oberfläche, beginnend mit dem heißesten.',
    inOrder: ['blauweißer Stern', 'weißer Stern', 'gelber Stern wie die Sonne', 'oranger Stern', 'roter Stern'],
    why: 'Die Farbe eines Sterns hängt von seiner Oberflächentemperatur ab. Blauweiße Sterne haben über 20 000 K, weiße rund 10 000 K, gelbe wie die Sonne rund 5 800 K, orange rund 4 500 K und rote unter 3 500 K.',
    fw: 'Sterne strahlen wie heiße Körper: Je heißer die Oberfläche, desto kurzwelliger ist das Licht mit der größten Intensität. Die sichtbare Farbe verrät deshalb die Temperatur.',
  }),
  (): Task =>
    withFw(
      numberLineMultiTask({
        question:
          'Schreibe jede Leuchtkraft in der Form a · 10ⁿ L☉ mit 1 ≤ a < 10 (Beispiel: 0,02 = 2 · 10⁻², also n = −2; L☉ = Leuchtkraft der Sonne). Trage die Hochzahl n auf der Skala ein für: Barnards Stern 0,0035 L☉, Sonne 1 L☉, Wega 40 L☉ und Rigel 120 000 L☉ (gerundete Werte).',
        min: -4,
        max: 6,
        step: 1,
        snap: 1,
        labelEvery: 10,
        items: [
          { id: 'b', label: 'Barnard', value: -3 },
          { id: 's', label: 'Sonne', value: 0 },
          { id: 'w', label: 'Wega', value: 1 },
          { id: 'r', label: 'Rigel', value: 5 },
        ],
        solution: 'Barnards Stern n = −3; Sonne n = 0; Wega n = 1; Rigel n = 5',
        explanation:
          '0,0035 L☉ = 3,5·10⁻³ L☉ (n = −3), 1 L☉ = 1·10⁰ L☉ (n = 0), 40 L☉ = 4,0·10¹ L☉ (n = 1) und 120 000 L☉ = 1,2·10⁵ L☉ (n = 5). Zwischen dem lichtschwächsten und dem leuchtkräftigsten Stern liegen acht Zehnerpotenzen.',
        instruction: 'Ziehe jede Beschriftung an die passende Stelle der Skala.',
        dedupeKey: 'ph:k10n:hrd-zahlenstrahl-leuchtkraft',
      }),
      'Die Leuchtkraft von Sternen wird in Vielfachen der Sonnenleuchtkraft angegeben und überspannt viele Größenordnungen. Bei einer Zahl a·10ⁿ mit 1 ≤ a < 10 gibt n die Größenordnung an.',
    ),
  mc({
    key: 'ph:k10n:hrd-helligkeit-entfernung',
    q: 'Am Himmel erscheinen ein Roter Riese und ein Weißer Zwerg gleich hell. Was folgt daraus für ihre Entfernungen?',
    right: 'Der Weiße Zwerg muss viel näher bei uns stehen, weil er eine viel kleinere Leuchtkraft hat.',
    wrong: [
      'Beide sind etwa gleich weit entfernt, weil sie gleich hell erscheinen.',
      'Der Rote Riese muss näher stehen, weil er kühler ist und deshalb weniger Licht aussendet.',
      'Der Weiße Zwerg muss weiter entfernt sein, weil er heißer ist und deshalb heller strahlt.',
    ],
    why: 'Die scheinbare Helligkeit hängt von der Leuchtkraft und der Entfernung ab: Je weiter ein Stern weg ist, desto schwächer erscheint er. Ein Roter Riese leuchtet viele tausendmal stärker als ein Weißer Zwerg. Erscheinen beide gleich hell, muss der Weiße Zwerg also viel näher sein.',
    fw: 'Die Leuchtkraft ist die gesamte Strahlungsleistung eines Sterns. Wie hell er uns erscheint, hängt zusätzlich von seiner Entfernung ab, weil sich die Strahlung auf immer größere Kugelflächen verteilt.',
  }),
  pm({
    key: 'ph:k10n:hrd-sterne-zuordnen',
    q: 'Lies die Daten aus dem Hertzsprung-Russell-Diagramm und ordne jedem Stern die Sterngruppe zu.',
    pairs: [
      ['Sirius B (25 000 K, 0,06 L☉)', 'Weißer Zwerg'],
      ['Beteigeuze (3 600 K, 100 000 L☉)', 'Roter Überriese'],
      ['Proxima Centauri (3 000 K, 0,0017 L☉)', 'Roter Zwerg auf der Hauptreihe'],
      ['Rigel (12 000 K, 120 000 L☉)', 'Blauer Überriese'],
    ],
    why: 'Sirius B ist heiß, aber sehr lichtschwach, also sehr klein: ein Weißer Zwerg. Beteigeuze ist kühl und extrem leuchtkräftig, also riesig. Proxima Centauri ist kühl und lichtschwach und liegt am unteren Ende der Hauptreihe. Rigel ist heiß und sehr leuchtkräftig. Alle Werte sind gerundet.',
    fw: 'Im Diagramm liegen heiße Sterne links, leuchtkräftige oben. Die Lage zeigt, ob ein Stern groß oder klein ist: Bei gleicher Temperatur strahlt ein großer Stern mehr ab.',
  }),
)

/**
 * Szenario-Gruppen: Aufgaben derselben Gruppe teilen eine Content-Identität (contentIds), damit
 * höchstens eine davon in einer Runde vorkommt (Regel 0c, uniqueRound.taskContentIds). Die
 * dedupeKeys bleiben verschieden. Jedes Thema behält danach mindestens 11 eindeutige Identitäten.
 */
const SCENARIO_GROUPS: Record<string, string> = {
  // sonnensystem
  'ph:k10n:sys-masseanteil': 'ph:k10n:szenario-sonnenmasse',
  'ph:k10n:sys-sonne-erdmassen': 'ph:k10n:szenario-sonnenmasse',
  // mond: Bahnneigung und Finsternissaison betreffen dieselbe Knotenlinie
  'ph:k10n:mond-finsternissaison': 'ph:k10n:szenario-mondbahn-neigung',
  'ph:k10n:mond-bahnneigung-abstand': 'ph:k10n:szenario-mondbahn-neigung',
  // jahreszeiten
  'ph:k10n:jz-sommer-dresden': 'ph:k10n:szenario-mittagshoehe-sonne',
  'ph:k10n:jz-winter-dresden': 'ph:k10n:szenario-mittagshoehe-sonne',
  'ph:k10n:jz-zahlenstrahl-mittagshoehe': 'ph:k10n:szenario-mittagshoehe-sonne',
  'ph:k10n:jz-sort-sommerhoehe': 'ph:k10n:szenario-mittagshoehe-sonne',
  // lichtjahr
  'ph:k10n:ent-voyager-ae-pro-jahr': 'ph:k10n:szenario-voyager',
  'ph:k10n:ent-voyager-proxima': 'ph:k10n:szenario-voyager',
  'ph:k10n:ent-zahlenstrahl-sonnensystem': 'ph:k10n:szenario-groessenordnung-sonnensystem',
  // beobachtung
  'ph:k10n:beo-strichspur': 'ph:k10n:szenario-sternhimmel-drehung',
  'ph:k10n:beo-untere-kulmination': 'ph:k10n:szenario-sternhimmel-drehung',
  // gravitation
  'ph:k10n:gra-hoehe-2r': 'ph:k10n:szenario-erdabstand-kraft',
  'ph:k10n:gra-iss-kraft': 'ph:k10n:szenario-erdabstand-kraft',
  'ph:k10n:gra-erde-mond-kraft': 'ph:k10n:szenario-erde-mond-kraft',
  'ph:k10n:gra-wechselwirkung': 'ph:k10n:szenario-erde-mond-kraft',
  'ph:k10n:gra-schwerpunkt': 'ph:k10n:szenario-erde-mond-kraft',
  // kepler
  'ph:k10n:kep-halley-halbachse': 'ph:k10n:szenario-halley',
  'ph:k10n:kep-halley-aphel': 'ph:k10n:szenario-halley',
  'ph:k10n:kep-flaechensatz': 'ph:k10n:szenario-flaechensatz',
  'ph:k10n:kep-erde-schnellste': 'ph:k10n:szenario-flaechensatz',
  'ph:k10n:wb-venusphasen': 'ph:k10n:szenario-galilei-fernrohr',
  'ph:k10n:wb-galilei-beobachtungen': 'ph:k10n:szenario-galilei-fernrohr',
  'ph:k10n:kep-diagramm-umlaufzeit': 'ph:k10n:szenario-fiktive-planeten',
  'ph:k10n:kep-zahlenstrahl-halbachse': 'ph:k10n:szenario-fiktive-planeten',
  // hrd
  'ph:k10n:hrd-stern-zehnfacher-radius': 'ph:k10n:szenario-hrd-radius-gleiche-temperatur',
  'ph:k10n:hrd-stern-hundertstel-radius': 'ph:k10n:szenario-hrd-radius-gleiche-temperatur',
  'ph:k10n:hrd-radius-aus-leuchtkraft': 'ph:k10n:szenario-hrd-radius-gleiche-temperatur',
}

const withScenarioGroups =
  (gen: Topic['generate']): Topic['generate'] =>
  (rng) => {
    const task = gen(rng)
    const group = task.dedupeKey ? SCENARIO_GROUPS[task.dedupeKey] : undefined
    return group ? { ...task, contentIds: [...(task.contentIds ?? []), group] } : task
  }

export const PHYSIK_K10_LB2_NEU_GENERATORS: Record<string, Topic['generate']> = {
  'ph-k10-lb2-sonnensystem': withScenarioGroups(sonnensystem),
  'ph-k10-lb2-mond': withScenarioGroups(mond),
  'ph-k10-lb2-jahreszeiten': withScenarioGroups(jahreszeiten),
  'ph-k10-lb2-lichtjahr': withScenarioGroups(lichtjahr),
  'ph-k10-lb2-beobachtung': withScenarioGroups(beobachtung),
  'ph-k10-lb2-gravitation': withScenarioGroups(gravitation),
  'ph-k10-lb2-kepler': withScenarioGroups(kepler),
  'ph-k10-lb2-weltbild': withScenarioGroups(weltbild),
  'ph-k10-lb2-hrd': withScenarioGroups(hrd),
}
