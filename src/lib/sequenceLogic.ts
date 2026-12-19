/**
 * Pure logic for the sequence editor widget (SequenceEditor): base pairing, transcription, translation with the genetic code,
 * and mutations (point mutation, insertion, deletion).
 *
 * Modes:
 * - 'complement': a DNA strand (5' -> 3') is shown, the learner types the counter strand. `orientation: 'aligned'` (default): the counter
 *   strand is typed base under base (it then runs 3' -> 5' from left to right, antiparallel). `orientation: 'reversed'`: the learner writes the
 *   counter strand in its own reading direction 5' -> 3' (= reverse complement).
 * - 'transcribe': the template strand ("codogener Strang", shown 3' -> 5') is given, the learner types the mRNA (5' -> 3', U instead of T) base
 *   under base. `given: 'coding'`: the coding strand (5' -> 3') is given instead; the mRNA is its copy with U for T.
 * - 'translate': an mRNA (5' -> 3') is split into codons, the learner picks the amino acid (three-letter code or "Stop") for every codon.
 *   A stop codon may only be the last codon.
 * - 'mutate': an original and a mutated sequence are compared; the learner marks the changed base, names the type of the mutation and its
 *   consequence for the protein.
 *
 * Learner input: `{ cells, mark, type, effect }`; all empty / null = untouched (never an answer).
 */

export type SeqMode = 'complement' | 'transcribe' | 'translate' | 'mutate'
export type SeqAlphabet = 'dna' | 'rna'
export type SeqOrientation = 'aligned' | 'reversed'
export type SeqGiven = 'template' | 'coding'
export type SeqAsk = 'position' | 'type' | 'effect'
export type SeqReference = 'both' | 'sun' | 'table' | 'none'
export type SeqMutKind = 'substitution' | 'insertion' | 'deletion'
export type SeqEffect = 'silent' | 'missense' | 'nonsense' | 'frameshift' | 'inframe'

export const SEQ_MODES: readonly SeqMode[] = ['complement', 'transcribe', 'translate', 'mutate']
export const SEQ_ASKS: readonly SeqAsk[] = ['position', 'type', 'effect']
export const SEQ_REFERENCES: readonly SeqReference[] = ['both', 'sun', 'table', 'none']
export const SEQ_MIN_BASES = 3
export const SEQ_MAX_STRAND = 36
export const SEQ_MAX_CODONS = 15
export const SEQ_STOP = 'Stop'

// ---------------------------------------------------------------------------
// Genetic code (standard code), as data
// ---------------------------------------------------------------------------

const CODE_BASES = 'TCAG'
/** One-letter amino acids for the codons in the order T, C, A, G (first base slowest). `*` = stop. */
const CODE_STRING = 'FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG'

export interface SeqAminoAcid {
  one: string
  three: string
  name: string
}

export const SEQ_AMINO_ACIDS: readonly SeqAminoAcid[] = [
  { one: 'A', three: 'Ala', name: 'Alanin' },
  { one: 'R', three: 'Arg', name: 'Arginin' },
  { one: 'N', three: 'Asn', name: 'Asparagin' },
  { one: 'D', three: 'Asp', name: 'Asparaginsäure' },
  { one: 'C', three: 'Cys', name: 'Cystein' },
  { one: 'Q', three: 'Gln', name: 'Glutamin' },
  { one: 'E', three: 'Glu', name: 'Glutaminsäure' },
  { one: 'G', three: 'Gly', name: 'Glycin' },
  { one: 'H', three: 'His', name: 'Histidin' },
  { one: 'I', three: 'Ile', name: 'Isoleucin' },
  { one: 'L', three: 'Leu', name: 'Leucin' },
  { one: 'K', three: 'Lys', name: 'Lysin' },
  { one: 'M', three: 'Met', name: 'Methionin' },
  { one: 'F', three: 'Phe', name: 'Phenylalanin' },
  { one: 'P', three: 'Pro', name: 'Prolin' },
  { one: 'S', three: 'Ser', name: 'Serin' },
  { one: 'T', three: 'Thr', name: 'Threonin' },
  { one: 'W', three: 'Trp', name: 'Tryptophan' },
  { one: 'Y', three: 'Tyr', name: 'Tyrosin' },
  { one: 'V', three: 'Val', name: 'Valin' },
]

/** The chips for the amino acid choice: 20 amino acids and "Stop". */
export const SEQ_AA_CHOICES: readonly string[] = [...SEQ_AMINO_ACIDS.map((a) => a.three), SEQ_STOP]

const ONE_TO_THREE: Record<string, string> = Object.fromEntries([...SEQ_AMINO_ACIDS.map((a) => [a.one, a.three]), ['*', SEQ_STOP]])

