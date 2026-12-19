import type { Task, UserInput } from './types'
import {
  FW_ROLE_LABEL,
  fwBuildSpec,
  fwEvaluate,
  fwEmptyInput,
  type FwEdge,
  type FwNodeInput,
  type FwRole,
  type FwSpec,
} from '../lib/foodWebLogic'

export type { FwEdge, FwNodeInput, FwRole } from '../lib/foodWebLogic'

export interface FoodWebTaskInput {
  /** Say what the web is about, do not name the arrows. Spoiler-free. */
  question: string
  /**
   * 'chain': 2 to 5 organisms in the order of the flow (eaten first). Positions and the solution arrows (consecutive pairs)
   * are derived, `edges` can still be given. 'web' (default): 2 to 12 organisms, every one with a `level`.
   */
  variant?: 'chain' | 'web'
  /**
   * The organisms. `id`: short key without blanks. `label`: name on the card, 1 to 16 characters, unique.
   * `level`: row from the bottom (0 = lowest row); `col`: position on a 5-column grid (0 to 4, fractions allowed; give it for
   * every card of a row or for none, then the row is spread evenly). Cards must not overlap and no solution arrow may run over a
   * third card (the builder throws, move the card with `col`). The rows do not tell the roles: do not label them if roles are asked.
   */
  nodes: FwNodeInput[]
  /**
   * The arrows that have to be drawn, as `[eaten, eater]` (arrow from the one eaten to the one that eats it = direction of the
   * energy flow). Leave out for a roles-only task (and for a chain: then the consecutive pairs).
   */
  edges?: FwEdge[]
  /** Arrows that are accepted but not required ("draw at least these arrows": every required arrow, no wrong ones). */
  optionalEdges?: FwEdge[]
  /** Arrows that are drawn from the start and cannot be removed ("add the missing arrows"). They have to be part of `edges`. */
  givenEdges?: FwEdge[]
  /** Solution roles of ALL organisms: 'producer', 'consumer1', 'consumer2', 'consumer3', 'decomposer'. Adds the role question. */
  roles?: Record<string, FwRole>
  /** Role chips offered (default all five). */
  roleOptions?: FwRole[]
  /** Optional figure (e.g. a habitat picture). */
  visualContent?: string
  solution: string
  explanation: string
  /** Replaces the default instruction. Keep the sentence about the direction of the arrow. */
  instruction?: string
  dedupeKey?: string
}

const ARROW_RULE =
  'Ein Pfeil zeigt vom Gefressenen zum Fresser, also in Richtung des Energieflusses (Beute → Fresser).'

const defaultInstruction = (spec: FwSpec): string => {
  const draw = `${ARROW_RULE} Tippe erst das Lebewesen an, das gefressen wird, dann das Lebewesen, das es frisst, oder ziehe von einem zum anderen. Tippe auf einen Pfeil, um ihn zu entfernen.${
    spec.optional.length > 0 ? ' Du musst nicht jeden möglichen Pfeil zeichnen, aber keinen falschen.' : ''
  }${spec.given.length > 0 ? ' Einige Pfeile sind schon vorgegeben.' : ''}`
  const roles = 'Wähle ein Lebewesen und dann seine Rolle im Nahrungsnetz (oder zuerst die Rolle und dann die Lebewesen).'
  return spec.ask === 'edges' ? draw : spec.ask === 'roles' ? roles : `${draw} Im Bereich „Rollen“: ${roles.charAt(0).toLowerCase()}${roles.slice(1)}`
}

const answerOf = (spec: FwSpec): { edges: FwEdge[]; roles: Record<string, FwRole> } => ({
  edges: spec.required.filter((e) => !spec.given.some((g) => g[0] === e[0] && g[1] === e[1])).map((e) => [e[0], e[1]] as FwEdge),
  roles: { ...spec.roles },
})

