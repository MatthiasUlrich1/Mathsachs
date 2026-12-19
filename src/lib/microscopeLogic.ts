/**
 * Pure logic for the schematic light microscope widget (Microscope).
 *
 * Modes:
 * - 'parts': label the parts. Numbered markers on the drawing, name chips; tap a part (marker or list row) and a name, in either order.
 *   Check: every asked part carries its own name. Grade: correct parts / asked parts.
 * - 'magnify': `ask: 'choose'` = pick eyepiece and objective (revolver) so that eyepiece x objective equals the requested total
 *   magnification; `ask: 'compute'` = eyepiece and objective are shown, the learner types the total magnification.
 *   Check: product exact. Grade (choose): best matching combination (eyepiece, objective); (compute): 0 or 1.
 * - 'focus': coarse knob (0..100, steps of 5) and fine knob (-10..10, steps of 1) set the stage distance D = coarse + fine. The view is sharp
 *   when |D - focusAt| <= window(objective); the window is narrow at high magnification (4x: 8, 10x: 3, 40x: 1), so the fine knob is needed.
 *   Blur sigma = k * |D - focusAt| with k = 0.6 / window, so "sharp" = sigma <= 0.6. Check and grade: 0 or 1.
 * - The order of operating steps (lowest objective first, coarse then fine) is a chronology: use `sortChronologyTask`, not this widget.
 *
 * Learner input: `{ parts, eyepiece, objective, total, coarse, fine }`; all empty / null = untouched (never an answer).
 */
import { parseNumber } from './num'
import { MIC_PARTS, MIC_PART_IDS, MIC_SPECIMENS, micOrderedParts, micNumbers, micPart, micPartByName, type MicPartId, type MicSpecimen } from './microscopeGeometry'

export type { MicPartId, MicSpecimen } from './microscopeGeometry'
export type MicMode = 'parts' | 'magnify' | 'focus'
export type MicAsk = 'choose' | 'compute'
export const MIC_MODES: readonly MicMode[] = ['parts', 'magnify', 'focus']
export const MIC_ASKS: readonly MicAsk[] = ['choose', 'compute']

export const MIC_COARSE_MAX = 100
export const MIC_COARSE_STEP = 5
export const MIC_FINE_MIN = -10
export const MIC_FINE_MAX = 10
export const MIC_FINE_STEP = 1
/** Blur sigma (SVG units) up to which the picture counts as sharp. */
export const MIC_SHARP_SIGMA = 0.6
export const MIC_MAX_BLUR = 10
export const MIC_MAX_EXTRA_NAMES = 3
export const MIC_MIN_PARTS = 3
export const MIC_MAX_NAME = 22

export interface MicInput {
  /** Part id -> chip id placed on it. */
  parts: Record<string, string>
  eyepiece: number | null
  objective: number | null
  /** Typed total magnification (compute). */
  total: string
  /** Knob positions; `null` = never touched (the view then shows the start position 0 / 0). */
  coarse: number | null
  fine: number | null
}

export const micEmptyInput = (): MicInput => ({ parts: {}, eyepiece: null, objective: null, total: '', coarse: null, fine: null })

export const micTouched = (i: MicInput): boolean =>
  Object.keys(i.parts).length > 0 || i.eyepiece !== null || i.objective !== null || i.total.trim() !== '' || i.coarse !== null || i.fine !== null

/** Fills missing fields (an older stored value) with the neutral state. */
export const micNormalize = (v: Partial<MicInput> | null | undefined): MicInput => ({
  parts: v?.parts ?? {},
  eyepiece: v?.eyepiece ?? null,
  objective: v?.objective ?? null,
  total: v?.total ?? '',
  coarse: v?.coarse ?? null,
  fine: v?.fine ?? null,
})

export interface MicChip {
  id: string
  label: string
}

