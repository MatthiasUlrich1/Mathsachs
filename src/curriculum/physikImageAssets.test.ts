import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { anatomySrcCandidates } from '../lib/resolveAnatomySrc'
import { PHYSIK_K6_LBW_NEU_GENERATORS } from './physikK6LbwNeuTopics'
import { PHYSIK_K7_LB1_NEU_GENERATORS } from './physikK7Lb1NeuTopics'
import { createRng } from '../lib/rng'

const PUBLIC_PHYSIK = path.resolve(__dirname, '../../public/physik')
const MAX_BYTES = 300 * 1024

function isRasterImage(buf: Buffer): boolean {
  const jpeg = buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff
  const png = buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))
  return jpeg || png
}

describe('Physik-Bilder (Commons) unter public/physik', () => {
  const files = fs.readdirSync(PUBLIC_PHYSIK).filter((f) => /\.(jpe?g|png)$/i.test(f))
  const attribution = fs.readFileSync(path.join(PUBLIC_PHYSIK, 'ATTRIBUTION.md'), 'utf8')

  it('enthält mindestens ein Bild', () => {
    expect(files.length).toBeGreaterThan(0)
  })

  it.each(files)('%s ist ein echtes Bild, klein genug und in ATTRIBUTION.md belegt', (file) => {
    const buf = fs.readFileSync(path.join(PUBLIC_PHYSIK, file))
    expect(isRasterImage(buf)).toBe(true)
    expect(buf.length).toBeLessThanOrEqual(MAX_BYTES)
    expect(attribution).toContain(file)
    expect(attribution).toMatch(/commons\.wikimedia\.org\/wiki\/File:/)
  })

  it('löst /physik/-Pfade auf public/physik auf (nicht auf public/anatomy)', () => {
    expect(anatomySrcCandidates('/physik/auge-querschnitt.jpg')).toEqual(['./physik/auge-querschnitt.jpg'])
  })

  it('Bildaufgaben verweisen auf vorhandene Dateien und nennen Commons-Quelle', () => {
    const generators = [
      PHYSIK_K6_LBW_NEU_GENERATORS['ph-k6-lbw-auge__neu'],
      PHYSIK_K7_LB1_NEU_GENERATORS['ph-k7-lb1-feldlinien'],
    ]
    const seen = new Set<string>()
    for (const gen of generators) {
      for (let seed = 1; seed <= 60; seed++) {
        const task = gen!(createRng(seed))
        const props = task.interactive?.type === 'imageLabelSlots' ? task.interactive.props : null
        const srcs: Array<{ src: string; attribution: string }> = []
        if (props) srcs.push({ src: props.imageSrc, attribution: props.attribution })
        for (const m of (task.visualContent ?? '').matchAll(/<img[^>]+src="([^"]+)"/g)) {
          srcs.push({ src: m[1]!, attribution: task.visualContent! })
        }
        for (const { src, attribution } of srcs) {
          if (!/^\.?\/?physik\//i.test(src)) continue
          seen.add(src)
          const file = path.join(PUBLIC_PHYSIK, src.replace(/^\.?\/?physik\//i, ''))
          expect(fs.existsSync(file), `${src} fehlt`).toBe(true)
          expect(attribution).toMatch(/commons\.wikimedia\.org\/wiki\/File:/)
          expect(attribution).toMatch(/CC BY|Public domain|CC0/i)
        }
      }
    }
    expect(seen.size).toBeGreaterThanOrEqual(2)
  })
})
