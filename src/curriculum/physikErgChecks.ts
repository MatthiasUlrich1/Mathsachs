/**
 * Gemeinsame Pruefungen fuer Ergaenzungspool-Gruppen (echte Registry und Test-Fixtures).
 * Nur von Tests importiert.
 */
import { describe, expect, it } from 'vitest'
import { createRng } from '../lib/rng'
import type { PhysikErgTopic } from './physikErgaenzung'
import { isCalc, isMultipleChoice, sample, uniqueTasks } from './physikQualityHelpers'
import { buildUniqueTaskRound, taskContentIds } from './uniqueRound'

const MIN_IDENTITIES = 13
const IDENTITY_SEEDS = 400
const ROUND_SEEDS = Array.from({ length: 20 }, (_, i) => i + 1)
const MAX_MC_SHARE = 0.35
const MAX_CALC_SHARE = 0.5

export function describeErgTopicQuality(topics: readonly PhysikErgTopic[]): void {
  describe.each(topics.map((t) => [t.id, t] as const))('Physik-Ergaenzung Qualitaet %s', (id, topic) => {
  it(`mindestens ${MIN_IDENTITIES} verschiedene Identitaeten ueber ${IDENTITY_SEEDS} Seeds`, () => {
    const unique = uniqueTasks(sample(id, topic.generate, IDENTITY_SEEDS))
    expect(unique.length).toBeGreaterThanOrEqual(MIN_IDENTITIES)
  })

  it('jede Aufgabe hat einen dedupeKey mit Praefix ph:erg:', () => {
    for (const t of sample(id, topic.generate, IDENTITY_SEEDS))
      expect(t.dedupeKey?.trim().startsWith('ph:erg:'), `${id}: dedupeKey ${t.dedupeKey}`).toBe(true)
  })

  it('Runde mit 10 Aufgaben ohne doppelte Identitaet (20 Seeds)', () => {
    for (const seed of ROUND_SEEDS) {
      const round = buildUniqueTaskRound(topic.generate, createRng(seed), 10)
      expect(round.length, `seed ${seed}`).toBe(10)
      const ids = round.flatMap((t) => taskContentIds(t))
      expect(new Set(ids).size, `seed ${seed}: Dublette`).toBe(ids.length)
    }
  })

  it(`Multiple-Choice-Anteil <= ${MAX_MC_SHARE * 100} %, Rechenanteil <= ${MAX_CALC_SHARE * 100} %`, () => {
    const unique = uniqueTasks(sample(id, topic.generate, IDENTITY_SEEDS))
    const mc = unique.filter(isMultipleChoice).length / unique.length
    const calc = unique.filter(isCalc).length / unique.length
    expect(mc, `${id}: MC ${mc.toFixed(2)}`).toBeLessThanOrEqual(MAX_MC_SHARE)
    expect(calc, `${id}: Rechnen ${calc.toFixed(2)}`).toBeLessThanOrEqual(MAX_CALC_SHARE)
  })
  })
}
