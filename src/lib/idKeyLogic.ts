/**
 * Pure logic for the dichotomous identification key widget (IdKey).
 *
 * Model:
 * - A key is a list of couplets (Schlüsselnummern). Couplet `3` has two leads `3a` / `3b`. A lead either continues at another
 *   couplet (`goto`, "→ weiter bei 5") or ends at a taxon (`taxon`, "→ Stiel-Eiche"). The first couplet is the root. The key must
 *   be a proper tree: every other couplet is reached by exactly one lead, no cycles, nothing unreachable, every taxon ends exactly one lead.
 * - Every couplet tests one `feature` (e.g. "Blattrand"); each of its two leads carries the `value` (e.g. "gelappt") that makes the lead apply.
 *   A specimen is a set of traits `{ feature: value }`. It determines exactly one path when, at every couplet on the way, exactly one lead matches.
 * - Modes: 'walk' = walk the key from the root choosing a / b (recorded path), 'result' = read the whole key and pick the taxon,
 *   'build' = place the described organisms into the end slots of the key.
 * - Learner input: `{ path, taxon, slots }`; all empty = untouched (never an answer).
 */

export type IdkSide = 'a' | 'b'
export type IdkMode = 'walk' | 'result' | 'build'

export const IDK_SIDES: readonly IdkSide[] = ['a', 'b']
export const IDK_MODES: readonly IdkMode[] = ['walk', 'result', 'build']
export const IDK_MAX_COUPLETS = 12
export const IDK_MAX_DEPTH = 8
export const IDK_MAX_BUILD_LEAVES = 8
export const IDK_MAX_TEXT = 140
export const IDK_MAX_VALUE = 24
export const IDK_MAX_LABEL = 28
export const IDK_MAX_DESCRIPTION = 420

export interface IdkLead {
  /** Statement the learner reads ("Blattrand gelappt oder gebuchtet"). */
  text: string
  /** Short tag of the trait that makes the lead apply ("gelappt"). Differs between the two leads of a couplet. */
  value: string
  /** Continue at this couplet id … */
  goto?: string
  /** … or end at this taxon id (exactly one of the two). */
  taxon?: string
}
export interface IdkCouplet {
  id: string
  feature: string
  a: IdkLead
  b: IdkLead
}
export interface IdkTaxonInput {
  id: string
  label: string
  /** Text about the organism (specimen text in walk/result, organism card in build). Must not contain the name when it is the specimen. */
  description?: string
  /** `{ feature: value }`; needed for the specimen (walk, result) and for every organism (build). */
  traits?: Record<string, string>
}
export interface IdkTaxon {
  id: string
  label: string
  description?: string
  traits?: Record<string, string>
}

export interface IdkBuildInput {
  mode?: IdkMode
  couplets: IdkCoupletInput[]
  taxa: IdkTaxonInput[]
  /** Taxon id of the specimen (walk, result). */
  specimen?: string
  /** Optional picture of the specimen, only from /anatomy/ (already in public/anatomy). */
  imageSrc?: string
  imageAlt?: string
  imageCredit?: string
}
export interface IdkCoupletInput {
  id: string
  feature: string
  a: IdkLead
  b: IdkLead
}

/** Validated description of a task (also the evaluation spec). */
export interface IdkSpec {
  mode: IdkMode
  couplets: IdkCouplet[]
  taxa: IdkTaxon[]
  specimen: string | null
  /** Correct decisions of the specimen (walk, result); empty in build. */
  solutionPath: IdkSide[]
  solutionTaxon: string | null
  /** All end slots (`<couplet><side>`) in key order. */
  slots: string[]
  /** Build: slot -> taxon id. */
  slotSolution: Record<string, string>
  imageSrc?: string
  imageAlt?: string
  imageCredit?: string
}

export interface IdkInput {
  path: IdkSide[]
  taxon: string | null
  slots: Record<string, string>
}

/** What the component needs to show a key (no solution). */
export interface IdkKeyCtx {
  couplets: IdkCouplet[]
  taxa: Array<{ id: string; label: string; description?: string }>
}

export const idkEmptyInput = (): IdkInput => ({ path: [], taxon: null, slots: {} })
export const idkTouched = (input: { path?: readonly unknown[]; taxon?: unknown; slots?: Record<string, unknown> }): boolean =>
  (input.path?.length ?? 0) > 0 || (typeof input.taxon === 'string' && input.taxon !== '') || Object.keys(input.slots ?? {}).length > 0

