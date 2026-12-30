import {
  GYM_SACHSEN_PACK_ID,
  GYM_SACHSEN_PHYSIK_PACK_ID,
  GYM_SACHSEN_GESCHICHTE_PACK_ID,
  GYM_SACHSEN_BIOLOGIE_PACK_ID,
  GYM_SACHSEN_ANHALT_PACK_ID,
  SKS_SACHSEN_ANHALT_HS_PACK_ID,
  SKS_SACHSEN_ANHALT_RS_PACK_ID,
  OS_HS_PACK_ID,
  OS_RS_PACK_ID,
  applyCurriculumTombstones,
  mergeDeletedCurricula,
  compareSemver,
  mergePackUpdate,
  packNeedsUpdate,
  parseCurriculumPack,
  parseCurriculumPacksMap,
  parseDeletedCurricula,
  parseInstalledCurricula,
  type CurriculumPack,
  type DeletedCurriculum,
  type InstalledCurriculum,
} from './pack'
import { buildGymSachsenAnhaltPack } from './gymSachsenAnhaltPack'
import { buildOberschuleHsPack, buildOberschuleRsPack } from './oberschulePacks'
import { PHYSIK_LEHRPLAN_PACK_BUILDERS } from './physikLehrplanPacks'
import { BIOLOGIE_LEHRPLAN_PACK_BUILDERS } from './biologieLehrplanPacks'
import { GESCHICHTE_LEHRPLAN_PACK_BUILDERS } from './geschichteLehrplanPacks'
import { buildGymSachsenBiologiePack } from './biologieGymPack'
import { buildGymSachsenGeschichtePack } from './geschichteGymPack'
import { buildGymSachsenPhysikPack } from './physikGymPack'
import {
  buildSekundarschuleSachsenAnhaltHsPack,
  buildSekundarschuleSachsenAnhaltRsPack,
} from './sekundarschuleSachsenAnhaltPack'
import { buildGymSachsenSeed } from './seed'

export const INSTALLED_KEY = 'mathsachs.installedCurricula.v1'
export const DELETED_PACKS_KEY = 'mathsachs.deletedCurricula.v1'
export const packStorageKey = (id: string) => `mathsachs.curriculumPack.${id}.v1`
export const MIGRATED_KEY = 'mathsachs.curriculumMigrated.v1'
export const LOADED_KEY = 'mathsachs.loadedGrades.v1'

export interface CurriculumKv {
  getItem(key: string): string | null
  setItem(key: string, value: string): void
  removeItem(key: string): void
}

const memory = new Map<string, string>()

const memoryKv = (): CurriculumKv => ({
  getItem: (key) => (memory.has(key) ? memory.get(key)! : null),
  setItem: (key, value) => {
    memory.set(key, value)
  },
  removeItem: (key) => {
    memory.delete(key)
  },
})

export function resetCurriculumMemory(): void {
  memory.clear()
}

export function defaultCurriculumKv(): CurriculumKv {
  try {
    if (typeof localStorage !== 'undefined') return localStorage
  } catch {
    /* private mode */
  }
  return memoryKv()
}

const readJson = (kv: CurriculumKv, key: string): unknown => {
  const raw = kv.getItem(key)
  if (!raw) return null
  try {
    return JSON.parse(raw) as unknown
  } catch {
    return null
  }
}

export function listInstalledMeta(kv: CurriculumKv = defaultCurriculumKv()): InstalledCurriculum[] {
  return parseInstalledCurricula(readJson(kv, INSTALLED_KEY))
}

export function getInstalledPack(
  id: string,
  kv: CurriculumKv = defaultCurriculumKv(),
): CurriculumPack | null {
  return parseCurriculumPack(readJson(kv, packStorageKey(id)))
}

export function listInstalledPacks(kv: CurriculumKv = defaultCurriculumKv()): CurriculumPack[] {
  return listInstalledMeta(kv)
    .map((row) => getInstalledPack(row.id, kv))
    .filter((pack): pack is CurriculumPack => pack !== null)
}

export function listDeletedCurricula(
  kv: CurriculumKv = defaultCurriculumKv(),
): DeletedCurriculum[] {
  return parseDeletedCurricula(readJson(kv, DELETED_PACKS_KEY))
}

export function writeDeletedCurricula(
  rows: DeletedCurriculum[],
  kv: CurriculumKv = defaultCurriculumKv(),
): void {
  if (rows.length === 0) {
    kv.removeItem(DELETED_PACKS_KEY)
    return
  }
  kv.setItem(DELETED_PACKS_KEY, JSON.stringify(rows))
}

