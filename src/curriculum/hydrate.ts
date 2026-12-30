import { makeFraction } from '../lib/fraction'
import { pick, type Rng } from '../lib/rng'
import { getBundledModule } from './bundled'
import { topicContentId } from './contentId'
import { ensureGradeFachwissen, ensureTopicFachwissen } from './fachwissen'
import {
  gymGeneratorCatalog,
  resolveOsGenerate,
  topicFromPack,
} from './oberschuleGenerators'
import { isPlayableBiologieTopic, resolveBiologieGenerate } from './biologieGenerators'
import { resolveGeschichteGenerate } from './geschichteGenerators'
import { isGeschichteNeuManaged } from './geschichteNeuTopics'
import { isPhysikNeuFilled, isPhysikNeuManaged, resolvePhysikGenerate } from './physikGenerators'
import type { CurriculumPack, PackExtra, PackGrade, PackTask, PackTopic } from './pack'
import { isPhysikPackTopic, resolvePhysikPackGenerate } from './physikLehrplanPacks'
import { isBiologiePackTopic, resolveBiologiePackGenerate } from './biologieLehrplanPacks'
import { isGeschichtePackTopic, resolveGeschichtePackGenerate } from './geschichteLehrplanPacks'
import { isNeuTopic, isPlaceholderNeuTopic } from './placeholderNeuIds'
import { fractionTask, textTask, valueTask } from './taskHelpers'
import type { Grade, Task, Topic, TopicArea } from './types'

const taskFromPack = (spec: PackTask): Task => {
  if (spec.kind === 'fraction' || spec.answerKind === 'fraction') {
    return fractionTask({
      question: spec.question,
      unit: spec.unit,
      value: makeFraction(
        spec.numerator ?? 1,
        spec.denominator && spec.denominator !== 0 ? spec.denominator : 1,
      ),
      solution: spec.solution,
      explanation: spec.explanation,
    })
  }
  if (spec.kind === 'text' || spec.answerKind === 'text') {
    return textTask({
      question: spec.question,
      accepted: spec.accepted?.length ? spec.accepted : [spec.solution],
      solution: spec.solution,
      explanation: spec.explanation,
    })
  }
  return valueTask({
    question: spec.question,
    unit: spec.unit,
    answerKind: spec.answerKind === 'decimal' ? 'decimal' : 'integer',
    value: spec.value ?? 0,
    solution: spec.solution,
    explanation: spec.explanation,
  })
}

const extraTopic = (extra: PackExtra, fallback?: Topic): Topic => {
  const tasks = extra.tasks ?? []
  return ensureTopicFachwissen({
    id: extra.topic.id,
    title: extra.topic.title,
    hint: extra.topic.hint,
    pointsPerTask: extra.topic.pointsPerTask,
    keywords: extra.topic.keywords,
    source: 'lehrer',
    extraId: extra.id,
    generate: (rng: Rng) => {
      if (tasks.length > 0) return taskFromPack(pick(rng, tasks))
      if (fallback) return fallback.generate(rng)
      return textTask({
        question: extra.topic.title,
        accepted: ['ok'],
        solution: 'ok',
        explanation: 'Lehrer-Ergänzung ohne hinterlegte Aufgabe.',
      })
    },
  })
}

const attachExtras = (grade: Grade, extras: PackExtra[], packGradeId: string): Grade => {
  if (extras.length === 0) return grade
  const areas: TopicArea[] = grade.areas.map((area) => {
    const forArea = extras.filter(
      (item) =>
        item.areaId === area.id && (item.gradeId === grade.id || item.gradeId === packGradeId),
    )
    if (forArea.length === 0) return area
    const existing = new Set(area.topics.map((topic) => topic.id))
    const added: Topic[] = []
    for (const extra of forArea) {
      if (existing.has(extra.topic.id)) continue
      added.push(extraTopic(extra))
      existing.add(extra.topic.id)
    }
    return added.length ? { ...area, topics: [...area.topics, ...added] } : area
  })
  return { ...grade, areas }
}

const markOfficial = (grade: Grade, subject?: string): Grade =>
  ensureGradeFachwissen(
    {
      ...grade,
      areas: grade.areas.map((area) => ({
        ...area,
        topics: area.topics.map((topic) => {
          const isNeu = topic.neu === true || isNeuTopic(topic.id)
          return {
            ...(topic.source ? topic : { ...topic, source: 'official' as const }),
            contentId: topic.contentId ?? topicContentId(topic.id),
            // Neu-Themen bleiben gesperrt; Badge darf nicht verloren gehen.
            released: isNeu ? false : (topic.released ?? true),
            ...(isNeu ? { neu: true as const } : {}),
            ...(topic.outlineOnly ? { outlineOnly: true as const } : {}),
            ...(topic.tasksPerRound ? { tasksPerRound: topic.tasksPerRound } : {}),
          }
        }),
      })),
    },
    { subject },
  )

