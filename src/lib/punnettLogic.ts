/**
 * Punnett square / Kreuzungsschema: pure logic (no React), shared by the widget, the task helper, the print drawing and the tests.
 *
 * Notation (canonical forms, what the checker compares):
 * - Autosomal genotype: one pair of letters per locus, dominant (upper case) allele first: "Aa", "aa", dihybrid "AaBb".
 *   Allele letters are case-sensitive ("A" is not "a"). Multiple alleles per locus are fine ("AB", "Ao", "oo" for blood groups).
 * - Autosomal gamete: one allele per locus in locus order: "A", "a", dihybrid "AB", "Ab", "aB", "ab".
 * - X-linked genotype: woman "XAXa" (two X tokens), man "XaY" (X token and Y, Y last). Written by hand as "X^A X^a", "XAXa", "Y X^a"
 *   (spaces and "^" are ignored). The X and the Y are upper case; the allele letters must not be X or Y.
 * - X-linked gamete: "XA", "Xa" (egg or sperm with an X) or "Y".
 *
 * Order never matters: "aA" = "Aa", "BbAa" = "AaBb" (dihybrid), "YXa" = "XaY", "ba" = "ab" (gamete).
 * Axis convention: parent 1 gives the columns (top axis), parent 2 the rows (left axis); the cell (row r, column c) holds
 * `combine(cols[c], rows[r])`; cells are stored row-major (`index = r * size + c`).
 */

export const PUNNETT_MAX_LOCI = 2
/** Characters ignored when parsing typed notation. */
const IGNORED = /[\s^_{}|,;.·\-–]/g

export type PunnettMode = 'gametes' | 'grid' | 'full'
export const PUNNETT_MODES: readonly PunnettMode[] = ['gametes', 'grid', 'full']

export interface PunnettModel {
  xLinked: boolean
  /** Number of autosomal loci (1 or 2); 1 for X-linked. */
  loci: number
  /** Per locus the lower-case letters of the alleles (used to assign typed pairs to loci). X-linked: one entry. */
  locusSets: string[]
  /** Canonical genotype of parent 1 (columns) / parent 2 (rows). */
  genotype1: string
  genotype2: string
  /** Canonical gametes in axis order (columns = parent 1, rows = parent 2); length `size`, duplicates kept (AA gives "A", "A"). */
  cols: string[]
  rows: string[]
  /** Side length of the grid: 2 (monohybrid, X-linked) or 4 (dihybrid). */
  size: number
  /** Expected offspring genotype per cell, row-major, length `size * size`. */
  cells: string[]
  /** Autosomal: "Aa" … ; X-linked: "f" (two X) / "m" (X and Y) per parent. */
  sex1?: 'f' | 'm'
  sex2?: 'f' | 'm'
}

/** What the learner typed (raw text; '' = empty). Arrays may be shorter than the grid (missing = empty). */
export interface PunnettAnswer {
  cols: string[]
  rows: string[]
  cells: string[]
}

export interface PunnettEval {
  /** Per slot correctness; `true` for slots that are not asked (axes in grid mode, given cells). */
  colOk: boolean[]
  rowOk: boolean[]
  cellOk: boolean[]
  /** Correctness of the graded parts in task order: asked col slots, asked row slots (gametes / full), then asked cells (grid / full). */
  parts: boolean[]
  /** Share of correct parts in [0, 1]; 0 for an empty answer. */
  fraction: number
  /** Every graded part is correct. */
  complete: boolean
}

// ---- Alleles ----

const isUpper = (ch: string): boolean => ch !== ch.toLowerCase() && ch === ch.toUpperCase()
const isLetter = (ch: string): boolean => /^\p{L}$/u.test(ch)

/** Canonical allele order: upper case before lower case, then alphabetical. */
export const punnettAlleleCompare = (a: string, b: string): number => {
  const ua = isUpper(a)
  const ub = isUpper(b)
  if (ua !== ub) return ua ? -1 : 1
  return a < b ? -1 : a > b ? 1 : 0
}

const sortAlleles = (alleles: string[]): string[] => [...alleles].sort(punnettAlleleCompare)
const clean = (raw: string): string => (raw ?? '').replace(IGNORED, '')
const chars = (s: string): string[] => Array.from(s)

