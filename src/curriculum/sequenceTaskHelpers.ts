import type { Task, UserInput } from './types'
import { seqBuildSpec, seqEmptyInput, seqEvaluate, seqNormalize, type SeqBuildInput, type SeqInput, type SeqSpec } from '../lib/sequenceLogic'

export type { SeqMode as SequenceMode, SeqAsk as SequenceAsk, SeqMutation as SequenceMutation, SeqReference as SequenceReference } from '../lib/sequenceLogic'

export interface SequenceTaskInput extends SeqBuildInput {
  /** What is asked, without naming the result (no counter strand, no amino acids, no type of mutation). */
  question: string
  solution: string
  explanation: string
  /** Replaces the default instruction. */
  instruction?: string
  /** Optional figure. */
  visualContent?: string
  dedupeKey?: string
}

const defaultInstruction = (spec: SeqSpec): string => {
  if (spec.mode === 'complement') {
    return spec.orientation === 'reversed'
      ? "Schreibe den Gegenstrang von 5' nach 3'. Tippe ein Feld an und wähle die Base (Tasten A, T, G, C), mit den Pfeiltasten wechselst du das Feld."
      : 'Ergänze den Gegenstrang Base für Base. Tippe ein Feld an und wähle die Base (Tasten A, T, G, C), mit den Pfeiltasten wechselst du das Feld.'
  }
  if (spec.mode === 'transcribe') return 'Schreibe die mRNA Base für Base. Tippe ein Feld an und wähle die Base (Tasten A, U, G, C), mit den Pfeiltasten wechselst du das Feld.'
  if (spec.mode === 'translate') return 'Wähle für jedes Codon die Aminosäure. Die Codesonne und die Codetabelle kannst du einblenden.'
  const asks = [spec.ask.includes('position') ? 'die veränderte Base antippen' : '', spec.ask.includes('type') ? 'die Art der Mutation wählen' : '', spec.ask.includes('effect') ? 'die Folge für das Protein wählen' : ''].filter(Boolean)
  return `Vergleiche die beiden Sequenzen: ${asks.join(', ')}.`
}

const answerOf = (spec: SeqSpec): SeqInput => {
  if (spec.mode !== 'mutate') return { ...seqEmptyInput(), cells: [...spec.answer] }
  const mark = spec.ask.includes('position') ? (spec.targets.mut.length ? `m${spec.targets.mut[0]}` : `o${spec.targets.orig[0]}`) : null
  return { cells: [], mark, type: spec.ask.includes('type') ? spec.mutation : null, effect: spec.ask.includes('effect') ? spec.effect : null }
}

