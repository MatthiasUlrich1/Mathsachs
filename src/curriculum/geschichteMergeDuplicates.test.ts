/** Geschichte Merge: keine Dubletten alt <-> neu (siehe geschichteMerge.test.ts). */
import { describe, expect, it } from 'vitest'
import { createRng } from '../lib/rng'
import { geschichteBlendSourcesOf, listGeschichteMergedIds } from './geschichteGenerators'
import { MERGE_POOL_SEEDS } from './geschichteMergeHelpers'
import { taskContentIds } from './uniqueRound'
import type { Task } from './types'

describe('Geschichte Merge: Dubletten alt/neu', () => {
  it('kein gemeinsamer dedupeKey / normalisierter Fragestamm', () => {
    const report: string[] = []
    for (const id of listGeschichteMergedIds()) {
      const src = geschichteBlendSourcesOf(id)!
      const idsOf = (g: (r: ReturnType<typeof createRng>) => Task) => {
        const s = new Map<string, string>()
        for (let i = 1; i <= MERGE_POOL_SEEDS; i++) {
          const task = g(createRng(i))
          for (const c of taskContentIds(task)) {
            // Generische Mehrfachauswahl-Fragen („Welche Aussagen zu … stimmen?“) mit je anderen Aussagen
            // in alt und neu sind keine Dubletten; die Runde blockt denselben Stamm ohnehin.
            if (/^stem:welche aussagen/.test(c)) continue
            if (/^(stem|dedupe):/.test(c)) s.set(c, `${task.question} → ${task.solution}`)
          }
        }
        return s
      }
      const a = idsOf(src.old)
      const b = idsOf(src.neu)
      for (const [key, question] of a) {
        const other = b.get(key)
        if (other) report.push(`${id}: ALT „${question}“ / NEU „${other}“`)
      }
    }
    expect(report).toEqual([])
  }, 600000)
})
