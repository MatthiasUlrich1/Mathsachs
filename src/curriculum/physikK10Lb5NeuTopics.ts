/**
 * Physik Gymnasium Sachsen, Klasse 10, Lernbereich 5: Physikalisches Praktikum.
 * Neu-Aufgabenbanken für bisher leere Themen (händisch formuliert; neu: true / released: false,
 * nur für Prüfer und Entwickler sichtbar).
 *
 * Diese Datei liefert Generatoren für alle IDs in PHYSIK_K10_LB5_NEU_TOPIC_IDS:
 *
 *   - ph-k10-lb5-planung  Versuch planen (Störgrößen, Messbereich, Größenordnung, Auswertung vorausdenken)
 *   - ph-k10-lb5-messung  Messen und protokollieren (Vielfachmessung, Ablesen, Messwerttabelle, indirekte Messung)
 *   - ph-k10-lb5-auswertung  Auswertung (Linearisieren, Ausgleichsgerade, Steigung und Achsenabschnitt deuten)
 *   - ph-k10-lb5-fehler  Fehlerabschätzung (relative Unsicherheit, Fortpflanzung qualitativ, Literaturwert)
 *
 * Handgeschriebenes Geschwister (physik10.ts): ph-k10-lb5-praktikum (Versuchsschritte sortieren,
 * Protokollteile, Wiederholen und Mitteln, Sicherheitsregeln allgemein). HAND_WRITTEN gewinnt bei
 * Überschneidung; diese Fragen kommen hier nicht vor.
 *
 * Abgrenzung (nur gelesen, nichts geändert):
 * - K8 LB4 (Forschungsfrage, Variablen, Messreihe, Ablesefehler, Spannweite) und K9 LB4 (Planung mit
 *   Sicherheit 25 V / 60 V, Protokollgliederung, relative Abweichung, Ausgleichsgerade, Fallversuch, Trafo,
 *   LED-Kennlinie, Wagen mit gleichförmiger Bewegung, U-I-Diagramm) werden nicht wiederholt. Hier stehen
 *   K10-Versuche (Fadenpendel, Federschwinger, Brechung, Sammellinse, Wasser- und Schallwellen, Wagen
 *   mit Zugkraft) und höhere Methodentiefe: Linearisieren (T² gegen l, 1/b gegen 1/g), Vielfachmessung
 *   (10 Perioden), Fehlerfortpflanzung qualitativ (welche Messgröße dominiert), Vergleich mit Literaturwert
 *   über den Unsicherheitsbereich, Achsenabschnitt einer Ausgleichsgeraden deuten, Größenordnung prüfen,
 *   Kontrolle von Störgrößen bei Wellen und Optik.
 * - K10 LB1 (physikK10Lb1NeuTopics.ts: Fadenpendel, Federschwinger und Wellen als Fachaufgaben, T² gegen l
 *   als Zeichenaufgabe): Hier nur als Methode mit anderen Datensätzen; keine Fachrechnung T = 2π·√(l/g).
 * - K10 LB3 (Brechungsgesetz, Abbildungsgleichung): nur Versuchskontext, gefragt wird nach der Methode.
 *
 * Regeln (docs/PHYSIK-GYM-AUSBAU-PLAN.md, physik-agent-regeln):
 * - Alles bleibt neu: true / released: false; freigegebene Generatoren werden nicht angefasst.
 * - Jede Aufgabe hat einen eigenen dedupeKey (Präfix ph:k10n:), mindestens 10 unique Aufgaben je
 *   Thema, disjunkt zu den Geschwister-Themen desselben Lernbereichs.
 * - Szenario-Gruppen (SCENARIO_GROUPS am Dateiende): Aufgaben zum selben Versuch/Datensatz teilen eine
 *   Content-Identität und kommen höchstens einmal je Runde vor (Regel 0c).
 * - Prüfen: npx vitest run physikNeuQuality -t "K10 LB5"
 *
 * Konventionen: Dezimalkomma, Einheiten nach DIN. physik10.ts verwendet kein g; jede Aufgabe mit g nennt
 * g = 9,81 m/s² (bzw. 9,81 N/kg). Zehnerpotenzen kommen nicht vor; Millisekunden (1 ms = 0,001 s) werden
 * in der Aufgabe erklärt. Relative Unsicherheit = Unsicherheit : Messwert. Die Fehlerfortpflanzung wird nur
 * als Größtfehler-Regel für Produkte und Quotienten verwendet (relative Unsicherheiten addieren sich,
 * ein Quadrat zählt doppelt); die Regel steht bei Rechenaufgaben in der Frage oder im Zusatztext.
 * Ausgleichsgeraden werden mit Gitterpunkten gezeichnet (Toleranz 0,15 Einheiten); jede Diagramm-Aufgabe
 * nennt, welche Größe waagerecht und welche senkrecht aufgetragen ist (das Gitter beschriftet nur x und y).
 * Vergleichswerte: Schallgeschwindigkeit in Luft v ≈ (331 + 0,6 · θ/°C) m/s (343 m/s bei 20 °C),
 * im Schülerexperiment nur Laser geringer Leistung (Klasse 1 oder 2); keine Leistungsangabe in den Aufgaben,
 * weil die Grenzwerte nicht per Quelle geprüft wurden. Lidschlussreflex ist kein verlässlicher Schutz.
 * Fehlerfortpflanzung (Größtfehler) nur in zwei Aufgaben vollständig gerechnet (Pendel-Säulen, Zwei-Mikrofone-Messung);
 * sonst qualitativ (welche Messgröße dominiert).
 */
import { generateCoordinateSceneSvg, type CoordinateScene } from '../lib/coordinateScene'
import type { Rng } from '../lib/rng'
import { classifySlotsTask } from './biologieHelpers'
import {
  barChartTask,
  causeEffectTask,
  choicePickTask,
  coordinateClickTask,
  coordinateDrawTask,
  dragDropSortTask,
  meterReadTask,
  mixedVariants,
  multiSelectTask,
  numberLineMultiTask,
  pairMatchTask,
  valueTask,
} from './taskHelpers'
import type { Task, Topic } from './types'

export const PHYSIK_K10_LB5_NEU_TOPIC_IDS: readonly string[] = [
  'ph-k10-lb5-planung',
  'ph-k10-lb5-messung',
  'ph-k10-lb5-auswertung',
  'ph-k10-lb5-fehler',
]

// ─── lokale Helfer (nur Verpackung, keine Inhalte) ────────────────────────────

const KEY = 'ph:k10n:lb5'

const shuffled = <T>(rng: Rng, items: readonly T[]): T[] => {
  const out = [...items]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[out[i], out[j]] = [out[j]!, out[i]!]
  }
  return out
}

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
      dedupeKey: `${KEY}-${s.key}`,
      instruction: s.hint ?? 'Wähle die zutreffende Aussage:',
    })

interface MsSpec {
  key: string
  q: string
  right: string[]
  wrong: string[]
  why: string
  fw: string
  hint?: string
}

const ms =
  (s: MsSpec) =>
  (rng: Rng): Task =>
    multiSelectTask({
      question: s.q,
      choices: shuffled(rng, [...s.right, ...s.wrong]),
      correct: s.right,
      solution: s.right.join('; '),
      explanation: s.why,
      fachwissen: { text: s.fw },
      dedupeKey: `${KEY}-${s.key}`,
      instruction: s.hint ?? 'Tippe alle zutreffenden Aussagen an:',
    })

interface PairSpec {
  key: string
  q: string
  /** left[i] gehört zu right[i]. */
  pairs: Array<[string, string]>
  why: string
  fw: string
  hint?: string
  leftTitle?: string
  rightTitle?: string
}

const pairParts = (s: PairSpec, rng: Rng) => {
  const left = s.pairs.map(([l], i) => ({ id: `l${i}`, label: l }))
  const rightAll = s.pairs.map(([, r], i) => ({ id: `r${i}`, label: r }))
  const correctLinks: Record<string, string> = {}
  s.pairs.forEach((_, i) => {
    correctLinks[`l${i}`] = `r${i}`
  })
  return {
    left,
    right: shuffled(rng, rightAll),
    correctLinks,
    solution: s.pairs.map(([l, r]) => `${l} → ${r}`).join('; '),
  }
}

const pm =
  (s: PairSpec) =>
  (rng: Rng): Task => {
    const p = pairParts(s, rng)
    return pairMatchTask({
      question: s.q,
      left: p.left,
      right: p.right,
      correctLinks: p.correctLinks,
      solution: p.solution,
      explanation: s.why,
      fachwissen: { text: s.fw },
      dedupeKey: `${KEY}-${s.key}`,
      instruction: s.hint ?? 'Tippe links einen Begriff, dann rechts die passende Zuordnung.',
    })
  }

const ce =
  (s: PairSpec) =>
  (rng: Rng): Task => {
    const p = pairParts(s, rng)
    return causeEffectTask({
      question: s.q,
      left: p.left,
      right: p.right,
      correctLinks: p.correctLinks,
      solution: p.solution,
      explanation: s.why,
      fachwissen: { text: s.fw },
      dedupeKey: `${KEY}-${s.key}`,
      leftTitle: s.leftTitle,
      rightTitle: s.rightTitle,
      instruction: s.hint,
    })
  }

