/** Gemeinsame Helfer der geschichteMerge*-Tests (rein funktional, kein vitest). */
import { geschichteBlendSourcesOf, resolveGeschichteGenerate } from './geschichteGenerators'
import { createRng } from '../lib/rng'
import { buildUniqueTaskRound, taskContentIds } from './uniqueRound'
import type { Task } from './types'

export const MERGE_SEEDS = Array.from({ length: 30 }, (_, i) => i + 1)
export const MERGE_POOL_SEEDS = 800

export const mergeTaskKey = (t: Task): string => {
  const d = t.dedupeKey?.trim()
  return d ? `d:${d}` : `f:${taskContentIds(t).join('|')}`
}

export function mergePoolKeys(gen: (rng: ReturnType<typeof createRng>) => Task): Set<string> {
  const s = new Set<string>()
  for (let i = 1; i <= MERGE_POOL_SEEDS; i++) s.add(mergeTaskKey(gen(createRng(i))))
  return s
}

const MIN_SHARE = 0.25

/** Themen, bei denen alt oder neu im Schnitt unter 25 % einer 10er-Runde liegt (Grenze: Pool/10 bei sehr kleinem Pool). */
export function mergeShareFailures(ids: readonly string[]): string[] {
  const failures: string[] = []
  for (const id of ids) {
    const src = geschichteBlendSourcesOf(id)!
    const oldKeys = mergePoolKeys(src.old)
    const neuKeys = mergePoolKeys(src.neu)
    const gen = resolveGeschichteGenerate(id)!
    let nOld = 0
    let nNeu = 0
    let total = 0
    for (const seed of MERGE_SEEDS) {
      for (const t of buildUniqueTaskRound(gen, createRng(seed), 10)) {
        total++
        const k = mergeTaskKey(t)
        if (oldKeys.has(k)) nOld++
        else if (neuKeys.has(k)) nNeu++
      }
    }
    // Ein Pool mit nur n Aufgaben kann höchstens n/10 einer Runde stellen.
    const minOld = Math.min(MIN_SHARE, oldKeys.size / 10) - 0.005
    const minNeu = Math.min(MIN_SHARE, neuKeys.size / 10) - 0.005
    const shareOld = nOld / total
    const shareNeu = nNeu / total
    if (shareOld < minOld || shareNeu < minNeu) {
      failures.push(`${id}: alt ${shareOld.toFixed(2)} / neu ${shareNeu.toFixed(2)} (Pool ${oldKeys.size}:${neuKeys.size})`)
    }
  }
  return failures
}
