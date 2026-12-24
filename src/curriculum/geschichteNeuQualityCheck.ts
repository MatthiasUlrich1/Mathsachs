/**
 * Qualitätsprüfung für Geschichte-Neu-Banken (`__neu`-Kopien und gefüllte leere Themen).
 * Rein funktional (kein vitest), damit Test und Negativkontrolle dieselbe Logik nutzen.
 *
 * Regeln (Plan 2026-12-22-geschichte-aufgabenpool, Abschnitte 4 und 6):
 *  - >= 13 verschiedene Identitäten über 400 Seeds, mindestens 5 Interaktionsarten
 *  - Auswahl (choicePick/multiSelect/flashcardFlip) <= 35 %, Rechenaufgaben <= 50 %, höchstens 2 Lückentexte
 *  - Runde mit 10 Aufgaben ohne Wiederholung (buildUniqueTaskRound)
 *  - dedupeKey beginnt mit `ge:` (bzw. `pair:ge:` / `cause:ge:` aus den Banken)
 *  - jede sampleAnswer besteht den eigenen check
 *  - Fachwissen: >= 2 Sätze, kein Lehrplan-Meta, keine Füll- oder fachfremden Sätze
 *  - Begriffsfragen sind ohne Fachwissen verständlich (kein „Wie heißt diese …?“ ohne Bezug)
 *  - Lückentexte bestehen gapQualityIssues
 */
import { createRng } from '../lib/rng'
import { isLehrplanMetaWissen } from './biologieBank'
import { gapQualityIssues } from './gapQuality'
import { isCalc, isGap, isMultipleChoice, keyOf } from './physikQualityHelpers'
import { buildUniqueTaskRound, taskContentIds } from './uniqueRound'
import type { Task, Topic } from './types'

/** Leere Füllsätze, die aus Geschichte entfernt wurden und nie wiederkommen dürfen. */
export const GESCHICHTE_FILLER =
  /So lassen sich Ursachen, Folgen und Deutungen einordnen|Quellen und Beispiele vertiefen das historische Urteil|Ursache und Wirkung lassen sich an historischen Beispielen prüfen|Werteziel|Bildungsauftrag|Klassenstufe-Ziel/
/** Fachfremde Sätze (Auffüller und Ersatz-Distraktor der Biologie-Banken). */
export const GESCHICHTE_FOREIGN =
  /Biologische Merkmale|am Bau und an der Lebensweise|Photosynthese|Mitochondri/

/**
 * „Wie heißt diese Glaubensgemeinschaft?“: das Fachwissen ist beim Üben eingeklappt, die Frage muss den Bezug selbst
 * nennen (vorangehender Satz oder Relativsatz). Nur Eingabefragen; bei Karten, Bildern und Quellen zeigt das Material ihn.
 */
export const isDanglingQuestion = (question: string): boolean =>
  /^(?:Wie|Unter welche[mnr]|In welche[mnr]|Welche[nrs]?) [^.!?,:]*\bdies(?:e|er|es|en|em)\b[^.!?,:]*\?/.test(question.trim())