export interface MicBuildInput {
  mode?: MicMode
  /** parts: asked parts (default all ten, at least 3). */
  parts?: MicPartId[]
  /** parts: wrong names as additional chips (up to 3, e.g. "Kondensor"). */
  extraNames?: string[]
  /** magnify: 'choose' (default) or 'compute'. */
  ask?: MicAsk
  /** magnify: eyepieces to choose from (default [10], up to 3). */
  eyepieces?: number[]
  /** magnify: objectives on the revolver (default [4, 10, 40], 2..4). */
  objectives?: number[]
  /** magnify choose: requested total magnification. */
  target?: number
  /** magnify compute: the shown eyepiece; focus: caption (default 10). */
  eyepiece?: number
  /** magnify compute: the shown objective; focus: the objective in use (default 10). */
  objective?: number
  /** focus: what lies on the slide (default 'zwiebel'). */
  specimen?: MicSpecimen
  /** focus: stage distance of the sharp picture (10..100, integer). */
  focusAt?: number
}

export interface MicSpec {
  mode: MicMode
  partIds: MicPartId[]
  chips: MicChip[]
  ask: MicAsk
  eyepieces: number[]
  objectives: number[]
  target: number | null
  /** choose: every [eyepiece, objective] with the requested product. */
  combos: Array<[number, number]>
  eyepiece: number | null
  objective: number | null
  specimen: MicSpecimen
  focusAt: number
}

const isInt = (n: unknown, lo: number, hi: number): n is number => typeof n === 'number' && Number.isInteger(n) && n >= lo && n <= hi
const sortedUnique = (xs: number[]): number[] => [...new Set(xs)].sort((a, b) => a - b)

/** Half width of the sharp range of the stage distance for an objective. */
export const micWindow = (objective: number): number => Math.min(8, Math.max(1, Math.round(30 / Math.max(1, objective))))

/** Blur sigma for a stage distance offset from the sharp position. */
export const micBlurSigma = (objective: number, delta: number): number => {
  const k = MIC_SHARP_SIGMA / micWindow(objective)
  return Math.min(MIC_MAX_BLUR, k * Math.abs(delta))
}

/** Stage distance D = coarse + fine (untouched knobs count as 0). */
export const micDistance = (i: Pick<MicInput, 'coarse' | 'fine'>): number => (i.coarse ?? 0) + (i.fine ?? 0)

