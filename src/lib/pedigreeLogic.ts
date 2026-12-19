/**
 * Pedigree analysis (Stammbaum-Analyse): pure logic (no React), shared by the widget, the task helper, the print drawing and the tests.
 *
 * Notation: the dominant allele is always "A", the recessive one "a" (for autosomal-dominant and X-dominant "A" is the allele of the trait,
 * for the recessive modes "a" is). Genotypes: autosomal "AA" | "Aa" | "aa"; X-linked woman "XAXA" | "XAXa" | "XaXa", man "XAY" | "XaY".
 *   ad: affected = AA or Aa        ar: affected = aa
 *   xr: affected = XaXa (woman) / XaY (man)     xd: affected = XAXA, XAXa (woman) / XAY (man)
 *
 * Persons: id "II-3" = generation II (roman), number 3 from the left in that row (numbers 1..k without gaps, left to right).
 * Parents are given by `father` / `mother` (both or none); persons without parents are founders (their genotype is free within what the
 * phenotype and the optional `heterozygous` / `homozygous` flags allow). Every person is in at most one couple. Partners and siblings
 * must have consecutive numbers and a sibship must stand in the same order as its parents (so the drawing has no crossing lines).
 */

export type InheritanceMode = 'ad' | 'ar' | 'xr' | 'xd'
export const PEDIGREE_MODES: readonly InheritanceMode[] = ['ad', 'ar', 'xr', 'xd']
export const PEDIGREE_MODE_LABEL: Record<InheritanceMode, string> = {
  ad: 'autosomal-dominant',
  ar: 'autosomal-rezessiv',
  xr: 'X-chromosomal-rezessiv',
  xd: 'X-chromosomal-dominant',
}
export type PedigreeAsk = 'mode' | 'genotypes'
export type PedigreeSex = 'm' | 'f'

export interface PedigreePerson {
  /** "I-1", "II-3" ... (roman generation, dash, number from the left). */
  id: string
  sex: PedigreeSex
  /** Shows the trait (filled symbol). */
  affected: boolean
  father?: string
  mother?: string
  /** Known to be heterozygous (unaffected: drawn half filled = carrier). */
  heterozygous?: boolean
  /** Known to be homozygous (not drawn; stated in the task text, e.g. "reinerbig"). */
  homozygous?: boolean
}

export interface PedigreeSpec {
  persons: PedigreePerson[]
  /** Couples without children (couples with children follow from the parents). */
  partners?: Array<[string, string]>
}

export interface PedigreeModelInput extends PedigreeSpec {
  /** The true mode of inheritance (the solution; never rendered while the learner works). */
  inheritance: InheritanceMode
  ask: PedigreeAsk[]
  /** Persons whose genotype is asked (needs `ask` to contain 'genotypes'). */
  askPersons?: string[]
  /** Also ask which persons decide the mode (needs 'mode'). */
  reason?: boolean
  /** Modes offered (default all four, must contain the true one). */
  modeOptions?: InheritanceMode[]
  /** Largest accepted number of marked persons (default: size of a minimal evidence + 2). */
  maxEvidence?: number
}

export interface PedigreeModel {
  spec: PedigreeSpec
  inheritance: InheritanceMode
  askMode: boolean
  askPersons: string[]
  reason: boolean
  modeOptions: InheritanceMode[]
  maxEvidence: number
  /** Every genotype that is consistent with the pedigree under the true mode, per person. */
  possible: Record<string, string[]>
  /** One minimal (by inclusion) set of persons that already rules out every wrong mode. */
  evidence: string[]
}

/** What the learner entered: mode (null = not chosen), marked persons, selected genotypes per person (no entry = none). */
export interface PedigreeAnswer {
  mode: string | null
  marked: string[]
  genotypes: Record<string, string[]>
}

export interface PedigreeEval {
  modeOk?: boolean
  reasonOk?: boolean
  genotypeOk: Record<string, boolean>
  /** In task order: mode, reason, then the asked persons. */
  parts: boolean[]
  fraction: number
  complete: boolean
}

// ---- Ids and structure ----

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII']
export const PEDIGREE_MAX_PERSONS = 30

export const pedigreeParseId = (id: string): { gen: number; num: number } | null => {
  const m = /^(I|II|III|IV|V|VI|VII|VIII)-([1-9]\d?)$/.exec(id)
  return m ? { gen: ROMAN.indexOf(m[1]!), num: Number(m[2]) } : null
}
export const pedigreeRoman = (gen: number): string => ROMAN[gen] ?? String(gen + 1)

export interface PedigreeCouple {
  father: string
  mother: string
  children: string[]
}

/** Couples with their children (parents of children plus the listed childless partners), ordered by the number of the left partner. */
export const pedigreeCouples = (spec: PedigreeSpec): PedigreeCouple[] => {
  const byKey = new Map<string, PedigreeCouple>()
  const sex = new Map(spec.persons.map((p) => [p.id, p.sex]))
  for (const p of spec.persons) {
    if (!p.father || !p.mother) continue
    const key = `${p.father}|${p.mother}`
    const c = byKey.get(key) ?? { father: p.father, mother: p.mother, children: [] }
    c.children.push(p.id)
    byKey.set(key, c)
  }
  for (const [a, b] of spec.partners ?? []) {
    const f = sex.get(a) === 'm' ? a : b
    const m = f === a ? b : a
    const key = `${f}|${m}`
    if (!byKey.has(key)) byKey.set(key, { father: f, mother: m, children: [] })
  }
  const num = (id: string) => pedigreeParseId(id)?.num ?? 0
  return [...byKey.values()]
    .map((c) => ({ ...c, children: [...c.children].sort((a, b) => num(a) - num(b)) }))
    .sort((a, b) => {
      const ga = pedigreeParseId(a.father)?.gen ?? 0
      const gb = pedigreeParseId(b.father)?.gen ?? 0
      return ga - gb || Math.min(num(a.father), num(a.mother)) - Math.min(num(b.father), num(b.mother))
    })
}

