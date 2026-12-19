/**
 * Snapshot-Guard: Die freigegebenen Biologie-Themen dürfen sich nicht unbemerkt ändern. Aufgaben für feste Seeds
 * und die Gliederungseinträge werden gegen eingecheckte Snapshots verglichen.
 *
 * Stand 17.12.2026 (Nutzer-Freigabe): Der Snapshot wurde bewusst auf ALLE Biologie-Themen K5–LK12 erweitert
 * (340 Themen). Zuvor waren 54 Themen (K5, K6 Wirbellose/Wahl) freigegeben; bei allen 54 hatte sich nur die
 * Aufgabenmischung geändert, weil jedes eine `__neu`-Bank in den Parent gemischt bekam (Gliederungseinträge
 * unverändert). Die übrigen 286 Themen sind neu im Snapshot (86 gemischte Parents, 200 gefüllte Themen).
 *
 * Snapshot nur nach ausdrücklicher Freigabe durch den Nutzer neu erzeugen
 * (`npx vitest run biologieReleasedGuard -u`).
 */
import { createHash } from 'node:crypto'
import { describe, expect, it } from 'vitest'
import { createRng } from '../lib/rng'
import { buildGymSachsenBiologiePack } from './biologieGymPack'
import { BIOLOGIE_RELEASED_IDS } from './biologieGymTopics'
import { resolveBiologieGenerate } from './biologieGenerators'
import type { Task } from './types'

const SEEDS = Array.from({ length: 10 }, (_, i) => i + 1)

function releasedTopics() {
  const pack = buildGymSachsenBiologiePack()
  return pack.official
    .flatMap((g) => g.areas.flatMap((a) => a.topics))
    .filter((t) => t.released === true && t.neu !== true && !t.id.includes('__neu'))
}

/** Zufällige SVG-/Szenen-IDs sind kein Aufgabeninhalt (siehe physikReleasedGuard). */
const normalizeRandomIds = (json: string): string =>
  json.replace(/arr-[a-z0-9]{1,8}/g, 'arr-X').replace(/g-[a-z0-9]+-[a-z0-9]{3,8}/g, 'g-X')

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

describe('Biologie: freigegebene Themen bleiben unverändert', () => {
  it('freigegebene Themen im Pack = BIOLOGIE_RELEASED_IDS, keine __neu darunter', () => {
    const ids = releasedTopics().map((t) => t.id).sort()
    expect(ids).toEqual([...BIOLOGIE_RELEASED_IDS].sort())
    expect(ids.length).toBeGreaterThan(0)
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
      './__snapshots__/biologieReleasedOutline.json',
    )
  })

  it('Aufgaben für Seeds 1..10', async () => {
    const out: Record<string, unknown[]> = {}
    for (const t of releasedTopics()) {
      const generate = resolveBiologieGenerate(t.id)
      expect(generate, t.id).toBeTypeOf('function')
      out[t.id] = SEEDS.map((seed) => serializeTask(generate!(createRng(seed))))
    }
    await expect(JSON.stringify(out, null, 1)).toMatchFileSnapshot(
      './__snapshots__/biologieReleasedTasks.json',
    )
  })
})
