import { useEffect, useState } from 'react'
import { fetchCurriculumManifest, fetchCurriculumPack } from '../curriculum/catalog'
import {
  bundledPackById,
  installPack,
  listInstalledMeta,
  listInstalledPacks,
  removePack,
} from '../curriculum/install'
import { packNeedsUpdate, type ManifestPack } from '../curriculum/pack'
import { formatPackCardCopy } from '../curriculum/packDisplay'
import {
  ALL_FILTER,
  defaultRegionFilter,
  defaultSubjectFilter,
  filterPacks,
  gradeSectionHeading,
  normalizeSubject,
  packMatchesFilters,
  SCHULFORM_OPTIONS,
  uniqueRegions,
  uniqueSubjects,
} from '../curriculum/packFilters'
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
  OS_HS_PHYSIK_PACK_ID,
  OS_RS_PHYSIK_PACK_ID,
  GYM_SACHSEN_ANHALT_PHYSIK_PACK_ID,
  SKS_SACHSEN_ANHALT_HS_PHYSIK_PACK_ID,
  SKS_SACHSEN_ANHALT_RS_PHYSIK_PACK_ID,
  OS_HS_BIOLOGIE_PACK_ID,
  OS_RS_BIOLOGIE_PACK_ID,
  GYM_SACHSEN_ANHALT_BIOLOGIE_PACK_ID,
  SKS_SACHSEN_ANHALT_HS_BIOLOGIE_PACK_ID,
  SKS_SACHSEN_ANHALT_RS_BIOLOGIE_PACK_ID,
  OS_HS_GESCHICHTE_PACK_ID,
  OS_RS_GESCHICHTE_PACK_ID,
  GYM_SACHSEN_ANHALT_GESCHICHTE_PACK_ID,
  SKS_SACHSEN_ANHALT_HS_GESCHICHTE_PACK_ID,
  SKS_SACHSEN_ANHALT_RS_GESCHICHTE_PACK_ID,
  listVisibleGradeModules,
  type CurriculumModule,
} from '../curriculum/registry'

interface Props {
  loadedIds: string[]
  onLoad: (id: string, opts?: { activate?: boolean }) => Promise<void>
  onRemove: (id: string) => void
  onPacksChanged: () => void
  /** Lehrerprofil: Fach in die bevorzugten Fächer aufnehmen (Themen-Filter). */
  onEnsureSubject?: (subject: string) => void
  initialRegion?: string
  initialSchulform?: string
  /** Preferred subject from Lehrerprofil — defaults the Fach filter. */
  initialSubject?: string
}

/** Oberstufe / JGS 11–12 — nicht automatisch bei Install einblenden. */
export function isOberstufeGradeId(id: string): boolean {
  const n = id.toLowerCase()
  return (
    n.includes('jgs') ||
    n.includes('jahrgang') ||
    /klasse-1[12]\b/.test(n) ||
    /-(11|12)-(gk|lk)\b/.test(n)
  )
}

