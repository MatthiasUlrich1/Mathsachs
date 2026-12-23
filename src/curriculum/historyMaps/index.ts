import { deutschland1945 } from './deutschland1945'
import { europa } from './europa'
import { europa1815 } from './bund1815'
import { europa1871 } from './europa1871'
import { europa1914 } from './europa1914'
import { europa1929 } from './europa1929'
import { europa1956 } from './europa1956'
import { frankenreich814 } from './frankenreich'
import { griechenland } from './griechenland'
import { mitteleuropa } from './mitteleuropa'
import { mittelmeer } from './mittelmeer'
import { reichsteilung843 } from './verdun843'
import { roemischesReich117 } from './rom117'
import { sachsen } from './sachsen'
import { vorderasien } from './vorderasien'
import { welt } from './welt'
import type { HmMapData } from './types'

export type { HmMapData, HmPlace, HmRegion, HmSource } from './types'

const ALL: HmMapData[] = [
  mittelmeer,
  europa,
  mitteleuropa,
  welt,
  sachsen,
  griechenland,
  vorderasien,
  roemischesReich117,
  frankenreich814,
  reichsteilung843,
  europa1815,
  europa1871,
  europa1914,
  europa1929,
  deutschland1945,
  europa1956,
]

/** All maps and map states by id. */
export const HISTORY_MAPS: Readonly<Record<string, HmMapData>> = Object.fromEntries(ALL.map((m) => [m.id, m]))
