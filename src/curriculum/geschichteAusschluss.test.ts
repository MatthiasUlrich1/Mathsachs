import { describe, expect, it } from 'vitest'
import { createRng } from '../lib/rng'
import { GESCHICHTE_HS_AUSSCHLUSS, GESCHICHTE_ST_AUSSCHLUSS, geschichteAusschluss } from './geschichteAusschluss'
import { resolveGeschichteGenerate } from './geschichteGenerators'
import { isGeschichteErgSource } from './geschichteErgaenzung'
import { GESCHICHTE_PACK_TOPIC_MAPPINGS, geschichteSourceTopicId, resolveGeschichtePackGenerate } from './geschichteLehrplanPacks'

const keysOf = (gen: NonNullable<ReturnType<typeof resolveGeschichtePackGenerate>>, seeds: number) => {
  const out = new Set<string>()
  for (let s = 1; s <= seeds; s++) {
    const t = gen(createRng(s))
    out.add(t.dedupeKey ?? t.question)
  }
  return out
}

describe('Geschichte: Ausschluss einzelner Master-Aufgaben je Pack', () => {
  it('jeder ausgeschlossene Schlüssel existiert im Master (sonst veraltet)', () => {
    const missing: string[] = []
    for (const table of [GESCHICHTE_HS_AUSSCHLUSS, GESCHICHTE_ST_AUSSCHLUSS])
      for (const [id, keys] of Object.entries(table)) {
        const pool = keysOf(resolveGeschichteGenerate(id)!, 1500)
        for (const k of keys) if (!pool.has(k)) missing.push(`${id}: ${k}`)
      }
    expect(missing).toEqual([])
  }, 120000)

  it('Pack-Themen liefern keine ausgeschlossene Aufgabe und behalten mindestens 10 verschiedene', () => {
    const bad: string[] = []
    let affected = 0
    for (const [id, m] of Object.entries(GESCHICHTE_PACK_TOPIC_MAPPINGS)) {
      const keys = m.sources.filter((s) => !isGeschichteErgSource(s)).flatMap((s) => geschichteAusschluss(id, geschichteSourceTopicId(s)))
      if (keys.length === 0) continue
      affected++
      const pool = keysOf(resolveGeschichtePackGenerate(id)!, 400)
      for (const k of keys) if (pool.has(k)) bad.push(`${id}: ${k}`)
      if (pool.size < 10) bad.push(`${id}: nur ${pool.size} Aufgaben`)
    }
    expect(affected).toBeGreaterThan(100)
    expect(bad).toEqual([])
  }, 120000)
})
