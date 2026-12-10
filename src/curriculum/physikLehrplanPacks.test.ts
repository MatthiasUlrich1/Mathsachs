/**
 * Guard für die fünf Physik-Lehrplan-Packs (Oberschule Sachsen HS/RS, Gymnasium Sachsen-Anhalt,
 * Sekundarschule Sachsen-Anhalt HS/RS): nur Zuordnung auf den Master Gymnasium Sachsen · Physik.
 */
import { describe, expect, it } from 'vitest'
import { createRng } from '../lib/rng'
import { hydratePackGrades } from './hydrate'
import { bundledPackById } from './install'
import {
  GYM_SACHSEN_ANHALT_PHYSIK_PACK_ID,
  OS_HS_PHYSIK_PACK_ID,
  OS_RS_PHYSIK_PACK_ID,
  SKS_SACHSEN_ANHALT_HS_PHYSIK_PACK_ID,
  SKS_SACHSEN_ANHALT_RS_PHYSIK_PACK_ID,
  type CurriculumPack,
} from './pack'
import { getPhysikErgTopic, isPhysikErgSource, PHYSIK_ERG_RELEASED_IDS } from './physikErgaenzung'
import { buildGymSachsenPhysikPack } from './physikGymPack'
import {
  isPhysikPackTopic,
  PHYSIK_LEHRPLAN_PACK_BUILDERS,
  PHYSIK_PACK_SHORT_POOLS,
  isPhysikPackTopicLocked,
  PHYSIK_PACK_TOPIC_MAPPINGS,
  physikSourceGradeId,
  physikSourceTopicId,
  resolvePhysikPackGenerate,
  resolvePhysikPackSources,
} from './physikLehrplanPacks'
import { buildUniqueTaskRound, taskContentIds } from './uniqueRound'
import { DEFAULT_TASKS_PER_ROUND } from './tasksPerRound'

const PACK_IDS = [
  OS_HS_PHYSIK_PACK_ID,
  OS_RS_PHYSIK_PACK_ID,
  GYM_SACHSEN_ANHALT_PHYSIK_PACK_ID,
  SKS_SACHSEN_ANHALT_HS_PHYSIK_PACK_ID,
  SKS_SACHSEN_ANHALT_RS_PHYSIK_PACK_ID,
]
const SEEDS = Array.from({ length: 20 }, (_, i) => i + 1)

const master = buildGymSachsenPhysikPack()
const masterGradeOf = new Map<string, string>()
for (const g of master.official)
  for (const a of g.areas) for (const t of a.topics) masterGradeOf.set(t.id, g.id)

const built = new Map<string, CurriculumPack>(
  PHYSIK_LEHRPLAN_PACK_BUILDERS.map((row) => [row.id, row.build()]),
)

interface Row {
  topicId: string
  gradeId: string
  sources: string[]
  allowRepeat: boolean
  note?: string
}
const rowsOf = (pack: CurriculumPack): Row[] =>
  pack.official.flatMap((g) =>
    g.areas.flatMap((a) =>
      a.topics.map((t) => {
        const m = PHYSIK_PACK_TOPIC_MAPPINGS[t.id]
        return {
          topicId: t.id,
          gradeId: g.id,
          sources: m?.sources ?? [],
          allowRepeat: m?.allowRepeat === true,
          note: m?.note,
        }
      }),
    ),
  )

/** Sek-I-Klassen: keine JGS-11/12-Master; nur die Gym-ST-Qualifikationsphase darf sie nutzen. */
const isSek1Grade = (gradeId: string) => !gradeId.includes('-qp-')

describe('Physik-Lehrplan-Packs: Aufbau', () => {
  it('fünf Packs, Version 1.1.0, Fach Physik, ohne eigene Extras', () => {
    expect(PHYSIK_LEHRPLAN_PACK_BUILDERS.map((r) => r.id)).toEqual(PACK_IDS)
    for (const id of PACK_IDS) {
      const pack = built.get(id)!
      expect(pack.id).toBe(id)
      expect(pack.version).toBe('1.1.0')
      expect(pack.subject).toBe('Physik')
      expect(pack.extras).toEqual([])
      for (const g of pack.official) expect(g.subjectTitle).toBe('Physik')
    }
  })

  it('bundledPackById kennt alle fünf Packs', async () => {
    for (const id of PACK_IDS) expect((await bundledPackById(id))?.id).toBe(id)
  })

  it('Grade-IDs sind app-weit eindeutig; Thema-IDs eindeutig und ohne Kollision mit dem Master', async () => {
    const gradeIds = new Map<string, string>()
    const topicIds = new Map<string, string>()
    const others = (
      await Promise.all(
        [
          'gym-sachsen-anhalt',
          'sekundarschule-sachsen-anhalt-hs',
          'sekundarschule-sachsen-anhalt-rs',
          'oberschule-sachsen-hs',
          'oberschule-sachsen-rs',
        ].map((id) => bundledPackById(id)),
      )
    ).filter((p): p is CurriculumPack => Boolean(p))
    expect(others).toHaveLength(5)
    const physik = PACK_IDS.map((id) => built.get(id)!)
    for (const pack of [master, ...others, ...physik]) {
      for (const g of pack.official) {
        expect(gradeIds.has(g.id), `Grade-ID ${g.id} doppelt (${pack.id} / ${gradeIds.get(g.id)})`).toBe(false)
        gradeIds.set(g.id, pack.id)
      }
    }
    // Mathe-Packs teilen sich bewusst Thema-IDs (sks hs/rs); hier zählen nur Master + Physik-Packs.
    for (const pack of [master, ...physik]) {
      for (const g of pack.official)
        for (const a of g.areas)
          for (const t of a.topics) {
            expect(topicIds.has(t.id), `Thema ${t.id} doppelt (${pack.id} / ${topicIds.get(t.id)})`).toBe(false)
            topicIds.set(t.id, pack.id)
          }
    }
  }, 60000)

  it('jedes Pack-Thema hat ein Mapping, jedes Mapping ein Pack-Thema', () => {
    const outlineIds = new Set<string>()
    for (const id of PACK_IDS) for (const r of rowsOf(built.get(id)!)) outlineIds.add(r.topicId)
    expect([...outlineIds].filter((id) => !isPhysikPackTopic(id))).toEqual([])
    expect(Object.keys(PHYSIK_PACK_TOPIC_MAPPINGS).filter((id) => !outlineIds.has(id))).toEqual([])
  })
})