const FALLBACK_CATALOG: ManifestPack[] = [
  {
    id: GYM_SACHSEN_PACK_ID,
    title: 'Gymnasium Sachsen · Mathematik',
    region: 'Sachsen',
    school: 'Gymnasium',
    subject: 'Mathematik',
    version: '1.2.10',
    url: '',
    changelog: 'Mitgeliefert: Klassen 5–12 GK. Ohne Netz wird die lokale Fassung installiert.',
  },
  {
    id: GYM_SACHSEN_PHYSIK_PACK_ID,
    title: 'Gymnasium Sachsen · Physik',
    region: 'Sachsen',
    school: 'Gymnasium',
    subject: 'Physik',
    version: '3.0.0',
    url: '',
    changelog: 'Mitgeliefert: Klassen 6–12. Ohne Netz wird die lokale Fassung installiert.',
  },
  {
    id: GYM_SACHSEN_GESCHICHTE_PACK_ID,
    title: 'Gymnasium Sachsen · Geschichte',
    region: 'Sachsen',
    school: 'Gymnasium',
    subject: 'Geschichte',
    version: '2.0.1',
    url: '',
    changelog:
      'Mitgeliefert: Klassen 5–12 (Gk/Lk). Ohne Netz wird die lokale Fassung installiert.',
  },
  {
    id: GYM_SACHSEN_BIOLOGIE_PACK_ID,
    title: 'Gymnasium Sachsen · Biologie',
    region: 'Sachsen',
    school: 'Gymnasium',
    subject: 'Biologie',
    version: '1.1.0',
    url: '',
    changelog:
      'Mitgeliefert: Klassen 5–12 (Gk/Lk) mit Generatoren (Entwickler). Ohne Netz lokale Fassung.',
  },
  {
    id: GYM_SACHSEN_ANHALT_PACK_ID,
    title: 'Gymnasium Sachsen-Anhalt · Mathematik',
    region: 'Sachsen-Anhalt',
    school: 'Gymnasium',
    subject: 'Mathematik',
    version: '1.0.1',
    url: '',
    changelog:
      'Mitgeliefert: Klassen 5–10 und 11/12 gA. Ohne Netz wird die lokale Fassung installiert.',
  },
  {
    id: SKS_SACHSEN_ANHALT_HS_PACK_ID,
    title: 'Sekundarschule Sachsen-Anhalt · Mathematik · Hauptschulabschluss',
    region: 'Sachsen-Anhalt',
    school: 'Sekundarschule',
    subject: 'Mathematik',
    version: '1.0.1',
    url: '',
    changelog: 'Mitgeliefert: Klassen 5–9 (HSA). Ohne Netz wird die lokale Fassung installiert.',
  },
  {
    id: SKS_SACHSEN_ANHALT_RS_PACK_ID,
    title: 'Sekundarschule Sachsen-Anhalt · Mathematik · Realschulabschluss',
    region: 'Sachsen-Anhalt',
    school: 'Sekundarschule',
    subject: 'Mathematik',
    version: '1.0.1',
    url: '',
    changelog: 'Mitgeliefert: Klassen 5–10 (RSA). Ohne Netz wird die lokale Fassung installiert.',
  },
  {
    id: OS_HS_PACK_ID,
    title: 'Oberschule Sachsen · Mathematik · Hauptschulbildungsgang',
    region: 'Sachsen',
    school: 'Oberschule',
    subject: 'Mathematik',
    version: '1.0.1',
    url: '',
    changelog: 'Mitgeliefert: Klassen 5–9. Ohne Netz wird die lokale Fassung installiert.',
  },
  {
    id: OS_RS_PACK_ID,
    title: 'Oberschule Sachsen · Mathematik · Realschulbildungsgang',
    region: 'Sachsen',
    school: 'Oberschule',
    subject: 'Mathematik',
    version: '1.0.1',
    url: '',
    changelog: 'Mitgeliefert: Klassen 5–10. Ohne Netz wird die lokale Fassung installiert.',
  },
  {
    id: OS_HS_PHYSIK_PACK_ID,
    title: 'Oberschule Sachsen · Physik · Hauptschulbildungsgang',
    region: 'Sachsen',
    school: 'Oberschule',
    subject: 'Physik',
    version: '1.0.0',
    url: '',
    changelog: 'Mitgeliefert: Klassen 6–9. Ohne Netz wird die lokale Fassung installiert.',
  },
  {
    id: OS_RS_PHYSIK_PACK_ID,
    title: 'Oberschule Sachsen · Physik · Realschulbildungsgang',
    region: 'Sachsen',
    school: 'Oberschule',
    subject: 'Physik',
    version: '1.0.0',
    url: '',
    changelog: 'Mitgeliefert: Klassen 6–10. Ohne Netz wird die lokale Fassung installiert.',
  },
  {
    id: GYM_SACHSEN_ANHALT_PHYSIK_PACK_ID,
    title: 'Gymnasium Sachsen-Anhalt · Physik',
    region: 'Sachsen-Anhalt',
    school: 'Gymnasium',
    subject: 'Physik',
    version: '1.0.0',
    url: '',
    changelog: 'Mitgeliefert: Klassen 6–10 und Qualifikationsphase (gA/eA). Ohne Netz wird die lokale Fassung installiert.',
  },
  {
    id: SKS_SACHSEN_ANHALT_HS_PHYSIK_PACK_ID,
    title: 'Sekundarschule Sachsen-Anhalt · Physik · Hauptschulabschluss',
    region: 'Sachsen-Anhalt',
    school: 'Sekundarschule',
    subject: 'Physik',
    version: '1.0.0',
    url: '',
    changelog: 'Mitgeliefert: Klassen 6–9 (HSA). Ohne Netz wird die lokale Fassung installiert.',
  },
  {
    id: SKS_SACHSEN_ANHALT_RS_PHYSIK_PACK_ID,
    title: 'Sekundarschule Sachsen-Anhalt · Physik · Realschulabschluss',
    region: 'Sachsen-Anhalt',
    school: 'Sekundarschule',
    subject: 'Physik',
    version: '1.0.0',
    url: '',
    changelog: 'Mitgeliefert: Klassen 6–10 (RSA). Ohne Netz wird die lokale Fassung installiert.',
  },
  {
    id: OS_HS_BIOLOGIE_PACK_ID,
    title: 'Oberschule Sachsen · Biologie · Hauptschulbildungsgang',
    region: 'Sachsen',
    school: 'Oberschule',
    subject: 'Biologie',
    version: '1.0.0',
    url: '',
    changelog: 'Mitgeliefert: Klassen 5–9. Ohne Netz wird die lokale Fassung installiert.',
  },
  {
    id: OS_RS_BIOLOGIE_PACK_ID,
    title: 'Oberschule Sachsen · Biologie · Realschulbildungsgang',
    region: 'Sachsen',
    school: 'Oberschule',
    subject: 'Biologie',
    version: '1.0.0',
    url: '',
    changelog: 'Mitgeliefert: Klassen 5–10. Ohne Netz wird die lokale Fassung installiert.',
  },
  {
    id: GYM_SACHSEN_ANHALT_BIOLOGIE_PACK_ID,
    title: 'Gymnasium Sachsen-Anhalt · Biologie',
    region: 'Sachsen-Anhalt',
    school: 'Gymnasium',
    subject: 'Biologie',
    version: '1.0.0',
    url: '',
    changelog: 'Mitgeliefert: Klassen 5/6, 7/8, 9, Jahrgang 10 und Qualifikationsphase (gA/eA). Ohne Netz wird die lokale Fassung installiert.',
  },
  {
    id: SKS_SACHSEN_ANHALT_HS_BIOLOGIE_PACK_ID,
    title: 'Sekundarschule Sachsen-Anhalt · Biologie · Hauptschulabschluss',
    region: 'Sachsen-Anhalt',
    school: 'Sekundarschule',
    subject: 'Biologie',
    version: '1.0.0',
    url: '',
    changelog: 'Mitgeliefert: Klassen 5–9 (HSA). Ohne Netz wird die lokale Fassung installiert.',
  },
  {
    id: SKS_SACHSEN_ANHALT_RS_BIOLOGIE_PACK_ID,
    title: 'Sekundarschule Sachsen-Anhalt · Biologie · Realschulabschluss',
    region: 'Sachsen-Anhalt',
    school: 'Sekundarschule',
    subject: 'Biologie',
    version: '1.0.0',
    url: '',
    changelog: 'Mitgeliefert: Klassen 5–10 (RSA). Ohne Netz wird die lokale Fassung installiert.',
  },
  {
    id: OS_HS_GESCHICHTE_PACK_ID,
    title: 'Oberschule Sachsen · Geschichte · Hauptschulbildungsgang',
    region: 'Sachsen',
    school: 'Oberschule',
    subject: 'Geschichte',
    version: '1.0.0',
    url: '',
    changelog: 'Mitgeliefert: Klassen 5–9. Ohne Netz wird die lokale Fassung installiert.',
  },
  {
    id: OS_RS_GESCHICHTE_PACK_ID,
    title: 'Oberschule Sachsen · Geschichte · Realschulbildungsgang',
    region: 'Sachsen',
    school: 'Oberschule',
    subject: 'Geschichte',
    version: '1.0.0',
    url: '',
    changelog: 'Mitgeliefert: Klassen 5–10. Ohne Netz wird die lokale Fassung installiert.',
  },
  {
    id: GYM_SACHSEN_ANHALT_GESCHICHTE_PACK_ID,
    title: 'Gymnasium Sachsen-Anhalt · Geschichte',
    region: 'Sachsen-Anhalt',
    school: 'Gymnasium',
    subject: 'Geschichte',
    version: '1.0.0',
    url: '',
    changelog: 'Mitgeliefert: Klassen 5/6, 7/8, 9, Jahrgang 10 und Qualifikationsphase. Ohne Netz wird die lokale Fassung installiert.',
  },
  {
    id: SKS_SACHSEN_ANHALT_HS_GESCHICHTE_PACK_ID,
    title: 'Sekundarschule Sachsen-Anhalt · Geschichte · Hauptschulabschluss',
    region: 'Sachsen-Anhalt',
    school: 'Sekundarschule',
    subject: 'Geschichte',
    version: '1.0.0',
    url: '',
    changelog: 'Mitgeliefert: Klassen 5–9 (HSA). Ohne Netz wird die lokale Fassung installiert.',
  },
  {
    id: SKS_SACHSEN_ANHALT_RS_GESCHICHTE_PACK_ID,
    title: 'Sekundarschule Sachsen-Anhalt · Geschichte · Realschulabschluss',
    region: 'Sachsen-Anhalt',
    school: 'Sekundarschule',
    subject: 'Geschichte',
    version: '1.0.0',
    url: '',
    changelog: 'Mitgeliefert: Klassen 5–10 (RSA). Ohne Netz wird die lokale Fassung installiert.',
  },
]

