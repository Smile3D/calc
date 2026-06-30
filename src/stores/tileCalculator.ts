import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import {
  type LayingPattern,
  type Opening,
  type TileMode,
  type TilePreset,
  type WallScope,
  DEFAULT_DIAGONAL_RESERVE,
  DEFAULT_STRAIGHT_RESERVE,
  TILE_PRESETS,
} from '@/types/tile'

export const useTileCalculatorStore = defineStore('tileCalculator', () => {
  const mode = ref<TileMode>('floor')
  const wallScope = ref<WallScope>('all')
  const roomLength = ref<number>(0)
  const roomWidth = ref<number>(0)
  const roomHeight = ref<number>(0)
  const openings = ref<Opening[]>([])
  const tilePreset = ref<TilePreset>('30x30')
  const tileWidth = ref<number>(30)
  const tileLength = ref<number>(30)
  const layingPattern = ref<LayingPattern>('straight')
  const reservePercent = ref<number>(DEFAULT_STRAIGHT_RESERVE)

  const roomArea = computed<number>(() => {
    if (mode.value === 'floor') {
      return roomLength.value * roomWidth.value
    }
    if (wallScope.value === 'all') {
      return (2 * (roomLength.value + roomWidth.value)) * roomHeight.value
    }
    return roomLength.value * roomHeight.value
  })

  const totalOpeningsArea = computed<number>(() =>
    openings.value.reduce((sum, opening) => sum + opening.width * opening.height, 0),
  )

  const netArea = computed<number>(() => {
    if (mode.value === 'floor') return roomArea.value
    return Math.max(0, roomArea.value - totalOpeningsArea.value)
  })

  const tileAreaM2 = computed<number>(
    () => (tileWidth.value / 100) * (tileLength.value / 100),
  )

  const tilesWithoutReserve = computed<number>(() => {
    if (tileAreaM2.value === 0) return 0
    return netArea.value / tileAreaM2.value
  })

  const tilesTotal = computed<number>(() => {
    const rawCount = tilesWithoutReserve.value * (1 + reservePercent.value / 100)
    return Math.ceil(parseFloat(rawCount.toFixed(10)))
  })

  const isOpeningsExceedingArea = computed<boolean>(
    () =>
      mode.value === 'walls' &&
      roomArea.value > 0 &&
      totalOpeningsArea.value > roomArea.value,
  )

  const isFormValid = computed<boolean>(() => {
    if (tileWidth.value <= 0 || tileLength.value <= 0) return false
    if (mode.value === 'floor') {
      return roomLength.value > 0 && roomWidth.value > 0
    }
    if (wallScope.value === 'one') {
      return roomLength.value > 0 && roomHeight.value > 0
    }
    return roomLength.value > 0 && roomWidth.value > 0 && roomHeight.value > 0
  })

  function addOpening(): void {
    openings.value.push({ id: crypto.randomUUID(), width: 0, height: 0 })
  }

  function removeOpening(openingId: string): void {
    openings.value = openings.value.filter((opening) => opening.id !== openingId)
  }

  function setLayingPattern(pattern: LayingPattern): void {
    layingPattern.value = pattern
    reservePercent.value =
      pattern === 'diagonal' ? DEFAULT_DIAGONAL_RESERVE : DEFAULT_STRAIGHT_RESERVE
  }

  function setTilePreset(preset: TilePreset): void {
    tilePreset.value = preset
    if (preset !== 'custom') {
      const found = TILE_PRESETS.find((option) => option.value === preset)
      if (found) {
        tileWidth.value = found.widthCm
        tileLength.value = found.lengthCm
      }
    }
  }

  function reset(): void {
    mode.value = 'floor'
    wallScope.value = 'all'
    roomLength.value = 0
    roomWidth.value = 0
    roomHeight.value = 0
    openings.value = []
    tilePreset.value = '30x30'
    tileWidth.value = 30
    tileLength.value = 30
    layingPattern.value = 'straight'
    reservePercent.value = DEFAULT_STRAIGHT_RESERVE
  }

  return {
    mode,
    wallScope,
    roomLength,
    roomWidth,
    roomHeight,
    openings,
    tilePreset,
    tileWidth,
    tileLength,
    layingPattern,
    reservePercent,
    roomArea,
    totalOpeningsArea,
    netArea,
    tileAreaM2,
    tilesWithoutReserve,
    tilesTotal,
    isOpeningsExceedingArea,
    isFormValid,
    addOpening,
    removeOpening,
    setLayingPattern,
    setTilePreset,
    reset,
  }
})
