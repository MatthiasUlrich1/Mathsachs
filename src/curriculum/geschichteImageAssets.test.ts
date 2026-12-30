import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { anatomySrcCandidates } from '../lib/resolveAnatomySrc'
import { createRng } from '../lib/rng'
import { GESCHICHTE_ERG_TOPICS } from './geschichteErgaenzung'
import { GESCHICHTE_NEU_FILES } from './geschichteNeuFiles'

const PUBLIC = path.resolve(__dirname, '../../public')
const files = fs.readdirSync(path.join(PUBLIC, 'history')).filter((f) => /\.(jpe?g|png|svg)$/i.test(f))
const attribution = fs.readFileSync(path.join(PUBLIC, 'history/ATTRIBUTION.md'), 'utf8')

describe('Geschichtsbilder unter public/history', () => {
  it.each(files)('%s ist klein genug und in ATTRIBUTION.md belegt', (file) => {
    expect(fs.statSync(path.join(PUBLIC, 'history', file)).size).toBeLessThanOrEqual(550 * 1024)
    expect(attribution).toContain(file)
  })

  it('löst /history/ relativ auf (Electron lädt per file://)', () => {
    expect(anatomySrcCandidates('/history/x.jpg')).toEqual(['./history/x.jpg'])
    expect(anatomySrcCandidates('/physik/x.jpg')).toEqual(['./physik/x.jpg'])
  })

  it('jedes in neuen Aufgaben verwendete Bild existiert, jedes Geschichtsbild wird benutzt', () => {
    const used = new Set<string>()
    const generators = [
      ...GESCHICHTE_NEU_FILES.flatMap((f) => Object.values(f.generators)),
      ...GESCHICHTE_ERG_TOPICS.map((t) => t.generate),
    ]
    for (const generate of generators) {
      for (let seed = 1; seed <= 150; seed++) {
        const props = JSON.stringify(generate(createRng(seed)).interactive?.props ?? {})
        for (const m of props.matchAll(/"[^"]*?\/?(history|anatomy|maps)\/([^"/]+\.(?:jpe?g|png|svg|webp))"/gi)) used.add(`${m[1]}/${m[2]}`)
      }
    }
    expect([...used].filter((f) => !fs.existsSync(path.join(PUBLIC, f)))).toEqual([])
    expect(files.filter((f) => !used.has(`history/${f}`))).toEqual([])
  })
})
