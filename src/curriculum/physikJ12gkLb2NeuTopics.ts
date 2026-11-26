/**
 * Physik Gymnasium Sachsen, JGS 12 Grundkurs, Lernbereich 2: Praktikum Optik und Schwingungen.
 * Neu-Aufgabenbanken für bisher leere Themen (händisch formuliert; neu: true / released: false,
 * nur für Prüfer und Entwickler sichtbar).
 *
 * Diese Datei liefert Generatoren für alle IDs in PHYSIK_J12GK_LB2_NEU_TOPIC_IDS:
 *
 *   - ph-j12gk-lb2-brennweite  Brennweite bestimmen
 *   - ph-j12gk-lb2-bild        reelle und virtuelle Bilder
 *   - ph-j12gk-lb2-fehler      Messunsicherheit Optik
 *
 * Handgeschriebene Geschwister (physik12gk.ts): ph-j12gk-lb2-optik und ph-j12gk-lb2-linse (beide auf
 * denselben Generator "optik", Praktikum Optik). Diese Fragen kommen hier nicht vor.
 *
 * Abgrenzung (nur gelesen, nichts geändert):
 * - fehler gegen K8 LB4, K9 LB4 und K10 LB5 (Messunsicherheit, Fehlerabschätzung, Ausgleichsgerade,
 *   relative Abweichung): hier nur optikspezifische Fehlerquellen (Bildschärfe, Ablesen der Bank, Linsenort);
 *   keine Wiederholung der allgemeinen Methodik.
 * - brennweite / bild gegen K10 LB3 (Abbildungsgleichung, Linsenbilder): andere Szenarien, Praktikum-Auswertung
 *   (Besselverfahren, Autokollimation, Linsenkombination) und Mikroskop statt Standardrechnung.
 * - rayDiagramTask zeichnet den Hohlspiegel nur als gerade Linie: Hohlspiegel vermeiden.
 *
 * Konventionen:
 * - Längen in cm, Brechkraft in dpt (1 dpt = 1/m), deutliche Sehweite s₀ = 25 cm.
 * - Besselverfahren: f = (e² − d²) / (4·e); die Formel steht nur im Fachwissen, nie in der Frage.
 * - Strahlendiagramme: nur Sammellinse, ganzzahlige Rasterlagen (1 Kästchen = 1 cm).
 *
 * Regeln (docs/PHYSIK-GYM-AUSBAU-PLAN.md, physik-agent-regeln, physik-content-auftrag-p5):
 * - Alles bleibt neu: true / released: false (kein Thema der Oberstufe ist freigegeben); freigegebene
 *   Generatoren werden nicht angefasst. HAND_WRITTEN gewinnt bei Überschneidung.
 * - Grundkurs-Niveau (Formelsammlung Sek II); Leistungskurs-Tiefe (Integrale, Differentialgleichungen)
 *   nicht vorwegnehmen.
 * - Mindestens 12 unabhängige Identitäten je Thema (SCENARIO_GROUPS), eigener dedupeKey je Aufgabe
 *   (Präfix ph:j12gkn:), Einfachauswahl höchstens 35 %, Rechnen höchstens 50 %.
 * - Das vor dem Prüfen sichtbare Fachwissen nennt nie die konkrete Antwort.
 * Prüfen: npx vitest run physikNeuQuality -t "J12GK LB2"
 */
import type { Rng } from '../lib/rng'
import type { CoordinateScene } from '../lib/coordinateScene'
import {
  barChartTask,
  causeEffectTask,
  choicePickTask,
  coordinateDrawTask,
  dragDropSortTask,
  mixedVariants,
  multiSelectTask,
  numberLineMultiTask,
  pairMatchTask,
  rayDiagramTask,
  valueTask,
} from './taskHelpers'
import type { Task, Topic } from './types'

export const PHYSIK_J12GK_LB2_NEU_TOPIC_IDS: readonly string[] = [
  'ph-j12gk-lb2-brennweite',
  'ph-j12gk-lb2-bild',
  'ph-j12gk-lb2-fehler',
]

// ─── lokale Helfer (nur in dieser Datei) ──────────────────────────────────────

/** dedupeKey-Präfix dieser Datei (Oberstufe, Grundkurs 12, Neu-Bank). */
const K = 'ph:j12gkn:'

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
  hint?: string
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
      dedupeKey: K + s.key,
      instruction: s.hint ?? 'Wähle die zutreffende Aussage:',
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
      dedupeKey: K + s.key,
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
      dedupeKey: K + s.key,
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
      dedupeKey: K + s.key,
      ...(s.leftTitle ? { leftTitle: s.leftTitle } : {}),
      ...(s.rightTitle ? { rightTitle: s.rightTitle } : {}),
    })
  }

interface ValSpec {
  key: string
  q: string
  value: number
  unit: string
  why: string
  fw: string
  /** Absolute Toleranz; Standard 1,5 % des Sollwerts (gerundete Konstanten). */
  eps?: number
}

const val =
  (s: ValSpec) =>
  (): Task =>
    valueTask({
      question: s.q,
      answerKind: 'decimal',
      ...(s.unit ? { unit: s.unit } : {}),
      value: s.value,
      solution: s.unit ? `${de(s.value)} ${s.unit}` : de(s.value),
      explanation: s.why,
      fachwissen: { text: s.fw },
      dedupeKey: K + s.key,
      eps: s.eps ?? Math.abs(s.value) * 0.015,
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
      dedupeKey: K + s.key,
    })

/** Widget-Aufgaben nehmen teils kein Fachwissen im Input: hier anhängen. */
const withFw = (t: Task, text: string): Task => ({ ...t, fachwissen: { text } })

interface NlSpec {
  key: string
  q: string
  min: number
  max: number
  step: number
  labelEvery: number
  snap?: number
  tolerance?: number
  items: Array<{ id: string; label: string; value: number }>
  solution: string
  why: string
  fw: string
  instruction: string
}

/** Zahlengerade mit mehreren Marken (numberLineMultiTask). */
const nl =
  (s: NlSpec) =>
  (): Task =>
    withFw(
      numberLineMultiTask({
        question: s.q,
        min: s.min,
        max: s.max,
        step: s.step,
        labelEvery: s.labelEvery,
        ...(s.snap !== undefined ? { snap: s.snap } : {}),
        ...(s.tolerance !== undefined ? { tolerance: s.tolerance } : {}),
        items: s.items,
        solution: s.solution,
        explanation: s.why,
        instruction: s.instruction,
        dedupeKey: K + s.key,
      }),
      s.fw,
    )

interface BarSpec {
  key: string
  q: string
  categories: string[]
  data: number[]
  yMax: number
  step: number
  yLabel: string
  solution: string
  why: string
  fw: string
}

/** Säulendiagramm bauen (barChartTask). */
const bar =
  (s: BarSpec) =>
  (): Task =>
    withFw(
      barChartTask({
        question: s.q,
        categories: s.categories,
        data: s.data,
        yMax: s.yMax,
        step: s.step,
        yLabel: s.yLabel,
        solution: s.solution,
        explanation: s.why,
        dedupeKey: K + s.key,
      }),
      s.fw,
    )

interface DrawSpec {
  key: string
  q: string
  scene: CoordinateScene
  tools: Array<'select' | 'point' | 'segment' | 'ray' | 'line' | 'delete'>
  solution: string
  why: string
  fw: string
  instruction: string
}

/** Strecke bzw. Gerade zeichnen (coordinateDrawTask). */
const draw =
  (s: DrawSpec) =>
  (): Task => ({
    ...coordinateDrawTask({
      question: s.q,
      solutionScene: s.scene,
      solution: s.solution,
      explanation: s.why,
      allowedTools: s.tools,
      instruction: s.instruction,
    }),
    dedupeKey: K + s.key,
    fachwissen: { text: s.fw },
  })

interface RaySpec {
  key: string
  q: string
  mode: 'construct' | 'image'
  g: number
  h: number
  f: number
  rays?: Array<'parallel' | 'focal' | 'central'>
  solution: string
  why: string
  fw: string
}

/** Sammellinse auf der optischen Bank (rayDiagramTask). */
const ray =
  (s: RaySpec) =>
  (): Task =>
    withFw(
      rayDiagramTask({
        question: s.q,
        element: 'convexLens',
        mode: s.mode,
        objectDistance: s.g,
        objectHeight: s.h,
        focalLength: s.f,
        ...(s.rays ? { rays: s.rays } : {}),
        solution: s.solution,
        explanation: s.why,
        dedupeKey: K + s.key,
      }),
      s.fw,
    )

// ─── ph-j12gk-lb2-brennweite: Brennweite bestimmen ────────────────────────────

