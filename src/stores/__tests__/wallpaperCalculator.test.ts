import { describe, it, expect, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useWallpaperCalculatorStore } from '../wallpaperCalculator'

describe('wallpaperCalculator store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  describe('perimeterM', () => {
    it('returns manual perimeter when mode is manual', () => {
      const store = useWallpaperCalculatorStore()
      store.perimeterMode = 'manual'
      store.manualPerimeter = 14
      expect(store.perimeterM).toBe(14)
    })

    it('calculates perimeter from room dimensions', () => {
      const store = useWallpaperCalculatorStore()
      store.perimeterMode = 'dimensions'
      store.roomLength = 4
      store.roomWidth = 3
      expect(store.perimeterM).toBe(14) // 2 * (4 + 3)
    })
  })

  describe('effectivePerimeterM', () => {
    it('returns full perimeter when openings are disabled', () => {
      const store = useWallpaperCalculatorStore()
      store.perimeterMode = 'manual'
      store.manualPerimeter = 14
      store.isOpeningsEnabled = false
      expect(store.effectivePerimeterM).toBe(14)
    })

    it('deducts opening widths when openings are enabled', () => {
      const store = useWallpaperCalculatorStore()
      store.perimeterMode = 'manual'
      store.manualPerimeter = 14
      store.isOpeningsEnabled = true
      store.addOpening()
      store.openings[0].width = 1.2
      store.addOpening()
      store.openings[1].width = 0.9
      expect(store.effectivePerimeterM).toBeCloseTo(11.9, 10)
    })

    it('clamps effective perimeter to 0 when openings exceed perimeter', () => {
      const store = useWallpaperCalculatorStore()
      store.perimeterMode = 'manual'
      store.manualPerimeter = 5
      store.isOpeningsEnabled = true
      store.addOpening()
      store.openings[0].width = 10
      expect(store.effectivePerimeterM).toBe(0)
    })
  })

  describe('stripLengthM', () => {
    it('equals ceiling height plus trim allowance when no rapport', () => {
      const store = useWallpaperCalculatorStore()
      store.ceilingHeight = 2.5
      store.patternRapportCm = 0
      store.trimAllowanceCm = 10
      expect(store.stripLengthM).toBeCloseTo(2.6, 10)
    })

    it('adds rapport to strip length for pattern matching', () => {
      const store = useWallpaperCalculatorStore()
      store.ceilingHeight = 2.5
      store.patternRapportCm = 64
      store.trimAllowanceCm = 10
      expect(store.stripLengthM).toBeCloseTo(3.24, 10)
    })
  })

  describe('stripsPerRoll', () => {
    it('calculates how many strips fit in one roll', () => {
      const store = useWallpaperCalculatorStore()
      store.rollLengthM = 10.05
      store.ceilingHeight = 2.5
      store.patternRapportCm = 0
      store.trimAllowanceCm = 10
      // stripLength = 2.6, strips = floor(10.05 / 2.6) = 3
      expect(store.stripsPerRoll).toBe(3)
    })

    it('returns 0 when strip length exceeds roll length', () => {
      const store = useWallpaperCalculatorStore()
      store.rollLengthM = 5
      store.ceilingHeight = 6
      store.patternRapportCm = 0
      store.trimAllowanceCm = 10
      expect(store.stripsPerRoll).toBe(0)
    })
  })

  describe('rollsNeeded', () => {
    it('calculates correct number of rolls for a room', () => {
      const store = useWallpaperCalculatorStore()
      store.perimeterMode = 'manual'
      store.manualPerimeter = 14
      store.ceilingHeight = 2.5
      store.rollWidthM = 0.53
      store.rollLengthM = 10.05
      store.patternRapportCm = 0
      store.trimAllowanceCm = 10
      // strips needed = ceil(14 / 0.53) = 27
      // strips per roll = floor(10.05 / 2.6) = 3
      // rolls = ceil(27 / 3) = 9
      expect(store.totalStripsNeeded).toBe(Math.ceil(14 / 0.53))
      expect(store.stripsPerRoll).toBe(3)
      expect(store.rollsNeeded).toBe(Math.ceil(Math.ceil(14 / 0.53) / 3))
    })

    it('returns 0 when strips per roll is 0', () => {
      const store = useWallpaperCalculatorStore()
      store.rollLengthM = 2
      store.ceilingHeight = 3
      store.trimAllowanceCm = 10
      expect(store.rollsNeeded).toBe(0)
    })
  })

  describe('setWallpaperPreset', () => {
    it('updates roll dimensions from preset', () => {
      const store = useWallpaperCalculatorStore()
      store.setWallpaperPreset('1.06x25')
      expect(store.rollWidthM).toBe(1.06)
      expect(store.rollLengthM).toBe(25)
    })

    it('does not change roll dimensions when selecting custom', () => {
      const store = useWallpaperCalculatorStore()
      store.rollWidthM = 0.75
      store.rollLengthM = 15
      store.setWallpaperPreset('custom')
      expect(store.rollWidthM).toBe(0.75)
      expect(store.rollLengthM).toBe(15)
    })
  })

  describe('setPatternMatch', () => {
    it('resets rapport when switching to free match', () => {
      const store = useWallpaperCalculatorStore()
      store.patternRapportCm = 32
      store.setPatternMatch('free')
      expect(store.patternRapportCm).toBe(0)
      expect(store.patternMatch).toBe('free')
    })

    it('preserves rapport when switching between straight and offset', () => {
      const store = useWallpaperCalculatorStore()
      store.patternRapportCm = 32
      store.setPatternMatch('straight')
      expect(store.patternRapportCm).toBe(32)
      store.setPatternMatch('offset')
      expect(store.patternRapportCm).toBe(32)
    })
  })

  describe('addOpening / removeOpening', () => {
    it('adds an opening with default width 0', () => {
      const store = useWallpaperCalculatorStore()
      store.addOpening()
      expect(store.openings).toHaveLength(1)
      expect(store.openings[0].width).toBe(0)
    })

    it('removes an opening by id', () => {
      const store = useWallpaperCalculatorStore()
      store.addOpening()
      store.addOpening()
      const idToRemove = store.openings[0].id
      store.removeOpening(idToRemove)
      expect(store.openings).toHaveLength(1)
      expect(store.openings[0].id).not.toBe(idToRemove)
    })
  })

  describe('isStripLengthExceedsRoll', () => {
    it('is true when strip length exceeds roll length', () => {
      const store = useWallpaperCalculatorStore()
      store.ceilingHeight = 6
      store.rollLengthM = 5
      store.trimAllowanceCm = 10
      expect(store.isStripLengthExceedsRoll).toBe(true)
    })

    it('is false when strip length fits in roll', () => {
      const store = useWallpaperCalculatorStore()
      store.ceilingHeight = 2.5
      store.rollLengthM = 10.05
      store.trimAllowanceCm = 10
      expect(store.isStripLengthExceedsRoll).toBe(false)
    })
  })

  describe('reset', () => {
    it('restores all state to defaults', () => {
      const store = useWallpaperCalculatorStore()
      store.perimeterMode = 'manual'
      store.manualPerimeter = 20
      store.ceilingHeight = 3
      store.setPatternMatch('offset')
      store.patternRapportCm = 48
      store.trimAllowanceCm = 5
      store.isOpeningsEnabled = true
      store.addOpening()

      store.reset()

      expect(store.perimeterMode).toBe('dimensions')
      expect(store.manualPerimeter).toBe(0)
      expect(store.ceilingHeight).toBe(0)
      expect(store.patternMatch).toBe('free')
      expect(store.patternRapportCm).toBe(0)
      expect(store.trimAllowanceCm).toBe(10)
      expect(store.isOpeningsEnabled).toBe(false)
      expect(store.openings).toHaveLength(0)
      expect(store.rollWidthM).toBe(0.53)
      expect(store.rollLengthM).toBe(10.05)
    })
  })
})
