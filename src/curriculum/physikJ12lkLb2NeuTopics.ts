/**
 * Physik Gymnasium Sachsen, JGS 12 Leistungskurs, Lernbereich 2: Wellen als vielschichtige Naturerscheinung.
 * Neu-Aufgabenbanken für bisher leere Themen (händisch formuliert; neu: true / released: false,
 * nur für Prüfer und Entwickler sichtbar).
 *
 * Diese Datei liefert Generatoren für alle IDs in PHYSIK_J12LK_LB2_NEU_TOPIC_IDS:
 *
 *   - ph-j12lk-lb2-typen        Longitudinal und transversal, Wellenfunktion y(x,t), Phasengeschwindigkeit, Polarisation
 *   - ph-j12lk-lb2-cf           c = λ·f in verschiedenen Medien und Wellenarten, Dispersion (qualitativ), Doppler-Effekt
 *   - ph-j12lk-lb2-interferenz  Zweiquelleninterferenz allgemein, Gangunterschied, Hyperbeln, dünne Schichten
 *   - ph-j12lk-lb2-beugung      Huygens-Prinzip, Beugung an Spalt und Hindernis, Einzelspalt-Minima, Auflösung
 *   - ph-j12lk-lb2-stehend      Stehende Wellen, Reflexion am festen/losen Ende, Eigenfrequenzen, Kundtsches Rohr
 *
 * Handgeschriebenes Geschwister (physik12lk.ts, laut Gliederung im selben Lernbereich):
 * ph-j12lk-lb2-wellen (c = λ·f mit kleinen ganzen Zahlen, Interferenz als Begriffsfrage). Diese Fragen
 * kommen hier nicht vor.
 *
 * Abgrenzung (nur gelesen, nichts geändert):
 * - Grundkurs-Gegenstück physikJ12gkLb1NeuTopics.ts (wellen, welle, interferenz, beugung, cf). Dort bereits
 *   verbraucht und hier nicht wiederholt: Seilwelle 2,0 cm/0,50 s/1,2 m, Korken-Phasenunterschied,
 *   Gitarrensaite 0,65 m, gedackte Orgelpfeife 0,50 m, Resonanzrohr 440 Hz, Saiten-Knoten bei 12 cm/16 cm,
 *   Lautsprecher 680 Hz, Malus-Gesetz und Polfilter, CD, Quecksilberlampe, Doppelspalt mit 532 nm/500 nm,
 *   Gitter mit 1 000 Linien je mm, Haar, Auge und Rücklichter, Hubble und Mond, Hafeneinfahrt, UKW hinter
 *   dem Hügel, Mikroskop mit blauem Licht, Wärmebildkamera, Glasplatte, Röntgenröhre. Der Dateiname
 *   physikJ12gkLb2NeuTopics.ts gehört zum Optik-Praktikum und bleibt unberührt.
 *   Im Leistungskurs stehen dafür: Wellenfunktion in der Form sin(ωt − kx), Teilchen- gegenüber
 *   Phasengeschwindigkeit, Überlagerung von Impulsen, Gangunterschied und Phasendifferenz, Amplitude 2ŷ·cos(Δφ/2),
 *   dünne Schichten mit Phasensprung, Einzelspalt mit Ordnung m, fehlende Doppelspalt-Ordnungen, Reflexion am
 *   festen und losen Ende, Druck- und Auslenkungsknoten, Doppler-Effekt mit gegebener Formel.
 * - Innerhalb der Oberstufe: physikJ12lkLb1NeuTopics.ts (Schwingungen) und physikJ12lkLb4NeuTopics.ts
 *   (Materiewellen und Doppelspalt) bleiben getrennt; hier kein Doppelspalt mit Elektronen oder Gitter-Spektren.
 * - Sek I: physikK10Lb1NeuTopics.ts (Schwingungen und Wellen), physikK10Lb3NeuTopics.ts (Licht als Strahl
 *   und Welle), physikK10Lb4NeuTopics.ts (Hertzsche Wellen): dort kein Doppler-Effekt, keine Wellenfunktion,
 *   keine Phasenverschiebung.
 *
 * Konventionen:
 * - Schallgeschwindigkeit in Luft steht in jeder Aufgabe, die sie braucht (340 m/s, einmal 343 m/s), ebenso
 *   c = 3,00·10⁸ m/s. Ergebnisse werden mit passender Einheit erfragt (nm, mm, cm, Hz, km/h, °, rad,
 *   „in 10⁸ m/s“), nie als Zehnerpotenz eingetippt. Toleranz etwa 0,5 bis 1 % bei gerundeten Zwischenwerten.
 * - Taschenrechner im Bogenmaß bei sin(ω·t − k·x); Beugungswinkel mit sin⁻¹ im Gradmaß.
 * - Grenzfälle (Niveau): Teilchengeschwindigkeit v = ∂y/∂t = ŷ·ω·cos(…) und die Näherung sin α ≈ tan α werden
 *   als gegebene Beziehungen angewendet; die Doppler-Formeln (bewegte Quelle, bewegter Empfänger, Δf ≈ 2·f·v/c
 *   beim Radar) und die Bedingungen für dünne Schichten (Gangunterschied 2·n·d, Phasensprung π bei Reflexion am
 *   optisch dichteren Medium) stehen im Fachwissen; sin α = 1,22·λ/D und c = √(F/μ) ebenfalls. Nichts davon
 *   wird hergeleitet.
 * - Diagramm-Widgets: Das Gitter beschriftet die Achsen nur mit x/y; die Frage nennt Größe und Einheit der
 *   Achsen. Klick- und Zeichenaufgaben stehen auf ganzzahligen Gitterpunkten; Kurven sind durch ganzzahlige
 *   Messpunkte genähert.
 *
 * Regeln (docs/PHYSIK-GYM-AUSBAU-PLAN.md, physik-agent-regeln, physik-content-auftrag-p6.md):
 * - Alles bleibt neu: true / released: false; freigegebene Generatoren werden nicht angefasst.
 *   HAND_WRITTEN gewinnt bei Überschneidung.
 * - Mindestens 12 unabhängige Identitäten je Thema (SCENARIO_GROUPS), eigener dedupeKey je Aufgabe
 *   (Präfix ph:j12lkn:lb2-), Einfachauswahl höchstens 35 %, Rechnen (inkl. Rechen-Widgets) höchstens 50 %,
 *   keine Richtig/Falsch-Aufgaben.
 * - Das vor dem Prüfen sichtbare Fachwissen nennt nie die konkrete Antwort; nur Formeln, Definitionen und
 *   allgemeine Zusammenhänge.
 * - Prüfen: npx vitest run physikNeuQuality -t "J12LK LB2:"
 */
import type { Rng } from '../lib/rng'
import {
  emptyCoordinateScene,
  type CoordinateScene,
  type GraphObject,
} from '../lib/coordinateScene'
import { angleProtractorTask, meterReadTask } from './measureTaskHelpers'
import {
  barChartTask,
  causeEffectTask,
  choicePickTask,
  coordinateClickTask,
  coordinateDrawTask,
  mixedVariants,
  multiSelectTask,
  numberLineMultiTask,
  pairMatchTask,
  valueTask,
} from './taskHelpers'
import type { Fachwissen, Task, Topic } from './types'

export const PHYSIK_J12LK_LB2_NEU_TOPIC_IDS: readonly string[] = [
  'ph-j12lk-lb2-typen',
  'ph-j12lk-lb2-cf',
  'ph-j12lk-lb2-interferenz',
  'ph-j12lk-lb2-beugung',
  'ph-j12lk-lb2-stehend',
]

// ─── Hilfsfunktionen (nur in dieser Datei) ───────────────────────────────────

const fw = (text: string): Fachwissen => ({ text })

const shuf = <T>(rng: Rng, items: readonly T[]): T[] => {
  const out = [...items]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[out[i], out[j]] = [out[j]!, out[i]!]
  }
  return out
}

type Gen = (rng: Rng) => Task

const KEY = 'ph:j12lkn:lb2-'

/** Dezimalkomma und Tausendergruppen für Lösungstexte. */
const de = (n: number): string => {
  const [int, dec] = String(n).split('.')
  const grouped = int!.replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
  return dec ? `${grouped},${dec}` : grouped
}

/** Widget-Aufgaben nehmen kein Fachwissen im Input: hier anhängen. */
const withFw = (t: Task, f: Fachwissen): Task => ({ ...t, fachwissen: f })

interface McInput {
  key: string
  q: string
  correct: string
  wrong: string[]
  explanation: string
  fachwissen: Fachwissen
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
      instruction: 'Tippe die richtige Antwort:',
      fachwissen: o.fachwissen,
      dedupeKey: `${KEY}${o.key}`,
    })

interface MultiInput {
  key: string
  q: string
  correct: string[]
  wrong: string[]
  explanation: string
  fachwissen: Fachwissen
}

const multi =
  (o: MultiInput): Gen =>
  (rng) =>
    multiSelectTask({
      question: o.q,
      choices: shuf(rng, [...o.correct, ...o.wrong]),
      correct: o.correct,
      solution: o.correct.join('; '),
      explanation: o.explanation,
      instruction: 'Tippe alle zutreffenden Aussagen an:',
      fachwissen: o.fachwissen,
      dedupeKey: `${KEY}${o.key}`,
    })

interface PairsInput {
  key: string
  q: string
  pairs: ReadonlyArray<readonly [string, string]>
  extra: string
  explanation: string
  fachwissen: Fachwissen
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
        'Tippe links einen Eintrag, dann rechts die passende Angabe. Eine Angabe rechts bleibt übrig.',
      fachwissen: o.fachwissen,
      dedupeKey: `${KEY}${o.key}`,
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
      instruction: 'Tippe links einen Eintrag, dann rechts die passende Angabe. Eine Angabe rechts bleibt übrig.',
      fachwissen: o.fachwissen,
      dedupeKey: `${KEY}${o.key}`,
    })
  }

interface ValueInput {
  key: string
  q: string
  value: number
  unit: string
  explanation: string
  fachwissen: Fachwissen
  /** Absolute Toleranz (Standard: ganze Zahlen exakt, sonst 0,01). */
  eps?: number
}

const val =
  (o: ValueInput): Gen =>
  () =>
    valueTask({
      question: o.q,
      answerKind: Number.isInteger(o.value) && o.eps === undefined ? 'integer' : 'decimal',
      ...(o.unit ? { unit: o.unit } : {}),
      value: o.value,
      solution: `${de(o.value)} ${o.unit}`.trim(),
      explanation: o.explanation,
      fachwissen: o.fachwissen,
      dedupeKey: `${KEY}${o.key}`,
      eps: o.eps ?? 0.01,
    })

interface BarInput {
  key: string
  q: string
  categories: string[]
  data: number[]
  yMax: number
  step: number
  yLabel: string
  explanation: string
  fachwissen: Fachwissen
}

const bars =
  (o: BarInput): Gen =>
  () =>
    withFw(
      barChartTask({
        question: o.q,
        categories: o.categories,
        data: o.data,
        yMax: o.yMax,
        step: o.step,
        yLabel: o.yLabel,
        solution: o.data.map((d, i) => `${o.categories[i]}: ${de(d)}`).join('; '),
        explanation: o.explanation,
        dedupeKey: `${KEY}${o.key}`,
      }),
      o.fachwissen,
    )

type Pt = readonly [number, number]

interface ClickInput {
  key: string
  q: string
  /** Gesuchte Punkte (ein oder mehrere). */
  targets: ReadonlyArray<Pt>
  xMin?: number
  xMax: number
  yMin: number
  yMax: number
  cellSize?: number
  /** Vorgegebene Messpunkte bzw. Markierungen. */
  markers?: ReadonlyArray<{ x: number; y: number; label?: string }>
  solution: string
  explanation: string
  fachwissen: Fachwissen
  instruction?: string
}

const click =
  (o: ClickInput): Gen =>
  () => ({
    ...coordinateClickTask({
      question: o.q,
      x: o.targets[0]![0],
      y: o.targets[0]![1],
      points: o.targets.map(([x, y]) => ({ x, y })),
      xRange: [o.xMin ?? 0, o.xMax],
      yRange: [o.yMin, o.yMax],
      ...(o.cellSize ? { cellSize: o.cellSize } : {}),
      ...(o.markers ? { markers: o.markers.map((m) => ({ ...m })) } : {}),
      solution: o.solution,
      explanation: o.explanation,
      instruction: o.instruction ?? 'Tippe die gesuchten Punkte im Gitter an:',
    }),
    fachwissen: o.fachwissen,
    dedupeKey: `${KEY}${o.key}`,
  })

interface NlInput {
  key: string
  q: string
  min: number
  max: number
  step: number
  snap?: number
  tolerance?: number
  labelEvery?: number
  items: Array<{ id: string; label: string; value: number }>
  explanation: string
  fachwissen: Fachwissen
}

const numline =
  (o: NlInput): Gen =>
  () =>
    withFw(
      numberLineMultiTask({
        question: o.q,
        min: o.min,
        max: o.max,
        step: o.step,
        ...(o.snap !== undefined ? { snap: o.snap } : {}),
        ...(o.tolerance !== undefined ? { tolerance: o.tolerance } : {}),
        ...(o.labelEvery !== undefined ? { labelEvery: o.labelEvery } : {}),
        items: o.items,
        solution: o.items.map((i) => `${i.label}: ${de(i.value)}`).join('; '),
        explanation: o.explanation,
        dedupeKey: `${KEY}${o.key}`,
      }),
      o.fachwissen,
    )

const seg = (id: string, a: Pt, b: Pt): GraphObject => ({
  id,
  kind: 'segment',
  x1: a[0],
  y1: a[1],
  x2: b[0],
  y2: b[1],
})

interface DrawInput {
  key: string
  q: string
  xMin?: number
  xMax: number
  yMin: number
  yMax: number
  cellSize?: number
  /** Zu zeichnende Strecken (Linienzug aus Gitterpunkten). */
  segments?: ReadonlyArray<readonly [Pt, Pt]>
  /** Zu zeichnender Kreis (Mittelpunkt und Radius auf Gitterpunkten). */
  circle?: { cx: number; cy: number; r: number }
  /** Vorgegebene, feste Punkte (z. B. Seilende, Quelle). */
  fixed?: ReadonlyArray<{ x: number; y: number; label?: string }>
  solution: string
  explanation: string
  fachwissen: Fachwissen
  instruction: string
}

/** Strecken bzw. einen Kreis zeichnen; feste Punkte sind vorgegeben und gehören zur Lösungsszene. */
const draw =
  (o: DrawInput): Gen =>
  () => {
    const fixedObjs: GraphObject[] = (o.fixed ?? []).map((p, i) => ({
      id: `f${i + 1}`,
      kind: 'point' as const,
      x: p.x,
      y: p.y,
      fixed: true,
      ...(p.label ? { label: p.label } : {}),
    }))
    const solutionScene: CoordinateScene = {
      xRange: [o.xMin ?? 0, o.xMax],
      yRange: [o.yMin, o.yMax],
      cellSize: o.cellSize ?? 30,
      snap: 'integer',
      objects: [
        ...fixedObjs,
        ...(o.segments ?? []).map(([a, b], i) => seg(`s${i + 1}`, a, b)),
        ...(o.circle
          ? [{ id: 'k1', kind: 'circle' as const, cx: o.circle.cx, cy: o.circle.cy, r: o.circle.r }]
          : []),
      ],
    }
    const task = coordinateDrawTask({
      question: o.q,
      solutionScene,
      solution: o.solution,
      explanation: o.explanation,
      allowedTools: o.circle ? ['select', 'circle', 'delete'] : ['select', 'segment', 'delete'],
      instruction: o.instruction,
      xRange: solutionScene.xRange,
      yRange: solutionScene.yRange,
      snap: 'integer',
      tol: 0.3,
    })
    const props = task.interactive!.props as { blankScene: CoordinateScene }
    props.blankScene = emptyCoordinateScene({ ...props.blankScene, objects: fixedObjs })
    return { ...task, fachwissen: o.fachwissen, dedupeKey: `${KEY}${o.key}` }
  }

// ─── 1) ph-j12lk-lb2-typen: Longitudinal und transversal, Wellenfunktion ─────