// ---- Parsing of typed notation ----

interface ParseCtx {
  xLinked: boolean
  locusSets: string[]
}

/** All orders in which `n` typed items may be assigned to the loci (identity first). */
const permutations = (n: number): number[][] => (n === 1 ? [[0]] : n === 2 ? [[0, 1], [1, 0]] : [Array.from({ length: n }, (_, i) => i)])

const fits = (letters: string[], set: string): boolean => letters.every((l) => set.includes(l.toLowerCase()))

/** Assigns typed items (pairs or single alleles) to loci by their letters; keeps the typed order if no assignment fits. */
const orderByLocus = (items: string[][], locusSets: string[]): string[][] => {
  for (const perm of permutations(items.length)) {
    // perm[k] = locus of item k
    if (perm.every((locus, k) => fits(items[k]!, locusSets[locus] ?? ''))) {
      const out: string[][] = []
      perm.forEach((locus, k) => {
        out[locus] = items[k]!
      })
      return out
    }
  }
  return items
}

/** Canonical genotype string of typed text, or `null` if it is not a well-formed genotype for the context. */
export const punnettNormalizeGenotype = (raw: string, ctx: ParseCtx): string | null => {
  const s = clean(raw)
  if (!s) return null
  if (ctx.xLinked) {
    const tokens = s.match(/X[^XYxy]|Y/g)
    if (!tokens || tokens.join('') !== s) return null
    const ys = tokens.filter((t) => t === 'Y').length
    const xs = tokens.filter((t) => t !== 'Y').map((t) => t[1]!)
    if (xs.some((a) => !isLetter(a))) return null
    if (ys === 0 && xs.length === 2) return xs.sort(punnettAlleleCompare).map((a) => `X${a}`).join('')
    if (ys === 1 && xs.length === 1) return `X${xs[0]}Y`
    return null
  }
  const cs = chars(s)
  const loci = ctx.locusSets.length
  if (cs.length !== loci * 2 || !cs.every(isLetter)) return null
  const pairs: string[][] = []
  for (let i = 0; i < cs.length; i += 2) pairs.push(sortAlleles([cs[i]!, cs[i + 1]!]))
  return orderByLocus(pairs, ctx.locusSets)
    .map((p) => p.join(''))
    .join('')
}

/** Canonical gamete string of typed text, or `null` if it is not a well-formed gamete for the context. */
export const punnettNormalizeGamete = (raw: string, ctx: ParseCtx): string | null => {
  const s = clean(raw)
  if (!s) return null
  if (ctx.xLinked) {
    if (s === 'Y') return 'Y'
    return /^X[^XYxy]$/u.test(s) && isLetter(s[1]!) ? s : null
  }
  const cs = chars(s)
  if (cs.length !== ctx.locusSets.length || !cs.every(isLetter)) return null
  return orderByLocus(cs.map((c) => [c]), ctx.locusSets)
    .map((p) => p[0])
    .join('')
}

const ctxOf = (m: PunnettModel): ParseCtx => ({ xLinked: m.xLinked, locusSets: m.locusSets })

// ---- Crosses ----

const autosomalAlleles = (genotype: string): string[][] => {
  const cs = chars(genotype)
  const out: string[][] = []
  for (let i = 0; i < cs.length; i += 2) out.push([cs[i]!, cs[i + 1]!])
  return out
}

/** Gametes of a canonical genotype in axis order: locus 1 outermost, the dominant allele first ("AB", "Ab", "aB", "ab"). */
export const punnettGametesOf = (genotype: string, xLinked: boolean): string[] => {
  if (xLinked) {
    const tokens = genotype.match(/X[^XYxy]|Y/g) ?? []
    return tokens.length === 2 && tokens[1] === 'Y' ? [tokens[0]!, 'Y'] : tokens
  }
  let out: string[] = ['']
  for (const [a, b] of autosomalAlleles(genotype)) out = out.flatMap((g) => [g + a, g + b])
  return out
}