/** Throws a German message when the pedigree is structurally unusable (ids, parents, partners, drawable order). */
export const pedigreeValidateStructure = (spec: PedigreeSpec): void => {
  const fail = (msg: string): never => {
    throw new Error(`Stammbaum: ${msg}`)
  }
  const ps = spec.persons
  if (ps.length < 2 || ps.length > PEDIGREE_MAX_PERSONS) fail(`2 bis ${PEDIGREE_MAX_PERSONS} Personen`)
  const byId = new Map<string, PedigreePerson>()
  for (const p of ps) {
    if (!pedigreeParseId(p.id)) fail(`Id "${p.id}" ist ungültig (Form "II-3", Generation I bis VIII, Nummer 1 bis 99)`)
    if (byId.has(p.id)) fail(`Id "${p.id}" kommt doppelt vor`)
    if (p.sex !== 'm' && p.sex !== 'f') fail(`${p.id}: Geschlecht m oder f`)
    if (p.heterozygous && p.homozygous) fail(`${p.id}: nicht zugleich heterozygot und homozygot`)
    byId.set(p.id, p)
  }
  const gens = new Map<number, number[]>()
  for (const p of ps) {
    const { gen, num } = pedigreeParseId(p.id)!
    gens.set(gen, [...(gens.get(gen) ?? []), num])
  }
  const genList = [...gens.keys()].sort((a, b) => a - b)
  genList.forEach((g, i) => {
    if (g !== i) fail(`Generation ${pedigreeRoman(i)} fehlt (Generationen ohne Lücke ab I)`)
    const nums = [...gens.get(g)!].sort((a, b) => a - b)
    nums.forEach((n, k) => {
      if (n !== k + 1) fail(`Generation ${pedigreeRoman(g)}: Nummern müssen 1 bis ${nums.length} ohne Lücke sein`)
    })
  })
  const gen = (id: string) => pedigreeParseId(id)!.gen
  const num = (id: string) => pedigreeParseId(id)!.num
  for (const p of ps) {
    if (!!p.father !== !!p.mother) fail(`${p.id}: Vater und Mutter immer zusammen angeben`)
    if (!p.father || !p.mother) continue
    const f = byId.get(p.father)
    const m = byId.get(p.mother)
    if (!f || !m) fail(`${p.id}: Eltern nicht gefunden`)
    if (f!.sex !== 'm' || m!.sex !== 'f') fail(`${p.id}: Vater muss männlich, Mutter weiblich sein`)
    if (gen(p.father) !== gen(p.id) - 1 || gen(p.mother) !== gen(p.id) - 1) fail(`${p.id}: Eltern müssen in der Generation davor stehen`)
  }
  const couples = pedigreeCouples(spec)
  const inCouple = new Map<string, string>()
  for (const c of couples) {
    for (const [a, b] of [[c.father, c.mother], [c.mother, c.father]] as const) {
      if (!byId.has(a) || !byId.has(b)) fail(`Paar ${c.father} / ${c.mother}: Person nicht gefunden`)
      if (inCouple.has(a) && inCouple.get(a) !== b) fail(`${a} ist in mehr als einem Paar (nur ein Partner je Person)`)
      inCouple.set(a, b)
    }
    if (gen(c.father) !== gen(c.mother)) fail(`Paar ${c.father} / ${c.mother}: Partner in derselben Generation`)
    if (byId.get(c.father)!.sex === byId.get(c.mother)!.sex) fail(`Paar ${c.father} / ${c.mother}: Mann und Frau`)
    if (Math.abs(num(c.father) - num(c.mother)) !== 1) fail(`Paar ${c.father} / ${c.mother}: Partner brauchen aufeinanderfolgende Nummern`)
    const ns = c.children.map(num)
    if (ns.length > 0 && Math.max(...ns) - Math.min(...ns) !== ns.length - 1) fail(`Kinder von ${c.father} / ${c.mother}: Geschwister brauchen aufeinanderfolgende Nummern`)
  }
  // Sibships must keep the order of their parents (no crossing lines).
  const sibs = couples.filter((c) => c.children.length > 0)
  for (const g of genList.slice(1)) {
    const inGen = sibs.filter((c) => gen(c.children[0]!) === g).sort((a, b) => num(a.children[0]!) - num(b.children[0]!))
    for (let i = 1; i < inGen.length; i++) {
      const prev = Math.min(num(inGen[i - 1]!.father), num(inGen[i - 1]!.mother))
      const cur = Math.min(num(inGen[i]!.father), num(inGen[i]!.mother))
      if (cur < prev) fail(`Generation ${pedigreeRoman(g)}: die Geschwisterreihen müssen in der Reihenfolge ihrer Eltern stehen (sonst kreuzen sich Linien)`)
    }
  }
}