const brennweite: Topic['generate'] = mixedVariants(
  val({
    key: 'bw-bessel-f',
    q: 'Bei einem Besselversuch steht der Gegenstand 100,0 cm vom Schirm entfernt. Eine Sammellinse erzeugt auf dem Schirm in zwei Stellungen ein scharfes Bild; die Stellungen liegen 40,0 cm auseinander. Berechne die Brennweite der Linse. Gib das Ergebnis in cm an.',
    value: 21,
    unit: 'cm',
    eps: 0.2,
    why: 'Mit e = 100,0 cm und d = 40,0 cm folgt f = (e² − d²) / (4·e) = (10 000 cm² − 1 600 cm²) / 400 cm = 8 400 cm² / 400 cm = 21,0 cm.',
    fw: 'Beim Besselverfahren hält man den Abstand e zwischen Gegenstand und Schirm fest und sucht die beiden Linsenstellungen mit scharfem Bild. Aus e und dem Abstand d der beiden Stellungen ergibt sich die Brennweite mit f = (e² − d²) / (4·e); die Lage der Linsenmitte muss man dabei nicht kennen.',
  }),
  val({
    key: 'bw-bessel-d',
    q: 'Eine Sammellinse hat die Brennweite 20,0 cm. Gegenstand und Schirm stehen 90,0 cm auseinander. Um wie viel cm muss man die Linse zwischen den beiden Stellungen mit scharfem Bild verschieben?',
    value: 30,
    unit: 'cm',
    eps: 0.3,
    why: 'Aus f = (e² − d²) / (4·e) folgt d² = e² − 4·e·f = 8 100 cm² − 7 200 cm² = 900 cm². Also ist d = 30,0 cm.',
    fw: 'Die Bessel-Beziehung f = (e² − d²) / (4·e) lässt sich nach dem Verschiebeweg d umstellen. Dabei muss e größer als 4·f sein, sonst gibt es keine zwei Stellungen mit scharfem Bild.',
  }),
  mc({
    key: 'bw-bessel-bedingung',
    q: 'Beim Besselverfahren wird der Abstand e zwischen Gegenstand und Schirm schrittweise verkleinert. Was beobachtet man, wenn e genau gleich 4·f wird?',
    right: 'Die beiden scharfen Linsenstellungen fallen in eine einzige Stellung zusammen.',
    wrong: [
      'Die beiden scharfen Linsenstellungen rücken genau um eine Brennweite auseinander.',
      'Auf dem Schirm entsteht ein Bild, das in jeder Linsenstellung scharf ist.',
      'Die Linse muss nun genau am Schirm stehen, damit das Bild scharf bleibt.',
    ],
    why: 'Mit d = √(e² − 4·e·f) wird d = 0, sobald e = 4·f ist. Dann gibt es nur noch eine Stellung (g = b = 2·f), und das Bild ist genauso groß wie der Gegenstand. Bei kleinerem e entsteht auf dem Schirm überhaupt kein scharfes Bild mehr.',
    fw: 'Die Abbildungsgleichung liefert für feste Entfernung e zwischen Gegenstand und Schirm höchstens zwei Linsenstellungen mit scharfem Bild. Je kleiner e ist, desto näher liegen sie beieinander.',
  }),
  nl({
    key: 'bw-bessel-numberline',
    q: 'Vier verschiedene Sammellinsen werden nach Bessel vermessen. Dabei wurden folgende Abstände e zwischen Gegenstand und Schirm sowie Verschiebewege d gemessen: Linse A: e = 80 cm, d = 40 cm; Linse B: e = 100 cm, d = 60 cm; Linse C: e = 90 cm, d = 30 cm; Linse D: e = 120 cm, d = 60 cm. Wie groß ist jeweils die Brennweite in cm?',
    min: 14,
    max: 24,
    step: 2,
    labelEvery: 5,
    snap: 0.5,
    items: [
      { id: 'a', label: 'A', value: 15 },
      { id: 'b', label: 'B', value: 16 },
      { id: 'c', label: 'C', value: 20 },
      { id: 'd', label: 'D', value: 22.5 },
    ],
    solution: 'A: 15 cm, B: 16 cm, C: 20 cm, D: 22,5 cm',
    why: 'Mit f = (e² − d²) / (4·e): A: (6 400 − 1 600) / 320 = 15 cm; B: (10 000 − 3 600) / 400 = 16 cm; C: (8 100 − 900) / 360 = 20 cm; D: (14 400 − 3 600) / 480 = 22,5 cm.',
    fw: 'Beim Besselverfahren ergibt sich die Brennweite aus dem Abstand e zwischen Gegenstand und Schirm und der Verschiebung d der Linse: f = (e² − d²) / (4·e). Alle Längen werden in derselben Einheit eingesetzt.',
    instruction: 'Ziehe jede Linsenmarke auf die Brennweite in cm.',
  }),
  mc({
    key: 'bw-autokoll-prinzip',
    q: 'Bei der Autokollimation steht hinter der Sammellinse ein Planspiegel. Neben dem beleuchteten Gegenstand erscheint ein scharfes, umgekehrtes Bild. Was gilt dann für den Abstand zwischen Gegenstand und Linse?',
    right: 'Er stimmt mit der Brennweite überein, weil das Licht hinter der Linse parallel läuft.',
    wrong: [
      'Er stimmt mit der doppelten Brennweite überein, weil Hin- und Rückweg zusammenzählen.',
      'Er hängt allein vom Abstand des Planspiegels zur Linse ab und sagt nichts über f aus.',
      'Er ist kleiner als die Brennweite, weil das Bild virtuell hinter dem Spiegel liegt.',
    ],
    why: 'Steht der Gegenstand in der Brennebene, verlässt das Licht jedes Gegenstandspunkts die Linse als paralleles Bündel. Der Planspiegel wirft es unverändert zurück, die Linse vereinigt es wieder in der Brennebene neben dem Gegenstand. Der gemessene Abstand Gegenstand–Linsenmitte ist deshalb die Brennweite.',
    fw: 'Ein Gegenstand in der Brennebene einer Sammellinse sendet hinter der Linse ein paralleles Lichtbündel aus. Trifft dieses Bündel senkrecht auf einen Planspiegel, läuft es auf demselben Weg zurück, und die Linse bündelt es wieder.',
  }),
  srt({
    key: 'bw-autokoll-ablauf',
    q: 'Ordne die Schritte einer Brennweitenbestimmung durch Autokollimation in der richtigen Reihenfolge.',
    inOrder: [
      'Gegenstand beleuchten und die Linse davor auf die optische Bank setzen',
      'Planspiegel dicht hinter die Linse stellen',
      'Linse verschieben, bis neben dem Gegenstand ein scharfes Bild erscheint',
      'Abstand zwischen Gegenstand und Linsenmitte messen',
    ],
    why: 'Zuerst baut man Gegenstand und Linse auf und stellt den Planspiegel dahinter. Dann verschiebt man die Linse, bis das Spiegelbild neben dem Gegenstand scharf ist. Erst danach wird der Abstand gemessen; er ist die Brennweite.',
    fw: 'Bei der Autokollimation braucht man keinen Schirm hinter der Linse: Der Planspiegel schickt das Licht zurück, und man beurteilt die Schärfe des Bildes in der Ebene des Gegenstands. Gemessen wird nur ein einziger Abstand.',
  }),
  val({
    key: 'bw-kombination',
    q: 'Zwei Sammellinsen mit den Brennweiten 20 cm und 30 cm stehen unmittelbar hintereinander, ihr Abstand wird vernachlässigt. Welche Brennweite hat die Kombination? Gib das Ergebnis in cm an.',
    value: 12,
    unit: 'cm',
    eps: 0.2,
    why: 'Die Brechkräfte addieren sich: D = 1/0,20 m + 1/0,30 m = 5,0 dpt + 3,33 dpt = 8,33 dpt. Daraus folgt f = 1/D = 0,12 m = 12 cm.',
    fw: 'Dicht hintereinander stehende dünne Linsen wirken wie eine einzige Linse, deren Brechkraft die Summe der Einzelbrechkräfte ist. Die Brechkraft ist D = 1/f; sie wird in Dioptrien (1 dpt = 1/m) angegeben.',
  }),
  val({
    key: 'bw-bessel-brechkraft',
    q: 'Bei einem Besselversuch steht der Gegenstand 1,20 m vom Schirm entfernt. Die beiden Linsenstellungen mit scharfem Bild liegen 0,80 m auseinander. Welche Brechkraft hat die Linse? Gib das Ergebnis in dpt an (1 dpt = 1/m).',
    value: 6,
    unit: 'dpt',
    eps: 0.1,
    why: 'Mit e = 1,20 m und d = 0,80 m folgt f = (e² − d²) / (4·e) = (1,44 m² − 0,64 m²) / 4,80 m = 0,1667 m. Die Brechkraft ist D = 1/f = 6,0 dpt.',
    fw: 'Die Brechkraft einer Linse ist der Kehrwert ihrer Brennweite in Metern, D = 1/f, Einheit Dioptrie (1 dpt = 1/m). Die Brennweite erhält man beim Besselverfahren aus dem Abstand e zwischen Gegenstand und Schirm und dem Verschiebeweg d der Linse.',
  }),
  pm({
    key: 'bw-verfahren-pm',
    q: 'Ordne jedem Verfahren zur Brennweitenbestimmung sein Merkmal zu.',
    pairs: [
      ['Einzelmessung mit Abbildungsgleichung', 'Gegenstandsweite und Bildweite müssen beide von der Linsenmitte aus gemessen werden.'],
      ['Besselverfahren', 'Nur Abstand Gegenstand–Schirm und Verschiebung der Linse gehen in die Rechnung ein.'],
      ['Autokollimation', 'Ein Planspiegel ersetzt den Schirm; nur ein Abstand wird gemessen.'],
      ['Diagramm 1/b über 1/g', 'Viele Messpunkte werden gemeinsam durch eine Ausgleichsgerade ausgewertet.'],
    ],
    why: 'Bei der Einzelmessung hängt das Ergebnis von der Lage der Linsenmitte ab. Das Besselverfahren braucht nur e und d. Die Autokollimation liefert f direkt als Abstand. Im 1/b-1/g-Diagramm mittelt die Ausgleichsgerade über viele Messpunkte.',
    fw: 'Es gibt mehrere Praktikumsverfahren, um die Brennweite einer Sammellinse zu bestimmen. Sie unterscheiden sich darin, welche Größen gemessen werden und wie stark Ablesefehler eingehen.',
  }),
  ms({
    key: 'bw-bessel-ms',
    q: 'Welche Aussagen zum Besselverfahren sind richtig?',
    right: [
      'In beiden Linsenstellungen entsteht auf dem Schirm ein reelles, umgekehrtes Bild.',
      'Ein Bild ist vergrößert, das andere verkleinert.',
      'Gemessen werden der Abstand e und der Verschiebeweg d der Linse.',
    ],
    wrong: [
      'Das Bild ist in beiden Stellungen gleich groß.',
      'Die Linse muss genau in der Mitte zwischen Gegenstand und Schirm stehen.',
      'Der Abstand e darf beliebig klein sein, auch kleiner als 4·f.',
    ],
    why: 'Beide Stellungen gehören zu vertauschten Werten von g und b: Ist g groß und b klein, ist das Bild verkleinert, bei vertauschten Weiten vergrößert. Gemessen werden nur e und d. Die Mittelstellung ergibt nur im Sonderfall e = 4·f ein scharfes Bild, und für e < 4·f gibt es gar keines.',
    fw: 'Die Abbildungsgleichung 1/f = 1/g + 1/b verknüpft Gegenstandsweite g und Bildweite b. Beim Besselverfahren bleibt die Summe e = g + b konstant, die Linse wird zwischen zwei Stellungen mit scharfem Bild verschoben.',
  }),
  val({
    key: 'bw-fenster',
    q: 'Eine Sammellinse bildet ein 8,00 m entferntes Fenster scharf auf einem Schirm ab. Der Schirm steht 15,3 cm hinter der Linse. Berechne die Brennweite mit der Abbildungsgleichung. Gib das Ergebnis in cm an.',
    value: 15,
    unit: 'cm',
    eps: 0.15,
    why: 'Mit g = 800 cm und b = 15,3 cm folgt f = g·b / (g + b) = 800 cm · 15,3 cm / 815,3 cm = 15,0 cm.',
    fw: 'Aus 1/f = 1/g + 1/b folgt f = g·b / (g + b). Bei sehr weit entfernten Gegenständen ist 1/g klein, und die Bildweite liegt nahe an der Brennweite.',
  }),
  mc({
    key: 'bw-fenster-naeherung',
    q: 'Für eine schnelle Abschätzung setzt man die Brennweite einer Sammellinse gleich der Bildweite eines sehr weit entfernten Gegenstands. Wie liegt dieser Schätzwert zur tatsächlichen Brennweite?',
    right: 'Etwas zu groß, weil die Bildweite eines endlich fernen Gegenstands größer als f ist.',
    wrong: [
      'Etwas zu klein, weil das Bild eines nahen Gegenstands näher an der Linse liegt.',
      'Genau richtig, weil weit entfernte Gegenstände immer in der Brennebene abgebildet werden.',
      'Mal zu groß, mal zu klein, weil das vom Vorzeichen der Linsenstärke abhängt.',
    ],
    why: 'Aus 1/b = 1/f − 1/g folgt 1/b < 1/f, also b > f. Je weiter der Gegenstand entfernt ist, desto kleiner wird der Unterschied. Der Schätzwert ist daher immer ein wenig zu groß.',
    fw: 'Nur für einen unendlich weit entfernten Gegenstand liegt das Bild genau in der Brennebene. Für endliche Gegenstandsweiten liefert die Abbildungsgleichung eine etwas größere Bildweite.',
  }),
  mc({
    key: 'bw-ausreisser',
    q: 'Bei einer Sammellinse wurden vier Paare aus Gegenstandsweite g und Bildweite b gemessen: (30 cm | 60 cm), (36 cm | 45 cm), (45 cm | 36 cm) und (50 cm | 50 cm). Drei Paare ergeben dieselbe Brennweite. Welches Paar passt nicht dazu?',
    right: '(50 cm | 50 cm), es ergibt eine deutlich größere Brennweite.',
    wrong: [
      '(30 cm | 60 cm), es ergibt eine deutlich kleinere Brennweite.',
      '(36 cm | 45 cm), es ergibt eine deutlich kleinere Brennweite.',
      '(45 cm | 36 cm), es ergibt eine deutlich größere Brennweite.',
    ],
    why: 'Aus f = g·b / (g + b) folgt für die ersten drei Paare jeweils 20 cm. Das Paar (50 cm | 50 cm) ergibt 25 cm und fällt heraus. Es lohnt sich, solche Ausreißer zu prüfen: Hier wurde vermutlich die Bildschärfe falsch beurteilt.',
    fw: 'Jedes Messpaar (g | b) liefert über f = g·b / (g + b) einen eigenen Wert für die Brennweite. Weicht ein Wert deutlich von den übrigen ab, prüft man diese Messung zuerst.',
  }),
  val({
    key: 'bw-zerstreuung',
    q: 'Eine Zerstreuungslinse lässt sich nicht allein auf einem Schirm vermessen. Man setzt sie dicht hinter eine Sammellinse mit f = 10 cm. Die Kombination wirkt wie eine Sammellinse mit der Brennweite 25 cm. Wie groß ist der Betrag der Brennweite der Zerstreuungslinse? Gib das Ergebnis in cm an.',
    value: 16.7,
    unit: 'cm',
    eps: 0.25,
    why: 'Die Brechkräfte addieren sich: 1/25 cm = 1/10 cm + 1/f₂. Daraus folgt 1/f₂ = −3/50 cm, also f₂ = −16,7 cm. Der Betrag der Brennweite ist 16,7 cm; das negative Vorzeichen kennzeichnet die Zerstreuungslinse.',
    fw: 'Bei dicht hintereinander stehenden Linsen addieren sich die Brechkräfte D = 1/f. Eine Zerstreuungslinse hat eine negative Brechkraft und verkleinert dadurch die Gesamtbrechkraft der Kombination.',
  }),
  ce({
    key: 'bw-bessel-ce',
    q: 'Ordne jeder Änderung am Besselversuch die Wirkung auf die beiden scharfen Linsenstellungen zu.',
    pairs: [
      ['Der Abstand e wird bis auf 4·f verkleinert.', 'Die zwei Stellungen fallen zu einer zusammen.'],
      ['Der Abstand e wird bei derselben Linse vergrößert.', 'Der Abstand d der zwei Stellungen wird größer.'],
      ['Bei gleichem e wird eine Linse mit größerer Brennweite eingesetzt.', 'Der Abstand d der zwei Stellungen wird kleiner.'],
      ['Der Abstand e wird kleiner als 4·f gewählt.', 'In keiner Stellung entsteht ein scharfes Bild.'],
    ],
    why: 'Aus d = √(e² − 4·e·f) folgt: d wächst mit e und sinkt mit wachsendem f. Bei e = 4·f ist d = 0, bei e < 4·f ist der Radikand negativ, es gibt keine Lösung.',
    fw: 'Der Verschiebeweg d ist durch d = √(e² − 4·e·f) festgelegt. Daran liest man ab, wie sich Änderungen von e oder f auf die beiden scharfen Stellungen auswirken.',
    leftTitle: 'Änderung',
    rightTitle: 'Wirkung',
  }),
  mc({
    key: 'bw-bessel-bilder',
    q: 'Beim Besselverfahren werden in den beiden Linsenstellungen die Bildhöhen B₁ und B₂ gemessen. Welcher Zusammenhang mit der Gegenstandshöhe G gilt?',
    right: 'G ist das geometrische Mittel der beiden Bildhöhen, also G = √(B₁·B₂).',
    wrong: [
      'G ist das arithmetische Mittel der beiden Bildhöhen, also G = (B₁ + B₂) / 2.',
      'G ist die Differenz der beiden Bildhöhen, also G = B₁ − B₂.',
      'G ist der Quotient der beiden Bildhöhen, also G = B₁ / B₂.',
    ],
    why: 'In der ersten Stellung gilt B₁/G = b/g, in der zweiten B₂/G = g/b. Das Produkt ist B₁·B₂/G² = 1, also G = √(B₁·B₂). Mit B₁ = 36 mm und B₂ = 9 mm ergäbe sich zum Beispiel G = 18 mm.',
    fw: 'Der Abbildungsmaßstab ist das Verhältnis von Bildhöhe zu Gegenstandshöhe und gleich b/g. Beim Besselverfahren steht der Schirm fest, nur die Linse wird zwischen zwei Stellungen mit scharfem Bild verschoben.',
  }),
  ray({
    key: 'bw-ray-parallel',
    q: 'Eine Sammellinse mit der Brennweite 3 cm (1 Kästchen = 1 cm; F und F\' sind markiert) bildet einen 2 cm hohen Pfeil ab, der 6 cm vor der Linse steht. Zeichne hinter der Linse den Parallelstrahl und den Mittelpunktstrahl, die von der Pfeilspitze ausgehen.',
    mode: 'construct',
    g: 6,
    h: 2,
    f: 3,
    rays: ['parallel', 'central'],
    solution: 'Der Parallelstrahl schneidet die Achse im Brennpunkt F\' (3 Kästchen hinter der Linse); der Mittelpunktstrahl läuft ungebrochen weiter. Beide treffen sich im Bild.',
    why: 'Der Parallelstrahl wird zum bildseitigen Brennpunkt F\' gebrochen und schneidet die Achse deshalb genau im Abstand f hinter der Linse. Der Mittelpunktstrahl geht ungebrochen durch die Linsenmitte. Beide schneiden sich 6 Kästchen hinter der Linse und 2 Kästchen unter der Achse.',
    fw: 'Ein Strahl, der parallel zur optischen Achse auf eine Sammellinse trifft, läuft hinter der Linse durch den bildseitigen Brennpunkt. Der Abstand dieses Punktes von der Linse ist die Brennweite.',
  }),
)