/** Codon (RNA letters, U) -> three-letter amino acid or "Stop". All 64 codons. */
export const SEQ_CODE: Readonly<Record<string, string>> = (() => {
  const out: Record<string, string> = {}
  for (let i = 0; i < 64; i++) {
    const codon = [CODE_BASES[i >> 4]!, CODE_BASES[(i >> 2) & 3]!, CODE_BASES[i & 3]!].join('').replace(/T/g, 'U')
    out[codon] = ONE_TO_THREE[CODE_STRING[i]!]!
  }
  return out
})()

export const SEQ_START_CODON = 'AUG'
export const SEQ_STOP_CODONS: readonly string[] = Object.entries(SEQ_CODE)
  .filter(([, aa]) => aa === SEQ_STOP)
  .map(([c]) => c)
  .sort()

/** Letters of the code table in the usual order of the code sun / table. */
export const SEQ_CODE_ORDER: readonly string[] = ['U', 'C', 'A', 'G']

export const seqAminoName = (three: string): string => SEQ_AMINO_ACIDS.find((a) => a.three === three)?.name ?? (three === SEQ_STOP ? 'Stoppcodon' : three)

// ---------------------------------------------------------------------------
// Bases, strands, codons
// ---------------------------------------------------------------------------

export const seqBasesOf = (alphabet: SeqAlphabet): readonly string[] => (alphabet === 'dna' ? ['A', 'T', 'G', 'C'] : ['A', 'U', 'G', 'C'])

/** Upper-case letter if it is a base of the alphabet, otherwise null (T is no RNA base, U is no DNA base). */
export const seqBaseOf = (ch: string, alphabet: SeqAlphabet): string | null => {
  const c = ch.trim().toUpperCase()
  return seqBasesOf(alphabet).includes(c) ? c : null
}

/** The paired base in DNA (A-T, G-C). */
export const seqComplementBase = (b: string): string => ({ A: 'T', T: 'A', G: 'C', C: 'G' })[b] ?? ''
/** The mRNA base for a template DNA base (A -> U, T -> A, G -> C, C -> G). */
export const seqTranscribeBase = (b: string): string => ({ A: 'U', T: 'A', G: 'C', C: 'G' })[b] ?? ''

/** Base for base complement of a DNA strand (same left-to-right order, i.e. the counter strand read in the opposite direction). */
export const seqComplement = (s: string): string => [...s].map(seqComplementBase).join('')
/** The counter strand written in its own reading direction (5' -> 3'). */
export const seqReverseComplement = (s: string): string => [...seqComplement(s)].reverse().join('')
/** mRNA of a template strand, base under base (the template runs 3' -> 5', the mRNA 5' -> 3'). */
export const seqTranscribe = (template: string): string => [...template].map(seqTranscribeBase).join('')
/** mRNA of a coding strand: the same letters, U instead of T. */
export const seqCodingToMrna = (coding: string): string => coding.replace(/T/g, 'U')

/** Groups of three from the first base; the last group may be shorter. */
export const seqCodons = (s: string): string[] => {
  const out: string[] = []
  for (let i = 0; i < s.length; i += 3) out.push(s.slice(i, i + 3))
  return out
}

/** Amino acid of one codon (T is read as U); null for an incomplete or invalid codon. */
export const seqCodonAa = (codon: string): string | null => SEQ_CODE[codon.toUpperCase().replace(/T/g, 'U')] ?? null

/**
 * Translation from the first base. The reading stops at the first stop codon, which is included as "Stop". An incomplete last codon is ignored.
 * @example seqTranslate('AUGGCUUAA') // ['Met', 'Ala', 'Stop']
 */
export const seqTranslate = (seq: string): string[] => {
  const out: string[] = []
  for (const c of seqCodons(seq)) {
    const aa = c.length === 3 ? seqCodonAa(c) : null
    if (aa === null) break
    out.push(aa)
    if (aa === SEQ_STOP) break
  }
  return out
}

export const seqProteinText = (seq: string): string => {
  const p = seqTranslate(seq)
  return p.length ? p.join('–') : '—'
}