/**
 * Sequence editor (Sequenz-Editor) for molecular genetics: base pairing, transcription, translation with code sun / table and mutations.
 * Rows of base boxes in groups of three; input by base chips (A, T/U, G, C), the keyboard (letters, arrows) or amino acid chips.
 *
 * - `mode: 'complement'` (default): `sequence` is a DNA strand (5' -> 3', 3 to 36 bases). Check: every box has the paired base (A-T, G-C).
 *   `orientation: 'aligned'` (default): counter strand base under base (it runs 3' -> 5'); `'reversed'`: written in its own direction
 *   (5' -> 3', the reverse complement).
 * - `mode: 'transcribe'`: `sequence` is the codogenic template strand (3' -> 5'); the learner types the mRNA 5' -> 3' (A-U, T-A, G-C, C-G).
 *   `given: 'coding'`: the coding strand (5' -> 3') is shown; the mRNA is its copy with U instead of T.
 * - `mode: 'translate'`: `sequence` is an mRNA (length divisible by 3, 2 to 15 codons, a stop codon only as the last codon); the learner picks
 *   the amino acid (three-letter code or "Stop") for every codon. The code sun and the code table can be opened (`reference`: 'both' (default),
 *   'sun', 'table', 'none'). Keyboard: one-letter code of the amino acid, `*` = Stop.
 * - `mode: 'mutate'`: `sequence` is the original (6 to 36 bases, divisible by 3, `alphabet` 'rna' (default) or 'dna'), `mutation` the event
 *   (0-based `position`; substitution `to`; insertion `bases` before `position`; deletion `count`). `ask` (default all of 'position', 'type',
 *   'effect'): tap the changed base (in the original for a deletion, in the mutated sequence for insertion and substitution; for a
 *   substitution both rows count; in a run of equal bases any equivalent place counts), choose Substitution / Insertion / Deletion, choose the
 *   consequence (stumm, Missense, Nonsense, Leserasterverschiebung, Raster bleibt erhalten). The builder throws for a lost stop codon, an
 *   in-frame insertion that creates a stop codon, a stop codon before the end of the original and for anything that is not a single event.
 *   `showProteins: true` shows the translated proteins from the start (otherwise only after checking). With no position asked, the changed
 *   bases are marked from the start.
 *
 * Grade = correct boxes / boxes (mutate: correct asked items / asked items). Every field empty / null = untouched.
 * UserInput `{ kind: 'sequence', cells: string[], mark: string | null, type: string | null, effect: string | null }`. The start never depends on
 * the solution. The expected values, marks, proteins and hints appear only after checking (`disabled && showSolution`).
 *
 * @example Gegenstrang ergänzen
 * ```ts
 * sequenceTask({ question: 'Ergänze den Gegenstrang.', sequence: 'ATGCCTAAG',
 *   solution: 'TACGGATTC', explanation: 'A paart mit T, G mit C.' })
 * ```
 * @example Transkription (codogener Strang gegeben)
 * ```ts
 * sequenceTask({ question: 'Bilde die mRNA.', mode: 'transcribe', sequence: 'TACGGATTC',
 *   solution: 'AUGCCUAAG', explanation: 'In der mRNA paart A mit U.' })
 * ```
 * @example Translation mit Codesonne
 * ```ts
 * sequenceTask({ question: 'Übersetze die mRNA in die Aminosäuresequenz.', mode: 'translate', sequence: 'AUGGCUGAAUAA',
 *   solution: 'Met–Ala–Glu–Stop', explanation: 'AUG = Met (Start), GCU = Ala, GAA = Glu, UAA = Stoppcodon.' })
 * ```
 * @example Mutation erkennen (Substitution an Base 8, Missense)
 * ```ts
 * sequenceTask({ question: 'Vergleiche Original und mutierte Sequenz.', mode: 'mutate', sequence: 'AUGGCUGAAUUC',
 *   mutation: { kind: 'substitution', position: 7, to: 'C' },
 *   solution: 'Substitution an Base 8, Missense (Glu wird Ala)', explanation: 'GAA wird zu GCA; ein anderes Codon für eine andere Aminosäure.' })
 * ```
 */
export const sequenceTask = (input: SequenceTaskInput): Task => {
  const spec = seqBuildSpec(input)
  const answer = answerOf(spec)
  return {
    question: input.question,
    answerKind: 'text',
    solution: input.solution,
    explanation: input.explanation,
    ...(input.dedupeKey?.trim() ? { dedupeKey: input.dedupeKey.trim() } : {}),
    ...(input.visualContent?.trim() ? { visualContent: input.visualContent } : {}),
    sampleAnswer: { kind: 'sequence', ...answer },
    interactive: {
      type: 'sequence',
      props: {
        mode: spec.mode,
        sequence: spec.sequence,
        ...(spec.mode === 'mutate' ? { alphabet: spec.alphabet, mutated: spec.mutated, ask: spec.ask, showProteins: spec.showProteins } : {}),
        ...(spec.mode === 'mutate' && !spec.ask.includes('position') ? { highlight: spec.targets } : {}),
        ...(spec.mode === 'complement' ? { orientation: spec.orientation } : {}),
        ...(spec.mode === 'transcribe' ? { given: spec.given } : {}),
        reference: spec.reference,
        // The expected values stay in evalSpec; the widget gets it only after checking.
        evalSpec: spec,
        instruction: input.instruction ?? defaultInstruction(spec),
      },
    },
    check: (a: UserInput) => a.kind === 'sequence' && seqEvaluate(spec, seqNormalize(a)).ok,
    grade: (a: UserInput) => {
      if (a.kind !== 'sequence') return { fraction: 0 }
      const ev = seqEvaluate(spec, seqNormalize(a))
      return { fraction: ev.fraction, parts: ev.parts }
    },
  }
}

export { seqEmptyInput as sequenceEmptyInput }
export type SequenceBuildInput = SeqBuildInput