/** Offspring genotype (canonical) of two canonical gametes: `a` from parent 1 (column), `b` from parent 2 (row). */
export const punnettCombine = (a: string, b: string, xLinked: boolean): string => {
  if (xLinked) {
    const xs = [a, b].filter((g) => g !== 'Y').map((g) => g[1]!)
    return xs.length === 2 ? xs.sort(punnettAlleleCompare).map((x) => `X${x}`).join('') : `X${xs[0]}Y`
  }
  const ca = chars(a)
  const cb = chars(b)
  return ca.map((x, i) => sortAlleles([x, cb[i]!]).join('')).join('')
}

const sexOf = (genotype: string): 'f' | 'm' => (genotype.endsWith('Y') ? 'm' : 'f')

/**
 * Builds the model of a cross from the two typed parent genotypes. Throws `Error('punnettTask: ...')` for anything that is not a
 * valid cross (wrong length, different loci, two women in an X-linked cross, allele letters X/Y, more than two loci).
 */
export const punnettBuildModel = (parent1: string, parent2: string, xLinked = false): PunnettModel => {
  const err = (m: string): never => {
    throw new Error(`punnettTask: ${m}`)
  }
  if (!clean(parent1) || !clean(parent2)) err('beide Eltern-Genotypen sind nötig')
  if (xLinked) {
    const ctx: ParseCtx = { xLinked: true, locusSets: [''] }
    const g1 = punnettNormalizeGenotype(parent1, ctx)
    const g2 = punnettNormalizeGenotype(parent2, ctx)
    if (!g1) return err(`Eltern-Genotyp "${parent1}" ist kein X-chromosomaler Genotyp (z. B. "XAXa" oder "XaY")`)
    if (!g2) return err(`Eltern-Genotyp "${parent2}" ist kein X-chromosomaler Genotyp (z. B. "XAXa" oder "XaY")`)
    if (sexOf(g1) === sexOf(g2)) err('X-chromosomale Kreuzung braucht eine Frau (zwei X) und einen Mann (X und Y)')
    const locus = new Set([...g1, ...g2].filter((c) => c !== 'X' && c !== 'Y').map((c) => c.toLowerCase()))
    if (locus.size !== 1) err('X-chromosomale Kreuzung: beide Eltern brauchen denselben Buchstaben (A/a)')
    return finishModel({ xLinked: true, loci: 1, locusSets: [[...locus][0]!], g1, g2 })
  }
  const c1 = chars(clean(parent1))
  const c2 = chars(clean(parent2))
  const loci = c1.length / 2
  if (!Number.isInteger(loci) || loci < 1 || loci > PUNNETT_MAX_LOCI) err(`Genotyp "${parent1}": ein oder zwei Merkmale (je zwei Buchstaben) erlaubt`)
  if (c2.length !== c1.length) err('beide Eltern brauchen gleich viele Merkmale')
  if (![...c1, ...c2].every(isLetter)) err('Genotypen bestehen nur aus Buchstaben')
  if ([...c1, ...c2].some((c) => c === 'X' || c === 'Y' || c === 'x' || c === 'y')) err('X und Y sind Chromosomen, keine Allelbuchstaben (autosomal andere Buchstaben wählen)')
  // Locus letters come from parent 1 (its order defines the loci); a monohybrid cross may use the letters of both parents.
  const sets: string[] =
    loci === 1
      ? [[...new Set([...c1, ...c2].map((c) => c.toLowerCase()))].sort().join('')]
      : [0, 1].map((i) => [...new Set([c1[2 * i]!, c1[2 * i + 1]!].map((c) => c.toLowerCase()))].sort().join(''))
  if (loci === 2 && (sets[0]!.split('').some((l) => sets[1]!.includes(l)) || sets.some((s) => !s))) err('bei zwei Merkmalen brauchen beide verschiedene Buchstaben (z. B. AaBb)')
  const ctx: ParseCtx = { xLinked: false, locusSets: sets }
  const g1 = punnettNormalizeGenotype(parent1, ctx)
  const g2 = punnettNormalizeGenotype(parent2, ctx)
  if (!g1) return err(`Eltern-Genotyp "${parent1}" ist ungültig`)
  if (!g2) return err(`Eltern-Genotyp "${parent2}" ist ungültig`)
  // Both parents have to carry the loci of the cross (pair k of the canonical string belongs to locus k).
  const loc1 = autosomalAlleles(g1)
  const loc2 = autosomalAlleles(g2)
  for (let i = 0; i < loci; i++) {
    if (!fits(loc1[i]!, sets[i]!) || !fits(loc2[i]!, sets[i]!)) err('die Eltern müssen dieselben Merkmale (Buchstaben) tragen')
  }
  return finishModel({ xLinked: false, loci, locusSets: sets, g1, g2 })
}