export const idkSlotKey = (coupletId: string, side: IdkSide): string => `${coupletId}${side}`
export const idkSlotLabel = (slot: string): string => slot

const norm = (s: string): string => s.trim().toLowerCase().replace(/\s+/g, ' ')
const esc = (s: string): string => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const lead = (c: IdkCouplet, side: IdkSide): IdkLead => c[side]
const other = (side: IdkSide): IdkSide => (side === 'a' ? 'b' : 'a')

export const idkCouplet = (couplets: readonly IdkCouplet[], id: string): IdkCouplet | undefined => couplets.find((c) => c.id === id)

/** Text after a lead: "→ weiter bei 3" or "→ Stiel-Eiche" (name hidden with `hideTaxa`). */
export const idkTargetText = (l: IdkLead, taxa: ReadonlyArray<{ id: string; label: string }>, hideTaxa = false): string => {
  if (l.goto !== undefined) return `weiter bei ${l.goto}`
  if (hideTaxa) return '______'
  return taxa.find((t) => t.id === l.taxon)?.label ?? String(l.taxon)
}

// ---------------------------------------------------------------------------
// Walking a key
// ---------------------------------------------------------------------------

export interface IdkStep {
  couplet: IdkCouplet
  side: IdkSide
}
export interface IdkWalk {
  steps: IdkStep[]
  /** Couplet to decide next (null when the path ended at a taxon or is invalid). */
  current: IdkCouplet | null
  /** Taxon reached (null while unfinished). */
  taxon: string | null
}

/** Follows `path` from the root; entries after the end (or at an unknown couplet) are ignored. */
export const idkWalk = (couplets: readonly IdkCouplet[], path: readonly IdkSide[]): IdkWalk => {
  const steps: IdkStep[] = []
  let current: IdkCouplet | null = couplets[0] ?? null
  let taxon: string | null = null
  for (const side of path) {
    if (!current) break
    steps.push({ couplet: current, side })
    const l = lead(current, side)
    if (l.taxon !== undefined) {
      taxon = l.taxon
      current = null
    } else {
      current = (l.goto !== undefined ? idkCouplet(couplets, l.goto) : undefined) ?? null
    }
  }
  return { steps, current, taxon }
}

export const idkPathText = (steps: ReadonlyArray<{ couplet: { id: string }; side: IdkSide }>): string => steps.map((s) => `${s.couplet.id}${s.side}`).join(' → ')

/**
 * Resolves a specimen through the key by its traits. Throws a German message when a couplet on the way has no trait, the trait
 * fits neither lead (ambiguous / undetermined), or the key is broken.
 */
export const idkResolve = (couplets: readonly IdkCouplet[], traits: Record<string, string>, who: string): { path: IdkSide[]; taxon: string } => {
  const byFeature = new Map<string, string>()
  for (const [k, v] of Object.entries(traits)) byFeature.set(norm(k), norm(v))
  const path: IdkSide[] = []
  let current: IdkCouplet | undefined = couplets[0]
  for (let guard = 0; guard <= IDK_MAX_COUPLETS + 1; guard++) {
    if (!current) break
    const have = byFeature.get(norm(current.feature))
    if (have === undefined) throw new Error(`${who}: Merkmal „${current.feature}“ fehlt, aber Schlüsselnummer ${current.id} braucht es`)
    const hits = IDK_SIDES.filter((s) => norm(lead(current!, s).value) === have)
    if (hits.length !== 1) {
      throw new Error(`${who}: Merkmal „${current.feature}“ = „${traits[Object.keys(traits).find((k) => norm(k) === norm(current!.feature))!]}“ passt bei Schlüsselnummer ${current.id} zu ${hits.length === 0 ? 'keiner Aussage' : 'beiden Aussagen'}`)
    }
    const side = hits[0]!
    path.push(side)
    const l = lead(current, side)
    if (l.taxon !== undefined) return { path, taxon: l.taxon }
    current = idkCouplet(couplets, l.goto ?? '')
  }
  throw new Error(`${who}: Der Weg endet nicht an einer Art`)
}

// ---------------------------------------------------------------------------
// Spec
// ---------------------------------------------------------------------------