describe('Physik-Lehrplan-Packs: Mapping-Guards', () => {
  for (const id of PACK_IDS) {
    describe(id, () => {
      const rows = rowsOf(built.get(id)!)

      it('jede Quelle existiert im Master (Klasse:Thema stimmt mit der Master-Gliederung überein)', () => {
        const bad: string[] = []
        for (const r of rows)
          for (const s of r.sources) {
            const topic = physikSourceTopicId(s)
            if (isPhysikErgSource(s)) continue // Erg-Quellen: eigener Test unten
            if (!masterGradeOf.has(topic)) bad.push(`${r.topicId}: ${s} existiert nicht`)
            else if (masterGradeOf.get(topic) !== physikSourceGradeId(s))
              bad.push(`${r.topicId}: ${s} liegt im Master in ${masterGradeOf.get(topic)}`)
          }
        expect(bad).toEqual([])
      })

      it('jede physik-erg-Quelle existiert im Ergaenzungspool, gueltige weights, Erg-Thema hoechstens einmal im Pack', () => {
        const bad: string[] = []
        const seen = new Map<string, string>()
        for (const r of rows) {
          const w = PHYSIK_PACK_TOPIC_MAPPINGS[r.topicId]?.weights
          if (w) {
            if (w.length !== r.sources.length) bad.push(`${r.topicId}: weights-Laenge ${w.length} != ${r.sources.length}`)
            if (w.some((x) => !(x >= 0)) || w.every((x) => x === 0)) bad.push(`${r.topicId}: ungueltige weights`)
          }
          for (const s of r.sources.filter(isPhysikErgSource)) {
            if (!getPhysikErgTopic(physikSourceTopicId(s))) bad.push(`${r.topicId}: ${s} existiert nicht`)
            if (seen.has(s)) bad.push(`${s}: ${seen.get(s)} und ${r.topicId} (Erg-Thema nur einmal je Pack)`)
            seen.set(s, r.topicId)
          }
        }
        expect(bad).toEqual([])
      })

      it('kein Master-Thema doppelt im Pack (Ausnahme: allowRepeat mit note)', () => {
        const seen = new Map<string, string>()
        const bad: string[] = []
        for (const r of rows) {
          expect(new Set(r.sources).size, `${r.topicId}: Quelle doppelt im Thema`).toBe(r.sources.length)
          for (const s of r.sources) {
            if (seen.has(s) && !r.allowRepeat) bad.push(`${s}: ${seen.get(s)} und ${r.topicId}`)
            if (r.allowRepeat) expect(r.note?.trim(), `${r.topicId}: allowRepeat braucht note`).toBeTruthy()
            seen.set(s, r.topicId)
          }
        }
        expect(bad).toEqual([])
      })

      it('keine physik-jgs-Quelle in Sek-I-Klassen (Gym-ST: nur Qualifikationsphase)', () => {
        const bad = rows
          .filter((r) => isSek1Grade(r.gradeId))
          .flatMap((r) => r.sources.filter((s) => s.startsWith('physik-jgs-')).map((s) => `${r.topicId}: ${s}`))
        expect(bad).toEqual([])
      })
    })
  }
})