const FW_TY = {
  erdbeben: fw(
    'Longitudinalwellen (Dichte- bzw. Druckwellen) breiten sich in Festkörpern, Flüssigkeiten und Gasen aus, Transversalwellen dagegen nur in Festkörpern. In Gesteinen unterscheiden sich die Geschwindigkeiten beider Wellenarten; aus der Laufzeitdifferenz lässt sich mit s = v·t die Entfernung zur Quelle bestimmen.',
  ),
  wellenfunktion: fw(
    'Eine in positive x-Richtung laufende harmonische Welle wird durch y(x, t) = ŷ·sin(ω·t − k·x) beschrieben, mit ω = 2π/T und der Wellenzahl k = 2π/λ. Die Phasengeschwindigkeit ist c = λ/T = ω/k; sie ist nicht die Geschwindigkeit, mit der die einzelnen Teilchen schwingen.',
  ),
  teilchen: fw(
    'Die Geschwindigkeit eines Teilchens am festen Ort ist die Änderungsrate seiner Elongation: v(t) = ∂y/∂t = ŷ·ω·cos(ω·t − k·x). Ihr Höchstbetrag ist ŷ·ω mit ω = 2π/T; er hängt von der Amplitude ab, die Phasengeschwindigkeit der Welle nicht.',
  ),
  phase: fw(
    'Zwei Orte im Abstand Δx längs der Ausbreitungsrichtung schwingen mit der Phasendifferenz Δφ = 2π·Δx/λ (im Bogenmaß), die Wellenlänge folgt aus λ = c/f. Eine Phasendifferenz von 2π bedeutet, dass beide Teilchen genau gleich schwingen.',
  ),
  retardierung: fw(
    'Erreicht eine Welle den Ort x mit der Verspätung x/c, so wiederholt dieser Ort die Schwingung des Erregers: y(x, t) = y_E(t − x/c). Vor dem Eintreffen der Welle ruht das Teilchen. Der Taschenrechner muss beim Auswerten des Sinus im Bogenmaß (rad) stehen.',
  ),
  momentaufnahme: fw(
    'Eine Momentaufnahme zeigt die Auslenkung y in Abhängigkeit vom Ort x zu einer festen Zeit. Läuft die Welle nach rechts, verschiebt sich das ganze Profil nach rechts; ein Teilchen nimmt in der nächsten Zeit den Wert an, den im Bild der Punkt unmittelbar links von ihm hat.',
  ),
  gegenphase: fw(
    'Die Phase eines Teilchens legt fest, ob es sich gerade im Berg, im Tal oder im Nulldurchgang befindet. Zwei Teilchen schwingen gleichphasig, wenn sich ihre Phasen um ein Vielfaches von 2π unterscheiden; einen Phasenunterschied von π nennt man Gegenphase.',
  ),
  polarisation: fw(
    'Eine Welle heißt linear polarisiert, wenn ihre Schwingungsrichtung in einer festen Ebene liegt. Ein Spalt oder ein Gitter aus parallelen Stäben lässt Schwingungen nur dann ungehindert durch, wenn sie in der passenden Richtung erfolgen.',
  ),
  schub: fw(
    'Eine Welle breitet sich nur aus, wenn das Medium bei einer Störung eine Rückstellkraft liefert. Bei Longitudinalwellen entsteht sie durch Änderungen der Dichte, bei Transversalwellen durch das seitliche Verschieben benachbarter Teilchen; welche dieser Kräfte ein Stoff aufbringen kann, hängt von seinem Aufbau ab.',
  ),
  zuordnung: fw(
    'Bei Longitudinalwellen schwingen die Teilchen längs der Ausbreitungsrichtung, bei Transversalwellen senkrecht dazu. Welche Wellenart in einem Stoff auftreten kann, hängt davon ab, welche Rückstellkräfte er bietet.',
  ),
  phasenlage: fw(
    'Die Phase einer harmonischen Welle ist φ = ω·t − k·x mit ω = 2π/T und k = 2π/λ. Orte und Zeiten mit gleicher Phase befinden sich im gleichen Schwingungszustand.',
  ),
  longitudinal: fw(
    'Bei einer Longitudinalwelle beschreibt die Auslenkung ξ(x) die Verschiebung eines Teilchens längs der Ausbreitungsrichtung gegenüber seiner Ruhelage x; positive Werte bedeuten eine Verschiebung nach rechts. Die Dichte der Teilchen hängt davon ab, wie benachbarte Teilchen gegeneinander verschoben sind.',
  ),
} as const

const typen: Topic['generate'] = mixedVariants(
  val({
    key: 'ty-erdbeben-laufzeit',
    q: 'Eine Erdbebenstation registriert die Longitudinalwelle (P-Welle) und die Transversalwelle (S-Welle) desselben Erdbebens. Beide laufen auf demselben Weg durch die Erdkruste, die P-Welle mit 7,0 km/s, die S-Welle mit 4,0 km/s. Die S-Welle trifft 45 s nach der P-Welle ein. Wie weit ist der Erdbebenherd von der Station entfernt? Gib das Ergebnis in km an.',
    value: 420,
    unit: 'km',
    eps: 2,
    explanation:
      'Für die Entfernung s gilt s/4,0 km/s − s/7,0 km/s = 45 s. Daraus folgt s·(0,2500 − 0,1429) s/km = 45 s, also s ≈ 45 s : 0,1071 s/km ≈ 420 km. Die langsamere S-Welle hat für denselben Weg länger gebraucht; je weiter der Herd entfernt ist, desto größer wird der zeitliche Abstand der beiden Wellen.',
    fachwissen: FW_TY.erdbeben,
  }),
  val({
    key: 'ty-phasengeschw-saite',
    q: 'Auf einer gespannten Stahlsaite läuft eine Querwelle, die durch y(x, t) = 2,5 cm · sin(150 s⁻¹ · t − 0,50 m⁻¹ · x) beschrieben wird (x in m, t in s). Berechne die Phasengeschwindigkeit der Welle. Gib das Ergebnis in m/s an.',
    value: 300,
    unit: 'm/s',
    explanation:
      'Aus dem Vergleich mit y = ŷ·sin(ω·t − k·x) liest man ω = 150 1/s und k = 0,50 1/m ab. Die Phasengeschwindigkeit ist c = ω/k = 150 1/s : 0,50 1/m = 300 m/s. Die Amplitude 2,5 cm geht in c nicht ein.',
    fachwissen: FW_TY.wellenfunktion,
  }),
  val({
    key: 'ty-korken-geschwindigkeit',
    q: 'Auf einem See läuft eine Wasserwelle in positive x-Richtung, beschrieben durch y(x, t) = 3,0 cm · sin(2π·(t/1,6 s − x/2,4 m)). Ein Korken schwimmt auf dem Wasser und schwingt mit. Berechne den Höchstwert seiner Geschwindigkeit. Gib das Ergebnis in cm/s an.',
    value: 11.78,
    unit: 'cm/s',
    eps: 0.1,
    explanation:
      'Die Kreisfrequenz beträgt ω = 2π/T = 2π/1,6 s ≈ 3,93 1/s. Mit v = ∂y/∂t = ŷ·ω·cos(…) ist der Höchstbetrag v_max = ŷ·ω = 3,0 cm · 3,93 1/s ≈ 11,8 cm/s. Die Welle selbst läuft mit c = λ/T = 2,4 m : 1,6 s = 1,5 m/s = 150 cm/s, also mehr als zehnmal so schnell wie der Korken auf und ab schwingt.',
    fachwissen: FW_TY.teilchen,
  }),
  val({
    key: 'ty-phasendifferenz-schall',
    q: 'Eine Schallwelle der Frequenz 1 700 Hz breitet sich in Luft aus (Schallgeschwindigkeit 340 m/s). Zwei Mikrofone stehen in Ausbreitungsrichtung 5,0 cm voneinander entfernt. Wie groß ist der Phasenunterschied der beiden Mikrofonsignale? Gib das Ergebnis im Bogenmaß (rad) an.',
    value: 1.57,
    unit: 'rad',
    eps: 0.02,
    explanation:
      'Die Wellenlänge beträgt λ = c/f = 340 m/s : 1 700 Hz = 0,20 m. Der Phasenunterschied ist Δφ = 2π·Δx/λ = 2π · 0,050 m / 0,20 m = π/2 ≈ 1,57 rad. Das entspricht einem Viertel der Periode: Das zweite Signal ist gegenüber dem ersten um eine Viertelperiode verschoben.',
    fachwissen: FW_TY.phase,
  }),
  val({
    key: 'ty-retardierung-erreger',
    q: 'Ein Erreger am Ort x = 0 eines langen Seils schwingt nach y_E(t) = 5,0 cm · sin(2π·f·t) mit f = 4,0 Hz. Die Querwelle läuft mit 6,0 m/s in positive x-Richtung. Berechne die Elongation des Seilpunktes bei x = 9,0 m zur Zeit t = 1,6 s. Der Taschenrechner steht auf Bogenmaß. Gib das Ergebnis in cm an.',
    value: 2.94,
    unit: 'cm',
    eps: 0.03,
    explanation:
      'Die Welle braucht für 9,0 m die Zeit 9,0 m : 6,0 m/s = 1,5 s. Der Seilpunkt schwingt also so, wie der Erreger vor 1,5 s geschwungen hat: Zu t = 1,6 s ist t − x/c = 0,1 s. Damit gilt y = 5,0 cm · sin(2π · 4,0 Hz · 0,1 s) = 5,0 cm · sin(0,8π) = 5,0 cm · 0,588 ≈ 2,94 cm.',
    fachwissen: FW_TY.retardierung,
  }),
  bars({
    key: 'ty-balken-momentan',
    q: 'Eine Seilwelle wird durch y(x, t) = 8,0 mm · sin(2π·(t/T − x/λ)) mit λ = 12 m beschrieben. Zeichne ein Säulendiagramm der Elongation (in mm) der Seilpunkte bei x = 0, x = 2 m und x = 3 m zur Zeit t = T/4.',
    categories: ['x = 0', 'x = 2 m', 'x = 3 m'],
    data: [8, 4, 0],
    yMax: 8,
    step: 1,
    yLabel: 'Elongation in mm',
    explanation:
      'Zu t = T/4 gilt y = 8,0 mm · sin(π/2 − 2π·x/λ) = 8,0 mm · cos(2π·x/λ). Bei x = 0 ist cos 0 = 1, also 8 mm. Bei x = 2 m ist der Winkel 2π·2/12 = 60°, cos 60° = 0,5, also 4 mm. Bei x = 3 m ist er 90°, cos 90° = 0, also 0 mm.',
    fachwissen: FW_TY.wellenfunktion,
  }),
  click({
    key: 'ty-momentaufnahme-aufwaerts',
    q: 'Die Momentaufnahme zeigt Teilchen einer Seilwelle, die nach rechts (in positive x-Richtung) läuft (waagerechte Achse: Ort x in m, senkrechte Achse: Auslenkung y in cm). Drei Teilchen befinden sich in diesem Moment in der Gleichgewichtslage (x = 0, 6 und 12). Markiere das davon, das sich gerade nach oben bewegt.',
    targets: [[6, 0]],
    xMax: 12,
    yMin: -5,
    yMax: 5,
    cellSize: 28,
    markers: [
      { x: 0, y: 0 },
      { x: 1, y: 2 },
      { x: 2, y: 3 },
      { x: 3, y: 4 },
      { x: 4, y: 3 },
      { x: 5, y: 2 },
      { x: 6, y: 0 },
      { x: 7, y: -2 },
      { x: 8, y: -3 },
      { x: 9, y: -4 },
      { x: 10, y: -3 },
      { x: 11, y: -2 },
      { x: 12, y: 0 },
    ],
    solution: 'Punkt (6 | 0)',
    explanation:
      'Das Profil wandert nach rechts, jedes Teilchen übernimmt also in der nächsten Zeit den Wert des Punktes links neben ihm. Links von x = 6 m liegen positive Auslenkungen, das Teilchen bei x = 6 m steigt deshalb; es hat in der Gleichgewichtslage zugleich die größte Geschwindigkeit. Bei x = 0 und x = 12 m liegen die Teilchen ebenfalls in der Gleichgewichtslage, dort sinken sie aber, weil links von ihnen negative Auslenkungen liegen.',
    fachwissen: FW_TY.momentaufnahme,
    instruction: 'Tippe das gesuchte Teilchen an:',
  }),
  click({
    key: 'ty-gegenphase-punkt',
    q: 'Die Momentaufnahme zeigt Teilchen einer Seilwelle (waagerechte Achse: Ort x in m, senkrechte Achse: Auslenkung y in cm). Das Teilchen bei x = 1 m schwingt mit der Auslenkung +3 cm. Markiere das Teilchen, das mit ihm in Gegenphase schwingt (Phasenunterschied π).',
    targets: [[5, -3]],
    xMax: 8,
    yMin: -5,
    yMax: 5,
    cellSize: 30,
    markers: [
      { x: 0, y: 0 },
      { x: 1, y: 3 },
      { x: 2, y: 4 },
      { x: 3, y: 3 },
      { x: 4, y: 0 },
      { x: 5, y: -3 },
      { x: 6, y: -4 },
      { x: 7, y: -3 },
      { x: 8, y: 0 },
    ],
    solution: 'Punkt (5 | −3)',
    explanation:
      'Die Wellenlänge liest man aus den Nulldurchgängen ab: Sie liegen bei x = 0, 4 und 8 m, die Wellenlänge beträgt also 8 m. Ein Phasenunterschied von π gehört zu einem Abstand von λ/2 = 4 m. Vom Teilchen bei x = 1 m aus liegt in diesem Abstand das Teilchen bei x = 5 m, und das hat mit −3 cm tatsächlich die entgegengesetzte Auslenkung.',
    fachwissen: FW_TY.gegenphase,
    instruction: 'Tippe das gesuchte Teilchen an:',
  }),
  mc({
    key: 'ty-mikrowellen-gitter',
    q: 'Ein Mikrowellensender strahlt auf einen Empfänger. Zwischen beiden steht ein Gitter aus parallelen Metallstäben, das sich um die Strahlachse drehen lässt. In einer Stellung kommt ein starkes Signal an, nach einer Drehung um 90° fast keines mehr. Welche Schlussfolgerung ist richtig?',
    correct: 'Die Mikrowellen sind transversal und in diesem Aufbau linear polarisiert.',
    wrong: [
      'Die Mikrowellen sind longitudinal, das Gitter wirkt wie ein Sieb für Verdichtungen.',
      'Die Mikrowellen sind unpolarisiert, das Signal schwankt nur durch Beugung am Gitter.',
      'Aus dem Versuch folgt nur die Frequenz, nicht die Schwingungsrichtung der Welle.',
    ],
    explanation:
      'Dass die durchgelassene Intensität von der Orientierung des Gitters abhängt, zeigt eine ausgezeichnete Schwingungsrichtung quer zur Ausbreitung: Das elektrische Feld der Welle schwingt in einer festen Richtung. Das geht nur bei Transversalwellen. Parallel zu den Stäben schwingende Felder werden abgeschirmt, senkrecht dazu schwingende gelangen durch.',
    fachwissen: FW_TY.polarisation,
  }),
  mc({
    key: 'ty-schubkraefte-erdkern',
    q: 'Longitudinale Erdbebenwellen (P-Wellen) laufen durch den ganzen Erdkörper, auch durch den flüssigen äußeren Kern. Transversale Wellen (S-Wellen) werden auf der dem Beben gegenüberliegenden Erdseite nicht mehr registriert. Wie erklärt man das?',
    correct: 'Eine Flüssigkeit überträgt keine Scherkräfte, daher kann sich eine Querwelle in ihr nicht fortpflanzen.',
    wrong: [
      'Eine Flüssigkeit ist praktisch nicht zusammendrückbar, daher werden Querwellen an ihr sofort reflektiert.',
      'Querwellen haben eine zu kleine Frequenz, um eine Flüssigkeit überhaupt in Bewegung zu setzen.',
      'Im Kern ist die Dichte viel größer, deshalb werden Querwellen dort vollständig absorbiert.',
    ],
    explanation:
      'Bei einer Transversalwelle werden benachbarte Teilchen seitlich gegeneinander verschoben. Dafür braucht es Schubkräfte, die nur in Festkörpern auftreten. Eine Flüssigkeit setzt seitlichem Verschieben keine Rückstellkraft entgegen. Druckwellen dagegen laufen auch durch Flüssigkeiten. Aus dem fehlenden S-Wellen-Signal schloss man auf den flüssigen Kern.',
    fachwissen: FW_TY.schub,
  }),
  click({
    key: 'ty-longitudinal-verdichtung',
    q: 'Das Diagramm zeigt die Auslenkung ξ der Teilchen einer Longitudinalwelle zu einem festen Zeitpunkt (waagerechte Achse: Ruhelage x in m, senkrechte Achse: Verschiebung ξ in cm; positive Werte bedeuten eine Verschiebung nach rechts). Markiere die Ruhelage, an der die Teilchen am dichtesten zusammengedrängt sind.',
    targets: [[8, 0]],
    xMax: 12,
    yMin: -5,
    yMax: 5,
    cellSize: 28,
    markers: [
      { x: 0, y: -3 },
      { x: 1, y: -2 },
      { x: 2, y: 0 },
      { x: 3, y: 2 },
      { x: 4, y: 3 },
      { x: 5, y: 4 },
      { x: 6, y: 3 },
      { x: 7, y: 2 },
      { x: 8, y: 0 },
      { x: 9, y: -2 },
      { x: 10, y: -3 },
      { x: 11, y: -4 },
      { x: 12, y: -3 },
    ],
    solution: 'Punkt (8 | 0)',
    explanation:
      'Am dichtesten liegen die Teilchen dort, wo die Teilchen links von der Stelle nach rechts und die Teilchen rechts davon nach links verschoben sind. Bei x = 8 m ist die Verschiebung null, links davon positiv (nach rechts), rechts davon negativ (nach links): Die Nachbarn rücken heran, hier liegt eine Verdichtung. Bei x = 2 m ist es umgekehrt, die Nachbarn rücken weg, dort liegt eine Verdünnung.',
    fachwissen: FW_TY.longitudinal,
    instruction: 'Tippe die gesuchte Ruhelage an:',
  }),
  mc({
    key: 'ty-lattenzaun-seil',
    q: 'Eine Querwelle läuft auf einem langen Seil und schwingt in senkrechter Ebene. Das Seil führt durch den senkrechten Spalt eines Lattenzauns und danach durch einen zweiten Zaun mit waagerechtem Spalt. Was geschieht hinter dem zweiten Zaun?',
    correct: 'Es kommt keine Welle durch, weil die senkrechte Schwingung am waagerechten Spalt blockiert wird.',
    wrong: [
      'Die Welle läuft mit halber Amplitude weiter, weil der Spalt nur die Hälfte durchlässt.',
      'Die Welle läuft ungeschwächt weiter, weil der Spalt breit genug ist und Beugung auftritt.',
      'Die Welle wird zur Longitudinalwelle und läuft durch den waagerechten Spalt hindurch.',
    ],
    explanation:
      'Der erste Zaun lässt nur senkrechte Schwingungen zu, die Welle ist danach in senkrechter Ebene polarisiert. Der zweite Zaun lässt nur waagerechte Schwingungen durch. Eine senkrecht schwingende Seilwelle hat keine waagerechte Komponente, sie wird deshalb vollständig gesperrt. Bei einem Winkel dazwischen käme ein Teil durch.',
    fachwissen: FW_TY.polarisation,
  }),
  pairs({
    key: 'ty-wellenart-zuordnung',
    q: 'Ordne jeder Welle ihre Bewegungsform der Teilchen und die passende Eigenschaft zu.',
    pairs: [
      ['Querwelle auf einem Seil', 'Transversal; die Schwingungsebene lässt sich festlegen'],
      ['Welle auf einer gestauchten Schraubenfeder', 'Longitudinal; Verdichtungen und Verdünnungen wandern'],
      ['Tiefwasserwelle an der Oberfläche', 'Die Teilchen laufen auf Kreisbahnen, weder rein longitudinal noch rein transversal'],
      ['Schall in einem Stahlträger', 'Longitudinal und transversal, mit verschiedenen Geschwindigkeiten'],
    ],
    extra: 'Longitudinal; in einer Ebene polarisierbar',
    explanation:
      'Beim Seil steht die Schwingung senkrecht zur Ausbreitung, die Schwingungsebene kann man vorgeben. Die Feder zeigt eine Druckwelle. Bei Tiefwasserwellen überlagern sich seitliche und senkrechte Bewegung zu Kreisbahnen. In einem Festkörper wie Stahl können beide Wellenarten auftreten, die longitudinale läuft schneller. Eine Longitudinalwelle lässt sich nicht polarisieren, deshalb bleibt die letzte Angabe übrig.',
    fachwissen: FW_TY.zuordnung,
  }),
  multi({
    key: 'ty-aussagen-wellenfunktion',
    q: 'Eine Welle wird beschrieben durch y(x, t) = ŷ·sin(ω·t − k·x) mit ω = 2π/T und k = 2π/λ. Welche Aussagen treffen zu?',
    correct: [
      'Die Welle läuft in positive x-Richtung, denn Orte gleicher Phase wandern mit der Zeit zu größeren x.',
      'Die Phasengeschwindigkeit der Welle beträgt c = ω/k = λ·f.',
      'Jedes Teilchen führt an seinem festen Ort x eine harmonische Schwingung mit der Kreisfrequenz ω aus.',
    ],
    wrong: [
      'Die Teilchen des Mediums bewegen sich mit der Geschwindigkeit ω/k in positive x-Richtung.',
      'Eine größere Wellenzahl k gehört zu einer größeren Wellenlänge λ.',
    ],
    explanation:
      'Die Phase ω·t − k·x ist konstant, wenn x = (ω/k)·t + const gilt: Ein Wellenberg wandert mit c = ω/k nach rechts. An festem x ist y(t) eine reine Sinusschwingung mit ω. Die Teilchen selbst bleiben bei einer Welle im Mittel an ihrem Platz. Wegen k = 2π/λ gehört ein großes k zu einer kleinen Wellenlänge.',
    fachwissen: FW_TY.phasenlage,
  }),
  cause({
    key: 'ty-aenderung-wirkung',
    q: 'Eine Welle y(x, t) = ŷ·sin(2π·(t/T − x/λ)) läuft nach rechts. Eine Größe wird verändert, die anderen bleiben gleich. Ordne jeder Änderung die Wirkung zu.',
    pairs: [
      ['Die Periodendauer T wird verdoppelt.', 'Die Phasengeschwindigkeit halbiert sich.'],
      ['Die Wellenlänge λ wird verdoppelt.', 'Die Phasengeschwindigkeit verdoppelt sich.'],
      [
        'Die Amplitude ŷ wird verdoppelt.',
        'Die Phasengeschwindigkeit bleibt gleich, die größte Teilchengeschwindigkeit verdoppelt sich.',
      ],
      ['Das Vorzeichen vor x/λ im Sinus wird umgekehrt.', 'Die Welle läuft in die entgegengesetzte Richtung.'],
    ],
    extra: 'Die Welle wird zur Longitudinalwelle.',
    leftTitle: 'Änderung',
    rightTitle: 'Wirkung',
    explanation:
      'Die Phasengeschwindigkeit ist c = λ/T: Verdoppeln von T halbiert, Verdoppeln von λ verdoppelt sie. Die Amplitude geht nur in die Teilchengeschwindigkeit ŷ·ω ein, nicht in c. Mit + statt − im Argument ist die Phase bei x = −c·t + const konstant, die Welle läuft nach links. Die Wellenart ändert sich durch keine dieser Größen.',
    fachwissen: FW_TY.wellenfunktion,
  }),
)