// ─── ph-j12gk-lb2-bild: reelle und virtuelle Bilder ───────────────────────────

const bild: Topic['generate'] = mixedVariants(
  ray({
    key: 'bild-ray-objektiv',
    q: 'Das Objektiv eines Modellmikroskops ist eine Sammellinse mit der Brennweite 2 cm (1 Kästchen = 1 cm; F und F\' sind markiert). Das Präparat (Pfeil, 2 cm hoch) steht 3 cm vor dem Objektiv. Markiere die Lage des Bildes der Pfeilspitze (Zwischenbild).',
    mode: 'image',
    g: 3,
    h: 2,
    f: 2,
    solution: 'Das Zwischenbild der Pfeilspitze liegt 6 Kästchen hinter der Linse und 4 Kästchen unter der Achse.',
    why: 'Aus 1/b = 1/f − 1/g = 1/2 cm − 1/3 cm = 1/6 cm folgt b = 6 cm. Der Abbildungsmaßstab b/g = 2 macht das reelle, umgekehrte Zwischenbild doppelt so hoch wie das Präparat: 4 cm unter der Achse.',
    fw: 'Die Lage des Bildes folgt aus der Abbildungsgleichung 1/f = 1/g + 1/b, seine Größe aus dem Abbildungsmaßstab B/G = b/g. Ein positives Ergebnis für b bedeutet, dass das Bild hinter der Linse liegt.',
  }),
  ray({
    key: 'bild-ray-lupe',
    q: 'Eine Lupe ist eine Sammellinse mit der Brennweite 6 cm (1 Kästchen = 1 cm; F und F\' sind markiert). Eine Briefmarkenzacke (Pfeil, 1 cm hoch) liegt 3 cm vor der Lupe. Markiere die Lage des Bildes der Pfeilspitze.',
    mode: 'image',
    g: 3,
    h: 1,
    f: 6,
    solution: 'Das Bild der Pfeilspitze liegt 6 Kästchen vor der Linse (auf der Gegenstandsseite) und 2 Kästchen über der Achse.',
    why: 'Aus 1/b = 1/6 cm − 1/3 cm = −1/6 cm folgt b = −6 cm: Das Bild ist virtuell und liegt 6 cm vor der Lupe. Der Maßstab |b|/g = 2 macht es aufrecht und doppelt so hoch, die Spitze liegt 2 cm über der Achse.',
    fw: 'Die Lage des Bildes folgt aus 1/f = 1/g + 1/b. Ein negatives Ergebnis für b bedeutet, dass das Bild auf der Gegenstandsseite der Linse liegt und die Höhe sich aus dem Maßstab |b|/g ergibt.',
  }),
  ray({
    key: 'bild-ray-foto',
    q: 'Das Objektiv einer Modellkamera ist eine Sammellinse mit der Brennweite 2 cm (1 Kästchen = 1 cm; F und F\' sind markiert). Ein Modellbaum (Pfeil, 4 cm hoch) steht 6 cm vor dem Objektiv. Markiere die Lage des Bildes der Baumspitze.',
    mode: 'image',
    g: 6,
    h: 4,
    f: 2,
    solution: 'Das Bild der Baumspitze liegt 3 Kästchen hinter der Linse und 2 Kästchen unter der Achse.',
    why: 'Aus 1/b = 1/2 cm − 1/6 cm = 1/3 cm folgt b = 3 cm. Der Maßstab b/g = 0,5 liefert ein halb so hohes, umgekehrtes, reelles Bild: 2 cm unter der Achse.',
    fw: 'Die Lage des Bildes folgt aus 1/f = 1/g + 1/b, die Bildhöhe aus B/G = b/g. Ein reelles Bild liegt hinter der Linse und steht gegenüber dem Gegenstand auf dem Kopf.',
  }),
  ray({
    key: 'bild-ray-konstruktion-lupe',
    q: 'Die Lupe mit der Brennweite 6 cm (1 Kästchen = 1 cm; F und F\' sind markiert) steht 3 cm vor einem Pfeil von 1 cm Höhe. Zeichne hinter der Linse den Brennpunktstrahl und den Mittelpunktstrahl, die von der Pfeilspitze ausgehen.',
    mode: 'construct',
    g: 3,
    h: 1,
    f: 6,
    rays: ['focal', 'central'],
    solution: 'Der Brennpunktstrahl verläuft hinter der Linse parallel zur Achse, der Mittelpunktstrahl ungebrochen. Beide laufen auseinander.',
    why: 'Der Brennpunktstrahl scheint vom Brennpunkt F auszugehen und verlässt die Linse parallel zur Achse (in 2 Kästchen Höhe). Der Mittelpunktstrahl geht ungebrochen durch die Linsenmitte. Die Strahlen divergieren; ihre rückwärtigen Verlängerungen schneiden sich 6 Kästchen vor der Linse im virtuellen Bild.',
    fw: 'Für die Konstruktion nutzt man ausgezeichnete Strahlen: Der Mittelpunktstrahl bleibt ungebrochen, der Brennpunktstrahl verlässt die Linse parallel zur optischen Achse. Aus den Schnittpunkten der Strahlen oder ihrer Verlängerungen folgt das Bild.',
  }),
  val({
    key: 'bild-massstab-sensor',
    q: 'Eine Kamera nimmt eine 1,80 m große Person aus 4,5 m Entfernung auf. Auf dem Sensor ist das Bild 12 mm hoch. Wie weit hinter der Linse liegt der Sensor? Gib das Ergebnis in cm an.',
    value: 3,
    unit: 'cm',
    eps: 0.05,
    why: 'Der Abbildungsmaßstab ist B/G = 12 mm / 1800 mm = 1/150. Wegen B/G = b/g gilt b = g/150 = 450 cm / 150 = 3,0 cm.',
    fw: 'Bei der Abbildung durch eine Linse ist der Abbildungsmaßstab das Verhältnis von Bildhöhe zu Gegenstandshöhe. Er stimmt mit dem Verhältnis von Bildweite zu Gegenstandsweite überein.',
  }),
  val({
    key: 'bild-lupe-f',
    q: 'Eine Lupe soll bei entspannt betrachtetem Bild eine 10-fache Winkelvergrößerung liefern. Die deutliche Sehweite beträgt 25 cm. Welche Brennweite braucht die Lupe? Gib das Ergebnis in cm an.',
    value: 2.5,
    unit: 'cm',
    eps: 0.05,
    why: 'Mit Γ = s₀ / f folgt f = s₀ / Γ = 25 cm / 10 = 2,5 cm.',
    fw: 'Die Winkelvergrößerung einer Lupe vergleicht den Sehwinkel mit Lupe und den Sehwinkel ohne Lupe in der deutlichen Sehweite s₀ = 25 cm. Bei entspanntem Auge steht der Gegenstand in der Brennebene, und es gilt Γ = s₀ / f.',
  }),
  val({
    key: 'bild-mikroskop-gamma',
    q: 'Ein Mikroskop hat ein Objektiv mit dem Abbildungsmaßstab 40 und ein Okular mit der Brennweite 25 mm. Das Okular wirkt wie eine Lupe, das Bild wird bei entspanntem Auge betrachtet (s₀ = 250 mm). Welche Gesamtvergrößerung hat das Mikroskop?',
    value: 400,
    unit: '',
    eps: 6,
    why: 'Das Okular vergrößert mit Γ_Ok = s₀ / f_Ok = 250 mm / 25 mm = 10. Die Gesamtvergrößerung ist das Produkt: Γ = β_Ob · Γ_Ok = 40 · 10 = 400.',
    fw: 'Beim Mikroskop erzeugt das Objektiv ein vergrößertes reelles Zwischenbild, das Okular betrachtet es wie eine Lupe. Die Gesamtvergrößerung ist das Produkt aus dem Abbildungsmaßstab des Objektivs und der Winkelvergrößerung des Okulars.',
  }),
  val({
    key: 'bild-virtuell-bildweite',
    q: 'Ein Gegenstand steht 6,0 cm vor einer Sammellinse mit der Brennweite 8,0 cm. Wie weit liegt das Bild vor der Linse, also auf der Gegenstandsseite? Gib den Abstand in cm an.',
    value: 24,
    unit: 'cm',
    eps: 0.3,
    why: 'Aus 1/b = 1/f − 1/g = 1/8 cm − 1/6 cm = −1/24 cm folgt b = −24 cm. Das negative Vorzeichen bedeutet: virtuelles Bild, 24 cm vor der Linse. Der Maßstab beträgt 24/6 = 4.',
    fw: 'In der Abbildungsgleichung 1/f = 1/g + 1/b bedeutet eine negative Bildweite ein virtuelles Bild auf der Gegenstandsseite der Linse. Es entsteht, wenn der Gegenstand innerhalb der einfachen Brennweite steht.',
  }),
  nl({
    key: 'bild-numberline-massstab',
    q: 'Eine Sammellinse mit der Brennweite 12 cm bildet einen Gegenstand scharf ab. Der Gegenstand steht nacheinander im Abstand 18 cm, 24 cm, 36 cm und 60 cm vor der Linse. Wie groß ist jeweils der Abbildungsmaßstab B/G?',
    min: 0,
    max: 2.5,
    step: 0.5,
    labelEvery: 5,
    snap: 0.25,
    items: [
      { id: 'g18', label: 'g=18cm', value: 2 },
      { id: 'g24', label: 'g=24cm', value: 1 },
      { id: 'g36', label: 'g=36cm', value: 0.5 },
      { id: 'g60', label: 'g=60cm', value: 0.25 },
    ],
    solution: 'g = 18 cm: 2; g = 24 cm: 1; g = 36 cm: 0,5; g = 60 cm: 0,25',
    why: 'Die Bildweiten sind b = 36 cm, 24 cm, 18 cm und 15 cm. Mit B/G = b/g ergeben sich die Maßstäbe 2, 1, 0,5 und 0,25. Bei g = 2·f = 24 cm ist das Bild genauso groß wie der Gegenstand.',
    fw: 'Aus der Abbildungsgleichung 1/f = 1/g + 1/b bestimmt man zuerst die Bildweite. Der Abbildungsmaßstab ist dann B/G = b/g.',
    instruction: 'Ziehe jede Marke auf den passenden Abbildungsmaßstab.',
  }),
  bar({
    key: 'bild-bar-bildhoehe',
    q: 'Ein 4,0 cm hoher Gegenstand wird mit einer Sammellinse (f = 10 cm) abgebildet und steht im Abstand 15 cm, 20 cm, 30 cm und 50 cm vor der Linse. Baue das Säulendiagramm: Wie hoch ist jeweils das Bild?',
    categories: ['g = 15 cm', 'g = 20 cm', 'g = 30 cm', 'g = 50 cm'],
    data: [8, 4, 2, 1],
    yMax: 8,
    step: 1,
    yLabel: 'Bildhöhe B in cm',
    solution: '8 cm, 4 cm, 2 cm und 1 cm',
    why: 'Die Bildweiten sind b = 30 cm, 20 cm, 15 cm und 12,5 cm. Mit B = G · b/g ergeben sich 8 cm, 4 cm, 2 cm und 1 cm. Je weiter der Gegenstand entfernt ist, desto kleiner wird das reelle Bild.',
    fw: 'Die Bildhöhe folgt aus der Gegenstandshöhe und dem Abbildungsmaßstab B = G · b/g. Die Bildweite b erhält man zuvor aus der Abbildungsgleichung.',
  }),
  mc({
    key: 'bild-mikroskop-endbild',
    q: 'Beim Mikroskop erzeugt das Objektiv ein Zwischenbild, das Okular wirkt wie eine Lupe. Welche Eigenschaften hat das Endbild, das man im Okular sieht?',
    right: 'virtuell, vergrößert und gegenüber dem Präparat umgekehrt',
    wrong: [
      'reell, vergrößert und gegenüber dem Präparat aufrecht',
      'virtuell, vergrößert und gegenüber dem Präparat aufrecht',
      'reell, verkleinert und gegenüber dem Präparat umgekehrt',
    ],
    why: 'Das Objektiv liefert ein reelles, umgekehrtes, vergrößertes Zwischenbild. Das Okular betrachtet es wie eine Lupe und erzeugt davon ein virtuelles, vergrößertes Bild, das die Orientierung des Zwischenbildes behält. Gegenüber dem Präparat bleibt das Endbild also umgekehrt.',
    fw: 'Eine Lupe erzeugt von einem Gegenstand innerhalb ihrer Brennweite ein virtuelles, aufrechtes, vergrößertes Bild. Beim Mikroskop ist der Gegenstand dieser Lupe das Zwischenbild des Objektivs.',
  }),
  mc({
    key: 'bild-sehwinkel',
    q: 'Warum erscheint ein kleiner Gegenstand beim Blick durch eine Lupe größer als mit bloßem Auge in der deutlichen Sehweite?',
    right: 'Das virtuelle Bild erscheint unter einem größeren Sehwinkel als der Gegenstand.',
    wrong: [
      'Die Lupe vergrößert den Gegenstand, indem sie ihn tatsächlich auf dem Schirm abbildet.',
      'Die Lupe verändert die Größe der Netzhaut, auf der das Bild entsteht.',
      'Das Licht des Gegenstands wird in der Lupe heller und deshalb größer wahrgenommen.',
    ],
    why: 'Die scheinbare Größe hängt vom Sehwinkel ab. Der Gegenstand in 25 cm Entfernung erscheint unter einem kleinen Winkel, sein virtuelles Bild in der Lupe unter einem größeren. Die Lupe erzeugt kein reelles Bild auf einem Schirm.',
    fw: 'Wie groß wir einen Gegenstand empfinden, bestimmt der Winkel, unter dem wir ihn sehen. Optische Instrumente vergrößern in diesem Sinn den Sehwinkel; sie ändern nicht die tatsächliche Größe des Gegenstands.',
  }),
  mc({
    key: 'bild-im-brennpunkt',
    q: 'Ein Gegenstand steht genau im gegenstandsseitigen Brennpunkt einer Sammellinse. Was geschieht mit dem Licht hinter der Linse?',
    right: 'Es verlässt die Linse parallel; auf einem Schirm entsteht kein scharfes Bild.',
    wrong: [
      'Es wird auf einen Punkt in der Brennebene hinter der Linse gebündelt.',
      'Es bildet ein scharfes, gleich großes Bild im Abstand der doppelten Brennweite.',
      'Es läuft stark auseinander und erzeugt dadurch ein virtuelles Bild vor der Linse.',
    ],
    why: 'Mit g = f wird 1/b = 1/f − 1/g = 0, die Bildweite geht gegen unendlich. Die Strahlen eines Gegenstandspunkts verlassen die Linse parallel. Das Bild liegt im Unendlichen; ein Schirm in endlicher Entfernung zeigt kein scharfes Bild.',
    fw: 'Der Gegenstand wechselt beim Überschreiten der einfachen Brennweite von reeller zu virtueller Abbildung. Welche Art von Bild entsteht, entscheidet sich also an dieser Grenze.',
  }),
  mc({
    key: 'bild-planspiegel',
    q: 'Eine Kerze steht 40 cm vor einem Planspiegel. Wo liegt ihr Spiegelbild, und von welcher Art ist es?',
    right: '40 cm hinter dem Spiegel; es ist virtuell, aufrecht und genauso groß wie die Kerze.',
    wrong: [
      '40 cm hinter dem Spiegel; es ist reell, umgekehrt und genauso groß wie die Kerze.',
      '20 cm hinter dem Spiegel; es ist virtuell, aufrecht und halb so groß wie die Kerze.',
      '40 cm vor dem Spiegel; es ist reell, aufrecht und genauso groß wie die Kerze.',
    ],
    why: 'Das Spiegelbild liegt symmetrisch zum Spiegel, also ebenso weit hinter wie die Kerze davor. Das Licht kommt nur scheinbar von dort; es lässt sich nicht auf einem Schirm auffangen. Deshalb ist das Bild virtuell, aufrecht und genauso groß.',
    fw: 'Ein virtuelles Bild entsteht dort, wo sich die rückwärtigen Verlängerungen der Strahlen schneiden, nicht die Strahlen selbst. Ein Planspiegel erzeugt ein solches Bild symmetrisch zur Spiegelfläche.',
  }),
  ms({
    key: 'bild-ms-virtuell',
    q: 'Ein Schmuckstein wird durch eine Sammellinse als virtuelles Bild betrachtet. Welche Aussagen zu diesem Bild sind richtig?',
    right: [
      'Hinter der Linse laufen die Strahlen auseinander; nur ihre Verlängerungen schneiden sich.',
      'Das Bild lässt sich nicht auf einem Schirm auffangen, aber mit dem Auge durch die Linse betrachten.',
      'Es entsteht, wenn der Gegenstand innerhalb der einfachen Brennweite steht.',
    ],
    wrong: [
      'Es entsteht nur an Spiegeln, niemals an Linsen.',
      'Es ist immer verkleinert gegenüber dem Gegenstand.',
      'Eine Kamera kann ein virtuelles Bild grundsätzlich nicht aufnehmen.',
    ],
    why: 'Ein virtuelles Bild entsteht auch bei Linsen, nämlich für g < f; dort ist es aufrecht und vergrößert. Weil das Licht tatsächlich auseinanderläuft, lässt es sich nicht mit einem Schirm auffangen. Das Auge oder eine Kamera erzeugen aber ihrerseits ein reelles Bild davon.',
    fw: 'Bei einem reellen Bild laufen die Lichtstrahlen wirklich zusammen, bei einem virtuellen scheinen sie nur von einem Punkt auszugehen. Welche Art entsteht, hängt von der Gegenstandsweite im Vergleich zur Brennweite ab.',
  }),
  pm({
    key: 'bild-pm-geraete',
    q: 'Ordne jedem optischen Gerät die Art des Bildes zu, das es für den Betrachter bzw. auf dem Empfänger erzeugt.',
    pairs: [
      ['Lupe', 'virtuell, aufrecht, vergrößert'],
      ['Beamer', 'reell, umgekehrt, vergrößert auf der Leinwand'],
      ['Auge', 'reell, umgekehrt, verkleinert auf der Netzhaut'],
      ['Zerstreuungslinse', 'virtuell, aufrecht, verkleinert'],
    ],
    why: 'Die Lupe nutzt g < f und erzeugt ein virtuelles Bild. Der Beamer bildet ein kleines Dia bzw. Display vergrößert reell auf der Leinwand ab, das Auge verkleinert reell auf die Netzhaut. Eine Zerstreuungslinse liefert immer ein virtuelles, aufrechtes, verkleinertes Bild.',
    fw: 'Ob ein Bild reell oder virtuell ist und wie groß es wird, hängt von der Linsenart und von der Gegenstandsweite im Vergleich zur Brennweite ab. Ein reelles Bild lässt sich auf einem Schirm auffangen.',
  }),
  ce({
    key: 'bild-ce-gegenstandsweite',
    q: 'Ordne jeder Änderung an der Anordnung die Folge für das Bild einer Sammellinse zu.',
    pairs: [
      ['Der Gegenstand wird von 3f auf 2f an die Linse herangerückt.', 'Das reelle Bild entfernt sich von der Linse und wird größer.'],
      ['Der Gegenstand wird von knapp außerhalb auf knapp innerhalb von f verschoben.', 'Das reelle Bild wandert ins Unendliche, danach entsteht ein virtuelles Bild.'],
      ['Der Schirm wird aus der Bildebene ein Stück nach hinten verschoben.', 'Auf dem Schirm erscheint ein unscharfes Bild, die Lage des Bildes selbst bleibt gleich.'],
      ['Die Gegenstandsweite wird verdoppelt, sie bleibt größer als 2f.', 'Bildweite und Bildhöhe nehmen ab.'],
    ],
    why: 'Je näher der Gegenstand an die Linse rückt, desto weiter entfernt und größer wird das reelle Bild. Bei g = f ist die Bildweite unendlich, für g < f entsteht ein virtuelles Bild. Das Verschieben des Schirms verändert nur, wo das Lichtbündel aufgefangen wird, nicht die Lage des Bildes. Bei größerer Gegenstandsweite sinken b und B.',
    fw: 'Mit 1/f = 1/g + 1/b und B/G = b/g lässt sich jede Änderung der Gegenstandsweite auf Bildweite und Bildgröße zurückführen. Der Schirm zeigt das Bild nur dann scharf, wenn er in der Bildebene steht.',
    leftTitle: 'Änderung',
    rightTitle: 'Folge',
  }),
  srt({
    key: 'bild-sort-massstab',
    q: 'Ordne diese Abbildungen nach ihrem Abbildungsmaßstab B/G. Beginne mit dem kleinsten Maßstab.',
    inOrder: [
      'Landschaftsfoto mit f = 50 mm: Berg in 500 m Entfernung',
      'Porträt mit f = 50 mm: Gesicht in 2 m Entfernung',
      'Makroaufnahme im Maßstab 1 : 1',
      'Mikroskop: Objektiv mit 40-facher Abbildung des Präparats',
    ],
    why: 'Für weit entfernte Gegenstände gilt B/G ≈ f/g: Beim Berg ist das 0,05 m / 500 m = 1/10 000, beim Gesicht 0,05 m / 1,95 m ≈ 1/39. Die Makroaufnahme hat den Maßstab 1, das Mikroskopobjektiv 40. Je näher der Gegenstand am Brennpunkt steht, desto größer wird der Maßstab.',
    fw: 'Der Abbildungsmaßstab B/G ist das Verhältnis von Bildhöhe zu Gegenstandshöhe und gleich b/g. Aus der Abbildungsgleichung folgt B/G = f / (g − f); für g deutlich größer als f gilt näherungsweise B/G ≈ f/g.',
  }),
  ce({
    key: 'bild-ce-geraete',
    q: 'Ordne jeder Änderung an einem optischen Gerät die Wirkung auf die Vergrößerung zu.',
    pairs: [
      ['Ein Kameraobjektiv mit doppelter Brennweite fotografiert dasselbe weit entfernte Motiv.', 'Das Bild auf dem Sensor wird etwa doppelt so groß.'],
      ['Dasselbe Motiv steht doppelt so weit von der Kamera entfernt.', 'Das Bild auf dem Sensor wird etwa halb so groß.'],
      ['Im Mikroskop wird das Okular durch eines mit halber Brennweite ersetzt.', 'Die Gesamtvergrößerung verdoppelt sich.'],
      ['Eine Lupe mit kleinerer Brennweite wird bei entspanntem Auge benutzt.', 'Die Winkelvergrößerung steigt, der Sehwinkel wird größer.'],
    ],
    why: 'Bei weit entfernten Gegenständen gilt B/G ≈ f/g: Doppelte Brennweite verdoppelt, doppelte Entfernung halbiert das Bild. Im Mikroskop ist Γ = β_Ob · s₀/f_Ok, mit halber Okularbrennweite also doppelt so groß. Bei der Lupe gilt Γ = s₀/f, eine kleinere Brennweite vergrößert stärker.',
    fw: 'Die Vergrößerung optischer Geräte hängt von Brennweiten und Entfernungen ab. Bei der Kamera zählt der Maßstab B/G, bei Lupe und Mikroskop der Sehwinkel.',
    leftTitle: 'Änderung',
    rightTitle: 'Wirkung',
  }),
  srt({
    key: 'bild-sort-mikroskop',
    q: 'Ordne den Weg des Lichts durch ein Mikroskop vom Präparat bis zum Auge.',
    inOrder: [
      'Präparat knapp außerhalb der Brennweite des Objektivs',
      'Objektiv erzeugt ein reelles, vergrößertes Zwischenbild',
      'Zwischenbild liegt innerhalb der Brennweite des Okulars',
      'Okular erzeugt ein virtuelles, weiter vergrößertes Endbild',
      'Auge bildet das Endbild auf die Netzhaut ab',
    ],
    why: 'Das Objektiv bildet das Präparat reell und vergrößert ab. Dieses Zwischenbild steht innerhalb der Brennweite des Okulars, das wie eine Lupe ein virtuelles Endbild erzeugt. Das Auge schließlich bildet dieses Endbild reell auf die Netzhaut ab.',
    fw: 'Das Mikroskop besteht aus zwei Linsensystemen, die hintereinander abbilden. Das Bild der ersten Abbildung ist der Gegenstand der zweiten.',
  }),
  ms({
    key: 'bild-ms-mikroskop',
    q: 'Welche Aussagen zum Mikroskop sind richtig?',
    right: [
      'Das Objektiv hat eine sehr kleine Brennweite.',
      'Die Gesamtvergrößerung ist das Produkt aus Objektivmaßstab und Okularvergrößerung.',
      'Das Zwischenbild ist reell und lässt sich auf einem Schirm auffangen.',
    ],
    wrong: [
      'Das Okular erzeugt ein reelles Bild auf der Netzhaut des Beobachters ohne Mitwirkung des Auges.',
      'Die Gesamtvergrößerung ist die Summe aus Objektivmaßstab und Okularvergrößerung.',
      'Das Zwischenbild liegt hinter dem Okular und ist virtuell.',
    ],
    why: 'Ein Objektiv mit kleiner Brennweite liefert bei kurzem Abstand zum Präparat einen großen Abbildungsmaßstab. Die beiden Vergrößerungen multiplizieren sich. Das Zwischenbild ist reell und liegt zwischen Objektiv und Okular. Auf die Netzhaut bildet das Auge ab.',
    fw: 'Jede der beiden Stufen des Mikroskops vergrößert das Bild der vorherigen Stufe. Deshalb multiplizieren sich die Vergrößerungen der Stufen.',
  }),
)