const finishModel = (p: { xLinked: boolean; loci: number; locusSets: string[]; g1: string; g2: string }): PunnettModel => {
  const cols = punnettGametesOf(p.g1, p.xLinked)
  const rows = punnettGametesOf(p.g2, p.xLinked)
  const size = cols.length
  const cells: string[] = []
  for (let r = 0; r < size; r++) for (let c = 0; c < size; c++) cells.push(punnettCombine(cols[c]!, rows[r]!, p.xLinked))
  return {
    xLinked: p.xLinked,
    loci: p.loci,
    locusSets: p.locusSets,
    genotype1: p.g1,
    genotype2: p.g2,
    cols,
    rows,
    size,
    cells,
    ...(p.xLinked ? { sex1: sexOf(p.g1), sex2: sexOf(p.g2) } : {}),
  }
}

// ---- Checking ----

const normGamete = (m: PunnettModel, raw: string | undefined): string | null => punnettNormalizeGamete(raw ?? '', ctxOf(m))
const normGenotype = (m: PunnettModel, raw: string | undefined): string | null => punnettNormalizeGenotype(raw ?? '', ctxOf(m))

/** Multiset matching of typed gametes against the expected ones; slot i is ok if its value is still available (order free). */
const matchAxis = (m: PunnettModel, typed: string[], expected: string[]): boolean[] => {
  const left = [...expected]
  return expected.map((_, i) => {
    const g = normGamete(m, typed[i])
    const at = g === null ? -1 : left.indexOf(g)
    if (at < 0) return false
    left.splice(at, 1)
    return true
  })
}

/**
 * Grades an answer.
 * - `gametes`: the typed gametes of both axes (order inside an axis free, duplicates must be written: AA gives A and A).
 * - `grid`: the axes are given in model order; each non-given cell is compared with the computed cross.
 * - `full`: axes and cells; a cell is only correct if both of ITS axis entries (as typed) are correct gametes and the typed genotype is
 *   their combination, so a learner who swaps two columns is graded against their own axes, and wrong gametes never earn cell points.
 * `givenCells` (cell indexes shown filled) are not graded.
 */
export const punnettEvaluate = (m: PunnettModel, mode: PunnettMode, answer: PunnettAnswer, givenCells: readonly number[] = []): PunnettEval => {
  const n = m.size
  const askAxes = mode !== 'grid'
  const askCells = mode !== 'gametes'
  const given = new Set(givenCells)
  const typedCols = answer.cols ?? []
  const typedRows = answer.rows ?? []
  const typedCells = answer.cells ?? []

  const colOk = askAxes ? matchAxis(m, typedCols, m.cols) : m.cols.map(() => true)
  const rowOk = askAxes ? matchAxis(m, typedRows, m.rows) : m.rows.map(() => true)

  const cellOk: boolean[] = []
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      const idx = r * n + c
      if (!askCells || given.has(idx)) {
        cellOk.push(true)
        continue
      }
      const typed = normGenotype(m, typedCells[idx])
      let expected: string | null
      if (mode === 'grid') {
        expected = m.cells[idx]!
      } else {
        const gc = normGamete(m, typedCols[c])
        const gr = normGamete(m, typedRows[r])
        // Only a correct axis entry (multiset match) can earn cell points; the cell follows the learner's own axis order.
        expected = gc !== null && gr !== null && colOk[c] && rowOk[r] ? punnettCombine(gc, gr, m.xLinked) : null
      }
      cellOk.push(typed !== null && expected !== null && typed === expected)
    }
  }

  const parts: boolean[] = []
  if (askAxes) parts.push(...colOk, ...rowOk)
  if (askCells) for (let i = 0; i < n * n; i++) if (!given.has(i)) parts.push(cellOk[i]!)
  const good = parts.filter(Boolean).length
  return { colOk, rowOk, cellOk, parts, fraction: parts.length ? good / parts.length : 0, complete: parts.length > 0 && good === parts.length }
}

