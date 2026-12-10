/**
 * Gemeinsame Test-Helfer fuer Physik-Qualitaetstests (Neu-Banken und Ergaenzungspool).
 */
import { createRng } from '../lib/rng'
import { normalizeTaskText, taskContentIds, taskFingerprint } from './uniqueRound'
import type { Task, Topic } from './types'

export const TF_LABELS = new Set([
  'richtig',
  'falsch',
  'wahr',
  'unwahr',
  'stimmt',
  'stimmt nicht',
  'ja',
  'nein',
])

export const pickChoices = (task: Task): string[] => {
  const raw = (task.interactive?.props as { choices?: unknown } | undefined)?.choices
  if (!Array.isArray(raw)) return []
  return raw.map((c) =>
    typeof c === 'string' ? c : String((c as { label?: string; id?: string }).label ?? (c as { id?: string }).id ?? ''),
  )
}

export const isTrueFalse = (task: Task): boolean => {
  if (task.interactive?.type !== 'choicePick') return false
  const choices = pickChoices(task).map((c) => c.trim().toLowerCase())
  return choices.length > 0 && choices.every((c) => TF_LABELS.has(c))
}

export const isGap = (task: Task): boolean => task.interactive?.type === 'clozeMulti'

export const keyOf = (task: Task): string => {
  const dk = task.dedupeKey?.trim()
  if (dk) return `dedupe:${dk}`
  const ids = (task.contentIds ?? []).map((c) => c.trim()).filter(Boolean)
  if (ids.length) return `content:${ids.sort().join('+')}`
  return taskFingerprint(task)
}

const sampleCache = new Map<string, Task[]>()
export function sample(id: string, generate: Topic['generate'], seeds: number): Task[] {
  const cacheKey = `${id}:${seeds}`
  let out = sampleCache.get(cacheKey)
  if (!out) {
    out = Array.from({ length: seeds }, (_, i) => generate(createRng(i + 1)))
    sampleCache.set(cacheKey, out)
  }
  return out
}

export function uniqueTasks(tasks: Task[]): Task[] {
  const seen = new Set<string>()
  const out: Task[] = []
  for (const t of tasks) {
    const k = keyOf(t)
    if (seen.has(k)) continue
    seen.add(k)
    out.push(t)
  }
  return out
}

/** dedupeKeys/contentIds + normalisierte Fragen einer Aufgabenmenge. */
export function identitySet(tasks: Task[]): Set<string> {
  const s = new Set<string>()
  for (const t of tasks) {
    for (const id of taskContentIds(t)) {
      if (id.startsWith('dedupe:') || id.startsWith('content:')) s.add(id)
    }
    const q = normalizeTaskText(t.question ?? '')
    if (q) s.add(`q:${q}`)
  }
  return s
}

/** Multiple Choice: Einzel- oder Mehrfachauswahl. */
export const isMultipleChoice = (task: Task): boolean =>
  task.interactive?.type === 'choicePick' || task.interactive?.type === 'multiSelect'

/** Rechenaufgabe: numerische Eingabe (ganz/dezimal/Bruch) ohne Auswahl-Interaktion. */
export const isCalc = (task: Task): boolean =>
  !isMultipleChoice(task) && (task.answerKind === 'integer' || task.answerKind === 'decimal' || task.answerKind === 'fraction')