export function geschichteSentences(text: string): string[] {
  const protectedText = text
    .replace(/\b([vn])\. Chr\./g, '$1§ Chr§')
    .replace(/\b(Jh|bzw|ca|z|u|a|d|h|St|Dr|reg|sog|Nr|Mio|Mrd)\./g, '$1§')
    .replace(/(\d)\.(?= [a-zäöü]| (?:Jahrhundert|Januar|Februar|März|April|Mai|Juni|Juli|August|September|Oktober|November|Dezember))/g, '$1§')
  return (protectedText.match(/[^.!?]+(?:[.!?]+[“"’)]*|$)/g) ?? [])
    .map((s) => s.replace(/§/g, '.').trim())
    .filter(Boolean)
}

/** Sätze, die in derselben Fachwissen-Box doppelt stehen. */
export function duplicatedSentences(text: string): string[] {
  const long = geschichteSentences(text).filter((s) => s.length > 20)
  return long.filter((s, i) => long.indexOf(s) !== i)
}

export interface GeschichteNeuQualityOptions {
  seeds: number
  minIdentities: number
  minKinds: number
  maxMcShare: number
  maxCalcShare: number
  maxGaps: number
  roundSize: number
  roundSeeds: number[]
}

export const GESCHICHTE_NEU_QUALITY_DEFAULTS: GeschichteNeuQualityOptions = {
  seeds: 400,
  minIdentities: 13,
  minKinds: 5,
  maxMcShare: 0.35,
  maxCalcShare: 0.5,
  maxGaps: 2,
  roundSize: 10,
  roundSeeds: [1, 2, 3, 4, 5, 6, 7, 8],
}

const isChoice = (t: Task): boolean => isMultipleChoice(t) || t.interactive?.type === 'flashcardFlip'

/**
 * @param generate der registrierte Generator (Geschichte spielt ihn unverändert)
 * @returns Liste der Verstöße; leer = bestanden
 */
export function geschichteNeuQualityIssues(
  id: string,
  generate: Topic['generate'],
  options: Partial<GeschichteNeuQualityOptions> = {},
): string[] {
  const o = { ...GESCHICHTE_NEU_QUALITY_DEFAULTS, ...options }
  const issues: string[] = []
  const tasks = Array.from({ length: o.seeds }, (_, i) => generate(createRng(i + 1)))
  const seen = new Set<string>()
  const unique = tasks.filter((t) => {
    const k = keyOf(t)
    if (seen.has(k)) return false
    seen.add(k)
    return true
  })

  if (unique.length < o.minIdentities) {
    issues.push(`${id}: nur ${unique.length} verschiedene Identitäten über ${o.seeds} Seeds (min ${o.minIdentities})`)
  }
  const kinds = new Set(unique.map((t) => t.interactive?.type ?? 'eingabe'))
  if (kinds.size < o.minKinds) {
    issues.push(`${id}: nur ${kinds.size} Interaktionsarten (min ${o.minKinds}): ${[...kinds].join(', ')}`)
  }

  const badKey = tasks.find((t) => !/^(?:(?:pair|cause):)?ge:/.test(t.dedupeKey?.trim() ?? ''))
  if (badKey) issues.push(`${id}: dedupeKey ohne Präfix "ge:" (${badKey.dedupeKey ?? 'fehlt'}) bei "${badKey.question}"`)

  const mc = unique.filter(isChoice).length / Math.max(1, unique.length)
  if (mc > o.maxMcShare) issues.push(`${id}: Auswahl-Anteil ${(mc * 100).toFixed(0)} % > ${o.maxMcShare * 100} %`)
  const calc = unique.filter(isCalc).length / Math.max(1, unique.length)
  if (calc > o.maxCalcShare) issues.push(`${id}: Rechen-Anteil ${(calc * 100).toFixed(0)} % > ${o.maxCalcShare * 100} %`)
  const gaps = unique.filter(isGap).length
  if (gaps > o.maxGaps) issues.push(`${id}: ${gaps} Lückentexte (max ${o.maxGaps})`)

  for (const seed of o.roundSeeds) {
    const round = buildUniqueTaskRound(generate, createRng(seed), o.roundSize)
    if (round.length !== o.roundSize) {
      issues.push(`${id}: Runde (Seed ${seed}) hat ${round.length}/${o.roundSize} Aufgaben`)
      continue
    }
    const contents = new Set<string>()
    for (const t of round) {
      for (const c of taskContentIds(t)) {
        if (contents.has(c)) issues.push(`${id}: Runde (Seed ${seed}) wiederholt Inhalt ${c}`)
        contents.add(c)
      }
    }
  }

  for (const t of unique) {
    try {
      if (!t.check(t.sampleAnswer)) issues.push(`${id}: sampleAnswer besteht eigenen check nicht bei "${t.question}"`)
    } catch (e) {
      issues.push(`${id}: check wirft bei "${t.question}": ${String(e)}`)
    }

    const fw = t.fachwissen?.text?.trim() ?? ''
    if (!fw) issues.push(`${id}: Fachwissen fehlt bei "${t.question}"`)
    else if (geschichteSentences(fw).length < 2) issues.push(`${id}: Fachwissen < 2 Sätze bei "${t.question}"`)
    else if (isLehrplanMetaWissen(fw)) issues.push(`${id}: Fachwissen mit Lehrplan-Meta bei "${t.question}"`)
    if (duplicatedSentences(fw).length) issues.push(`${id}: doppelter Satz im Fachwissen bei "${t.question}"`)

    if (!t.interactive && isDanglingQuestion(t.question)) issues.push(`${id}: Frage ohne Bezug (nur mit Fachwissen verständlich): "${t.question}"`)

    const all = JSON.stringify([t.question, t.explanation, fw, t.solution, t.interactive])
    if (GESCHICHTE_FILLER.test(all)) issues.push(`${id}: Füllsatz bei "${t.question}"`)
    if (GESCHICHTE_FOREIGN.test(all)) issues.push(`${id}: fachfremder Satz bei "${t.question}"`)
    if (/lehrplan/i.test(`${t.question} ${t.explanation ?? ''}`)) {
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

  return issues
}