// ─── 2) ph-j12lk-lb2-cf: c = λ·f, Dispersion, Doppler-Effekt ─────────────────

const FW_CF = {
  grund: fw(
    'Für jede periodische Welle gilt c = λ·f. Beim Übergang in ein anderes Medium bleibt die Frequenz erhalten, Ausbreitungsgeschwindigkeit und Wellenlänge ändern sich.',
  ),
  dopplerQuelle: fw(
    'Bewegt sich eine Schallquelle mit der Geschwindigkeit v_S auf einen ruhenden Beobachter zu, nimmt dieser die Frequenz f′ = f/(1 − v_S/c) wahr, bei Entfernung f′ = f/(1 + v_S/c). Dabei ist c die Schallgeschwindigkeit im ruhenden Medium.',
  ),
  dopplerEmpfaenger: fw(
    'Bewegt sich ein Beobachter mit der Geschwindigkeit v_E auf eine ruhende Quelle zu, gilt f′ = f·(1 + v_E/c), bei Entfernung f′ = f·(1 − v_E/c). Dabei ist c die Schallgeschwindigkeit im ruhenden Medium.',
  ),
  radar: fw(
    'Wird eine Welle an einem bewegten Gegenstand reflektiert, tritt der Doppler-Effekt zweimal auf: beim Empfang durch den Gegenstand und bei der Aussendung der reflektierten Welle. Für v ≪ c gilt dann näherungsweise Δf = 2·f·v/c.',
  ),
  dopplerAllgemein: fw(
    'Beim Doppler-Effekt kommt es darauf an, ob sich Quelle oder Beobachter relativ zum Medium bewegen. Die Ausbreitungsgeschwindigkeit einer Welle im Medium wird nur vom Medium bestimmt, nicht von der Bewegung der Quelle.',
  ),
  seil: fw(
    'Die Geschwindigkeit einer Querwelle auf einem gespannten Seil ist c = √(F/μ) mit der Spannkraft F und der Masse pro Länge μ. Die Spannkraft misst man mit einem Kraftmesser.',
  ),
  dispersion: fw(
    'Hängt die Phasengeschwindigkeit einer Welle von ihrer Frequenz ab, spricht man von Dispersion. Ein Wellenpaket aus mehreren Frequenzen wird dann beim Durchlaufen des Mediums auseinandergezogen.',
  ),
  brechung: fw(
    'Für die Richtung einer Welle beim Übergang in ein anderes Medium gilt sin α₁ / sin α₂ = c₁ / c₂, wobei α₁ und α₂ jeweils vom Lot aus gemessen werden und c₁, c₂ die Ausbreitungsgeschwindigkeiten in beiden Medien sind. Die Frequenz der Welle ändert sich beim Übergang nicht.',
  ),
  laufzeit: fw(
    'Die Laufzeit einer Welle über die Strecke s ist t = s/c mit der Phasengeschwindigkeit c. Ein Lichtimpuls enthält Anteile aus einem schmalen Bereich von Frequenzen.',
  ),
  formel: fw(
    'Für jede periodische Welle gilt c = λ·f mit der Ausbreitungsgeschwindigkeit c, der Wellenlänge λ und der Frequenz f. Die Frequenz legt der Erreger fest.',
  ),
  frequenzbezug: fw(
    'Die vom Empfänger gemessene Frequenz ist die Zahl der pro Sekunde eintreffenden Wellenberge. Für Schall ist die Luft das Medium, in dem sich die Wellen mit der Geschwindigkeit c ausbreiten; Quelle und Empfänger können sich relativ zur Luft bewegen.',
  ),
  wasserwelle: fw(
    'Die Laufzeit einer Welle über die Strecke s ist t = s/c. Die Frequenz einer Welle legt der Erreger fest, die Rückstellkraft der Wasseroberfläche ist die Schwerkraft.',
  ),
  dispersionMulti: fw(
    'Weißes Licht besteht aus Anteilen verschiedener Frequenz und Wellenlänge. Die Phasengeschwindigkeit in einem Stoff gibt man über die Brechzahl n = c₀/c an.',
  ),
  medien: fw(
    'Die Ausbreitungsgeschwindigkeit einer Welle hängt vom Medium und von der Wellenart ab. Sie wird von den Rückstellkräften und der Dichte des Mediums bestimmt.',
  ),
} as const

const cf: Topic['generate'] = mixedVariants(
  val({
    key: 'cf-ultraschall-gewebe',
    q: 'Ein medizinisches Ultraschallgerät arbeitet mit der Frequenz 5,0 MHz. Die Schallgeschwindigkeit in Weichteilgewebe beträgt etwa 1 540 m/s. Berechne die Wellenlänge des Ultraschalls im Gewebe. Gib das Ergebnis in mm an.',
    value: 0.308,
    unit: 'mm',
    eps: 0.005,
    explanation:
      'Aus c = λ·f folgt λ = c/f = 1 540 m/s : 5,0·10⁶ Hz = 3,08·10⁻⁴ m = 0,308 mm. In Luft wäre die Wellenlänge bei derselben Frequenz mit 340 m/s nur 0,068 mm; die Frequenz bleibt beim Eintritt in den Körper gleich, die Wellenlänge wächst mit der Geschwindigkeit.',
    fachwissen: FW_CF.grund,
  }),
  val({
    key: 'cf-doppler-zug',
    q: 'Ein Zug fährt mit 25 m/s (90 km/h) an einem Bahnsteig vorbei und lässt dabei dauernd sein Signalhorn mit der Frequenz 320 Hz ertönen. Eine Person am Bahnsteig hört den Ton. Die Schallgeschwindigkeit beträgt 340 m/s. Um wie viel Hz fällt der gehörte Ton ab, wenn der Zug vom Annähern ins Entfernen übergeht? Gib das Ergebnis in Hz an.',
    value: 47.3,
    unit: 'Hz',
    eps: 0.2,
    explanation:
      'Bei der Annäherung hört man f₁ = 320 Hz/(1 − 25/340) = 320 Hz/0,9265 ≈ 345,4 Hz, beim Entfernen f₂ = 320 Hz/(1 + 25/340) = 320 Hz/1,0735 ≈ 298,1 Hz. Der Unterschied beträgt 345,4 Hz − 298,1 Hz ≈ 47,3 Hz. Die grobe Näherung 2·f·v/c ≈ 47,1 Hz liegt nahe daran, weil der Zug viel langsamer ist als der Schall; die Formel muss aber für Annäherung und Entfernung einzeln angewendet werden.',
    fachwissen: FW_CF.dopplerQuelle,
  }),
  val({
    key: 'cf-doppler-taucher',
    q: 'Eine ruhende Unterwasser-Schallquelle sendet einen Ton der Frequenz 12,0 kHz aus. Ein Taucher schwimmt mit 2,0 m/s direkt auf die Quelle zu. Die Schallgeschwindigkeit im Wasser beträgt 1 480 m/s. Um wie viel Hz höher als 12,0 kHz nimmt der Taucher den Ton wahr? Gib das Ergebnis in Hz an.',
    value: 16.2,
    unit: 'Hz',
    eps: 0.2,
    explanation:
      'Für den bewegten Empfänger gilt f′ = f·(1 + v_E/c) = 12 000 Hz · (1 + 2,0/1 480) ≈ 12 016,2 Hz. Die Erhöhung beträgt also Δf = f·v_E/c = 12 000 Hz · 2,0/1 480 ≈ 16,2 Hz. Die Wellenlänge im Wasser ändert sich nicht, der Taucher trifft nur häufiger auf Wellenberge.',
    fachwissen: FW_CF.dopplerEmpfaenger,
  }),
  val({
    key: 'cf-radar-geschwindigkeit',
    q: 'Ein Radargerät der Polizei sendet Mikrowellen mit der Frequenz 24,125 GHz auf ein heranfahrendes Auto. Die reflektierte Welle hat gegenüber der gesendeten eine um 3,0 kHz höhere Frequenz. Berechne die Geschwindigkeit des Autos. Rechne mit c = 3,00·10⁸ m/s und gib das Ergebnis in km/h an.',
    value: 67.2,
    unit: 'km/h',
    eps: 0.4,
    explanation:
      'Aus Δf = 2·f·v/c folgt v = Δf·c/(2·f) = 3 000 Hz · 3,00·10⁸ m/s / (2 · 24,125·10⁹ Hz) ≈ 18,65 m/s. Mal 3,6 ergibt das etwa 67,2 km/h. Der Faktor 2 entsteht, weil das Auto die Welle zuerst als bewegter Empfänger aufnimmt und sie dann als bewegte Quelle zurücksendet.',
    fachwissen: FW_CF.radar,
  }),
  (): Task =>
    withFw(
      meterReadTask({
        question:
          'Eine Querwelle läuft auf einem gespannten Seil mit der Masse pro Länge 0,0125 kg/m. Das Seil wird über einen Kraftmesser gespannt. Stelle den Kraftmesser auf die Spannkraft ein, bei der sich die Welle mit 20 m/s ausbreitet.',
        instrument: 'kraftmesser',
        mode: 'set',
        min: 0,
        max: 10,
        majorStep: 2,
        minorStep: 0.5,
        unit: 'N',
        value: 5,
        range: 'Messbereich 0 … 10 N',
        solution: '5 N',
        explanation:
          'Aus c = √(F/μ) folgt F = μ·c² = 0,0125 kg/m · (20 m/s)² = 5 N. Bei 2,5 N läge die Geschwindigkeit nur bei etwa 14 m/s: Sie wächst mit der Wurzel der Spannkraft, nicht proportional.',
        dedupeKey: `${KEY}cf-kraftmesser-spannkraft`,
      }),
      FW_CF.seil,
    ),
  numline({
    key: 'cf-geschwindigkeit-achse',
    q: 'Ordne vier Ausbreitungsgeschwindigkeiten auf der Achse (in m/s) zu: Schall in Luft, Schall in Wasser, in Stahl die Transversalwelle (T) und in Stahl die Longitudinalwelle (L). Gerundet auf etwa 250 m/s genau.',
    min: 0,
    max: 6000,
    step: 1000,
    snap: 10,
    tolerance: 250,
    items: [
      { id: 'a', label: 'Luft', value: 340 },
      { id: 'b', label: 'Wasser', value: 1500 },
      { id: 'c', label: 'Stahl T', value: 3200 },
      { id: 'd', label: 'Stahl L', value: 5900 },
    ],
    explanation:
      'Schall in Luft läuft mit etwa 340 m/s, in Wasser mit etwa 1 500 m/s. In Stahl ist die Rückstellkraft gegen Zusammendrücken sehr groß: Longitudinalwellen laufen mit etwa 5 900 m/s. Transversalwellen (Scherwellen) sind in Festkörpern langsamer, in Stahl mit etwa 3 200 m/s.',
    fachwissen: FW_CF.medien,
  }),
  mc({
    key: 'cf-glasfaser-impuls',
    q: 'Ein kurzer Lichtimpuls aus einem schmalen Wellenlängenbereich wird in eine 50 km lange Glasfaser eingekoppelt. Am Ende der Faser ist der Impuls zeitlich deutlich länger als am Anfang. Was ist die wichtigste Ursache?',
    correct: 'Anteile verschiedener Wellenlänge laufen im Glas verschieden schnell und kommen zu verschiedenen Zeiten an.',
    wrong: [
      'Die Frequenz der einzelnen Anteile nimmt beim Durchlaufen der Faser ab, daher dehnt sich der Impuls.',
      'Der Impuls verliert durch Absorption Energie und wird dabei zeitlich in die Länge gezogen.',
      'Durch Totalreflexion an der Faserwand wird der Impuls an seinen Enden abgeschnitten und gedehnt.',
    ],
    explanation:
      'Die Brechzahl des Glases und damit die Phasengeschwindigkeit hängen von der Wellenlänge ab (Dispersion). Über 50 km summieren sich kleine Laufzeitunterschiede zu einer merklichen Verbreiterung des Impulses. Die Frequenz der Anteile ändert sich im Glas nicht, und Absorption schwächt den Impuls, dehnt ihn aber nicht.',
    fachwissen: FW_CF.laufzeit,
  }),
  mc({
    key: 'cf-tiefwasser-duenung',
    q: 'Ein weit entfernter Sturm erzeugt Wasserwellen unterschiedlicher Wellenlänge. Die langwellige Dünung erreicht die Küste Tage vor den kurzen Wellen. Welche Eigenschaft der Wasserwellen erklärt das?',
    correct: 'Die Ausbreitungsgeschwindigkeit hängt von der Wellenlänge ab: Lange Wellen laufen schneller.',
    wrong: [
      'Lange Wellen haben eine höhere Frequenz und kommen deshalb früher an.',
      'Alle Wellenlängen laufen gleich schnell, die langen werden vom Sturm nur früher erzeugt.',
      'Lange Wellen haben größere Amplituden, daher laufen sie bei jeder Wellenlänge schneller.',
    ],
    explanation:
      'Wasserwellen in tiefem Wasser zeigen starke Dispersion: Näherungsweise gilt c = √(g·λ/2π). Eine Dünung mit λ = 100 m läuft mit etwa 12,5 m/s, eine Welle mit λ = 1 m nur mit etwa 1,25 m/s. Deshalb sortiert sich das Wellengemisch auf dem Weg nach Wellenlängen.',
    fachwissen: FW_CF.wasserwelle,
  }),
  mc({
    key: 'cf-doppler-wellenlaenge',
    q: 'Eine Schallquelle sendet einen Ton der Frequenz 500 Hz aus und bewegt sich mit der Geschwindigkeit 0,20·c (c ist die Schallgeschwindigkeit) auf einen ruhenden Beobachter zu. Welche Aussage über die Schallwellen zwischen Quelle und Beobachter ist richtig?',
    correct: 'Die Wellenlänge ist 20 % kürzer als bei ruhender Quelle, die Ausbreitungsgeschwindigkeit bleibt c.',
    wrong: [
      'Die Wellenlänge bleibt gleich, aber die Ausbreitungsgeschwindigkeit wächst um 20 %.',
      'Die Wellenlänge ist 20 % kürzer und die Ausbreitungsgeschwindigkeit ist 20 % größer.',
      'Die Wellenlänge ist 25 % kürzer, weil die gehörte Frequenz um 25 % steigt.',
    ],
    explanation:
      'Zwischen zwei Aussendungen legt die Quelle ein Stück 0,20·c·T zurück, die Wellenberge liegen dadurch enger: λ′ = c·T − 0,20·c·T = 0,80·λ. Die Ausbreitungsgeschwindigkeit im Medium bleibt c. Die gehörte Frequenz ist f′ = c/λ′ = f/0,80 = 625 Hz, also 25 % höher; die Wellenlänge ist aber nur 20 % kürzer.',
    fachwissen: FW_CF.dopplerQuelle,
  }),
  mc({
    key: 'cf-schall-grenzwinkel',
    q: 'Eine Schallwelle trifft aus Luft (c = 340 m/s) schräg auf eine ruhige Wasseroberfläche (c = 1 480 m/s). Was gilt, wenn der Einfallswinkel zum Lot größer und größer wird?',
    correct: 'Ab einem Einfallswinkel von etwa 13° dringt kein Schall mehr ins Wasser ein, er wird vollständig reflektiert.',
    wrong: [
      'Ab einem Einfallswinkel von etwa 77° dringt kein Schall mehr ins Wasser ein, er wird vollständig reflektiert.',
      'Der Schall wird zum Lot hin gebrochen und dringt bei jedem Einfallswinkel ins Wasser ein.',
      'Der Schall dringt bei jedem Winkel ein, nur seine Frequenz ist im Wasser größer.',
    ],
    explanation:
      'Mit sin α₁/sin α₂ = c₁/c₂ folgt sin α₂ = sin α₁ · 1 480/340 = 4,35·sin α₁. Für sin α₁ > 340/1 480 = 0,23, also α₁ > 13,3°, wäre sin α₂ größer als 1: Es gibt keine gebrochene Welle mehr (Totalreflexion). Weil die Welle ins Medium mit größerer Geschwindigkeit eintritt, wird sie vom Lot weg gebrochen.',
    fachwissen: FW_CF.brechung,
  }),
  multi({
    key: 'cf-dispersion-aussagen',
    q: 'Welche Aussagen zur Dispersion treffen zu?',
    correct: [
      'Bei Dispersion hängt die Phasengeschwindigkeit der Welle von ihrer Frequenz ab.',
      'Ein Wellenpaket aus mehreren Frequenzen wird in einem Medium mit Dispersion im Lauf der Zeit breiter.',
      'Bei Schall in Luft ist die Dispersion so schwach, dass ein Orchester auch aus der Ferne unverzerrt klingt.',
    ],
    wrong: [
      'Im Vakuum breiten sich Lichtwellen verschiedener Farbe verschieden schnell aus.',
      'Dispersion bedeutet, dass sich die Frequenz einer Welle beim Medienwechsel ändert.',
    ],
    explanation:
      'Dispersion ist die Frequenzabhängigkeit der Phasengeschwindigkeit. Bei Licht in Glas macht sie sich als Farbzerlegung bemerkbar, und ein Wellenpaket läuft auseinander, weil seine Anteile verschieden schnell sind. Würden hohe und tiefe Töne in Luft merklich verschieden schnell laufen, käme Musik aus großer Entfernung verzerrt an. Im Vakuum gibt es für Licht keine Dispersion, und die Frequenz ändert sich beim Medienwechsel nie.',
    fachwissen: FW_CF.dispersionMulti,
  }),
  multi({
    key: 'cf-aussagen-c-lambda-f',
    q: 'Welche Aussagen zum Zusammenhang c = λ·f treffen zu?',
    correct: [
      'Beim Übergang in ein anderes Medium bleibt die Frequenz gleich, die Wellenlänge ändert sich.',
      'Schall in Luft läuft bei höherer Temperatur schneller; bei gleicher Frequenz ist die Wellenlänge dann größer.',
      'Elektromagnetische Wellen verschiedener Frequenz haben im Vakuum dieselbe Ausbreitungsgeschwindigkeit.',
    ],
    wrong: [
      'In einem Medium verdoppelt sich die Ausbreitungsgeschwindigkeit, wenn man die Frequenz verdoppelt.',
      'Die Ausbreitungsgeschwindigkeit einer Seilwelle wächst, wenn man sie mit größerer Amplitude anregt.',
    ],
    explanation:
      'Die Frequenz wird vom Erreger festgelegt und bleibt beim Medienwechsel erhalten; c ist eine Eigenschaft des Mediums, also ändert sich λ = c/f. Bei höherer Temperatur ist c in Luft größer. Im Vakuum haben alle elektromagnetischen Wellen die Geschwindigkeit c₀. Verdoppelt man f, halbiert sich bei festem c die Wellenlänge; die Amplitude beeinflusst c bei kleinen Auslenkungen nicht.',
    fachwissen: FW_CF.formel,
  }),
  cause({
    key: 'cf-doppler-situation',
    q: 'Beim Doppler-Effekt hängt die Beobachtung von der Bewegung ab. Ordne jeder Situation die richtige Beschreibung zu.',
    pairs: [
      [
        'Ein Beobachter bewegt sich auf eine ruhende Schallquelle zu.',
        'Die Wellenlänge bleibt gleich, er trifft häufiger auf Wellenberge.',
      ],
      [
        'Ein Beobachter bewegt sich von einer ruhenden Schallquelle weg.',
        'Die Wellenlänge bleibt gleich, er trifft seltener auf Wellenberge und hört einen tieferen Ton.',
      ],
      [
        'Eine Quelle bewegt sich schneller als die Schallgeschwindigkeit.',
        'Die Wellenfronten bilden einen Machschen Kegel, die einfache Formel gilt nicht mehr.',
      ],
      [
        'Quelle und Beobachter ruhen, aber Wind weht von der Quelle zum Beobachter.',
        'Die Wellen werden mitgetragen, die gehörte Frequenz stimmt mit der Quellenfrequenz überein.',
      ],
    ],
    extra: 'Die Wellenlänge bleibt gleich, die Frequenz der Quelle selbst ändert sich.',
    leftTitle: 'Situation',
    rightTitle: 'Beschreibung',
    explanation:
      'Bei bewegtem Beobachter und ruhender Quelle ist das Wellenmuster unverändert, der Beobachter durchläuft es nur schneller oder langsamer. Bei Überschallgeschwindigkeit überholt die Quelle ihre Wellen; sie laufen in einem Kegel zusammen. Trägt der Wind die Wellen mit, kommen sie am ruhenden Beobachter genauso oft an, wie die Quelle sie aussendet. Die Frequenz, die die Quelle selbst erzeugt, ändert sich in keinem Fall.',
    fachwissen: FW_CF.frequenzbezug,
  }),
  multi({
    key: 'cf-doppler-aussagen',
    q: 'Welche Aussagen zum Doppler-Effekt bei Schall in Luft treffen zu?',
    correct: [
      'Entfernt sich ein Beobachter von einer ruhenden Quelle, hört er eine tiefere Frequenz als die ausgesendete.',
      'Bewegen sich Quelle und Beobachter gleich schnell in dieselbe Richtung durch ruhende Luft, hört der Beobachter die Quellenfrequenz.',
      'Die Ausbreitungsgeschwindigkeit des Schalls in der Luft hängt nicht davon ab, wie schnell sich die Quelle bewegt.',
    ],
    wrong: [
      'Die Frequenzverschiebung hängt nur von der Relativgeschwindigkeit ab, nicht davon, ob sich Quelle oder Beobachter bewegt.',
      'Bei bewegter Quelle ändert sich die Ausbreitungsgeschwindigkeit des Schalls in der Luft um die Quellengeschwindigkeit.',
    ],
    explanation:
      'Der Beobachter, der sich entfernt, trifft seltener auf Wellenberge. Bewegen sich beide gleich schnell hintereinander her, gleichen sich die beiden Verschiebungen aus: f′ = f·(c − v)/(c − v). Die Schallgeschwindigkeit legt das Medium fest. Anders als bei Licht hängt die Verschiebung bei Schall davon ab, ob sich Quelle oder Beobachter relativ zur Luft bewegt; die Relativgeschwindigkeit allein genügt nicht.',
    fachwissen: FW_CF.frequenzbezug,
  }),
)