// ---- Genotypes ----

export const pedigreeGenotypes = (mode: InheritanceMode, sex: PedigreeSex): string[] =>
  mode === 'ad' || mode === 'ar' ? ['AA', 'Aa', 'aa'] : sex === 'f' ? ['XAXA', 'XAXa', 'XaXa'] : ['XAY', 'XaY']

export const pedigreeIsAffected = (mode: InheritanceMode, g: string): boolean => {
  if (mode === 'ad') return g.includes('A')
  if (mode === 'ar') return g === 'aa'
  if (mode === 'xr') return g === 'XaXa' || g === 'XaY'
  return g.includes('XA')
}

const isHet = (g: string): boolean => g === 'Aa' || g === 'XAXa'
const isHom = (g: string): boolean => g === 'AA' || g === 'aa' || g === 'XAXA' || g === 'XaXa' || g.endsWith('Y')

const alleles = (g: string): string[] => (g.startsWith('X') ? (g.endsWith('Y') ? [g.slice(0, 2), 'Y'] : [g.slice(0, 2), g.slice(2)]) : [g[0]!, g[1]!])

/** Distribution of the child's genotype (given its sex) from the parents' genotypes; probabilities add up to 1. */
export const pedigreeTransmit = (mode: InheritanceMode, father: string, mother: string, childSex: PedigreeSex): Record<string, number> => {
  const out: Record<string, number> = {}
  const add = (g: string, w: number) => {
    out[g] = (out[g] ?? 0) + w
  }
  if (mode === 'ad' || mode === 'ar') {
    for (const a of alleles(father)) for (const b of alleles(mother)) add([a, b].sort().join(''), 0.25)
    return out
  }
  const mx = alleles(mother)
  if (childSex === 'm') {
    for (const x of mx) add(`${x}Y`, 0.5)
  } else {
    const fx = alleles(father)[0]!
    for (const x of mx) add([x, fx].sort().join(''), 0.5)
  }
  return out
}

// ---- Constraint solving ----

type Domains = Map<string, string[]>

interface Problem {
  persons: PedigreePerson[]
  trios: Array<{ f: string; m: string; c: string; sex: PedigreeSex }>
  mode: InheritanceMode
}

const makeProblem = (spec: PedigreeSpec, mode: InheritanceMode): { problem: Problem; domains: Domains } => {
  const domains: Domains = new Map()
  for (const p of spec.persons) {
    domains.set(
      p.id,
      pedigreeGenotypes(mode, p.sex).filter(
        (g) => pedigreeIsAffected(mode, g) === p.affected && (!p.heterozygous || isHet(g)) && (!p.homozygous || isHom(g)),
      ),
    )
  }
  const trios = spec.persons.filter((p) => p.father && p.mother).map((p) => ({ f: p.father!, m: p.mother!, c: p.id, sex: p.sex }))
  return { problem: { persons: spec.persons, trios, mode }, domains }
}

/** Arc consistency over the (father, mother, child) constraints; false if a domain runs empty. */
const propagate = (pr: Problem, dom: Domains): boolean => {
  let changed = true
  while (changed) {
    changed = false
    for (const t of pr.trios) {
      const df = dom.get(t.f)!
      const dm = dom.get(t.m)!
      const dc = dom.get(t.c)!
      const sf = new Set<string>()
      const sm = new Set<string>()
      const sc = new Set<string>()
      for (const f of df)
        for (const m of dm)
          for (const c of Object.keys(pedigreeTransmit(pr.mode, f, m, t.sex))) {
            if (!dc.includes(c)) continue
            sf.add(f)
            sm.add(m)
            sc.add(c)
          }
      for (const [id, d, s] of [[t.f, df, sf], [t.m, dm, sm], [t.c, dc, sc]] as const) {
        const next = d.filter((g) => s.has(g))
        if (next.length !== d.length) {
          dom.set(id, next)
          changed = true
        }
        if (next.length === 0) return false
      }
    }
  }
  return [...dom.values()].every((d) => d.length > 0)
}

const copy = (d: Domains): Domains => new Map([...d].map(([k, v]) => [k, [...v]]))

const satisfiable = (pr: Problem, dom: Domains): boolean => {
  if (!propagate(pr, dom)) return false
  const open = [...dom].filter(([, v]) => v.length > 1).sort((a, b) => a[1].length - b[1].length)[0]
  if (!open) return true
  for (const g of open[1]) {
    const next = copy(dom)
    next.set(open[0], [g])
    if (satisfiable(pr, next)) return true
  }
  return false
}

/** Possible genotypes per person under `mode`, or `null` when the pedigree does not fit the mode at all. */
export const pedigreePossibleGenotypes = (spec: PedigreeSpec, mode: InheritanceMode): Record<string, string[]> | null => {
  const { problem, domains } = makeProblem(spec, mode)
  const base = copy(domains)
  if (!propagate(problem, base) || !satisfiable(problem, copy(base))) return null
  const out: Record<string, string[]> = {}
  for (const p of spec.persons) {
    out[p.id] = base.get(p.id)!.filter((g) => {
      const d = copy(base)
      d.set(p.id, [g])
      return satisfiable(problem, d)
    })
  }
  return out
}