/** Throws a German error text when the input cannot make a good task. */
export const micBuildSpec = (input: MicBuildInput): MicSpec => {
  const mode: MicMode = input.mode ?? 'parts'
  if (!MIC_MODES.includes(mode)) throw new Error(`Unbekannter Modus „${String(mode)}“`)
  const ask: MicAsk = input.ask ?? 'choose'
  if (!MIC_ASKS.includes(ask)) throw new Error(`Unbekannte Fragart „${String(ask)}“`)
  const partIds = (input.parts ?? [...MIC_PART_IDS]) as MicPartId[]
  const eyepieces = sortedUnique(input.eyepieces ?? [10])
  const objectives = sortedUnique(input.objectives ?? [4, 10, 40])
  const specimen: MicSpecimen = input.specimen ?? 'zwiebel'
  let chips: MicChip[] = []
  let target: number | null = null
  let combos: Array<[number, number]> = []
  let eyepiece: number | null = null
  let objective: number | null = null
  let focusAt = 0

  if (mode === 'parts') {
    for (const id of partIds) if (!micPart(id)) throw new Error(`Unbekanntes Bauteil „${String(id)}“`)
    if (new Set(partIds).size !== partIds.length) throw new Error('Ein Bauteil steht doppelt in der Liste')
    if (partIds.length < MIC_MIN_PARTS) throw new Error(`Mindestens ${MIC_MIN_PARTS} Bauteile beschriften lassen`)
    const extras = (input.extraNames ?? []).map((n) => n.trim()).filter(Boolean)
    if (extras.length > MIC_MAX_EXTRA_NAMES) throw new Error(`Höchstens ${MIC_MAX_EXTRA_NAMES} zusätzliche Namen`)
    const names = micOrderedParts(partIds).map((p) => p.name)
    const lower = [...names, ...extras].map((n) => n.toLowerCase())
    if (new Set(lower).size !== lower.length) throw new Error('Ein zusätzlicher Name ist doppelt oder heißt wie ein Bauteil')
    for (const n of extras) if (n.length > MIC_MAX_NAME) throw new Error(`Name „${n}“ ist länger als ${MIC_MAX_NAME} Zeichen`)
    chips = [
      ...micOrderedParts(partIds).map((p) => ({ id: p.id as string, label: p.name })),
      ...extras.map((label, i) => ({ id: `x${i + 1}`, label })),
    ].sort((a, b) => a.label.localeCompare(b.label, 'de'))
  } else if (mode === 'magnify') {
    if (eyepieces.length < 1 || eyepieces.length > 3 || !eyepieces.every((n) => isInt(n, 2, 30))) throw new Error('Okulare: 1 bis 3 ganze Zahlen von 2 bis 30 (z. B. 10)')
    if (objectives.length < 2 || objectives.length > 4 || !objectives.every((n) => isInt(n, 2, 100))) throw new Error('Objektive: 2 bis 4 verschiedene ganze Zahlen von 2 bis 100 (z. B. 4, 10, 40)')
    if (ask === 'choose') {
      if (!isInt(input.target, 4, 3000)) throw new Error('Gesuchte Gesamtvergrößerung: ganze Zahl von 4 bis 3000')
      target = input.target
      combos = eyepieces.flatMap((e) => objectives.filter((o) => e * o === target).map((o): [number, number] => [e, o]))
      if (combos.length === 0) throw new Error(`Mit diesen Okularen und Objektiven ist ${target}-fach nicht einstellbar`)
      if (combos.length === eyepieces.length * objectives.length) throw new Error('Jede Einstellung ergibt die gesuchte Vergrößerung')
    } else {
      if (!isInt(input.eyepiece, 2, 30) || !eyepieces.includes(input.eyepiece)) throw new Error('Gezeigtes Okular muss in der Okularliste stehen')
      if (!isInt(input.objective, 2, 100) || !objectives.includes(input.objective)) throw new Error('Gezeigtes Objektiv muss in der Objektivliste stehen')
      eyepiece = input.eyepiece
      objective = input.objective
    }
  } else {
    if (!MIC_SPECIMENS.includes(specimen)) throw new Error(`Unbekanntes Präparat „${String(specimen)}“`)
    objective = input.objective ?? 10
    eyepiece = input.eyepiece ?? 10
    if (!isInt(objective, 2, 100)) throw new Error('Objektiv: ganze Zahl von 2 bis 100')
    if (!isInt(eyepiece, 2, 30)) throw new Error('Okular: ganze Zahl von 2 bis 30')
    if (!isInt(input.focusAt, 10, MIC_COARSE_MAX)) throw new Error(`Scharfe Stellung: ganze Zahl von 10 bis ${MIC_COARSE_MAX}`)
    focusAt = input.focusAt
    const w = micWindow(objective)
    // The start view (knobs at 0) must be visibly blurred, otherwise nothing has to be done.
    if (micBlurSigma(objective, focusAt) < 2) throw new Error(`Die scharfe Stellung ${focusAt} liegt zu nah am Start (0): das Startbild wäre fast scharf`)
    // At strong magnification the coarse knob alone must not hit the sharp window.
    if (w < 2.5) {
      for (let c = 0; c <= MIC_COARSE_MAX; c += MIC_COARSE_STEP) {
        if (Math.abs(c - focusAt) <= w) throw new Error(`Bei ${objective}-fach trifft schon der Grobtrieb allein (${c}): die scharfe Stellung ${focusAt} braucht den Feintrieb (nicht nahe einem Vielfachen von 5)`)
      }
    }
  }
  return { mode, partIds, chips, ask, eyepieces, objectives, target, combos, eyepiece, objective, specimen, focusAt }
}

// ---------------------------------------------------------------------------
// Evaluation
// ---------------------------------------------------------------------------