describe('Physik-Lehrplan-Packs: Hydrierung und Runden', () => {
  it('PHYSIK_PACK_SHORT_POOLS: nur zugeordnete Themen, Länge < 10', () => {
    for (const [id, n] of Object.entries(PHYSIK_PACK_SHORT_POOLS)) {
      expect(PHYSIK_PACK_TOPIC_MAPPINGS[id]?.sources.length, id).toBeGreaterThan(0)
      expect(n, id).toBeLessThan(DEFAULT_TASKS_PER_ROUND)
    }
  })

  const roundCache = new Map<string, { short: number; dupes: string[] }>()
  const checkRounds = (
    key: string,
    gen: NonNullable<ReturnType<typeof resolvePhysikPackGenerate>>,
    expectedLength: number,
  ) => {
    const cacheKey = `${key}#${expectedLength}`
    const hit = roundCache.get(cacheKey)
    if (hit) return hit
    let short = 0
    const dupes: string[] = []
    for (const seed of SEEDS) {
      const round = buildUniqueTaskRound(gen, createRng(seed), DEFAULT_TASKS_PER_ROUND)
      if (round.length < expectedLength) short++
      const seen = new Set<string>()
      for (const task of round)
        for (const cid of taskContentIds(task)) {
          if (seen.has(cid)) dupes.push(`seed ${seed}: ${cid}`)
        }
      for (const task of round) for (const cid of taskContentIds(task)) seen.add(cid)
    }
    const out = { short, dupes }
    roundCache.set(cacheKey, out)
    return out
  }

  for (const id of PACK_IDS) {
    it(`${id}: hydriert; Platzhalter outlineOnly; Themen mit Quelle spielbar, freigegeben, Runde 10 ohne Dubletten`, async () => {
      const pack = built.get(id)!
      const rows = rowsOf(pack)
      const grades = await hydratePackGrades(pack)
      expect(grades.map((g) => g.id)).toEqual(pack.official.map((g) => g.id))
      const topics = new Map(grades.flatMap((g) => g.areas.flatMap((a) => a.topics.map((t) => [t.id, t] as const))))
      const problems: string[] = []
      let playable = 0
      let placeholders = 0
      for (const r of rows) {
        const t = topics.get(r.topicId)!
        if (r.sources.length === 0) {
          placeholders++
          if (!t.outlineOnly) problems.push(`${r.topicId}: Platzhalter nicht outlineOnly`)
          continue
        }
        playable++
        if (t.outlineOnly) problems.push(`${r.topicId}: spielbar erwartet`)
        if (isPhysikPackTopicLocked(r.topicId)) {
          // nur unfreigegebene Erg-Quellen: gesperrt (neu + released:false), im Pack-Thema ebenfalls
          const pt = pack.official.flatMap((g) => g.areas.flatMap((a) => a.topics)).find((x) => x.id === r.topicId)!
          if (t.released !== false || t.neu !== true) problems.push(`${r.topicId}: gesperrtes Erg-Thema nicht neu/released:false`)
          if (pt.released !== false || pt.neu !== true) problems.push(`${r.topicId}: Pack-Thema ohne neu/released:false`)
        } else if (t.released === false) problems.push(`${r.topicId}: nicht freigegeben`)
        const gen = resolvePhysikPackGenerate(r.topicId)
        if (!gen) {
          problems.push(`${r.topicId}: kein Generator`)
          continue
        }
        const key = [...r.sources].sort().join('+')
        const expected = PHYSIK_PACK_SHORT_POOLS[r.topicId] ?? DEFAULT_TASKS_PER_ROUND
        const declared = pack.official.flatMap((g) => g.areas.flatMap((a) => a.topics)).find((x) => x.id === r.topicId)!.tasksPerRound
        if (declared !== expected) problems.push(`${r.topicId}: tasksPerRound ${declared} != ${expected}`)
        const { short, dupes } = checkRounds(key, gen, expected)
        if (short > 0) problems.push(`${r.topicId}: ${short}/20 Runden < ${expected}`)
        if (dupes.length) problems.push(`${r.topicId}: Dubletten ${dupes.slice(0, 2).join(', ')}`)
      }
      // eslint-disable-next-line no-console
      console.log(
        `${id}: Klassen ${pack.official.length}, Themen ${rows.length}, spielbar ${playable}, Platzhalter ${placeholders}`,
      )
      expect(problems).toEqual([])
    }, 240000)
  }
})

describe('Physik-Lehrplan-Packs: Ergaenzungspool freigegeben (10.12.2026)', () => {
  it('alle Erg-Themen freigegeben; Mischthemen mischen die Erg-Quelle ein, reine Erg-Themen sind spielbar und freigegeben', () => {
    const bad: string[] = []
    for (const [id, m] of Object.entries(PHYSIK_PACK_TOPIC_MAPPINGS)) {
      const ergIds = m.sources.filter(isPhysikErgSource).map((s) => s.slice(s.indexOf(':') + 1))
      if (ergIds.length === 0) continue
      for (const e of ergIds) if (!PHYSIK_ERG_RELEASED_IDS.has(e)) bad.push(`${id}: ${e} nicht freigegeben`)
      const r = resolvePhysikPackSources(id)
      if (r.locked) bad.push(`${id}: gesperrt`)
      if (!r.sources.some((s) => s.erg)) bad.push(`${id}: Erg-Quelle nicht eingemischt`)
    }
    expect(bad).toEqual([])
  })
})