export const pedigreeConsistentModes = (spec: PedigreeSpec, candidates: readonly InheritanceMode[] = PEDIGREE_MODES): InheritanceMode[] =>
  candidates.filter((m) => pedigreePossibleGenotypes(spec, m) !== null)

/** Short German reason why `mode` does not fit (first person whose genotypes run out), for author messages. */
export const pedigreeExplainMisfit = (spec: PedigreeSpec, mode: InheritanceMode): string => {
  const { problem, domains } = makeProblem(spec, mode)
  const empty = [...domains].find(([, v]) => v.length === 0)
  if (empty) return `${empty[0]} passt mit dem Merkmal nicht zu ${PEDIGREE_MODE_LABEL[mode]}`
  const d = copy(domains)
  if (!propagate(problem, d)) {
    const e = [...d].find(([, v]) => v.length === 0)
    return `${e ? e[0] : 'eine Person'} lässt sich bei ${PEDIGREE_MODE_LABEL[mode]} nicht mit ihren Eltern / Kindern vereinbaren`
  }
  return `die Familie lässt sich nicht widerspruchsfrei mit ${PEDIGREE_MODE_LABEL[mode]} erklären`
}

// ---- Probabilities (follow-up valueTask) ----

const ENUM_CAP = 400000

/** Visits every consistent genotype assignment with its weight (product of the transmission probabilities, founders uniform). */
const enumerate = (spec: PedigreeSpec, mode: InheritanceMode, visit: (assign: Map<string, string>, w: number) => void): void => {
  const { problem, domains } = makeProblem(spec, mode)
  const order = [...spec.persons].sort((a, b) => pedigreeParseId(a.id)!.gen - pedigreeParseId(b.id)!.gen || pedigreeParseId(a.id)!.num - pedigreeParseId(b.id)!.num)
  let nodes = 0
  const rec = (i: number, dom: Domains, assign: Map<string, string>): void => {
    if (++nodes > ENUM_CAP) throw new Error('Stammbaum zu groß für die Wahrscheinlichkeitsrechnung')
    if (i === order.length) {
      let w = 1
      for (const t of problem.trios) w *= pedigreeTransmit(mode, assign.get(t.f)!, assign.get(t.m)!, t.sex)[assign.get(t.c)!] ?? 0
      if (w > 0) visit(assign, w)
      return
    }
    const p = order[i]!
    for (const g of dom.get(p.id)!) {
      const next = copy(dom)
      next.set(p.id, [g])
      if (!propagate(problem, next)) continue
      assign.set(p.id, g)
      rec(i + 1, next, assign)
      assign.delete(p.id)
    }
  }
  const start = copy(domains)
  if (propagate(problem, start)) rec(0, start, new Map())
}

/** Probability of every genotype per person (unrelated founders are uniform over what the phenotype and flags allow). */
export const pedigreeGenotypeProbabilities = (spec: PedigreeSpec, mode: InheritanceMode): Record<string, Record<string, number>> => {
  const acc: Record<string, Record<string, number>> = {}
  let total = 0
  enumerate(spec, mode, (assign, w) => {
    total += w
    for (const [id, g] of assign) {
      acc[id] ??= {}
      acc[id]![g] = (acc[id]![g] ?? 0) + w
    }
  })
  for (const id of Object.keys(acc)) for (const g of Object.keys(acc[id]!)) acc[id]![g] = acc[id]![g]! / total
  return acc
}

/**
 * Probability that a (future) child of the couple father / mother is affected; with `sex` the child's sex is given, otherwise both sexes
 * are equally likely. The couple's genotypes are weighted by how likely they are given the pedigree.
 * Textbook assumption: an unrelated partner is only certain if the task states `homozygous` / `heterozygous`.
 */
export const pedigreeChildAffectedProbability = (spec: PedigreeSpec, mode: InheritanceMode, fatherId: string, motherId: string, sex?: PedigreeSex): number => {
  let total = 0
  let hit = 0
  const sexes: PedigreeSex[] = sex ? [sex] : ['m', 'f']
  enumerate(spec, mode, (assign, w) => {
    total += w
    let p = 0
    for (const s of sexes) {
      const dist = pedigreeTransmit(mode, assign.get(fatherId)!, assign.get(motherId)!, s)
      for (const [g, q] of Object.entries(dist)) if (pedigreeIsAffected(mode, g)) p += q / sexes.length
    }
    hit += w * p
  })
  return total === 0 ? 0 : hit / total
}

// ---- Evidence for the mode ("kann nicht ... sein") ----

/** The pedigree reduced to `ids` (relations to removed persons are dropped, a child keeps its parents only if both stay). */
export const pedigreeRestrict = (spec: PedigreeSpec, ids: readonly string[]): PedigreeSpec => {
  const keep = new Set(ids)
  return {
    persons: spec.persons
      .filter((p) => keep.has(p.id))
      .map((p) => (p.father && p.mother && keep.has(p.father) && keep.has(p.mother) ? p : { ...p, father: undefined, mother: undefined })),
    partners: (spec.partners ?? []).filter(([a, b]) => keep.has(a) && keep.has(b)),
  }
}

/** True when the marked persons alone already rule out every offered mode except `truth`. */
export const pedigreeEvidenceSufficient = (spec: PedigreeSpec, marked: readonly string[], truth: InheritanceMode, options: readonly InheritanceMode[] = PEDIGREE_MODES): boolean => {
  const ids = [...new Set(marked)].filter((id) => spec.persons.some((p) => p.id === id))
  if (ids.length === 0) return false
  const left = pedigreeConsistentModes(pedigreeRestrict(spec, ids), options)
  return left.length === 1 && left[0] === truth
}