export interface MicEval {
  ok: boolean
  fraction: number
  /** One flag per asked part (parts), per chosen component (magnify choose: eyepiece?, objective) or a single flag. */
  parts: boolean[]
  /** parts: asked parts with a wrong or missing name. */
  wrong: MicPartId[]
  /** magnify compute: the typed number (`null` = not a number). */
  typed: number | null
  /** focus: signed offset D - focusAt. */
  delta: number
}

/** Typed total magnification: "400", "400x", "400-fach", "1.000", "4,0e2" is not accepted. */
export const micParseTotal = (raw: string): number | null => {
  const t = raw.trim().toLowerCase().replace(/\s*(?:[x×]|-?\s?fach|mal)\.?$/, '').trim()
  if (/^\d{1,3}(\.\d{3})+$/.test(t)) return Number(t.replace(/\./g, ''))
  return parseNumber(t)
}

/** Eyepiece after the learner's choice; a single available eyepiece counts as given. */
export const micEyepieceOf = (spec: Pick<MicSpec, 'eyepieces'>, i: Pick<MicInput, 'eyepiece'>): number | null => i.eyepiece ?? (spec.eyepieces.length === 1 ? spec.eyepieces[0]! : null)

export const micTotalOf = (spec: Pick<MicSpec, 'eyepieces'>, i: Pick<MicInput, 'eyepiece' | 'objective'>): number | null => {
  const e = micEyepieceOf(spec, i)
  return e !== null && i.objective !== null ? e * i.objective : null
}

export const micEvaluate = (spec: MicSpec, i: MicInput): MicEval => {
  const base: MicEval = { ok: false, fraction: 0, parts: [], wrong: [], typed: null, delta: 0 }
  if (spec.mode === 'parts') {
    const parts = spec.partIds.map((id) => i.parts[id] === id)
    const wrong = spec.partIds.filter((id) => i.parts[id] !== id)
    const right = parts.filter(Boolean).length
    return { ...base, ok: wrong.length === 0, fraction: right / spec.partIds.length, parts, wrong }
  }
  if (spec.mode === 'magnify') {
    if (spec.ask === 'compute') {
      const typed = micParseTotal(i.total)
      const ok = typed !== null && typed === spec.eyepiece! * spec.objective!
      return { ...base, ok, fraction: ok ? 1 : 0, parts: [ok], typed }
    }
    const e = micEyepieceOf(spec, i)
    if (e !== null && i.objective !== null && e * i.objective === spec.target) return { ...base, ok: true, fraction: 1, parts: spec.eyepieces.length > 1 ? [true, true] : [true] }
    // Partial: the best combination by matching components (a hit is the only way to full marks).
    const comps = spec.eyepieces.length > 1 ? 2 : 1
    let best = 0
    let bestParts: boolean[] = comps === 2 ? [false, false] : [false]
    for (const [ce, co] of spec.combos) {
      const flags = comps === 2 ? [e === ce, i.objective === co] : [i.objective === co]
      const n = flags.filter(Boolean).length
      if (n > best) {
        best = n
        bestParts = flags
      }
    }
    return { ...base, fraction: best / comps, parts: bestParts }
  }
  const delta = micDistance(i) - spec.focusAt
  const ok = micTouched(i) && Math.abs(delta) <= micWindow(spec.objective!)
  return { ...base, ok, fraction: ok ? 1 : 0, parts: [ok], delta }
}

const fachText = (n: number) => `${n}-fach`

