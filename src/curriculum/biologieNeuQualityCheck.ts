/**
 * Qualitätsprüfung für Biologie-Neu-Banken (`__neu`-Kopien und gefüllte leere Themen).
 * Rein funktional (kein vitest), damit Test und Negativkontrolle dieselbe Logik nutzen.
 *
 * Regeln (Auftrag Biologie-Ausbau, CLAUDE.md Regel 0c):
 *  - >= 13 verschiedene Identitäten über 400 Seeds
 *  - Multiple Choice (choicePick/multiSelect) <= 35 %, Rechenaufgaben <= 50 %
 *  - Runde mit 10 Aufgaben ohne Wiederholung (buildUniqueTaskRound)
 *  - dedupeKey beginnt mit `bio:`
 *  - jede sampleAnswer besteht den eigenen check
 *  - Fachwissen (am ROHEN Generator, vor dem Auffüllen durch withRichFachwissen): >= 2 Sätze, kein Lehrplan-Meta
 *  - Lückentexte bestehen gapQualityIssues
 */
import { createRng } from '../lib/rng'
import { isLehrplanMetaWissen } from './biologieBank'
import { gapQualityIssues } from './gapQuality'
import { isCalc, isGap, isMultipleChoice, keyOf } from './physikQualityHelpers'
import { buildUniqueTaskRound, taskContentIds } from './uniqueRound'
import type { Task, Topic } from './types'

export interface BioNeuQualityOptions {
  seeds: number
  minIdentities: number
  maxMcShare: number
  maxCalcShare: number
  roundSize: number
  roundSeeds: number[]
}

export const BIO_NEU_QUALITY_DEFAULTS: BioNeuQualityOptions = {
  seeds: 400,
  minIdentities: 13,
  maxMcShare: 0.35,
  maxCalcShare: 0.5,
  roundSize: 10,
  roundSeeds: [1, 2, 3, 4, 5, 6, 7, 8],
}

const META_WORDS = /lehrplan/i

export const sentenceCount = (text: string): number => (text.match(/[.!?](?:\s|$)/g) ?? []).length

function drawTasks(generate: Topic['generate'], seeds: number): Task[] {
  return Array.from({ length: seeds }, (_, i) => generate(createRng(i + 1)))
}

function uniqueByKey(tasks: Task[]): Task[] {
  const seen = new Set<string>()
  return tasks.filter((t) => {
    const k = keyOf(t)
    if (seen.has(k)) return false
    seen.add(k)
    return true
  })
}

/**
 * @param raw      der registrierte Generator unverändert (für Fachwissen)
 * @param resolved der Generator, den die App spielt (`resolveBiologieGenerate(id)`, mit bio:-Identität)
 * @returns Liste der Verstöße; leer = bestanden
 */
export function bioNeuQualityIssues(
  id: string,
  raw: Topic['generate'],
  resolved: Topic['generate'],
  options: Partial<BioNeuQualityOptions> = {},
): string[] {
  const o = { ...BIO_NEU_QUALITY_DEFAULTS, ...options }
  const issues: string[] = []
  const tasks = drawTasks(resolved, o.seeds)
  const unique = uniqueByKey(tasks)

  if (unique.length < o.minIdentities) {
    issues.push(`${id}: nur ${unique.length} verschiedene Identitäten über ${o.seeds} Seeds (min ${o.minIdentities})`)
  }

  const badKey = tasks.find((t) => !t.dedupeKey?.trim().startsWith('bio:'))
  if (badKey) issues.push(`${id}: dedupeKey ohne Präfix "bio:" (${badKey.dedupeKey ?? 'fehlt'}) bei "${badKey.question}"`)

  const mc = unique.filter(isMultipleChoice).length / Math.max(1, unique.length)
  if (mc > o.maxMcShare) issues.push(`${id}: MC-Anteil ${(mc * 100).toFixed(0)} % > ${o.maxMcShare * 100} %`)
  const calc = unique.filter(isCalc).length / Math.max(1, unique.length)
  if (calc > o.maxCalcShare) issues.push(`${id}: Rechen-Anteil ${(calc * 100).toFixed(0)} % > ${o.maxCalcShare * 100} %`)

  for (const seed of o.roundSeeds) {
    const round = buildUniqueTaskRound(resolved, createRng(seed), o.roundSize)
    if (round.length !== o.roundSize) {
      issues.push(`${id}: Runde (Seed ${seed}) hat ${round.length}/${o.roundSize} Aufgaben`)
      continue
    }
    const keys = new Set<string>()
    const contents = new Set<string>()
    for (const t of round) {
      const k = keyOf(t)
      if (keys.has(k)) issues.push(`${id}: Runde (Seed ${seed}) wiederholt ${k}`)
      keys.add(k)
      for (const c of taskContentIds(t)) {
        if (contents.has(c)) issues.push(`${id}: Runde (Seed ${seed}) wiederholt Inhalt ${c}`)
        contents.add(c)
      }
    }
  }

  for (const t of unique) {
    let ok = false
    try {
      ok = t.check(t.sampleAnswer)
    } catch (e) {
      issues.push(`${id}: check wirft bei "${t.question}": ${String(e)}`)
      continue
    }
    if (!ok) issues.push(`${id}: sampleAnswer besteht eigenen check nicht bei "${t.question}"`)
    if (META_WORDS.test(t.question) || META_WORDS.test(t.explanation ?? '')) {
      issues.push(`${id}: Lehrplan-Meta-Wort in Frage/Erklärung bei "${t.question}"`)
    }
    if (isGap(t)) {
      const props = (t.interactive?.props ?? {}) as { segments?: string[] }
      const gap = (props.segments ?? []).join(' ___ ')
      const accepted = t.sampleAnswer.kind === 'clozeMulti' ? t.sampleAnswer.blanks : []
      const gi = gapQualityIssues(gap, accepted, t.question)
      if (gi.length) issues.push(`${id}: Lückentext "${t.question}": ${gi.join('; ')}`)
    }
  }

  // Fachwissen am rohen Generator: soll echt geschrieben sein, nicht von withRichFachwissen aufgefüllt.
  const rawUnique = uniqueByKey(drawTasks(raw, o.seeds))
  for (const t of rawUnique) {
    const fw = t.fachwissen?.text?.trim() ?? ''
    if (!fw) issues.push(`${id}: Fachwissen fehlt bei "${t.question}"`)
    else if (sentenceCount(fw) < 2) issues.push(`${id}: Fachwissen < 2 Sätze bei "${t.question}"`)
    else if (isLehrplanMetaWissen(fw)) issues.push(`${id}: Fachwissen mit Lehrplan-Meta bei "${t.question}"`)
  }

  return issues
}