/** Builds and validates the spec of a task. Throws a German message on an unusable input. */
export const idkBuildSpec = (input: IdkBuildInput): IdkSpec => {
  const mode: IdkMode = input.mode ?? 'walk'
  if (!IDK_MODES.includes(mode)) throw new Error(`Unbekannter Modus „${String(mode)}“ (walk, result oder build)`)
  const couplets = input.couplets.map((c) => ({
    id: String(c.id).trim(),
    feature: String(c.feature ?? '').trim(),
    a: { ...c.a, text: String(c.a?.text ?? '').trim(), value: String(c.a?.value ?? '').trim() },
    b: { ...c.b, text: String(c.b?.text ?? '').trim(), value: String(c.b?.value ?? '').trim() },
  }))
  if (couplets.length < 2 || couplets.length > IDK_MAX_COUPLETS) throw new Error(`Ein Schlüssel hat 2 bis ${IDK_MAX_COUPLETS} Schlüsselnummern`)
  const ids = new Set<string>()
  for (const c of couplets) {
    if (!/^[1-9][0-9]?$/.test(c.id)) throw new Error(`Schlüsselnummer „${c.id}“ muss eine Zahl von 1 bis 99 sein`)
    if (ids.has(c.id)) throw new Error(`Schlüsselnummer ${c.id} doppelt`)
    ids.add(c.id)
    if (c.feature === '' || c.feature.length > 24) throw new Error(`Schlüsselnummer ${c.id}: Merkmal 1 bis 24 Zeichen`)
    for (const s of IDK_SIDES) {
      const l = c[s]
      if (l.text === '' || l.text.length > IDK_MAX_TEXT) throw new Error(`${c.id}${s}: Text 1 bis ${IDK_MAX_TEXT} Zeichen`)
      if (l.value === '' || l.value.length > IDK_MAX_VALUE) throw new Error(`${c.id}${s}: Wert 1 bis ${IDK_MAX_VALUE} Zeichen`)
      if ((l.goto === undefined) === (l.taxon === undefined)) throw new Error(`${c.id}${s}: genau eines von „weiter bei“ und „Art“ angeben`)
    }
    if (norm(c.a.value) === norm(c.b.value)) throw new Error(`Schlüsselnummer ${c.id}: beide Aussagen haben den Wert „${c.a.value}“`)
  }
  const taxa: IdkTaxon[] = input.taxa.map((t) => ({
    id: String(t.id).trim(),
    label: String(t.label ?? '').trim(),
    ...(t.description?.trim() ? { description: t.description.trim() } : {}),
    ...(t.traits ? { traits: { ...t.traits } } : {}),
  }))
  const taxonIds = new Set<string>()
  const labels = new Set<string>()
  for (const t of taxa) {
    if (!/^[A-Za-z0-9_-]+$/.test(t.id)) throw new Error(`Ungültige Kennung „${t.id}“`)
    if (taxonIds.has(t.id)) throw new Error(`Art-Kennung „${t.id}“ doppelt`)
    taxonIds.add(t.id)
    if (t.label === '' || t.label.length > IDK_MAX_LABEL) throw new Error(`Name „${t.label}“ muss 1 bis ${IDK_MAX_LABEL} Zeichen haben`)
    if (labels.has(norm(t.label))) throw new Error(`Name „${t.label}“ doppelt`)
    labels.add(norm(t.label))
    if (t.description && t.description.length > IDK_MAX_DESCRIPTION) throw new Error(`Beschreibung von „${t.label}“ zu lang (höchstens ${IDK_MAX_DESCRIPTION} Zeichen)`)
  }

  // Tree: every couplet except the root reached exactly once, every taxon exactly once, nothing unreachable.
  const reachedCouplet = new Map<string, number>()
  const reachedTaxon = new Map<string, number>()
  for (const c of couplets) {
    for (const s of IDK_SIDES) {
      const l = c[s]
      if (l.goto !== undefined) {
        if (!ids.has(l.goto)) throw new Error(`${c.id}${s}: weiter bei unbekannter Schlüsselnummer ${l.goto}`)
        if (l.goto === c.id) throw new Error(`${c.id}${s}: verweist auf die eigene Schlüsselnummer`)
        if (l.goto === couplets[0]!.id) throw new Error(`${c.id}${s}: verweist zurück auf die erste Schlüsselnummer (Kreis)`)
        reachedCouplet.set(l.goto, (reachedCouplet.get(l.goto) ?? 0) + 1)
      } else {
        if (!taxonIds.has(l.taxon!)) throw new Error(`${c.id}${s}: unbekannte Art „${l.taxon}“`)
        reachedTaxon.set(l.taxon!, (reachedTaxon.get(l.taxon!) ?? 0) + 1)
      }
    }
  }
  for (const [id, n] of reachedCouplet) if (n > 1) throw new Error(`Schlüsselnummer ${id} wird ${n}-mal angesteuert (kein Baum)`)
  for (const [id, n] of reachedTaxon) if (n > 1) throw new Error(`Art „${taxa.find((t) => t.id === id)!.label}“ steht an ${n} Enden (kein Baum)`)
  const seen = new Set<string>()
  const visit = (id: string, depth: number) => {
    if (seen.has(id)) throw new Error(`Kreis im Schlüssel bei Schlüsselnummer ${id}`)
    if (depth > IDK_MAX_DEPTH) throw new Error(`Der Schlüssel ist tiefer als ${IDK_MAX_DEPTH} Schritte`)
    seen.add(id)
    const c = idkCouplet(couplets, id)!
    for (const s of IDK_SIDES) if (c[s].goto !== undefined) visit(c[s].goto!, depth + 1)
  }
  visit(couplets[0]!.id, 1)
  for (const c of couplets) if (!seen.has(c.id)) throw new Error(`Schlüsselnummer ${c.id} ist unerreichbar`)
  for (const t of taxa) if (!reachedTaxon.has(t.id)) throw new Error(`Art „${t.label}“ steht an keinem Ende des Schlüssels`)

  // Trait typo guard.
  const valuesOf = new Map<string, Set<string>>()
  for (const c of couplets) {
    const set = valuesOf.get(norm(c.feature)) ?? new Set<string>()
    set.add(norm(c.a.value))
    set.add(norm(c.b.value))
    valuesOf.set(norm(c.feature), set)
  }
  const checkTraits = (t: IdkTaxon) => {
    for (const [k, v] of Object.entries(t.traits ?? {})) {
      const set = valuesOf.get(norm(k))
      if (!set) throw new Error(`„${t.label}“: Merkmal „${k}“ kommt im Schlüssel nicht vor`)
      if (!set.has(norm(v))) throw new Error(`„${t.label}“: Wert „${v}“ passt zu keiner Aussage des Merkmals „${k}“`)
    }
  }

  const spec: IdkSpec = {
    mode,
    couplets: couplets as IdkCouplet[],
    taxa,
    specimen: null,
    solutionPath: [],
    solutionTaxon: null,
    slots: couplets.flatMap((c) => IDK_SIDES.filter((s) => c[s].taxon !== undefined).map((s) => idkSlotKey(c.id, s))),
    slotSolution: {},
  }
  for (const c of couplets) for (const s of IDK_SIDES) if (c[s].taxon !== undefined) spec.slotSolution[idkSlotKey(c.id, s)] = c[s].taxon!

  if (mode === 'build') {
    if (spec.slots.length > IDK_MAX_BUILD_LEAVES) throw new Error(`Zum Einordnen höchstens ${IDK_MAX_BUILD_LEAVES} Enden`)
    if (input.specimen !== undefined) throw new Error('Beim Einordnen gibt es kein einzelnes Fundstück (specimen weglassen)')
    for (const t of taxa) {
      if (!t.traits || Object.keys(t.traits).length === 0) throw new Error(`„${t.label}“: Merkmale (traits) fehlen`)
      if (!t.description) throw new Error(`„${t.label}“: Beschreibung fehlt`)
      checkTraits(t)
      const r = idkResolve(couplets as IdkCouplet[], t.traits, `„${t.label}“`)
      if (r.taxon !== t.id) throw new Error(`„${t.label}“: Die Merkmale führen zu „${taxa.find((x) => x.id === r.taxon)!.label}“, nicht zum eigenen Ende`)
    }
  } else {
    const sp = taxa.find((t) => t.id === input.specimen)
    if (!sp) throw new Error('Fundstück (specimen) fehlt oder ist keine bekannte Art')
    if (!sp.description) throw new Error('Das Fundstück braucht eine Beschreibung')
    if (norm(sp.description).includes(norm(sp.label))) throw new Error('Die Beschreibung des Fundstücks nennt schon den Namen der Art')
    if (!sp.traits || Object.keys(sp.traits).length === 0) throw new Error('Das Fundstück braucht Merkmale (traits)')
    checkTraits(sp)
    const r = idkResolve(couplets as IdkCouplet[], sp.traits, 'Fundstück')
    if (r.taxon !== sp.id) throw new Error(`Die Merkmale des Fundstücks führen zu „${taxa.find((x) => x.id === r.taxon)!.label}“, nicht zu „${sp.label}“`)
    if (r.path.length < 2) throw new Error('Der Bestimmungsweg hat weniger als 2 Entscheidungen')
    spec.specimen = sp.id
    spec.solutionPath = r.path
    spec.solutionTaxon = sp.id
    if (mode === 'result' && taxa.length < 3) throw new Error('Zum Auswählen mindestens 3 Arten')
    if (input.imageSrc !== undefined) {
      if (!/^\/anatomy\/[A-Za-z0-9_.-]+\.(png|jpe?g|svg)$/.test(input.imageSrc)) throw new Error('Das Bild muss aus /anatomy/ stammen (vorhandene Datei)')
      if (!input.imageAlt?.trim()) throw new Error('Das Bild braucht eine Bildbeschreibung (imageAlt)')
      if (!input.imageCredit?.trim()) throw new Error('Das Bild braucht eine Quellenangabe (imageCredit)')
      spec.imageSrc = input.imageSrc
      spec.imageAlt = input.imageAlt.trim()
      spec.imageCredit = input.imageCredit.trim()
    }
  }
  if (mode === 'build' && input.imageSrc !== undefined) throw new Error('Beim Einordnen gibt es kein Bild')
  return spec
}