export function isPackInstalled(id: string, kv: CurriculumKv = defaultCurriculumKv()): boolean {
  return listInstalledMeta(kv).some((row) => row.id === id)
}

export function writeInstalledState(
  packs: CurriculumPack[],
  kv: CurriculumKv = defaultCurriculumKv(),
  now: number = Date.now(),
): InstalledCurriculum[] {
  const prev = new Map(listInstalledMeta(kv).map((row) => [row.id, row]))
  const meta: InstalledCurriculum[] = packs.map((pack) => {
    const old = prev.get(pack.id)
    const changed =
      !old ||
      old.version !== pack.version ||
      (Boolean(pack.contentHash) && old.contentHash !== pack.contentHash)
    return {
      id: pack.id,
      version: pack.version,
      // Bump on install/update so UI can show a sensible „Aktualisiert am“.
      installedAt: changed ? now : (old?.installedAt ?? now),
      contentHash: pack.contentHash,
    }
  })
  kv.setItem(INSTALLED_KEY, JSON.stringify(meta))
  for (const row of prev.keys()) {
    if (!packs.some((pack) => pack.id === row)) kv.removeItem(packStorageKey(row))
  }
  for (const pack of packs) kv.setItem(packStorageKey(pack.id), JSON.stringify(pack))
  return meta
}

export function installPack(
  pack: CurriculumPack,
  kv: CurriculumKv = defaultCurriculumKv(),
  now: number = Date.now(),
): CurriculumPack {
  const parsed = parseCurriculumPack(pack)
  if (!parsed) throw new Error('Ungültiges Lehrplan-Paket.')
  const existing = getInstalledPack(parsed.id, kv)
  const next = existing ? mergePackUpdate(existing, parsed) : parsed
  writeDeletedCurricula(
    listDeletedCurricula(kv).filter((row) => row.id !== next.id),
    kv,
  )
  writeInstalledState(
    [...listInstalledPacks(kv).filter((item) => item.id !== next.id), next],
    kv,
    now,
  )
  return next
}

export function removePack(
  id: string,
  kv: CurriculumKv = defaultCurriculumKv(),
  now: number = Date.now(),
): void {
  writeInstalledState(
    listInstalledPacks(kv).filter((item) => item.id !== id),
    kv,
  )
  writeDeletedCurricula(
    mergeDeletedCurricula(listDeletedCurricula(kv), [{ id, deletedAt: now }], now),
    kv,
  )
}

export async function bundledPackById(id: string): Promise<CurriculumPack | null> {
  if (id === GYM_SACHSEN_PACK_ID) return buildGymSachsenSeed()
  if (id === GYM_SACHSEN_PHYSIK_PACK_ID) return buildGymSachsenPhysikPack()
  if (id === GYM_SACHSEN_GESCHICHTE_PACK_ID) return buildGymSachsenGeschichtePack()
  if (id === GYM_SACHSEN_BIOLOGIE_PACK_ID) return buildGymSachsenBiologiePack()
  if (id === GYM_SACHSEN_ANHALT_PACK_ID) return buildGymSachsenAnhaltPack()
  if (id === SKS_SACHSEN_ANHALT_HS_PACK_ID) return buildSekundarschuleSachsenAnhaltHsPack()
  if (id === SKS_SACHSEN_ANHALT_RS_PACK_ID) return buildSekundarschuleSachsenAnhaltRsPack()
  if (id === OS_HS_PACK_ID) return buildOberschuleHsPack()
  if (id === OS_RS_PACK_ID) return buildOberschuleRsPack()
  const physik = PHYSIK_LEHRPLAN_PACK_BUILDERS.find((row) => row.id === id)
  if (physik) return physik.build()
  const biologie = BIOLOGIE_LEHRPLAN_PACK_BUILDERS.find((row) => row.id === id)
  if (biologie) return biologie.build()
  const geschichte = GESCHICHTE_LEHRPLAN_PACK_BUILDERS.find((row) => row.id === id)
  if (geschichte) return geschichte.build()
  return null
}

export async function installBundledGymSachsen(
  kv: CurriculumKv = defaultCurriculumKv(),
  now: number = Date.now(),
): Promise<CurriculumPack> {
  return installPack(await buildGymSachsenSeed(), kv, now)
}

export async function installBundledPack(
  id: string,
  kv: CurriculumKv = defaultCurriculumKv(),
  now: number = Date.now(),
): Promise<CurriculumPack> {
  const pack = await bundledPackById(id)
  if (!pack) throw new Error(`Unbekanntes Lehrplan-Paket „${id}“.`)
  return installPack(pack, kv, now)
}