export function CurriculumSetup({
  loadedIds,
  onLoad,
  onRemove,
  onPacksChanged,
  onEnsureSubject,
  initialRegion,
  initialSchulform,
  initialSubject,
}: Props) {
  const [busyId, setBusyId] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [remote, setRemote] = useState<ManifestPack[]>([])
  const [catalogUpdatedAt, setCatalogUpdatedAt] = useState<string | null>(null)
  const [rev, setRev] = useState(0)
  const [region, setRegion] = useState<string | undefined>(initialRegion)
  const [schulform, setSchulform] = useState(initialSchulform ?? ALL_FILTER)
  const [subject, setSubject] = useState<string | undefined>(
    initialSubject ? normalizeSubject(initialSubject) : undefined,
  )

  useEffect(() => {
    let cancelled = false
    void fetchCurriculumManifest().then((manifest) => {
      if (!cancelled && manifest) {
        setRemote(manifest.packs)
        setCatalogUpdatedAt(manifest.updatedAt || null)
      }
    })
    return () => {
      cancelled = true
    }
  }, [rev])

  useEffect(() => {
    if (initialSubject) setSubject(normalizeSubject(initialSubject))
  }, [initialSubject])

  const installed = listInstalledMeta()
  const installedPacks = listInstalledPacks()
  const visibleGrades = listVisibleGradeModules()

  const catalog: ManifestPack[] = remote.length > 0 ? remote : FALLBACK_CATALOG
  const activeRegion = region ?? defaultRegionFilter(catalog)
  const activeSubject = subject ?? defaultSubjectFilter(catalog, initialSubject)
  const visibleCatalog = filterPacks(catalog, activeRegion, schulform, activeSubject)
  const regions = uniqueRegions(catalog)
  const subjects = uniqueSubjects(catalog)

  const gradesByPack = new Map<string, CurriculumModule[]>()
  for (const mod of visibleGrades) {
    const list = gradesByPack.get(mod.packId) ?? []
    list.push(mod)
    gradesByPack.set(mod.packId, list)
  }

  const gradeSections: { id: string; title: string; grades: CurriculumModule[] }[] = []
  const seenPacks = new Set<string>()
  const packTitle = (id: string): string =>
    catalog.find((entry) => entry.id === id)?.title ??
    installedPacks.find((pack) => pack.id === id)?.title ??
    id

  for (const entry of catalog) {
    const grades = gradesByPack.get(entry.id)
    if (!grades?.length) continue
    if (!packMatchesFilters(entry, activeRegion, schulform, activeSubject)) continue
    seenPacks.add(entry.id)
    gradeSections.push({ id: entry.id, title: entry.title, grades })
  }
  for (const [packId, grades] of gradesByPack) {
    if (seenPacks.has(packId) || grades.length === 0) continue
    const pack = installedPacks.find((item) => item.id === packId)
    const meta = pack ?? catalog.find((entry) => entry.id === packId)
    if (meta && !packMatchesFilters(meta, activeRegion, schulform, activeSubject)) continue
    gradeSections.push({ id: packId, title: packTitle(packId), grades })
  }

  const run = async (id: string, action: () => Promise<void>) => {
    setBusyId(id)
    setError(null)
    try {
      await action()
      setRev((n) => n + 1)
      onPacksChanged()
    } catch {
      setError('Der Lehrplan konnte nicht geladen werden. Bitte erneut versuchen.')
    } finally {
      setBusyId(null)
    }
  }

  /**
   * After install/update: set Fach filter, add subject to Lehrerprofil,
   * load Sekundarstufe-I grades only (no Oberstufe/K12). Do not activate a grade
   * — otherwise the last loaded module (often JGS 12) becomes the Themen-Tab.
   */
  const activateInstalledPack = async (pack: {
    id: string
    subject: string
    official: Array<{ id: string }>
  }) => {
    const subject = normalizeSubject(pack.subject)
    setSubject(subject)
    onEnsureSubject?.(subject)
    const sek1 = pack.official.filter((grade) => !isOberstufeGradeId(grade.id))
    for (const grade of sek1) {
      // Always call onLoad — loadedIds can be stale across the loop; onLoad is idempotent.
      await onLoad(grade.id, { activate: false })
    }
  }

  return (
    <section className="card">
      <div className="session__head">
        <div>
          <h2 className="section-title no-margin">Lehrpläne</h2>
          <p className="muted small">
            Lehrpläne sind eigene, versionierte Pakete. Installierte Dateien liegen auf
            diesem Rechner — nicht im App-Installer — und gelten im WLAN für Tablets mit.
          </p>
        </div>
      </div>

      {installed.length === 0 && (
        <p className="notice notice--warn">
          Es ist noch kein Lehrplan installiert. Installiere zuerst z. B.
          „Gymnasium Sachsen · Mathematik“, Physik oder Geschichte, um Themen,
          Klausur und Challenge nutzen zu können.
        </p>
      )}
      {error && <p className="notice notice--error">{error}</p>}

      <div className="curriculum-filters" role="group" aria-label="Lehrpläne filtern">
        <div className="field">
          <label className="field__label" htmlFor="curriculum-filter-region">
            Bundesland
          </label>
          <select
            id="curriculum-filter-region"
            className="answer-input__field"
            value={activeRegion}
            onChange={(event) => setRegion(event.target.value)}
          >
            <option value={ALL_FILTER}>Alle</option>
            {regions.map((label) => (
              <option key={label} value={label}>
                {label}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label className="field__label" htmlFor="curriculum-filter-schulform">
            Schulform
          </label>
          <select
            id="curriculum-filter-schulform"
            className="answer-input__field"
            value={schulform}
            onChange={(event) => setSchulform(event.target.value)}
          >
            <option value={ALL_FILTER}>Alle</option>
            {SCHULFORM_OPTIONS.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label className="field__label" htmlFor="curriculum-filter-subject">
            Fach
          </label>
          <select
            id="curriculum-filter-subject"
            className="answer-input__field"
            value={activeSubject}
            onChange={(event) => setSubject(event.target.value)}
          >
            <option value={ALL_FILTER}>Alle</option>
            {subjects.map((label) => (
              <option key={label} value={label}>
                {label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {visibleCatalog.length === 0 ? (
        <p className="muted small">Kein Lehrplan passt zu Bundesland, Schulform und Fach.</p>
      ) : (
        <ul className="curriculum-list">
          {visibleCatalog.map((entry) => {
            const local = installed.find((row) => row.id === entry.id)
            const pack = installedPacks.find((item) => item.id === entry.id) ?? null
            const busy = busyId === entry.id
            const canUpdate = Boolean(local && packNeedsUpdate(local.version, entry.version))
            const copy = formatPackCardCopy({
              entry,
              pack,
              local,
              canUpdate,
              catalogUpdatedAt,
            })
            return (
              <li key={entry.id} className="curriculum-card">
                <div className="curriculum-card__head">
                  <div>
                    <h3 className="curriculum-card__title">{entry.title}</h3>
                    {copy.coverage && <p className="muted small">{copy.coverage}</p>}
                    <p className="muted small">{copy.status}</p>
                    {pack && pack.extras.length > 0 && (
                      <p className="muted small">{pack.extras.length} Lehrer-Ergänzungen</p>
                    )}
                  </div>
                  {local ? (
                    <span className="badge badge--ok">{canUpdate ? 'Update verfügbar' : 'Installiert ✓'}</span>
                  ) : (
                    <span className="badge">Nicht installiert</span>
                  )}
                </div>
                <div className="curriculum-card__actions">
                  {local ? (
                    <>
                      {canUpdate && (
                        <button
                          type="button"
                          className="primary"
                          disabled={busy}
                          onClick={() =>
                            void run(entry.id, async () => {
                              const downloaded = entry.url ? await fetchCurriculumPack(entry.url) : null
                              const fallback = downloaded ?? (await bundledPackById(entry.id))
                              if (!fallback) throw new Error('Lehrplan nicht verfügbar.')
                              installPack(fallback)
                              await activateInstalledPack(fallback)
                            })
                          }
                        >
                          {busy ? 'Wird aktualisiert …' : 'Aktualisieren'}
                        </button>
                      )}
                      <button type="button" className="ghost" onClick={() => void run(entry.id, async () => removePack(entry.id))}>
                        Entfernen
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      className="primary"
                      disabled={busy}
                      onClick={() =>
                        void run(entry.id, async () => {
                          const downloaded = entry.url ? await fetchCurriculumPack(entry.url) : null
                          const fallback = downloaded ?? (await bundledPackById(entry.id))
                          if (!fallback) throw new Error('Lehrplan nicht verfügbar.')
                          installPack(fallback)
                          await activateInstalledPack(fallback)
                        })
                      }
                    >
                      {busy ? 'Wird installiert …' : 'Installieren'}
                    </button>
                  )}
                </div>
              </li>
            )
          })}
        </ul>
      )}

      {gradeSections.map((section) => (
        <div key={section.id} className="curriculum-grade-group">
          <h3 className="class-codes__list-title">{gradeSectionHeading(section.title)}</h3>
          <ul className="curriculum-list">
            {section.grades.map((mod) => {
              const isLoaded = loadedIds.includes(mod.id)
              const busy = busyId === mod.id
              return (
                <li key={mod.id} className="curriculum-card">
                  <div className="curriculum-card__head">
                    <div>
                      <h3 className="curriculum-card__title">
                        {mod.subjectTitle} · {mod.gradeTitle}
                      </h3>
                      <p className="muted small">{mod.description}</p>
                    </div>
                    {isLoaded ? <span className="badge badge--ok">Geladen ✓</span> : <span className="badge">Nicht geladen</span>}
                  </div>
                  <div className="curriculum-card__actions">
                    {isLoaded ? (
                      <button type="button" className="ghost" onClick={() => onRemove(mod.id)}>
                        Ausblenden
                      </button>
                    ) : (
                      <button
                        type="button"
                        className="primary"
                        disabled={busy}
                        onClick={() => void run(mod.id, () => onLoad(mod.id))}
                      >
                        {busy ? 'Wird geladen …' : 'Einblenden'}
                      </button>
                    )}
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </section>
  )
}