/** The part of the spec the screen may always show (no traits, no specimen). Build keeps the descriptions of the organisms. */
export const idkKeyCtx = (spec: IdkSpec): IdkKeyCtx => ({
  couplets: spec.couplets,
  taxa: spec.taxa.map((t) => ({
    id: t.id,
    label: t.label,
    ...(spec.mode === 'build' && t.description ? { description: t.description } : {}),
  })),
})

// ---------------------------------------------------------------------------
// Input, evaluation
// ---------------------------------------------------------------------------

/** Input reduced to what exists: path cut at the end of the key, known taxon, known slots, one slot per organism. */
export const idkCleanInput = (spec: Pick<IdkSpec, 'couplets' | 'taxa' | 'slots'>, input: Partial<IdkInput>): IdkInput => {
  const path = idkWalk(spec.couplets, (input.path ?? []).filter((s): s is IdkSide => s === 'a' || s === 'b')).steps.map((s) => s.side)
  const taxon = spec.taxa.some((t) => t.id === input.taxon) ? (input.taxon as string) : null
  const slots: Record<string, string> = {}
  const used = new Set<string>()
  for (const slot of spec.slots) {
    const t = input.slots?.[slot]
    if (typeof t === 'string' && spec.taxa.some((x) => x.id === t) && !used.has(t)) {
      slots[slot] = t
      used.add(t)
    }
  }
  return { path, taxon, slots }
}

