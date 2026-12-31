/** Geschichte-Ergänzungspool, Gruppe „Frühzeit, Antike, Grundlagen“ (10 Themen, freigegeben 31.12.2026). */
import type { GeschichteErgTopic } from './geschichteErgaenzung'
import { GESCHICHTE_ERG_FRUEH_TEIL1 } from './geschichteErgFruehTeil1'
import { GESCHICHTE_ERG_FRUEH_TEIL2 } from './geschichteErgFruehTeil2'

export const GESCHICHTE_ERG_FRUEH_TOPICS: readonly GeschichteErgTopic[] = [
  ...GESCHICHTE_ERG_FRUEH_TEIL1,
  ...GESCHICHTE_ERG_FRUEH_TEIL2,
]
