import { useEffect, useMemo, useState } from 'react'
import {
  AUTHORING_ELEMENT_OPTIONS,
  AUTHORING_NEW_TOPIC,
  createEmptyDraft,
  deleteDraft,
  draftToTask,
  exportGeneratorSnippet,
  loadAuthoringAreas,
  loadAuthoringPacks,
  loadDrafts,
  type AuthoringAreaOption,
  type AuthoringElementType,
  type DraftAuthoringTask,
  upsertDraft,
  validateDraft,
} from '../lib/taskAuthoring'
import {
  defaultSliderParamsForPreview,
  FUNCTION_PREVIEW_OPTIONS,
  type FunctionPreviewKind,
} from '../lib/functionGraph'
import {
  emptyCoordinateScene,
  parseCoordinateScene,
  type CoordinateScene,
} from '../lib/coordinateScene'
import { CoordinateGraphEditor } from './CoordinateGraphEditor'
import type { TaskRequestPackOption } from '../legal/taskRequest'
import type { UserRole } from '../lib/roles'
import { initTaskInput, TaskInteractive, TaskVisual } from './TaskMedia'
import { TaskAuthoringSvgPicker } from './TaskAuthoringSvgPicker'
import { CoordinateClick } from './CoordinateClick'
import type { UserInput } from '../curriculum/types'

interface Props {
  role: UserRole
}

function propStr(draft: DraftAuthoringTask, key: string, fallback = ''): string {
  const v = draft.element.props[key]
  if (Array.isArray(v)) return v.join('\n')
  return v == null ? fallback : String(v)
}

function setProp(
  draft: DraftAuthoringTask,
  key: string,
  value: unknown,
): DraftAuthoringTask {
  return {
    ...draft,
    element: {
      ...draft.element,
      props: { ...draft.element.props, [key]: value },
    },
  }
}

function defaultPropsFor(type: AuthoringElementType): Record<string, unknown> {
  switch (type) {
    case 'value':
      return { value: 42, answerKind: 'integer' }
    case 'text':
      return { accepted: 'ja\nnein' }
    case 'fraction':
      return { num: 1, den: 2 }
    case 'choicePick':
      return { choices: 'A\nB\nC', correct: 'A' }
    case 'multiSelect':
      return { choices: 'A\nB\nC', correct: 'A\nB' }
    case 'numberLine':
    case 'numberLineThermometer':
      return { min: 0, max: 10, step: 1, value: 5 }
    case 'dragDropSort':
      return { items: 'Neumond\nzunehmender Mond\nVollmond\nabnehmender Mond', correctOrder: '0,1,2,3' }
    case 'dragDropSlots':
      return { items: 'm\n·\na\n=\nF', correctSlots: '0,1,2,3,4' }
    case 'digitGrid':
      return { a: 23, b: 45, operator: '+', value: 68 }
    case 'coordinateClick':
      return {
        pointCount: 1,
        points: [{ x: 2, y: 3 }],
        x: 2,
        y: 3,
      }
    case 'coordinateDraw':
      return {
        solutionScene: {
          xRange: [-5, 5],
          yRange: [-5, 5],
          snap: 'half',
          objects: [
            {
              id: 'sol-line',
              kind: 'line',
              x1: 0,
              y1: 0,
              x2: 1,
              y2: 1,
            },
          ],
        },
      }
    case 'angleProtractor':
      return { mode: 'measure', angle: 47, startAngle: 0, tolerance: 1 }
    case 'rulerMeasure':
      return { mode: 'measure', lengthCm: 4.3, angle: 0, tolerance: 0.1 }
    case 'meterRead':
      return {
        instrument: 'amperemeter',
        mode: 'read',
        min: 0,
        max: 3,
        majorStep: 0.5,
        minorStep: 0.1,
        unit: 'A',
        value: 1.4,
        range: 'Messbereich 0 … 3 A',
      }
    case 'stopwatch':
      return { mode: 'read', resolution: 0.2, value: 12.4, duration: 4, animKind: 'move', distanceLabel: 's = 20 m', periods: 10 }
    case 'rayDiagram':
      return {
        element: 'convexLens',
        mode: 'construct',
        objectDistance: 4,
        objectHeight: 2,
        focalLength: 2,
        rays: 'parallel, central',
        hits: '',
        showNormal: '',
      }
    case 'circuitBuild':
      return {
        cols: 4,
        rows: 3,
        stock: 'battery B\nswitch S S1\nlamp L L1\nlamp D L2\nwire w1\ncorner c1\ncorner c2\ncorner c3\ncorner c4',
        requires: 'closedLoop L\nseries S L\nswitchControls S L only',
        reference: 'c1 0 0 1\nB 1 0 0\nS 2 0 0 on\nc2 3 0 2\nc3 3 1 3\nL 2 1 0\nw1 1 1 0\nc4 0 1 0',
        liveSim: '',
      }
    case 'fractionWall':
      return { mode: 'equivalent', rows: '1, 2, 3, 4, 6, 8, 12', num: 1, den: 2, aNum: 3, aDen: 4, bNum: 2, bDen: 3 }
    case 'divideTool':
      return { shape: 'circle', count: 3, persons: 4, objectName: 'Pizza' }
    case 'ratioBar':
      return { mode: 'colour', segments: 10, ratioA: 2, ratioB: 3, labelA: 'Saft', labelB: 'Wasser', total: 500, unit: 'ml' }
    case 'treeDiagram':
      return { level1: 'Rot, Blau', level2: 'Rot, Blau', probabilities: '0 = 3/5\n1 = 2/5\n0.0 = 1/2\n0.1 = 1/2\n1.0 = 3/4\n1.1 = 1/4', blankBranches: '0.0, 0.1', blankLeaves: '0.0', rootLabel: '' }
    case 'barChart':
      return { yMax: 12, step: 1, yLabel: 'Anzahl Kinder', items: 'Fußball = 8\nSchwimmen = 5\nTanzen = 3' }
    case 'symmetryDraw':
      return { cols: 8, rows: 6, axisKind: 'vertical', at: 4, pointX: 4, pointY: 3, given: '3,1; 2,2; 3,2; 1,3; 2,3; 3,3' }
    case 'clock':
      return { mode: 'setTime', time: '7:25', angle: 90, minuteSnap: 5 }
    case 'curveDraw':
      return {
        xMin: 0, xMax: 4, xStep: 1, xLabel: 'Zeit t in s',
        yMin: 0, yMax: 80, yStep: 10, yLabel: 'Strecke s in m',
        checkMode: 'target',
        points: '0 = 0\n1 = 5\n2 = 20\n3 = 45\n4 = 80',
        features: '',
        tolerance: '',
        keyXs: '',
        coverage: '',
      }
    case 'pieChart':
      return { snapPercent: 5, items: 'Fußball = 40\nSchwimmen = 30\nTanzen = 30' }
    case 'numberLineMulti':
      return { min: 0, max: 2, step: 0.25, labelEvery: 4, items: '3/4 = 0,75\n1,5 = 1,5\n1/4 = 0,25' }
    case 'fractionModel':
      return { shape: 'bar', num: 3, den: 4, allowEquivalent: true }
    case 'paramSlider':
      return {
        preview: 'linear',
        sliders: [
          { id: 'm', label: 'm', min: -5, max: 5, step: 1, correct: 1 },
          { id: 'n', label: 'n', min: -5, max: 5, step: 1, correct: 0 },
        ],
      }
    default:
      return {}
  }
}