export interface IdkEvaluation {
  ok: boolean
  fraction: number
  /** walk: one flag per correct decision; result: one flag; build: one flag per slot (key order). */
  parts: boolean[]
  /** walk: index of the first wrong decision made, else -1. */
  firstWrong: number
  /** walk: the path stopped before a taxon. */
  incomplete: boolean
  /** build: slots with a wrong or no organism. */
  slotWrong: string[]
}

export const idkEvaluate = (spec: IdkSpec, raw: Partial<IdkInput>): IdkEvaluation => {
  const input = idkCleanInput(spec, raw)
  if (spec.mode === 'result') {
    const ok = input.taxon !== null && input.taxon === spec.solutionTaxon
    return { ok, fraction: ok ? 1 : 0, parts: [ok], firstWrong: -1, incomplete: false, slotWrong: [] }
  }
  if (spec.mode === 'build') {
    const parts = spec.slots.map((s) => input.slots[s] === spec.slotSolution[s])
    const hits = parts.filter(Boolean).length
    const ok = hits === spec.slots.length
    return { ok, fraction: ok ? 1 : Math.min(0.99, hits / spec.slots.length), parts, firstWrong: -1, incomplete: false, slotWrong: spec.slots.filter((_, i) => !parts[i]) }
  }
  const walk = idkWalk(spec.couplets, input.path)
  let k = 0
  while (k < spec.solutionPath.length && walk.steps[k]?.side === spec.solutionPath[k]) k++
  const len = spec.solutionPath.length
  const ok = k === len
  return {
    ok,
    fraction: ok ? 1 : Math.min(0.99, k / len),
    parts: spec.solutionPath.map((_, i) => i < k),
    firstWrong: !ok && walk.steps.length > k ? k : -1,
    incomplete: !ok && walk.steps.length === k,
    slotWrong: [],
  }
}