// ─── 3) ph-j12lk-lb2-interferenz: Zweiquelleninterferenz, dünne Schichten ─────

const FW_IF = {
  grund: fw(
    'Zwei Wellen gleicher Frequenz mit konstanter Phasendifferenz interferieren. Bei gleichphasigen Quellen verstärken sie sich an Orten mit dem Gangunterschied Δs = k·λ (k = 0, ±1, ±2, …) und löschen sich bei Δs = (k + ½)·λ aus. Der Gangunterschied ist die Differenz r₁ − r₂ der Weglängen zu den beiden Quellen.',
  ),
  zahl: fw(
    'Der Betrag des Gangunterschieds |r₁ − r₂| kann nie größer sein als der Abstand d der beiden Quellen (Dreiecksungleichung). Bei gleichphasigen Quellen liegen Maxima bei Δs = k·λ, Minima bei Δs = (k + ½)·λ.',
  ),
  fern: fw(
    'Zwei gleichphasige Quellen im Abstand d erzeugen in großer Entfernung Maxima in den Richtungen mit d·sin α = k·λ, wobei der Winkel α von der Mittelsenkrechten aus gemessen wird. Minima liegen bei d·sin α = (k + ½)·λ.',
  ),
  schicht: fw(
    'Fällt Licht senkrecht auf eine dünne Schicht der Dicke d und der Brechzahl n, interferieren die an Vorder- und Rückseite reflektierten Teilwellen mit dem Gangunterschied 2·n·d. Bei Reflexion an einem Medium mit größerer Brechzahl tritt ein Phasensprung von π auf (zusätzlich λ/2), bei Reflexion an einem Medium mit kleinerer Brechzahl nicht. Verstärkung herrscht bei einem effektiven Gangunterschied von ganzzahligen Vielfachen von λ, Auslöschung bei halbzahligen; λ ist die Vakuumwellenlänge.',
  ),
  amplitude: fw(
    'Überlagern sich zwei Schwingungen gleicher Amplitude ŷ mit der Phasendifferenz Δφ, hat die resultierende Schwingung die Amplitude 2ŷ·|cos(Δφ/2)|. Die Intensität ist dem Quadrat der Amplitude proportional, die Phasendifferenz folgt aus dem Gangunterschied durch Δφ = 2π·Δs/λ.',
  ),
  impuls: fw(
    'Treffen zwei Wellenimpulse aufeinander, addieren sich ihre Auslenkungen an jedem Ort (Superpositionsprinzip). Nach dem Zusammentreffen laufen beide unverändert weiter. Man konstruiert die Form des Seils, indem man an jeder Stelle die Auslenkungen beider Impulse zusammenzählt.',
  ),
  hyperbel: fw(
    'Zwei gleichphasige Punktquellen erzeugen ein Maximum k-ter Ordnung an jedem Ort, an dem beide Wellen mit einem Phasenunterschied von k·2π eintreffen. Die Phase einer Welle am Ort hängt vom zurückgelegten Weg ab.',
  ),
  kohaerenz: fw(
    'Zwei Wellen sind kohärent, wenn sie gleiche Frequenz haben und ihre Phasenbeziehung zueinander zeitlich unverändert bleibt. Zwei Wellen können nur dann ein ortsfestes Interferenzbild erzeugen, wenn sie sich am Beobachtungsort überlagern.',
  ),
  gegenschall: fw(
    'Die Phasendifferenz zweier Wellen am selben Ort folgt aus ihrem Gangunterschied Δs über Δφ = 2π·Δs/λ. Die Wellenlänge folgt aus λ = c/f mit der Schallgeschwindigkeit c.',
  ),
  funk: fw(
    'Die Phasendifferenz zweier Teilwellen setzt sich aus dem Anteil 2π·Δs/λ des Gangunterschieds und aus Phasensprüngen bei Reflexionen zusammen; bei Reflexion einer elektromagnetischen Welle an einer leitenden Wand (festes Ende) tritt ein Phasensprung von π auf. Die resultierende Amplitude ist 2ŷ·|cos(Δφ/2)|.',
  ),
  phasensprung: fw(
    'Bei Reflexion an einem Medium mit größerer Brechzahl tritt ein Phasensprung von π auf, bei Reflexion an einem Medium mit kleinerer Brechzahl nicht. Der Weg in einer Schicht der Dicke d mit der Brechzahl n liefert bei senkrechtem Einfall den Gangunterschied 2·n·d.',
  ),
  dicke: fw(
    'Eine Schicht verstärkt die Wellenlängen, für die 2·n·d (bei einem Phasensprung zusätzlich λ/2) ein ganzzahliges Vielfaches von λ ist. Weißes Licht enthält alle sichtbaren Wellenlängen zwischen etwa 400 nm und 700 nm.',
  ),
  farben: fw(
    'Weißes Licht enthält viele Wellenlängen. Im reflektierten Licht einer dünnen Schicht überlagern sich die an Vorder- und Rückseite reflektierten Teilwellen; ihr Gangunterschied hängt von Schichtdicke, Brechzahl und Einfallswinkel ab.',
  ),
} as const