// ─── ph-j12gk-lb2-fehler: Messunsicherheit Optik ──────────────────────────────

const fehler: Topic['generate'] = mixedVariants(
  val({
    key: 'f-schaerfe-mittel',
    q: 'Auf der optischen Bank wird der Schirm von der Linse weg verschoben, bis das Bild gerade noch scharf wirkt: bei 58,0 cm Bildweite. Von der anderen Seite kommend wirkt es bis 63,0 cm Bildweite scharf. Mit welcher Bildweite b rechnet man weiter? Gib das Ergebnis in cm an.',
    value: 60.5,
    unit: 'cm',
    eps: 0.1,
    why: 'Man nimmt die Mitte des Schärfebereichs: b = (58,0 cm + 63,0 cm) / 2 = 60,5 cm. Die halbe Breite des Bereichs, 2,5 cm, ist die Unsicherheit der Bildweite.',
    fw: 'Das Auge erkennt ein Bild über einen ganzen Bereich als scharf. Den Bildort legt man fest, indem man den Schirm von beiden Seiten bis zur Grenze der Schärfe verschiebt und den Mittelwert beider Grenzen bildet.',
  }),
  val({
    key: 'f-schaerfe-relativ',
    q: 'Der Schärfebereich des Schirms reicht von 58,0 cm bis 63,0 cm Bildweite. Als Ergebnis gilt die Mitte des Bereichs, als Unsicherheit die halbe Breite. Wie groß ist die relative Unsicherheit der Bildweite? Gib das Ergebnis in % an.',
    value: 4.1,
    unit: '%',
    eps: 0.1,
    why: 'Die Mitte ist b = 60,5 cm, die halbe Breite Δb = 2,5 cm. Die relative Unsicherheit beträgt Δb / b = 2,5 / 60,5 ≈ 0,041 = 4,1 %.',
    fw: 'Die relative Unsicherheit setzt die absolute Unsicherheit ins Verhältnis zum Messwert: Δb / b. Sie wird oft in Prozent angegeben und erlaubt es, Messungen verschiedener Größe zu vergleichen.',
  }),
  val({
    key: 'f-fmax',
    q: 'Gegenstandsweite g = 30,0 cm (als genau angenommen) und Bildweite b = 60,0 cm ± 3,0 cm. Welche größte Brennweite ist mit diesen Messwerten verträglich? Gib das Ergebnis in cm an.',
    value: 20.3,
    unit: 'cm',
    eps: 0.05,
    why: 'Die Brennweite wächst mit b. Für b = 63,0 cm gilt f = g·b / (g + b) = 30,0 cm · 63,0 cm / 93,0 cm = 20,3 cm. Für b = 57,0 cm erhielte man 19,7 cm; die Brennweite liegt also zwischen 19,7 cm und 20,3 cm.',
    fw: 'Eine einfache Abschätzung der Unsicherheit besteht darin, die Rechnung mit dem kleinsten und dem größten verträglichen Messwert zu wiederholen. Die Brennweite folgt aus f = g·b / (g + b).',
  }),
  val({
    key: 'f-bessel-groesstfehler',
    q: 'Bei einem Besselversuch wurde e = (100,0 ± 0,2) cm und d = (40,0 ± 0,4) cm gemessen. Welche größte Brennweite ist mit diesen Messwerten verträglich? Gib das Ergebnis in cm an.',
    value: 21.14,
    unit: 'cm',
    eps: 0.03,
    why: 'Die Brennweite wächst mit e und sinkt mit d. Für den größten Wert nimmt man e = 100,2 cm und d = 39,6 cm: f = (10 040,04 − 1 568,16) cm² / 400,8 cm ≈ 21,14 cm. Der kleinste Wert (e = 99,8 cm, d = 40,4 cm) ist 20,86 cm; der Mittelwert 21,0 cm liegt dazwischen.',
    fw: 'Für eine Größtfehlerabschätzung setzt man jede Messgröße so an die Grenze ihres Unsicherheitsbereichs, dass das Ergebnis möglichst groß bzw. möglichst klein wird. Beim Besselverfahren gilt f = (e² − d²) / (4·e); man überlegt zuerst, wie f auf größere e und d reagiert.',
  }),
  val({
    key: 'f-parallaxe',
    q: 'Die Kante eines Reiters steht 4,0 mm über dem Maßstab der optischen Bank. Eine Schülerin liest die Reiterstellung ab und blickt dabei schräg unter 20° zur Senkrechten auf den Maßstab. Um wie viel mm liest sie wegen dieser Parallaxe falsch ab? Gib das Ergebnis in mm an.',
    value: 1.46,
    unit: 'mm',
    eps: 0.05,
    why: 'Die Blicklinie läuft über die Höhe h = 4,0 mm schräg zur Senkrechten. Sie trifft den Maßstab um Δx = h · tan 20° = 4,0 mm · 0,364 ≈ 1,46 mm neben der Stelle direkt unter der Kante.',
    fw: 'Parallaxe heißt: Liegen Zeiger oder Kante und Skala in verschiedenen Ebenen, hängt die abgelesene Stelle von der Blickrichtung ab. Der Fehler wächst mit dem Abstand h zwischen den Ebenen und mit dem Winkel zur Senkrechten (Δx = h · tan des Winkels).',
  }),
  val({
    key: 'f-bessel-schaerfebereich',
    q: 'Beim Besselversuch wirkt das Bild der ersten Stellung zwischen den Reitermarken 30,0 cm und 32,0 cm scharf, in der zweiten Stellung zwischen 70,0 cm und 72,0 cm. Als Ort jeder Stellung gilt die Mitte des Schärfebereichs, als Unsicherheit seine halbe Breite. Wie groß ist die größtmögliche Unsicherheit des Verschiebewegs d? Gib das Ergebnis in cm an.',
    value: 2,
    unit: 'cm',
    eps: 0.05,
    why: 'Jede Stellung ist auf ± 1,0 cm genau (halbe Breite von 2,0 cm). Der Verschiebeweg d = 71,0 cm − 31,0 cm = 40,0 cm ist die Differenz der beiden Stellungen. Im ungünstigsten Fall addieren sich die Unsicherheiten: Δd = 1,0 cm + 1,0 cm = 2,0 cm.',
    fw: 'Bei einer Differenz zweier Messwerte kann sich ungünstig ein Fehler nach oben mit einem Fehler nach unten verbinden. Für die größtmögliche Unsicherheit der Differenz addiert man deshalb die Unsicherheiten beider Messwerte.',
  }),
  mc({
    key: 'f-hersteller-vergleich',
    q: 'Hersteller: f = (20,0 ± 1,0) cm. Messung im Praktikum: f = (18,2 ± 0,4) cm. Wie ist der Vergleich zu bewerten?',
    right: 'Die Bereiche überlappen nicht; vermutlich liegt ein systematischer Fehler vor.',
    wrong: [
      'Die Bereiche überlappen, beide Werte stimmen im Rahmen der Unsicherheiten überein.',
      'Die Messung ist genauer als die Herstellerangabe und deshalb sicher richtig.',
      'Die Herstellerangabe ist falsch, weil Messungen die wahre Brennweite liefern.',
    ],
    why: 'Der Messbereich reicht von 17,8 cm bis 18,6 cm, der Herstellerbereich von 19,0 cm bis 21,0 cm. Zwischen beiden liegt eine Lücke von 0,4 cm. Die Abweichung ist größer als die Unsicherheiten erklären. Man sucht nach einem systematischen Fehler, etwa einem Versatz der Reitermarke.',
    fw: 'Zwei Angaben stimmen im Rahmen ihrer Unsicherheiten überein, wenn sich ihre Bereiche überlappen. Eine kleine Unsicherheit macht eine Messung genauer, aber nicht automatisch richtig.',
  }),
  nl({
    key: 'f-numberline-toleranz',
    q: 'Auf einer Linse steht f = 25,0 cm mit einer Toleranz von ± 3 %. Im Praktikum wurde f = 26,25 cm gemessen. Markiere die untere und die obere Grenze des Herstellerbereichs sowie den Messwert.',
    min: 24,
    max: 27,
    step: 0.5,
    labelEvery: 1,
    snap: 0.25,
    items: [
      { id: 'lo', label: 'f_min', value: 24.25 },
      { id: 'hi', label: 'f_max', value: 25.75 },
      { id: 'mw', label: 'Messw.', value: 26.25 },
    ],
    solution: 'f_min = 24,25 cm; f_max = 25,75 cm; Messwert 26,25 cm (außerhalb des Bereichs)',
    why: '3 % von 25,0 cm sind 0,75 cm. Der Herstellerbereich reicht daher von 24,25 cm bis 25,75 cm. Der Messwert 26,25 cm liegt 0,5 cm oberhalb der oberen Grenze, also außerhalb.',
    fw: 'Eine Toleranz in Prozent bezieht sich auf den angegebenen Wert. Untere und obere Grenze erhält man, indem man den Anteil abzieht bzw. addiert.',
    instruction: 'Ziehe jede Marke auf den passenden Wert in cm.',
  }),
  pm({
    key: 'f-justier-pm',
    q: 'Ordne jeder Justierung bzw. Fehlerquelle am Versuchsaufbau die Wirkung auf die Messung zu.',
    pairs: [
      ['Die Linse steht schief auf dem Reiter.', 'Das Bild ist einseitig unscharf; die Bildweite lässt sich weniger genau festlegen.'],
      ['Die Reitermarke liegt nicht in der Linsenebene.', 'g und b werden gegenläufig verfälscht; die Summe g + b bleibt richtig.'],
      ['Gegenstand, Linse und Schirm liegen nicht auf einer Achse.', 'Das Bild ist seitlich versetzt; Randstrahlen machen es unschärfer.'],
      ['Der Gegenstand wird nur schwach und ungleichmäßig ausgeleuchtet.', 'Der Schärfebereich wird breiter; die Streuung der Bildweite nimmt zu.'],
    ],
    why: 'Eine schiefe Linse oder eine Abweichung von der gemeinsamen Achse verschlechtert die Abbildung. Eine verschobene Reitermarke verfälscht g und b um denselben Betrag in entgegengesetzter Richtung. Schlechtes Licht verbreitert den Bereich, in dem das Bild scharf wirkt.',
    fw: 'Justierfehler wirken je nach Art unterschiedlich: Manche verschlechtern die Bildqualität und vergrößern die Streuung, andere verschieben alle Messwerte systematisch. Ob ein Fehler die Streuung oder den Mittelwert beeinflusst, hängt von seiner Ursache ab.',
  }),
  ms({
    key: 'f-systematisch-ms',
    q: 'Welche Fehlerquellen wirken bei der Messung der Brennweite systematisch, verfälschen also alle Messwerte in dieselbe Richtung?',
    right: [
      'Die Reitermarke sitzt bei allen Messungen 0,8 cm vor der Linsenmitte.',
      'Der Maßstab der Bank ist herstellungsbedingt um 1 % zu lang geteilt.',
      'Die Linse ist dick, sodass ihre Hauptebenen nicht in der Linsenmitte liegen.',
    ],
    wrong: [
      'Die Schärfe des Bildes wird bei jeder Messung etwas anders beurteilt.',
      'Die Reiter werden bei jeder Messung um etwa 1 mm anders eingestellt.',
      'Schwankende Raumhelligkeit erschwert die Beurteilung der Schärfe.',
    ],
    why: 'Systematische Fehler wirken bei jeder Messung gleich: ein fester Versatz der Marke, eine falsche Skalenteilung, die Linsengeometrie. Zufällige Fehler schwanken von Messung zu Messung und gleichen sich im Mittelwert teilweise aus.',
    fw: 'Systematische Fehler verschieben alle Messwerte in dieselbe Richtung und lassen sich durch Mitteln nicht verkleinern. Zufällige Fehler streuen um den wahren Wert und werden durch viele Messungen kleiner.',
  }),
  val({
    key: 'f-linsendicke',
    q: 'Eine dicke Sammellinse bildet einen Gegenstand scharf ab. Von der Linsenmitte aus gemessen ist g = 30,0 cm und b = 60,0 cm. Die gegenstandsseitige Hauptebene liegt 0,5 cm vor der Linsenmitte, die bildseitige 0,5 cm dahinter; Weiten werden von den Hauptebenen aus gezählt. Welche Brennweite folgt daraus? Gib das Ergebnis in cm an.',
    value: 19.7,
    unit: 'cm',
    eps: 0.1,
    why: 'Von den Hauptebenen aus gemessen ist g = 29,5 cm und b = 59,5 cm. Damit ist f = g·b / (g + b) = 29,5 cm · 59,5 cm / 89,0 cm ≈ 19,7 cm. Rechnet man mit den Weiten von der Linsenmitte aus, erhält man 20,0 cm und damit einen um etwa 1,4 % zu großen Wert.',
    fw: 'Bei dicken Linsen gelten die Weiten der Abbildungsgleichung von den Hauptebenen aus. Misst man stattdessen von der Linsenmitte, verfälscht das die Brennweite systematisch, und zwar umso mehr, je dicker die Linse ist.',
  }),
  draw({
    key: 'f-draw-fehlerbalken',
    q: 'Eine Brennweite wurde zu f = (21 ± 2) cm bestimmt. Zeichne den Fehlerbalken als waagerechte Strecke bei y = 2. Waagerechte Achse x: Brennweite f in cm; die senkrechte Höhe y hat keine Bedeutung.',
    scene: {
      xRange: [16, 26],
      yRange: [0, 4],
      cellSize: 32,
      snap: 'integer',
      objects: [{ id: 'sol-1', kind: 'segment', x1: 19, y1: 2, x2: 23, y2: 2 }],
    },
    tools: ['select', 'segment', 'delete'],
    solution: 'Strecke von (19 | 2) nach (23 | 2)',
    why: 'Der Fehlerbalken reicht von f − Δf = 19 cm bis f + Δf = 23 cm und ist symmetrisch um den Messwert 21 cm. Er stellt den Bereich dar, in dem der wahre Wert vermutet wird.',
    fw: 'Ein Fehlerbalken zeigt das Messergebnis als Bereich: vom Messwert abzüglich der Unsicherheit bis zum Messwert zuzüglich der Unsicherheit. Überlappen sich zwei Fehlerbalken, sind die Ergebnisse verträglich.',
    instruction: 'Wähle das Werkzeug „Strecke“ und setze Anfangs- und Endpunkt der Strecke:',
  }),
  ce({
    key: 'f-ce-schaerfebereich',
    q: 'Ordne jeder Maßnahme die Wirkung auf die Messunsicherheit zu.',
    pairs: [
      ['Die Linse wird stark abgeblendet (kleine Öffnung).', 'Der Schärfebereich wird breiter, die Bildweite damit unsicherer.'],
      ['Der Schirm wird von beiden Seiten bis zur Schärfegrenze verschoben und gemittelt.', 'Der Schärfefehler wirkt in beide Richtungen gleich und fällt im Mittel heraus.'],
      ['Statt einer Messung werden zehn Messungen gemittelt.', 'Die zufällige Streuung wird kleiner, ein systematischer Fehler bleibt.'],
      ['Alle Längen werden mit einem um 1 % zu lang geteilten Maßstab gemessen.', 'Die Brennweite weicht systematisch um denselben Faktor ab.'],
    ],
    why: 'Eine kleine Blende vergrößert den Bereich, in dem das Bild scharf wirkt. Das Mitteln der beiden Schärfegrenzen und mehrerer Messungen verkleinert zufällige Abweichungen. Ein falscher Maßstab verfälscht dagegen alle Längen um denselben Faktor und damit auch f.',
    fw: 'Zufällige und systematische Fehler reagieren unterschiedlich auf Verbesserungen. Mittelung verringert nur zufällige Fehler, ein geeichter Maßstab dagegen systematische.',
    leftTitle: 'Maßnahme',
    rightTitle: 'Wirkung',
  }),
  srt({
    key: 'f-sort-auswertung',
    q: 'Ordne die Schritte der Auswertung einer Messreihe bis zur Bewertung.',
    inOrder: [
      'Brennweite aus jeder Messung einzeln berechnen',
      'Mittelwert der Einzelwerte bilden',
      'Abweichung jedes Einzelwerts vom Mittelwert bestimmen, die größte als Streuung wählen',
      'Ergebnis als Mittelwert ± Streuung angeben',
      'Ergebnis mit der Herstellerangabe vergleichen',
    ],
    why: 'Zuerst liegen die Einzelwerte vor, dann bildet man den Mittelwert und schätzt die Streuung ab. Erst das vollständige Ergebnis mit Unsicherheit lässt sich sinnvoll mit der Herstellerangabe vergleichen.',
    fw: 'Ein Messergebnis besteht aus einem Wert und seiner Unsicherheit. Erst mit beiden Angaben kann man es mit Referenzwerten vergleichen.',
  }),
  mc({
    key: 'f-g-gegen-b',
    q: 'Bei g = 30 cm und b = 60 cm werden g und b jeweils um 1 cm zu groß abgelesen, einmal nur g, einmal nur b. Welcher Ablesefehler verändert die berechnete Brennweite stärker?',
    right: 'Der Fehler in g, weil f bei kleinem g empfindlicher von g abhängt.',
    wrong: [
      'Der Fehler in b, weil b der größere der beiden Messwerte ist.',
      'Beide Fehler wirken gleich stark, weil g und b in der Formel symmetrisch stehen.',
      'Keiner von beiden, weil sich ein Ablesefehler in f immer herauskürzt.',
    ],
    why: 'Mit g = 31 cm und b = 60 cm folgt f = 20,44 cm, mit g = 30 cm und b = 61 cm folgt f = 20,11 cm. Der Sollwert ist 20,00 cm. Ein Fehler in der kleineren Weite g wirkt also gut viermal so stark.',
    fw: 'Die Formel f = g·b / (g + b) ist in g und b symmetrisch, trotzdem wirken gleich große Ablesefehler unterschiedlich. Es kommt auf das Verhältnis der beiden Weiten an.',
  }),
  mc({
    key: 'f-bessel-versatz',
    q: 'Die Reitermarke der Linse sitzt 0,8 cm neben der Linsenmitte. Wie wirkt sich das beim Besselverfahren im Vergleich zur Einzelmessung von g und b aus?',
    right: 'Beim Bessel-Verfahren fällt der Versatz heraus, bei der g-b-Messung nicht.',
    wrong: [
      'In beiden Verfahren verfälscht der Versatz die Brennweite um denselben Betrag.',
      'Der Versatz wirkt nur beim Besselverfahren, weil dort die Linse bewegt wird.',
      'In beiden Verfahren hebt sich der Versatz heraus, weil g + b gleich bleibt.',
    ],
    why: 'Beim Besselverfahren gehen nur der Abstand e zwischen Gegenstand und Schirm und die Verschiebung d ein; ein fester Versatz der Marke kürzt sich in d heraus und kommt in e nicht vor. Bei der Einzelmessung verändern sich g und b gegenläufig, und f hängt von beiden einzeln ab.',
    fw: 'Welche Fehler ein Messverfahren übersteht, hängt davon ab, welche Größen es tatsächlich verwendet. Differenzen und Abstände zwischen festen Marken sind unempfindlich gegen einen festen Versatz.',
  }),
)

