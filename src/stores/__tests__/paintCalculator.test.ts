import { describe, it, expect, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { usePaintCalculatorStore } from '../paintCalculator'

describe('paintCalculator store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  describe('grossAreaM2', () => {
    it('calculates area from perimeter and ceiling height', () => {
      const store = usePaintCalculatorStore()
      store.areaMode = 'perimeter'
      store.perimeterM = 14
      store.ceilingHeightM = 2.5
      expect(store.grossAreaM2).toBe(35)
    })

    it('returns direct area input when mode is direct', () => {
      const store = usePaintCalculatorStore()
      store.areaMode = 'direct'
      store.directAreaM2 = 42
      expect(store.grossAreaM2).toBe(42)
    })
  })

  describe('netAreaM2', () => {
    it('equals gross area when openings are disabled', () => {
      const store = usePaintCalculatorStore()
      store.areaMode = 'direct'
      store.directAreaM2 = 30
      store.isOpeningsEnabled = false
      expect(store.netAreaM2).toBe(30)
    })

    it('deducts opening areas when openings are enabled', () => {
      const store = usePaintCalculatorStore()
      store.areaMode = 'direct'
      store.directAreaM2 = 30
      store.isOpeningsEnabled = true
      store.addOpening()
      store.openings[0].width = 1.2
      store.openings[0].height = 2.1
      // deduction = 1.2 * 2.1 = 2.52
      expect(store.netAreaM2).toBeCloseTo(27.48, 10)
    })

    it('clamps net area to 0 when openings exceed gross area', () => {
      const store = usePaintCalculatorStore()
      store.areaMode = 'direct'
      store.directAreaM2 = 5
      store.isOpeningsEnabled = true
      store.addOpening()
      store.openings[0].width = 10
      store.openings[0].height = 10
      expect(store.netAreaM2).toBe(0)
    })
  })

  describe('litersPerM2PerCoat', () => {
    it('derives liters per m² from latex preset coverage (8 m²/l → 0.125 l/m²)', () => {
      const store = usePaintCalculatorStore()
      store.paintInputMode = 'preset'
      store.selectedPaintType = 'latex'
      expect(store.litersPerM2PerCoat).toBeCloseTo(1 / 8, 10)
    })

    it('derives liters per m² from facade preset coverage (6.5 m²/l)', () => {
      const store = usePaintCalculatorStore()
      store.paintInputMode = 'preset'
      store.selectedPaintType = 'facade'
      expect(store.litersPerM2PerCoat).toBeCloseTo(1 / 6.5, 10)
    })

    it('returns custom value when paint input mode is custom', () => {
      const store = usePaintCalculatorStore()
      store.paintInputMode = 'custom'
      store.customLitersPerM2PerCoat = 0.2
      expect(store.litersPerM2PerCoat).toBe(0.2)
    })
  })

  describe('surfaceCoefficient', () => {
    it('is 1.0 for smooth surface', () => {
      const store = usePaintCalculatorStore()
      store.surfaceType = 'smooth'
      expect(store.surfaceCoefficient).toBe(1.0)
    })

    it('is 1.15 for plastered surface', () => {
      const store = usePaintCalculatorStore()
      store.surfaceType = 'plastered'
      expect(store.surfaceCoefficient).toBe(1.15)
    })

    it('is 1.3 for porous surface', () => {
      const store = usePaintCalculatorStore()
      store.surfaceType = 'porous'
      expect(store.surfaceCoefficient).toBe(1.3)
    })
  })

  describe('totalLitersNoReserve', () => {
    it('calculates total liters for given area, paint type, coats, and surface', () => {
      const store = usePaintCalculatorStore()
      store.areaMode = 'direct'
      store.directAreaM2 = 20
      store.paintInputMode = 'preset'
      store.selectedPaintType = 'latex'   // 8 m²/l → 0.125 l/m²
      store.surfaceType = 'smooth'        // ×1.0
      store.coats = 2
      // 20 * 0.125 * 1.0 * 2 = 5
      expect(store.totalLitersNoReserve).toBeCloseTo(5, 10)
    })

    it('applies surface coefficient correctly', () => {
      const store = usePaintCalculatorStore()
      store.areaMode = 'direct'
      store.directAreaM2 = 20
      store.paintInputMode = 'preset'
      store.selectedPaintType = 'latex'    // 0.125 l/m²
      store.surfaceType = 'plastered'      // ×1.15
      store.coats = 1
      // 20 * 0.125 * 1.15 * 1 = 2.875
      expect(store.totalLitersNoReserve).toBeCloseTo(2.875, 10)
    })
  })

  describe('totalLitersWithReserve', () => {
    it('adds reserve percent to total liters', () => {
      const store = usePaintCalculatorStore()
      store.areaMode = 'direct'
      store.directAreaM2 = 20
      store.paintInputMode = 'preset'
      store.selectedPaintType = 'latex'
      store.surfaceType = 'smooth'
      store.coats = 2
      store.reservePercent = 10
      // base = 5, with 10% reserve = 5.5
      expect(store.totalLitersWithReserve).toBeCloseTo(5.5, 10)
    })
  })

  describe('cansNeeded', () => {
    it('calculates cans needed with ceiling division', () => {
      const store = usePaintCalculatorStore()
      store.areaMode = 'direct'
      store.directAreaM2 = 20
      store.paintInputMode = 'preset'
      store.selectedPaintType = 'latex'
      store.surfaceType = 'smooth'
      store.coats = 2
      store.reservePercent = 10
      store.selectCanVolume(5)
      // totalWithReserve = 5.5, cans = ceil(5.5 / 5) = 2
      expect(store.cansNeeded).toBe(2)
    })

    it('returns 0 when can volume is 0', () => {
      const store = usePaintCalculatorStore()
      store.isCustomCanVolume = true
      store.customCanVolumeL = 0
      expect(store.cansNeeded).toBe(0)
    })
  })

  describe('selectCanVolume / enableCustomCanVolume', () => {
    it('sets can volume from preset', () => {
      const store = usePaintCalculatorStore()
      store.selectCanVolume(10)
      expect(store.canVolumeL).toBe(10)
      expect(store.isCustomCanVolume).toBe(false)
    })

    it('switches to custom can volume', () => {
      const store = usePaintCalculatorStore()
      store.customCanVolumeL = 3
      store.enableCustomCanVolume()
      expect(store.canVolumeL).toBe(3)
      expect(store.isCustomCanVolume).toBe(true)
    })
  })

  describe('addOpening / removeOpening', () => {
    it('adds an opening with default width and height 0', () => {
      const store = usePaintCalculatorStore()
      store.addOpening()
      expect(store.openings).toHaveLength(1)
      expect(store.openings[0].width).toBe(0)
      expect(store.openings[0].height).toBe(0)
    })

    it('removes an opening by id', () => {
      const store = usePaintCalculatorStore()
      store.addOpening()
      store.addOpening()
      const idToRemove = store.openings[0].id
      store.removeOpening(idToRemove)
      expect(store.openings).toHaveLength(1)
      expect(store.openings[0].id).not.toBe(idToRemove)
    })
  })

  describe('reset', () => {
    it('restores all state to defaults', () => {
      const store = usePaintCalculatorStore()
      store.areaMode = 'direct'
      store.directAreaM2 = 50
      store.ceilingHeightM = 3
      store.isOpeningsEnabled = true
      store.addOpening()
      store.paintInputMode = 'custom'
      store.customLitersPerM2PerCoat = 0.2
      store.surfaceType = 'porous'
      store.coats = 3
      store.reservePercent = 15
      store.enableCustomCanVolume()
      store.customCanVolumeL = 2.5

      store.reset()

      expect(store.areaMode).toBe('perimeter')
      expect(store.directAreaM2).toBe(0)
      expect(store.ceilingHeightM).toBe(0)
      expect(store.isOpeningsEnabled).toBe(false)
      expect(store.openings).toHaveLength(0)
      expect(store.paintInputMode).toBe('preset')
      expect(store.selectedPaintType).toBe('latex')
      expect(store.customLitersPerM2PerCoat).toBe(0)
      expect(store.surfaceType).toBe('smooth')
      expect(store.coats).toBe(2)
      expect(store.reservePercent).toBe(10)
      expect(store.isCustomCanVolume).toBe(false)
      expect(store.selectedCanVolumeL).toBe(5)
    })
  })
})