/** One minimal (by inclusion, greedy) set of persons that is sufficient evidence. */
export const pedigreeMinimalEvidence = (spec: PedigreeSpec, truth: InheritanceMode, options: readonly InheritanceMode[] = PEDIGREE_MODES): string[] => {
  let set = spec.persons.map((p) => p.id)
  for (const id of [...set]) {
    const next = set.filter((x) => x !== id)
    if (pedigreeEvidenceSufficient(spec, next, truth, options)) set = next
  }
  return set
}

// ---- Model, check ----

export const pedigreeBuildModel = (input: PedigreeModelInput): PedigreeModel => {
  const spec: PedigreeSpec = { persons: input.persons, partners: input.partners }
  pedigreeValidateStructure(spec)
  const ids = new Set(input.persons.map((p) => p.id))
  for (const [a, b] of input.partners ?? []) if (!ids.has(a) || !ids.has(b)) throw new Error(`Stammbaum: Partner ${a} / ${b} nicht gefunden`)
  const ask = new Set(input.ask)
  if (ask.size === 0 || [...ask].some((a) => a !== 'mode' && a !== 'genotypes')) throw new Error('pedigreeTask: ask enthält "mode" und / oder "genotypes"')
  const askMode = ask.has('mode')
  const askPersons = [...new Set(input.askPersons ?? [])]
  if (ask.has('genotypes') !== askPersons.length > 0) throw new Error('pedigreeTask: "genotypes" und askPersons gehören zusammen')
  if (askPersons.some((id) => !ids.has(id))) throw new Error('pedigreeTask: askPersons enthält eine unbekannte Person')
  const reason = input.reason === true
  if (reason && !askMode) throw new Error('pedigreeTask: reason braucht ask "mode"')
  const modeOptions = input.modeOptions ?? [...PEDIGREE_MODES]
  if (!modeOptions.includes(input.inheritance) || new Set(modeOptions).size !== modeOptions.length) throw new Error('pedigreeTask: modeOptions muss den richtigen Erbgang enthalten (ohne Doppelte)')
  if (askMode && modeOptions.length < 2) throw new Error('pedigreeTask: mindestens zwei modeOptions')
  const possible = pedigreePossibleGenotypes(spec, input.inheritance)
  if (!possible) throw new Error(`pedigreeTask: der Stammbaum passt nicht zu ${PEDIGREE_MODE_LABEL[input.inheritance]}: ${pedigreeExplainMisfit(spec, input.inheritance)}`)
  if (askMode) {
    const left = pedigreeConsistentModes(spec, modeOptions)
    if (left.length !== 1) {
      throw new Error(`pedigreeTask: der Erbgang ist nicht eindeutig, es passen ${left.map((m) => PEDIGREE_MODE_LABEL[m]).join(' und ')} (Stammbaum ergänzen oder modeOptions einschränken)`)
    }
  }
  const evidence = pedigreeMinimalEvidence(spec, input.inheritance, modeOptions)
  const maxEvidence = input.maxEvidence ?? evidence.length + 2
  if (reason && maxEvidence < evidence.length) throw new Error(`pedigreeTask: maxEvidence ist zu klein (mindestens ${evidence.length} Personen nötig)`)
  return { spec, inheritance: input.inheritance, askMode, askPersons, reason, modeOptions, maxEvidence, possible, evidence }
}

export const pedigreeEmptyAnswer = (): PedigreeAnswer => ({ mode: null, marked: [], genotypes: {} })

export const pedigreeTouched = (a: PedigreeAnswer): boolean =>
  a.mode !== null || (a.marked ?? []).length > 0 || Object.values(a.genotypes ?? {}).some((g) => g.length > 0)

const sameSet = (a: readonly string[], b: readonly string[]): boolean => a.length === b.length && a.every((x) => b.includes(x))

export const pedigreeEvaluate = (m: PedigreeModel, answer: PedigreeAnswer): PedigreeEval => {
  const parts: boolean[] = []
  const genotypeOk: Record<string, boolean> = {}
  let modeOk: boolean | undefined
  let reasonOk: boolean | undefined
  if (m.askMode) {
    modeOk = answer.mode === m.inheritance
    parts.push(modeOk)
  }
  if (m.reason) {
    const marked = [...new Set(answer.marked ?? [])]
    reasonOk = marked.length <= m.maxEvidence && pedigreeEvidenceSufficient(m.spec, marked, m.inheritance, m.modeOptions)
    parts.push(reasonOk)
  }
  for (const id of m.askPersons) {
    const ok = sameSet([...new Set((answer.genotypes ?? {})[id] ?? [])], m.possible[id] ?? [])
    genotypeOk[id] = ok
    parts.push(ok)
  }
  const right = parts.filter(Boolean).length
  return { modeOk, reasonOk, genotypeOk, parts, fraction: parts.length ? right / parts.length : 0, complete: parts.length > 0 && right === parts.length }
}

/** Sample answer: true mode, a minimal evidence, every possible genotype of the asked persons. */
export const pedigreeSampleAnswer = (m: PedigreeModel): PedigreeAnswer => ({
  mode: m.askMode ? m.inheritance : null,
  marked: m.reason ? [...m.evidence] : [],
  genotypes: Object.fromEntries(m.askPersons.map((id) => [id, [...m.possible[id]!]])),
})