/**
 * Food chain / food web: the learner draws the feeding arrows between organism cards and / or assigns the trophic roles
 * (Produzent, Konsument 1. bis 3. Ordnung, Destruent). Arrow convention: from the eaten to the eater (flow of energy), the default
 * instruction says so.
 *
 * Drawing: tap the eaten organism, then the eater (or drag from one card to the other, or Tab to a card, Enter, Tab to the
 * target, Enter). Tap an arrow to remove it. Roles: tap a card, then a role chip (or the chip first, then several cards).
 *
 * UserInput `{ kind: 'foodWeb', edges: [eaten, eater][], roles: { [id]: role } }`; empty = untouched (never an answer). The start state
 * shows only the cards (and `givenEdges`), never the solution.
 *
 * Check (all must hold): every required arrow is drawn, no arrow outside `edges` + `optionalEdges` (a reversed arrow counts as wrong
 * and is named in the feedback), every role is right. `grade` gives partial credit: (right arrows + right roles − wrong arrows) /
 * (arrows to draw + roles), never below 0. After checking the missing arrows are drawn dashed, wrong ones are crossed out and wrong
 * roles are corrected on the card.
 *
 * @example Wiese-Kette (chain): Gras, Heuschrecke, Frosch, Storch
 * ```ts
 * foodWebTask({
 *   question: 'Zeichne die Nahrungskette einer Wiese.',
 *   variant: 'chain',
 *   nodes: [
 *     { id: 'gras', label: 'Gras' },
 *     { id: 'heu', label: 'Heuschrecke' },
 *     { id: 'frosch', label: 'Frosch' },
 *     { id: 'storch', label: 'Storch' },
 *   ],
 *   solution: 'Gras → Heuschrecke → Frosch → Storch',
 *   explanation: 'Der Pfeil zeigt immer zum Fresser: Die Heuschrecke frisst Gras, der Frosch frisst die Heuschrecke, der Storch den Frosch.',
 * })
 * ```
 * @example Teich-Netz (web), at least the required arrows (Algen → Schnecke is allowed as well)
 * ```ts
 * foodWebTask({
 *   question: 'Zeichne das Nahrungsnetz eines Teichs.',
 *   nodes: [
 *     { id: 'alge', label: 'Algen', level: 0, col: 0.5 },
 *     { id: 'pest', label: 'Wasserpest', level: 0, col: 3 },
 *     { id: 'floh', label: 'Wasserfloh', level: 1, col: 0.5 },
 *     { id: 'schn', label: 'Schlammschnecke', level: 1, col: 3 },
 *     { id: 'rot', label: 'Rotauge', level: 2, col: 1.5 },
 *     { id: 'hecht', label: 'Hecht', level: 3, col: 2.5 },
 *   ],
 *   edges: [['alge', 'floh'], ['pest', 'schn'], ['floh', 'rot'], ['schn', 'rot'], ['rot', 'hecht']],
 *   optionalEdges: [['alge', 'schn']],
 *   givenEdges: [['rot', 'hecht']],
 *   solution: 'Algen → Wasserfloh → Rotauge → Hecht; Wasserpest → Schlammschnecke → Rotauge',
 *   explanation: 'Wasserfloh und Schnecke fressen Pflanzen, das Rotauge frisst beide, der Hecht frisst das Rotauge.',
 * })
 * ```
 * @example Rollen zuordnen (roles only; the cards stay where they are, no row labels)
 * ```ts
 * foodWebTask({
 *   question: 'Ordne jedem Lebewesen seine Rolle im Nahrungsnetz zu.',
 *   nodes: [
 *     { id: 'eiche', label: 'Eiche', level: 0 },
 *     { id: 'raupe', label: 'Raupe', level: 1 },
 *     { id: 'meise', label: 'Kohlmeise', level: 2 },
 *     { id: 'pilz', label: 'Hallimasch', level: 3 },
 *   ],
 *   roles: { eiche: 'producer', raupe: 'consumer1', meise: 'consumer2', pilz: 'decomposer' },
 *   solution: 'Eiche: Produzent; Raupe: Konsument 1. Ordnung; Kohlmeise: Konsument 2. Ordnung; Hallimasch: Destruent.',
 *   explanation: 'Produzenten bauen aus Licht organische Stoffe auf, Konsumenten fressen, Destruenten zersetzen Totes.',
 * })
 * ```
 */
export const foodWebTask = (input: FoodWebTaskInput): Task => {
  const spec = fwBuildSpec(input)
  const answer = answerOf(spec)
  const solutionText = input.solution
  return {
    question: input.question,
    answerKind: 'text',
    solution: solutionText,
    explanation: input.explanation,
    ...(input.dedupeKey?.trim() ? { dedupeKey: input.dedupeKey.trim() } : {}),
    ...(input.visualContent?.trim() ? { visualContent: input.visualContent } : {}),
    sampleAnswer: { kind: 'foodWeb', edges: answer.edges, roles: answer.roles },
    interactive: {
      type: 'foodWeb',
      props: {
        nodes: spec.nodes.map((n) => ({ ...n })),
        ask: spec.ask,
        ...(spec.given.length > 0 ? { givenEdges: spec.given.map((e) => [...e]) } : {}),
        ...(spec.ask !== 'edges' ? { roleOptions: [...spec.roleOptions] } : {}),
        // The solution is needed on screen only for the feedback after checking; TaskMedia passes it on only then.
        evalSpec: spec,
        instruction: input.instruction ?? defaultInstruction(spec),
      },
    },
    check: (a: UserInput) => a.kind === 'foodWeb' && fwEvaluate(spec, a).ok,
    grade: (a: UserInput) => {
      if (a.kind !== 'foodWeb') return { fraction: 0 }
      const ev = fwEvaluate(spec, a)
      return { fraction: ev.fraction, parts: ev.parts }
    },
  }
}

export { fwEmptyInput as foodWebEmptyInput, FW_ROLE_LABEL as FOOD_WEB_ROLE_LABEL }