/** Normalizes typed input: upper case, removes spaces, apostrophes and separators; null when letters outside the alphabet remain. */
export const seqNormalizeSequence = (raw: string, alphabet: SeqAlphabet): string | null => {
  const s = raw.toUpperCase().replace(/[\s'’|,.-]/g, '')
  return [...s].every((c) => seqBasesOf(alphabet).includes(c)) ? s : null
}

// ---------------------------------------------------------------------------
// Mutations
// ---------------------------------------------------------------------------

export type SeqMutation =
  | { kind: 'substitution'; position: number; to: string }
  | { kind: 'insertion'; position: number; bases: string }
  | { kind: 'deletion'; position: number; count: number }

/**
 * Applies a mutation to a sequence. Positions are 0-based: substitution at `position`; insertion between base `position - 1` and `position`;
 * deletion of `count` bases from `position` on.
 */
export const seqApplyMutation = (seq: string, m: SeqMutation): string => {
  if (m.kind === 'substitution') return seq.slice(0, m.position) + m.to + seq.slice(m.position + 1)
  if (m.kind === 'insertion') return seq.slice(0, m.position) + m.bases + seq.slice(m.position)
  return seq.slice(0, m.position) + seq.slice(m.position + m.count)
}

export interface SeqMutationInfo {
  kind: SeqMutKind
  /** Changed bases: substitution 1, insertion / deletion the number of inserted / deleted bases. */
  size: number
  /** The consequence; null when it cannot be told (changed codon is incomplete or a stop codon was lost). */
  effect: SeqEffect | null
  /** Indices of the changed bases to tap: in the original (`orig`) and in the mutated sequence (`mut`). */
  targets: { orig: number[]; mut: number[] }
}

const range = (from: number, n: number): number[] => Array.from({ length: n }, (_, i) => from + i)

/**
 * Finds out what happened between an original and a mutated sequence (one single event only; otherwise null).
 * An insertion or deletion inside a run of equal bases (AAA -> AAAA) could be at several places; all of them are in `targets`.
 * Effect: substitution -> 'silent' (same amino acid) / 'missense' (other amino acid) / 'nonsense' (new stop codon); insertion or deletion ->
 * 'frameshift' (not a multiple of three) or 'inframe'. The reading frame starts at the first base.
 */
export const seqClassifyMutation = (original: string, mutated: string): SeqMutationInfo | null => {
  if (original === mutated) return null
  const lo = original.length
  const lm = mutated.length
  if (lo === lm) {
    const diff = range(0, lo).filter((i) => original[i] !== mutated[i])
    if (diff.length !== 1) return null
    const i = diff[0]!
    const start = i - (i % 3)
    const co = original.slice(start, start + 3)
    const cm = mutated.slice(start, start + 3)
    const ao = co.length === 3 ? seqCodonAa(co) : null
    const am = cm.length === 3 ? seqCodonAa(cm) : null
    let effect: SeqEffect | null = null
    if (ao !== null && am !== null && ao !== SEQ_STOP) effect = am === ao ? 'silent' : am === SEQ_STOP ? 'nonsense' : 'missense'
    return { kind: 'substitution', size: 1, effect, targets: { orig: [i], mut: [i] } }
  }
  if (lm > lo) {
    const n = lm - lo
    const ps = range(0, lo + 1).filter((p) => original.slice(0, p) + mutated.slice(p, p + n) + original.slice(p) === mutated)
    if (ps.length === 0) return null
    const mut = [...new Set(ps.flatMap((p) => range(p, n)))].sort((a, b) => a - b)
    return { kind: 'insertion', size: n, effect: n % 3 === 0 ? 'inframe' : 'frameshift', targets: { orig: [], mut } }
  }
  const n = lo - lm
  const ps = range(0, lm + 1).filter((p) => original.slice(0, p) + original.slice(p + n) === mutated)
  if (ps.length === 0) return null
  const orig = [...new Set(ps.flatMap((p) => range(p, n)))].sort((a, b) => a - b)
  return { kind: 'deletion', size: n, effect: n % 3 === 0 ? 'inframe' : 'frameshift', targets: { orig, mut: [] } }
}

/** Reads "Position, Art, Folge" (also type / effect) into the asked items; empty = all three. Throws for an unknown word. */
export const seqParseAsk = (raw: string): SeqAsk[] => {
  const words = raw.split(/[,;\s]+/).map((w) => w.trim().toLowerCase()).filter(Boolean)
  const map: Record<string, SeqAsk> = { position: 'position', stelle: 'position', art: 'type', type: 'type', folge: 'effect', effect: 'effect' }
  const out = new Set<SeqAsk>()
  for (const w of words) {
    const a = map[w]
    if (!a) throw new Error(`Unbekannte Frage „${w}“ (erlaubt: Position, Art, Folge)`)
    out.add(a)
  }
  return SEQ_ASKS.filter((a) => out.has(a))
}

export const SEQ_TYPES: ReadonlyArray<{ id: SeqMutKind; label: string }> = [
  { id: 'substitution', label: 'Substitution' },
  { id: 'insertion', label: 'Insertion' },
  { id: 'deletion', label: 'Deletion' },
]
export const SEQ_EFFECTS: ReadonlyArray<{ id: SeqEffect; label: string }> = [
  { id: 'silent', label: 'stumm' },
  { id: 'missense', label: 'Missense' },
  { id: 'nonsense', label: 'Nonsense' },
  { id: 'frameshift', label: 'Leserasterverschiebung' },
  { id: 'inframe', label: 'Raster bleibt erhalten' },
]
const typeLabel = (id: string | null): string => SEQ_TYPES.find((t) => t.id === id)?.label ?? ''
const effectLabel = (id: string | null): string => SEQ_EFFECTS.find((t) => t.id === id)?.label ?? ''

// ---------------------------------------------------------------------------
// Spec (task definition) and learner input
// ---------------------------------------------------------------------------

export interface SeqBuildInput {
  /** Default 'complement'. */
  mode?: SeqMode
  /** complement / transcribe: DNA; translate: mRNA; mutate: the original sequence (letters of `alphabet`). Spaces between codons are allowed. */
  sequence: string
  /** mutate only: 'rna' (default, an mRNA) or 'dna' (the coding strand). */
  alphabet?: SeqAlphabet
  /** complement only. */
  orientation?: SeqOrientation
  /** transcribe only: which DNA strand is shown. */
  given?: SeqGiven
  /** mutate only. */
  mutation?: SeqMutation
  /** mutate only: what is asked (default all three). Position tapped on the sequences, type and effect by chips. */
  ask?: SeqAsk[]
  /** mutate only: show the proteins under the sequences from the start (otherwise only after checking). */
  showProteins?: boolean
  /** Which reference the learner may open (translate and mutate). Default both. */
  reference?: SeqReference
}

export interface SeqSpec {
  mode: SeqMode
  /** The shown sequence (upper case, no spaces). */
  sequence: string
  /** Alphabet of the shown sequence. */
  alphabet: SeqAlphabet
  orientation: SeqOrientation
  given: SeqGiven
  reference: SeqReference
  /** Expected value per box (complement / transcribe: base; translate: amino acid). Empty for mutate. */
  answer: string[]
  /** mutate. */
  mutated: string
  ask: SeqAsk[]
  showProteins: boolean
  mutation: SeqMutKind | null
  effect: SeqEffect | null
  targets: { orig: number[]; mut: number[] }
}

export interface SeqInput {
  /** Typed base / chosen amino acid per box ('' = empty). */
  cells: string[]
  /** mutate: tapped base as "o<index>" (original) or "m<index>" (mutated), 0-based. */
  mark: string | null
  type: string | null
  effect: string | null
}

export const seqEmptyInput = (): SeqInput => ({ cells: [], mark: null, type: null, effect: null })

export const seqTouched = (i: SeqInput): boolean => i.cells.some((c) => c !== '') || i.mark !== null || i.type !== null || i.effect !== null

/** Fills missing fields (an older stored value) with the neutral state. */
export const seqNormalize = (v: Partial<SeqInput> | null | undefined): SeqInput => ({
  cells: v?.cells ?? [],
  mark: v?.mark ?? null,
  type: v?.type ?? null,
  effect: v?.effect ?? null,
})

const fail = (msg: string): never => {
  throw new Error(msg)
}

/** Number of boxes the learner fills (complement / transcribe: bases, translate: codons); 0 for mutate. */
export const seqBoxCount = (spec: Pick<SeqSpec, 'mode' | 'sequence'>): number =>
  spec.mode === 'translate' ? Math.ceil(spec.sequence.length / 3) : spec.mode === 'mutate' ? 0 : spec.sequence.length

/**
 * Validates the input of a task author and computes the expected answer. Throws a German-readable error for unusable input.
 */
export const seqBuildSpec = (input: SeqBuildInput): SeqSpec => {
  const mode: SeqMode = input.mode ?? 'complement'
  if (!SEQ_MODES.includes(mode)) fail(`Unbekannter Modus „${String(mode)}“.`)
  const alphabet: SeqAlphabet = mode === 'complement' ? 'dna' : mode === 'transcribe' ? 'dna' : mode === 'translate' ? 'rna' : input.alphabet === 'dna' ? 'dna' : 'rna'
  const orientation: SeqOrientation = input.orientation === 'reversed' ? 'reversed' : 'aligned'
  const given: SeqGiven = input.given === 'coding' ? 'coding' : 'template'
  const reference: SeqReference = input.reference ?? 'both'
  if (!SEQ_REFERENCES.includes(reference)) fail(`Unbekannte Referenz „${String(reference)}“.`)
  const sequence = seqNormalizeSequence(input.sequence ?? '', alphabet)
  if (sequence === null) {
    return fail(`Die Sequenz darf nur die Basen ${seqBasesOf(alphabet).join(', ')} enthalten${alphabet === 'dna' ? ' (in der DNA kein U)' : ' (in der RNA kein T, sondern U)'}.`)
  }
  const base: SeqSpec = {
    mode,
    sequence,
    alphabet,
    orientation,
    given,
    reference,
    answer: [],
    mutated: '',
    ask: [],
    showProteins: false,
    mutation: null,
    effect: null,
    targets: { orig: [], mut: [] },
  }
  if (mode === 'complement' || mode === 'transcribe') {
    if (sequence.length < SEQ_MIN_BASES || sequence.length > SEQ_MAX_STRAND) fail(`Die Sequenz braucht ${SEQ_MIN_BASES} bis ${SEQ_MAX_STRAND} Basen (jetzt ${sequence.length}).`)
    if (mode === 'complement') {
      const answer = orientation === 'reversed' ? [...seqReverseComplement(sequence)] : [...seqComplement(sequence)]
      return { ...base, answer }
    }
    const answer = given === 'coding' ? [...seqCodingToMrna(sequence)] : [...seqTranscribe(sequence)]
    return { ...base, answer }
  }
  if (mode === 'translate') {
    if (sequence.length % 3 !== 0) fail(`Die mRNA braucht eine Länge, die durch 3 teilbar ist (jetzt ${sequence.length}).`)
    const codons = seqCodons(sequence)
    if (codons.length < 2 || codons.length > SEQ_MAX_CODONS) fail(`Die mRNA braucht 2 bis ${SEQ_MAX_CODONS} Codons (jetzt ${codons.length}).`)
    const answer = codons.map((c) => seqCodonAa(c)!)
    const stop = answer.indexOf(SEQ_STOP)
    if (stop !== -1 && stop !== answer.length - 1) fail('Ein Stoppcodon darf nur am Ende der mRNA stehen (danach wird nicht mehr übersetzt).')
    return { ...base, answer }
  }
  // mutate
  if (sequence.length % 3 !== 0 || sequence.length < 6 || sequence.length > SEQ_MAX_STRAND) fail(`Die Ausgangssequenz braucht 6 bis ${SEQ_MAX_STRAND} Basen, durch 3 teilbar (jetzt ${sequence.length}).`)
  const m = input.mutation
  if (!m) return fail('Die Mutation fehlt (Substitution, Insertion oder Deletion).')
  const orig = seqTranslate(sequence)
  if (orig.indexOf(SEQ_STOP) !== -1 && orig.indexOf(SEQ_STOP) < sequence.length / 3 - 1) fail('Die Ausgangssequenz darf kein Stoppcodon vor dem Ende haben.')
  const lenOk = (p: number, max: number) => Number.isInteger(p) && p >= 0 && p <= max
  if (m.kind === 'substitution') {
    if (!lenOk(m.position, sequence.length - 1)) fail('Die Position der Substitution liegt außerhalb der Sequenz.')
    const to = seqBaseOf(m.to ?? '', alphabet)
    if (!to) fail('Die neue Base der Substitution passt nicht zum Alphabet.')
    if (to === sequence[m.position]) fail('Die Substitution ändert nichts (gleiche Base).')
  } else if (m.kind === 'insertion') {
    if (!lenOk(m.position, sequence.length)) fail('Die Position der Insertion liegt außerhalb der Sequenz.')
    const b = seqNormalizeSequence(m.bases ?? '', alphabet)
    if (!b || b.length < 1 || b.length > 6) fail('Die eingefügten Basen: 1 bis 6 Basen des Alphabets.')
  } else if (m.kind === 'deletion') {
    if (!lenOk(m.position, sequence.length - 1) || !Number.isInteger(m.count) || m.count < 1 || m.count > 6 || m.position + m.count > sequence.length) fail('Die Deletion liegt außerhalb der Sequenz (1 bis 6 Basen).')
  } else fail('Unbekannte Art der Mutation.')
  const mutated = seqApplyMutation(sequence, m)
  const info = seqClassifyMutation(sequence, mutated)
  if (!info) return fail('Die Mutation ändert die Sequenz nicht eindeutig (genau ein Ereignis nötig).')
  if (info.kind !== m.kind) fail('Die Mutation ergibt dieselbe Sequenz wie eine andere Art von Mutation; wähle eine eindeutige Stelle.')
  if (info.effect === null) fail('Die Folge der Substitution ist nicht bestimmbar (Verlust eines Stoppcodons wird nicht unterstützt).')
  if (info.effect === 'inframe') {
    const protein = seqTranslate(mutated)
    if (protein.indexOf(SEQ_STOP) !== -1 && protein.indexOf(SEQ_STOP) < Math.floor(mutated.length / 3) - 1) fail('Der Einschub oder Verlust ganzer Codons erzeugt ein vorzeitiges Stoppcodon; wähle eine andere Stelle.')
  }
  const ask = input.ask && input.ask.length ? SEQ_ASKS.filter((a) => input.ask!.includes(a)) : [...SEQ_ASKS]
  if (ask.length === 0) fail('Gefragt sein muss mindestens Position, Art oder Folge.')
  return { ...base, mutated, ask, showProteins: input.showProteins === true, mutation: info.kind, effect: info.effect, targets: info.targets }
}

// ---------------------------------------------------------------------------
// Evaluation
// ---------------------------------------------------------------------------

export interface SeqEval {
  ok: boolean
  fraction: number
  /** One flag per box (fill modes) or per asked item (mutate: in the order position, type, effect). */
  parts: boolean[]
  /** Fill modes: indices of boxes that are wrong or empty. */
  wrong: number[]
}

/** Canonical cell value: bases upper case, amino acids as "Ala" / "Stop". */
export const seqCanonCell = (v: string): string => {
  const t = v.trim()
  if (t === '') return ''
  const low = t.toLowerCase()
  if (low === 'stop') return SEQ_STOP
  const aa = SEQ_AMINO_ACIDS.find((a) => a.three.toLowerCase() === low)
  return aa ? aa.three : t.toUpperCase()
}

const markValid = (spec: SeqSpec, mark: string | null): boolean => {
  if (!mark) return false
  const idx = Number(mark.slice(1))
  if (!Number.isInteger(idx)) return false
  if (mark[0] === 'o') return spec.targets.orig.includes(idx)
  if (mark[0] === 'm') return spec.targets.mut.includes(idx)
  return false
}

export const seqEvaluate = (spec: SeqSpec, i: SeqInput): SeqEval => {
  if (spec.mode !== 'mutate') {
    const parts = spec.answer.map((a, k) => seqCanonCell(i.cells[k] ?? '') === a)
    const wrong = parts.flatMap((p, k) => (p ? [] : [k]))
    return { ok: wrong.length === 0, fraction: parts.length ? (parts.length - wrong.length) / parts.length : 0, parts, wrong }
  }
  const parts = spec.ask.map((a) => (a === 'position' ? markValid(spec, i.mark) : a === 'type' ? i.type === spec.mutation : i.effect === spec.effect))
  const right = parts.filter(Boolean).length
  return { ok: right === parts.length, fraction: right / parts.length, parts, wrong: [] }
}

const cap = (lines: string[], max = 6): string[] => (lines.length > max ? [...lines.slice(0, max), `… und ${lines.length - max} weitere.`] : lines)

/** Messages after checking (shown only when the answer was evaluated). */
export const seqFeedback = (spec: SeqSpec, i: SeqInput): string[] => {
  const ev = seqEvaluate(spec, i)
  if (spec.mode === 'complement') {
    return cap(
      ev.wrong.map((k) => {
        const partner = spec.orientation === 'reversed' ? spec.sequence[spec.sequence.length - 1 - k]! : spec.sequence[k]!
        const typed = seqCanonCell(i.cells[k] ?? '')
        return `Base ${k + 1}: ${typed ? `${typed} ist falsch` : 'noch leer'}, zu ${partner} gehört ${spec.answer[k]} (A–T, G–C).`
      }),
    )
  }
  if (spec.mode === 'transcribe') {
    return cap(
      ev.wrong.map((k) => {
        const typed = seqCanonCell(i.cells[k] ?? '')
        return `Base ${k + 1}: ${typed ? `${typed} ist falsch` : 'noch leer'}, ${spec.given === 'coding' ? `die mRNA übernimmt ${spec.sequence[k]} (T wird zu U)` : `zu ${spec.sequence[k]} passt in der mRNA ${spec.answer[k]} (A–U, G–C)`}.`
      }),
    )
  }
  if (spec.mode === 'translate') {
    const codons = seqCodons(spec.sequence)
    return cap(
      ev.wrong.map((k) => {
        const typed = seqCanonCell(i.cells[k] ?? '')
        return `Codon ${k + 1} (${codons[k]}): ${typed ? `${typed} ist falsch` : 'noch leer'}, richtig ist ${spec.answer[k]}.`
      }),
    )
  }
  const out: string[] = []
  const first = (spec.targets.orig[0] ?? spec.targets.mut[0] ?? 0) + 1
  spec.ask.forEach((a, k) => {
    if (ev.parts[k]) return
    if (a === 'position') {
      out.push(
        spec.mutation === 'substitution'
          ? `Die Veränderung liegt an Base ${first}: ${spec.sequence[first - 1]} wurde zu ${spec.mutated[first - 1]}.`
          : spec.mutation === 'insertion'
            ? `Eingefügt ab Base ${first} der mutierten Sequenz (${spec.mutated.slice(first - 1, first - 1 + spec.targets.mut.length)}).`
            : `Gelöscht wurde ab Base ${first} der Originalsequenz (${spec.sequence.slice(first - 1, first - 1 + spec.targets.orig.length)}).`,
      )
    } else if (a === 'type') {
      out.push(`Die Art der Mutation ist ${typeLabel(spec.mutation)}: ${spec.mutation === 'substitution' ? 'eine Base wurde ausgetauscht' : spec.mutation === 'insertion' ? 'es wurden Basen eingefügt' : 'es wurden Basen entfernt'}.`)
    } else {
      out.push(`Folge: ${effectLabel(spec.effect)}. Original: ${seqProteinText(spec.sequence)}, mutiert: ${seqProteinText(spec.mutated)}.`)
    }
  })
  return out
}

// ---------------------------------------------------------------------------
// Editing transitions (pure)
// ---------------------------------------------------------------------------

/** Sets one box (padding the list with empty boxes). Returns the same object when nothing changes. */
export const seqSetCell = (i: SeqInput, index: number, value: string, count: number): SeqInput => {
  if (index < 0 || index >= count) return i
  const cells = Array.from({ length: count }, (_, k) => i.cells[k] ?? '')
  if (cells[index] === value) return i
  cells[index] = value
  return { ...i, cells }
}

/** First empty box, or the last one when all are filled; null for no boxes. */
export const seqFirstEmpty = (i: SeqInput, count: number): number | null => {
  if (count <= 0) return null
  for (let k = 0; k < count; k++) if ((i.cells[k] ?? '') === '') return k
  return count - 1
}

/** The next box after `from` that is empty (wrapping is not done); otherwise simply the next one; stays on the last box. */
export const seqAdvance = (i: SeqInput, from: number, count: number): number => {
  for (let k = from + 1; k < count; k++) if ((i.cells[k] ?? '') === '') return k
  return Math.min(from + 1, count - 1)
}

export type SeqKeyResult = { value: string } | { message: string } | null

/**
 * Typed character to the value of a box. complement: A, T, G, C (U explained); transcribe: A, U, G, C (T explained);
 * translate: the one-letter code of an amino acid, `*` = stop. null = key not handled.
 */
export const seqKeyValue = (mode: SeqMode, key: string): SeqKeyResult => {
  if (key.length !== 1) return null
  const k = key.toUpperCase()
  if (mode === 'translate') {
    const three = ONE_TO_THREE[k]
    return three ? { value: three } : /[A-Z*]/.test(k) ? { message: `„${k}“ ist kein Ein-Buchstaben-Code einer Aminosäure.` } : null
  }
  if (mode === 'mutate') return null
  if (mode === 'complement') {
    if (k === 'U') return { message: 'In der DNA gibt es kein U, hier steht T.' }
    return 'ATGC'.includes(k) ? { value: k } : /[A-Z]/.test(k) ? { message: `„${k}“ ist keine Base. Erlaubt sind A, T, G und C.` } : null
  }
  if (k === 'T') return { message: 'In der RNA gibt es kein T, hier steht U.' }
  return 'AUGC'.includes(k) ? { value: k } : /[A-Z]/.test(k) ? { message: `„${k}“ ist keine Base. Erlaubt sind A, U, G und C.` } : null
}

/** Toggles the marked base (tapping it again removes the mark). */
export const seqToggleMark = (i: SeqInput, mark: string): SeqInput => ({ ...i, mark: i.mark === mark ? null : mark })
export const seqPickType = (i: SeqInput, type: string): SeqInput => ({ ...i, type: i.type === type ? null : type })
export const seqPickEffect = (i: SeqInput, effect: string): SeqInput => ({ ...i, effect: i.effect === effect ? null : effect })

// ---------------------------------------------------------------------------
// Code table (shared by the on-screen table, the print and the code sun)
// ---------------------------------------------------------------------------

export interface SeqCodeCell {
  codon: string
  aa: string
}

/** Rows of the code table: [first base][second base] -> the four codons (third base U, C, A, G), in the letters of the alphabet. */
export const seqCodeTable = (alphabet: SeqAlphabet): Array<{ first: string; cells: Array<{ second: string; codons: SeqCodeCell[] }> }> => {
  const L = (c: string) => (alphabet === 'dna' ? c.replace(/U/g, 'T') : c)
  return SEQ_CODE_ORDER.map((b1) => ({
    first: L(b1),
    cells: SEQ_CODE_ORDER.map((b2) => ({
      second: L(b2),
      codons: SEQ_CODE_ORDER.map((b3) => ({ codon: L(b1 + b2 + b3), aa: SEQ_CODE[b1 + b2 + b3]! })),
    })),
  }))
}

// ---------------------------------------------------------------------------
// Exam protocol summary and print
// ---------------------------------------------------------------------------

export interface SeqSummaryCtx {
  mode?: SeqMode
}

const grouped = (cells: string[], n: number, empty: string): string => {
  const out: string[] = []
  for (let k = 0; k < n; k += 3) out.push(Array.from({ length: Math.min(3, n - k) }, (_, j) => cells[k + j] || empty).join(''))
  return out.join(' ')
}

/** One line for the exam protocol; a dash when untouched. */
export const seqSummary = (i: SeqInput, ctx: SeqSummaryCtx = {}): string => {
  if (!seqTouched(i)) return '—'
  const bits: string[] = []
  if (i.cells.some((c) => c !== '')) {
    bits.push(ctx.mode === 'translate' ? i.cells.map((c) => c || '–').join('–') : grouped(i.cells, i.cells.length, '_'))
  }
  if (i.mark) bits.push(`Markiert: ${i.mark[0] === 'o' ? 'Original' : 'Mutiert'}, Base ${Number(i.mark.slice(1)) + 1}`)
  if (i.type) bits.push(`Art: ${typeLabel(i.type)}`)
  if (i.effect) bits.push(`Folge: ${effectLabel(i.effect)}`)
  return bits.join(' | ')
}

const escHtml = (s: string): string => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const BOX = 'display:inline-block;width:1.7em;height:1.9em;border:1px solid currentColor;text-align:center;line-height:1.9em;margin:0 1px;box-sizing:border-box'
const GROUP = 'display:inline-block;margin:0 6px 6px 0;vertical-align:top'

export interface SeqPrintCtx {
  mode: SeqMode
  sequence: string
  alphabet?: SeqAlphabet
  orientation?: SeqOrientation
  given?: SeqGiven
  mutated?: string
  ask?: SeqAsk[]
  reference?: SeqReference
}

/** The code table as an HTML table (print and reference). */
export const seqCodeTableHtml = (alphabet: SeqAlphabet): string => {
  const rows = seqCodeTable(alphabet)
  const cell = 'border:1px solid currentColor;padding:2px 5px;font-size:0.8em;vertical-align:top'
  const head = rows[0]!.cells.map((c) => `<th style="${cell}">2. Base ${c.second}</th>`).join('')
  const body = rows
    .map((r) => {
      const tds = r.cells.map((c) => `<td style="${cell}">${c.codons.map((k) => `${k.codon} ${k.aa}`).join('<br>')}</td>`).join('')
      return `<tr><th style="${cell}">1. Base ${r.first}</th>${tds}</tr>`
    })
    .join('')
  return `<table style="border-collapse:collapse;margin:6px 0"><caption style="text-align:left;font-size:0.85em">Codetabelle (mRNA${alphabet === 'dna' ? ', Codons mit T geschrieben' : ''}): 3. Base von oben nach unten U, C, A, G</caption><tr><th style="${cell}"></th>${head}</tr>${body}</table>`
}

const boxRow = (letters: string[], blank: boolean): string => {
  const out: string[] = []
  for (let k = 0; k < letters.length; k += 3) {
    out.push(`<span style="${GROUP}">${letters.slice(k, k + 3).map((c) => `<span style="${BOX}">${blank ? '&nbsp;' : escHtml(c)}</span>`).join('')}</span>`)
  }
  return out.join('')
}

/** Printable parts: the given strand in boxes, blank boxes for the answer and the code table where needed. Never the answer. */
export const seqPrintHtml = (ctx: SeqPrintCtx): string => {
  const seq = ctx.sequence
  const alphabet: SeqAlphabet = ctx.alphabet ?? (ctx.mode === 'translate' ? 'rna' : ctx.mode === 'mutate' ? 'rna' : 'dna')
  const label = (t: string) => `<div style="margin:6px 0 2px;font-size:0.85em"><strong>${escHtml(t)}</strong></div>`
  if (ctx.mode === 'complement') {
    const rev = ctx.orientation === 'reversed'
    return `${label("Vorgabe (5' → 3')")}${boxRow([...seq], false)}${label(rev ? "Gegenstrang, in seiner Leserichtung geschrieben (5' → 3')" : "Gegenstrang, Base unter Base (3' ← 5')")}${boxRow([...seq], true)}`
  }
  if (ctx.mode === 'transcribe') {
    const coding = ctx.given === 'coding'
    return `${label(coding ? "Codierender Strang (5' → 3')" :"Codogener Strang (3' → 5')")}${boxRow([...seq], false)}${label("mRNA (5' → 3'), U statt T")}${boxRow([...seq], true)}`
  }
  const table = ctx.reference === 'none' ? '' : seqCodeTableHtml(alphabet)
  if (ctx.mode === 'translate') {
    const codons = seqCodons(seq)
    const given = codons.map((c) => `<span style="${GROUP}">${[...c].map((b) => `<span style="${BOX}">${escHtml(b)}</span>`).join('')}<br><span style="display:inline-block;min-width:4.4em;height:1.9em;border:1px solid currentColor;box-sizing:border-box;margin:2px 1px 0">&nbsp;</span></span>`).join('')
    return `${label("mRNA (5' → 3') – schreibe unter jedes Codon die Aminosäure (dreibuchstabiger Code oder Stop)")}${given}${table}`
  }
  const numbered = (s: string) =>
    seqCodons(s)
      .map((c, g) => `<span style="${GROUP}">${[...c].map((b, j) => `<span style="display:inline-block;text-align:center;margin:0 1px"><span style="display:block;font-size:0.65em">${g * 3 + j + 1}</span><span style="${BOX}">${escHtml(b)}</span></span>`).join('')}</span>`)
      .join('')
  const asks = ctx.ask ?? [...SEQ_ASKS]
  const lines: string[] = []
  if (asks.includes('position')) lines.push('Veränderte Stelle (Nummer, Original oder mutiert): ______________')
  if (asks.includes('type')) lines.push('Art: ☐ Substitution &nbsp; ☐ Insertion &nbsp; ☐ Deletion')
  if (asks.includes('effect')) lines.push('Folge: ☐ stumm &nbsp; ☐ Missense &nbsp; ☐ Nonsense &nbsp; ☐ Leserasterverschiebung &nbsp; ☐ Raster bleibt erhalten')
  return `${label('Original (5\' → 3\')')}${numbered(seq)}${label('Mutiert (5\' → 3\')')}${numbered(ctx.mutated ?? '')}<div style="margin-top:6px;line-height:1.9">${lines.join('<br>')}</div>${asks.includes('effect') ? table : ''}`
}