/** Feedback sentences (after checking). */
export const idkFeedback = (spec: IdkSpec, raw: Partial<IdkInput>): string[] => {
  const input = idkCleanInput(spec, raw)
  const ev = idkEvaluate(spec, input)
  const label = (id: string | null) => spec.taxa.find((t) => t.id === id)?.label ?? '—'
  const out: string[] = []
  if (spec.mode === 'walk') {
    const walk = idkWalk(spec.couplets, input.path)
    if (!idkTouched(input)) out.push('Du hast den Schlüssel nicht durchlaufen.')
    if (ev.firstWrong >= 0) {
      const step = walk.steps[ev.firstWrong]!
      const right = lead(step.couplet, spec.solutionPath[ev.firstWrong]!)
      const chosen = lead(step.couplet, step.side)
      out.push(
        `Bei Schlüsselnummer ${step.couplet.id} war die Entscheidung falsch: Das Fundstück passt bei „${step.couplet.feature}“ zu „${right.value}“ (${step.couplet.id}${other(step.side)}), nicht zu „${chosen.value}“ (${step.couplet.id}${step.side}).`,
      )
      if (walk.steps.length > ev.firstWrong + 1) out.push('Alle Schritte danach liegen schon auf einem falschen Ast und zählen nicht.')
    }
    if (ev.incomplete && idkTouched(input)) {
      out.push(`Der Bestimmungsweg ist noch nicht zu Ende: Es fehlen ${spec.solutionPath.length - walk.steps.length} Entscheidung(en).`)
    }
    if (!ev.ok) {
      const right = idkWalk(spec.couplets, spec.solutionPath)
      out.push(`Richtiger Weg: ${idkPathText(right.steps)} → ${label(spec.solutionTaxon)}.`)
    }
  } else if (spec.mode === 'result') {
    if (!ev.ok) {
      out.push(input.taxon ? `„${label(input.taxon)}“ ist nicht richtig. ` : 'Du hast keine Art gewählt. ')
      const right = idkWalk(spec.couplets, spec.solutionPath)
      out[0] += `Richtig ist „${label(spec.solutionTaxon)}“ (Weg ${idkPathText(right.steps)}).`
    }
  } else {
    for (const slot of ev.slotWrong) {
      const got = input.slots[slot]
      out.push(got ? `Platz ${slot}: „${label(got)}“ gehört nicht hierher, richtig ist „${label(spec.slotSolution[slot]!)}“.` : `Platz ${slot} ist leer, richtig ist „${label(spec.slotSolution[slot]!)}“.`)
    }
  }
  return out
}

/** Short text for the exam protocol / summaries. */
export const idkSummary = (input: Partial<IdkInput>, ctx: IdkKeyCtx): string => {
  const name = (id: string | null | undefined) => ctx.taxa.find((t) => t.id === id)?.label ?? String(id)
  const path = (input.path ?? []).filter((s): s is IdkSide => s === 'a' || s === 'b')
  if (!idkTouched({ ...input, path })) return '—'
  const parts: string[] = []
  if (path.length > 0) {
    const w = idkWalk(ctx.couplets, path)
    parts.push(`Weg: ${idkPathText(w.steps)}${w.taxon ? ` (${name(w.taxon)})` : ' (nicht zu Ende)'}`)
  }
  if (input.taxon) parts.push(`Art: ${name(input.taxon)}`)
  const slots = Object.entries(input.slots ?? {})
  if (slots.length > 0) parts.push(`Plätze: ${slots.map(([s, t]) => `${s} = ${name(t)}`).join('; ')}`)
  return parts.join(' | ')
}

// ---------------------------------------------------------------------------
// Interaction state (pure; the component only forwards events)
// ---------------------------------------------------------------------------

export interface IdkStepResult {
  input: IdkInput
  message: string
}

