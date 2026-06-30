import { beforeEach, describe, expect, it } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useTileCalculatorStore } from '../tileCalculator'

describe('useTileCalculatorStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  describe('roomArea', () => {
    it('computes floor area as length × width', () => {
      const store = useTileCalculatorStore()
      store.roomLength = 3
      store.roomWidth = 4
      expect(store.roomArea).toBe(12)
    })

    it('computes all-walls area as (2 × (length + width)) × height', () => {
      const store = useTileCalculatorStore()
      store.mode = 'walls'
      store.wallScope = 'all'
      store.roomLength = 3
      store.roomWidth = 4
      store.roomHeight = 2.5
      expect(store.roomArea).toBe(35)
    })

    it('computes one-wall area as length × height', () => {
      const store = useTileCalculatorStore()
      store.mode = 'walls'
      store.wallScope = 'one'
      store.roomLength = 3
      store.roomHeight = 2.5
      expect(store.roomArea).toBe(7.5)
    })
  })

  describe('netArea', () => {
    it('does not subtract openings in floor mode', () => {
      const store = useTileCalculatorStore()
      store.roomLength = 4
      store.roomWidth = 3
      store.openings = [{ id: '1', width: 1, height: 2 }]
      expect(store.netArea).toBe(12)
    })

    it('subtracts openings in walls mode', () => {
      const store = useTileCalculatorStore()
      store.mode = 'walls'
      store.wallScope = 'one'
      store.roomLength = 5
      store.roomHeight = 3
      store.openings = [{ id: '1', width: 1, height: 2 }]
      expect(store.netArea).toBe(13)
    })

    it('clamps netArea to 0 when openings exceed room area', () => {
      const store = useTileCalculatorStore()
      store.mode = 'walls'
      store.wallScope = 'one'
      store.roomLength = 2
      store.roomHeight = 2
      store.openings = [{ id: '1', width: 3, height: 3 }]
      expect(store.netArea).toBe(0)
    })
  })

  describe('tilesTotal', () => {
    it('calculates exact tile count with reserve', () => {
      const store = useTileCalculatorStore()
      store.roomLength = 3
      store.roomWidth = 3
      store.tileWidth = 30
      store.tileLength = 30
      store.reservePercent = 10
      // netArea=9, tileAreaM2=0.09, tilesRaw=100, +10%=110
      expect(store.tilesTotal).toBe(110)
    })

    it('rounds up to nearest whole tile', () => {
      const store = useTileCalculatorStore()
      store.roomLength = 1
      store.roomWidth = 1
      store.tileWidth = 33
      store.tileLength = 33
      store.reservePercent = 5
      // netArea=1, tileAreaM2=0.1089, tilesRaw≈9.18, +5%≈9.64 → ceil=10
      expect(store.tilesTotal).toBe(10)
    })
  })

  describe('setLayingPattern', () => {
    it('resets reservePercent to 20 when switching to diagonal', () => {
      const store = useTileCalculatorStore()
      store.reservePercent = 5
      store.setLayingPattern('diagonal')
      expect(store.layingPattern).toBe('diagonal')
      expect(store.reservePercent).toBe(20)
    })

    it('resets reservePercent to 10 when switching to straight', () => {
      const store = useTileCalculatorStore()
      store.reservePercent = 25
      store.setLayingPattern('straight')
      expect(store.layingPattern).toBe('straight')
      expect(store.reservePercent).toBe(10)
    })
  })

  describe('isOpeningsExceedingArea', () => {
    it('returns true when openings exceed room area in walls mode', () => {
      const store = useTileCalculatorStore()
      store.mode = 'walls'
      store.wallScope = 'one'
      store.roomLength = 2
      store.roomHeight = 2
      store.openings = [{ id: '1', width: 3, height: 3 }]
      expect(store.isOpeningsExceedingArea).toBe(true)
    })

    it('returns false in floor mode regardless of openings size', () => {
      const store = useTileCalculatorStore()
      store.roomLength = 1
      store.roomWidth = 1
      store.openings = [{ id: '1', width: 5, height: 5 }]
      expect(store.isOpeningsExceedingArea).toBe(false)
    })
  })

  describe('addOpening / removeOpening', () => {
    it('adds an opening with a unique id', () => {
      const store = useTileCalculatorStore()
      store.addOpening()
      expect(store.openings).toHaveLength(1)
      expect(store.openings[0].id).toBeTruthy()
    })

    it('removes an opening by id', () => {
      const store = useTileCalculatorStore()
      store.addOpening()
      const openingId = store.openings[0].id
      store.removeOpening(openingId)
      expect(store.openings).toHaveLength(0)
    })
  })

  describe('reset', () => {
    it('restores all state to defaults', () => {
      const store = useTileCalculatorStore()
      store.roomLength = 10
      store.mode = 'walls'
      store.layingPattern = 'diagonal'
      store.reservePercent = 25
      store.addOpening()

      store.reset()

      expect(store.roomLength).toBe(0)
      expect(store.mode).toBe('floor')
      expect(store.layingPattern).toBe('straight')
      expect(store.reservePercent).toBe(10)
      expect(store.openings).toHaveLength(0)
    })
  })
})