/**
 * After an app update the installer still holds the previous pack JSON.
 * Replace installed packs with newer bundled copies (extras stay via merge).
 *
 * Also refreshes when the pack version is unchanged but contentHash drifted
 * (e.g. freigabe flip shipped without a version bump — users would otherwise
 * keep an old installed copy with released:false forever).
 */
export async function upgradeInstalledPacksFromBundled(
  kv: CurriculumKv = defaultCurriculumKv(),
  now: number = Date.now(),
  resolveBundled: (id: string) => Promise<CurriculumPack | null> = bundledPackById,
): Promise<CurriculumPack[]> {
  const upgraded: CurriculumPack[] = []
  for (const meta of listInstalledMeta(kv)) {
    const bundled = await resolveBundled(meta.id)
    if (!bundled) continue
    if (compareSemver(meta.version, bundled.version) > 0) continue
    if (packNeedsUpdate(meta.version, bundled.version)) {
      upgraded.push(installPack(bundled, kv, now))
      continue
    }
    const installed = getInstalledPack(meta.id, kv)
    const localHash = meta.contentHash ?? installed?.contentHash
    if (localHash && localHash !== bundled.contentHash) {
      upgraded.push(installPack(bundled, kv, now))
    }
  }
  return upgraded
}

export function readRawLoadedIds(kv: CurriculumKv = defaultCurriculumKv()): string[] | null {
  const raw = readJson(kv, LOADED_KEY)
  return Array.isArray(raw) ? raw.filter((item): item is string => typeof item === 'string') : null
}

export function hasCurriculumMigrationFlag(kv: CurriculumKv = defaultCurriculumKv()): boolean {
  return kv.getItem(MIGRATED_KEY) === '1'
}

export function markCurriculumMigrated(kv: CurriculumKv = defaultCurriculumKv()): void {
  kv.setItem(MIGRATED_KEY, '1')
}

export function shouldAutoInstallSeed(
  kv: CurriculumKv = defaultCurriculumKv(),
  hasPracticeHistory = false,
): boolean {
  if (isPackInstalled(GYM_SACHSEN_PACK_ID, kv) || hasCurriculumMigrationFlag(kv)) return false
  if (readRawLoadedIds(kv) !== null) return true
  return hasPracticeHistory
}

export async function migrateBundledCurriculumIfNeeded(
  kv: CurriculumKv = defaultCurriculumKv(),
  options?: { hasPracticeHistory?: boolean; now?: number },
): Promise<CurriculumPack | null> {
  if (isPackInstalled(GYM_SACHSEN_PACK_ID, kv)) {
    markCurriculumMigrated(kv)
    return getInstalledPack(GYM_SACHSEN_PACK_ID, kv)
  }
  if (!shouldAutoInstallSeed(kv, options?.hasPracticeHistory ?? false)) {
    markCurriculumMigrated(kv)
    return null
  }
  const pack = await installBundledGymSachsen(kv, options?.now)
  markCurriculumMigrated(kv)
  return pack
}

export function applySharedPacksToKv(
  state: {
    installedCurricula?: unknown
    curriculumPacks?: unknown
    deletedCurricula?: unknown
  },
  kv: CurriculumKv = defaultCurriculumKv(),
): void {
  const incomingPacks = parseCurriculumPacksMap(state.curriculumPacks)
  const incomingMeta = parseInstalledCurricula(state.installedCurricula)
  const applied = applyCurriculumTombstones(
    incomingPacks,
    incomingMeta,
    mergeDeletedCurricula(listDeletedCurricula(kv), parseDeletedCurricula(state.deletedCurricula)),
  )
  writeDeletedCurricula(applied.deleted, kv)
  const hadIncoming = Object.keys(incomingPacks).length > 0 || incomingMeta.length > 0
  if (!hadIncoming) return
  writeInstalledState(Object.values(applied.packs), kv)
}

export function snapshotPacksForSharedState(kv: CurriculumKv = defaultCurriculumKv()): {
  installedCurricula: InstalledCurriculum[]
  curriculumPacks: Record<string, CurriculumPack>
  deletedCurricula: DeletedCurriculum[]
} {
  const packs = listInstalledPacks(kv)
  return {
    installedCurricula: listInstalledMeta(kv),
    curriculumPacks: Object.fromEntries(packs.map((pack) => [pack.id, pack])),
    deletedCurricula: listDeletedCurricula(kv),
  }
}