/** Genotype choices the learner is offered for a person under a mode. */
export const pedigreeGenotypeOptions = (mode: InheritanceMode, sex: PedigreeSex): string[] => pedigreeGenotypes(mode, sex)

/** Sets or removes one genotype in the selection of a person (canonical order, empty selections are dropped). */
export const pedigreeToggleGenotype = (a: PedigreeAnswer, id: string, genotype: string, order: readonly string[]): PedigreeAnswer => {
  const cur = a.genotypes[id] ?? []
  const next = (cur.includes(genotype) ? cur.filter((g) => g !== genotype) : [...cur, genotype]).sort((x, y) => order.indexOf(x) - order.indexOf(y))
  const genotypes = { ...a.genotypes }
  if (next.length) genotypes[id] = next
  else delete genotypes[id]
  return { ...a, genotypes }
}

export const pedigreeToggleMarked = (a: PedigreeAnswer, id: string): PedigreeAnswer => ({
  ...a,
  marked: a.marked.includes(id) ? a.marked.filter((x) => x !== id) : [...a.marked, id],
})

/** "AA oder Aa" */
export const pedigreeGenotypeText = (gs: readonly string[]): string => (gs.length ? gs.join(' oder ') : '—')

/** Short text for the exam protocol. */
export const pedigreeSummary = (a: PedigreeAnswer): string => {
  if (!pedigreeTouched(a)) return '—'
  const parts: string[] = []
  if (a.mode !== null) parts.push(`Erbgang: ${PEDIGREE_MODE_LABEL[a.mode as InheritanceMode] ?? a.mode}`)
  if (a.marked.length) parts.push(`Begründung: ${a.marked.join(', ')}`)
  const gts = Object.entries(a.genotypes).filter(([, g]) => g.length)
  if (gts.length) parts.push(`Genotypen: ${gts.map(([id, g]) => `${id} ${pedigreeGenotypeText(g)}`).join('; ')}`)
  return parts.join('; ')
}

// ---- Layout ----

export const PED_SYMBOL = 30
export const PED_HIT = 44
export const PED_X_GAP = 72
export const PED_UNIT_GAP = 36
export const PED_Y_GAP = 112
export const PED_FONT = 12
export const PED_GEN_FONT = 14
export const PED_PAD = 12
export const PED_GEN_LABEL_W = 34
/** Widest answer badge under a symbol (SVG units); longer selections are shortened to "n×". */
export const PED_BADGE_MAX = 60
export const PED_LABEL_DY = PED_SYMBOL / 2 + 17
export const PED_BADGE_DY = PED_SYMBOL / 2 + 31

export interface PedigreePos {
  x: number
  y: number
  gen: number
}
export interface PedigreeLayoutCouple extends PedigreeCouple {
  x1: number
  x2: number
  y: number
  midX: number
  barY: number
}
export interface PedigreeLayout {
  width: number
  height: number
  positions: Record<string, PedigreePos>
  couples: PedigreeLayoutCouple[]
  rows: Array<{ gen: number; roman: string; y: number }>
}

export const pedigreeTextWidth = (text: string, font: number): number => Array.from(text).length * font * 0.6

/** Rows by generation, partners next to each other, sibships centred under their parents, nothing closer than the grid gap. */
export const pedigreeLayout = (spec: PedigreeSpec): PedigreeLayout => {
  pedigreeValidateStructure(spec)
  const couples = pedigreeCouples(spec)
  const meta = new Map(spec.persons.map((p) => [p.id, pedigreeParseId(p.id)!]))
  const genCount = Math.max(...[...meta.values()].map((m) => m.gen)) + 1
  const rowIds = (g: number) =>
    spec.persons
      .filter((p) => meta.get(p.id)!.gen === g)
      .map((p) => p.id)
      .sort((a, b) => meta.get(a)!.num - meta.get(b)!.num)
  const partnerOf = new Map<string, string>()
  for (const c of couples) {
    partnerOf.set(c.father, c.mother)
    partnerOf.set(c.mother, c.father)
  }
  const sibKey = new Map(spec.persons.filter((p) => p.father && p.mother).map((p) => [p.id, `${p.father}|${p.mother}`]))
  const x = new Map<string, number>()
  const rowY = (g: number) => PED_PAD + PED_HIT / 2 + g * PED_Y_GAP
  for (let g = 0; g < genCount; g++) {
    const ids = rowIds(g)
    // Desired position per person (undefined = just after the previous one).
    const want = new Map<string, number>()
    const bySib = new Map<string, string[]>()
    for (const id of ids) {
      const k = sibKey.get(id)
      if (k) bySib.set(k, [...(bySib.get(k) ?? []), id])
    }
    for (const [k, kids] of bySib) {
      const [f, m] = k.split('|') as [string, string]
      const mid = (x.get(f)! + x.get(m)!) / 2
      kids.forEach((id, i) => want.set(id, mid + (i - (kids.length - 1) / 2) * PED_X_GAP))
    }
    for (const id of ids) {
      const partner = partnerOf.get(id)
      if (!want.has(id) && partner && want.has(partner)) want.set(id, want.get(partner)! + (meta.get(id)!.num > meta.get(partner)!.num ? PED_X_GAP : -PED_X_GAP))
    }
    let prev: string | null = null
    for (const id of ids) {
      let gap = PED_X_GAP
      if (prev) {
        const sameUnit = partnerOf.get(id) === prev || (sibKey.get(id) !== undefined && sibKey.get(id) === sibKey.get(prev))
        gap = sameUnit ? PED_X_GAP : PED_X_GAP + PED_UNIT_GAP
      }
      const min = prev ? x.get(prev)! + gap : Number.NEGATIVE_INFINITY
      x.set(id, Math.max(want.get(id) ?? (prev ? min : 0), min))
      prev = id
    }
  }
  const minX = Math.min(...x.values())
  const left = PED_PAD + PED_GEN_LABEL_W + PED_HIT / 2
  const shift = left - minX
  const positions: Record<string, PedigreePos> = {}
  for (const p of spec.persons) positions[p.id] = { x: x.get(p.id)! + shift, y: rowY(meta.get(p.id)!.gen), gen: meta.get(p.id)!.gen }
  const lcouples: PedigreeLayoutCouple[] = couples.map((c) => {
    const a = positions[c.father]!
    const b = positions[c.mother]!
    return { ...c, x1: Math.min(a.x, b.x), x2: Math.max(a.x, b.x), y: a.y, midX: (a.x + b.x) / 2, barY: a.y + PED_Y_GAP / 2 }
  })
  const maxX = Math.max(...Object.values(positions).map((p) => p.x))
  return {
    width: Math.ceil(maxX + PED_BADGE_MAX / 2 + PED_PAD),
    height: Math.ceil(rowY(genCount - 1) + PED_BADGE_DY + 6 + PED_PAD),
    positions,
    couples: lcouples,
    rows: Array.from({ length: genCount }, (_, g) => ({ gen: g, roman: pedigreeRoman(g), y: rowY(g) })),
  }
}

