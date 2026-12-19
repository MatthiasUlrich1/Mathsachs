import { describe, expect, it } from 'vitest'
import { ALBINISMUS, AUTOSOMAL_DOMINANT, ROTGRUEN } from '../lib/pedigreeExamples'
import { pedigreeTask } from './taskHelpers'
import type { UserInput } from './types'

const base = { question: 'q', solution: 's', explanation: 'e' }
const alb = () => pedigreeTask({ ...base, persons: ALBINISMUS, inheritance: 'ar', ask: ['mode', 'genotypes'], askPersons: ['II-2', 'II-3'], reason: true })
const ped = (mode: string | null, marked: string[], genotypes: Record<string, string[]>): UserInput => ({ kind: 'pedigree', mode, marked, genotypes })

describe('pedigreeTask', () => {
  it('sample answer passes, untouched and a neutral answer fail', () => {
    const t = alb()
    expect(t.check(t.sampleAnswer)).toBe(true)
    expect(t.check(ped(null, [], {}))).toBe(false)
    expect(t.grade!(ped(null, [], {})).fraction).toBe(0)
    expect(t.check({ kind: 'choice', choice: 'x' } as unknown as UserInput)).toBe(false)
  })
  it('start state independence: props carry the family and the question setup, no answer', () => {
    const p = alb().interactive!.props
    expect(JSON.stringify(p)).not.toMatch(/"Aa"|"AA"|possible|evidence/)
    expect(p.ask).toEqual(['mode', 'genotypes'])
  })
  it('partial points via grade', () => {
    const t = alb()
    const g = t.grade!(ped('ar', ['I-1', 'I-2', 'II-1'], { 'II-2': ['Aa'], 'II-3': ['Aa'] }))
    expect(g.parts).toEqual([true, true, false, true])
    expect(g.fraction).toBeCloseTo(0.75)
  })
  it('X-linked recessive, genotypes only; mode is not asked', () => {
    const t = pedigreeTask({ ...base, persons: ROTGRUEN, inheritance: 'xr', ask: ['genotypes'], askPersons: ['III-2', 'II-3'] })
    expect(t.check(ped(null, [], { 'III-2': ['XAXA', 'XAXa'], 'II-3': ['XAXa'] }))).toBe(true)
    expect(t.check(ped(null, [], { 'III-2': ['XAXa'], 'II-3': ['XAXa'] }))).toBe(false)
  })
  it('autosomal dominant, mode only', () => {
    const t = pedigreeTask({ ...base, persons: AUTOSOMAL_DOMINANT, inheritance: 'ad', ask: ['mode'] })
    expect(t.check(ped('ad', [], {}))).toBe(true)
    expect(t.check(ped('ar', [], {}))).toBe(false)
  })
  it('the builder throws for contradictions and ambiguity', () => {
    expect(() => pedigreeTask({ ...base, persons: ALBINISMUS, inheritance: 'ad', ask: ['mode'] })).toThrow(/passt nicht/)
    expect(() => pedigreeTask({ ...base, persons: ROTGRUEN.map((p) => ({ ...p, homozygous: undefined })), inheritance: 'xr', ask: ['mode'] })).toThrow(/nicht eindeutig/)
  })
})