const interferenz: Topic['generate'] = mixedVariants(
  val({
    key: 'if-anzahl-maxima',
    q: 'Zwei Erreger im Abstand 8,4 cm schwingen in einer Wellenwanne gleichphasig und erzeugen Kreiswellen der Wellenlänge 2,4 cm. Wie viele Maximumlinien (Orte dauernd maximaler Verstärkung, einschließlich der Mittelsenkrechten) gibt es insgesamt?',
    value: 7,
    unit: '',
    explanation:
      'Maxima liegen bei Δs = k·λ, und es gilt |Δs| ≤ d = 8,4 cm = 3,5·λ. Also kommen k = −3, −2, −1, 0, 1, 2, 3 in Frage: Das sind 7 Maximumlinien, davon eine (k = 0) als Mittelsenkrechte. Die Werte ±3,5·λ wären Minima und gehören zu Linien entlang der Verbindungsachse außerhalb der Erreger.',
    fachwissen: FW_IF.zahl,
  }),
  val({
    key: 'if-funk-reflexion',
    q: 'Ein Sender strahlt mit der Frequenz 60 MHz (c = 3,00·10⁸ m/s). Ein Empfänger erhält das Signal direkt über 800,0 m und zusätzlich nach Reflexion an einer leitenden Hallenwand über 801,0 m. Beide Teilwellen haben am Empfänger die gleiche Amplitude ŷ. Wie groß ist die Amplitude des Summensignals? Gib den Faktor vor ŷ an.',
    value: 1.18,
    unit: '',
    eps: 0.02,
    explanation:
      'Die Wellenlänge beträgt λ = 3,00·10⁸ m/s : 60·10⁶ Hz = 5,0 m. Der Gangunterschied von 1,0 m ergibt Δφ = 2π · 1,0/5,0 = 0,4π (72°). Dazu kommt der Phasensprung π bei der Reflexion an der leitenden Wand, insgesamt also 1,4π (252°). Die Amplitude ist 2ŷ·|cos(126°)| = 2ŷ · 0,588 ≈ 1,18ŷ. Ohne den Phasensprung würde man fälschlich 2ŷ·cos 36° ≈ 1,62ŷ erhalten.',
    fachwissen: FW_IF.funk,
  }),
  val({
    key: 'if-entspiegelung-schichtdicke',
    q: 'Ein Brillenglas (n = 1,52) ist mit einer dünnen Schicht aus Magnesiumfluorid (n = 1,38) entspiegelt. Bei senkrechtem Lichteinfall soll im reflektierten Licht die Wellenlänge 550 nm (im Vakuum) ausgelöscht werden. Berechne die kleinste dafür nötige Schichtdicke. Gib das Ergebnis in nm an.',
    value: 99.6,
    unit: 'nm',
    eps: 0.5,
    explanation:
      'Luft → Schicht und Schicht → Glas sind beide Reflexionen am Medium mit größerer Brechzahl, beide Teilwellen erfahren also den Phasensprung π; er hebt sich auf. Auslöschung verlangt dann 2·n·d = λ/2, kleinstes d = λ/(4·n) = 550 nm : (4 · 1,38) ≈ 99,6 nm. Das ist ein Viertel der Wellenlänge in der Schicht (550 nm/1,38 ≈ 399 nm).',
    fachwissen: FW_IF.schicht,
  }),
  val({
    key: 'if-oelfilm-wellenlaenge',
    q: 'Ein Ölfilm (n = 1,47) schwimmt auf einer Pfütze (Wasser, n = 1,33). Er wird senkrecht von oben beleuchtet und ist an einer Stelle 320 nm dick. Für welche Wellenlänge im sichtbaren Bereich (400 nm bis 700 nm) ist das reflektierte Licht dort maximal verstärkt? Gib das Ergebnis in nm an.',
    value: 627,
    unit: 'nm',
    eps: 3,
    explanation:
      'An der Vorderseite (Luft → Öl) tritt ein Phasensprung π auf, an der Rückseite (Öl → Wasser, kleinere Brechzahl) nicht. Verstärkung verlangt 2·n·d + λ/2 = k·λ, also λ = 2·n·d/(k − ½) = 940,8 nm/(k − ½). Für k = 1 ergibt das 1 882 nm (infrarot), für k = 2 etwa 627 nm (orangerot), für k = 3 etwa 376 nm (ultraviolett). Nur 627 nm liegt im sichtbaren Bereich.',
    fachwissen: FW_IF.schicht,
  }),
  (): Task =>
    withFw(
      angleProtractorTask({
        question:
          'Zwei gleichphasig schwingende Erreger im Abstand d = 6,0 cm erzeugen in einer Wellenwanne Wasserwellen der Wellenlänge 1,5 cm. Die Abbildung zeigt die Mittelsenkrechte als ersten Schenkel. Stelle den zweiten Schenkel auf die Richtung des Maximums 2. Ordnung ein (weit entfernt von den Erregern).',
        mode: 'draw',
        angle: 30,
        tolerance: 1.5,
        solution: '30°',
        explanation:
          'Für das Maximum 2. Ordnung gilt d·sin α = 2·λ. Es folgt sin α = 2 · 1,5 cm / 6,0 cm = 0,50, also α = 30°. Das Maximum 1. Ordnung läge bei sin α = 0,25, also bei etwa 14,5°.',
        dedupeKey: `${KEY}if-wellenwanne-winkel`,
      }),
      FW_IF.fern,
    ),
  bars({
    key: 'if-balken-intensitaet',
    q: 'Zwei Wellen gleicher Amplitude, jede mit der Intensität I₁, überlagern sich an einem Ort mit der Phasendifferenz Δφ. Zeichne ein Säulendiagramm der resultierenden Intensität (in Einheiten von I₁) für Δφ = 0°, 60°, 90°, 120° und 180°.',
    categories: ['Δφ = 0°', '60°', '90°', '120°', '180°'],
    data: [4, 3, 2, 1, 0],
    yMax: 4,
    step: 1,
    yLabel: 'Intensität in I₁',
    explanation:
      'Die Amplitude ist 2ŷ·cos(Δφ/2), die Intensität also I = 4·I₁·cos²(Δφ/2). Das ergibt 4·I₁ bei 0°, 3·I₁ bei 60° (cos² 30° = 0,75), 2·I₁ bei 90°, 1·I₁ bei 120° (cos² 60° = 0,25) und 0 bei 180°. Im Mittel über alle Phasen ist die Intensität 2·I₁: Die Interferenz verteilt die Energie nur um.',
    fachwissen: FW_IF.amplitude,
  }),
  click({
    key: 'if-punkte-minima',
    q: 'Zwei Erreger S₁ und S₂ einer Wellenwanne schwingen gleichphasig (1 Kästchen = 1 cm), die Wellenlänge beträgt 4 cm. Markiere alle der fünf beschrifteten Punkte A bis E, an denen dauernd Auslöschung herrscht.',
    targets: [
      [0, 3],
      [4, 3],
    ],
    xMin: -3,
    xMax: 8,
    yMin: -4,
    yMax: 6,
    cellSize: 28,
    markers: [
      { x: 0, y: 0, label: 'S₁' },
      { x: 4, y: 0, label: 'S₂' },
      { x: 0, y: 3, label: 'A' },
      { x: 4, y: 3, label: 'B' },
      { x: 2, y: 5, label: 'C' },
      { x: 6, y: 0, label: 'D' },
      { x: 2, y: -2, label: 'E' },
    ],
    solution: 'A (0 | 3) und B (4 | 3)',
    explanation:
      'Bei A sind die Abstände 3 cm und 5 cm, der Gangunterschied beträgt 2 cm = λ/2: Minimum. Bei B ist es genauso mit vertauschten Abständen. C und E liegen auf der Mittelsenkrechten (Δs = 0, Maximum). Bei D sind die Abstände 6 cm und 2 cm, Δs = 4 cm = λ: wieder ein Maximum.',
    fachwissen: FW_IF.grund,
    instruction: 'Tippe die gesuchten Punkte an:',
  }),
  draw({
    key: 'if-impulse-ueberlagerung',
    q: 'Zwei dreieckige Wellenimpulse laufen auf einem Seil aufeinander zu, beide mit 1 Kästchen pro Sekunde. Der erste (Höhe +2 Kästchen) hat zur Zeit t = 0 seinen Fuß von x = 0 bis x = 4 mit der Spitze bei x = 2. Der zweite ist ein Tal (Tiefe −2 Kästchen) mit dem Fuß von x = 8 bis x = 12 und der Spitze bei x = 10. Zeichne die Form des Seils zur Zeit t = 3 s als Linienzug aus drei Strecken (waagerechte Achse: Ort x, senkrechte Achse: Auslenkung y, beide in Kästchen).',
    xMax: 12,
    yMin: -3,
    yMax: 3,
    cellSize: 30,
    segments: [
      [
        [3, 0],
        [5, 2],
      ],
      [
        [5, 2],
        [7, -2],
      ],
      [
        [7, -2],
        [9, 0],
      ],
    ],
    solution: 'Linienzug (3 | 0), (5 | 2), (7 | −2), (9 | 0)',
    explanation:
      'Nach 3 s liegt der Berg mit der Spitze bei x = 5 (Fuß 3 bis 7), das Tal mit der Spitze bei x = 7 (Fuß 5 bis 9). Zwischen x = 5 und x = 7 überlagern sich beide: Berg 7 − x, Tal −(x − 5), Summe 12 − 2x. Das ergibt bei x = 5 die Auslenkung +2, bei x = 6 null und bei x = 7 den Wert −2. Außerhalb dieses Bereichs ist nur ein Impuls vorhanden.',
    fachwissen: FW_IF.impuls,
    instruction: 'Zeichne die Strecken des Linienzugs mit dem Streckenwerkzeug:',
  }),
  mc({
    key: 'if-hyperbel-differenz',
    q: 'Zwei gleichphasig schwingende Punktquellen erzeugen in der Wellenwanne ein Interferenzbild. Die Orte maximaler Verstärkung k-ter Ordnung liegen auf Hyperbeln. Welche Größe ist längs einer solchen Linie konstant?',
    correct: 'Die Differenz r₁ − r₂ der Abstände zu den beiden Quellen.',
    wrong: [
      'Die Summe r₁ + r₂ der Abstände zu den beiden Quellen.',
      'Der Quotient r₁ : r₂ der Abstände zu den beiden Quellen.',
      'Der Abstand zur Verbindungslinie der beiden Quellen.',
    ],
    explanation:
      'Die Verstärkung k-ter Ordnung verlangt den festen Gangunterschied Δs = r₁ − r₂ = k·λ. Die Menge aller Punkte mit konstanter Abstandsdifferenz zu zwei festen Punkten ist eine Hyperbel; konstante Abstandssumme würde Ellipsen ergeben.',
    fachwissen: FW_IF.hyperbel,
  }),
  pairs({
    key: 'if-gangunterschied-phase',
    q: 'Zwei gleichphasig erregte Wellen gleicher Amplitude ŷ überlagern sich an verschiedenen Orten. Ordne jedem Gangunterschied die Phasendifferenz und die Wirkung zu.',
    pairs: [
      ['Gangunterschied Δs = 3·λ', 'Phasendifferenz 6π, Verstärkung (Maximum)'],
      ['Gangunterschied Δs = 3,5·λ', 'Phasendifferenz 7π, Auslöschung (Minimum)'],
      ['Gangunterschied Δs = λ/6', 'Phasendifferenz π/3, Amplitude √3·ŷ'],
      ['Gangunterschied Δs = λ/3', 'Phasendifferenz 2π/3, Amplitude ŷ'],
    ],
    extra: 'Phasendifferenz 3π, Amplitude 2·ŷ',
    explanation:
      'Aus Δφ = 2π·Δs/λ folgen 6π, 7π, π/3 und 2π/3. Die Amplitude ist 2ŷ·|cos(Δφ/2)|: bei 6π ist der Betrag 2ŷ, bei 7π null, bei π/3 gleich 2ŷ·cos 30° = √3·ŷ, bei 2π/3 gleich 2ŷ·cos 60° = ŷ. Bei 3π wäre die Amplitude null, nicht 2ŷ.',
    fachwissen: FW_IF.amplitude,
  }),
  multi({
    key: 'if-kohaerenz-aussagen',
    q: 'Welche Aussagen zur Kohärenz und zur Interferenz zweier Wellen treffen zu?',
    correct: [
      'Zwei Lautsprecher am selben Sinusgenerator senden kohärente Schallwellen aus.',
      'Für ein zeitlich stabiles Interferenzbild muss die Phasendifferenz der Wellen am Beobachtungsort konstant sein.',
      'Beim Doppelspalt sind die beiden Teilwellen kohärent, weil beide Spalte von derselben Lichtquelle beleuchtet werden.',
    ],
    wrong: [
      'Kohärente Wellen müssen immer gleiche Amplitude haben, sonst gibt es keine Interferenz.',
      'Zwei getrennte Glühlampen derselben Farbe erzeugen stabile Interferenzstreifen.',
    ],
    explanation:
      'Kohärenz bedeutet konstante Phasenbeziehung bei gleicher Frequenz; sie ist bei einem gemeinsamen Generator oder einer gemeinsamen Lichtquelle gegeben. Die Amplituden dürfen verschieden sein, dann ist nur der Kontrast kleiner. Zwei Glühlampen senden unabhängige, kurze Wellenzüge mit zufälligen Phasen, die Streifen verschmieren sofort.',
    fachwissen: FW_IF.kohaerenz,
  }),
  mc({
    key: 'if-schicht-vergleich',
    q: 'Zwei gleiche Glasplatten (n = 1,50) werden mit je einer Schicht der Dicke d = λ/(4·n_S) bedampft, Schicht A mit n_S = 1,30, Schicht B mit n_S = 2,10. Senkrecht einfallendes Licht der Wellenlänge λ wird reflektiert. Was gilt für die reflektierte Intensität bei dieser Wellenlänge?',
    correct: 'Bei Schicht A wird die Reflexion abgeschwächt, bei Schicht B wird sie verstärkt.',
    wrong: [
      'Bei beiden Schichten wird die Reflexion abgeschwächt, weil jeweils 2·n_S·d = λ/2 gilt.',
      'Bei beiden Schichten wird die Reflexion verstärkt, weil die Schichtdicke ein Viertel der Wellenlänge ist.',
      'Bei Schicht A wird die Reflexion verstärkt, bei Schicht B wird sie abgeschwächt.',
    ],
    explanation:
      'Der Weg hin und zurück in der Schicht ergibt 2·n_S·d = λ/2. Bei A (1 < 1,30 < 1,50) tritt an beiden Grenzflächen ein Phasensprung π auf, sie heben sich auf: Der Gangunterschied λ/2 löscht aus. Bei B (2,10 > 1,50) hat nur die Reflexion an der Vorderseite den Sprung, zusammen mit λ/2 Wegunterschied ergibt sich ein Gesamtunterschied von λ: Verstärkung.',
    fachwissen: FW_IF.phasensprung,
  }),
  mc({
    key: 'if-luftkeil-dunkel',
    q: 'Zwei Glasplatten liegen aufeinander und berühren sich an einer Kante, an der anderen Kante liegt ein dünnes Papier dazwischen (Luftkeil). Im reflektierten Licht sieht man parallele Streifen, und an der Berührungskante ist ein dunkler Streifen. Warum ist die Berührungskante dunkel?',
    correct: 'Nur die Reflexion an der oberen Fläche der unteren Platte hat einen Phasensprung π, der Gangunterschied ist dort null.',
    wrong: [
      'An der Berührungskante wird das Licht von beiden Platten vollständig absorbiert und nicht reflektiert.',
      'An der Berührungskante haben beide Reflexionen einen Phasensprung π, daher löschen sie sich aus.',
      'An der Berührungskante ist die Luftschicht dicker als die Wellenlänge, dadurch fällt die Reflexion weg.',
    ],
    explanation:
      'Die Reflexion an der Unterseite der oberen Platte (Glas → Luft) hat keinen Phasensprung, die Reflexion an der Oberseite der unteren Platte (Luft → Glas) hat einen von π. An der Berührungskante ist der Weg in der Luft null, es bleibt der Phasenunterschied π: Auslöschung. Die Streifen weiter innen entstehen, wo der Luftkeil λ/4, λ/2, … dick ist.',
    fachwissen: FW_IF.phasensprung,
  }),
  mc({
    key: 'if-dicke-schicht-weiss',
    q: 'Eine dünne Ölschicht schillert in Farben, eine 4 mm dicke Fensterscheibe zeigt im Reflexlicht aber keine Interferenzfarben. Wie erklärt man das?',
    correct: 'Bei der dicken Schicht sind sehr viele Wellenlängen zugleich verstärkt, die Farben mischen sich wieder zu Weiß.',
    wrong: [
      'Bei dicken Schichten gibt es keinen Phasensprung bei der Reflexion, deshalb entfällt die Interferenz.',
      'Eine Schicht schillert nur, wenn sie dünner als die Wellenlänge des Lichts ist, sonst ist sie zu dick.',
      'Das Glas der Scheibe absorbiert die farbigen Anteile des Lichts bereits beim Eindringen.',
    ],
    explanation:
      'Die Verstärkungsbedingung erfüllen bei dickeren Schichten viele Wellenlängen zugleich, ihre Verstärkungsstellen liegen im Spektrum dicht beieinander. Das Auge sieht dann die Mischung, also Weiß. Bei sehr dicken Scheiben kommt hinzu, dass die Wellenzüge des Lichts kürzer sind als der Gangunterschied und gar nicht mehr interferieren. Eine Schicht muss nicht dünner als λ sein, sondern nur wenige Wellenlängen dick.',
    fachwissen: FW_IF.dicke,
  }),
  cause({
    key: 'if-wirkung-aenderung',
    q: 'Zwei Erreger einer Wellenwanne erzeugen ein Interferenzbild mit Maximum- und Minimumlinien. Ordne jeder Änderung die Wirkung auf das Bild zu.',
    pairs: [
      [
        'Die Frequenz beider Erreger wird bei gleichem Abstand erhöht.',
        'Die Wellenlänge sinkt, die Maximumlinien liegen enger und es werden mehr.',
      ],
      [
        'Der Abstand der Erreger wird bei gleicher Frequenz verkleinert.',
        'Es gibt weniger Maximumlinien, die übrigen sind weiter gefächert.',
      ],
      [
        'Ein Erreger schwingt um eine halbe Periode verzögert.',
        'Maxima und Minima tauschen ihre Lagen, die Mittelsenkrechte wird Minimumlinie.',
      ],
      [
        'Einer der beiden Erreger wird abgeschaltet.',
        'Es bleibt ein gleichmäßiges Kreiswellenbild ohne ortsfeste Knotenlinien.',
      ],
    ],
    extra: 'Die Hyperbeln gehen in Ellipsen über.',
    leftTitle: 'Änderung',
    rightTitle: 'Wirkung',
    explanation:
      'Bei höherer Frequenz ist λ = c/f kleiner, bei gleichem d passen mehr Wellenlängen in den Abstand, es gibt mehr Linien. Ein kleinerer Abstand verringert die Zahl d/λ und fächert die Winkel auf. Eine halbe Periode Verzögerung ist ein zusätzlicher Gangunterschied λ/2 und vertauscht Maxima und Minima. Ohne zweiten Erreger fehlt die Überlagerung.',
    fachwissen: FW_IF.grund,
  }),
  mc({
    key: 'if-antischall-kopfhoerer',
    q: 'Kopfhörer mit aktiver Geräuschunterdrückung nehmen Umgebungslärm mit einem Mikrofon auf und senden über den Lautsprecher einen Gegenschall aus. Wie funktioniert das, und warum gelingt es bei tiefen Tönen besser als bei hohen?',
    correct: 'Der Gegenschall kommt gegenphasig am Ohr an und löscht den Lärm aus; bei großer Wellenlänge stört ein kleiner Wegfehler die Gegenphase kaum.',
    wrong: [
      'Der Gegenschall absorbiert die Schallenergie des Lärms; tiefe Töne enthalten weniger Energie und werden leichter geschluckt.',
      'Der Gegenschall hat die doppelte Frequenz des Lärms und überlagert ihn zu unhörbarem Ultraschall; das gelingt nur bei tiefen Tönen.',
      'Der Gegenschall wird phasengleich ausgesendet und verstärkt den Lärm so stark, dass das Gehör unempfindlicher wird.',
    ],
    explanation:
      'Bei Auslöschung muss der Gegenschall am Ohr genau gegenphasig sein (Δφ = π). Ein Wegfehler δ verursacht den Phasenfehler 2π·δ/λ; bei tiefen Tönen mit großem λ bleibt er klein, bei hohen Tönen führt derselbe Fehler schnell zu Verstärkung statt Auslöschung. Deshalb dämpfen solche Kopfhörer vor allem tiefes Brummen.',
    fachwissen: FW_IF.gegenschall,
  }),
  multi({
    key: 'if-oelfilm-farben',
    q: 'Ein Ölfilm auf einer Pfütze schillert im Licht einer weißen Lampe in Farben. Welche Aussagen dazu treffen zu?',
    correct: [
      'Die Farben entstehen, weil die Bedingung für Verstärkung für verschiedene Wellenlängen bei verschiedenen Schichtdicken erfüllt ist.',
      'Wo der Film sehr viel dünner als die Wellenlänge wird, erscheint er im Reflexlicht dunkel.',
      'Beim Wechsel der Blickrichtung ändern sich die Farben, weil sich der Gangunterschied ändert.',
    ],
    wrong: [
      'Die Farben entstehen, weil das Öl bestimmte Wellenlängen absorbiert.',
      'Eine dickere Stelle des Films erscheint immer heller als eine dünnere.',
    ],
    explanation:
      'Der Film wirkt als dünne Schicht; für jede Wellenlänge gibt es Dicken mit Verstärkung und mit Auslöschung. Bei verschwindender Dicke fällt der Gangunterschied weg, aber die Reflexion an der Vorderseite (Luft → Öl) hat einen Phasensprung π und die an der Rückseite (Öl → Wasser) keinen: Es herrscht Auslöschung, die Stelle ist dunkel. Schräg betrachtet ist der Weg in der Schicht länger, die Farben wandern. Die Helligkeit hängt periodisch von der Dicke ab.',
    fachwissen: FW_IF.farben,
  }),
)

// ─── 4) ph-j12lk-lb2-beugung: Huygens, Spalt, Hindernis, Auflösung ────────────