/** Badge text under a symbol: the selection joined by "/", or "n×" when it would be wider than `PED_BADGE_MAX`. */
export const pedigreeBadge = (selected: readonly string[]): string => {
  if (selected.length === 0) return ''
  const joined = selected.join('/')
  return pedigreeTextWidth(joined, PED_FONT) <= PED_BADGE_MAX ? joined : `${selected.length}×`
}

/** Every text of the drawing (for the "fits the viewBox" test): position, anchor and font size. */
export const pedigreeTexts = (spec: PedigreeSpec, layout: PedigreeLayout, badges: Record<string, string> = {}): Array<{ text: string; x: number; y: number; font: number; anchor: 'start' | 'middle' }> => {
  const out: Array<{ text: string; x: number; y: number; font: number; anchor: 'start' | 'middle' }> = []
  for (const r of layout.rows) out.push({ text: r.roman, x: PED_PAD, y: r.y + 5, font: PED_GEN_FONT, anchor: 'start' })
  for (const p of spec.persons) {
    const pos = layout.positions[p.id]!
    out.push({ text: p.id, x: pos.x, y: pos.y + PED_LABEL_DY, font: PED_FONT, anchor: 'middle' })
    const b = badges[p.id]
    if (b) out.push({ text: b, x: pos.x, y: pos.y + PED_BADGE_DY, font: PED_FONT, anchor: 'middle' })
  }
  return out
}

export interface PedigreeSymbolPaths {
  outline: string
  fill: string | null
}

/** Path data of a symbol: square = male, circle = female; fill 'full' = affected, 'half' = heterozygous carrier. */
export const pedigreeSymbolPaths = (sex: PedigreeSex, cx: number, cy: number, fill: 'none' | 'half' | 'full', size = PED_SYMBOL): PedigreeSymbolPaths => {
  const h = size / 2
  const outline =
    sex === 'm'
      ? `M${cx - h} ${cy - h}h${size}v${size}h${-size}Z`
      : `M${cx - h} ${cy}a${h} ${h} 0 1 0 ${size} 0a${h} ${h} 0 1 0 ${-size} 0Z`
  if (fill === 'none') return { outline, fill: null }
  if (fill === 'full') return { outline, fill: outline }
  return {
    outline,
    fill: sex === 'm' ? `M${cx - h} ${cy - h}h${h}v${size}h${-h}Z` : `M${cx} ${cy - h}A${h} ${h} 0 0 0 ${cx} ${cy + h}Z`,
  }
}

export const pedigreeFillOf = (p: PedigreePerson): 'none' | 'half' | 'full' => (p.affected ? 'full' : p.heterozygous ? 'half' : 'none')

/** Accessible description of one person ("II-3: weiblich, Merkmal, Eltern I-1 und I-2"). */
export const pedigreeDescribe = (p: PedigreePerson, trait = 'Merkmal'): string =>
  `${p.id}: ${p.sex === 'm' ? 'männlich' : 'weiblich'}, ${p.affected ? `zeigt ${trait}` : p.heterozygous ? 'gesund, heterozygot (Überträger)' : `ohne ${trait}`}${p.father && p.mother ? `, Kind von ${p.father} und ${p.mother}` : ''}`

// ---- Print ----

const esc = (s: string): string => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

export interface PedigreePrintSpec extends PedigreeSpec {
  ask: PedigreeAsk[]
  askPersons?: string[]
  modeOptions?: InheritanceMode[]
  trait?: string
}