/** The correct answer for a model and mode (what the answer key and the feedback show). Given cells are filled in. */
export const punnettSampleAnswer = (m: PunnettModel): PunnettAnswer => ({ cols: [...m.cols], rows: [...m.rows], cells: [...m.cells] })

/** True once anything was typed (an untouched widget is "not attempted"). */
export const punnettTouched = (a: Pick<PunnettAnswer, 'cols' | 'rows' | 'cells'>): boolean =>
  [...(a.cols ?? []), ...(a.rows ?? []), ...(a.cells ?? [])].some((s) => (s ?? '').trim() !== '')

/** Short text for the exam protocol / answer summary. */
export const punnettSummary = (a: PunnettAnswer): string => {
  if (!punnettTouched(a)) return '—'
  const list = (xs: string[]) => (xs ?? []).map((s) => (s ?? '').trim() || '·').join(', ')
  const parts: string[] = []
  if ((a.cols ?? []).some((s) => (s ?? '').trim())) parts.push(`Gameten oben: ${list(a.cols)}`)
  if ((a.rows ?? []).some((s) => (s ?? '').trim())) parts.push(`Gameten links: ${list(a.rows)}`)
  if ((a.cells ?? []).some((s) => (s ?? '').trim())) parts.push(`Raster: ${list(a.cells)}`)
  return parts.join('; ')
}

// ---- Counting (for follow-up questions: genotype / phenotype ratio) ----

/** Number of cells per offspring genotype, in order of first appearance. */
export const punnettGenotypeCounts = (m: PunnettModel): Array<{ genotype: string; count: number }> => {
  const out = new Map<string, number>()
  for (const g of m.cells) out.set(g, (out.get(g) ?? 0) + 1)
  return [...out].map(([genotype, count]) => ({ genotype, count }))
}

/**
 * Default phenotype key under complete dominance: autosomal per locus "A_" (dominant allele present) or "aa"; X-linked: woman "XAX_"
 * or "XaXa", man the hemizygous genotype ("XAY").
 */
export const punnettDefaultPhenotype = (genotype: string, xLinked: boolean): string => {
  if (xLinked) {
    if (genotype.endsWith('Y')) return genotype
    const [a, b] = genotype.match(/X[^XYxy]/g) as [string, string]
    return isUpper(a[1]!) ? `${a}X_` : `${a}${b}`
  }
  return autosomalAlleles(genotype)
    .map(([a, b]) => (isUpper(a!) ? `${a}_` : `${a}${b}`))
    .join('')
}

/** Number of cells per phenotype (default: complete dominance, or pass your own mapping for intermediate / codominant / blood groups). */
export const punnettPhenotypeCounts = (
  m: PunnettModel,
  phenotypeOf: (genotype: string) => string = (g) => punnettDefaultPhenotype(g, m.xLinked),
): Array<{ phenotype: string; count: number }> => {
  const out = new Map<string, number>()
  for (const g of m.cells) {
    const p = phenotypeOf(g)
    out.set(p, (out.get(p) ?? 0) + 1)
  }
  return [...out].map(([phenotype, count]) => ({ phenotype, count }))
}

const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b))

/**
 * Reduced ratio of counts, e.g. [12, 4] gives "3 : 1" and [9, 3, 3, 1] gives "9 : 3 : 3 : 1". Descending by default (phenotype ratios);
 * pass `sortDesc = false` to keep the given order (genotype ratio AA : Aa : aa = "1 : 2 : 1").
 */
export const punnettRatio = (counts: number[], sortDesc = true): string => {
  const g = counts.reduce((acc, x) => gcd(acc, x), 0) || 1
  const reduced = counts.map((c) => c / g)
  return (sortDesc ? reduced.sort((a, b) => b - a) : reduced).join(' : ')
}

// ---- Display ----

export interface PunnettTextPart {
  text: string
  /** Rendered as superscript (the allele of an X token). */
  sup?: boolean
}

