/**
 * Gemeinsame Bausteine der Physik-Ergaenzungsgruppe Wahl (Dateien physikErgWahl*.ts).
 * Nur Verpackung (Auswahl, Zuordnung, Sortieren, Eingabe), keine Inhalte. Jede Aufgabe bekommt einen
 * dedupeKey `ph:erg:wahl:<slug>:<fakt>`, Fachwissen steht je Aufgabe im Spec (nennt nie die Antwort).
 */
import type { Rng } from '../lib/rng'
import type { PhysikErgLevel, PhysikErgTopic } from './physikErgaenzung'
import {
  causeEffectTask,
  choicePickTask,
  clozeMultiTask,
  dragDropSlotsTask,
  dragDropSortTask,
  iconBelongTask,
  mixedVariants,
  multiSelectTask,
  pairMatchTask,
  sourceQuoteTask,
  textTask,
  valueTask,
} from './taskHelpers'
import type { Task, Topic } from './types'

export const shuffled = <T>(rng: Rng, items: readonly T[]): T[] => {
  const out = [...items]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[out[i], out[j]] = [out[j]!, out[i]!]
  }
  return out
}

/** Dezimalkomma fuer Loesungstexte. */
export const de = (n: number): string => String(n).replace('.', ',')

export type Gen = (rng: Rng) => Task

export interface McSpec {
  k: string
  q: string
  ok: string
  bad: string[]
  why: string
  fw: string
  instr?: string
}
export interface MsSpec {
  k: string
  q: string
  ok: string[]
  bad: string[]
  why: string
  fw: string
  instr?: string
}
export interface PairSpec {
  k: string
  q: string
  /** [links, rechts]; rechts wird je Seed gemischt. */
  pairs: Array<[string, string]>
  why: string
  fw: string
  instr?: string
  leftTitle?: string
  rightTitle?: string
}
export interface ValSpec {
  k: string
  q: string
  v: number
  unit?: string
  kind: 'integer' | 'decimal'
  why: string
  fw: string
  eps?: number
  sol?: string
}
export interface TxtSpec {
  k: string
  q: string
  acc: string[]
  sol: string
  why: string
  fw: string
}
export interface ClozeSpec {
  k: string
  q: string
  /** Textsegmente um die Luecken (Anzahl Luecken + 1). */
  seg: string[]
  /** Akzeptierte Antworten je Luecke. */
  acc: string[][]
  sol: string
  why: string
  fw: string
}
export interface SortSpec {
  k: string
  q: string
  /** Bereits in richtiger Reihenfolge; die Anzeige wird gemischt. */
  order: string[]
  why: string
  fw: string
}
export interface ClassifySpec {
  k: string
  q: string
  /** [Beispiel (links, fest), Kategorie (wird gezogen)] */
  ex: Array<[string, string]>
  why: string
  fw: string
  instr?: string
}
export interface QuoteSpec {
  k: string
  q: string
  /** Textauszug (eigene Formulierung), auf den sich die Frage bezieht. */
  text: string
  label?: string
  ok: string
  bad: string[]
  why: string
  fw: string
}
export interface IconSpec {
  k: string
  q: string
  options: Array<{ id: string; label: string; icon: string }>
  correct: string
  sol: string
  why: string
  fw: string
}