/**
 * Bundled Math grades load generators from the app, but Freigabe lives in the pack.
 * Overlay pack topic meta (released, tasksPerRound) onto matching bundled topics.
 */
export function applyPackTopicMeta(grade: Grade, packGrade: PackGrade): Grade {
  const byId = new Map<string, PackTopic>()
  for (const area of packGrade.areas) {
    for (const topic of area.topics) byId.set(topic.id, topic)
  }
  if (byId.size === 0) return grade
  return {
    ...grade,
    areas: grade.areas.map((area) => ({
      ...area,
      topics: area.topics.map((topic) => {
        const meta = byId.get(topic.id)
        if (!meta) return topic
        const isPlaceholder = isPlaceholderNeuTopic(meta.id)
        const isNeu = meta.neu === true || isNeuTopic(meta.id)
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { outlineOnly: _dropOutline, neu: _dropNeu, ...base } = topic
        return {
          ...base,
          // Pack is source of truth: omit released ⇒ freigegeben
          // Neu / Platzhalter bleiben gesperrt bis expliziter Freigabe.
          released: isNeu ? false : meta.released === false ? false : true,
          ...(isNeu ? { neu: true as const } : {}),
          // outlineOnly nur für echte Struktur-Platzhalter ohne Aufgabenbank.
          ...(isPlaceholder ? { outlineOnly: true as const } : {}),
          ...(typeof meta.tasksPerRound === 'number'
            ? { tasksPerRound: meta.tasksPerRound }
            : {}),
          ...(meta.excludeFachwissen ? { excludeFachwissen: true } : {}),
          ...(meta.reviewOf ? { reviewOf: meta.reviewOf } : {}),
          ...(meta.explore && topic.fachwissen
            ? { fachwissen: { ...topic.fachwissen, explore: meta.explore } }
            : {}),
        }
      }),
    })),
  }
}

export async function hydratePackGrades(pack: CurriculumPack): Promise<Grade[]> {
  const grades: Grade[] = []
  let generators: Map<string, Topic['generate']> | null = null
  const subject = pack.subject
  for (const official of pack.official) {
    const runtime = getBundledModule(official.id)
    let grade: Grade
    if (runtime) {
      grade = applyPackTopicMeta(await runtime.load(), official)
    } else {
      generators ??= await gymGeneratorCatalog()
      grade = {
        id: official.id,
        title: official.title,
        packId: pack.id,
        areas: official.areas.map((area) => ({
          id: area.id,
          title: area.title,
          ustd: area.ustd,
          topics: area.topics.map((topic) => {
            // Physik-Lehrplan-Packs: nur Zuordnung auf den Master; ohne Quelle Platzhalter (Outline).
            if (isPhysikPackTopic(topic.id)) {
              return topicFromPack(topic, resolvePhysikPackGenerate(topic.id), { subject })
            }
            // Biologie-Lehrplan-Packs: wie Physik (Zuordnung auf den Master, ohne Quelle Platzhalter).
            if (isBiologiePackTopic(topic.id)) {
              return topicFromPack(topic, resolveBiologiePackGenerate(topic.id), { subject })
            }
            // Geschichte-Lehrplan-Packs: ebenso (os-ge-/gym-st-ge-/sks-ge-, nicht über den `os-`-Mathe-Fallback).
            if (isGeschichtePackTopic(topic.id)) {
              return topicFromPack(topic, resolveGeschichtePackGenerate(topic.id), { subject })
            }
            const generate =
              resolvePhysikGenerate(topic.id) ??
              resolveGeschichteGenerate(topic.id, topic.title) ??
              resolveBiologieGenerate(topic.id, topic.title) ??
              resolveOsGenerate(topic.id, generators!)
            return topicFromPack(topic, generate, {
              subject,
              ...(isPhysikNeuManaged(topic.id)
                ? { neuFilled: isPhysikNeuFilled(topic.id) }
                : isGeschichteNeuManaged(topic.id)
                  ? { neuFilled: true }
                : topic.id.startsWith('bi-')
                  ? // Biologie: nur Themen mit echter Aufgabenbank sind spielbar, sonst outlineOnly (kein Stub).
                    { neuFilled: isPlayableBiologieTopic(topic.id) }
                  : {}),
            })
          }),
        })),
      }
    }
    const extras = pack.extras.filter(
      (item) => item.gradeId === official.id || item.gradeId === grade.id,
    )
    grades.push(
      markOfficial(
        { ...attachExtras(grade, extras, official.id), packId: pack.id },
        subject,
      ),
    )
  }
  return grades
}

export function extraIdsInGrade(grade: Grade): string[] {
  return grade.areas.flatMap((area) =>
    area.topics.filter((topic) => topic.source === 'lehrer').map((topic) => topic.id),
  )
}