const FW_BG = {
  spalt: fw(
    'Beim Einzelspalt der Breite b liegen die Minima in den Richtungen mit b·sin α = m·λ (m = 1, 2, 3, …), der Winkel α wird von der Mittelachse aus gemessen. Für kleine Winkel gilt sin α ≈ tan α ≈ x/L mit dem Abstand x vom Zentrum auf einem Schirm im Abstand L.',
  ),
  spaltAllgemein: fw(
    'Minima eines Einzelspalts der Breite b liegen bei b·sin α = m·λ mit ganzzahligem m ≥ 1, der Winkel α wird von der Mittelachse aus gemessen. Beim Spalt wirken alle Punkte der Öffnung als Ausgangspunkte von Elementarwellen.',
  ),
  kreisMulti: fw(
    'Nach dem Rayleigh-Kriterium sind zwei Punktobjekte gerade noch getrennt wahrnehmbar, wenn das Maximum des Beugungsbildes des einen auf das erste Minimum des Beugungsbildes des anderen fällt. Das Beugungsbild einer kreisförmigen Öffnung hängt von Öffnungsdurchmesser und Wellenlänge ab.',
  ),
  frontMulti: fw(
    'Eine Wellenfront ist die Menge aller Punkte, die zu einer festen Zeit dieselbe Phase haben. Christiaan Huygens beschrieb die Ausbreitung von Wellen durch die Überlagerung von Elementarwellen.',
  ),
  aenderung: fw(
    'Beim Einzelspalt der Breite b liegen die Minima bei b·sin α = m·λ. Für kleine Winkel gilt sin α ≈ x/L mit dem Abstand x vom Zentrum auf einem Schirm im Abstand L.',
  ),
  doppelspaltB: fw(
    'Beim Doppelspalt mit dem Spaltmittenabstand d und der Spaltbreite b liegen die Interferenzmaxima bei d·sin α = k·λ. Die Helligkeit der Maxima wird vom Beugungsbild eines einzelnen Spalts der Breite b bestimmt, dessen Minima bei b·sin α = m·λ liegen.',
  ),
  kreis: fw(
    'Für eine kreisförmige Öffnung mit dem Durchmesser D liegt das erste Beugungsminimum bei sin α = 1,22·λ/D. Nach dem Rayleigh-Kriterium werden zwei punktförmige Objekte gerade noch getrennt wahrgenommen, wenn ihr Winkelabstand mindestens so groß ist wie dieser Winkel.',
  ),
  einhuellende: fw(
    'Beim Doppelspalt mit dem Spaltmittenabstand d und der Spaltbreite b liegen die Interferenzmaxima bei d·sin α = k·λ, ihre Helligkeit wird aber vom Beugungsbild der einzelnen Spalte bestimmt, dessen Minima bei b·sin α = m·λ liegen. Fällt ein Maximum auf ein Minimum des Einzelspalts, fehlt diese Ordnung.',
  ),
  huygens: fw(
    'Nach dem Huygensschen Prinzip ist jeder Punkt einer Wellenfront Ausgangspunkt einer Elementarwelle, die sich mit der Wellengeschwindigkeit c kreis- bzw. kugelförmig ausbreitet. Nach der Zeit t hat eine Elementarwelle den Radius c·t; die neue Wellenfront ist die Einhüllende aller Elementarwellen.',
  ),
  hindernis: fw(
    'Hinter einem Hindernis oder in einem Spalt überlagern sich die Elementarwellen der vorbeilaufenden Wellenfront. In den geometrischen Schattenraum gelangen Wellen nur, wenn Elementarwellen dorthin laufen und sich nicht auslöschen.',
  ),
  medium: fw(
    'Beim Eintritt in ein Medium mit der Brechzahl n = c₀/c bleibt die Frequenz einer Welle gleich, und es gilt c = λ·f. Für die Minima eines Einzelspalts gilt b·sin α = m·λ.',
  ),
} as const

const beugung: Topic['generate'] = mixedVariants(
  val({
    key: 'bg-tuer-schall',
    q: 'Ein Ton der Frequenz 1,0 kHz (Schallgeschwindigkeit 340 m/s) läuft als ebene Welle senkrecht auf eine 0,90 m breite Türöffnung zu. Unter welchem Winkel zur Mittelachse liegt die erste Richtung, in der der Ton nach der Spaltformel ausgelöscht wird? Gib den Winkel in Grad (°) an.',
    value: 22.2,
    unit: '°',
    eps: 0.2,
    explanation:
      'Die Wellenlänge beträgt λ = 340 m/s : 1 000 Hz = 0,34 m. Für das erste Minimum gilt b·sin α = λ, also sin α = 0,34 m / 0,90 m = 0,378 und α = sin⁻¹(0,378) ≈ 22,2°. Bei einem Ton von 4 kHz wäre λ = 0,085 m und der Winkel nur etwa 5,4°.',
    fachwissen: FW_BG.spalt,
  }),
  (): Task =>
    withFw(
      angleProtractorTask({
        question:
          'Ein Hochtonlautsprecher in einer großen Schallwand hat eine kreisförmige Membran mit dem Durchmesser 20 cm und sendet einen Ton der Frequenz 2,5 kHz aus (Schallgeschwindigkeit 340 m/s). Die Abbildung zeigt die Mittelachse als ersten Schenkel. Stelle den zweiten Schenkel auf die Richtung des ersten Intensitätsminimums ein.',
        mode: 'draw',
        angle: 56,
        tolerance: 1.5,
        solution: '56°',
        explanation:
          'Die Wellenlänge beträgt λ = 340 m/s : 2 500 Hz = 0,136 m. Für die Kreisöffnung gilt sin α = 1,22·λ/D = 1,22 · 0,136 m / 0,20 m ≈ 0,830, also α ≈ 56,0°. Bei einem Ton von 1,0 kHz wäre λ = 0,34 m, der Wert 1,22·λ/D läge über 1, und es gäbe in dieser Richtung kein Minimum mehr.',
        dedupeKey: `${KEY}bg-lautsprecher-winkel`,
      }),
      FW_BG.kreis,
    ),
  val({
    key: 'bg-satellit-aufloesung',
    q: 'Ein Erdbeobachtungssatellit fotografiert die Erdoberfläche aus 300 km Höhe senkrecht nach unten. Seine Optik hat die kreisförmige Öffnung 0,50 m, das Licht die Wellenlänge 550 nm. Welchen kleinsten Abstand müssen zwei Punkte am Boden haben, damit sie nach dem Rayleigh-Kriterium gerade noch getrennt abgebildet werden, wenn nur die Beugung die Auflösung begrenzt? Gib das Ergebnis in cm an.',
    value: 40.3,
    unit: 'cm',
    eps: 0.5,
    explanation:
      'Der kleinste auflösbare Winkel ist α ≈ 1,22·λ/D = 1,22 · 550·10⁻⁹ m / 0,50 m ≈ 1,34·10⁻⁶ rad. Der Abstand am Boden ergibt sich aus s = α·h = 1,34·10⁻⁶ · 300 000 m ≈ 0,403 m = 40,3 cm. Feinere Details sind mit dieser Öffnung grundsätzlich nicht zu trennen, auch nicht durch Vergrößern des Bildes.',
    fachwissen: FW_BG.kreis,
  }),
  val({
    key: 'bg-minimum-zweiter-ordnung',
    q: 'Ein Einzelspalt der Breite 0,20 mm wird mit Licht unbekannter Wellenlänge beleuchtet. Auf einem 2,5 m entfernten Schirm haben die beiden Minima 2. Ordnung links und rechts des zentralen Maximums den Abstand 3,2 cm. Berechne die Wellenlänge mit der Näherung kleiner Winkel. Gib das Ergebnis in nm an.',
    value: 640,
    unit: 'nm',
    eps: 6,
    explanation:
      'Das Minimum 2. Ordnung liegt auf einer Seite bei x = 1,6 cm. Aus b·sin α = 2·λ mit sin α ≈ x/L folgt λ = b·x/(2·L) = 2,0·10⁻⁴ m · 0,016 m / (2 · 2,5 m) = 6,4·10⁻⁷ m = 640 nm. Der angegebene Abstand von 3,2 cm gilt für beide Seiten zusammen; man muss ihn halbieren.',
    fachwissen: FW_BG.spalt,
  }),
  val({
    key: 'bg-fehlende-ordnung',
    q: 'Ein Doppelspalt hat den Spaltmittenabstand d = 0,30 mm und die Spaltbreite b = 0,10 mm. Welche Ordnung des Doppelspalt-Interferenzmusters fällt als erste aus? Gib die Ordnung k an.',
    value: 3,
    unit: '',
    explanation:
      'Ein Interferenzmaximum k-ter Ordnung liegt bei d·sin α = k·λ, ein Minimum des Einzelspalts bei b·sin α = m·λ. Fallen beide in dieselbe Richtung, so gilt k/m = d/b = 3. Die erste ausfallende Ordnung ist daher k = 3 (mit m = 1); danach fallen auch k = 6, 9, … aus.',
    fachwissen: FW_BG.einhuellende,
  }),
  click({
    key: 'bg-minima-schirm',
    q: 'Rotes Licht (λ = 700 nm) fällt auf einen Einzelspalt der Breite 0,28 mm, der Schirm ist 2,0 m entfernt. Das Gitter zeigt den Schirm (waagerechte Achse: Ort auf dem Schirm in mm, Mitte des Beugungsbildes bei x = 0; senkrechte Achse ohne Bedeutung). Markiere die Orte der beiden Minima 2. Ordnung. Rechne mit sin α ≈ x/L.',
    targets: [
      [-10, 0],
      [10, 0],
    ],
    xMin: -15,
    xMax: 15,
    yMin: -1,
    yMax: 1,
    cellSize: 22,
    markers: [{ x: 0, y: 0, label: 'Mitte' }],
    solution: 'Punkte (−10 | 0) und (10 | 0)',
    explanation:
      'Für das Minimum m-ter Ordnung gilt x = m·λ·L/b. Mit m = 1 ergibt das x = 700·10⁻⁹ m · 2,0 m / 2,8·10⁻⁴ m = 5,0 mm. Das Minimum 2. Ordnung liegt doppelt so weit außen, bei ±10 mm.',
    fachwissen: FW_BG.spalt,
    instruction: 'Tippe die beiden gesuchten Orte an:',
  }),
  click({
    key: 'bg-huygens-front',
    q: 'Eine ebene Wasserwelle trifft auf einen sehr schmalen Spalt in einer Wand bei x = 0 (1 Kästchen = 1 cm). Von der Spaltmitte P(0 | 0) geht eine Elementarwelle aus, die sich mit 1 cm/s ausbreitet. Markiere alle Gitterpunkte auf der Wellenfront dieser Elementarwelle 5 s nach Beginn, die hinter der Wand liegen (x ≥ 1).',
    targets: [
      [3, 4],
      [3, -4],
      [4, 3],
      [4, -3],
      [5, 0],
    ],
    xMin: 0,
    xMax: 6,
    yMin: -6,
    yMax: 6,
    cellSize: 26,
    markers: [{ x: 0, y: 0, label: 'P' }],
    solution: 'Punkte (3 | 4), (3 | −4), (4 | 3), (4 | −3), (5 | 0)',
    explanation:
      'Die Elementarwelle hat nach 5 s den Radius 5 cm. Gitterpunkte auf dem Kreis erfüllen x² + y² = 25: (5 | 0), (4 | ±3), (3 | ±4) hinter der Wand und (0 | ±5) auf der Wand. Alle Punkte der Wellenfront haben den gleichen Abstand von P, weil die Welle in alle Richtungen gleich schnell läuft.',
    fachwissen: FW_BG.huygens,
    instruction: 'Tippe alle fünf gesuchten Punkte an:',
  }),
  draw({
    key: 'bg-huygens-einhuellende',
    q: 'Eine ebene Wasserwelle läuft in x-Richtung (1 Kästchen = 1 cm, Wellengeschwindigkeit 1 cm/s). Zur Zeit t = 0 liegt ihre Wellenfront als senkrechte Gerade bei x = 0 zwischen den Punkten A(0 | −2) und B(0 | 2). Elementarwellen gehen von allen Punkten zwischen A und B aus. Zeichne den geraden Teil der neuen Wellenfront (Einhüllende) zur Zeit t = 3 s als eine Strecke.',
    xMin: -1,
    xMax: 6,
    yMin: -5,
    yMax: 5,
    cellSize: 28,
    segments: [
      [
        [3, -2],
        [3, 2],
      ],
    ],
    fixed: [
      { x: 0, y: -2, label: 'A' },
      { x: 0, y: 2, label: 'B' },
    ],
    solution: 'Strecke von (3 | −2) bis (3 | 2)',
    explanation:
      'Nach 3 s haben alle Elementarwellen den Radius 3 cm. Die Einhüllende der Kreise um die Punkte von A bis B ist im mittleren Bereich eine Gerade im Abstand 3 cm vor der alten Front, also bei x = 3 von y = −2 bis y = 2. Außerhalb davon runden Kreisbögen um A und B die Front ab; dort wirkt die Beugung am Rand.',
    fachwissen: FW_BG.huygens,
    instruction: 'Zeichne die Strecke mit dem Streckenwerkzeug:',
  }),
  multi({
    key: 'bg-huygens-aussagen',
    q: 'Welche Aussagen zum Huygensschen Prinzip treffen zu?',
    correct: [
      'Jeder Punkt einer Wellenfront kann als Ausgangspunkt einer kreis- bzw. kugelförmigen Elementarwelle angesehen werden.',
      'Die neue Wellenfront ergibt sich als Einhüllende der Elementarwellen nach einer kurzen Zeit.',
      'Mit Elementarwellen und ihrer Überlagerung lassen sich Reflexion, Brechung und Beugung erklären.',
    ],
    wrong: [
      'Das Prinzip gilt nur für Lichtwellen, nicht für Wasser- und Schallwellen.',
      'Die Elementarwellen haben stets die doppelte Frequenz der erregenden Welle.',
    ],
    explanation:
      'Das Huygenssche Prinzip gilt für alle Wellen. Die Elementarwellen haben dieselbe Frequenz und Ausbreitungsgeschwindigkeit wie die Ausgangswelle. In Bereichen, in denen sie sich verstärken, bildet sich die neue Wellenfront; im Spalt fehlen die Elementarwellen der Umgebung, deshalb breitet sich die Welle dahinter in den Schattenraum aus.',
    fachwissen: FW_BG.frontMulti,
  }),
  pairs({
    key: 'bg-phaenomen-erklaerung',
    q: 'Ordne jeder Beobachtung die passende Erklärung zu.',
    pairs: [
      [
        'Ein Gespräch ist hinter einer Hausecke noch zu hören.',
        'Die Wellenlänge des Schalls ist mit den Abmessungen der Öffnung vergleichbar.',
      ],
      [
        'Ein Laserstrahl wirft hinter einem Bleistift einen scharfen Schatten.',
        'Die Wellenlänge ist viel kleiner als das Hindernis, Beugung bleibt unauffällig.',
      ],
      [
        'Hinter einer kleinen runden Scheibe erscheint auf der Achse ein heller Fleck.',
        'Die Elementarwellen vom Scheibenrand sind gleich lang unterwegs und verstärken sich.',
      ],
      [
        'Wellen in einer Wellenwanne laufen durch eine sehr breite Öffnung.',
        'Nur an den Rändern zeigen sich Kreisbögen, in der Mitte bleibt die Front eben.',
      ],
    ],
    extra: 'Die Wellen werden an den Rändern vollständig reflektiert.',
    explanation:
      'Beugung ist umso auffälliger, je näher Wellenlänge und Öffnungs- oder Hindernisgröße beieinanderliegen. Schall (λ von Zentimetern bis Metern) umläuft Ecken, Licht (λ ≈ 0,5 µm) kaum. Der helle Fleck hinter der Scheibe (Poisson-Fleck) entsteht, weil alle Elementarwellen vom Rand auf der Achse denselben Weg haben. Bei breiter Öffnung wirken nur die Randpunkte merklich.',
    fachwissen: FW_BG.hindernis,
  }),
  mc({
    key: 'bg-pfahl-schatten',
    q: 'Ein Pfahl mit 0,30 m Durchmesser steht im Wasser. Wasserwellen mit 5 m Wellenlänge laufen an ihm vorbei, als wäre er nicht da. Wellen mit 2 cm Wellenlänge lassen hinter dem Pfahl einen ruhigen Streifen. Wie erklärt man das?',
    correct: 'Beugung ist umso stärker, je größer die Wellenlänge im Vergleich zum Hindernis ist.',
    wrong: [
      'Lange Wellen haben mehr Energie und schieben den Pfahl einfach zur Seite.',
      'Kurze Wellen werden am Pfahl vollständig reflektiert, lange werden durch ihn hindurchgeleitet.',
      'Die Frequenz kurzer Wellen ist kleiner, daher können sie das Hindernis nicht umlaufen.',
    ],
    explanation:
      'Hinter dem Pfahl schließt sich die Wellenfront durch die Elementarwellen der Nachbarpunkte, wenn λ viel größer als der Pfahldurchmesser ist. Bei λ = 2 cm ≪ 0,30 m bleibt ein deutlicher Schattenraum, weil sich die Randwellen nur schwach in ihn ausbreiten. Kurze Wellen haben die höhere Frequenz, nicht die kleinere.',
    fachwissen: FW_BG.hindernis,
  }),
  mc({
    key: 'bg-wasser-eintauchen',
    q: 'Eine Anordnung aus Einzelspalt und Schirm wird mit einem Laser betrieben, erst in Luft, dann vollständig in Wasser (n = 1,33) getaucht. Was ändert sich am Beugungsbild?',
    correct: 'Das Bild wird enger, weil die Wellenlänge im Wasser kleiner ist; die Frequenz bleibt gleich.',
    wrong: [
      'Das Bild wird weiter, weil die Lichtgeschwindigkeit im Wasser kleiner ist.',
      'Das Bild bleibt gleich, weil die Frequenz des Lichts beim Medienwechsel erhalten bleibt.',
      'Das Bild wird enger, weil die Frequenz im Wasser kleiner wird.',
    ],
    explanation:
      'Im Wasser ist λ = λ₀/1,33 um etwa 25 % kleiner, die Frequenz bleibt unverändert. Aus b·sin α = λ folgt ein kleinerer Winkel, das Beugungsbild schrumpft. Die kleinere Lichtgeschwindigkeit ist die Ursache der kleineren Wellenlänge, nicht eine geänderte Frequenz.',
    fachwissen: FW_BG.medium,
  }),
  mc({
    key: 'bg-schmale-oeffnung',
    q: 'Wasserwellen der Wellenlänge 3 cm laufen durch eine Öffnung, die nur 1 cm breit ist. Welche Aussage über die Wellen hinter der Öffnung stimmt?',
    correct: 'Es gibt kein Minimum, die Welle breitet sich nahezu gleichmäßig in den ganzen Halbraum aus.',
    wrong: [
      'Es entsteht ein Minimum in der Richtung, in der sin α = 3 gilt, die Welle bleibt gebündelt.',
      'Die Öffnung lässt nur Wellen mit höherer Frequenz durch, es entstehen schnellere Wellen.',
      'Die Welle läuft geradlinig weiter, nur ihre Amplitude wird kleiner.',
    ],
    explanation:
      'Ein erstes Minimum verlangt b·sin α = λ, also sin α = λ/b = 3 cm/1 cm = 3. Der Sinus kann nicht größer als 1 sein; es gibt kein Minimum. Die Öffnung wirkt wie eine Punktquelle, die Welle läuft als nahezu halbkreisförmige Welle auf allen Seiten hinter der Wand weiter.',
    fachwissen: FW_BG.spaltAllgemein,
  }),
  multi({
    key: 'bg-aufloesung-aussagen',
    q: 'Welche Aussagen zur beugungsbegrenzten Auflösung eines Teleskops mit kreisförmiger Öffnung treffen zu?',
    correct: [
      'Ein größerer Öffnungsdurchmesser verbessert die Auflösung.',
      'Bei kürzerer Wellenlänge lässt sich ein kleinerer Winkelabstand auflösen.',
      'Radioteleskope brauchen sehr große Schüsseln, weil Radiowellen viel länger sind als Licht.',
    ],
    wrong: [
      'Eine stärkere Vergrößerung hebt die Beugungsgrenze der Auflösung auf.',
      'Bei fester Öffnung hängt der kleinste auflösbare Winkel nicht von der Wellenlänge ab.',
    ],    explanation:
      'Der kleinste auflösbare Winkel ist etwa 1,22·λ/D: Er sinkt mit wachsendem D und mit kleinerem λ. Radiowellen sind etwa zehntausend- bis millionenfach länger als Licht, bei gleicher Auflösung müsste auch der Durchmesser entsprechend größer sein. Nachvergrößern liefert nur ein größeres, aber nicht schärferes Beugungsscheibchen.',
    fachwissen: FW_BG.kreisMulti,
  }),
  cause({
    key: 'bg-spalt-aenderung',
    q: 'Das Beugungsbild eines Einzelspalts wird auf einem Schirm beobachtet. Eine Größe wird verändert, die anderen bleiben gleich. Ordne jeder Änderung die Wirkung auf die Minima zu.',
    pairs: [
      ['Die Spaltbreite wird halbiert.', 'Die Minima rücken auf den doppelten Abstand vom Zentrum.'],
      ['Die Wellenlänge wird verkleinert.', 'Die Minima rücken näher an das Zentrum.'],
      [
        'Die Spaltbreite wird sehr viel größer als die Wellenlänge.',
        'Das Beugungsbild schrumpft zu einem scharf begrenzten Lichtbündel.',
      ],
      [
        'Der Schirm wird doppelt so weit vom Spalt entfernt aufgestellt.',
        'Die Abstände der Minima auf dem Schirm verdoppeln sich, die Winkel bleiben gleich.',
      ],
    ],
    extra: 'Die Minima verschwinden, das Bild wird gleichmäßig hell.',
    leftTitle: 'Änderung',
    rightTitle: 'Wirkung',
    explanation:
      'Für die Minima gilt sin α = m·λ/b und auf dem Schirm x ≈ m·λ·L/b. Halbe Spaltbreite verdoppelt x, kleineres λ verkleinert x, doppeltes L verdoppelt x bei gleichem Winkel. Ist b sehr viel größer als λ, liegen die Minima beim winzigen Winkel λ/b dicht am Zentrum: Man sieht nur noch den geometrischen Lichtfleck. Die Minima verschwinden erst, wenn b kleiner als λ wird.',
    fachwissen: FW_BG.aenderung,
  }),
  mc({
    key: 'bg-doppelspalt-b-kleiner',
    q: 'Ein Doppelspalt mit festem Spaltmittenabstand d wird so ausgetauscht, dass die einzelnen Spalte schmaler werden (d bleibt gleich). Was ändert sich am Muster auf dem Schirm?',
    correct: 'Die Maxima bleiben an denselben Orten, aber die Einhüllende wird breiter, sodass mehr Ordnungen sichtbar sind.',
    wrong: [
      'Die Maxima rücken auseinander, weil jeder einzelne Spalt weniger Licht durchlässt.',
      'Die Maxima bleiben an denselben Orten, aber die Einhüllende wird schmaler, sodass weniger Ordnungen sichtbar sind.',
      'Die Maxima rücken zusammen, weil die schmaleren Spalte mehr Licht seitlich ablenken.',
    ],
    explanation:
      'Die Orte der Interferenzmaxima folgen aus d·sin α = k·λ und hängen nur von d ab. Die Helligkeit wird vom Beugungsbild der einzelnen Spalte bestimmt, dessen erstes Minimum bei sin α = λ/b liegt. Ein kleineres b verbreitert dieses Beugungsbild, deshalb bleiben mehr Maxima hell genug, um sichtbar zu sein.',
    fachwissen: FW_BG.doppelspaltB,
  }),
)