/** Messages after checking (shown only when the answer was evaluated). */
export const micFeedback = (spec: MicSpec, i: MicInput): string[] => {
  const ev = micEvaluate(spec, i)
  const out: string[] = []
  if (spec.mode === 'parts') {
    const nums = micNumbers(spec.partIds)
    for (const id of ev.wrong) {
      const given = i.parts[id]
      const givenLabel = spec.chips.find((c) => c.id === given)?.label
      out.push(
        givenLabel
          ? `Nr. ${nums[id]} ist ${micPart(id)!.name}, nicht ${givenLabel}.`
          : `Nr. ${nums[id]} ist ${micPart(id)!.name} (kein Name zugeordnet).`,
      )
    }
    return out
  }
  if (spec.mode === 'magnify') {
    if (spec.ask === 'compute') {
      out.push(`Gesamtvergrößerung = Okular × Objektiv = ${spec.eyepiece} × ${spec.objective} = ${spec.eyepiece! * spec.objective!}.`)
      if (!ev.ok && ev.typed === null) out.push('Es wurde keine Zahl eingegeben.')
      return out
    }
    const total = micTotalOf(spec, i)
    const need = spec.combos.map(([e, o]) => `${e} × ${o}`).join(' oder ')
    if (!ev.ok) out.push(total === null ? `Okular und Objektiv müssen gewählt sein. Gesucht: ${fachText(spec.target!)}, zum Beispiel ${need}.` : `${micEyepieceOf(spec, i)} × ${i.objective} = ${total}, gesucht war ${fachText(spec.target!)} (${need}).`)
    else out.push(`${micEyepieceOf(spec, i)} × ${i.objective} = ${total}: das sind ${fachText(total!)}.`)
    return out
  }
  if (ev.ok) out.push('Das Bild ist scharf: erst mit dem Grobtrieb nähern, dann mit dem Feintrieb nachstellen.')
  else if (!micTouched(i)) out.push('Die Knöpfe wurden nicht bewegt.')
  else out.push(ev.delta < 0 ? 'Der Tisch stand noch zu hoch (zu nah am Objektiv): weiter absenken.' : 'Der Tisch stand schon zu tief: wieder anheben.')
  return out
}

// ---------------------------------------------------------------------------
// Parts: tap transitions
// ---------------------------------------------------------------------------

export interface MicUi {
  part: MicPartId | null
  chip: string | null
}
export const micEmptyUi = (): MicUi => ({ part: null, chip: null })

export interface MicStep {
  ui: MicUi
  input: MicInput
  message: string
}

const chipLabel = (spec: Pick<MicSpec, 'chips'>, id: string): string => spec.chips.find((c) => c.id === id)?.label ?? id

/** Puts a chip on a part; the chip leaves any other part, an earlier chip on this part returns to the list. */
export const micAssign = (input: MicInput, part: string, chip: string): MicInput => {
  const parts: Record<string, string> = {}
  for (const [p, c] of Object.entries(input.parts)) if (c !== chip && p !== part) parts[p] = c
  parts[part] = chip
  return { ...input, parts }
}

export const micTapPart = (spec: MicSpec, ui: MicUi, input: MicInput, part: MicPartId): MicStep => {
  const num = micNumbers(spec.partIds)[part]
  if (ui.chip) {
    return { ui: micEmptyUi(), input: micAssign(input, part, ui.chip), message: `„${chipLabel(spec, ui.chip)}“ steht jetzt bei Nr. ${num}.` }
  }
  if (ui.part === part) return { ui: micEmptyUi(), input, message: `Nr. ${num} abgewählt.` }
  return { ui: { part, chip: null }, input, message: `Nr. ${num} gewählt. Tippe jetzt einen Namen.` }
}

export const micTapChip = (spec: MicSpec, ui: MicUi, input: MicInput, chip: string): MicStep => {
  if (ui.part) {
    const num = micNumbers(spec.partIds)[ui.part]
    return { ui: micEmptyUi(), input: micAssign(input, ui.part, chip), message: `„${chipLabel(spec, chip)}“ steht jetzt bei Nr. ${num}.` }
  }
  if (ui.chip === chip) return { ui: micEmptyUi(), input, message: `„${chipLabel(spec, chip)}“ abgewählt.` }
  return { ui: { part: null, chip }, input, message: `„${chipLabel(spec, chip)}“ gewählt. Tippe jetzt eine Nummer.` }
}

/** Removes the name from a part. */
export const micClearPart = (input: MicInput, part: string): MicInput => {
  if (!(part in input.parts)) return input
  const parts = { ...input.parts }
  delete parts[part]
  return { ...input, parts }
}