/** Authoring UI: create/edit drafts, preview, save, submit for review. */
export function TaskAuthoringPanel({ role }: Props) {
  const authorRole: 'lehrer' | 'entwickler' =
    role === 'lehrer' ? 'lehrer' : 'entwickler'
  const [drafts, setDrafts] = useState<DraftAuthoringTask[]>(() => loadDrafts())
  const [draft, setDraft] = useState<DraftAuthoringTask>(() =>
    createEmptyDraft(authorRole),
  )
  const [message, setMessage] = useState<string | null>(null)
  const [errors, setErrors] = useState<string[]>([])
  const [previewInput, setPreviewInput] = useState<UserInput | null>(null)
  const [checkResult, setCheckResult] = useState<boolean | null>(null)

  const previewTask = useMemo(() => {
    try {
      if (validateDraft(draft).length) return null
      return draftToTask(draft)
    } catch {
      return null
    }
  }, [draft])

  useEffect(() => {
    if (!previewTask) {
      setPreviewInput(null)
      setCheckResult(null)
      return
    }
    setPreviewInput(initTaskInput(previewTask))
    setCheckResult(null)
  }, [previewTask])

  const refresh = () => setDrafts(loadDrafts())

  const save = (status?: DraftAuthoringTask['status']) => {
    const errs = validateDraft(draft)
    setErrors(errs)
    if (errs.length) {
      setMessage(null)
      return
    }
    const next = {
      ...draft,
      status: status ?? draft.status,
      authorRole,
    }
    setDrafts(upsertDraft(next))
    setDraft(next)
    setMessage(status === 'submitted' ? 'Zur Prüfung eingereicht.' : 'Entwurf gespeichert.')
  }

  const loadOne = (id: string) => {
    const found = loadDrafts().find((d) => d.id === id)
    if (found) {
      setDraft(found)
      setErrors([])
      setMessage(null)
    }
  }

  return (
    <section className="card task-authoring" aria-label="Aufgabengenerator">
      <h2 className="section-title no-margin">Aufgabengenerator</h2>
      <p className="muted small">
        Entwurf lokal speichern und zur Prüfung einreichen. Offizielle Lehrplan-Übernahme
        bleibt manuell (Export-Snippet).
      </p>

      <div className="task-authoring__list">
        <h3 className="task-authoring__sub">Meine Entwürfe</h3>
        {drafts.length === 0 && <p className="muted small">Noch keine Entwürfe.</p>}
        <ul className="task-authoring__drafts">
          {drafts.map((d) => (
            <li key={d.id}>
              <button type="button" className="link" onClick={() => loadOne(d.id)}>
                {(d.task.question || d.target.topicTitle || d.id).slice(0, 48)}
              </button>
              <span className="muted small"> · {d.status}</span>
              <button
                type="button"
                className="link"
                onClick={() => {
                  setDrafts(deleteDraft(d.id))
                  refresh()
                }}
              >
                {' '}
                löschen
              </button>
            </li>
          ))}
        </ul>
        <button
          type="button"
          className="btn"
          onClick={() => {
            setDraft(createEmptyDraft(authorRole))
            setErrors([])
            setMessage(null)
          }}
        >
          Neuer Entwurf
        </button>
      </div>

      <h3 className="task-authoring__sub">Ziel</h3>
      <TargetCascadingSelects draft={draft} setDraft={setDraft} role={role} />

      <h3 className="task-authoring__sub">Interaktion</h3>
      <div className="field">
        <label className="field__label" htmlFor="ta-element">
          Typ
        </label>
        <select
          id="ta-element"
          value={draft.element.type}
          onChange={(e) => {
            const type = e.target.value as AuthoringElementType
            setDraft({
              ...draft,
              element: { type, props: defaultPropsFor(type) },
            })
          }}
        >
          {AUTHORING_ELEMENT_OPTIONS.map((o) => (
            <option key={o.id} value={o.id}>
              {o.label}
            </option>
          ))}
        </select>
      </div>

      <ElementPropsForm draft={draft} setDraft={setDraft} />

      <h3 className="task-authoring__sub">Anzeige</h3>
      <div className="task-authoring__checks">
        {(
          [
            ['showUnit', 'Einheit'],
            ['showVisual', 'Visual'],
            ['showSolutionVisual', 'Lösungs-Visual'],
            ['showExplanation', 'Erklärung'],
            ['showHint', 'Hinweis'],
          ] as const
        ).map(([key, label]) => (
          <label key={key} className="task-authoring-svg__mode">
            <input
              type="checkbox"
              checked={draft.display[key]}
              onChange={(e) =>
                setDraft({
                  ...draft,
                  display: { ...draft.display, [key]: e.target.checked },
                })
              }
            />
            {label}
          </label>
        ))}
      </div>

      <h3 className="task-authoring__sub">Aufgabe</h3>
      <div className="field">
        <label className="field__label" htmlFor="ta-q">
          Frage
        </label>
        <textarea
          id="ta-q"
          rows={2}
          value={draft.task.question}
          onChange={(e) =>
            setDraft({ ...draft, task: { ...draft.task, question: e.target.value } })
          }
        />
      </div>
      {draft.display.showUnit && (
        <div className="field">
          <label className="field__label" htmlFor="ta-unit">
            Einheit
          </label>
          <input
            id="ta-unit"
            value={draft.task.unit}
            onChange={(e) =>
              setDraft({ ...draft, task: { ...draft.task, unit: e.target.value } })
            }
          />
        </div>
      )}
      <div className="field">
        <label className="field__label" htmlFor="ta-sol">
          Lösung (Anzeige)
        </label>
        <input
          id="ta-sol"
          value={draft.task.solution}
          onChange={(e) =>
            setDraft({ ...draft, task: { ...draft.task, solution: e.target.value } })
          }
        />
      </div>
      {draft.display.showExplanation && (
        <div className="field">
          <label className="field__label" htmlFor="ta-expl">
            Erklärung
          </label>
          <textarea
            id="ta-expl"
            rows={3}
            value={draft.task.explanation}
            onChange={(e) =>
              setDraft({
                ...draft,
                task: { ...draft.task, explanation: e.target.value },
              })
            }
          />
        </div>
      )}
      {draft.display.showHint && (
        <div className="field">
          <label className="field__label" htmlFor="ta-hint">
            Hinweis
          </label>
          <input
            id="ta-hint"
            value={draft.task.hint}
            onChange={(e) =>
              setDraft({ ...draft, task: { ...draft.task, hint: e.target.value } })
            }
          />
        </div>
      )}

      <TaskAuthoringSvgPicker
        label="Visual"
        enabled={draft.display.showVisual}
        value={draft.visual}
        onChange={(visual) => setDraft({ ...draft, visual })}
      />
      <TaskAuthoringSvgPicker
        label="Lösungs-Visual"
        enabled={draft.display.showSolutionVisual}
        value={draft.solutionVisual}
        onChange={(solutionVisual) => setDraft({ ...draft, solutionVisual })}
      />

      <h3 className="task-authoring__sub">Vorschau</h3>
      {previewTask && previewInput ? (
        <div className="task-authoring__preview">
          <p>
            <strong>{previewTask.question}</strong>
          </p>
          <TaskVisual html={previewTask.visualContent} />
          <TaskInteractive
            task={previewTask}
            value={previewInput}
            onChange={setPreviewInput}
          />
          <button
            type="button"
            className="btn"
            onClick={() => setCheckResult(previewTask.check(previewInput))}
          >
            Antwort prüfen (Vorschau)
          </button>
          <button
            type="button"
            className="link"
            onClick={() => {
              setPreviewInput(previewTask.sampleAnswer)
              setCheckResult(previewTask.check(previewTask.sampleAnswer))
            }}
          >
            Musterlösung laden
          </button>
          {checkResult !== null && (
            <p className={checkResult ? 'ok' : 'error'}>
              {checkResult ? 'Richtig' : 'Noch nicht richtig'}
            </p>
          )}
        </div>
      ) : (
        <p className="muted small">
          Vorschau erscheint, wenn der Entwurf gültig ist (siehe Fehlermeldungen).
        </p>
      )}

      {errors.length > 0 && (
        <ul className="task-authoring__errors">
          {errors.map((e) => (
            <li key={e}>{e}</li>
          ))}
        </ul>
      )}
      {message && <p className="muted small">{message}</p>}

      <div className="task-authoring__actions">
        <button type="button" className="btn" onClick={() => save('draft')}>
          Entwurf speichern
        </button>
        <button type="button" className="btn primary" onClick={() => save('submitted')}>
          Zur Prüfung einreichen
        </button>
        {draft.status === 'approved' && (
          <button
            type="button"
            className="btn"
            onClick={() => {
              const snip = exportGeneratorSnippet(draft)
              void navigator.clipboard?.writeText(snip)
              setMessage('TS-Snippet in die Zwischenablage kopiert.')
            }}
          >
            Code aus dem Generator (kopieren)
          </button>
        )}
      </div>
    </section>
  )
}

