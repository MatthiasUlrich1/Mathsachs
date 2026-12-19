import { describe, expect, it } from 'vitest'
import {
  MIC_FONT,
  MIC_HEAD_FONT,
  MIC_HEAD_VIEW,
  MIC_HIT_R,
  MIC_LENS_W,
  MIC_MARKER_R,
  MIC_PARTS,
  MIC_PART_IDS,
  MIC_SHAPES,
  MIC_SPECIMENS,
  MIC_VIEW,
  micCellSize,
  micLensLength,
  micLensX,
  micNumbers,
  micPartByName,
  micPrintSvg,
  micSpecimenShapes,
} from './microscopeGeometry'
import {
  MIC_SHARP_SIGMA,
  micAssign,
  micBlurFn,
  micBlurSigma,
  micBuildSpec,
  micClearPart,
  micDistance,
  micEmptyInput,
  micEmptyUi,
  micEvaluate,
  micFeedback,
  micNudgeCoarse,
  micNudgeFine,
  micParseNameList,
  micParseNumberList,
  micParsePartNames,
  micParseTotal,
  micPickEyepiece,
  micPickObjective,
  micPrintHtml,
  micSetCoarse,
  micSetFine,
  micSetTotal,
  micSummary,
  micTapChip,
  micTapPart,
  micTouched,
  micTurnRevolver,
  micWindow,
  type MicInput,
} from './microscopeLogic'

const withParts = (parts: Record<string, string>): MicInput => ({ ...micEmptyInput(), parts })