/** Splits a canonical genotype / gamete into display parts: "XAXa" gives X, A (sup), X, a (sup). Autosomal text stays plain. */
export const punnettDisplayParts = (canonical: string, xLinked: boolean): PunnettTextPart[] => {
  if (!xLinked) return [{ text: canonical }]
  const out: PunnettTextPart[] = []
  for (const t of canonical.match(/X[^XYxy]|Y/g) ?? []) {
    if (t === 'Y') out.push({ text: 'Y' })
    else out.push({ text: 'X' }, { text: t[1]!, sup: true })
  }
  return out
}

/** Palette tokens the learner can tap: autosomal alleles ("A", "a", "B", "b") or X-linked tokens ("XA", "Xa", "Y"). */
export const punnettPaletteTokens = (m: PunnettModel): string[] => {
  if (m.xLinked) {
    const letter = [...m.genotype1, ...m.genotype2].filter((c) => c !== 'X' && c !== 'Y')
    return [...sortAlleles([...new Set(letter)]).map((a) => `X${a}`), 'Y']
  }
  const all = [...m.genotype1, ...m.genotype2]
  const out: string[] = []
  for (let i = 0; i < m.loci; i++) {
    const inLocus = all.filter((c) => m.locusSets[i]!.includes(c.toLowerCase()))
    out.push(...sortAlleles([...new Set(inLocus)]))
  }
  return out
}

/** Maximum characters of one slot (genotype with separators typed by hand). */
export const punnettMaxChars = (m: PunnettModel, kind: 'gamete' | 'genotype'): number =>
  m.xLinked ? (kind === 'gamete' ? 4 : 8) : kind === 'gamete' ? m.loci + 1 : m.loci * 2 + 2

// ---- Layout of the print drawing (shared with the geometry test) ----

export const PUNNETT_PRINT_FONT = 15
export const PUNNETT_PRINT_CELL = 64
export const PUNNETT_PRINT_HEAD = 72
export const PUNNETT_PRINT_PAD = 10
export const PUNNETT_PRINT_TOP = 54

export interface PunnettPrintSpec {
  parent1: string
  parent2: string
  xLinked?: boolean
  mode?: PunnettMode
  givenCells?: number[]
  parentLabels?: [string, string]
}

const esc = (s: string): string => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
/** Rough text width in SVG units (characters x font size x 0.6). */
export const punnettTextWidth = (text: string, fontPx: number): number => Array.from(text).length * fontPx * 0.6

export interface PunnettPrintLayout {
  width: number
  height: number
}

export const punnettPrintLayout = (size: number): PunnettPrintLayout => ({
  width: PUNNETT_PRINT_PAD * 2 + PUNNETT_PRINT_HEAD + size * PUNNETT_PRINT_CELL,
  height: PUNNETT_PRINT_PAD + PUNNETT_PRINT_TOP + PUNNETT_PRINT_CELL / 2 + size * PUNNETT_PRINT_CELL + PUNNETT_PRINT_PAD,
})

/**
 * Empty Punnett square for the worksheet: parent genotypes on top, the grid with empty fields where the learner writes (axes in
 * `full` / `gametes` mode, cells in `grid` / `full` mode); given axes and given cells are printed. Never the solution of an asked field.
 * Uses `currentColor` only (print is black on white), so it needs no colour literals.
 */