// ---------------------------------------------------------------------------
// Magnify: eyepiece and objective
// ---------------------------------------------------------------------------

export const micPickEyepiece = (input: MicInput, e: number): MicInput => (input.eyepiece === e ? input : { ...input, eyepiece: e })
export const micPickObjective = (input: MicInput, o: number): MicInput => (input.objective === o ? input : { ...input, objective: o })

/** Turns the revolver one position (dir 1 = clockwise = next objective); from "none engaged" it starts at the first / last. */
export const micTurnRevolver = (objectives: readonly number[], input: MicInput, dir: 1 | -1): MicInput => {
  const n = objectives.length
  const at = input.objective === null ? -1 : objectives.indexOf(input.objective)
  const next = at < 0 ? (dir > 0 ? 0 : n - 1) : (at + dir + n) % n
  return { ...input, objective: objectives[next]! }
}

export const micSetTotal = (input: MicInput, total: string): MicInput => ({ ...input, total: total.slice(0, 12) })

// ---------------------------------------------------------------------------
// Focus: knobs
// ---------------------------------------------------------------------------

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v))
export const micSnapCoarse = (v: number): number => clamp(Math.round(v / MIC_COARSE_STEP) * MIC_COARSE_STEP, 0, MIC_COARSE_MAX)
export const micSnapFine = (v: number): number => clamp(Math.round(v / MIC_FINE_STEP) * MIC_FINE_STEP, MIC_FINE_MIN, MIC_FINE_MAX)

export const micSetCoarse = (input: MicInput, v: number): MicInput => ({ ...input, coarse: micSnapCoarse(v) })
export const micSetFine = (input: MicInput, v: number): MicInput => ({ ...input, fine: micSnapFine(v) })
export const micNudgeCoarse = (input: MicInput, dir: 1 | -1): MicInput => micSetCoarse(input, (input.coarse ?? 0) + dir * MIC_COARSE_STEP)
export const micNudgeFine = (input: MicInput, dir: 1 | -1): MicInput => micSetFine(input, (input.fine ?? 0) + dir * MIC_FINE_STEP)

/** Blur sigma the view shows for the current knobs (the component receives this as a function so the sharp position stays out of the props). */
export const micBlurFn = (spec: Pick<MicSpec, 'objective' | 'focusAt'>) => (coarse: number | null, fine: number | null): number =>
  micBlurSigma(spec.objective!, micDistance({ coarse, fine }) - spec.focusAt)

// ---------------------------------------------------------------------------
// Summary (exam protocol)
// ---------------------------------------------------------------------------

export interface MicSummaryCtx {
  mode?: MicMode
  ask?: MicAsk
  partIds?: readonly string[]
  chips?: ReadonlyArray<MicChip>
  eyepiece?: number | null
  objective?: number | null
  eyepieces?: readonly number[]
}

const signed = (n: number) => (n > 0 ? `+${n}` : String(n))

export const micSummary = (i: MicInput, ctx: MicSummaryCtx = {}): string => {
  if (!micTouched(i)) return '—'
  const bits: string[] = []
  if (Object.keys(i.parts).length > 0) {
    const nums = micNumbers(ctx.partIds ?? Object.keys(i.parts))
    const order = Object.entries(i.parts).sort(([a], [b]) => (nums[a] ?? 99) - (nums[b] ?? 99))
    bits.push(order.map(([p, c]) => `${nums[p] ?? p} = ${ctx.chips?.find((x) => x.id === c)?.label ?? c}`).join('; '))
  }
  if (i.eyepiece !== null || i.objective !== null) {
    bits.push([i.eyepiece !== null ? `Okular ${i.eyepiece}×` : '', i.objective !== null ? `Objektiv ${i.objective}×` : ''].filter(Boolean).join(' · '))
  }
  if (i.total.trim() !== '') bits.push(`Gesamtvergrößerung: ${i.total.trim()}`)
  if (i.coarse !== null || i.fine !== null) bits.push(`Grobtrieb ${i.coarse ?? 0} · Feintrieb ${signed(i.fine ?? 0)}`)
  return bits.join(' | ')
}