/** Walk: decide the current couplet. Nothing happens when the path already ended. */
export const idkChoose = (ctx: Pick<IdkKeyCtx, 'couplets' | 'taxa'>, input: IdkInput, side: IdkSide): IdkStepResult => {
  const walk = idkWalk(ctx.couplets, input.path)
  if (!walk.current) return { input, message: 'Der Weg ist schon zu Ende. Gehe einen Schritt zurück, wenn du etwas ändern willst.' }
  const l = lead(walk.current, side)
  const target = l.goto !== undefined ? `weiter bei ${l.goto}` : `Ergebnis: ${idkTargetText(l, ctx.taxa)}`
  return { input: { ...input, path: [...input.path, side] }, message: `${walk.current.id}${side} gewählt, ${target}.` }
}

/** Walk: take back the last decision. */
export const idkUndo = (input: IdkInput): IdkStepResult =>
  input.path.length === 0 ? { input, message: 'Es gibt nichts zurückzunehmen.' } : { input: { ...input, path: input.path.slice(0, -1) }, message: 'Einen Schritt zurückgegangen.' }

/** Result: pick a taxon (the same again clears it). */
export const idkPickTaxon = (ctx: Pick<IdkKeyCtx, 'taxa'>, input: IdkInput, id: string): IdkStepResult => {
  const name = ctx.taxa.find((t) => t.id === id)?.label ?? id
  return input.taxon === id ? { input: { ...input, taxon: null }, message: 'Auswahl aufgehoben.' } : { input: { ...input, taxon: id }, message: `„${name}“ gewählt.` }
}

export interface IdkUi {
  /** Build: organism selected for the next slot tap. */
  selected: string | null
}
export interface IdkBuildStep extends IdkStepResult {
  ui: IdkUi
}

const placeInto = (input: IdkInput, slot: string, taxon: string): IdkInput => {
  const slots: Record<string, string> = {}
  for (const [s, t] of Object.entries(input.slots)) if (t !== taxon && s !== slot) slots[s] = t
  slots[slot] = taxon
  return { ...input, slots }
}

/** Build: tap an organism (select, deselect; a placed organism can be picked up again). */
export const idkTapOrganism = (ctx: Pick<IdkKeyCtx, 'taxa'>, ui: IdkUi, input: IdkInput, id: string): IdkBuildStep => {
  const name = ctx.taxa.find((t) => t.id === id)?.label ?? id
  if (ui.selected === id) return { ui: { selected: null }, input, message: 'Auswahl aufgehoben.' }
  return { ui: { selected: id }, input, message: `„${name}“ gewählt. Tippe jetzt auf den passenden Platz im Schlüssel.` }
}

/** Build: tap a slot (place the selected organism; without a selection a filled slot is emptied). */
export const idkTapSlot = (ctx: Pick<IdkKeyCtx, 'taxa'>, ui: IdkUi, input: IdkInput, slot: string): IdkBuildStep => {
  const name = (id: string) => ctx.taxa.find((t) => t.id === id)?.label ?? id
  if (ui.selected) {
    return { ui: { selected: null }, input: placeInto(input, slot, ui.selected), message: `„${name(ui.selected)}“ auf Platz ${slot} gelegt.` }
  }
  const have = input.slots[slot]
  if (have) {
    const slots = { ...input.slots }
    delete slots[slot]
    return { ui, input: { ...input, slots }, message: `„${name(have)}“ von Platz ${slot} genommen.` }
  }
  return { ui, input, message: 'Wähle zuerst ein Lebewesen aus der Liste.' }
}

// ---------------------------------------------------------------------------
// Print
// ---------------------------------------------------------------------------

/** Worksheet print: the key as a numbered list plus the specimen text / the organism list and a blank path line. Black and white. */
export const idkPrintHtml = (
  ctx: IdkKeyCtx,
  opts: { mode: IdkMode; specimenText?: string; imageSrc?: string; imageAlt?: string; imageCredit?: string },
): string => {
  const parts: string[] = []
  if (opts.imageSrc) {
    parts.push(
      `<figure style="margin:0 0 8px"><img src="${esc(opts.imageSrc)}" alt="${esc(opts.imageAlt ?? '')}" style="max-width:60%;height:auto"/>${opts.imageCredit ? `<figcaption style="font-size:0.8em">${esc(opts.imageCredit)}</figcaption>` : ''}</figure>`,
    )
  }
  if (opts.specimenText) parts.push(`<p><strong>Fundstück:</strong> ${esc(opts.specimenText)}</p>`)
  if (opts.mode === 'build') {
    const orgs = ctx.taxa.map((t) => `<li><strong>${esc(t.label)}</strong>${t.description ? `: ${esc(t.description)}` : ''}</li>`).join('')
    parts.push(`<p><strong>Lebewesen:</strong></p><ul style="margin:0 0 8px;padding-left:1.2em">${orgs}</ul>`)
  }
  const items = ctx.couplets
    .map((c) => {
      const line = (s: IdkSide) => `<div>${esc(c.id + s)} ${esc(lead(c, s).text)} … <em>${esc(idkTargetText(lead(c, s), ctx.taxa, opts.mode === 'build'))}</em></div>`
      return `<li style="margin-bottom:4px;list-style:none"><strong>${esc(c.id)}</strong>${line('a')}${line('b')}</li>`
    })
    .join('')
  parts.push(`<p><strong>Bestimmungsschlüssel</strong></p><ol style="margin:0 0 8px;padding-left:0">${items}</ol>`)
  return parts.join('')
}