/**
 * Szenario-Gruppen: Aufgaben derselben Gruppe teilen eine Content-Identität (contentIds), damit
 * höchstens eine davon in einer Runde vorkommt (Regel 0c, uniqueRound.taskContentIds). Die
 * dedupeKeys bleiben verschieden. Jedes Thema behält danach mindestens 12 unabhängige Identitäten.
 */
const SCENARIO_GROUPS: Record<string, string> = {
  // brennweite: Fenster-Näherung (Rechnung und Aussage zur Näherung)
  [K + 'bw-fenster']: 'j12gk-lb2-szenario-bw-fenster',
  [K + 'bw-fenster-naeherung']: 'j12gk-lb2-szenario-bw-fenster',
  // brennweite: Bildhöhen in den zwei Bessel-Stellungen
  [K + 'bw-bessel-bilder']: 'j12gk-lb2-szenario-bw-bessel-bilder',
  [K + 'bw-bessel-ms']: 'j12gk-lb2-szenario-bw-bessel-bilder',
  // bild: Mikroskop (Objektiv-Zwischenbild und Ablauf)
  [K + 'bild-ray-objektiv']: 'j12gk-lb2-szenario-bild-objektiv',
  [K + 'bild-sort-mikroskop']: 'j12gk-lb2-szenario-bild-objektiv',
  // bild: Mikroskop (Gesamtvergrößerung und Aussagen)
  [K + 'bild-mikroskop-gamma']: 'j12gk-lb2-szenario-bild-mikroskop-gamma',
  [K + 'bild-ms-mikroskop']: 'j12gk-lb2-szenario-bild-mikroskop-gamma',
  // bild: Lupe f = 6 cm, Gegenstand 3 cm (Bild und Konstruktion)
  [K + 'bild-ray-lupe']: 'j12gk-lb2-szenario-bild-lupe-6',
  [K + 'bild-ray-konstruktion-lupe']: 'j12gk-lb2-szenario-bild-lupe-6',
  // bild: Lupe, Winkelvergrößerung (Rechnung und Sehwinkel)
  [K + 'bild-lupe-f']: 'j12gk-lb2-szenario-bild-lupe-gamma',
  [K + 'bild-sehwinkel']: 'j12gk-lb2-szenario-bild-lupe-gamma',
  // bild: Kamera (Strahlendiagramm und Sensor)
  [K + 'bild-ray-foto']: 'j12gk-lb2-szenario-bild-kamera',
  [K + 'bild-massstab-sensor']: 'j12gk-lb2-szenario-bild-kamera',
  // fehler: Schärfebereich 58 bis 63 cm
  [K + 'f-schaerfe-mittel']: 'j12gk-lb2-szenario-f-schaerfe',
  [K + 'f-schaerfe-relativ']: 'j12gk-lb2-szenario-f-schaerfe',
  // fehler: Vergleich mit der Herstellerangabe
  [K + 'f-hersteller-vergleich']: 'j12gk-lb2-szenario-f-hersteller',
  [K + 'f-numberline-toleranz']: 'j12gk-lb2-szenario-f-hersteller',
  // fehler: Reitermarke (Besselverfahren und systematische Fehler)
  [K + 'f-bessel-versatz']: 'j12gk-lb2-szenario-f-reitermarke',
  [K + 'f-systematisch-ms']: 'j12gk-lb2-szenario-f-reitermarke',
}

const withScenarioGroups =
  (gen: Topic['generate']): Topic['generate'] =>
  (rng) => {
    const task = gen(rng)
    const group = task.dedupeKey ? SCENARIO_GROUPS[task.dedupeKey] : undefined
    return group ? { ...task, contentIds: [...(task.contentIds ?? []), group] } : task
  }

export const PHYSIK_J12GK_LB2_NEU_GENERATORS: Record<string, Topic['generate']> = {
  'ph-j12gk-lb2-brennweite': withScenarioGroups(brennweite),
  'ph-j12gk-lb2-bild': withScenarioGroups(bild),
  'ph-j12gk-lb2-fehler': withScenarioGroups(fehler),
}
