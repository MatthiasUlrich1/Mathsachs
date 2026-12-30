/** Qualitaetstest aller Themen des Geschichte-Ergaenzungspools. Je Gruppe: `npx vitest run geschichteErgQuality -t "frueh"`. */
import { describe, expect, it } from 'vitest'
import { createRng } from '../lib/rng'
import { GESCHICHTE_ERG_GROUPS, GESCHICHTE_ERG_TOPICS, isGeschichteErgSource } from './geschichteErgaenzung'
import { GESCHICHTE_PACK_TOPIC_MAPPINGS, geschichteSourceTopicId } from './geschichteLehrplanPacks'
import { geschichteNeuQualityIssues } from './geschichteNeuQualityCheck'
import { sample } from './physikQualityHelpers'

describe('Geschichte-Ergänzungspool: Inhalte', () => {
  it('65 Themen, jedes ist mindestens einem Lehrplanthema zugeordnet, keine Lücke mehr offen', () => {
    expect(GESCHICHTE_ERG_TOPICS).toHaveLength(65)
    const used = new Set(
      Object.values(GESCHICHTE_PACK_TOPIC_MAPPINGS).flatMap((m) =>
        m.sources.filter(isGeschichteErgSource).map(geschichteSourceTopicId),
      ),
    )
    expect(GESCHICHTE_ERG_TOPICS.filter((t) => !used.has(t.id)).map((t) => t.id)).toEqual([])
    expect(Object.entries(GESCHICHTE_PACK_TOPIC_MAPPINGS).filter(([, m]) => m.sources.length === 0)).toEqual([])
  })

  it('keine Aufgabe (Frage + Lösung) steht in zwei Themen', () => {
    const seen = new Map<string, string>()
    const bad: string[] = []
    for (const t of GESCHICHTE_ERG_TOPICS)
      for (const task of sample(`${t.id}#erg`, t.generate, 300)) {
        const key = `${task.question}|${task.solution}`
        const other = seen.get(key)
        if (other && other !== t.id) bad.push(`${other} / ${t.id}: ${task.question}`)
        seen.set(key, t.id)
      }
    expect([...new Set(bad)]).toEqual([])
  })
})

describe.each(GESCHICHTE_ERG_GROUPS.map((g) => [g.key, g] as const))('Geschichte-Ergänzung %s', (_key, group) => {
  it.each(group.topics.map((t) => [t.id, t] as const))('%s: Qualität, dedupeKey, Fachwissen', (_id, topic) => {
    expect(geschichteNeuQualityIssues(topic.id, topic.generate)).toEqual([])
    const prefix = `ge:erg:${topic.id.replace(/^ge-erg-/, '')}:`
    for (let seed = 1; seed <= 200; seed++) {
      const task = topic.generate(createRng(seed))
      expect(task.dedupeKey?.startsWith(prefix), task.dedupeKey).toBe(true)
      expect(task.fachwissen?.text.length ?? 0, task.dedupeKey).toBeGreaterThanOrEqual(80)
    }
  })
})
