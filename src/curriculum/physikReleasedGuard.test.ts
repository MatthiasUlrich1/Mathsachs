/**
 * Snapshot-Guard: Die freigegebenen Physik-Themen dürfen sich nicht unbemerkt ändern.
 * Aufgaben für feste Seeds und die zugehörigen Gliederungseinträge werden gegen
 * eingecheckte Snapshots verglichen.
 *
 * Stand 03.12.2026: Der Nutzer hat ausdrücklich verlangt, alle Physik-Neu-Themen (K6/K7) in ihre
 * Haupt-Themen zu mischen und anschließend ALLE Physik-Themen Gymnasium Sachsen (K6 bis JGS 12 GK/LK)
 * freizugeben. Der Snapshot wurde deshalb bewusst auf den neuen Stand (alle 9 Klassenstufen, 399 Themen,
 * K6/K7 als Mix aus Parent und früherer `__neu`-Bank) gehoben. Ab jetzt schützt er wieder alles Freigegebene.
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

const SEEDS = Array.from({ length: 10 }, (_, i) => i + 1)

function releasedTopics() {
  const pack = buildGymSachsenPhysikPack()
  return pack.official
    .flatMap((g) => g.areas.flatMap((a) => a.topics))
    .filter((t) => t.released === true && t.neu !== true && !t.id.includes('__neu'))
}

/**
 * Zufällige SVG-/Szenen-IDs (Math.random/Date.now in src/lib/coordinateScene.ts: `arr-xxxxxx`, `g-<zeit>-xxxxx`)
 * sind kein Aufgabeninhalt und würden den Hash je Lauf ändern; sie werden vor dem Hashen normalisiert.
 */
const normalizeRandomIds = (json: string): string =>
  json.replace(/arr-[a-z0-9]{1,8}/g, 'arr-X').replace(/g-[a-z0-9]+-[a-z0-9]{3,8}/g, 'g-X')

function sha(value: unknown): string {
  const json = normalizeRandomIds(JSON.stringify(value) ?? 'undefined')
  return createHash('sha1').update(json).digest('hex').slice(0, 12)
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

describe('Physik K6–JGS 12: freigegebene Themen bleiben unverändert', () => {
  it('hat genau 399 freigegebene Themen (alle Themen, keine Neu-Themen mehr)', () => {
    const all = buildGymSachsenPhysikPack().official.flatMap((g) => g.areas.flatMap((a) => a.topics))
    expect(all).toHaveLength(399)
    expect(releasedTopics()).toHaveLength(399)
    expect(all.filter((t) => t.neu || t.id.includes('__neu'))).toEqual([])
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

  it('Aufgaben für Seeds 1..10', async () => {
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
