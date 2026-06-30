import { describe, it, expect, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useLaminateCalculatorStore } from '../laminateCalculator'

describe('laminateCalculator store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  describe('roomAreaM2', () => {
    it('calculates area from room dimensions', () => {
      const store = useLaminateCalculatorStore()
      store.roomAreaMode = 'dimensions'
      store.roomLength = 5
      store.roomWidth = 4
      expect(store.roomAreaM2).toBe(20)
    })

    it('returns direct area input when mode is direct', () => {
      const store = useLaminateCalculatorStore()
      store.roomAreaMode = 'direct'
      store.directAreaM2 = 18.5
      expect(store.roomAreaM2).toBe(18.5)
    })
  })

  describe('laminatePieceAreaM2', () => {
    it('calculates piece area from mm dimensions', () => {
      const store = useLaminateCalculatorStore()
      store.laminateLengthMm = 1380
      store.laminateWidthMm = 193
      // 1.38 * 0.193 = 0.26634
      expect(store.laminatePieceAreaM2).toBeCloseTo(0.26634, 5)
    })
  })

  describe('packAreaM2', () => {
    it('returns direct pack area when mode is direct', () => {
      const store = useLaminateCalculatorStore()
      store.packAreaMode = 'direct'
      store.packAreaInputM2 = 2.13
      expect(store.packAreaM2).toBe(2.13)
    })

    it('calculates pack area from pieces per pack', () => {
      const store = useLaminateCalculatorStore()
      store.packAreaMode = 'calculate'
      store.laminateLengthMm = 1380
      store.laminateWidthMm = 193
      store.piecesPerPack = 8
      // 0.26634 * 8 = 2.13072
      expect(store.packAreaM2).toBeCloseTo(0.26634 * 8, 5)
    })
  })

  describe('areaWithReserve', () => {
    it('applies reserve percent to room area', () => {
      const store = useLaminateCalculatorStore()
      store.roomAreaMode = 'direct'
      store.directAreaM2 = 20
      store.layingReservePercent = 7
      expect(store.areaWithReserve).toBeCloseTo(21.4, 10)
    })
  })

  describe('packsNeeded', () => {
    it('calculates packs needed with ceiling division', () => {
      const store = useLaminateCalculatorStore()
      store.roomAreaMode = 'direct'
      store.directAreaM2 = 20
      store.layingReservePercent = 7
      store.packAreaMode = 'direct'
      store.packAreaInputM2 = 2.13
      // areaWithReserve = 21.4, packs = ceil(21.4 / 2.13) = ceil(10.047) = 11
      expect(store.packsNeeded).toBe(Math.ceil(21.4 / 2.13))
    })

    it('returns 0 when pack area is 0', () => {
      const store = useLaminateCalculatorStore()
      store.roomAreaMode = 'direct'
      store.directAreaM2 = 20
      store.packAreaMode = 'direct'
      store.packAreaInputM2 = 0
      expect(store.packsNeeded).toBe(0)
    })
  })

  describe('underlaymentAreaM2', () => {
    it('applies underlayment reserve to room area', () => {
      const store = useLaminateCalculatorStore()
      store.roomAreaMode = 'direct'
      store.directAreaM2 = 20
      store.underlaymentReservePercent = 5
      expect(store.underlaymentAreaM2).toBeCloseTo(21, 10)
    })
  })

  describe('setLaminatePreset', () => {
    it('updates laminate dimensions from preset', () => {
      const store = useLaminateCalculatorStore()
      store.setLaminatePreset('1285x192')
      expect(store.laminateLengthMm).toBe(1285)
      expect(store.laminateWidthMm).toBe(192)
    })

    it('does not change dimensions when selecting custom', () => {
      const store = useLaminateCalculatorStore()
      store.laminateLengthMm = 1200
      store.laminateWidthMm = 200
      store.setLaminatePreset('custom')
      expect(store.laminateLengthMm).toBe(1200)
      expect(store.laminateWidthMm).toBe(200)
    })
  })

  describe('setLayingPattern', () => {
    it('sets default reserve for diagonal pattern', () => {
      const store = useLaminateCalculatorStore()
      store.setLayingPattern('diagonal')
      expect(store.layingPattern).toBe('diagonal')
      expect(store.layingReservePercent).toBe(15)
    })

    it('sets default reserve for herringbone pattern', () => {
      const store = useLaminateCalculatorStore()
      store.setLayingPattern('herringbone')
      expect(store.layingPattern).toBe('herringbone')
      expect(store.layingReservePercent).toBe(20)
    })

    it('sets default reserve for straight pattern', () => {
      const store = useLaminateCalculatorStore()
      store.setLayingPattern('diagonal') // first change to something else
      store.setLayingPattern('straight')
      expect(store.layingPattern).toBe('straight')
      expect(store.layingReservePercent).toBe(7)
    })

    it('allows manual override of reserve after pattern change', () => {
      const store = useLaminateCalculatorStore()
      store.setLayingPattern('diagonal')
      expect(store.layingReservePercent).toBe(15)
      store.layingReservePercent = 18
      expect(store.layingReservePercent).toBe(18)
    })
  })

  describe('isPackAreaValid', () => {
    it('is false when pack area is 0', () => {
      const store = useLaminateCalculatorStore()
      store.packAreaMode = 'direct'
      store.packAreaInputM2 = 0
      expect(store.isPackAreaValid).toBe(false)
    })

    it('is true when pack area is positive', () => {
      const store = useLaminateCalculatorStore()
      store.packAreaMode = 'direct'
      store.packAreaInputM2 = 2.13
      expect(store.isPackAreaValid).toBe(true)
    })
  })

  describe('reset', () => {
    it('restores all state to defaults', () => {
      const store = useLaminateCalculatorStore()
      store.roomAreaMode = 'direct'
      store.directAreaM2 = 30
      store.setLaminatePreset('1285x192')
      store.setLayingPattern('diagonal')
      store.layingReservePercent = 18
      store.isUnderlaymentEnabled = true
      store.underlaymentReservePercent = 10
      store.packAreaMode = 'calculate'
      store.piecesPerPack = 8

      store.reset()

      expect(store.roomAreaMode).toBe('dimensions')
      expect(store.directAreaM2).toBe(0)
      expect(store.roomLength).toBe(0)
      expect(store.roomWidth).toBe(0)
      expect(store.laminatePreset).toBe('1380x193')
      expect(store.laminateLengthMm).toBe(1380)
      expect(store.laminateWidthMm).toBe(193)
      expect(store.packAreaMode).toBe('direct')
      expect(store.packAreaInputM2).toBe(0)
      expect(store.piecesPerPack).toBe(0)
      expect(store.layingPattern).toBe('straight')
      expect(store.layingReservePercent).toBe(7)
      expect(store.isUnderlaymentEnabled).toBe(false)
      expect(store.underlaymentReservePercent).toBe(5)
    })
  })
})
