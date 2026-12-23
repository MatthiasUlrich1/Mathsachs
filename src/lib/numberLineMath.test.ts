import { describe, expect, it } from 'vitest'
import { NUMBER_LINE_PADDING, NUMBER_LINE_WIDTH, numberLineValueAt } from './numberLineMath'

const range = { min: 0, max: 100, step: 1 }

describe('numberLineValueAt', () => {
  it.each([600, 335, 280])('trifft jeden Strich bei %i px Anzeigebreite', (width) => {
    for (let v = 0; v <= 100; v += 1) {
      const inner = NUMBER_LINE_WIDTH - 2 * NUMBER_LINE_PADDING
      const x = 20 + ((NUMBER_LINE_PADDING + (v / 100) * inner) * width) / NUMBER_LINE_WIDTH
      expect(numberLineValueAt(x, { left: 20, width }, range)).toBe(v)
    }
  })

  it('begrenzt auf den Zahlenbereich', () => {
    expect(numberLineValueAt(-50, { left: 0, width: 335 }, range)).toBe(0)
    expect(numberLineValueAt(900, { left: 0, width: 335 }, range)).toBe(100)
  })
})