export const kit = (slug: string) => {
  const key = (f: string): string => `ph:erg:wahl:${slug}:${f}`
  /** Einfachauswahl; Reihenfolge je Seed gemischt. */
  const mc =
    (s: McSpec): Gen =>
    (rng) =>
      choicePickTask({
        question: s.q,
        choices: shuffled(rng, [s.ok, ...s.bad]),
        correct: s.ok,
        solution: s.ok,
        explanation: s.why,
        instruction: s.instr ?? 'Wähle die richtige Antwort:',
        fachwissen: { text: s.fw },
        dedupeKey: key(s.k),
      })
  const ms =
    (s: MsSpec): Gen =>
    () =>
      multiSelectTask({
        question: s.q,
        choices: [...s.ok, ...s.bad],
        correct: s.ok,
        solution: s.ok.join('; '),
        explanation: s.why,
        instruction: s.instr ?? 'Tippe alle zutreffenden Aussagen an:',
        fachwissen: { text: s.fw },
        dedupeKey: key(s.k),
      })
  const buildPairs = (s: PairSpec, rng: Rng) => {
    const left = s.pairs.map(([l], i) => ({ id: `l${i}`, label: l }))
    const rightAll = s.pairs.map(([, r], i) => ({ id: `r${i}`, label: r }))
    const correctLinks: Record<string, string> = {}
    s.pairs.forEach((_, i) => {
      correctLinks[`l${i}`] = `r${i}`
    })
    return {
      question: s.q,
      left,
      right: shuffled(rng, rightAll),
      correctLinks,
      solution: s.pairs.map(([l, r]) => `${l} → ${r}`).join('; '),
      explanation: s.why,
      fachwissen: { text: s.fw },
      dedupeKey: key(s.k),
    }
  }
  const pm =
    (s: PairSpec): Gen =>
    (rng) =>
      pairMatchTask({
        ...buildPairs(s, rng),
        instruction: s.instr ?? 'Tippe links einen Begriff, dann rechts die passende Zuordnung.',
      })
  const ce =
    (s: PairSpec): Gen =>
    (rng) =>
      causeEffectTask({
        ...buildPairs(s, rng),
        ...(s.leftTitle ? { leftTitle: s.leftTitle } : {}),
        ...(s.rightTitle ? { rightTitle: s.rightTitle } : {}),
        ...(s.instr ? { instruction: s.instr } : {}),
      })
  const val =
    (s: ValSpec): Gen =>
    () =>
      valueTask({
        question: s.q,
        answerKind: s.kind,
        ...(s.unit ? { unit: s.unit } : {}),
        value: s.v,
        solution: s.sol ?? `${de(s.v)} ${s.unit ?? ''}`.trim(),
        explanation: s.why,
        fachwissen: { text: s.fw },
        dedupeKey: key(s.k),
        eps: s.eps ?? 1e-6,
      })
  const txt =
    (s: TxtSpec): Gen =>
    () =>
      textTask({
        question: s.q,
        accepted: s.acc,
        solution: s.sol,
        explanation: s.why,
        fachwissen: { text: s.fw },
        dedupeKey: key(s.k),
      })
  const cz =
    (s: ClozeSpec): Gen =>
    () =>
      clozeMultiTask({
        question: s.q,
        segments: s.seg,
        accepted: s.acc,
        solution: s.sol,
        explanation: s.why,
        fachwissen: { text: s.fw },
        dedupeKey: key(s.k),
      })
  const srt =
    (s: SortSpec): Gen =>
    () =>
      dragDropSortTask({
        question: s.q,
        items: s.order.map((label, i) => ({ label, value: i })),
        correctOrder: s.order.map((_, i) => i),
        solution: s.order.join(' → '),
        explanation: s.why,
        fachwissen: { text: s.fw },
        dedupeKey: key(s.k),
      })
  /** Beispiele (links fest) Kategorien (gezogen) zuordnen. */
  const cls =
    (s: ClassifySpec): Gen =>
    (rng) => {
      const items = s.ex.map(([, cat], value) => ({ label: cat, value }))
      const t = dragDropSlotsTask({
        question: s.q,
        items,
        correctSlots: s.ex.map((_, i) => i),
        slotLabels: s.ex.map(([e]) => e),
        solution: s.ex.map(([e, c]) => `${e}: ${c}`).join('; '),
        explanation: s.why,
        instruction: s.instr ?? 'Ziehe zu jedem Beispiel die passende Antwort.',
        checkMode: 'strict',
        rng,
      })
      return { ...t, dedupeKey: key(s.k), fachwissen: { text: s.fw } }
    }
  const icon =
    (s: IconSpec): Gen =>
    () =>
      iconBelongTask({
        question: s.q,
        options: s.options,
        correctId: s.correct,
        solution: s.sol,
        explanation: s.why,
        fachwissen: { text: s.fw },
        dedupeKey: key(s.k),
      })
  /** Textauszug mit Deutungsauswahl (Antworten je Seed gemischt). */
  const sq =
    (s: QuoteSpec): Gen =>
    (rng) =>
      sourceQuoteTask({
        question: s.q,
        sourceText: s.text,
        sourceLabel: s.label ?? 'Textauszug',
        choices: shuffled(rng, [s.ok, ...s.bad]),
        correct: s.ok,
        solution: s.ok,
        explanation: s.why,
        fachwissen: { text: s.fw },
        dedupeKey: key(s.k),
      })
  /** Haengt dedupeKey und Fachwissen an Widget-Aufgaben (Koordinaten, Balken, Messgeraet ...). */
  const tag =
    (t: Task | ((rng: Rng) => Task), f: string, fw: string): Gen =>
    (rng) => {
      const task = typeof t === 'function' ? t(rng) : t
      return { ...task, dedupeKey: key(f), fachwissen: { text: fw } }
    }
  return { key, mc, ms, pm, ce, val, txt, cz, srt, cls, icon, sq, tag }
}

/** Szenario-Gruppen: Aufgaben derselben Gruppe teilen eine Content-Identitaet (hoechstens eine je Runde). */
export const withScenarioGroups =
  (groups: Record<string, string>, gen: Topic['generate']): Topic['generate'] =>
  (rng) => {
    const task = gen(rng)
    const group = task.dedupeKey ? groups[task.dedupeKey] : undefined
    return group ? { ...task, contentIds: [...(task.contentIds ?? []), group] } : task
  }

export const makeTopic = (
  id: string,
  title: string,
  level: PhysikErgLevel,
  groups: Record<string, string>,
  gens: Gen[],
): PhysikErgTopic => ({
  id,
  title,
  level,
  generate: withScenarioGroups(groups, mixedVariants(...gens)),
})