// ─── 5) ph-j12lk-lb2-stehend: Stehende Wellen, Reflexion, Eigenfrequenzen ──────

const FW_ST = {
  saite: fw(
    'Eine beidseitig eingespannte Saite der Länge L hat die Eigenfrequenzen f_n = n·c/(2L) mit n = 1, 2, 3, …. Die Wellengeschwindigkeit der Querwelle ist c = √(F/μ) mit der Spannkraft F und der Masse pro Länge μ.',
  ),
  rohrAnzahl: fw(
    'In einem beidseitig offenen Rohr der Länge L gelten die Eigenfrequenzen f_n = n·c/(2L) mit n = 1, 2, 3, …. In einem einseitig geschlossenen Rohr sind es f_n = (2n − 1)·c/(4L), c ist jeweils die Schallgeschwindigkeit.',
  ),
  enden: fw(
    'An einem offenen Rohrende bildet sich ein Auslenkungsbauch der Luftteilchen aus, an einem geschlossenen Ende ein Auslenkungsknoten. Zwischen einem Knoten und dem nächsten Bauch liegt eine Viertelwellenlänge.',
  ),
  randbedingung: fw(
    'Für jede Welle gilt f = c/λ. Die Schallgeschwindigkeit in einem Gas ist c = √(κ·p/ρ) mit dem Druck p, der Dichte ρ und dem Adiabatenexponenten κ.',
  ),
  knotenBauch: fw(
    'In einer stehenden Schallwelle schwingen Auslenkung und Druck in fester Beziehung zueinander. Ein Knoten ist ein Ort dauernder Ruhe der betrachteten Größe, ein Bauch ein Ort maximaler Schwingung dieser Größe.',
  ),
  ueberlagerung: fw(
    'Einfallende und reflektierte Welle überlagern sich an jedem Ort durch Addition der Auslenkungen. Ein Auslenkungsknoten ist ein Ort, an dem die Teilchen dauernd ruhen, ein Auslenkungsbauch ein Ort maximaler Schwingungsweite.',
  ),
  instrument: fw(
    'Die Eigenfrequenzen eines Systems sind die Frequenzen, bei denen sich eine stehende Welle ausbilden kann. Welche Wellenlängen passen, hängt davon ab, ob an den Enden Knoten oder Bäuche der Auslenkung liegen.',
  ),
  kundt: fw(
    'Im Kundtschen Rohr bildet sich in einer Gassäule eine stehende Schallwelle aus. Benachbarte Knoten haben den Abstand λ/2; aus Frequenz und Wellenlänge folgt die Schallgeschwindigkeit nach c = λ·f.',
  ),
  kundtStaub: fw(
    'Im Kundtschen Rohr streicht eine stehende Schallwelle über feines Pulver, das lose im Rohr liegt. Bewegte Luft nimmt Pulver mit, ruhende Luft nicht; Auslenkungsknoten und Druckknoten liegen an verschiedenen Orten.',
  ),
  mikro: fw(
    'Vor einer ebenen Metallplatte überlagern sich einfallende und reflektierte Mikrowelle zu einer stehenden Welle. Benachbarte Knoten der elektrischen Feldstärke haben den Abstand λ/2, und es gilt c = λ·f.',
  ),
  flageolett: fw(
    'Berührt man eine schwingende Saite an einer Stelle leicht, erzwingt man dort einen Knoten. Dann sind nur noch Eigenschwingungen möglich, die an dieser Stelle einen Knoten haben; die Eigenschwingung mit n Bäuchen hat Knoten bei x = m·L/n.',
  ),
  amplitude: fw(
    'Bei einer stehenden Welle hängt die Amplitude vom Ort ab: ŷ(x) = ŷ_Bauch·|sin(2π·x/λ)|, mit x vom festen Ende aus gemessen. Alle Teilchen schwingen mit derselben Frequenz, aber mit ortsabhängiger Amplitude.',
  ),
  druck: fw(
    'In einer stehenden Schallwelle fallen Druckknoten auf Auslenkungsbäuche und Druckbäuche auf Auslenkungsknoten. An einem geschlossenen Rohrende ruht die Luft, an einem offenen Ende herrscht der Druck der Umgebung.',
  ),
  reflexion: fw(
    'Bei der Reflexion an einem festen Ende (Auslenkungsknoten) kehrt sich die Auslenkung um, es tritt ein Phasensprung von π auf; an einem losen Ende (Auslenkungsbauch) bleibt sie erhalten. Einfallende und reflektierte Welle überlagern sich an jedem Ort durch Addition der Auslenkungen.',
  ),
} as const