function TargetCascadingSelects({
  draft,
  setDraft,
  role,
}: {
  draft: DraftAuthoringTask
  setDraft: (d: DraftAuthoringTask) => void
  role: UserRole
}) {
  const [packs, setPacks] = useState<TaskRequestPackOption[]>([])
  const [packsLoading, setPacksLoading] = useState(true)
  const [areas, setAreas] = useState<AuthoringAreaOption[]>([])
  const [areasLoading, setAreasLoading] = useState(false)
  const [topicChoice, setTopicChoice] = useState(() =>
    draft.target.topicId ? draft.target.topicId : AUTHORING_NEW_TOPIC,
  )

  useEffect(() => {
    let cancelled = false
    setPacksLoading(true)
    void loadAuthoringPacks()
      .then((next) => {
        if (cancelled) return
        setPacks(next)
        setPacksLoading(false)
      })
      .catch(() => {
        if (cancelled) return
        setPacks([])
        setPacksLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [])

  const selectedPack = packs.find((p) => p.id === draft.target.packId)
  const grades = selectedPack?.grades ?? []

  useEffect(() => {
    if (!draft.target.packId || !draft.target.gradeId) {
      setAreas([])
      setAreasLoading(false)
      return
    }
    let cancelled = false
    setAreasLoading(true)
    void loadAuthoringAreas(draft.target.packId, draft.target.gradeId, role)
      .then((next) => {
        if (cancelled) return
        setAreas(next)
        setAreasLoading(false)
      })
      .catch(() => {
        if (cancelled) return
        setAreas([])
        setAreasLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [draft.target.packId, draft.target.gradeId, role])

  const selectedArea = areas.find((a) => a.id === draft.target.areaId)
  const topics = selectedArea?.topics ?? []
  const gradeDisabled = !draft.target.packId || packsLoading || grades.length === 0
  const areaDisabled = !draft.target.gradeId || areasLoading || areas.length === 0
  const topicDisabled = !draft.target.areaId || topics.length === 0
  const isNewTopic = topicChoice === AUTHORING_NEW_TOPIC || !draft.target.topicId

  return (
    <div className="task-authoring__target">
      <div className="field">
        <label className="field__label" htmlFor="ta-pack">
          Lehrplan
        </label>
        <select
          id="ta-pack"
          className="answer-input__field"
          value={draft.target.packId}
          disabled={packsLoading || packs.length === 0}
          onChange={(e) => {
            setDraft({
              ...draft,
              target: {
                ...draft.target,
                packId: e.target.value,
                gradeId: '',
                areaId: '',
                topicId: '',
                topicTitle: '',
              },
            })
            setTopicChoice(AUTHORING_NEW_TOPIC)
          }}
        >
          <option value="">
            {packsLoading ? 'Lehrpläne werden geladen …' : 'Lehrplan wählen'}
          </option>
          {packs.map((pack) => (
            <option key={pack.id} value={pack.id}>
              {pack.title}
            </option>
          ))}
        </select>
      </div>

      <div className="field">
        <label className="field__label" htmlFor="ta-grade">
          Klassenstufe
        </label>
        <select
          id="ta-grade"
          className="answer-input__field"
          value={draft.target.gradeId}
          disabled={gradeDisabled}
          onChange={(e) => {
            setDraft({
              ...draft,
              target: {
                ...draft.target,
                gradeId: e.target.value,
                areaId: '',
                topicId: '',
                topicTitle: '',
              },
            })
            setTopicChoice(AUTHORING_NEW_TOPIC)
          }}
        >
          <option value="">
            {!draft.target.packId ? 'Zuerst Lehrplan wählen' : 'Klassenstufe wählen'}
          </option>
          {grades.map((g) => (
            <option key={g.id} value={g.id}>
              {g.gradeTitle}
            </option>
          ))}
        </select>
      </div>

      <div className="field">
        <label className="field__label" htmlFor="ta-area">
          Lernbereich
        </label>
        <select
          id="ta-area"
          className="answer-input__field"
          value={draft.target.areaId}
          disabled={areaDisabled}
          onChange={(e) => {
            setDraft({
              ...draft,
              target: {
                ...draft.target,
                areaId: e.target.value,
                topicId: '',
                topicTitle: '',
              },
            })
            setTopicChoice(AUTHORING_NEW_TOPIC)
          }}
        >
          <option value="">
            {!draft.target.gradeId
              ? 'Zuerst Klassenstufe wählen'
              : areasLoading
                ? 'Lernbereiche werden geladen …'
                : 'Lernbereich wählen'}
          </option>
          {areas.map((a) => (
            <option key={a.id} value={a.id}>
              {a.title}
            </option>
          ))}
        </select>
      </div>

      <div className="field">
        <label className="field__label" htmlFor="ta-topic">
          Thema
        </label>
        <select
          id="ta-topic"
          className="answer-input__field"
          value={isNewTopic ? AUTHORING_NEW_TOPIC : draft.target.topicId}
          disabled={!draft.target.areaId}
          onChange={(e) => {
            const v = e.target.value
            setTopicChoice(v)
            if (v === AUTHORING_NEW_TOPIC) {
              setDraft({
                ...draft,
                target: { ...draft.target, topicId: '', topicTitle: '' },
              })
              return
            }
            const topic = topics.find((t) => t.id === v)
            setDraft({
              ...draft,
              target: {
                ...draft.target,
                topicId: v,
                topicTitle: topic?.title ?? '',
              },
            })
          }}
        >
          <option value={AUTHORING_NEW_TOPIC}>
            {topicDisabled && !draft.target.areaId
              ? 'Zuerst Lernbereich wählen'
              : '— Neues Thema —'}
          </option>
          {topics.map((t) => (
            <option key={t.id} value={t.id}>
              {t.title}
            </option>
          ))}
        </select>
      </div>

      {isNewTopic && (
        <div className="field">
          <label className="field__label" htmlFor="ta-topic-title">
            Titel für neues Thema
          </label>
          <input
            id="ta-topic-title"
            className="answer-input__field"
            value={draft.target.topicTitle}
            placeholder="z. B. Mondphasen sortieren"
            onChange={(e) =>
              setDraft({
                ...draft,
                target: { ...draft.target, topicId: '', topicTitle: e.target.value },
              })
            }
          />
        </div>
      )}

      <p className="muted small">
        Pack- und Themen-IDs werden intern gesetzt und erscheinen erst beim Code-Export.
      </p>
    </div>
  )
}

function ElementPropsForm({
  draft,
  setDraft,
}: {
  draft: DraftAuthoringTask
  setDraft: (d: DraftAuthoringTask) => void
}) {
  const type = draft.element.type
  const field = (key: string, label: string, multiline = false) => (
    <div className="field" key={key}>
      <label className="field__label" htmlFor={`prop-${key}`}>
        {label}
      </label>
      {multiline ? (
        <textarea
          id={`prop-${key}`}
          rows={3}
          value={propStr(draft, key)}
          onChange={(e) => setDraft(setProp(draft, key, e.target.value))}
        />
      ) : (
        <input
          id={`prop-${key}`}
          value={propStr(draft, key)}
          onChange={(e) => setDraft(setProp(draft, key, e.target.value))}
        />
      )}
    </div>
  )

  switch (type) {
    case 'value':
      return (
        <>
          {field('value', 'Richtiger Wert')}
          <div className="field">
            <label className="field__label" htmlFor="prop-ak">
              Antwortart
            </label>
            <select
              id="prop-ak"
              value={propStr(draft, 'answerKind', 'integer')}
              onChange={(e) => setDraft(setProp(draft, 'answerKind', e.target.value))}
            >
              <option value="integer">Ganzzahl</option>
              <option value="decimal">Dezimal</option>
            </select>
          </div>
        </>
      )
    case 'text':
      return field('accepted', 'Akzeptierte Antworten (Zeile oder Komma)', true)
    case 'fraction':
      return (
        <>
          {field('num', 'Zähler')}
          {field('den', 'Nenner')}
        </>
      )
    case 'choicePick':
      return (
        <>
          {field('choices', 'Optionen (eine pro Zeile)', true)}
          {field('correct', 'Richtige Option (Text)')}
        </>
      )
    case 'multiSelect':
      return (
        <>
          {field('choices', 'Optionen (eine pro Zeile)', true)}
          {field('correct', 'Richtige Optionen (Zeile/Komma)', true)}
        </>
      )
    case 'numberLine':
    case 'numberLineThermometer':
      return (
        <>
          {field('min', 'Min')}
          {field('max', 'Max')}
          {field('step', 'Schrittweite')}
          {field('value', 'Richtiger Wert')}
        </>
      )
    case 'dragDropSort':
      return (
        <>
          {field('items', 'Elemente (eine pro Zeile)', true)}
          {field('correctOrder', 'Korrekte Reihenfolge (Indizes 0-basiert, Komma)')}
        </>
      )
    case 'dragDropSlots':
      return (
        <>
          {field('items', 'Blöcke (eine pro Zeile)', true)}
          {field('correctSlots', 'Korrekte Slot-Indizes (0-basiert, Komma)')}
        </>
      )
    case 'digitGrid':
      return (
        <>
          {field('a', 'Operand a')}
          {field('b', 'Operand b')}
          {field('operator', 'Operator (+ oder −)')}
          {field('value', 'Ergebnis')}
        </>
      )
    case 'coordinateClick': {
      const pointCount = Math.max(
        1,
        Math.min(12, Math.floor(Number(draft.element.props.pointCount ?? 1)) || 1),
      )
      const rawPoints = Array.isArray(draft.element.props.points)
        ? (draft.element.props.points as Array<{ x: number; y: number }>)
        : []
      let points = rawPoints.filter(
        (p) => Number.isFinite(p.x) && Number.isFinite(p.y),
      )
      if (points.length === 0) {
        const x = Number(propStr(draft, 'x', '2'))
        const y = Number(propStr(draft, 'y', '3'))
        points = Number.isFinite(x) && Number.isFinite(y) ? [{ x, y }] : [{ x: 2, y: 3 }]
      }
      while (points.length < pointCount) {
        points = [...points, { x: points.length, y: 0 }]
      }
      if (points.length > pointCount) points = points.slice(0, pointCount)

      const setPoints = (next: Array<{ x: number; y: number }>) => {
        const clipped = next.slice(0, pointCount)
        setDraft({
          ...draft,
          element: {
            ...draft.element,
            props: {
              ...draft.element.props,
              pointCount,
              points: clipped,
              x: clipped[0]?.x ?? 0,
              y: clipped[0]?.y ?? 0,
            },
          },
        })
      }

      return (
        <>
          <div className="field">
            <label className="field__label" htmlFor="ta-point-count">
              Anzahl Punkte
            </label>
            <input
              id="ta-point-count"
              className="answer-input__field"
              type="number"
              min={1}
              max={12}
              value={pointCount}
              onChange={(e) => {
                const n = Math.max(1, Math.min(12, Math.floor(Number(e.target.value)) || 1))
                let next = points.slice(0, n)
                while (next.length < n) next = [...next, { x: next.length, y: 0 }]
                setDraft({
                  ...draft,
                  element: {
                    ...draft.element,
                    props: {
                      ...draft.element.props,
                      pointCount: n,
                      points: next,
                      x: next[0]?.x ?? 0,
                      y: next[0]?.y ?? 0,
                    },
                  },
                })
              }}
            />
          </div>
          <p className="muted small">
            Tippe die Lösungspunkte auf dem Gitter
            {pointCount > 1 ? ` (${pointCount} Stück, Reihenfolge egal)` : ''}.
            Erneutes Tippen auf einen Punkt entfernt ihn.
          </p>
          <CoordinateClick
            xRange={[-5, 8]}
            yRange={[-5, 8]}
            maxPoints={pointCount}
            value={pointCount === 1 ? points[0]! : null}
            onChange={(point) => setPoints([point])}
            points={points}
            onChangePoints={setPoints}
            instruction={
              pointCount > 1
                ? `Setze ${pointCount} Lösungspunkte:`
                : 'Tippe den gesuchten Punkt:'
            }
          />
          <p className="muted small">
            Aktuell:{' '}
            {points.map((p) => `(${p.x}|${p.y})`).join(', ') || '—'}
          </p>
        </>
      )
    }
    case 'coordinateDraw': {
      const scene =
        parseCoordinateScene(draft.element.props.solutionScene) ??
        emptyCoordinateScene({
          objects: [
            { id: 'sol-line', kind: 'line', x1: 0, y1: 0, x2: 1, y2: 1 },
          ],
        })
      return (
        <>
          <p className="muted small">
            Zeichne die Musterlösung: Geraden, Strecken, Halbgeraden, Punkte und
            Texte. Schüler bekommen dasselbe Werkzeug.
          </p>
          <CoordinateGraphEditor
            scene={scene}
            onChange={(solutionScene: CoordinateScene) =>
              setDraft({
                ...draft,
                element: {
                  ...draft.element,
                  props: { ...draft.element.props, solutionScene },
                },
              })
            }
            instruction="Musterlösung im Koordinatensystem zeichnen:"
          />
        </>
      )
    }
    case 'angleProtractor':
      return (
        <>
          <div className="field">
            <label className="field__label" htmlFor="prop-mode">
              Modus
            </label>
            <select
              id="prop-mode"
              value={propStr(draft, 'mode', 'measure')}
              onChange={(e) => setDraft(setProp(draft, 'mode', e.target.value))}
            >
              <option value="measure">Winkel messen und eintragen</option>
              <option value="draw">Winkel einstellen (Schenkel drehen)</option>
            </select>
          </div>
          {field('angle', 'Winkel in ° (ganzzahlig, 1–179)')}
          {field('startAngle', 'Drehung des ersten Schenkels in °')}
          {field('tolerance', 'Toleranz in °')}
        </>
      )
    case 'rulerMeasure':
      return (
        <>
          <div className="field">
            <label className="field__label" htmlFor="prop-mode">
              Modus
            </label>
            <select
              id="prop-mode"
              value={propStr(draft, 'mode', 'measure')}
              onChange={(e) => setDraft(setProp(draft, 'mode', e.target.value))}
            >
              <option value="measure">Strecke messen und eintragen</option>
              <option value="draw">Strecke abtragen (Endpunkt ziehen)</option>
            </select>
          </div>
          {field('lengthCm', 'Länge in cm (0,5–12, Schritt 0,1)')}
          {field('angle', 'Neigung der Strecke in ° (−15 bis 15)')}
          {field('tolerance', 'Toleranz in cm')}
        </>
      )
    case 'meterRead':
      return (
        <>
          <div className="field">
            <label className="field__label" htmlFor="prop-instrument">
              Messgerät
            </label>
            <select
              id="prop-instrument"
              value={propStr(draft, 'instrument', 'amperemeter')}
              onChange={(e) => setDraft(setProp(draft, 'instrument', e.target.value))}
            >
              <option value="amperemeter">Amperemeter (Bogenskala)</option>
              <option value="voltmeter">Voltmeter (Bogenskala)</option>
              <option value="kraftmesser">Kraftmesser (Federwaage)</option>
              <option value="thermometer">Thermometer (Flüssigkeitssäule)</option>
            </select>
          </div>
          <div className="field">
            <label className="field__label" htmlFor="prop-mode">
              Modus
            </label>
            <select
              id="prop-mode"
              value={propStr(draft, 'mode', 'read')}
              onChange={(e) => setDraft(setProp(draft, 'mode', e.target.value))}
            >
              <option value="read">Wert ablesen und eintragen</option>
              <option value="set">Zeiger auf den Wert ziehen</option>
            </select>
          </div>
          {field('min', 'Skalenanfang (min)')}
          {field('max', 'Skalenende (max)')}
          {field('majorStep', 'Hauptstrich-Abstand (beschriftet)')}
          {field('minorStep', 'Nebenstrich-Abstand (kleinste Teilung)')}
          {field('unit', 'Einheit auf der Skala (z. B. A, V, N, °C)')}
          {field('value', 'Wert (Zeigerstand bzw. gesuchter Wert)')}
          {field('tolerance', 'Toleranz (leer = halbe Teilung)')}
          {field('range', 'Messbereich-Beschriftung (optional)')}
          {propStr(draft, 'mode', 'read') === 'set' && field('startValue', 'Startwert (leer = Skalenanfang)')}
          {field('otherMax', 'Zweite Skala: Ende (optional, nur Bogenskala, Skala startet bei 0)')}
          {field('otherMajorStep', 'Zweite Skala: Hauptstrich-Abstand')}
          {field('otherMinorStep', 'Zweite Skala: Nebenstrich-Abstand')}
        </>
      )
    case 'stopwatch': {
      const swMode = propStr(draft, 'mode', 'read')
      const swKind = propStr(draft, 'animKind', 'move')
      return (
        <>
          <div className="field">
            <label className="field__label" htmlFor="prop-mode">
              Modus
            </label>
            <select
              id="prop-mode"
              value={swMode}
              onChange={(e) => setDraft(setProp(draft, 'mode', e.target.value))}
            >
              <option value="read">Zeit an der Stoppuhr ablesen und eintragen</option>
              <option value="set">Zeiger auf die Zeit ziehen</option>
              <option value="measure">Ablauf live mit der Stoppuhr messen</option>
            </select>
          </div>
          {field('resolution', 'Teilung der Sekundenskala in s (0,2 oder 0,1; leer = 0,2)')}
          {swMode !== 'measure' && field('value', 'Zeit in s (Zeigerstand bzw. gesuchte Zeit, z. B. 95,3)')}
          {swMode === 'measure' && field('duration', 'Dauer des Ablaufs in s (1,5–120)')}
          {swMode === 'measure' && (
            <div className="field">
              <label className="field__label" htmlFor="prop-animKind">
                Ablauf
              </label>
              <select
                id="prop-animKind"
                value={swKind}
                onChange={(e) => setDraft(setProp(draft, 'animKind', e.target.value))}
              >
                <option value="move">Gleichförmige Bewegung zwischen zwei Marken</option>
                <option value="fall">Fallende / rollende Kugel</option>
                <option value="pendulum">Pendel (n Perioden)</option>
                <option value="signal">Blitz und Knall (Laufzeit)</option>
              </select>
            </div>
          )}
          {swMode === 'measure' && (swKind === 'move' || swKind === 'fall') && field('distanceLabel', 'Beschriftung der Strecke (z. B. s = 20 m, höchstens 14 Zeichen)')}
          {swMode === 'measure' && swKind === 'fall' && field('rolling', 'Kugel rollt eine Rampe hinab (ja oder leer)')}
          {swMode === 'measure' && swKind === 'pendulum' && field('periods', 'Anzahl der Perioden (1–20)')}
          {swMode === 'measure' && swKind === 'signal' && field('labelA', 'Beschriftung Lampe (leer = Lichtblitz, höchstens 12 Zeichen)')}
          {swMode === 'measure' && swKind === 'signal' && field('labelB', 'Beschriftung Schall (leer = Knall, höchstens 12 Zeichen)')}
          {field('tolerance', 'Toleranz in s (leer = halbe Teilung bzw. 0,3 s beim Messen)')}
        </>
      )
    }
    case 'rayDiagram':
      return (
        <>
          <div className="field">
            <label className="field__label" htmlFor="prop-element">
              Element
            </label>
            <select
              id="prop-element"
              value={propStr(draft, 'element', 'convexLens')}
              onChange={(e) => setDraft(setProp(draft, 'element', e.target.value))}
            >
              <option value="convexLens">Sammellinse</option>
              <option value="planeMirror">Ebener Spiegel</option>
              <option value="concaveMirror">Hohlspiegel</option>
            </select>
          </div>
          <div className="field">
            <label className="field__label" htmlFor="prop-mode">
              Modus
            </label>
            <select
              id="prop-mode"
              value={propStr(draft, 'mode', 'construct')}
              onChange={(e) => setDraft(setProp(draft, 'mode', e.target.value))}
            >
              <option value="construct">Strahlen vervollständigen</option>
              <option value="image">Bildpunkt markieren</option>
            </select>
          </div>
          {field('objectDistance', 'Gegenstandsweite in Kästchen (1–10)')}
          {field('objectHeight', 'Gegenstandshöhe in Kästchen (1–5)')}
          {field('focalLength', 'Brennweite in Kästchen (nicht beim ebenen Spiegel; nie gleich der Gegenstandsweite)')}
          {field('rays', 'Strahlen (nur Konstruktion): parallel, focal, central – beim ebenen Spiegel: reflection')}
          {field('hits', 'Ebener Spiegel: Auftreffhöhen je Strahl, mit Komma getrennt')}
          {field('showNormal', 'Einfallslot zeigen (ja oder leer, nur ebener Spiegel)')}
          {field('pointTolerance', 'Toleranz Bildpunkt in Kästchen (leer = 1)')}
          {field('angleTolerance', 'Toleranz Strahlrichtung in Grad (leer = 6)')}
        </>
      )
    case 'circuitBuild':
      return (
        <>
          {field('cols', 'Steckbrett: Spalten (2–6, leer = 4)')}
          {field('rows', 'Steckbrett: Zeilen (2–5, leer = 3)')}
          {field('stock', 'Vorrat, ein Bauteil je Zeile: Art Kennung [Label]. Arten: battery lamp switch button changeover resistor ammeter voltmeter buzzer motor led fuse wire corner tee', true)}
          {field('requires', 'Prüfregeln, eine je Zeile: closedLoop L1 · series A1 L1 · parallel V1 L1 · logic AND S1 S2 -> L1 · switchControls S1 L2 only · uses S1 · noShortCircuit', true)}
          {field('reference', 'Referenzlösung, eine Kachel je Zeile: Kennung Spalte Zeile [Drehung 0–3] [on]; Spalte/Zeile ab 0', true)}
          {field('liveSim', 'Lampen leuchten beim Bauen (leer = ja, „nein“ schaltet ab)')}
        </>
      )
    case 'fractionWall':
      return (
        <>
          <div className="field">
            <label className="field__label" htmlFor="prop-mode">
              Modus
            </label>
            <select
              id="prop-mode"
              value={propStr(draft, 'mode', 'equivalent')}
              onChange={(e) => setDraft(setProp(draft, 'mode', e.target.value))}
            >
              <option value="equivalent">Gleichwertige Brüche finden</option>
              <option value="compare">Größeren Bruch wählen</option>
            </select>
          </div>
          {field('rows', 'Reihen (Anzahl der Teile, aufsteigend, 1–12, mit Komma getrennt)')}
          {propStr(draft, 'mode', 'equivalent') === 'compare' ? (
            <>
              {field('aNum', 'Bruch A: Zähler')}
              {field('aDen', 'Bruch A: Nenner (muss eine Reihe sein)')}
              {field('bNum', 'Bruch B: Zähler')}
              {field('bDen', 'Bruch B: Nenner (muss eine Reihe sein)')}
            </>
          ) : (
            <>
              {field('num', 'Zähler des vorgegebenen Bruchs')}
              {field('den', 'Nenner des vorgegebenen Bruchs (muss eine Reihe sein)')}
            </>
          )}
        </>
      )
    case 'ratioBar':
      return (
        <>
          <div className="field">
            <label className="field__label" htmlFor="prop-mode">
              Modus
            </label>
            <select
              id="prop-mode"
              value={propStr(draft, 'mode', 'colour')}
              onChange={(e) => setDraft(setProp(draft, 'mode', e.target.value))}
            >
              <option value="colour">Felder färben</option>
              <option value="split">Gesamtmenge aufteilen</option>
            </select>
          </div>
          {field('ratioA', 'Verhältnis: erste Zahl (A)')}
          {field('ratioB', 'Verhältnis: zweite Zahl (B)')}
          {field('labelA', 'Name von A (höchstens 12 Zeichen, z. B. Saft)')}
          {field('labelB', 'Name von B (höchstens 12 Zeichen, z. B. Wasser)')}
          {propStr(draft, 'mode', 'colour') === 'split' ? (
            <>
              {field('total', 'Gesamtmenge (Anteile müssen auf höchstens zwei Dezimalstellen aufgehen)')}
              {field('unit', 'Einheit (z. B. ml)')}
            </>
          ) : (
            field('segments', 'Anzahl der Felder (4–12, ein Vielfaches von A + B)')
          )}
        </>
      )
    case 'treeDiagram':
      return (
        <>
          {field('level1', '1. Stufe: Ergebnisse, durch Komma getrennt (2–3, je höchstens 6 Zeichen)')}
          {field('level2', '2. Stufe: Ergebnisse (leer = nur eine Stufe)')}
          {field('probabilities', 'Wert für jeden Zweig, eine Zeile je „Nummer = Wert“: 0, 1 (1. Stufe), 0.0, 0.1, 1.0, … (2. Stufe). Geschwister ergeben zusammen 1.', true)}
          {field('blankBranches', 'Zweige, die die Lernenden ausfüllen (Nummern, durch Komma getrennt)')}
          {field('blankLeaves', 'Pfade (Enden), die die Lernenden ausfüllen: Produkt entlang des Pfads (nur bei zwei Stufen)')}
          {field('rootLabel', 'Beschriftung am Start (optional)')}
        </>
      )
    case 'symmetryDraw':
      return (
        <>
          {field('cols', 'Spalten des Gitters (4 bis 12)')}
          {field('rows', 'Zeilen des Gitters (4 bis 12)')}
          <div className="field">
            <label className="field__label" htmlFor="prop-axisKind">
              Symmetrie
            </label>
            <select
              id="prop-axisKind"
              value={propStr(draft, 'axisKind', 'vertical')}
              onChange={(e) => setDraft(setProp(draft, 'axisKind', e.target.value))}
            >
              <option value="vertical">Senkrechte Spiegelachse</option>
              <option value="horizontal">Waagerechte Spiegelachse</option>
              <option value="diagonal">Diagonale Spiegelachse (quadratisches Gitter)</option>
              <option value="point">Punktsymmetrie (Symmetriezentrum)</option>
            </select>
          </div>
          {propStr(draft, 'axisKind', 'vertical') === 'point' ? (
            <>
              {field('pointX', 'Symmetriezentrum: Gitterlinie von links (1 bis Spalten − 1)')}
              {field('pointY', 'Symmetriezentrum: Gitterlinie von oben (1 bis Zeilen − 1)')}
            </>
          ) : propStr(draft, 'axisKind', 'vertical') === 'diagonal' ? null : (
            field('at', 'Achse auf der Gitterlinie Nr. (1 = zwischen Spalte/Zeile 0 und 1; die Achse liegt zwischen den Feldern)')
          )}
          {field('given', 'Vorgegebene Felder als „Spalte,Zeile“ (ab 0 gezählt), getrennt durch Semikolon oder Zeilenumbruch. Alle auf einer Seite der Achse.', true)}
        </>
      )
    case 'clock':
      return (
        <>
          <div className="field">
            <label className="field__label" htmlFor="prop-mode">
              Modus
            </label>
            <select
              id="prop-mode"
              value={propStr(draft, 'mode', 'setTime')}
              onChange={(e) => setDraft(setProp(draft, 'mode', e.target.value))}
            >
              <option value="setTime">Uhrzeit einstellen</option>
              <option value="angle">Winkel zwischen den Zeigern einstellen</option>
            </select>
          </div>
          {propStr(draft, 'mode', 'setTime') === 'angle' ? (
            <>
              {field('angle', 'Winkel zwischen den Zeigern in ° (größer als 0 und höchstens 180)')}
              {field('exampleTime', 'Beispiel-Uhrzeit für die Musterlösung (z. B. 4:00, leer = automatisch)')}
              {field('tolerance', 'Erlaubte Abweichung in ° (leer = 2,5)')}
            </>
          ) : (
            field('time', 'Gesuchte Uhrzeit (z. B. 7:25, nicht 12:00; die Uhr ist analog, 7:25 und 19:25 gelten gleich)')
          )}
          {field('minuteSnap', 'Schrittweite des Minutenzeigers (1 oder 5; leer = 5)')}
        </>
      )
    case 'curveDraw':
      return (
        <>
          {field('xLabel', 'Titel der x-Achse mit Einheit, z. B. „Zeit t in s“ (höchstens 28 Zeichen)')}
          {field('xMin', 'x-Achse: Anfang')}
          {field('xMax', 'x-Achse: Ende')}
          {field('xStep', 'x-Achse: Schrittweite (2–24 Schritte)')}
          {field('yLabel', 'Titel der y-Achse mit Einheit, z. B. „Strecke s in m“ (höchstens 28 Zeichen)')}
          {field('yMin', 'y-Achse: Anfang')}
          {field('yMax', 'y-Achse: Ende')}
          {field('yStep', 'y-Achse: Schrittweite (2–24 Schritte)')}
          <div className="field">
            <label className="field__label" htmlFor="prop-checkMode">
              Prüfung
            </label>
            <select
              id="prop-checkMode"
              value={propStr(draft, 'checkMode', 'target')}
              onChange={(e) => setDraft(setProp(draft, 'checkMode', e.target.value))}
            >
              <option value="target">Sollkurve (Punkte) mit Toleranzband, Merkmale zusätzlich</option>
              <option value="features">Nur Merkmale (Punkte sind die Beispielkurve)</option>
            </select>
          </div>
          {field('points', 'Punkte der Soll- bzw. Beispielkurve, einer pro Zeile als „x = y“ (x streng steigend, mit linearer Verbindung)', true)}
          {field('features', 'Merkmale, eines pro Zeile: „steigend 0-40“, „fallend 60-100“, „maximum 50 ±5“, „minimum 20 ±3“, „hochpunkte 1“, „durch 0 | 0“, „start 80“, „ende 24 ±3“, „naehert 24 ±2“, „waagerecht 7-13“', true)}
          {field('tolerance', 'Toleranz in y-Einheiten (leer = 6 % der y-Achse)')}
          {field('keyXs', 'Zusätzliche Prüf-x-Werte, durch Leerzeichen getrennt (z. B. Beginn eines Plateaus; optional)')}
          {field('coverage', 'Abdeckung des x-Bereichs in Prozent (leer = 90)')}
        </>
      )
    case 'pieChart':
      return (
        <>
          {field('items', 'Kategorien mit ihrem Anteil in Prozent, eine pro Zeile als „Name = Prozent“ (2–5, Name höchstens 14 Zeichen, zusammen 100). Die Daten (Tabelle mit Anzahlen oder Prozenten) müssen in der Aufgabenfigur stehen.', true)}
          {field('snapPercent', 'Schrittweite in Prozent (2, 4, 5 oder 10; leer = 5)')}
          {field('tolerance', 'Erlaubte Abweichung je Sektor in Prozent (leer = halbe Schrittweite)')}
        </>
      )
    case 'barChart':
      return (
        <>
          {field('items', 'Kategorien mit dem richtigen Wert, eine pro Zeile als „Name = Wert“ (2–6, Name höchstens 14 Zeichen). Die Daten müssen in der Aufgabenfigur (Tabelle oder Strichliste) stehen.', true)}
          {field('yMax', 'Ende der y-Achse (ein Vielfaches der Schrittweite)')}
          {field('step', 'Schrittweite der Gitterlinien (Balken rasten darauf ein)')}
          {field('yLabel', 'Titel der y-Achse, z. B. „Anzahl Kinder“ (optional, höchstens 24 Zeichen)')}
        </>
      )
    case 'numberLineMulti':
      return (
        <>
          {field('min', 'Anfang der Zahlengeraden')}
          {field('max', 'Ende der Zahlengeraden')}
          {field('step', 'Schrittweite der Striche (Ende − Anfang muss ein Vielfaches sein)')}
          {field('snap', 'Raster fürs Einrasten (leer = halbe Schrittweite)')}
          {field('labelEvery', 'Zahl an jedem wievielten Strich (leer = automatisch)')}
          {field('items', 'Zahlen zum Einordnen, eine pro Zeile als „Anzeige = Wert“ (2–5, Anzeige höchstens 7 Zeichen)', true)}
        </>
      )
    case 'divideTool':
      return (
        <>
          <div className="field">
            <label className="field__label" htmlFor="prop-shape">
              Form
            </label>
            <select
              id="prop-shape"
              value={propStr(draft, 'shape', 'circle')}
              onChange={(e) => setDraft(setProp(draft, 'shape', e.target.value))}
            >
              <option value="bar">Streifen (Schokolade)</option>
              <option value="circle">Kreis (Pizza)</option>
            </select>
          </div>
          {field('count', 'Anzahl der Ganzen (1–4)')}
          {field('persons', 'Anzahl der Personen (2–6)')}
          {field('objectName', 'Name des Ganzen (Einzahl, z. B. Pizza)')}
        </>
      )
    case 'fractionModel':
      return (
        <>
          <div className="field">
            <label className="field__label" htmlFor="prop-shape">
              Form
            </label>
            <select
              id="prop-shape"
              value={propStr(draft, 'shape', 'bar')}
              onChange={(e) => setDraft(setProp(draft, 'shape', e.target.value))}
            >
              <option value="bar">Streifen</option>
              <option value="circle">Kreis</option>
            </select>
          </div>
          {field('num', 'Zähler (gefärbte Teile)')}
          {field('den', 'Nenner (Teile insgesamt, 2–12)')}
          <div className="field">
            <label className="field__label" htmlFor="prop-allowEquivalent">
              Gleichwertige Brüche (z. B. 2/4 für 1/2)
            </label>
            <select
              id="prop-allowEquivalent"
              value={draft.element.props.allowEquivalent === false ? 'no' : 'yes'}
              onChange={(e) => setDraft(setProp(draft, 'allowEquivalent', e.target.value !== 'no'))}
            >
              <option value="yes">erlaubt</option>
              <option value="no">nur dieser Nenner</option>
            </select>
          </div>
        </>
      )
    case 'paramSlider':
      return (
        <ParamSliderAuthorForm draft={draft} setDraft={setDraft} />
      )
    default:
      return null
  }
}

type SliderRow = {
  id: string
  label: string
  min: number
  max: number
  step: number
  correct: number
}

function readSliderRows(draft: DraftAuthoringTask): SliderRow[] {
  const raw = draft.element.props.sliders
  if (Array.isArray(raw) && raw.length) {
    return raw.map((r) => {
      const row = r as Record<string, unknown>
      return {
        id: String(row.id ?? 'p'),
        label: String(row.label ?? row.id ?? 'p'),
        min: Number(row.min ?? 0),
        max: Number(row.max ?? 10),
        step: Number(row.step ?? 1) || 1,
        correct: Number(row.correct ?? 0),
      }
    })
  }
  // Legacy single-param drafts
  const id = String(draft.element.props.paramId ?? 'm')
  return [
    {
      id,
      label: String(draft.element.props.paramLabel ?? id),
      min: Number(draft.element.props.min ?? 0),
      max: Number(draft.element.props.max ?? 10),
      step: Number(draft.element.props.step ?? 1) || 1,
      correct: Number(draft.element.props.correct ?? 0),
    },
  ]
}

function ParamSliderAuthorForm({
  draft,
  setDraft,
}: {
  draft: DraftAuthoringTask
  setDraft: (d: DraftAuthoringTask) => void
}) {
  const previewRaw = String(draft.element.props.preview ?? 'linear')
  const previewOk = FUNCTION_PREVIEW_OPTIONS.some((o) => o.id === previewRaw)
  const preview = (previewOk ? previewRaw : 'linear') as FunctionPreviewKind
  const rows = readSliderRows(draft)

  const setSliders = (sliders: SliderRow[], nextPreview = preview) => {
    setDraft({
      ...draft,
      element: {
        ...draft.element,
        props: {
          ...draft.element.props,
          preview: nextPreview,
          sliders,
        },
      },
    })
  }

  return (
    <>
      <div className="field">
        <label className="field__label" htmlFor="ta-fn-preview">
          Live-Vorschau (Funktionsgraph)
        </label>
        <select
          id="ta-fn-preview"
          className="answer-input__field"
          value={preview}
          onChange={(e) => {
            const next = e.target.value as FunctionPreviewKind
            const defaults = defaultSliderParamsForPreview(next)
            setSliders(defaults, next)
          }}
        >
          {FUNCTION_PREVIEW_OPTIONS.map((o) => (
            <option key={o.id} value={o.id}>
              {o.label}
            </option>
          ))}
        </select>
      </div>
      <p className="muted small">
        Schüler stellen die Parameter per Slider; der Graph aktualisiert sich live.
      </p>
      {rows.map((row, idx) => (
        <div className="task-authoring__grid" key={`${row.id}-${idx}`}>
          <div className="field">
            <label className="field__label">ID</label>
            <input
              value={row.id}
              onChange={(e) => {
                const next = [...rows]
                next[idx] = { ...row, id: e.target.value }
                setSliders(next)
              }}
            />
          </div>
          <div className="field">
            <label className="field__label">Label</label>
            <input
              value={row.label}
              onChange={(e) => {
                const next = [...rows]
                next[idx] = { ...row, label: e.target.value }
                setSliders(next)
              }}
            />
          </div>
          <div className="field">
            <label className="field__label">Min</label>
            <input
              value={String(row.min)}
              onChange={(e) => {
                const next = [...rows]
                next[idx] = { ...row, min: Number(e.target.value) }
                setSliders(next)
              }}
            />
          </div>
          <div className="field">
            <label className="field__label">Max</label>
            <input
              value={String(row.max)}
              onChange={(e) => {
                const next = [...rows]
                next[idx] = { ...row, max: Number(e.target.value) }
                setSliders(next)
              }}
            />
          </div>
          <div className="field">
            <label className="field__label">Schritt</label>
            <input
              value={String(row.step)}
              onChange={(e) => {
                const next = [...rows]
                next[idx] = { ...row, step: Number(e.target.value) || 1 }
                setSliders(next)
              }}
            />
          </div>
          <div className="field">
            <label className="field__label">Richtig</label>
            <input
              value={String(row.correct)}
              onChange={(e) => {
                const next = [...rows]
                next[idx] = { ...row, correct: Number(e.target.value) }
                setSliders(next)
              }}
            />
          </div>
        </div>
      ))}
    </>
  )
}
