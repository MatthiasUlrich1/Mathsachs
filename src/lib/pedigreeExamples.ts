import type { PedigreePerson } from './pedigreeLogic'

/** Worked example pedigrees (used by the tests and the JSDoc examples; each has a uniquely determined mode). */

const p = (id: string, sex: 'm' | 'f', affected: boolean, parents?: [string, string], extra: Partial<PedigreePerson> = {}): PedigreePerson => ({
  id,
  sex,
  affected,
  ...(parents ? { father: parents[0], mother: parents[1] } : {}),
  ...extra,
})

/** Albinism, autosomal recessive: healthy parents, affected daughter II-1; II-3 and II-4 (both carriers) have an affected son. */
export const ALBINISMUS: PedigreePerson[] = [
  p('I-1', 'm', false),
  p('I-2', 'f', false),
  p('II-1', 'f', true, ['I-1', 'I-2']),
  p('II-2', 'f', false, ['I-1', 'I-2']),
  p('II-3', 'm', false, ['I-1', 'I-2']),
  p('II-4', 'f', false),
  p('III-1', 'm', true, ['II-3', 'II-4']),
  p('III-2', 'f', false, ['II-3', 'II-4']),
]

/** Red-green colour blindness, X-linked recessive: I-1 is stated to be homozygous (healthy man), the mother I-2 is a carrier. */
export const ROTGRUEN: PedigreePerson[] = [
  p('I-1', 'm', false, undefined, { homozygous: true }),
  p('I-2', 'f', false),
  p('II-1', 'm', true, ['I-1', 'I-2']),
  p('II-2', 'm', false, ['I-1', 'I-2']),
  p('II-3', 'f', false, ['I-1', 'I-2']),
  p('II-4', 'm', false, undefined, { homozygous: true }),
  p('III-1', 'm', true, ['II-4', 'II-3']),
  p('III-2', 'f', false, ['II-4', 'II-3']),
]

/** Autosomal dominant: affected father I-1 (mother I-2 stated homozygous healthy), affected son II-1, healthy daughter II-2 (partner II-3). */
export const AUTOSOMAL_DOMINANT: PedigreePerson[] = [
  p('I-1', 'm', true),
  p('I-2', 'f', false, undefined, { homozygous: true }),
  p('II-1', 'm', true, ['I-1', 'I-2']),
  p('II-2', 'f', false, ['I-1', 'I-2']),
  p('II-3', 'm', false, undefined, { homozygous: true }),
  p('III-1', 'm', false, ['II-3', 'II-2']),
]