describe('geometry', () => {
  it('ten parts, canonical order, unique ids and names', () => {
    expect(MIC_PARTS).toHaveLength(10)
    expect(new Set(MIC_PART_IDS).size).toBe(10)
    expect(new Set(MIC_PARTS.map((p) => p.name)).size).toBe(10)
    expect(micNumbers(['grobtrieb', 'okular', 'tubus'])).toEqual({ okular: 1, tubus: 2, grobtrieb: 3 })
  })
  it('markers and anchors lie inside the viewBox with room for the hit circle', () => {
    for (const p of MIC_PARTS) {
      expect(p.marker[0] - MIC_HIT_R).toBeGreaterThanOrEqual(0)
      expect(p.marker[0] + MIC_HIT_R).toBeLessThanOrEqual(MIC_VIEW.w)
      expect(p.marker[1] - MIC_HIT_R).toBeGreaterThanOrEqual(0)
      expect(p.marker[1] + MIC_HIT_R).toBeLessThanOrEqual(MIC_VIEW.h)
      expect(p.anchor[0]).toBeGreaterThan(0)
      expect(p.anchor[0]).toBeLessThan(MIC_VIEW.w)
      expect(p.anchor[1]).toBeLessThan(MIC_VIEW.h)
    }
  })
  it('hit radius meets the widget rule and the hit circles of a column never overlap', () => {
    expect(MIC_HIT_R).toBeGreaterThanOrEqual(22)
    for (const x of new Set(MIC_PARTS.map((p) => p.marker[0]))) {
      const ys = MIC_PARTS.filter((p) => p.marker[0] === x).map((p) => p.marker[1]).sort((a, b) => a - b)
      for (let i = 1; i < ys.length; i++) expect(ys[i]! - ys[i - 1]!).toBeGreaterThanOrEqual(2 * MIC_HIT_R - 0.5)
    }
  })
  it('marker numbers fit the marker disc (font x chars x 0.6)', () => {
    expect(2 * MIC_FONT * 0.6).toBeLessThanOrEqual(2 * MIC_MARKER_R)
  })
  it('every drawn shape lies inside the viewBox (rotated lenses by their bounding box)', () => {
    for (const s of MIC_SHAPES) {
      const a = s.attrs as Record<string, number>
      if (s.tag === 'rect' && !s.attrs.transform) {
        expect(a.x).toBeGreaterThanOrEqual(0)
        expect(a.y).toBeGreaterThanOrEqual(0)
        expect(a.x! + a.width!).toBeLessThanOrEqual(MIC_VIEW.w)
        expect(a.y! + a.height!).toBeLessThanOrEqual(MIC_VIEW.h)
      }
      if (s.tag === 'circle') {
        expect(a.cx! - a.r!).toBeGreaterThanOrEqual(0)
        expect(a.cx! + a.r!).toBeLessThanOrEqual(MIC_VIEW.w)
      }
    }
  })
  it('the head sketch for four objectives (and their labels) fits the box', () => {
    for (const n of [2, 3, 4]) {
      for (let i = 0; i < n; i++) {
        const x = micLensX(i, n)
        expect(x - MIC_LENS_W / 2).toBeGreaterThan(0)
        expect(x + MIC_LENS_W / 2).toBeLessThan(MIC_HEAD_VIEW.w)
        expect(4 * MIC_HEAD_FONT * 0.6).toBeLessThanOrEqual(MIC_LENS_W + 8)
      }
    }
    expect(micLensLength(100)).toBeLessThanOrEqual(70)
    expect(micLensLength(40)).toBeGreaterThan(micLensLength(10))
  })
  it('names resolve with synonyms; the print drawing is blank and numbered', () => {
    expect(micPartByName('Spiegel')).toBe('licht')
    expect(micPartByName(' objektivrevolver ')).toBe('revolver')
    expect(micPartByName('Kondensor')).toBeNull()
    const svg = micPrintSvg(['okular', 'tubus', 'grobtrieb'])
    expect(svg).toContain('<svg')
    expect(svg).not.toContain('Okular')
    expect(svg).toContain('>3</text>')
    expect(svg).not.toMatch(/#[0-9a-f]{3}|rgb/i)
  })
  it('specimen views are deterministic and the cells grow with the magnification', () => {
    for (const sp of MIC_SPECIMENS) {
      expect(micSpecimenShapes(sp, 10)).toEqual(micSpecimenShapes(sp, 10))
      expect(micSpecimenShapes(sp, 4).length).toBeGreaterThan(micSpecimenShapes(sp, 40).length)
      expect(micSpecimenShapes(sp, 4).length).toBeLessThan(2200)
    }
    expect(micCellSize(40)).toBeGreaterThan(micCellSize(10))
  })
})

describe('focus model', () => {
  it('the sharp window is narrow at high magnification', () => {
    expect(micWindow(4)).toBe(8)
    expect(micWindow(10)).toBe(3)
    expect(micWindow(40)).toBe(1)
    expect(micWindow(100)).toBe(1)
    expect(micWindow(4)).toBeGreaterThan(micWindow(10))
    expect(micWindow(10)).toBeGreaterThan(micWindow(40))
  })
  it('sigma is zero at the sharp point, symmetric, monotone and capped; sharp window edge = sigma threshold', () => {
    for (const o of [4, 10, 40]) {
      expect(micBlurSigma(o, 0)).toBe(0)
      expect(micBlurSigma(o, 5)).toBe(micBlurSigma(o, -5))
      expect(micBlurSigma(o, 6)).toBeGreaterThan(micBlurSigma(o, 5))
      expect(micBlurSigma(o, micWindow(o))).toBeLessThanOrEqual(MIC_SHARP_SIGMA + 1e-9)
      expect(micBlurSigma(o, micWindow(o) + 1)).toBeGreaterThan(MIC_SHARP_SIGMA)
      expect(micBlurSigma(o, 1000)).toBe(10)
    }
  })
  it('the blur closure follows the knobs and starts blurred', () => {
    const spec = micBuildSpec({ mode: 'focus', objective: 40, focusAt: 52 })
    const blur = micBlurFn(spec)
    expect(blur(null, null)).toBeGreaterThan(2)
    expect(blur(50, 2)).toBe(0)
    expect(blur(50, 0)).toBeGreaterThan(MIC_SHARP_SIGMA)
    expect(micDistance({ coarse: 50, fine: 2 })).toBe(52)
  })
  it('knobs snap and clamp', () => {
    const e = micEmptyInput()
    expect(micSetCoarse(e, 53).coarse).toBe(55)
    expect(micSetCoarse(e, 500).coarse).toBe(100)
    expect(micSetCoarse(e, -9).coarse).toBe(0)
    expect(micSetFine(e, 14).fine).toBe(10)
    expect(micSetFine(e, -14).fine).toBe(-10)
    expect(micNudgeCoarse(e, 1).coarse).toBe(5)
    expect(micNudgeFine(e, -1).fine).toBe(-1)
    expect(micNudgeFine({ ...e, fine: 10 }, 1).fine).toBe(10)
  })
})

describe('micBuildSpec', () => {
  it('parts: defaults, chips alphabetical without spoiler order, extras', () => {
    const s = micBuildSpec({})
    expect(s.partIds).toHaveLength(10)
    expect(s.chips.map((c) => c.label)).toEqual([...s.chips.map((c) => c.label)].sort((a, b) => a.localeCompare(b, 'de')))
    const t = micBuildSpec({ parts: ['okular', 'tubus', 'tisch'], extraNames: ['Kondensor'] })
    expect(t.chips.map((c) => c.id).sort()).toEqual(['okular', 'tisch', 'tubus', 'x1'])
  })
  it('parts: rejects few, duplicate, unknown parts and clashing extras', () => {
    expect(() => micBuildSpec({ parts: ['okular', 'tubus'] })).toThrow(/Mindestens/)
    expect(() => micBuildSpec({ parts: ['okular', 'okular', 'tubus'] })).toThrow(/doppelt/)
    expect(() => micBuildSpec({ parts: ['okular', 'tubus', 'nope' as never] })).toThrow(/Unbekannt/)
    expect(() => micBuildSpec({ extraNames: ['okular'] })).toThrow()
    expect(() => micBuildSpec({ extraNames: ['a', 'b', 'c', 'd'] })).toThrow(/Höchstens/)
  })
  it('magnify: target must be reachable but not by everything', () => {
    expect(micBuildSpec({ mode: 'magnify', target: 400 }).combos).toEqual([[10, 40]])
    expect(micBuildSpec({ mode: 'magnify', target: 400, eyepieces: [10, 20], objectives: [4, 10, 20, 40] }).combos).toEqual([[10, 40], [20, 20]])
    expect(() => micBuildSpec({ mode: 'magnify', target: 123 })).toThrow(/nicht einstellbar/)
    expect(() => micBuildSpec({ mode: 'magnify', target: 40, eyepieces: [10], objectives: [4, 4, 4] })).toThrow()
    expect(() => micBuildSpec({ mode: 'magnify' })).toThrow(/Gesamtvergrößerung/)
    expect(() => micBuildSpec({ mode: 'magnify', target: 400, objectives: [40] })).toThrow(/Objektive/)
  })
  it('magnify compute: the shown pair must be on the lists', () => {
    expect(() => micBuildSpec({ mode: 'magnify', ask: 'compute', eyepiece: 10, objective: 40 })).not.toThrow()
    expect(() => micBuildSpec({ mode: 'magnify', ask: 'compute', eyepiece: 10, objective: 63 })).toThrow()
    expect(() => micBuildSpec({ mode: 'magnify', ask: 'compute', objective: 40 })).toThrow()
  })
  it('focus: start must be blurred, strong magnification needs the fine knob', () => {
    expect(() => micBuildSpec({ mode: 'focus', objective: 10, focusAt: 52 })).not.toThrow()
    expect(() => micBuildSpec({ mode: 'focus', objective: 40, focusAt: 50 })).toThrow(/Grobtrieb/)
    expect(() => micBuildSpec({ mode: 'focus', objective: 40, focusAt: 51 })).toThrow(/Grobtrieb/)
    expect(() => micBuildSpec({ mode: 'focus', objective: 40, focusAt: 52 })).not.toThrow()
    expect(() => micBuildSpec({ mode: 'focus', objective: 4, focusAt: 10 })).toThrow(/Start/)
    expect(() => micBuildSpec({ mode: 'focus', objective: 10 })).toThrow()
    expect(() => micBuildSpec({ mode: 'focus', objective: 10, focusAt: 120 })).toThrow()
  })
})

describe('micEvaluate', () => {
  const spec = micBuildSpec({ parts: ['okular', 'tubus', 'tisch', 'grobtrieb'] })
  it('parts: all right, partial, wrong chip, untouched', () => {
    const full = withParts({ okular: 'okular', tubus: 'tubus', tisch: 'tisch', grobtrieb: 'grobtrieb' })
    expect(micEvaluate(spec, full)).toMatchObject({ ok: true, fraction: 1 })
    const part = withParts({ okular: 'okular', tubus: 'tisch' })
    const ev = micEvaluate(spec, part)
    expect(ev.ok).toBe(false)
    expect(ev.fraction).toBe(0.25)
    expect(ev.wrong).toEqual(['tubus', 'tisch', 'grobtrieb'])
    expect(micEvaluate(spec, micEmptyInput())).toMatchObject({ ok: false, fraction: 0 })
  })
  it('parts: feedback names the right part and the given wrong name', () => {
    const msgs = micFeedback(spec, withParts({ tubus: 'tisch' }))
    expect(msgs).toContain('Nr. 2 ist Tubus, nicht Objekttisch.')
    expect(msgs).toContain('Nr. 1 ist Okular (kein Name zugeordnet).')
  })
  const choose = micBuildSpec({ mode: 'magnify', target: 400 })
  it('magnify choose: exact product wins, a single eyepiece counts as given', () => {
    expect(micEvaluate(choose, { ...micEmptyInput(), objective: 40 })).toMatchObject({ ok: true, fraction: 1 })
    expect(micEvaluate(choose, { ...micEmptyInput(), objective: 10 })).toMatchObject({ ok: false, fraction: 0 })
    expect(micEvaluate(choose, micEmptyInput())).toMatchObject({ ok: false, fraction: 0 })
  })
  it('magnify choose with several eyepieces: partial credit per component, every combination with the product accepted', () => {
    const s = micBuildSpec({ mode: 'magnify', target: 400, eyepieces: [10, 20], objectives: [4, 10, 20, 40] })
    expect(micEvaluate(s, { ...micEmptyInput(), eyepiece: 20, objective: 20 }).ok).toBe(true)
    expect(micEvaluate(s, { ...micEmptyInput(), eyepiece: 10, objective: 40 }).ok).toBe(true)
    expect(micEvaluate(s, { ...micEmptyInput(), eyepiece: 10, objective: 10 }).fraction).toBe(0.5)
    expect(micEvaluate(s, { ...micEmptyInput(), eyepiece: 20, objective: 4 }).fraction).toBe(0.5)
    expect(micEvaluate(s, { ...micEmptyInput(), eyepiece: 20, objective: 10 }).fraction).toBe(0.5)
    expect(micEvaluate(s, { ...micEmptyInput(), eyepiece: 10 }).fraction).toBe(0.5)
  })
  it('magnify compute: accepts 400, 400-fach, 400x, 400 ×, 1.000 style, rejects others', () => {
    const c = micBuildSpec({ mode: 'magnify', ask: 'compute', eyepiece: 10, objective: 40 })
    for (const t of ['400', ' 400 ', '400-fach', '400fach', '400 x', '400×', '400,0']) expect(micEvaluate(c, { ...micEmptyInput(), total: t }).ok).toBe(true)
    for (const t of ['', '40', '4000', 'vierhundert', '400,5']) expect(micEvaluate(c, { ...micEmptyInput(), total: t }).ok).toBe(false)
    const big = micBuildSpec({ mode: 'magnify', ask: 'compute', eyepiece: 10, objectives: [4, 10, 100], objective: 100 })
    expect(micEvaluate(big, { ...micEmptyInput(), total: '1.000' }).ok).toBe(true)
    expect(micEvaluate(big, { ...micEmptyInput(), total: '1000' }).ok).toBe(true)
    expect(micParseTotal('1,5')).toBe(1.5)
  })
  it('magnify feedback shows the product only through the feedback text', () => {
    expect(micFeedback(choose, { ...micEmptyInput(), objective: 10 })[0]).toMatch(/10 × 10 = 100/)
    expect(micFeedback(micBuildSpec({ mode: 'magnify', ask: 'compute', eyepiece: 10, objective: 40 }), micEmptyInput())[0]).toMatch(/10 × 40 = 400/)
  })
  const focus = micBuildSpec({ mode: 'focus', objective: 40, focusAt: 52 })
  it('focus: only inside the window, untouched never passes, direction in the feedback', () => {
    expect(micEvaluate(focus, { ...micEmptyInput(), coarse: 50, fine: 2 }).ok).toBe(true)
    expect(micEvaluate(focus, { ...micEmptyInput(), coarse: 50, fine: 1 }).ok).toBe(true)
    expect(micEvaluate(focus, { ...micEmptyInput(), coarse: 50, fine: 3 }).ok).toBe(true)
    expect(micEvaluate(focus, { ...micEmptyInput(), coarse: 50, fine: 0 }).ok).toBe(false)
    expect(micEvaluate(focus, { ...micEmptyInput(), coarse: 55 }).ok).toBe(false)
    expect(micEvaluate(focus, micEmptyInput())).toMatchObject({ ok: false, fraction: 0 })
    expect(micFeedback(focus, { ...micEmptyInput(), coarse: 40 })[0]).toMatch(/zu hoch/)
    expect(micFeedback(focus, { ...micEmptyInput(), coarse: 60 })[0]).toMatch(/zu tief/)
    expect(micFeedback(focus, micEmptyInput())[0]).toMatch(/nicht bewegt/)
  })
  it('a low objective is satisfied by the coarse knob alone', () => {
    const f = micBuildSpec({ mode: 'focus', objective: 4, focusAt: 55 })
    expect(micEvaluate(f, { ...micEmptyInput(), coarse: 50 }).ok).toBe(true)
    expect(micEvaluate(f, { ...micEmptyInput(), coarse: 40 }).ok).toBe(false)
  })
})

describe('parts transitions', () => {
  const spec = micBuildSpec({ parts: ['okular', 'tubus', 'tisch'] })
  const empty = micEmptyInput()
  it('part then chip assigns; chip then part assigns; both clear the selection', () => {
    const a = micTapPart(spec, micEmptyUi(), empty, 'tubus')
    expect(a.ui).toEqual({ part: 'tubus', chip: null })
    expect(a.input).toBe(empty)
    const b = micTapChip(spec, a.ui, a.input, 'okular')
    expect(b.input.parts).toEqual({ tubus: 'okular' })
    expect(b.ui).toEqual(micEmptyUi())
    const c = micTapChip(spec, micEmptyUi(), empty, 'tisch')
    expect(c.ui).toEqual({ part: null, chip: 'tisch' })
    const d = micTapPart(spec, c.ui, c.input, 'okular')
    expect(d.input.parts).toEqual({ okular: 'tisch' })
  })
  it('a chip moves from its old part; a new chip replaces the old one on the part', () => {
    const one = micAssign(micEmptyInput(), 'okular', 'tubus')
    expect(micAssign(one, 'tisch', 'tubus').parts).toEqual({ tisch: 'tubus' })
    expect(micAssign(one, 'okular', 'tisch').parts).toEqual({ okular: 'tisch' })
  })
  it('tapping the selected part or chip again deselects it', () => {
    const a = micTapPart(spec, { part: 'tubus', chip: null }, empty, 'tubus')
    expect(a.ui).toEqual(micEmptyUi())
    expect(micTapChip(spec, { part: null, chip: 'tisch' }, empty, 'tisch').ui).toEqual(micEmptyUi())
  })
  it('clear removes a name, an unnamed part is unchanged', () => {
    const named = withParts({ okular: 'tubus' })
    expect(micClearPart(named, 'okular').parts).toEqual({})
    expect(micClearPart(named, 'tisch')).toBe(named)
  })
  it('messages use the numbers among the asked parts', () => {
    expect(micTapPart(spec, micEmptyUi(), empty, 'tisch').message).toBe('Nr. 3 gewählt. Tippe jetzt einen Namen.')
  })
})

describe('magnify transitions', () => {
  const objs = [4, 10, 40]
  it('the revolver turns with wrap-around from "none engaged"', () => {
    const e = micEmptyInput()
    expect(micTurnRevolver(objs, e, 1).objective).toBe(4)
    expect(micTurnRevolver(objs, e, -1).objective).toBe(40)
    expect(micTurnRevolver(objs, { ...e, objective: 40 }, 1).objective).toBe(4)
    expect(micTurnRevolver(objs, { ...e, objective: 4 }, -1).objective).toBe(40)
    expect(micTurnRevolver(objs, { ...e, objective: 10 }, 1).objective).toBe(40)
  })
  it('picks and typed total', () => {
    const e = micEmptyInput()
    expect(micPickObjective(e, 10).objective).toBe(10)
    expect(micPickEyepiece(e, 15).eyepiece).toBe(15)
    expect(micPickObjective({ ...e, objective: 10 }, 10)).toEqual({ ...e, objective: 10 })
    expect(micSetTotal(e, '400').total).toBe('400')
    expect(micSetTotal(e, '1234567890123456').total).toHaveLength(12)
  })
})

describe('untouched and summary', () => {
  it('only the neutral state is untouched', () => {
    expect(micTouched(micEmptyInput())).toBe(false)
    for (const patch of [{ parts: { a: 'b' } }, { eyepiece: 10 }, { objective: 4 }, { total: '1' }, { coarse: 0 }, { fine: 0 }] as Array<Partial<MicInput>>) {
      expect(micTouched({ ...micEmptyInput(), ...patch })).toBe(true)
    }
    expect(micTouched({ ...micEmptyInput(), total: '  ' })).toBe(false)
  })
  it('summary: dash when untouched, readable otherwise', () => {
    expect(micSummary(micEmptyInput())).toBe('—')
    const chips = [{ id: 'okular', label: 'Okular' }, { id: 'tubus', label: 'Tubus' }]
    expect(micSummary(withParts({ tubus: 'okular', okular: 'tubus' }), { partIds: ['okular', 'tubus'], chips })).toBe('1 = Tubus; 2 = Okular')
    expect(micSummary({ ...micEmptyInput(), eyepiece: 10, objective: 40 })).toBe('Okular 10× · Objektiv 40×')
    expect(micSummary({ ...micEmptyInput(), total: '400' })).toBe('Gesamtvergrößerung: 400')
    expect(micSummary({ ...micEmptyInput(), coarse: 50, fine: 2 })).toBe('Grobtrieb 50 · Feintrieb +2')
    expect(micSummary({ ...micEmptyInput(), coarse: 50 })).toBe('Grobtrieb 50 · Feintrieb 0')
  })
})

describe('authoring parsers and print html', () => {
  it('parses part names (synonyms, empty = all), number lists and name lists', () => {
    expect(micParsePartNames('')).toHaveLength(10)
    expect(micParsePartNames('Okular, Spiegel; Tubus')).toEqual(['okular', 'licht', 'tubus'])
    expect(() => micParsePartNames('Okular, Kondensor')).toThrow(/Kondensor/)
    expect(micParseNumberList('4, 10  40×')).toEqual([4, 10, 40])
    expect(() => micParseNumberList('4, x')).toThrow()
    expect(micParseNameList(' Kondensor, Deckglas ')).toEqual(['Kondensor', 'Deckglas'])
  })
  it('print html: parts list the name bank and blank lines, magnify a table, never the solution', () => {
    const spec = micBuildSpec({ parts: ['okular', 'tubus', 'tisch'], extraNames: ['Kondensor'] })
    const h = micPrintHtml({ mode: 'parts', partIds: spec.partIds, chips: spec.chips }, micPrintSvg)
    expect(h).toContain('<svg')
    expect(h).toContain('Kondensor')
    expect(h).toContain('3 ____')
    const m = micPrintHtml({ mode: 'magnify', ask: 'choose', eyepieces: [10], objectives: [4, 10, 40], target: 400 }, micPrintSvg)
    expect(m).toContain('400-fach')
    expect(m).toContain('<table')
    expect(micPrintHtml({ mode: 'focus' }, micPrintSvg)).toBe('')
  })
})