// ---------------------------------------------------------------------------
// Authoring text formats (task authoring panel)
// ---------------------------------------------------------------------------

/**
 * One lead per line: "1a | Merkmal = Wert | Text | Ziel". Target: a number (weiter bei) or the name of a taxon.
 * Two consecutive lines (a, b) with the same number form a couplet. Taxon ids are t1, t2, ... in the order of the taxon lines.
 */
export const idkParseCoupletLines = (text: string, taxa: ReadonlyArray<{ id: string; label: string }>): IdkCoupletInput[] => {
  const map = new Map<string, Partial<Record<IdkSide, IdkLead>> & { feature?: string }>()
  const order: string[] = []
  for (const raw of text.split('\n').map((l) => l.trim()).filter(Boolean)) {
    const [head = '', fv = '', body = '', target = ''] = raw.split('|').map((s) => s.trim())
    const m = /^(\d{1,2})\s*([ab])$/i.exec(head)
    if (!m) throw new Error(`Zeile „${raw}“: beginne mit der Nummer, z. B. „1a“`)
    const eq = fv.indexOf('=')
    if (eq < 0) throw new Error(`Zeile „${head}“: Schreibe „Merkmal = Wert“`)
    const id = m[1]!
    const side = m[2]!.toLowerCase() as IdkSide
    const goto = /^\d{1,2}$/.test(target)
    const tx = goto ? undefined : taxa.find((t) => norm(t.label) === norm(target))
    if (!goto && !tx) throw new Error(`Zeile „${head}“: Ziel „${target}“ ist weder eine Nummer noch eine Art`)
    const entry = map.get(id) ?? {}
    const feature = fv.slice(0, eq).trim()
    if (entry.feature !== undefined && norm(entry.feature) !== norm(feature)) throw new Error(`Schlüsselnummer ${id}: beide Zeilen brauchen dasselbe Merkmal`)
    if (entry[side]) throw new Error(`Schlüsselnummer ${id}${side} doppelt`)
    entry.feature = feature
    entry[side] = { text: body, value: fv.slice(eq + 1).trim(), ...(goto ? { goto: target } : { taxon: tx!.id }) }
    if (!map.has(id)) order.push(id)
    map.set(id, entry)
  }
  return order.map((id) => {
    const e = map.get(id)!
    if (!e.a || !e.b) throw new Error(`Schlüsselnummer ${id}: es fehlt ${e.a ? 'b' : 'a'}`)
    return { id, feature: e.feature!, a: e.a, b: e.b }
  })
}

/** One taxon per line: "Name | Merkmal = Wert; Merkmal = Wert | Beschreibung" (the last two optional). Ids are t1, t2, ... */
export const idkParseTaxonLines = (text: string): IdkTaxonInput[] =>
  text
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
    .map((line, i) => {
      const [label = '', traitText = '', description = ''] = line.split('|').map((s) => s.trim())
      const traits: Record<string, string> = {}
      for (const pair of traitText.split(';').map((s) => s.trim()).filter(Boolean)) {
        const eq = pair.indexOf('=')
        if (eq < 0) throw new Error(`Art „${label}“: Merkmal „${pair}“ als „Merkmal = Wert“ schreiben`)
        traits[pair.slice(0, eq).trim()] = pair.slice(eq + 1).trim()
      }
      return { id: `t${i + 1}`, label, ...(description ? { description } : {}), ...(Object.keys(traits).length ? { traits } : {}) }
    })