export const punnettPrintSvg = (spec: PunnettPrintSpec): string => {
  const m = punnettBuildModel(spec.parent1, spec.parent2, spec.xLinked ?? false)
  const mode = spec.mode ?? 'full'
  const n = m.size
  const { width, height } = punnettPrintLayout(n)
  const given = new Set(spec.givenCells ?? [])
  const labels = spec.parentLabels ?? defaultParentLabels(m)
  const gridX = PUNNETT_PRINT_PAD + PUNNETT_PRINT_HEAD
  const gridY = PUNNETT_PRINT_PAD + PUNNETT_PRINT_TOP + PUNNETT_PRINT_CELL / 2
  const out: string[] = []
  const text = (x: number, y: number, parts: PunnettTextPart[], anchor: 'start' | 'middle', size = PUNNETT_PRINT_FONT) =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" fill="currentColor">${parts
      .map((p, i) =>
        p.sup
          ? `<tspan font-size="${Math.round(size * 0.7)}" dy="-5">${esc(p.text)}</tspan>`
          : parts[i - 1]?.sup
            ? `<tspan dy="5">${esc(p.text)}</tspan>`
            : esc(p.text),
      )
      .join('')}</text>`
  out.push(text(PUNNETT_PRINT_PAD, PUNNETT_PRINT_PAD + 14, punnettDisplayPartsLine(`${labels[0]} (oben): `, m.genotype1, m.xLinked), 'start'))
  out.push(text(PUNNETT_PRINT_PAD, PUNNETT_PRINT_PAD + 14 + 22, punnettDisplayPartsLine(`${labels[1]} (links): `, m.genotype2, m.xLinked), 'start'))
  const askAxes = mode !== 'grid'
  const askCells = mode !== 'gametes'
  const box = (x: number, y: number, w: number, h: number) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="currentColor" stroke-width="1.4"/>`
  // Axis fields: empty boxes when asked, the gametes when given.
  m.cols.forEach((g, c) => {
    const x = gridX + c * PUNNETT_PRINT_CELL
    const y = PUNNETT_PRINT_PAD + PUNNETT_PRINT_TOP - PUNNETT_PRINT_CELL / 2 + PUNNETT_PRINT_CELL / 2
    out.push(box(x, y, PUNNETT_PRINT_CELL, PUNNETT_PRINT_CELL / 2))
    if (!askAxes) out.push(text(x + PUNNETT_PRINT_CELL / 2, y + 21, punnettDisplayParts(g, m.xLinked), 'middle'))
  })
  m.rows.forEach((g, r) => {
    const y = gridY + r * PUNNETT_PRINT_CELL
    out.push(box(PUNNETT_PRINT_PAD + PUNNETT_PRINT_HEAD - PUNNETT_PRINT_CELL, y, PUNNETT_PRINT_CELL, PUNNETT_PRINT_CELL))
    if (!askAxes) out.push(text(PUNNETT_PRINT_PAD + PUNNETT_PRINT_HEAD - PUNNETT_PRINT_CELL / 2, y + PUNNETT_PRINT_CELL / 2 + 5, punnettDisplayParts(g, m.xLinked), 'middle'))
  })
  for (let r = 0; r < n && mode !== 'gametes'; r++) {
    for (let c = 0; c < n; c++) {
      const idx = r * n + c
      const x = gridX + c * PUNNETT_PRINT_CELL
      const y = gridY + r * PUNNETT_PRINT_CELL
      out.push(box(x, y, PUNNETT_PRINT_CELL, PUNNETT_PRINT_CELL))
      // Given cells show their genotype on purpose (they are not asked); asked cells stay empty.
      if (askCells && given.has(idx)) out.push(text(x + PUNNETT_PRINT_CELL / 2, y + PUNNETT_PRINT_CELL / 2 + 5, punnettDisplayParts(m.cells[idx]!, m.xLinked), 'middle'))
    }
  }
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" style="max-width:${width}px" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Kreuzungsschema, leer">${out.join('')}</svg>`
}

const punnettDisplayPartsLine = (prefix: string, genotype: string, xLinked: boolean): PunnettTextPart[] => [{ text: prefix }, ...punnettDisplayParts(genotype, xLinked)]

/** Default parent labels: "Mutter" / "Vater" for X-linked crosses (by sex of the genotype), else "Elter 1" / "Elter 2". */
export const defaultParentLabels = (m: PunnettModel): [string, string] =>
  m.xLinked ? [m.sex1 === 'f' ? 'Mutter' : 'Vater', m.sex2 === 'f' ? 'Mutter' : 'Vater'] : ['Elter 1', 'Elter 2']

/** Every text of the print drawing with its font size (for the "fits the viewBox" test). */
export const punnettPrintTexts = (spec: PunnettPrintSpec): Array<{ text: string; font: number; x: number; anchor: 'start' | 'middle' }> => {
  const m = punnettBuildModel(spec.parent1, spec.parent2, spec.xLinked ?? false)
  const labels = spec.parentLabels ?? defaultParentLabels(m)
  const plain = (s: string) => punnettDisplayParts(s, m.xLinked).map((p) => p.text).join('')
  const out: Array<{ text: string; font: number; x: number; anchor: 'start' | 'middle' }> = [
    { text: `${labels[0]} (oben): ${plain(m.genotype1)}`, font: PUNNETT_PRINT_FONT, x: PUNNETT_PRINT_PAD, anchor: 'start' },
    { text: `${labels[1]} (links): ${plain(m.genotype2)}`, font: PUNNETT_PRINT_FONT, x: PUNNETT_PRINT_PAD, anchor: 'start' },
  ]
  const gx = PUNNETT_PRINT_PAD + PUNNETT_PRINT_HEAD
  m.cols.forEach((g, c) => out.push({ text: plain(g), font: PUNNETT_PRINT_FONT, x: gx + c * PUNNETT_PRINT_CELL + PUNNETT_PRINT_CELL / 2, anchor: 'middle' }))
  m.rows.forEach((g) => out.push({ text: plain(g), font: PUNNETT_PRINT_FONT, x: gx - PUNNETT_PRINT_CELL / 2, anchor: 'middle' }))
  m.cells.forEach((g, i) =>
    out.push({ text: plain(g), font: PUNNETT_PRINT_FONT, x: gx + (i % m.size) * PUNNETT_PRINT_CELL + PUNNETT_PRINT_CELL / 2, anchor: 'middle' }),
  )
  return out
}

// ---- Input state helpers (used by the widget, tested without a DOM) ----

/** Slot ids: "c0".."c3" (top axis), "r0".."r3" (left axis), "g0".."g15" (grid cell, row-major). */
export type PunnettSlotId = string

export interface PunnettSlot {
  id: PunnettSlotId
  kind: 'col' | 'row' | 'cell'
  index: number
}

/** The slots the learner fills in, in tab order: top axis, left axis, then the non-given cells row by row. */
export const punnettEditableSlots = (m: PunnettModel, mode: PunnettMode, givenCells: readonly number[] = []): PunnettSlot[] => {
  const out: PunnettSlot[] = []
  if (mode !== 'grid') {
    for (let i = 0; i < m.size; i++) out.push({ id: `c${i}`, kind: 'col', index: i })
    for (let i = 0; i < m.size; i++) out.push({ id: `r${i}`, kind: 'row', index: i })
  }
  if (mode !== 'gametes') {
    for (let i = 0; i < m.size * m.size; i++) if (!givenCells.includes(i)) out.push({ id: `g${i}`, kind: 'cell', index: i })
  }
  return out
}

const parseSlotId = (id: PunnettSlotId): { kind: 'cols' | 'rows' | 'cells'; index: number } | null => {
  const k = id[0] === 'c' ? 'cols' : id[0] === 'r' ? 'rows' : id[0] === 'g' ? 'cells' : null
  const index = Number(id.slice(1))
  return k && Number.isInteger(index) && index >= 0 ? { kind: k, index } : null
}

/** Typed text of a slot ('' if empty or missing). */
export const punnettGetSlot = (a: PunnettAnswer, id: PunnettSlotId): string => {
  const p = parseSlotId(id)
  return p ? ((a[p.kind] ?? [])[p.index] ?? '') : ''
}

/** New answer with one slot replaced (arrays are padded with '' up to the slot, never mutated). */
export const punnettSetSlot = (a: PunnettAnswer, id: PunnettSlotId, text: string): PunnettAnswer => {
  const p = parseSlotId(id)
  if (!p) return a
  const next = [...(a[p.kind] ?? [])]
  while (next.length <= p.index) next.push('')
  next[p.index] = text
  return { cols: a.cols ?? [], rows: a.rows ?? [], cells: a.cells ?? [], [p.kind]: next }
}

/** Appends a palette token to the typed text, refusing to exceed `max` characters. */
export const punnettAppendToken = (text: string, token: string, max: number): string => (Array.from(text + token).length > max ? text : text + token)

/** Removes the last character of the typed text. */
export const punnettBackspace = (text: string): string => Array.from(text).slice(0, -1).join('')