/**
 * Empty pedigree for the worksheet: the symbols and lines (black on white, `currentColor` only) with a dashed ring around the persons
 * whose genotype is asked, followed by tick boxes for the mode and blank lines for the genotypes. Never the solution.
 */
export const pedigreePrintHtml = (spec: PedigreePrintSpec): string => {
  const layout = pedigreeLayout(spec)
  const asked = new Set(spec.askPersons ?? [])
  const out: string[] = []
  const stroke = 'fill="none" stroke="currentColor" stroke-width="1.6"'
  for (const r of layout.rows) out.push(`<text x="${PED_PAD}" y="${r.y + 5}" font-size="${PED_GEN_FONT}" fill="currentColor">${r.roman}</text>`)
  for (const c of layout.couples) {
    out.push(`<path d="M${c.x1} ${c.y}H${c.x2}" ${stroke}/>`)
    if (c.children.length) {
      const xs = c.children.map((id) => layout.positions[id]!.x)
      out.push(`<path d="M${c.midX} ${c.y}V${c.barY}H${Math.min(c.midX, ...xs)}M${c.midX} ${c.barY}H${Math.max(c.midX, ...xs)}" ${stroke}/>`)
      for (const id of c.children) out.push(`<path d="M${layout.positions[id]!.x} ${c.barY}V${layout.positions[id]!.y - PED_SYMBOL / 2}" ${stroke}/>`)
    }
  }
  for (const p of spec.persons) {
    const pos = layout.positions[p.id]!
    const sym = pedigreeSymbolPaths(p.sex, pos.x, pos.y, pedigreeFillOf(p))
    if (asked.has(p.id)) out.push(`<path d="${pedigreeSymbolPaths(p.sex, pos.x, pos.y, 'none', PED_SYMBOL + 8).outline}" ${stroke} stroke-dasharray="3 3"/>`)
    out.push(`<path d="${sym.outline}" ${stroke}/>`)
    if (sym.fill) out.push(`<path d="${sym.fill}" fill="currentColor" stroke="currentColor" stroke-width="1.6"/>`)
    out.push(`<text x="${pos.x}" y="${pos.y + PED_LABEL_DY}" text-anchor="middle" font-size="${PED_FONT}" fill="currentColor">${esc(p.id)}</text>`)
  }
  const svg = `<svg viewBox="0 0 ${layout.width} ${layout.height}" width="100%" style="max-width:${layout.width}px" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Stammbaum">${out.join('')}</svg>`
  const lines: string[] = []
  const trait = spec.trait ?? 'Merkmal'
  lines.push(`<p style="margin:4px 0">Quadrat = männlich, Kreis = weiblich, ausgefüllt = ${esc(trait)}${spec.persons.some((p) => p.heterozygous && !p.affected) ? ', halb ausgefüllt = heterozygot (Überträger)' : ''}.</p>`)
  if (spec.ask.includes('mode')) {
    const opts = (spec.modeOptions ?? PEDIGREE_MODES).map((m) => `<li style="margin:2px 0">☐ ${PEDIGREE_MODE_LABEL[m]}</li>`).join('')
    lines.push(`<p style="margin:4px 0">Erbgang (ein Kreuz):</p><ul style="list-style:none;margin:0;padding:0 0 0 8px">${opts}</ul>`)
  }
  for (const id of spec.askPersons ?? []) lines.push(`<p style="margin:6px 0">Genotyp von ${esc(id)}: ______________________</p>`)
  return `${svg}${lines.join('')}`
}

// ---- Authoring (text lines) ----

/**
 * Parses authoring lines "Id | m/w | ja/nein | Vater | Mutter | Zusatz" (affected: ja / nein; Vater / Mutter: ids or empty;
 * Zusatz: "heterozygot" or "homozygot", optional). Throws on a malformed line.
 */
export const pedigreeParsePersonLines = (text: string): PedigreePerson[] =>
  text
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
    .map((line) => {
      const [id = '', sex = '', affected = '', father = '', mother = '', extra = ''] = line.split('|').map((s) => s.trim())
      const sx = /^(m|männlich|mann)$/i.test(sex) ? 'm' : /^(w|f|weiblich|frau)$/i.test(sex) ? 'f' : null
      if (!sx) throw new Error(`Zeile "${line}": Geschlecht m oder w`)
      if (!/^(ja|nein)$/i.test(affected)) throw new Error(`Zeile "${line}": Merkmal ja oder nein`)
      if (extra && !/^(heterozygot|homozygot)$/i.test(extra)) throw new Error(`Zeile "${line}": Zusatz heterozygot oder homozygot`)
      return {
        id,
        sex: sx,
        affected: /^ja$/i.test(affected),
        ...(father ? { father } : {}),
        ...(mother ? { mother } : {}),
        ...(/^heterozygot$/i.test(extra) ? { heterozygous: true } : /^homozygot$/i.test(extra) ? { homozygous: true } : {}),
      } as PedigreePerson
    })

/** Parses authoring lines "II-3 + II-4" (childless couples). */
export const pedigreeParsePartnerLines = (text: string): Array<[string, string]> =>
  text
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
    .map((line) => {
      const parts = line.split('+').map((s) => s.trim())
      if (parts.length !== 2 || !parts[0] || !parts[1]) throw new Error(`Zeile "${line}": zwei Ids mit +`)
      return [parts[0], parts[1]] as [string, string]
    })