// ---------------------------------------------------------------------------
// Authoring text formats
// ---------------------------------------------------------------------------

/** "Okular, Tubus, Spiegel" -> part ids; throws for an unknown name. Empty = all parts. */
export const micParsePartNames = (text: string): MicPartId[] => {
  const names = text.split(/[,;\n]/).map((s) => s.trim()).filter(Boolean)
  if (names.length === 0) return [...MIC_PART_IDS]
  return names.map((n) => {
    const id = micPartByName(n)
    if (!id) throw new Error(`Unbekanntes Bauteil „${n}“ (erlaubt: ${MIC_PARTS.map((p) => p.name).join(', ')})`)
    return id
  })
}

/** "4, 10, 40" -> numbers (comma decimal not needed: integers only). */
export const micParseNumberList = (text: string): number[] =>
  text
    .split(/[,;\s]+/)
    .map((s) => s.trim())
    .filter(Boolean)
    .map((s) => {
      const n = parseNumber(s.replace(/[×x]$/i, ''))
      if (n === null) throw new Error(`„${s}“ ist keine Zahl`)
      return n
    })

export const micParseNameList = (text: string): string[] => text.split(/[,;\n]/).map((s) => s.trim()).filter(Boolean)

// ---------------------------------------------------------------------------
// Print
// ---------------------------------------------------------------------------

const escHtml = (s: string): string => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

export interface MicPrintCtx {
  mode: MicMode
  ask?: MicAsk
  partIds?: readonly string[]
  chips?: ReadonlyArray<MicChip>
  eyepieces?: readonly number[]
  objectives?: readonly number[]
  target?: number
  eyepiece?: number | null
  objective?: number | null
}

/** Static html for the worksheet: blank numbered drawing + name bank (parts), a table (magnify), nothing (focus). Never the solution. */
export const micPrintHtml = (ctx: MicPrintCtx, drawing: (ids: readonly string[]) => string): string => {
  if (ctx.mode === 'parts') {
    const ids = ctx.partIds ?? []
    const names = (ctx.chips ?? []).map((c) => escHtml(c.label)).join(' · ')
    const lines = ids
      .map((_, i) => `<span style="display:inline-block;min-width:46%;margin:2px 0">${i + 1} ______________________</span>`)
      .join('')
    return `${drawing(ids)}<p style="margin:6px 0"><strong>Namen:</strong> ${names}</p><div>${lines}</div>`
  }
  if (ctx.mode === 'magnify') {
    const cell = 'border:1px solid currentColor;padding:4px 10px;text-align:center'
    if (ctx.ask === 'compute') {
      return `<table style="border-collapse:collapse;margin:6px 0"><tr><th style="${cell}">Okular</th><th style="${cell}">Objektiv</th><th style="${cell}">Gesamtvergrößerung</th></tr><tr><td style="${cell}">${ctx.eyepiece}×</td><td style="${cell}">${ctx.objective}×</td><td style="${cell};min-width:7em">&nbsp;</td></tr></table>`
    }
    const e = (ctx.eyepieces ?? []).map((n) => `${n}×`).join(', ')
    const o = (ctx.objectives ?? []).map((n) => `${n}×`).join(', ')
    return `<p style="margin:6px 0">Gesucht: Gesamtvergrößerung <strong>${ctx.target}-fach</strong></p><table style="border-collapse:collapse;margin:6px 0"><tr><th style="${cell}">Okular (${escHtml(e)})</th><th style="${cell}">Objektiv (${escHtml(o)})</th><th style="${cell}">Gesamtvergrößerung</th></tr><tr><td style="${cell};min-width:5em">&nbsp;</td><td style="${cell};min-width:5em">&nbsp;</td><td style="${cell};min-width:7em">&nbsp;</td></tr></table>`
  }
  return ''
}
