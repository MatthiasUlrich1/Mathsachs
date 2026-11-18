/**
 * Snapshot-Guard: Die 63 freigegebenen Physik-Themen (K6/K7) dürfen sich nicht ändern.
 * Aufgaben für feste Seeds und die zugehörigen Gliederungseinträge werden gegen
 * eingecheckte Snapshots verglichen. Neue Inhalte gehören ausschließlich in `__neu`-Themen.
 *
 * Snapshot bewusst nur nach ausdrücklicher Freigabe durch den Nutzer neu erzeugen
 * (`npx vitest run physikReleasedGuard -u`).
 */
import { createHash } from 'node:crypto'
import { describe, expect, it } from 'vitest'
import { createRng } from '../lib/rng'
import { buildGymSachsenPhysikPack } from './physikGymPack'
import { resolvePhysikGenerate } from './physikGenerators'
import type { Task } from './types'

const SEEDS = Array.from({ length: 20 }, (_, i) => i + 1)

function releasedTopics() {
  const pack = buildGymSachsenPhysikPack()
  return pack.official
    .filter((g) => g.id === 'physik-klasse-6' || g.id === 'physik-klasse-7')
    .flatMap((g) => g.areas.flatMap((a) => a.topics))
    .filter((t) => t.released === true && t.neu !== true && !t.id.includes('__neu'))
}

function sha(value: unknown): string {
  return createHash('sha1').update(JSON.stringify(value) ?? 'undefined').digest('hex').slice(0, 12)
}

function serializeTask(task: Task) {
  const props = (task.interactive?.props ?? {}) as Record<string, unknown>
  return {
    question: task.question,
    solution: task.solution,
    answerKind: task.answerKind,
    unit: task.unit ?? null,
    kind: task.interactive?.type ?? null,
    choices: Array.isArray(props.choices) ? props.choices : null,
    dedupeKey: task.dedupeKey ?? null,
    contentIds: task.contentIds ?? null,
    // Große Felder als Hash, damit der Snapshot lesbar bleibt.
    rest: sha({
      explanation: task.explanation,
      visualContent: task.visualContent,
      solutionVisualContent: task.solutionVisualContent,
      interactive: task.interactive,
      fachwissen: task.fachwissen,
      sampleAnswer: task.sampleAnswer,
    }),
  }
}

describe('Physik K6/K7: freigegebene Themen bleiben unverändert', () => {
  it('hat genau 63 freigegebene Themen', () => {
    expect(releasedTopics()).toHaveLength(63)
  })

  it('Gliederungseinträge (id, title, released, tasksPerRound, keywords)', async () => {
    const rows = releasedTopics().map((t) => ({
      id: t.id,
      title: t.title,
      released: t.released,
      tasksPerRound: t.tasksPerRound,
      keywords: t.keywords ?? null,
    }))
    await expect(JSON.stringify(rows, null, 1)).toMatchFileSnapshot(
      './__snapshots__/physikReleasedOutline.json',
    )
  })

  it('Aufgaben für Seeds 1..20', async () => {
    const out: Record<string, unknown[]> = {}
    for (const t of releasedTopics()) {
      const generate = resolvePhysikGenerate(t.id)
      expect(generate, t.id).toBeTypeOf('function')
      out[t.id] = SEEDS.map((seed) => serializeTask(generate!(createRng(seed))))
    }
    await expect(JSON.stringify(out, null, 1)).toMatchFileSnapshot(
      './__snapshots__/physikReleasedTasks.json',
    )
  })
})