interface ValSpec {
  key: string
  q: string
  value: number
  unit: string
  kind: 'integer' | 'decimal'
  solution: string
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
      solution: s.solution,
      explanation: s.why,
      fachwissen: { text: s.fw },
      dedupeKey: `${KEY}-${s.key}`,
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
  (rng: Rng): Task =>
    dragDropSortTask({
      question: s.q,
      items: s.inOrder.map((label, i) => ({ label, value: i })),
      correctOrder: s.inOrder.map((_, i) => i),
      solution: s.inOrder.join(' → '),
      explanation: s.why,
      fachwissen: { text: s.fw },
      dedupeKey: `${KEY}-${s.key}`,
      rng,
    })

interface ClassSpec {
  key: string
  q: string
  slots: string[]
  /** [Text, Index des Fachs] */
  items: Array<[string, number]>
  why: string
  fw: string
  hint?: string
}

const cls =
  (s: ClassSpec) =>
  (rng: Rng): Task => ({
    ...classifySlotsTask(rng, {
      question: s.q,
      slotLabels: s.slots,
      itemLabels: s.items.map(([t]) => t),
      correctSlots: s.items.map(([, k]) => k),
      solution: s.items.map(([t, k]) => `${t} → ${s.slots[k]}`).join('; '),
      explanation: s.why,
      fachwissen: { text: s.fw },
      instruction: s.hint ?? 'Ziehe jede Angabe in das passende Feld.',
    }),
    dedupeKey: `${KEY}-${s.key}`,
  })

/** Widget-Aufgaben nehmen kein Fachwissen im Input: hier anhängen (und ggf. dedupeKey ergänzen). */
const withFw = (t: Task, text: string, key?: string): Task => ({
  ...t,
  fachwissen: { text },
  ...(key ? { dedupeKey: `${KEY}-${key}` } : {}),
})

type Pt = { x: number; y: number }

const gridScene = (xMax: number, yMax: number, line?: [Pt, Pt]): CoordinateScene => ({
  xRange: [0, xMax],
  yRange: [0, yMax],
  cellSize: 32,
  snap: 'integer',
  objects: line
    ? [{ id: 'g1', kind: 'line', x1: line[0].x, y1: line[0].y, x2: line[1].x, y2: line[1].y }]
    : [],
})

/** Bild der Messpunkte (ohne Lösungsgerade) für Zeichenaufgaben. */
const dataPointsSvg = (xMax: number, yMax: number, pts: Pt[]): string =>
  generateCoordinateSceneSvg({
    xRange: [0, xMax],
    yRange: [0, yMax],
    cellSize: 32,
    snap: 'integer',
    objects: pts.map((p, i) => ({ id: `d${i}`, kind: 'point' as const, x: p.x, y: p.y, color: '#c62828' })),
  })

// ─── ph-k10-lb5-planung: Versuch planen ───────────────────────────────────────

const planung: Topic['generate'] = mixedVariants(
  ms({
    key: 'plan-pendel-reihe',
    q: 'Du planst die Messreihe „Periodendauer T eines Fadenpendels in Abhängigkeit von der Länge l“ mit einer Stahlkugel an einem dünnen Faden. Welche Festlegungen gehören zu einer sauberen Planung?',
    right: [
      'Die Länge l in gleichen Schritten verändern, zum Beispiel von 0,20 m bis 1,00 m.',
      'Bei allen Längen dieselbe Kugel und dieselbe kleine Anfangsauslenkung (höchstens etwa 10°) verwenden.',
      'Die Länge vom Aufhängepunkt bis zum Mittelpunkt der Kugel messen.',
      'Das Pendel loslassen, ohne ihm einen Stoß zu geben.',
    ],
    wrong: [
      'Bei jeder Länge die Auslenkung so wählen, dass die Schwingung gut sichtbar bleibt.',
      'Nur die beiden Längen 0,20 m und 1,00 m messen, weil zwei Punkte eine Gerade festlegen.',
      'Die Kugel bei langen Fäden durch eine schwerere ersetzen, damit der Faden straff bleibt.',
    ],
    why: 'Verändert wird nur die Länge, und zwar in gleichmäßigen Stufen, damit das Diagramm den ganzen Bereich abdeckt. Kugel und Anfangsauslenkung bleiben gleich, die Auslenkung muss klein sein, sonst gilt der erwartete Zusammenhang nicht. Zur Länge zählt der Abstand bis zum Schwerpunkt der Kugel, und ein Stoß beim Start würde die Schwingung stören. Zwei Längen genügen nicht, um zu prüfen, ob der Zusammenhang eine Gerade ergibt.',
    fw: 'Die Planung legt fest, welche Größe verändert, welche gemessen und welche konstant gehalten wird. Dazu kommen Messbereich, Schrittweite und eine Vorschrift, wie jede Größe gemessen wird.',
  }),
  ms({
    key: 'plan-brechung-aufbau',
    q: 'Mit einem Halbzylinder aus Plexiglas auf einer Winkelscheibe soll untersucht werden, wie der Brechungswinkel β vom Einfallswinkel α abhängt. Das Licht fällt auf die ebene Seite. Welche Maßnahmen sind sinnvoll?',
    right: [
      'Einen möglichst dünnen Lichtstrahl (Schlitzblende) verwenden und den Raum abdunkeln.',
      'Den Strahl auf den Mittelpunkt der ebenen Fläche richten, damit er die gekrümmte Fläche senkrecht verlässt.',
      'Beide Winkel zum Einfallslot messen, nicht zur Glasfläche.',
      'Den Einfallswinkel in gleichen Schritten verändern, zum Beispiel 10°, 20°, … 70°.',
    ],
    wrong: [
      'Nur α = 45° einstellen und diese Messung fünfmal wiederholen.',
      'Den Strahl beliebig auf die ebene Fläche richten; der Auftreffpunkt spielt keine Rolle.',
      'Den Raum gut beleuchten, damit man die Winkelscheibe besser ablesen kann.',
    ],
    why: 'Ein dünner Strahl in abgedunkeltem Raum ist gut sichtbar, und sein Verlauf lässt sich genau ablesen. Trifft der Strahl den Mittelpunkt, verläuft er hinter dem Glas auf einem Radius und wird an der gekrümmten Fläche nicht noch einmal gebrochen. Winkel werden am Einfallslot gemessen. Mit nur einem Einfallswinkel lässt sich keine Abhängigkeit untersuchen.',
    fw: 'Bei Strahlenversuchen entscheidet der Aufbau darüber, wie eindeutig und genau sich Winkel messen lassen. Jede Maßnahme sollte einen Grund haben, der sich auf Sichtbarkeit, Messgenauigkeit oder die Gültigkeit des Zusammenhangs bezieht.',
  }),
  val({
    key: 'plan-schall-laufzeit',
    q: 'Die Schallgeschwindigkeit in Luft soll aus der Laufzeit zwischen zwei Mikrofonen bestimmt werden, die 0,50 m auseinander stehen. Vor dem Versuch wird die Laufzeit mit v ≈ 340 m/s abgeschätzt. Wie viele Millisekunden (1 ms = 0,001 s) braucht der Schall für diese Strecke? Runde auf eine Nachkommastelle.',
    value: 1.5,
    unit: 'ms',
    kind: 'decimal',
    eps: 0.05,
    solution: '1,5 ms',
    why: 'Es gilt t = s : v = 0,50 m : 340 m/s ≈ 0,00147 s, das sind rund 1,5 ms. Eine so kurze Zeit lässt sich von Hand nicht stoppen, die Planung braucht also eine elektronische Zeitmessung.',
    fw: 'Die Laufzeit ergibt sich aus Strecke und Geschwindigkeit mit t = s : v. Eine Abschätzung vor dem Versuch zeigt, ob die Zeit mit dem geplanten Gerät überhaupt messbar ist.',
  }),
  mc({
    key: 'plan-schall-aufbau',
    q: 'Die Schallgeschwindigkeit soll im Klassenraum über die Laufzeit eines kurzen Knalls gemessen werden. Welche Planung ist geeignet?',
    right: 'Zwei Mikrofone im Abstand von 1,00 m starten und stoppen eine elektronische Zeitmessung; der Abstand wird mit dem Maßband bestimmt.',
    wrong: [
      'Eine Person startet die Stoppuhr beim Knall und stoppt sie, sobald sie den Knall aus 3 m Entfernung hört.',
      'Zwei Mikrofone im Abstand von 1,00 m, die Zeit wird mit einer Handstoppuhr zwischen den beiden Signalen gestoppt.',
      'Ein Mikrofon direkt am Knall; die Zeit bis zum Signal wird elektronisch gemessen, ohne eine Strecke zu messen.',
    ],
    why: 'Bei 1,00 m beträgt die Laufzeit nur etwa 3 ms. Die Reaktionszeit eines Menschen liegt bei 0,2 s und wäre viel größer als die Messgröße selbst. Außerdem braucht man für v = s : t die Strecke und die Zeit, beide mit passender Genauigkeit.',
    fw: 'Für eine Geschwindigkeitsmessung braucht man eine Strecke und eine Zeit, beide mit einer Genauigkeit, die zur erwarteten Größenordnung passt. Handgestoppte Zeiten haben durch die Reaktionszeit eine Unsicherheit, die für sehr kurze Zeiten viel zu groß ist.',
  }),
  mc({
    key: 'plan-linse-bereich',
    q: 'Mit einer Sammellinse (Brennweite laut Aufdruck etwa 10 cm) soll auf einer 1,00 m langen optischen Bank die Bildweite b für verschiedene Gegenstandsweiten g gemessen werden. Welcher Messbereich ist sinnvoll geplant?',
    right: 'g von 15 cm bis 40 cm in Schritten von 5 cm',
    wrong: [
      'g von 2 cm bis 10 cm in Schritten von 2 cm',
      'g von 5 cm bis 95 cm in Schritten von 10 cm',
      'g von 100 cm bis 300 cm in Schritten von 50 cm',
    ],
    why: 'Für ein scharfes Bild auf dem Schirm muss der Gegenstand weiter von der Linse entfernt sein als eine Brennweite. Mit g = 15 cm bis 40 cm liegt die Bildweite zwischen etwa 30 cm und 13 cm, und alles passt auf die Bank. Die Werte bis 10 cm liefern kein reelles Bild, bei g = 95 cm käme der Schirm hinter das Ende der Bank, und 100 cm bis 300 cm liegen ganz außerhalb.',
    fw: 'Ob auf einem Schirm ein Bild entsteht und wie weit es von der Linse entfernt ist, hängt von der Gegenstandsweite im Vergleich zur Brennweite ab. Auch die Länge der optischen Bank begrenzt, welche Positionen überhaupt eingestellt werden können.',
    hint: 'Wähle den Messbereich:',
  }),
  srt({
    key: 'plan-linse-ablauf',
    q: 'Die Abhängigkeit der Bildweite von der Gegenstandsweite einer Sammellinse wird untersucht. Bringe die Schritte in die sinnvolle Reihenfolge.',
    inOrder: [
      'Fragestellung festlegen: Wie hängt die Bildweite b von der Gegenstandsweite g ab?',
      'Messbereich für g aus der Brennweite abschätzen',
      'Lampe, Gegenstand, Linse und Schirm in einer Achse auf der optischen Bank aufbauen',
      'Für ein festes g den Schirm verschieben, bis das Bild scharf ist, und b ablesen',
      'g in gleichen Schritten ändern und die Messung wiederholen, bis die Reihe vollständig ist',
      'g und b in die Tabelle eintragen und 1/g sowie 1/b berechnen',
    ],
    why: 'Zuerst steht die Frage, dann folgt die Abschätzung des Messbereichs, damit der Aufbau passt. Gemessen wird erst nach dem Aufbau, und zwar Punkt für Punkt in gleichen Schritten. Die Umrechnung für die Auswertung kommt am Ende, wenn alle Werte vorliegen.',
    fw: 'Ein Praktikum verläuft in der Reihenfolge Fragestellung, Planung, Aufbau, Messung, Auswertung. Wer den Messbereich vorher abschätzt, vermeidet Messungen, die nicht möglich sind.',
  }),
  ce({
    key: 'plan-stoer-wellenwanne',
    q: 'Bei Versuchen mit der Wellenwanne stören verschiedene Einflüsse die Messung. Ordne jeder Störgröße die passende Maßnahme zu.',
    pairs: [
      ['Wellen werden am Wannenrand zurückgeworfen und überlagern die Messung', 'Wannenrand mit Schaumstoff oder einem schrägen Dämpfungsstreifen belegen'],
      ['Der Wasserspiegel ist nicht waagerecht, die Wassertiefe schwankt', 'Wanne mit der Wasserwaage ausrichten'],
      ['Tischerschütterungen erzeugen zusätzliche Wellen', 'Wanne auf einen stabilen Tisch stellen und während der Messung nicht berühren'],
      ['Die Erregerfrequenz driftet und ist nicht genau bekannt', 'Frequenz am Generator ablesen und mit dem Stroboskop kontrollieren'],
    ],
    leftTitle: 'Störgröße',
    rightTitle: 'Maßnahme',
    why: 'Jede Störgröße verfälscht das Ergebnis auf eine eigene Weise und braucht deshalb eine passende Gegenmaßnahme. Reflexionen am Rand dämpft man am Rand selbst, eine schiefe Wanne richtet man aus, Erschütterungen vermeidet man durch den Standort, und die Frequenz kontrolliert man am Gerät.',
    fw: 'Störgrößen sind Einflüsse, die das Ergebnis verändern, obwohl sie nicht untersucht werden sollen. Man erkennt sie, indem man vor dem Versuch fragt, wovon die gemessene Größe außer der untersuchten Ursache noch abhängen könnte.',
  }),
  mc({
    key: 'plan-newton-umhaengen',
    q: 'Ein Wagen auf der Fahrbahn wird durch Gewichtsstücke an einem Faden über eine Rolle beschleunigt. Untersucht werden soll, wie die Beschleunigung a von der Zugkraft F abhängt. Wie wird F verändert, ohne eine andere Einflussgröße zu verändern?',
    right: 'Gewichtsstücke vom Wagen auf den Haken umhängen, sodass die bewegte Gesamtmasse gleich bleibt.',
    wrong: [
      'Zusätzliche Gewichtsstücke an den Haken hängen und den Wagen unverändert lassen.',
      'Den Haken unverändert lassen und den Wagen mit Zusatzgewichten beladen.',
      'Die Fahrbahn stärker neigen und die Gewichtsstücke am Haken unverändert lassen.',
    ],
    why: 'Hängt man zusätzliche Stücke an den Haken, steigt zwar die Zugkraft, aber auch die bewegte Gesamtmasse, und beide Einflüsse vermischen sich. Durch Umhängen von Stücken bleibt die Gesamtmasse gleich, und nur F ändert sich. Beladen des Wagens ändert die Masse, nicht die Kraft, und eine geneigte Fahrbahn bringt eine zusätzliche Kraft ins Spiel.',
    fw: 'Zum Untersuchen einer Abhängigkeit ändert man genau eine Größe; alle anderen Größen, von denen das Ergebnis laut F = m · a abhängt, müssen gleich bleiben. Ein Versuch ist nur dann aussagekräftig, wenn sich der Einfluss einer Ursache eindeutig zuordnen lässt.',
  }),
  val({
    key: 'plan-newton-zeit',
    q: 'Beim Wagenversuch beträgt die bewegte Gesamtmasse (Wagen, Zusatzgewichte und Gewichtsstücke am Haken) 0,350 kg. Am Haken hängen 30 g. Die Reibung wird vernachlässigt (g = 9,81 N/kg). Für die Planung der Zeitmessung soll abgeschätzt werden: Wie lange braucht der Wagen aus der Ruhe für eine Strecke von 1,00 m? Runde auf zwei Nachkommastellen.',
    value: 1.54,
    unit: 's',
    kind: 'decimal',
    eps: 0.01,
    solution: '1,54 s',
    why: 'Die Zugkraft beträgt F = 0,030 kg · 9,81 N/kg ≈ 0,294 N. Sie beschleunigt die Gesamtmasse 0,350 kg: a = F : m ≈ 0,84 m/s². Aus s = ½ · a · t² folgt t = √(2 · 1,00 m : 0,84 m/s²) ≈ 1,54 s. Diese Zeit lässt sich mit Lichtschranken gut messen.',
    fw: 'Die Gewichtskraft F = m · g des Gewichtsstücks beschleunigt die gesamte bewegte Masse. Aus der Beschleunigung ergibt sich die Zeit für eine Strecke aus der Ruhe mit s = ½ · a · t².',
  }),
  pm({
    key: 'plan-geraete-optik-wellen',
    q: 'Ordne jeder Messgröße ein Messgerät oder Verfahren zu, das zur erwarteten Größe und Genauigkeit passt.',
    pairs: [
      ['Einfallswinkel des Lichts am Halbzylinder (etwa 5° bis 70°)', 'Winkelscheibe mit 1°-Teilung'],
      ['Bildweite b auf der optischen Bank (etwa 12 cm bis 40 cm)', 'Reiter auf der Bank mit Millimeter-Skala'],
      ['Wellenlänge der Wasserwellen (etwa 2 cm)', 'Lineal am Standbild des Stroboskops, über mehrere Wellenlängen'],
      ['Laufzeit des Schalls über 1 m (etwa 3 ms)', 'Mikrofone mit elektronischem Zeitmesser'],
      ['Gewichtskraft der Gewichtsstücke (etwa 0,3 N)', 'Federkraftmesser mit Messbereich 0 bis 1 N'],
    ],
    why: 'Das Gerät muss zur Messgröße und zur erwarteten Größenordnung passen. Winkel liest man an einer Winkelscheibe ab, Längen auf der Bank mit Millimeterteilung, die kurze Laufzeit nur elektronisch. Ein Kraftmesser mit zu großem Messbereich würde die kleine Kraft nur ungenau anzeigen.',
    fw: 'Bei der Planung wählt man zu jeder Messgröße ein Gerät, dessen Messbereich und Teilung zum erwarteten Wert passen. Besonders kleine Größen brauchen feine Teilungen, sehr kurze Zeiten brauchen eine elektronische Messung.',
  }),
  ms({
    key: 'plan-feder-reihe',
    q: 'Für einen Federschwinger soll die Periodendauer T in Abhängigkeit von der angehängten Masse m untersucht werden. Welche Angaben gehören in den Versuchsplan?',
    right: [
      'Die Massen von 100 g bis 500 g in Schritten von 100 g, jeweils an derselben Feder.',
      'Eine kleine Anfangsauslenkung von etwa 3 cm, die bei allen Massen gleich ist.',
      'Die Zeit für 10 Perioden stoppen, um den Einfluss der Reaktionszeit klein zu halten.',
    ],
    wrong: [
      'Für jede Masse eine andere Feder verwenden, damit die Messreihe unabhängig bleibt.',
      'Die Massen so wählen, dass der Federschwinger gerade noch schwingt, ohne feste Stufen.',
      'Als erwartetes Ergebnis festhalten, dass T proportional zu m ist, und die Massen darauf ausrichten.',
    ],
    why: 'Verändert wird nur die Masse, die Feder und die Auslenkung bleiben gleich. Feste Stufen machen die Reihe vergleichbar, und 10 Perioden verkleinern den Einfluss der Reaktionszeit. Eine Vermutung darf die Wahl der Messpunkte nicht lenken; sie soll durch die Messung geprüft werden, und sie ist hier auch nicht richtig.',
    fw: 'Ein Versuchsplan legt fest, welche Größe in welchen Stufen verändert wird, was dabei gleich bleibt und wie jede Größe gemessen wird. Messpunkte werden vor dem Versuch festgelegt und nicht nachträglich dem erwarteten Ergebnis angepasst.',
  }),
  mc({
    key: 'plan-linse-stoergroesse',
    q: 'Bei der Messreihe zur Sammellinse streut die Bildweite stark, obwohl der Schirm sorgfältig eingestellt wird. Bei der Planung wurde nicht darauf geachtet, dass Gegenstand, Linse und Schirm auf einer gemeinsamen Achse liegen. Welche Maßnahme beseitigt diese Störgröße?',
    right: 'Gegenstand, Linsenmitte und Schirmmitte vor der Messreihe auf gleiche Höhe bringen und alle Reiter senkrecht zur Bank ausrichten.',
    wrong: [
      'Den Raum zusätzlich beleuchten, damit das Bild auf dem Schirm heller wird.',
      'Die Gegenstandsweite nur noch in einem einzigen Schritt ändern, damit weniger Fehler entstehen.',
      'Den Schirm bei jeder Messung schräg stellen, damit das Bild größer erscheint.',
    ],
    why: 'Liegen die Bauteile nicht auf einer Achse oder stehen die Reiter schief, wird das Bild verzerrt und unscharf, und die Schärfe ist schwer zu beurteilen. Das Ausrichten vor der Messreihe beseitigt diese feste Störgröße. Zusätzliches Licht stört eher, und weniger oder einmalige Messungen machen die Reihe nicht besser.',
    fw: 'Störgrößen sind Einflüsse, die das Ergebnis verändern, obwohl sie nicht untersucht werden sollen. Man beseitigt sie nach Möglichkeit schon beim Aufbau, bevor die Messreihe beginnt.',
    hint: 'Wähle die Maßnahme:',
  }),
  ms({
    key: 'plan-laser-sicherheit',
    q: 'Für Strahlenversuche wird ein roter Laser als Lichtquelle benutzt. Welche Regeln gelten für das sichere Experimentieren?',
    right: [
      'Nur Laser geringer Leistung der Klasse 1 oder 2 verwenden und die Klasse auf dem Gerät prüfen.',
      'Nie in den direkten oder einen reflektierten Strahl blicken und den Strahl nie auf Personen richten.',
      'Glänzende Gegenstände wie Uhren, Schmuck oder Metalllineale aus dem Strahlbereich entfernen.',
      'Den Strahl auf der Tischebene führen und am Ende durch einen Schirm begrenzen.',
    ],
    wrong: [
      'Den Laser kurz einschalten und direkt hineinsehen, um die Ausrichtung zu prüfen, weil der Lidschlussreflex schützt.',
      'Zum Justieren die reflektierende Fläche des Halbzylinders auf Augenhöhe drehen, um den Strahl zu sehen.',
      'Den Raum abdunkeln und eine normale Brille als Schutz gegen den direkten Strahl tragen.',
    ],
    why: 'Laserlicht ist stark gebündelt. Auf den Lidschlussreflex darf man sich nicht verlassen, deshalb sieht man auch bei schwachen Lasern nie absichtlich in den Strahl. Man verwendet nur Geräte geringer Leistung (Klasse 1 oder 2), sorgt für eine Strahlführung auf Tischebene mit Schirm und entfernt Spiegelndes. Eine normale Brille schützt nicht.',
    fw: 'Laser werden vom Hersteller in Klassen eingeteilt. Im Unterricht werden nur Geräte geringer Leistung eingesetzt, und die Strahlführung wird geplant, bevor eingeschaltet wird.',
  }),
  ms({
    key: 'plan-wellen-tiefe',
    q: 'Es wird vermutet, dass die Ausbreitungsgeschwindigkeit von Wasserwellen in der Wellenwanne von der Wassertiefe abhängt. Wie wird der Vergleichsversuch geplant?',
    right: [
      'Zwei Messreihen mit derselben Erregerfrequenz und verschiedener Wassertiefe, zum Beispiel 5 mm und 10 mm.',
      'Bei beiden Tiefen denselben Erreger mit gleicher Eintauchtiefe verwenden.',
      'Die Wassertiefe an mehreren Stellen der Wanne mit einem Maßstab kontrollieren.',
      'Bei beiden Tiefen die Wellenlänge mit demselben Verfahren am Standbild messen.',
    ],
    wrong: [
      'Wassertiefe und Erregerfrequenz gleichzeitig ändern, um mit weniger Messungen auszukommen.',
      'Bei der größeren Tiefe zusätzlich die Wanne erschüttern, damit die Wellen deutlicher werden.',
      'Nur eine Tiefe messen und für die andere einen Wert aus dem Lehrbuch einsetzen.',
    ],
    why: 'Verändert wird allein die Wassertiefe. Frequenz, Erreger und Messverfahren bleiben gleich, damit ein Unterschied der Wellengeschwindigkeit eindeutig auf die Tiefe zurückgeht. Die Tiefe selbst muss kontrolliert werden. Eine zweite Änderung oder eine Erschütterung würde die Messung mit Störgrößen belasten.',
    fw: 'Ein Vergleichsversuch ändert genau eine Bedingung und hält die anderen gleich. Die Größe, die man untersucht, wird mit demselben Verfahren in beiden Fällen gemessen.',
  }),
)

// ─── ph-k10-lb5-messung: Messen und protokollieren ────────────────────────────

const messung: Topic['generate'] = mixedVariants(
  val({
    key: 'mess-reaktion-anteil',
    q: 'Beim Messen der Periodendauer eines Pendels entsteht beim Starten und Stoppen von Hand zusammen eine Unsicherheit von etwa 0,2 s. Gemessen werden 10 Perioden, die Stoppuhr zeigt 14,3 s. Wie viel Prozent der gemessenen Zeit macht die Unsicherheit aus? Runde auf eine Nachkommastelle.',
    value: 1.4,
    unit: '%',
    kind: 'decimal',
    eps: 0.05,
    solution: '1,4 %',
    why: 'Der Anteil ist 0,2 s : 14,3 s ≈ 0,014, das sind 1,4 %. Hätte man nur eine einzige Periode von etwa 1,43 s gemessen, läge der Anteil bei rund 14 %, also zehnmal so hoch. Deshalb misst man gleich mehrere Perioden und teilt durch ihre Zahl.',
    fw: 'Der Anteil einer Unsicherheit am Messwert heißt relative Unsicherheit: Unsicherheit geteilt durch Messwert, meist in Prozent. Eine feste Unsicherheit wirkt sich umso weniger aus, je größer der gemessene Wert ist.',
  }),
  mc({
    key: 'mess-vielfach-grenzen',
    q: 'Beim Fadenpendel wird die Zeit für 10 Perioden statt für eine Periode gestoppt. Warum misst man in der Praxis nicht gleich 100 Perioden?',
    right: 'Die Schwingung klingt durch Reibung ab und das Mitzählen wird fehleranfällig; 10 bis 20 Perioden sind ein guter Kompromiss.',
    wrong: [
      'Die Periodendauer ändert sich mit der Zahl der gemessenen Perioden, sodass T nur bei 10 Perioden richtig bestimmt wird.',
      'Eine längere Messdauer vergrößert die relative Unsicherheit durch die Reaktionszeit, weil sich die Fehler summieren.',
      'Je mehr Perioden gestoppt werden, desto ungenauer wird die Zählung; eine einzelne Periode ist daher am genauesten.',
    ],
    why: 'Mit mehr Perioden sinkt die relative Unsicherheit der Zeitmessung, aber der Aufbau setzt Grenzen: Die Amplitude nimmt ab, und man verzählt sich leichter. Die Periodendauer selbst hängt nicht davon ab, wie viele Perioden man stoppt, und die Reaktionszeit fällt nur zweimal an, am Anfang und am Ende.',
    fw: 'Je mehr Perioden zusammengefasst gemessen werden, desto kleiner wird die relative Unsicherheit der Zeitmessung. Dem stehen praktische Grenzen des Versuchsaufbaus entgegen.',
  }),
  mc({
    key: 'mess-stellen-t10',
    q: 'Die Handstoppuhr zeigt für 10 Perioden eines Pendels 14,32 s an; die Unsicherheit der Handmessung liegt bei etwa 0,2 s. Wie trägst du die Zeit und die Periodendauer sinnvoll ins Protokoll ein?',
    right: 't₁₀ = 14,3 s und T = 1,43 s',
    wrong: [
      't₁₀ = 14,32 s und T = 1,432 s',
      't₁₀ = 14 s und T = 1,4 s',
      't₁₀ = 14,32 s und T = 1,4 s',
    ],
    why: 'Die Anzeige in Hundertstelsekunden täuscht eine Genauigkeit vor, die die Handmessung nicht hat: Mit einer Unsicherheit von 0,2 s ist die Zehntelsekunde die letzte sinnvolle Stelle. Da durch die genaue Zahl 10 geteilt wird, rückt die Periodendauer eine Stelle nach rechts. Ganze Sekunden würden dagegen Information wegwerfen, die noch verlässlich ist.',
    fw: 'Im Protokoll stehen so viele Stellen, wie die Messunsicherheit rechtfertigt. Zusätzliche Stellen aus der Anzeige täuschen eine Genauigkeit vor, die nicht vorhanden ist.',
    hint: 'Wähle den passenden Protokolleintrag:',
  }),
  srt({
    key: 'mess-ablauf-pendel',
    q: 'Die Periodendauer eines Fadenpendels wird mit der Handstoppuhr aus 10 Perioden bestimmt. Bringe die Arbeitsschritte in die richtige Reihenfolge.',
    inOrder: [
      'Pendel um einen kleinen Winkel auslenken und ohne Stoß loslassen',
      'Einige Schwingungen abwarten, bis die Bewegung gleichmäßig verläuft',
      'Stoppuhr beim Durchgang durch die Ruhelage starten und dabei „null“ zählen',
      'Die Durchgänge in gleicher Richtung mitzählen und beim zehnten Durchgang stoppen',
      'Die Zeit t₁₀ sofort mit Einheit ins Protokoll eintragen',
      'Die Periodendauer T = t₁₀ : 10 berechnen und die Messung wiederholen',
    ],
    why: 'Man startet erst, wenn die Schwingung gleichmäßig ist, und nutzt die Ruhelage als Marke, weil das Pendel dort schnell durchläuft und der Zeitpunkt am besten zu erkennen ist. Beim Zählen gilt „null, eins, zwei …“, damit es genau 10 Perioden sind. Notiert wird sofort, gerechnet danach.',
    fw: 'Bei Zeitmessungen von Hand wählt man einen eindeutigen Start- und Stopppunkt und zählt die Durchgänge mit. Messwerte werden sofort mit Einheit notiert und erst danach weiterverarbeitet.',
  }),
  val({
    key: 'mess-wellenlaenge-standbild',
    q: 'Im Stroboskoplicht steht das Wellenbild in der Wellenwanne still. Auf dem Standbild wird der Abstand vom ersten bis zum sechsten Wellenberg einer Reihe mit 11,5 cm gemessen. Wie groß ist die Wellenlänge?',
    value: 2.3,
    unit: 'cm',
    kind: 'decimal',
    eps: 0.01,
    solution: '2,3 cm',
    why: 'Zwischen dem ersten und dem sechsten Wellenberg liegen fünf Abstände, also fünf Wellenlängen. Es gilt λ = 11,5 cm : 5 = 2,3 cm. Teilt man durch 6, ergibt sich ein zu kleiner Wert.',
    fw: 'Die Wellenlänge ist der Abstand zweier benachbarter gleicher Wellenpunkte, zum Beispiel zweier Wellenberge. Misst man über viele Wellenlängen auf einmal, verteilt sich die Unsicherheit der Längenmessung auf viele Wellenlängen.',
  }),
  ms({
    key: 'mess-welle-genauigkeit',
    q: 'Die Wellenlänge soll am Standbild einer Wasserwelle möglichst genau mit einem Lineal bestimmt werden. Welche Vorgehensweisen verbessern die Messung?',
    right: [
      'Den Abstand über mehrere Wellenlängen messen und durch die Zahl der Abstände teilen.',
      'Das Lineal parallel zur Ausbreitungsrichtung anlegen und senkrecht auf die Skala blicken.',
      'Immer von derselben Stelle der Wellenform aus messen, zum Beispiel von Wellenberg zu Wellenberg.',
      'Die Messung an einer anderen Stelle der Wanne wiederholen und die Werte mitteln.',
    ],
    wrong: [
      'Nur zwischen den ersten beiden Wellenbergen messen, weil dort die Wellen am deutlichsten sind.',
      'Vom Wellenberg bis zum nächsten Wellental messen und den Wert direkt als Wellenlänge notieren.',
      'Das Lineal schräg anlegen, damit die Skala besser zu sehen ist.',
    ],
    why: 'Über mehrere Wellenlängen zu messen verkleinert die relative Unsicherheit. Senkrechtes Ablesen vermeidet Fehler durch schrägen Blick, und gleiche Messpunkte der Wellenform sowie eine Wiederholung an anderer Stelle sichern das Ergebnis. Von Berg zu Tal ist nur eine halbe Wellenlänge.',
    fw: 'Die Genauigkeit einer Längenmessung hängt vom Gerät, vom Ablesen und von der Zahl der erfassten Wellenlängen ab. Ein sauberes Verfahren legt fest, wo gemessen und wie abgelesen wird.',
  }),
  (): Task =>
    withFw(
      meterReadTask({
        question:
          'Zur Bestimmung der Federhärte D hängt ein Wägestück an einem Federkraftmesser. Lies die Gewichtskraft für die Messwerttabelle ab.',
        instrument: 'kraftmesser',
        mode: 'read',
        min: 0,
        max: 2,
        majorStep: 0.5,
        minorStep: 0.1,
        unit: 'N',
        value: 1.3,
        range: 'Messbereich 0 … 2 N',
        solution: '1,3 N',
        explanation:
          'Zwischen zwei Zahlenmarken (Abstand 0,5 N) liegen fünf Abschnitte, ein Abschnitt steht also für 0,1 N. Der Zeiger steht drei Abschnitte hinter der Marke 1,0 N, die Gewichtskraft beträgt 1,3 N.',
        dedupeKey: `${KEY}-mess-meter-kraft-feder`,
      }),
      'Vor dem Ablesen bestimmt man den Wert eines Skalenabschnitts. Man liest senkrecht auf die Skala ab, damit keine Parallaxe entsteht, und notiert den Wert mit Einheit.',
    ),
  (): Task =>
    withFw(
      meterReadTask({
        question:
          'Für die Schallgeschwindigkeit wird die Lufttemperatur im Raum mit dem Thermometer gemessen. Lies die Temperatur ab.',
        instrument: 'thermometer',
        mode: 'read',
        min: 0,
        max: 40,
        majorStep: 10,
        minorStep: 1,
        unit: '°C',
        value: 23,
        range: 'Messbereich 0 … 40 °C',
        solution: '23 °C',
        explanation:
          'Zwischen zwei Zahlenmarken (Abstand 10 °C) liegen zehn Abschnitte, ein Abschnitt steht also für 1 °C. Das Ende der Flüssigkeitssäule liegt drei Abschnitte über der Marke 20 °C, die Temperatur beträgt 23 °C.',
        dedupeKey: `${KEY}-mess-meter-thermometer-schall`,
      }),
      'Bei einem Flüssigkeitsthermometer liest man am oberen Ende der Flüssigkeitssäule ab, mit dem Blick waagerecht zur Säule. Die Raumtemperatur geht bei Schallmessungen in den Vergleichswert ein und wird deshalb mit protokolliert.',
    ),
  cls({
    key: 'mess-tabelle-linse',
    q: 'Für die Messreihe mit einer Sammellinse wird eine Messwerttabelle angelegt. Ordne jede Angabe der passenden Art zu.',
    slots: ['direkt abgelesen', 'aus Messwerten berechnet', 'einmalige Angabe über der Tabelle'],
    items: [
      ['Gegenstandsweite g', 0],
      ['Bildweite b', 0],
      ['Bildhöhe B', 0],
      ['Kehrwert 1/b', 1],
      ['Abbildungsmaßstab B : G', 1],
      ['Gegenstandshöhe G = 3,0 cm (bei allen Messungen gleich)', 2],
      ['Brennweite laut Aufdruck der Linse', 2],
    ],
    why: 'Weiten und Höhen werden an Bank und Schirm abgelesen. Der Kehrwert 1/b und der Abbildungsmaßstab entstehen erst durch Rechnen und bekommen eigene Spalten. Was sich während der Reihe nicht ändert, schreibt man einmal über die Tabelle.',
    fw: 'Eine Messwerttabelle trennt abgelesene Werte von berechneten Werten, damit jede Spalte ihre Herkunft zeigt. Angaben, die sich während der Messreihe nicht ändern, stehen nur einmal über der Tabelle.',
  }),
  (): Task => ({
    ...coordinateClickTask({
      question:
        'Bei der Schallmessung wurden für verschiedene Mikrofonabstände s diese Laufzeiten t gemessen (s in m | t in ms): (1 | 3), (2 | 6), (3 | 8), (4 | 12) und (5 | 15). Trage die fünf Messpunkte in das Diagramm ein (waagerecht: Abstand s in m, senkrecht: Laufzeit t in ms; 1 ms = 0,001 s).',
      x: 1,
      y: 3,
      points: [
        { x: 1, y: 3 },
        { x: 2, y: 6 },
        { x: 3, y: 8 },
        { x: 4, y: 12 },
        { x: 5, y: 15 },
      ],
      xRange: [0, 6],
      yRange: [0, 16],
      cellSize: 28,
      solution: 'Punkte (1 | 3), (2 | 6), (3 | 8), (4 | 12) und (5 | 15)',
      explanation:
        'Jedes Wertepaar ergibt einen Punkt: Der erste Wert gehört zur waagerechten, der zweite zur senkrechten Achse. Der Punkt (3 | 8) liegt etwas unterhalb der Linie der übrigen Punkte, das ist die typische Streuung einer Messung.',
      dedupeKey: `${KEY}-mess-schall-punkte`,
    }),
    fachwissen: {
      text: 'Messwerte trägt man als einzelne Punkte oder Kreuze ein und verbindet sie nicht Punkt für Punkt. Die Achsen werden mit Größe und Einheit beschriftet, damit das Diagramm ohne Zusatztext lesbar ist.',
    },
  }),
  val({
    key: 'mess-brechung-winkel',
    q: 'Beim Brechungsversuch liest ein Schüler am Winkelmesser den Winkel zwischen dem einfallenden Strahl und der Glasoberfläche ab: 35°. Im Protokoll soll der Einfallswinkel α stehen. Welchen Wert trägst du ein?',
    value: 55,
    unit: '°',
    kind: 'integer',
    solution: '55°',
    why: 'Der Einfallswinkel wird zum Einfallslot gemessen, das senkrecht auf der Oberfläche steht. Zwischen Oberfläche und Lot liegen 90°, also ist α = 90° − 35° = 55°.',
    fw: 'Winkel bei Reflexion und Brechung bezieht man auf das Einfallslot, die Senkrechte auf der Grenzfläche im Auftreffpunkt. Wird ein Winkel anders gemessen, rechnet man ihn vor dem Eintragen ins Protokoll um.',
  }),
  val({
    key: 'mess-bildweite-bank',
    q: 'Auf der optischen Bank stehen die Reiter bei diesen Marken der Skala: Gegenstand 10,0 cm, Linse 35,0 cm, Schirm 82,5 cm. Berechne die Bildweite b (Abstand zwischen Linse und Schirm) in cm.',
    value: 47.5,
    unit: 'cm',
    kind: 'decimal',
    eps: 0.05,
    solution: '47,5 cm',
    why: 'Die Bildweite ist der Abstand von der Linse zum Schirm: b = 82,5 cm − 35,0 cm = 47,5 cm. Die Gegenstandsweite wäre 35,0 cm − 10,0 cm = 25,0 cm.',
    fw: 'Gegenstandsweite und Bildweite sind Abstände von der Linse, keine Positionen auf der Bank. Man erhält sie als Differenz zweier Ablesungen.',
  }),
  mc({
    key: 'mess-schaerfe-bildweite',
    q: 'Auf dem Schirm erscheint das Bild einer Kerze über einen Bereich von etwa 3 cm Schirmverschiebung scharf. Wie bestimmst du die Bildweite b am zuverlässigsten?',
    right: 'Den Schirm von beiden Seiten bis zum Rand des scharfen Bereichs schieben und den Mittelwert der beiden Stellungen verwenden.',
    wrong: [
      'Den Schirm von einer Seite verschieben und beim ersten scharfen Eindruck ablesen.',
      'Die Stellung nehmen, bei der das Bild am größten erscheint.',
      'Die Stellung am näher zur Linse liegenden Rand des Bereichs nehmen, weil dort das Bild heller ist.',
    ],
    why: 'Das Auge erkennt Schärfe nur innerhalb eines Bereichs. Stellt man von beiden Seiten ein, trifft man die Mitte des Bereichs, und die Streuung durch die Einstellrichtung hebt sich weitgehend auf. Das Ablesen am Rand liefert dagegen immer einen einseitig verschobenen Wert.',
    fw: 'Das Auge erkennt Schärfe nicht punktgenau, sondern nur innerhalb eines kleinen Bereichs. Ein Verfahren, das die Streuung der Einstellung berücksichtigt, liefert den verlässlicheren Wert.',
  }),
  val({
    key: 'mess-zwei-mikrofone',
    q: 'Zwei Mikrofone stehen 1,20 m auseinander (mit dem Maßband gemessen). Ein elektronischer Zeitmesser zeigt, dass der Knall das zweite Mikrofon 3,5 ms nach dem ersten erreicht (1 ms = 0,001 s). Berechne die Schallgeschwindigkeit in m/s und runde auf eine ganze Zahl.',
    value: 343,
    unit: 'm/s',
    kind: 'integer',
    solution: '343 m/s',
    why: 'Die Zeit ist 3,5 ms = 0,0035 s. Damit ist v = 1,20 m : 0,0035 s ≈ 342,9 m/s, gerundet 343 m/s. Setzt man 3,5 statt 0,0035 ein, erhält man einen tausendfach zu kleinen Wert.',
    fw: 'Die Geschwindigkeit ist der Quotient aus zurückgelegter Strecke und benötigter Zeit, v = s : t. Dabei müssen Strecke und Zeit in zueinander passenden Einheiten stehen.',
  }),
  val({
    key: 'mess-newton-beschleunigung',
    q: 'Ein Wagen startet aus der Ruhe und legt s = 1,00 m zurück. Die Lichtschranken-Zeitmessung ergibt gemittelt t = 1,54 s. Berechne die Beschleunigung a des Wagens (Reibung vernachlässigt). Runde auf zwei Nachkommastellen.',
    value: 0.84,
    unit: 'm/s²',
    kind: 'decimal',
    eps: 0.01,
    solution: '0,84 m/s²',
    why: 'Aus s = ½ · a · t² folgt a = 2 · s : t² = 2 · 1,00 m : (1,54 s)² = 2,00 m : 2,37 s² ≈ 0,84 m/s². Die Beschleunigung wurde hier nicht direkt gemessen, sondern aus Strecke und Zeit berechnet.',
    fw: 'Eine indirekte Messung bestimmt eine Größe aus anderen gemessenen Größen mithilfe einer Formel. Für eine Bewegung aus der Ruhe mit gleichbleibender Beschleunigung gilt s = ½ · a · t².',
  }),
)


// ─── ph-k10-lb5-auswertung: Auswertung ────────────────────────────────────────

const auswertung: Topic['generate'] = mixedVariants(
  pm({
    key: 'ausw-linearisieren-zuordnung',
    q: 'Aus Messreihen sollen Geraden entstehen, aus deren Steigung oder Achsenabschnitt eine gesuchte Größe folgt. Ordne jeder Messreihe die Auftragung zu, die eine Gerade ergibt.',
    pairs: [
      ['Fadenpendel: Länge l und Periodendauer T', 'T² senkrecht gegen l waagerecht'],
      ['Federschwinger: Masse m und Periodendauer T', 'T² senkrecht gegen m waagerecht'],
      ['Sammellinse: Gegenstandsweite g und Bildweite b', '1/b senkrecht gegen 1/g waagerecht'],
      ['Lichtbrechung: Einfallswinkel α und Brechungswinkel β', 'sin α senkrecht gegen sin β waagerecht'],
    ],
    why: 'Aus T = 2π · √(l/g) und T = 2π · √(m/D) folgt T² = 4π² · l / g und T² = 4π² · m / D, also jeweils eine Gerade durch den Ursprung. Aus 1/f = 1/g + 1/b wird 1/b = 1/f − 1/g, und das Brechungsgesetz sin α = n · sin β ist ebenfalls eine Ursprungsgerade. Trägt man die Größen unverändert auf, erhält man dagegen Kurven.',
    fw: 'Linearisieren heißt, die Größen so zu wählen, dass der Zusammenhang eine Gerade ergibt. Dazu stellt man die Formel um, bis sie die Form y = m · x + c hat.',
  }),
  (): Task =>
    withFw(
      coordinateDrawTask({
        question:
          'Ein Wagen mit Reibung (Gesamtmasse 2,0 kg) wird mit verschiedenen Zugkräften F beschleunigt. Die Beschleunigung a wurde gemessen (F in N waagerecht | a in m/s² senkrecht): (3 | 0,6), (4 | 1,1), (5 | 1,4), (6 | 1,9), (7 | 2,4), (8 | 3,1). Die Punkte sind im Bild dargestellt. Zeichne die Ausgleichsgerade; sie muss nicht durch den Ursprung gehen.',
        solutionScene: gridScene(9, 4, [
          { x: 2, y: 0 },
          { x: 8, y: 3 },
        ]),
        solution: 'Gerade durch (2 | 0) und (8 | 3)',
        explanation:
          'Die Punkte liegen um eine Gerade, die die waagerechte Achse bei etwa 2 N schneidet. Die Gerade durch (2 | 0) und (8 | 3) beschreibt die Messpunkte gut: Etwa gleich viele Punkte liegen oberhalb und unterhalb.',
        allowedTools: ['select', 'line', 'delete'],
        instruction: 'Zeichne die Gerade mit dem Linienwerkzeug durch zwei Gitterpunkte:',
        visualContent: dataPointsSvg(9, 4, [
          { x: 3, y: 0.6 },
          { x: 4, y: 1.1 },
          { x: 5, y: 1.4 },
          { x: 6, y: 1.9 },
          { x: 7, y: 2.4 },
          { x: 8, y: 3.1 },
        ]),
        xRange: [0, 9],
        yRange: [0, 4],
        snap: 'integer',
        tol: 0.15,
      }),
      'Eine Ausgleichsgerade beschreibt den Verlauf der Messpunkte am besten und muss nicht durch jeden Punkt gehen. Sie geht nur dann durch den Ursprung, wenn der erwartete Zusammenhang es verlangt; sonst legt man sie so, dass sie dem Verlauf der Punkte folgt.',
      'ausw-newton-gerade-zeichnen',
    ),
  mc({
    key: 'ausw-newton-achsenabschnitt',
    q: 'Im a-F-Diagramm eines Wagenversuchs (F waagerecht, a senkrecht) schneidet die Ausgleichsgerade die F-Achse bei etwa 2 N, nicht im Ursprung. Wie ist das zu deuten?',
    right: 'Etwa 2 N der Zugkraft werden von der Reibung aufgehoben; erst die darüber hinausgehende Kraft beschleunigt den Wagen.',
    wrong: [
      'Der Wagen wird schon ohne Zugkraft beschleunigt; die Messung ist deshalb fehlerhaft.',
      'Die Messwerte streuen zufällig, der Achsenabschnitt hat keine Bedeutung und wird ignoriert.',
      'Der Achsenabschnitt gibt die Masse des Wagens an, die Masse beträgt also 2 kg.',
    ],
    why: 'Bei F = 2 N ist a noch null: Die Zugkraft reicht gerade aus, um die Reibung auszugleichen. Erst für größere Kräfte entsteht eine resultierende Kraft und damit eine Beschleunigung. Ein Achsenabschnitt, der immer wieder bei demselben Wert auftritt, ist kein Zufall, sondern verweist auf eine feste, zusätzlich wirkende Größe.',
    fw: 'Eine Ausgleichsgerade, die nicht durch den Ursprung geht, obwohl man eine Ursprungsgerade erwartet, weist auf eine Abweichung zwischen Modell und Messung hin. Der Achsenabschnitt lässt sich oft physikalisch deuten.',
    hint: 'Wähle die zutreffende Deutung:',
  }),
  val({
    key: 'ausw-newton-masse',
    q: 'Im a-F-Diagramm eines anderen Wagenversuchs hat die Ausgleichsgerade die Steigung 0,80 (m/s²) pro N (das entspricht 0,80 1/kg). Berechne die bewegte Gesamtmasse in kg.',
    value: 1.25,
    unit: 'kg',
    kind: 'decimal',
    eps: 0.01,
    solution: '1,25 kg',
    why: 'Aus a = F : m folgt, dass die Steigung des a-F-Diagramms der Kehrwert der Masse ist: 1/m = 0,80 1/kg. Also gilt m = 1 : 0,80 1/kg = 1,25 kg. Die Steigung selbst ist nicht die Masse.',
    fw: 'Aus F = m · a folgt a = F : m. Im a-F-Diagramm hängt die Steigung deshalb mit der Masse zusammen, und zwar nicht unmittelbar, sondern über eine Umrechnung.',
  }),
  val({
    key: 'ausw-feder-haerte',
    q: 'Für einen Federschwinger wird T² gegen die Masse m aufgetragen. Die Ausgleichsgerade hat die Steigung k = 1,58 s²/kg. Berechne die Federhärte D in N/m.',
    value: 25,
    unit: 'N/m',
    kind: 'decimal',
    eps: 0.2,
    solution: '25,0 N/m',
    why: 'Die Steigung der T²-m-Geraden ist k = 4π² : D. Also gilt D = 4π² : k = 39,5 : 1,58 s²/kg ≈ 25,0 kg/s², das sind 25,0 N/m. Je steiler die Gerade, desto weicher die Feder.',
    fw: 'Für den Federschwinger gilt T = 2π · √(m/D), also T² = 4π² · m / D. Im Diagramm T² gegen m ist das eine Gerade durch den Ursprung, deren Steigung nur von der Federhärte abhängt.',
  }),
  srt({
    key: 'ausw-ablauf-feder',
    q: 'Aus den Messwerten eines Federschwingers soll die Federhärte D bestimmt werden. Bringe die Auswertungsschritte in die richtige Reihenfolge.',
    inOrder: [
      'Aus der Zeit t₁₀ die Periodendauer T berechnen',
      'T² für jede Masse berechnen',
      'Die Punkte (m | T²) in ein Diagramm eintragen',
      'Eine Ausgleichsgerade durch die Punkte legen',
      'Mit einem Steigungsdreieck die Steigung k bestimmen',
      'Aus k die Federhärte D berechnen',
    ],
    why: 'Erst werden aus den Messwerten die Größen berechnet, die aufgetragen werden. Danach folgen Diagramm, Ausgleichsgerade und Steigung, und zuletzt wird die gesuchte Größe aus der Steigung bestimmt. Ein Steigungsdreieck liest man in einem möglichst großen Abschnitt der Geraden ab.',
    fw: 'Eine grafische Auswertung folgt festen Schritten: Größen berechnen, Punkte eintragen, Gerade legen, Steigung bestimmen, gesuchte Größe berechnen. Ein großes Steigungsdreieck verkleinert den Einfluss des Ablesens.',
  }),
  (): Task => ({
    ...coordinateClickTask({
      question:
        'Bei einer Sammellinse wurden 1/g (waagerecht, in 1/m) und 1/b (senkrecht, in 1/m) bestimmt. Die Messpunkte und die Ausgleichsgerade sind eingezeichnet. Markiere den Punkt, in dem die Gerade die senkrechte Achse schneidet.',
      x: 0,
      y: 10,
      xRange: [0, 10],
      yRange: [0, 12],
      cellSize: 28,
      markers: [
        { x: 2, y: 8.1, color: '#c62828' },
        { x: 4, y: 5.9, color: '#c62828' },
        { x: 5, y: 5.1, color: '#c62828' },
        { x: 6, y: 3.9, color: '#c62828' },
        { x: 8, y: 2.1, color: '#c62828' },
      ],
      guide: { from: { x: 0, y: 10 }, to: { x: 10, y: 0 } },
      solution: 'Punkt (0 | 10)',
      explanation:
        'Der Schnittpunkt mit der senkrechten Achse liegt bei 1/g = 0 und 1/b = 10 pro Meter. Für 1/g = 0 ergibt die Gleichung 1/b = 1/f − 1/g gerade 1/b = 1/f, der Achsenabschnitt ist also 1/f.',
      dedupeKey: `${KEY}-ausw-linse-achsenabschnitt-markieren`,
    }),
    fachwissen: {
      text: 'Aus der Abbildungsgleichung 1/f = 1/g + 1/b folgt 1/b = 1/f − 1/g. Im Diagramm 1/b gegen 1/g ist das eine Gerade mit festem Achsenabschnitt und fester Steigung.',
    },
  }),
  val({
    key: 'ausw-linse-brennweite',
    q: 'Im 1/b-1/g-Diagramm einer anderen Linse schneidet die Ausgleichsgerade die senkrechte Achse bei 8,0 pro Meter (1/m). Berechne daraus die Brennweite f in cm.',
    value: 12.5,
    unit: 'cm',
    kind: 'decimal',
    eps: 0.05,
    solution: '12,5 cm',
    why: 'Der Achsenabschnitt der Geraden ist 1/f = 8,0 pro Meter. Der Kehrwert ist f = 1 : 8,0 m⁻¹ = 0,125 m = 12,5 cm.',
    fw: 'Der Achsenabschnitt im 1/b-1/g-Diagramm hängt mit der Brennweite zusammen. Aus einem Kehrwert gewinnt man die Größe selbst, indem man den Kehrwert bildet und auf passende Einheiten achtet.',
  }),
  mc({
    key: 'ausw-pendel-offset-ursache',
    q: 'Bei einem Fadenpendel wird T² gegen die gemessene Länge l aufgetragen. Die Ausgleichsgerade ist so steil wie erwartet, schneidet die T²-Achse aber bei +0,20 s². Die Länge wurde vom Aufhängepunkt bis zur Oberkante der Kugel gemessen. Was bedeutet der Achsenabschnitt?',
    right: 'Die wahre Pendellänge ist um etwa den Kugelradius größer als die gemessene; der Achsenabschnitt gehört zu diesem Versatz der Länge.',
    wrong: [
      'Das Pendel schwingt auch bei der Länge null noch, weil die Kugel selbst eine Masse hat.',
      'Die Stoppuhr zeigte vor dem Start bereits 0,2 s an, deshalb sind alle Zeiten um denselben Betrag zu groß.',
      'Der Achsenabschnitt ist ein zufälliger Fehler und verschwindet, wenn man mehr Messpunkte aufnimmt.',
    ],
    why: 'Misst man die Länge nur bis zur Oberkante, fehlt bei jeder Messung derselbe Betrag, der Radius der Kugel. Der Versatz bleibt für alle Punkte gleich und verschiebt die Gerade parallel nach oben. Zufällige Fehler würden dagegen die Punkte streuen lassen und die Gerade nicht verschieben.',
    fw: 'Eine Ausgleichsgerade, die nicht durch den Ursprung geht, obwohl man eine Ursprungsgerade erwartet, weist auf eine Abweichung zwischen Modell und Messung hin. Der Achsenabschnitt lässt sich oft physikalisch deuten.',
    hint: 'Wähle die zutreffende Deutung:',
  }),
  val({
    key: 'ausw-pendel-offset-laenge',
    q: 'Die T²-l-Gerade eines Fadenpendels schneidet die T²-Achse bei 0,20 s². Berechne mit g = 9,81 m/s², um wie viele Zentimeter die gemessene Länge zu kurz war.',
    value: 5,
    unit: 'cm',
    kind: 'decimal',
    eps: 0.1,
    solution: '5,0 cm',
    why: 'Die Gerade lautet T² = 4π²/g · (l + Δl). Der Achsenabschnitt ist 4π²/g · Δl = 0,20 s². Damit ist Δl = 0,20 s² · 9,81 m/s² : 39,5 ≈ 0,050 m = 5,0 cm. Das passt zum Radius einer Kugel mit 10 cm Durchmesser.',
    fw: 'Für das Fadenpendel gilt T² = 4π²/g · l. Ein fester Versatz Δl der gemessenen Länge verschiebt die Gerade um den Betrag 4π²/g · Δl auf der T²-Achse.',
  }),
  ms({
    key: 'ausw-g-plausibel',
    q: 'Fünf Gruppen bestimmen mit Fadenpendeln die Fallbeschleunigung (Vergleichswert g = 9,81 m/s²). Welche Ergebnisse sind im Rahmen üblicher Messunsicherheiten plausibel?',
    right: ['g = 9,5 m/s²', 'g = 10,2 m/s²'],
    wrong: ['g = 98 m/s²', 'g = 0,98 m/s²', 'g = 3,1 m/s²'],
    why: 'Plausible Ergebnisse liegen wenige Prozent neben dem Vergleichswert: 9,5 m/s² und 10,2 m/s² weichen um 3 % bzw. 4 % ab. Die Werte 98 m/s² und 0,98 m/s² liegen um den Faktor 10 daneben, das deutet auf Einheitenfehler hin, etwa Zentimeter statt Meter. Auch 3,1 m/s² ist um mehr als den Faktor 3 zu klein und verweist auf einen Rechenfehler.',
    fw: 'Vor der Feinauswertung prüft man die Größenordnung: Liegt das Ergebnis um einen Faktor 10 oder mehr neben dem erwarteten Wert, steckt meist ein Einheiten- oder Rechenfehler dahinter. Abweichungen von wenigen Prozent sind dagegen durch Messunsicherheiten erklärbar.',
  }),
  val({
    key: 'ausw-brechzahl-steigung',
    q: 'Bei einem Brechungsversuch (Luft → Plexiglas) liegt die Ausgleichsgerade im Diagramm mit sin β waagerecht und sin α senkrecht durch die Punkte (0,20 | 0,30) und (0,50 | 0,75). Berechne die Brechzahl n aus der Steigung.',
    value: 1.5,
    unit: '',
    kind: 'decimal',
    eps: 0.01,
    solution: 'n = 1,5',
    why: 'Die Steigung ist (0,75 − 0,30) : (0,50 − 0,20) = 0,45 : 0,30 = 1,5. Wegen sin α = n · sin β ist die Steigung der Geraden die Brechzahl, also n = 1,5. Ein Steigungsdreieck mit weit auseinander liegenden Punkten ist dabei genauer als eines mit nahen Punkten.',
    fw: 'Das Brechungsgesetz für den Übergang von Luft in ein Medium lautet sin α : sin β = n. Die Steigung einer Geraden berechnet man als Quotient der Änderung der senkrechten Größe durch die Änderung der waagerechten Größe.',
  }),
  (): Task =>
    withFw(
      coordinateDrawTask({
        question:
          'Bei der Schallmessung mit zwei Mikrofonen wurden für verschiedene Abstände s diese Laufzeiten t gemessen (s in m waagerecht | t in ms senkrecht): (1 | 3,2), (2 | 5,8), (3 | 9,1), (4 | 11,8), (5 | 15,1). Die Punkte sind im Bild dargestellt. Zeichne die Ausgleichsgerade. Sie geht durch den Ursprung, denn bei s = 0 m ist auch die Laufzeit 0 ms.',
        solutionScene: gridScene(5, 16, [
          { x: 0, y: 0 },
          { x: 5, y: 15 },
        ]),
        solution: 'Gerade durch den Ursprung und den Punkt (5 | 15)',
        explanation:
          'Die Punkte streuen um eine Gerade durch den Ursprung. Die Gerade durch (0 | 0) und (5 | 15) beschreibt sie gut, ihre Steigung beträgt 3 ms pro Meter. Daraus ergibt sich eine Schallgeschwindigkeit von etwa 1 m : 0,003 s ≈ 333 m/s.',
        allowedTools: ['select', 'line', 'delete'],
        instruction: 'Zeichne die Gerade mit dem Linienwerkzeug durch zwei Gitterpunkte:',
        visualContent: dataPointsSvg(5, 16, [
          { x: 1, y: 3.2 },
          { x: 2, y: 5.8 },
          { x: 3, y: 9.1 },
          { x: 4, y: 11.8 },
          { x: 5, y: 15.1 },
        ]),
        xRange: [0, 5],
        yRange: [0, 16],
        snap: 'integer',
        tol: 0.15,
      }),
      'Eine Ausgleichsgerade nutzt alle Messpunkte gemeinsam und gleicht zufällige Abweichungen der Einzelwerte aus. Sie wird so gelegt, dass etwa gleich viele Punkte oberhalb und unterhalb liegen.',
      'ausw-schall-gerade-zeichnen',
    ),
  mc({
    key: 'ausw-wellen-auftragung',
    q: 'Bei Wasserwellen wird für verschiedene Erregerfrequenzen f die Wellenlänge λ gemessen; die Wellengeschwindigkeit v ist dabei immer gleich. Welche Auftragung ergibt eine Gerade, aus deren Steigung man v erhält?',
    right: 'λ senkrecht gegen 1/f waagerecht',
    wrong: [
      'λ senkrecht gegen f waagerecht',
      'f senkrecht gegen λ waagerecht',
      'λ² senkrecht gegen f waagerecht',
    ],
    why: 'Aus v = λ · f folgt λ = v · (1/f). Trägt man λ gegen 1/f auf, entsteht eine Gerade durch den Ursprung mit der Steigung v. Aus λ gegen f dagegen ergibt sich eine fallende Kurve, ebenso aus f gegen λ.',
    fw: 'Eine Gerade durch den Ursprung entsteht, wenn zwei aufgetragene Größen zueinander proportional sind. Ist eine Größe zu einer anderen umgekehrt proportional, trägt man ihren Kehrwert auf.',
    hint: 'Wähle die Auftragung:',
  }),
  mc({
    key: 'ausw-kehrwert-linsengleichung',
    q: 'Bei einer Sammellinse werden g = 30 cm und b = 15 cm gemessen. Ein Schüler rechnet 1/f = 1/30 cm + 1/15 cm = 0,10 1/cm und schreibt „f = 0,10 cm“ ins Protokoll. Was ist falsch?',
    right: 'Er hat den Kehrwert nicht gebildet: Aus 1/f = 0,10 1/cm folgt f = 10 cm.',
    wrong: [
      'Er hätte g und b zuerst in Meter umrechnen müssen, sonst gilt die Abbildungsgleichung nicht.',
      'Die Abbildungsgleichung lautet 1/f = 1/g − 1/b, deshalb darf man die Kehrwerte nicht addieren.',
      'Nichts, denn 1/f = 0,10 1/cm bedeutet f = 0,10 cm.',
    ],
    why: 'Die Summe 1/30 + 1/15 = 3/30 = 0,10 ist richtig, sie gibt aber 1/f an, nicht f. Der Kehrwert ergibt f = 1 : 0,10 cm⁻¹ = 10 cm. Eine Brennweite von 0,10 cm wäre auch unplausibel, denn sie läge weit unter den gemessenen Weiten.',
    fw: 'Die Abbildungsgleichung 1/f = 1/g + 1/b verknüpft die Kehrwerte der drei Größen. Bei jeder Rechnung lohnt ein Plausibilitätscheck: Passt das Ergebnis zur Größenordnung der Messwerte?',
    hint: 'Wähle den Fehler:',
  }),
)


// ─── ph-k10-lb5-fehler: Fehlerabschätzung ─────────────────────────────────────

const fehler: Topic['generate'] = mixedVariants(
  (): Task => ({
    ...barChartTask({
      question:
        'Bei einem Pendelversuch zur Bestimmung von g wurden die Länge l = 0,500 m (Unsicherheit 0,005 m) und die Zeit für 10 Perioden t₁₀ = 15,0 s (Unsicherheit 0,3 s) gemessen. Die Periodendauer ist T = t₁₀ : 10, und es gilt g = 4π² · l / T². Stelle die relativen Unsicherheiten von l, von t₁₀, von T² und von g in Prozent dar.',
      categories: ['l', 't₁₀', 'T²', 'g'],
      data: [1, 2, 4, 5],
      yMax: 6,
      step: 1,
      yLabel: 'rel. Unsicherheit in %',
      solution: 'l: 1 %, t₁₀: 2 %, T²: 4 %, g: 5 %',
      explanation:
        'Die relative Unsicherheit ist Unsicherheit : Messwert: für l 0,005 : 0,500 = 1 %, für t₁₀ 0,3 : 15,0 = 2 %. Die Periodendauer T hat ebenfalls 2 %. Weil T² = T · T ist, addiert sich die relative Unsicherheit zweimal: 4 %. Für g = 4π² · l / T² addieren sich die Anteile von l und T²: 1 % + 4 % = 5 %. Die Zeitmessung bestimmt das Ergebnis, die Längenmessung trägt wenig bei.',
      instruction:
        'Ziehe jede Säule auf die Höhe der relativen Unsicherheit in Prozent. Bei Produkten und Quotienten addieren sich die relativen Unsicherheiten der Faktoren.',
      dedupeKey: `${KEY}-fehler-pendel-fortpflanzung`,
    }),
    fachwissen: {
      text: 'Die relative Unsicherheit einer Größe ist ihre Unsicherheit geteilt durch den Messwert. Wie sie sich auf eine berechnete Größe überträgt, hängt davon ab, wie diese Größe in der Formel vorkommt.',
    },
  }),
  srt({
    key: 'fehler-feder-rangfolge',
    q: 'Bei einem Federschwinger-Versuch wurden vier Größen mit ihrer Unsicherheit gemessen. Ordne sie nach ihrer relativen Unsicherheit, beginnend mit der kleinsten.',
    inOrder: [
      'Masse m = 0,250 kg ± 0,001 kg',
      'Federlänge l₀ = 0,100 m ± 0,001 m',
      'Zeit für 20 Perioden t₂₀ = 10,0 s ± 0,2 s',
      'Auslenkung x = 0,040 m ± 0,002 m',
    ],
    why: 'Die relative Unsicherheit ist Unsicherheit : Messwert: Masse 0,001 : 0,250 = 0,4 %, Federlänge 0,001 : 0,100 = 1,0 %, Zeit 0,2 : 10,0 = 2,0 %, Auslenkung 0,002 : 0,040 = 5,0 %. Die kleinste absolute Unsicherheit ist also nicht entscheidend, sondern der Anteil am Messwert.',
    fw: 'Die relative Unsicherheit einer Größe ist ihre Unsicherheit geteilt durch den Messwert, meist in Prozent. Erst sie erlaubt es, Messungen mit verschiedenen Einheiten und Größen zu vergleichen.',
  }),
  ms({
    key: 'fehler-feder-verbessern',
    q: 'Bei einem Federschwinger-Versuch zur Bestimmung von D = 4π² · m / T² hat die Masse m eine relative Unsicherheit von 2 %, die Periodendauer T ebenfalls 2 %. Welche Maßnahmen verbessern das Ergebnis für D wirksam?',
    right: [
      'Die Zeit für mehr Perioden messen, zum Beispiel für 40 statt für 20 Perioden.',
      'Die Zeitmessung mit einer Lichtschranke statt mit einer Handstoppuhr durchführen.',
    ],
    wrong: [
      'Die Zahl der Nachkommastellen im Ergebnis erhöhen, damit die Angabe genauer wird.',
      'Die Federhärte aus dem Datenblatt einsetzen und nicht mehr messen.',
      'Die Unsicherheit der Zeitmessung nicht angeben, weil sie klein ist.',
    ],
    why: 'Die Periodendauer geht quadratisch in D ein, ihre Unsicherheit zählt also doppelt. Wirksam sind deshalb Maßnahmen, die die Zeitmessung genauer machen: mehr Perioden pro Messung oder eine elektronische Zeitmessung. Zusätzliche Nachkommastellen machen die Messung nicht genauer, das Weglassen der Unsicherheit verschleiert sie nur, und ein Datenblattwert ersetzt keine Messung.',
    fw: 'Um ein Ergebnis zu verbessern, setzt man bei der Größe an, die am stärksten zur Gesamtunsicherheit beiträgt. Eine Verbesserung ist nur real, wenn die Messung selbst genauer wird und nicht nur ihre Darstellung.',
    hint: 'Tippe alle wirksamen Maßnahmen an:',
  }),
  mc({
    key: 'fehler-schall-vertraeglich',
    q: 'Bei 20 °C beträgt die Schallgeschwindigkeit in Luft laut Literatur 343 m/s. Eine Messreihe ergibt v = (338 ± 8) m/s. Wie ist das Ergebnis einzuordnen?',
    right: 'Die Messung ist mit dem Literaturwert verträglich, denn 343 m/s liegt im Bereich von 330 m/s bis 346 m/s.',
    wrong: [
      'Die Messung weicht vom Literaturwert ab, denn nur gleiche Zahlenwerte gelten als übereinstimmend.',
      'Die Messung ist nicht verträglich, denn der Messwert ist kleiner als der Literaturwert.',
      'Ob die Messung verträglich ist, lässt sich nicht beurteilen, solange nur eine Messreihe vorliegt.',
    ],
    why: 'Das Messergebnis beschreibt einen Bereich von 338 m/s − 8 m/s = 330 m/s bis 338 m/s + 8 m/s = 346 m/s. Der Literaturwert 343 m/s liegt darin. Messung und Literaturwert stimmen daher im Rahmen der Unsicherheit überein; eine Abweichung von 5 m/s ist kleiner als die Unsicherheit von 8 m/s.',
    fw: 'Ein Messergebnis mit Unsicherheit beschreibt einen Bereich von Wert minus Unsicherheit bis Wert plus Unsicherheit. Für den Vergleich zweier Werte zählt, ob sich ihre Bereiche überdecken, nicht, ob die Zahlen gleich sind.',
    hint: 'Wähle die zutreffende Einordnung:',
  }),
  val({
    key: 'fehler-schall-literaturwert-temperatur',
    q: 'Die Schallgeschwindigkeit in Luft hängt von der Lufttemperatur ab. Berechne den Vergleichswert für θ = 23 °C und gib ihn in m/s auf eine Nachkommastelle an.',
    value: 344.8,
    unit: 'm/s',
    kind: 'decimal',
    eps: 0.05,
    solution: '344,8 m/s',
    why: 'Mit der Näherung v ≈ (331 + 0,6 · θ/°C) m/s erhält man für 23 °C: v = 331 m/s + 0,6 · 23 m/s = 331 m/s + 13,8 m/s = 344,8 m/s. Bei 20 °C wären es 343 m/s.',
    fw: 'Für Luft gilt als Näherung v ≈ (331 + 0,6 · θ/°C) m/s, wenn θ die Temperatur in Grad Celsius ist. Ein Vergleichswert muss zu den Bedingungen des Versuchs passen, deshalb wird die Temperatur im Protokoll festgehalten.',
  }),
  ms({
    key: 'fehler-schall-nicht-vertraeglich',
    q: 'Bei 23 °C (Vergleichswert 344,8 m/s) liefert eine Messung der Schallgeschwindigkeit v = (352 ± 4) m/s. Welche Schlüsse und Maßnahmen sind angemessen?',
    right: [
      'Die Messung ist mit dem Vergleichswert nicht verträglich, denn 344,8 m/s liegt außerhalb des Bereichs von 348 m/s bis 356 m/s.',
      'Man sucht nach einem systematischen Fehler, zum Beispiel einem falsch gemessenen Mikrofonabstand oder einem Nullpunktfehler der Zeitmessung.',
      'Die Messung wird mit veränderter Anordnung wiederholt, um zu prüfen, ob die Abweichung bleibt.',
    ],
    wrong: [
      'Die Unsicherheit wird nachträglich auf ± 8 m/s vergrößert, damit der Vergleichswert im Bereich liegt.',
      'Der Messwert wird verworfen, weil er vom Vergleichswert abweicht.',
      'Mehr Einzelmessungen zu mitteln beseitigt jede Abweichung, auch eine systematische.',
    ],
    why: 'Der Messbereich 348 m/s bis 356 m/s schließt den Vergleichswert aus. Mitteln verringert nur zufällige Abweichungen, nicht einen systematischen Fehler, deshalb sucht man nach einer festen Ursache und prüft durch eine geänderte Anordnung, ob sie bleibt. Die Unsicherheit anzupassen oder die Messung zu verwerfen wäre unredlich.',
    fw: 'Passen Messergebnis und Vergleichswert im Rahmen der angegebenen Unsicherheit nicht zusammen, kommen mehrere Ursachen in Frage, etwa ein Messfehler oder eine zu klein angesetzte Unsicherheit. Man prüft sie der Reihe nach, statt Werte anzupassen.',
  }),
  (): Task =>
    withFw(
      numberLineMultiTask({
        question:
          'Eine Messung der Brennweite einer Linse ergibt f = (12,6 ± 0,8) cm. Auf der Linse ist f = 12,5 cm aufgedruckt. Platziere die untere Grenze des Messbereichs, die obere Grenze und den aufgedruckten Wert auf dem Zahlenstrahl (Angaben in cm).',
        min: 11,
        max: 14,
        step: 1,
        snap: 0.1,
        tolerance: 0.1,
        items: [
          { id: 'lo', label: 'f min', value: 11.8 },
          { id: 'hi', label: 'f max', value: 13.4 },
          { id: 'lit', label: 'Aufdr.', value: 12.5 },
        ],
        solution: 'f min = 11,8 cm; f max = 13,4 cm; Aufdruck = 12,5 cm',
        explanation:
          'Der Messbereich reicht von 12,6 cm − 0,8 cm = 11,8 cm bis 12,6 cm + 0,8 cm = 13,4 cm. Der aufgedruckte Wert 12,5 cm liegt innerhalb dieses Bereichs, Messung und Aufdruck sind also verträglich.',
        instruction: 'Ziehe jedes Etikett auf die passende Stelle des Zahlenstrahls (Teilung in cm):',
        dedupeKey: `${KEY}-fehler-linse-intervall`,
      }),
      'Ein Messergebnis mit Unsicherheit beschreibt einen Bereich von Wert minus Unsicherheit bis Wert plus Unsicherheit. Ein Vergleichswert passt zur Messung, wenn er in diesem Bereich liegt.',
    ),
  cls({
    key: 'fehler-pendel-wirkung',
    q: 'Mit einem Fadenpendel wird g = 4π² · l / T² bestimmt. Ordne jede Fehlerquelle ihrer Wirkung auf das Ergebnis zu.',
    slots: ['g wird zu groß bestimmt', 'g wird zu klein bestimmt', 'g streut zufällig um den wahren Wert'],
    items: [
      ['Länge nur bis zur Oberkante der Kugel gemessen', 1],
      ['Nur 9 Schwingungen gestoppt, aber durch 10 geteilt', 0],
      ['Länge bis zur Unterkante der Kugel gemessen', 0],
      ['Stoppuhr läuft 1 % zu langsam', 0],
      ['11 Schwingungen gestoppt, aber durch 10 geteilt', 1],
      ['Reaktionszeit beim Starten und Stoppen schwankt von Messung zu Messung', 2],
    ],
    why: 'Eine zu kleine Länge oder eine zu große Periodendauer liefern ein zu kleines g, eine zu große Länge oder eine zu kleine Periodendauer ein zu großes g. Eine zu kurze gestoppte Zeit (9 statt 10 Schwingungen, langsame Uhr) macht T zu klein, eine zu lange (11 Schwingungen) macht T zu groß. Bis zur Unterkante gemessen ist l um etwa den Kugelradius zu groß. Schwankende Reaktionszeiten wirken dagegen mal in die eine, mal in die andere Richtung.',
    fw: 'Ein systematischer Fehler verschiebt das Ergebnis immer in dieselbe Richtung, ein zufälliger Fehler streut um den wahren Wert. Wie sich ein Fehler auswirkt, erkennt man durch Einsetzen in die Auswertungsformel.',
  }),
  val({
    key: 'fehler-welle-lambda-unsicherheit',
    q: 'Auf dem Standbild einer Wasserwelle wird der Abstand von fünf aufeinanderfolgenden Wellenbergen (das sind 4 Wellenlängen) mit 8,0 cm gemessen. Die Unsicherheit der Längenmessung beträgt 0,2 cm. Wie groß ist die Unsicherheit der Wellenlänge λ in cm?',
    value: 0.05,
    unit: 'cm',
    kind: 'decimal',
    eps: 0.001,
    solution: '0,05 cm',
    why: 'Die Wellenlänge ist λ = 8,0 cm : 4 = 2,0 cm. Teilt man durch die genaue Zahl 4, teilt sich auch die Unsicherheit: 0,2 cm : 4 = 0,05 cm. Gemessen über vier Wellenlängen ist λ also viermal so genau, als hätte man einen einzelnen Abstand mit demselben Lineal gemessen.',
    fw: 'Teilt man einen gemessenen Wert durch eine genau bekannte Zahl, teilt sich auch seine absolute Unsicherheit durch diese Zahl. Die relative Unsicherheit bleibt dabei unverändert.',
  }),
  mc({
    key: 'fehler-wellen-geschwindigkeit-dominanz',
    q: 'In der Wellenwanne wird λ = 2,5 cm mit der Unsicherheit 0,1 cm bestimmt; die Erregerfrequenz beträgt f = 20,0 Hz mit der Unsicherheit 0,2 Hz. Die Wellengeschwindigkeit folgt aus v = λ · f. Welche Messgröße bestimmt die Unsicherheit von v?',
    right: 'Die Wellenlänge, weil ihre relative Unsicherheit (4 %) größer ist als die der Frequenz (1 %).',
    wrong: [
      'Die Frequenz, weil sie den größeren Zahlenwert hat und deshalb mehr zählt.',
      'Die Frequenz, weil ihre absolute Unsicherheit (0,2) größer ist als die der Wellenlänge (0,1).',
      'Beide gleich, weil beide als Faktor in der Formel stehen.',
    ],
    why: 'Entscheidend ist der Anteil der Unsicherheit am Messwert: bei λ sind es 0,1 : 2,5 = 4 %, bei f nur 0,2 : 20,0 = 1 %. Die Längenmessung dominiert; wer das Ergebnis verbessern will, misst λ über mehrere Wellenlängen. Absolute Unsicherheiten in verschiedenen Einheiten lassen sich nicht vergleichen.',
    fw: 'Die relative Unsicherheit einer Größe ist ihre Unsicherheit geteilt durch den Messwert. Um zu beurteilen, welche Messgröße ein Ergebnis dominiert, vergleicht man diese Anteile.',
    hint: 'Wähle die zutreffende Begründung:',
  }),
  mc({
    key: 'fehler-brechung-winkelfehler',
    q: 'Beim Ablesen an der Winkelscheibe beträgt die Unsicherheit eines Winkels etwa 1°. Warum nimmt man in die Messreihe zum Brechungsversuch keine sehr kleinen Einfallswinkel wie 2° oder 5° auf?',
    right: 'Der Ablesefehler von 1° macht bei so kleinen Winkeln einen großen Anteil des Winkels aus, die relative Unsicherheit wird sehr groß.',
    wrong: [
      'Bei sehr kleinen Winkeln gilt das Brechungsgesetz nicht, weil der Strahl dann nicht gebrochen wird.',
      'Bei sehr kleinen Winkeln wird das Licht an der Grenzfläche vollständig reflektiert.',
      'Bei kleinen Winkeln ist der Ablesefehler größer, weil die Winkelscheibe dort gröber geteilt ist.',
    ],
    why: 'Die Unsicherheit von 1° bleibt gleich, aber ihr Anteil am Winkel nimmt ab, je größer der Winkel ist: Bei 5° sind es 1° : 5° = 20 %, bei 50° nur 2 %. Auch der Brechungswinkel ist bei kleinem α klein und entsprechend ungenau. Deshalb wählt man Einfallswinkel in einem mittleren Bereich, zum Beispiel von 20° bis 70°. Das Brechungsgesetz gilt auch bei kleinen Winkeln.',
    fw: 'Die relative Unsicherheit einer Größe ist ihre Unsicherheit geteilt durch den Messwert, meist in Prozent. Sie entscheidet darüber, wie aussagekräftig ein Messwert ist.',
    hint: 'Wähle die zutreffende Begründung:',
  }),
  mc({
    key: 'fehler-linse-dominanz',
    q: 'Bei einer Linse werden g = 30,0 cm (Unsicherheit 0,5 cm) und b = 15,0 cm (Unsicherheit 2,0 cm, weil das Bild über einen Bereich scharf erscheint) gemessen. Die Brennweite folgt aus f = g · b / (g + b). Welche Messung begrenzt die Genauigkeit von f?',
    right: 'Die Bildweite, weil ihre relative Unsicherheit (etwa 13 %) viel größer ist als die der Gegenstandsweite (etwa 1,7 %).',
    wrong: [
      'Die Gegenstandsweite, weil sie den größeren Zahlenwert hat und deshalb mehr zählt.',
      'Beide gleich, weil beide in der Formel stehen und deshalb gleich viel beitragen.',
      'Keine der beiden, weil sich die Unsicherheiten bei der Division gegenseitig aufheben.',
    ],
    why: 'Entscheidend ist die relative Unsicherheit: Für g sind es 0,5 : 30,0 ≈ 1,7 %, für b dagegen 2,0 : 15,0 ≈ 13 %. Der größere Anteil gehört zur Bildweite, und sie bestimmt daher die Genauigkeit von f. Unsicherheiten heben sich bei Division nicht auf, sondern addieren sich im ungünstigen Fall.',
    fw: 'Um zu beurteilen, welche Messgröße ein Ergebnis dominiert, vergleicht man die relativen Unsicherheiten, nicht die absoluten Werte. Die Größe mit dem größten relativen Anteil bestimmt die Genauigkeit.',
    hint: 'Wähle die zutreffende Begründung:',
  }),
  ms({
    key: 'fehler-newton-vergleich',
    q: 'Aus F = 0,294 N und m = 0,350 kg erwartet man a = 0,84 m/s². Die Messung liefert a = (0,80 ± 0,05) m/s². Welche Aussagen sind richtig?',
    right: [
      'Messung und Rechenwert sind im Rahmen der Unsicherheit verträglich.',
      'Der Rechenwert 0,84 m/s² liegt im Bereich von 0,75 m/s² bis 0,85 m/s².',
      'Eine kleine Reibungskraft lässt sich mit dieser Messung nicht ausschließen.',
    ],
    wrong: [
      'Wegen der Abweichung von 0,04 m/s² ist die Messung fehlerhaft.',
      'Die Messung beweist, dass die Reibung genau null ist.',
      'Der Messwert ist kleiner als der Rechenwert, damit ist das Gesetz F = m · a widerlegt.',
    ],
    why: 'Der Messbereich 0,75 m/s² bis 0,85 m/s² enthält den Rechenwert, die Abweichung von 0,04 m/s² ist kleiner als die Unsicherheit von 0,05 m/s². Da der Messwert etwas niedriger liegt, ist eine kleine Reibung möglich, aber die Unsicherheit ist zu groß, um sie nachzuweisen oder auszuschließen. Ein Gesetz wird durch eine verträgliche Messung nicht widerlegt, aber auch nicht bewiesen.',
    fw: 'Verträglich heißt, dass Messung und erwarteter Wert im Rahmen der Unsicherheit übereinstimmen. Aus einer verträglichen Messung folgt weder, dass jeder weitere Einfluss null ist, noch, dass das Gesetz bewiesen wäre.',
  }),
  mc({
    key: 'fehler-ergebnis-notieren',
    q: 'Aus einer Auswertung folgt rechnerisch D = 24,98623 N/m mit einer Unsicherheit von 1,3 N/m. Wie wird das Ergebnis im Protokoll angegeben?',
    right: 'D = (25,0 ± 1,3) N/m',
    wrong: [
      'D = 24,98623 N/m ± 1,3 N/m',
      'D = (25 ± 1,3) N/m',
      'D = 25,0 N/m',
    ],
    why: 'Die Unsicherheit steht auf eine Nachkommastelle, und das Ergebnis wird auf dieselbe Stelle gerundet: 25,0 N/m. Die vielen Stellen des Taschenrechners täuschen eine Genauigkeit vor, die nicht besteht. „25 ± 1,3“ passt in den Stellen nicht zusammen, und ohne Unsicherheit ist das Ergebnis unvollständig.',
    fw: 'Ein Messergebnis ist erst mit seiner Unsicherheit vollständig. Das Protokoll gibt Wert und Unsicherheit in einheitlicher Schreibweise an.',
    hint: 'Wähle die richtige Angabe:',
  }),
  val({
    key: 'fehler-zwei-mikrofone-rel',
    q: 'Bei einer Schallmessung mit zwei Mikrofonen gilt v = s : t. Gemessen wurden s = 1,00 m (Unsicherheit 0,01 m) und t = 3,0 ms (Unsicherheit 0,1 ms). Bei Quotienten addieren sich die relativen Unsicherheiten der gemessenen Größen. Berechne die relative Unsicherheit von v in Prozent auf eine Nachkommastelle.',
    value: 4.3,
    unit: '%',
    kind: 'decimal',
    eps: 0.05,
    solution: '4,3 %',
    why: 'Die Strecke hat 0,01 : 1,00 = 1,0 %, die Zeit 0,1 : 3,0 ≈ 3,3 %. Beide addieren sich: 1,0 % + 3,3 % ≈ 4,3 %. Die Zeitmessung bestimmt hier die Genauigkeit.',
    fw: 'Die relative Unsicherheit einer Größe ist ihre Unsicherheit geteilt durch den Messwert, meist in Prozent. Für die berechnete Größe zählen die relativen Unsicherheiten der gemessenen Größen.',
  }),
)


/**
 * Szenario-Gruppen: Aufgaben zum selben Versuch oder Datensatz teilen eine Content-Identität
 * (contentIds), damit höchstens eine davon in einer Runde vorkommt (Regel 0c, uniqueRound.taskContentIds).
 * Die dedupeKeys bleiben verschieden. Jedes Thema behält danach mindestens 11 eindeutige Identitäten.
 */
const SCENARIO_GROUPS: Record<string, string> = {
  // planung
  [`${KEY}-plan-schall-laufzeit`]: 'k10lb5-szenario-schall-laufzeit-planung',
  [`${KEY}-plan-schall-aufbau`]: 'k10lb5-szenario-schall-laufzeit-planung',
  [`${KEY}-plan-linse-bereich`]: 'k10lb5-szenario-linse-bank-planung',
  [`${KEY}-plan-linse-ablauf`]: 'k10lb5-szenario-linse-ablauf-planung',
  [`${KEY}-plan-newton-umhaengen`]: 'k10lb5-szenario-wagen-zugkraft-planung',
  [`${KEY}-plan-newton-zeit`]: 'k10lb5-szenario-wagen-zugkraft-planung',
  [`${KEY}-plan-pendel-reihe`]: 'k10lb5-szenario-pendel-reihe-planung',
  [`${KEY}-plan-brechung-aufbau`]: 'k10lb5-szenario-brechung-halbzylinder-planung',
  [`${KEY}-plan-stoer-wellenwanne`]: 'k10lb5-szenario-wellenwanne-stoergroessen',
  [`${KEY}-plan-geraete-optik-wellen`]: 'k10lb5-szenario-geraete-zuordnung',
  [`${KEY}-plan-feder-reihe`]: 'k10lb5-szenario-feder-reihe-planung',
  [`${KEY}-plan-linse-stoergroesse`]: 'k10lb5-szenario-linse-stoergroesse-planung',
  [`${KEY}-plan-laser-sicherheit`]: 'k10lb5-szenario-laser-sicherheit',
  [`${KEY}-plan-wellen-tiefe`]: 'k10lb5-szenario-wellenwanne-tiefe-vergleich',
  // messung
  [`${KEY}-mess-reaktion-anteil`]: 'k10lb5-szenario-pendel-zehn-perioden',
  [`${KEY}-mess-vielfach-grenzen`]: 'k10lb5-szenario-pendel-zehn-perioden',
  [`${KEY}-mess-stellen-t10`]: 'k10lb5-szenario-pendel-stellenzahl',
  [`${KEY}-mess-ablauf-pendel`]: 'k10lb5-szenario-pendel-ablauf-messung',
  [`${KEY}-mess-wellenlaenge-standbild`]: 'k10lb5-szenario-wellenlaenge-standbild',
  [`${KEY}-mess-welle-genauigkeit`]: 'k10lb5-szenario-wellenlaenge-standbild',
  [`${KEY}-mess-meter-kraft-feder`]: 'k10lb5-szenario-kraftmesser-feder',
  [`${KEY}-mess-meter-thermometer-schall`]: 'k10lb5-szenario-thermometer-schall',
  [`${KEY}-mess-tabelle-linse`]: 'k10lb5-szenario-linse-messwerttabelle',
  [`${KEY}-mess-schall-punkte`]: 'k10lb5-szenario-schall-punkte-eintragen',
  [`${KEY}-mess-brechung-winkel`]: 'k10lb5-szenario-brechung-winkel-protokoll',
  [`${KEY}-mess-bildweite-bank`]: 'k10lb5-szenario-linse-bildweite-messen',
  [`${KEY}-mess-schaerfe-bildweite`]: 'k10lb5-szenario-linse-schaerfe-einstellen',
  [`${KEY}-mess-zwei-mikrofone`]: 'k10lb5-szenario-zwei-mikrofone-messung',
  [`${KEY}-mess-newton-beschleunigung`]: 'k10lb5-szenario-wagen-beschleunigung-messung',
  // auswertung
  [`${KEY}-ausw-linearisieren-zuordnung`]: 'k10lb5-szenario-linearisierung-ueberblick',
  [`${KEY}-ausw-newton-gerade-zeichnen`]: 'k10lb5-szenario-wagen-reibung-a-f',
  [`${KEY}-ausw-newton-achsenabschnitt`]: 'k10lb5-szenario-wagen-reibung-a-f',
  [`${KEY}-ausw-newton-masse`]: 'k10lb5-szenario-wagen-steigung-masse',
  [`${KEY}-ausw-feder-haerte`]: 'k10lb5-szenario-feder-t2-m-auswertung',
  [`${KEY}-ausw-ablauf-feder`]: 'k10lb5-szenario-feder-auswertung-ablauf',
  [`${KEY}-ausw-linse-achsenabschnitt-markieren`]: 'k10lb5-szenario-linse-kehrwerte-achsenabschnitt',
  [`${KEY}-ausw-linse-brennweite`]: 'k10lb5-szenario-linse-kehrwerte-achsenabschnitt',
  [`${KEY}-ausw-pendel-offset-ursache`]: 'k10lb5-szenario-pendel-t2-offset',
  [`${KEY}-ausw-pendel-offset-laenge`]: 'k10lb5-szenario-pendel-t2-offset',
  [`${KEY}-ausw-g-plausibel`]: 'k10lb5-szenario-g-groessenordnung',
  [`${KEY}-ausw-brechzahl-steigung`]: 'k10lb5-szenario-brechzahl-steigung',
  [`${KEY}-ausw-schall-gerade-zeichnen`]: 'k10lb5-szenario-schall-ausgleichsgerade',
  [`${KEY}-ausw-wellen-auftragung`]: 'k10lb5-szenario-wellen-lambda-1f',
  [`${KEY}-ausw-kehrwert-linsengleichung`]: 'k10lb5-szenario-linse-kehrwert-fehler',
  // fehler
  [`${KEY}-fehler-pendel-fortpflanzung`]: 'k10lb5-szenario-pendel-fortpflanzung',
  [`${KEY}-fehler-feder-rangfolge`]: 'k10lb5-szenario-feder-messgroessen-rang',
  [`${KEY}-fehler-feder-verbessern`]: 'k10lb5-szenario-feder-unsicherheit',
  [`${KEY}-fehler-schall-vertraeglich`]: 'k10lb5-szenario-schall-vertraeglich-20grad',
  [`${KEY}-fehler-schall-literaturwert-temperatur`]: 'k10lb5-szenario-schall-vergleich-23grad',
  [`${KEY}-fehler-schall-nicht-vertraeglich`]: 'k10lb5-szenario-schall-vergleich-23grad',
  [`${KEY}-fehler-linse-intervall`]: 'k10lb5-szenario-linse-aufdruck-intervall',
  [`${KEY}-fehler-pendel-wirkung`]: 'k10lb5-szenario-pendel-fehlerquellen',
  [`${KEY}-fehler-welle-lambda-unsicherheit`]: 'k10lb5-szenario-wellenwanne-unsicherheit',
  [`${KEY}-fehler-wellen-geschwindigkeit-dominanz`]: 'k10lb5-szenario-wellenwanne-unsicherheit',
  [`${KEY}-fehler-brechung-winkelfehler`]: 'k10lb5-szenario-brechung-winkelfehler',
  [`${KEY}-fehler-linse-dominanz`]: 'k10lb5-szenario-linse-dominanz',
  [`${KEY}-fehler-newton-vergleich`]: 'k10lb5-szenario-wagen-vergleich-rechenwert',
  [`${KEY}-fehler-ergebnis-notieren`]: 'k10lb5-szenario-ergebnisangabe-feder',
  [`${KEY}-fehler-zwei-mikrofone-rel`]: 'k10lb5-szenario-zwei-mikrofone-unsicherheit',
}

const withScenarioGroups =
  (gen: Topic['generate']): Topic['generate'] =>
  (rng) => {
    const task = gen(rng)
    const group = task.dedupeKey ? SCENARIO_GROUPS[task.dedupeKey] : undefined
    return group ? { ...task, contentIds: [...(task.contentIds ?? []), group] } : task
  }

export const PHYSIK_K10_LB5_NEU_GENERATORS: Record<string, Topic['generate']> = {
  'ph-k10-lb5-planung': withScenarioGroups(planung),
  'ph-k10-lb5-messung': withScenarioGroups(messung),
  'ph-k10-lb5-auswertung': withScenarioGroups(auswertung),
  'ph-k10-lb5-fehler': withScenarioGroups(fehler),
}