const stehend: Topic['generate'] = mixedVariants(
  val({
    key: 'st-saite-spannkraft',
    q: 'Eine Cellosaite der Länge 0,60 m und der Masse pro Länge 4,0 g/m ist mit der Kraft 100 N gespannt. Berechne die Frequenz ihres Grundtons. Gib das Ergebnis in Hz an.',
    value: 131.8,
    unit: 'Hz',
    eps: 1,
    explanation:
      'Die Wellengeschwindigkeit ist c = √(F/μ) = √(100 N / 0,0040 kg/m) = √25 000 m²/s² ≈ 158,1 m/s. Für den Grundton gilt λ = 2L = 1,20 m, also f₁ = c/(2L) = 158,1 m/s : 1,20 m ≈ 131,8 Hz. Wer μ in g/m einsetzt, ohne umzurechnen, erhält ein falsches Ergebnis.',
    fachwissen: FW_ST.saite,
  }),
  val({
    key: 'st-offenes-rohr-anzahl',
    q: 'Ein beidseitig offenes Rohr der Länge 1,20 m wird mit Luft angeregt (Schallgeschwindigkeit 343 m/s). Wie viele seiner Eigenfrequenzen liegen unter 900 Hz?',
    value: 6,
    unit: '',
    explanation:
      'Die Eigenfrequenzen sind f_n = n · 343 m/s : 2,40 m ≈ n · 142,9 Hz. Für n = 6 ergibt das 857 Hz, für n = 7 schon 1 000 Hz. Es liegen also genau 6 Eigenfrequenzen (n = 1 bis 6) unter 900 Hz. Bei einseitig geschlossenem Rohr wären es nur ungerade Vielfache der halben Grundfrequenz.',
    fachwissen: FW_ST.rohrAnzahl,
  }),
  val({
    key: 'st-kundt-helium',
    q: 'Ein Kundtsches Rohr ist mit Helium gefüllt. Ein Lautsprecher regt die Gassäule mit 3,0 kHz zu stehenden Wellen an; das Korkpulver sammelt sich in Häufchen, deren benachbarte Abstände 16,5 cm betragen. Berechne die Schallgeschwindigkeit in Helium. Gib das Ergebnis in m/s an.',
    value: 990,
    unit: 'm/s',
    eps: 5,
    explanation:
      'Das Pulver häuft sich an den Auslenkungsknoten, deren Abstand λ/2 beträgt. Also ist λ = 2 · 0,165 m = 0,330 m und c = λ·f = 0,330 m · 3 000 Hz = 990 m/s. In Luft wären es bei gleicher Frequenz nur etwa 5,7 cm Knotenabstand, weil Schall in Helium fast dreimal so schnell läuft.',
    fachwissen: FW_ST.kundt,
  }),
  val({
    key: 'st-mikrowellen-metallplatte',
    q: 'Ein Mikrowellensender (Frequenz 9,40 GHz) strahlt senkrecht auf eine Metallplatte. Eine kleine Empfängersonde wird auf der Strahlachse vor der Platte verschoben und findet wiederholt Minima des Signals. Benachbarte Minima haben den Abstand 1,60 cm. Berechne daraus die Ausbreitungsgeschwindigkeit der Mikrowellen. Gib das Ergebnis in Einheiten von 10⁸ m/s an.',
    value: 3.01,
    unit: '10⁸ m/s',
    eps: 0.02,
    explanation:
      'Einfallende und reflektierte Welle bilden eine stehende Welle; benachbarte Knoten der Feldstärke haben den Abstand λ/2. Also ist λ = 2 · 1,60 cm = 3,20 cm = 0,0320 m und c = λ·f = 0,0320 m · 9,40·10⁹ Hz ≈ 3,01·10⁸ m/s. Das stimmt gut mit der Lichtgeschwindigkeit überein: Mikrowellen sind elektromagnetische Wellen.',
    fachwissen: FW_ST.mikro,
  }),
  val({
    key: 'st-flageolett-violine',
    q: 'Eine Geigerin berührt die A-Saite ihrer Violine (Grundfrequenz 440 Hz) genau bei einem Viertel der Saitenlänge leicht, ohne sie niederzudrücken, und streicht sie an. Es erklingt ein Flageolett-Ton. Welche Frequenz hat der tiefste dabei mögliche Ton? Gib das Ergebnis in Hz an.',
    value: 1760,
    unit: 'Hz',
    explanation:
      'An der Stelle x = L/4 muss ein Knoten liegen. Die n-te Eigenschwingung hat Knoten bei x = m·L/n; für x = L/4 ist die kleinste passende Zahl n = 4. Die Frequenz ist f₄ = 4 · 440 Hz = 1 760 Hz, zwei Oktaven über dem Grundton. Die 2. und 3. Eigenschwingung haben bei L/4 keinen Knoten.',
    fachwissen: FW_ST.flageolett,
  }),
  bars({
    key: 'st-balken-amplituden',
    q: 'Eine beidseitig eingespannte Saite der Länge L schwingt in ihrer 2. Eigenschwingung (ein Knoten in der Mitte) mit der Bauchamplitude 8 mm. Zeichne ein Säulendiagramm der Amplitude (in mm) an den Orten x = L/12, x = L/4, x = 5L/12 und x = L/2, vom linken Ende aus gemessen.',
    categories: ['x = L/12', 'x = L/4', 'x = 5L/12', 'x = L/2'],
    data: [4, 8, 4, 0],
    yMax: 8,
    step: 1,
    yLabel: 'Amplitude in mm',
    explanation:
      'In der 2. Eigenschwingung ist λ = L, die Amplitude also 8 mm · |sin(2π·x/L)|. Bei x = L/12 ist der Winkel 30°, sin 30° = 0,5, also 4 mm. Bei L/4 liegt der Bauch (90°): 8 mm. Bei 5L/12 sind es 150°, sin 150° = 0,5, also wieder 4 mm. Bei L/2 liegt der Knoten: 0 mm.',
    fachwissen: FW_ST.amplitude,
  }),
  numline({
    key: 'st-reagenzglas-frequenzachse',
    q: 'Beim Blasen über ein Reagenzglas (Luftsäule 20 cm lang, unten geschlossen, oben offen) entsteht ein Ton. Die Schallgeschwindigkeit beträgt 340 m/s, die Mündungskorrektur wird vernachlässigt. Platziere auf der Frequenzachse (in Hz) die Eigenfrequenzen für n = 1, n = 2 und n = 3 in der Reihenfolge der Eigenschwingungen. Gerundet auf etwa 50 Hz genau.',
    min: 0,
    max: 2500,
    step: 500,
    snap: 25,
    tolerance: 50,
    items: [
      { id: 'a', label: 'n = 1', value: 425 },
      { id: 'b', label: 'n = 2', value: 1275 },
      { id: 'c', label: 'n = 3', value: 2125 },
    ],
    explanation:
      'Für das einseitig geschlossene Rohr gilt f_n = (2n − 1)·c/(4L) mit c/(4L) = 340 m/s : 0,80 m = 425 Hz. Das ergibt 425 Hz, 3 · 425 Hz = 1 275 Hz und 5 · 425 Hz = 2 125 Hz. Die Eigenfrequenzen sind ungerade Vielfache des Grundtons; ein Ton von 850 Hz ist nicht möglich.',
    fachwissen: FW_ST.rohrAnzahl,
  }),
  click({
    key: 'st-druckknoten-rohr',
    q: 'Ein einseitig geschlossenes Rohr der Länge 1,0 m schwingt in der Eigenschwingung mit der fünffachen Grundfrequenz (waagerechte Achse: Ort im Rohr, 1 Kästchen = 10 cm; das geschlossene Ende liegt bei x = 0, das offene bei x = 10; senkrechte Achse ohne Bedeutung). Markiere alle Orte, an denen der Druck dauernd gleich dem Außendruck bleibt (Druckknoten), einschließlich der Rohrenden.',
    targets: [
      [2, 0],
      [6, 0],
      [10, 0],
    ],
    xMax: 10,
    yMin: -1,
    yMax: 1,
    cellSize: 36,
    solution: 'Punkte (2 | 0), (6 | 0), (10 | 0)',
    explanation:
      'Bei fünffacher Grundfrequenz passen 5 Viertelwellenlängen in das Rohr: λ/4 = 0,20 m = 2 Kästchen. Am geschlossenen Ende (x = 0) liegt ein Druckbauch, der Auslenkungsknoten. Danach wechseln im Abstand von 2 Kästchen Druckknoten und Druckbauch: Druckknoten bei x = 2, 6 und 10 (offenes Ende), Druckbäuche bei x = 0, 4 und 8.',
    fachwissen: FW_ST.druck,
    instruction: 'Tippe alle gesuchten Orte an:',
  }),
  draw({
    key: 'st-impuls-festes-ende',
    q: 'Ein dreieckiger Wellenimpuls (Höhe +2 Kästchen, Fuß von x = 2 bis x = 6, Spitze bei x = 4) läuft zur Zeit t = 0 mit 1 Kästchen pro Sekunde nach rechts auf ein festes Seilende bei x = 12 zu. Zeichne die Form des Seils zur Zeit t = 10 s als Linienzug aus zwei Strecken (waagerechte Achse: Ort x, senkrechte Achse: Auslenkung y, beide in Kästchen).',
    xMax: 14,
    yMin: -3,
    yMax: 3,
    cellSize: 28,
    fixed: [{ x: 12, y: 0, label: 'Ende' }],
    segments: [
      [
        [8, 0],
        [10, -2],
      ],
      [
        [10, -2],
        [12, 0],
      ],
    ],
    solution: 'Linienzug (8 | 0), (10 | −2), (12 | 0)',
    explanation:
      'Die Spitze wäre ohne Reflexion nach 10 s bei x = 14, hinter dem Ende. Die reflektierte Spitze liegt spiegelbildlich bei x = 24 − 14 = 10, und beim festen Ende kehrt sich die Auslenkung um: Tal mit der Tiefe −2, Fuß von x = 8 bis x = 12. Von dem einfallenden Impuls ist nichts mehr auf dem Seil.',
    fachwissen: FW_ST.reflexion,
    instruction: 'Zeichne die zwei Strecken des Linienzugs:',
  }),
  draw({
    key: 'st-impuls-loses-ende',
    q: 'Ein dreieckiger Wellenimpuls (Höhe +2 Kästchen, Fuß von x = 2 bis x = 6, Spitze bei x = 4) läuft zur Zeit t = 0 mit 1 Kästchen pro Sekunde nach rechts auf ein loses Seilende bei x = 12 zu (Ring, der reibungsfrei an einer senkrechten Stange gleitet). Zeichne die Form des Seils zur Zeit t = 9 s als Linienzug aus zwei Strecken. Das Seil reicht nur bis x = 12 (waagerechte Achse: Ort x, senkrechte Achse: Auslenkung y, beide in Kästchen).',
    xMax: 14,
    yMin: -3,
    yMax: 3,
    cellSize: 28,
    fixed: [{ x: 12, y: 0, label: 'Ende' }],
    segments: [
      [
        [9, 0],
        [11, 2],
      ],
      [
        [11, 2],
        [12, 2],
      ],
    ],
    solution: 'Linienzug (9 | 0), (11 | 2), (12 | 2)',
    explanation:
      'Der reflektierte Impuls hat sein Spiegelbild bei x = 24 − 13 = 11 (Spitze +2, Fuß von 9 bis 13), der einfallende Impuls würde die Spitze bei 13 haben. Auf dem Seil (x ≤ 12) überlagern sich beide: Zwischen x = 11 und x = 12 ergeben (x − 11) und (13 − x) zusammen den konstanten Wert 2. Am losen Ende ist die Auslenkung doppelt so groß wie die Amplitude des Impulses.',
    fachwissen: FW_ST.reflexion,
    instruction: 'Zeichne die zwei Strecken des Linienzugs:',
  }),
  pairs({
    key: 'st-ende-zuordnung',
    q: 'Ordne jedem Abschluss die passenden Eigenschaften der stehenden Welle zu.',
    pairs: [
      ['Festes Seilende', 'Auslenkungsknoten, reflektierte Welle mit Phasensprung π'],
      ['Loses Seilende', 'Auslenkungsbauch, reflektierte Welle ohne Phasensprung'],
      ['Geschlossenes Rohrende', 'Auslenkung der Luft: Knoten, Druck: Bauch'],
      ['Offenes Rohrende', 'Auslenkung der Luft: Bauch, Druck: Knoten'],
    ],
    extra: 'Auslenkung der Luft: Knoten, Druck: Knoten',
    explanation:
      'Am festen Seilende kann sich das Seil nicht bewegen, die reflektierte Welle ist invertiert. Am losen Ende schwingt es frei, es gibt einen Bauch. Am geschlossenen Rohrende ruht die Luft (Auslenkungsknoten), dafür schwankt der Druck dort am stärksten. Am offenen Ende gleicht sich der Druck mit der Umgebung aus (Druckknoten), die Luft schwingt frei. Knoten in Auslenkung und Druck zugleich gibt es nicht.',
    fachwissen: FW_ST.ueberlagerung,
  }),
  multi({
    key: 'st-rohr-aussagen',
    q: 'Welche Aussagen zu stehenden Schallwellen in Rohren treffen zu?',
    correct: [
      'Dort, wo die Auslenkung der Luftteilchen einen Bauch hat, ist die Druckschwankung null.',
      'Der Abstand eines Druckbauchs vom nächsten Auslenkungsbauch beträgt ein Viertel der Wellenlänge.',
      'Am geschlossenen Ende eines Rohres bildet sich ein Druckbauch aus.',
    ],
    wrong: [
      'Das offene Rohrende ist ein Druckbauch, weil dort der Außendruck herrscht.',
      'Die Wellenlänge des Grundtons eines einseitig geschlossenen Rohres ist die doppelte Rohrlänge.',
    ],
    explanation:
      'Druck- und Auslenkungsmuster sind um λ/4 gegeneinander verschoben: Wo die Luft am stärksten schwingt, bleibt der Druck konstant, und umgekehrt. Am geschlossenen Ende ruht die Luft, der Druck schwankt maximal. Das offene Ende ist ein Druckknoten. Beim einseitig geschlossenen Rohr passt im Grundton nur eine Viertelwellenlänge hinein, also ist λ = 4L.',
    fachwissen: FW_ST.knotenBauch,
  }),
  mc({
    key: 'st-helium-rohr',
    q: 'Ein beidseitig offenes Rohr wird einmal mit Luft und einmal mit Helium gefüllt und jeweils im Grundton angeblasen. Wie ändert sich der Grundton in Helium?',
    correct: 'Er wird höher, weil die Wellenlänge durch die Rohrlänge festliegt und Schall in Helium schneller läuft.',
    wrong: [
      'Er wird tiefer, weil Helium eine kleinere Dichte hat und sich daher schwerer anregen lässt.',
      'Er bleibt gleich, weil allein die Länge des Rohres die Frequenz des Grundtons festlegt.',
      'Er wird höher, weil die Wellenlänge im Helium wegen der kleineren Dichte kleiner wird.',
    ],
    explanation:
      'Im offenen Rohr gilt für den Grundton λ = 2L, unabhängig vom Gas. Die Frequenz ist f = c/λ = c/(2L) und wächst daher mit der Schallgeschwindigkeit; in Helium ist sie fast dreimal so groß wie in Luft. Die Wellenlänge bleibt gleich, die Frequenz ändert sich.',
    fachwissen: FW_ST.randbedingung,
  }),
  mc({
    key: 'st-rohr-verschliessen',
    q: 'Ein beidseitig offenes Rohr wird an einem Ende fest verschlossen, die Länge bleibt gleich. Wie ändern sich die Eigenfrequenzen?',
    correct: 'Die Grundfrequenz halbiert sich, und es treten nur noch ungerade Vielfache der neuen Grundfrequenz auf.',
    wrong: [
      'Die Grundfrequenz verdoppelt sich, und alle ganzzahligen Vielfachen davon bleiben erlaubt.',
      'Die Grundfrequenz halbiert sich, aber alle ganzzahligen Vielfachen davon bleiben erlaubt.',
      'Die Grundfrequenz bleibt gleich, nur die geradzahligen Vielfachen davon fallen weg.',
    ],
    explanation:
      'Offen-offen: Bäuche an beiden Enden, im Grundton passt λ/2 in das Rohr, f₁ = c/(2L). Offen-geschlossen: Bauch an einem, Knoten am anderen Ende; im Grundton passt λ/4 hinein, f₁ = c/(4L), also die halbe Frequenz. Dann sind nur Wellenlängen mit einer ungeraden Zahl von Viertelwellen möglich: f = 1, 3, 5, … mal c/(4L).',
    fachwissen: FW_ST.enden,
  }),
  pairs({
    key: 'st-instrument-obertoene',
    q: 'Ordne jedem Klangkörper das Spektrum seiner Eigenfrequenzen zu (f₁ ist die Grundfrequenz).',
    pairs: [
      ['Querflöte (näherungsweise beidseitig offenes Rohr)', 'Alle ganzzahligen Vielfachen n·f₁; Bäuche an beiden Enden'],
      ['Klarinette (näherungsweise an einem Ende geschlossen)', 'Nur ungeradzahlige Vielfache von f₁; Knoten und Bauch an den Enden'],
      ['Gespannte Klaviersaite', 'Alle ganzzahligen Vielfachen n·f₁; Knoten an beiden Enden'],
    ],
    extra: 'Nur geradzahlige Vielfache von f₁; Bäuche an beiden Enden',
    explanation:
      'Beidseitig offenes Rohr und beidseitig eingespannte Saite haben gleiche Randbedingungen an beiden Enden (Bäuche bzw. Knoten) und damit alle ganzzahligen Vielfachen der Grundfrequenz; sie unterscheiden sich nur in der Art des Randes. Bei einem Rohr mit einem geschlossenen Ende liegt an einem Ende ein Knoten, am anderen ein Bauch: Es passen nur ungeradzahlige Vielfache einer Viertelwellenlänge hinein. Eine Reihe nur geradzahliger Vielfacher kommt bei keinem dieser Systeme vor.',
    fachwissen: FW_ST.instrument,
  }),
  multi({
    key: 'st-energie-phase-aussagen',
    q: 'Welche Aussagen zu einer stehenden Welle auf einem Seil treffen zu?',
    correct: [
      'Im zeitlichen Mittel wird durch einen Knoten keine Energie transportiert.',
      'Zwei Teilchen im Abstand λ/2, die selbst keine Knoten sind, schwingen gegenphasig.',
      'Die stehende Welle entsteht aus zwei gegenläufigen Wellen gleicher Frequenz und gleicher Amplitude.',
    ],
    wrong: [
      'Eine stehende Welle entsteht nur bei der Überlagerung von Wellen verschiedener Frequenz.',
      'Bei der Reflexion ändert sich die Frequenz der reflektierten Welle gegenüber der einfallenden.',
    ],
    explanation:
      'Einfallende und reflektierte Welle transportieren gleich viel Energie in entgegengesetzte Richtungen, im Mittel fließt keine Energie durch die Knoten. Zwischen zwei Knoten schwingen alle Teilchen gleichphasig, auf beiden Seiten eines Knotens gegenphasig; zwei Punkte im Abstand λ/2 liegen auf verschiedenen Seiten eines Knotens. Gleiche Frequenz ist nötig, damit die Knoten ortsfest bleiben; bei der Reflexion ändert sich die Frequenz nicht.',
    fachwissen: FW_ST.knotenBauch,
  }),
  cause({
    key: 'st-wirkung-saite',
    q: 'Eine Saite schwingt im Grundton. Eine Größe wird verändert. Ordne jeder Änderung die Wirkung auf die Grundfrequenz zu.',
    pairs: [
      ['Die Spannkraft wird vervierfacht.', 'Die Grundfrequenz verdoppelt sich.'],
      ['Die Saitenlänge wird gedrittelt.', 'Die Grundfrequenz verdreifacht sich.'],
      ['Die Masse pro Länge wird vervierfacht.', 'Die Grundfrequenz halbiert sich.'],
      ['Spannkraft und Länge werden jeweils verdoppelt.', 'Die Grundfrequenz sinkt auf etwa 71 %.'],
    ],
    extra: 'Die Grundfrequenz vervierfacht sich.',
    leftTitle: 'Änderung',
    rightTitle: 'Wirkung',
    explanation:
      'Aus f₁ = (1/2L)·√(F/μ) folgt: Die Frequenz wächst mit der Wurzel der Spannkraft, wird mit größerer Länge kleiner und sinkt mit der Wurzel der Masse pro Länge. √4 = 2, 1/(1/3) = 3, 1/√4 = ½. Bei doppelter Kraft und doppelter Länge gilt √2/2 ≈ 0,71.',
    fachwissen: FW_ST.saite,
  }),
  mc({
    key: 'st-loses-ende-reflexion',
    q: 'Ein Wellenberg läuft auf einem Seil auf ein Ende zu, das an einem reibungsfrei an einer senkrechten Stange gleitenden Ring befestigt ist (loses Ende). Was beobachtet man nach der Reflexion?',
    correct: 'Ein Wellenberg läuft zurück; bei der Reflexion tritt kein Phasensprung auf.',
    wrong: [
      'Ein Wellental läuft zurück; bei der Reflexion tritt ein Phasensprung von π auf.',
      'Der Berg bleibt am Ring hängen und läuft nicht zurück.',
      'Ein Wellenberg mit halber Amplitude läuft zurück, weil der Ring Energie aufnimmt.',
    ],
    explanation:
      'Der Ring kann frei auf und ab gleiten und übt keine Gegenkraft aus; am Ende entsteht ein Schwingungsbauch. Der Berg wird deshalb ohne Vorzeichenwechsel reflektiert. Bei festem Ende käme ein Tal zurück. Der Energiestrom läuft vollständig zurück, die Amplitude bleibt.',
    fachwissen: FW_ST.ueberlagerung,
  }),
  mc({
    key: 'st-kundt-staub',
    q: 'Im Kundtschen Rohr sammelt sich feines Pulver zu Häufchen. Wo liegen sie, und warum?',
    correct: 'An den Auslenkungsknoten, denn dort ruht die Luft, während sie an den Bäuchen das Pulver wegwirbelt.',
    wrong: [
      'An den Auslenkungsbäuchen, denn dort schwingt die Luft am stärksten und kehrt das Pulver zusammen.',
      'An den Druckknoten, denn dort bleibt der Druck konstant und das Pulver wird nicht bewegt, auch wenn die Luft schwingt.',
      'Am Lautsprecher und am Rohrende, denn dort ist die Schallintensität am größten und sammelt das Pulver.',
    ],
    explanation:
      'Die schwingende Luft wirbelt das Pulver an den Auslenkungsbäuchen fort und lässt es dort liegen, wo sie ruht: an den Auslenkungsknoten. Das sind zugleich die Druckbäuche. Druckknoten sind Auslenkungsbäuche und damit Orte, an denen das Pulver weggeblasen wird.',
    fachwissen: FW_ST.kundtStaub,
  }),
)

// ─── Szenario-Gruppen und Export ──────────────────────────────────────────────

/**
 * Szenario-Gruppen (Regel 0c): Aufgaben desselben Szenarios teilen eine Content-Identität
 * (contentIds), damit höchstens eine davon in einer Runde vorkommt (uniqueRound.taskContentIds).
 * Die dedupeKeys bleiben verschieden. Jedes Thema behält danach mindestens 12 unabhängige Identitäten.
 */
const SCENARIO_GROUPS: Record<string, string> = {
  // typen: Erdbebenwellen (Laufzeit und Flüssigkeit im Kern)
  'ty-erdbeben-laufzeit': 'szenario-ty-erdbeben',
  'ty-schubkraefte-erdkern': 'szenario-ty-erdbeben',
  // interferenz: Gangunterschied, Phasendifferenz und Amplitude zweier Wellen gleicher Amplitude
  'if-balken-intensitaet': 'szenario-if-phasendifferenz',
  'if-gangunterschied-phase': 'szenario-if-phasendifferenz',
  // interferenz: Ölfilm auf Wasser
  'if-oelfilm-wellenlaenge': 'szenario-if-oelfilm',
  'if-oelfilm-farben': 'szenario-if-oelfilm',
  // beugung: Einzelspalt-Minima auf dem Schirm (x = m·λ·L/b)
  'bg-minimum-zweiter-ordnung': 'szenario-bg-einzelspalt-schirm',
  'bg-minima-schirm': 'szenario-bg-einzelspalt-schirm',
  // beugung: Doppelspalt und Einhüllende des Einzelspaltbildes
  'bg-fehlende-ordnung': 'szenario-bg-doppelspalt-einhuellende',
  'bg-doppelspalt-b-kleiner': 'szenario-bg-doppelspalt-einhuellende',
  // stehend: Kundtsches Rohr
  'st-kundt-helium': 'szenario-st-kundt',
  'st-kundt-staub': 'szenario-st-kundt',
  // stehend: Impuls am Seilende
  'st-impuls-festes-ende': 'szenario-st-impuls-ende',
  'st-impuls-loses-ende': 'szenario-st-impuls-ende',
  // stehend: Druck- und Auslenkungsknoten im Rohr
  'st-druckknoten-rohr': 'szenario-st-rohrknoten',
  'st-rohr-aussagen': 'szenario-st-rohrknoten',
  // stehend: Rohr mit offenen oder geschlossenen Enden
  'st-reagenzglas-frequenzachse': 'szenario-st-rohrfrequenz',
  'st-rohr-verschliessen': 'szenario-st-rohrfrequenz',
}

const withScenarioGroups =
  (gen: Topic['generate']): Topic['generate'] =>
  (rng) => {
    const task = gen(rng)
    const short = task.dedupeKey?.startsWith(KEY) ? task.dedupeKey.slice(KEY.length) : undefined
    const group = short ? SCENARIO_GROUPS[short] : undefined
    return group ? { ...task, contentIds: [...(task.contentIds ?? []), `${KEY}${group}`] } : task
  }

export const PHYSIK_J12LK_LB2_NEU_GENERATORS: Record<string, Topic['generate']> = {
  'ph-j12lk-lb2-typen': withScenarioGroups(typen),
  'ph-j12lk-lb2-cf': withScenarioGroups(cf),
  'ph-j12lk-lb2-interferenz': withScenarioGroups(interferenz),
  'ph-j12lk-lb2-beugung': withScenarioGroups(beugung),
  'ph-j12lk-lb2-stehend': withScenarioGroups(stehend),
}
