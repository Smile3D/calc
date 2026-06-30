import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import {
  LAMINATE_PRESETS,
  LAYING_PATTERN_OPTIONS,
  DEFAULT_LAYING_RESERVE_PERCENT,
  DEFAULT_UNDERLAYMENT_RESERVE_PERCENT,
  type RoomAreaMode,
  type PackAreaMode,
  type LayingPattern,
  type LaminatePreset,
} from '@/types/laminate'

export const useLaminateCalculatorStore = defineStore('laminateCalculator', () => {
  // Room area
  const roomAreaMode = ref<RoomAreaMode>('dimensions')
  const roomLength = ref(0)
  const roomWidth = ref(0)
  const directAreaM2 = ref(0)

  // Laminate size
  const laminatePreset = ref<LaminatePreset>('1380x193')
  const laminateLengthMm = ref(1380)
  const laminateWidthMm = ref(193)

  // Pack area
  const packAreaMode = ref<PackAreaMode>('direct')
  const packAreaInputM2 = ref(0)
  const piecesPerPack = ref(0)

  // Laying pattern & reserve
  const layingPattern = ref<LayingPattern>('straight')
  const layingReservePercent = ref(DEFAULT_LAYING_RESERVE_PERCENT)

  // Underlayment
  const isUnderlaymentEnabled = ref(false)
  const underlaymentReservePercent = ref(DEFAULT_UNDERLAYMENT_RESERVE_PERCENT)

  // --- Computed ---

  const roomAreaM2 = computed((): number => {
    if (roomAreaMode.value === 'direct') return directAreaM2.value
    return roomLength.value * roomWidth.value
  })

  const laminatePieceAreaM2 = computed((): number =>
    (laminateLengthMm.value / 1000) * (laminateWidthMm.value / 1000),
  )

  const packAreaM2 = computed((): number => {
    if (packAreaMode.value === 'direct') return packAreaInputM2.value
    return laminatePieceAreaM2.value * piecesPerPack.value
  })

  const areaWithReserve = computed((): number =>
    roomAreaM2.value * (1 + layingReservePercent.value / 100),
  )

  const packsNeeded = computed((): number => {
    if (packAreaM2.value <= 0) return 0
    return Math.ceil(areaWithReserve.value / packAreaM2.value)
  })

  const underlaymentAreaM2 = computed((): number =>
    roomAreaM2.value * (1 + underlaymentReservePercent.value / 100),
  )

  const isPackAreaValid = computed((): boolean => packAreaM2.value > 0)

  const isFormValid = computed((): boolean => {
    const hasValidRoomArea =
      roomAreaMode.value === 'direct'
        ? directAreaM2.value > 0
        : roomLength.value > 0 && roomWidth.value > 0

    return hasValidRoomArea && isPackAreaValid.value && roomAreaM2.value > 0
  })

  // --- Actions ---

  function setLaminatePreset(preset: LaminatePreset): void {
    laminatePreset.value = preset
    if (preset !== 'custom') {
      const found = LAMINATE_PRESETS.find((option) => option.value === preset)
      if (found) {
        laminateLengthMm.value = found.lengthMm
        laminateWidthMm.value = found.widthMm
      }
    }
  }

  function setLayingPattern(pattern: LayingPattern): void {
    layingPattern.value = pattern
    const found = LAYING_PATTERN_OPTIONS.find((option) => option.value === pattern)
    if (found) {
      layingReservePercent.value = found.defaultReservePercent
    }
  }

  function reset(): void {
    roomAreaMode.value = 'dimensions'
    roomLength.value = 0
    roomWidth.value = 0
    directAreaM2.value = 0
    laminatePreset.value = '1380x193'
    laminateLengthMm.value = 1380
    laminateWidthMm.value = 193
    packAreaMode.value = 'direct'
    packAreaInputM2.value = 0
    piecesPerPack.value = 0
    layingPattern.value = 'straight'
    layingReservePercent.value = DEFAULT_LAYING_RESERVE_PERCENT
    isUnderlaymentEnabled.value = false
    underlaymentReservePercent.value = DEFAULT_UNDERLAYMENT_RESERVE_PERCENT
  }

  return {
    roomAreaMode,
    roomLength,
    roomWidth,
    directAreaM2,
    laminatePreset,
    laminateLengthMm,
    laminateWidthMm,
    packAreaMode,
    packAreaInputM2,
    piecesPerPack,
    layingPattern,
    layingReservePercent,
    isUnderlaymentEnabled,
    underlaymentReservePercent,
    roomAreaM2,
    laminatePieceAreaM2,
    packAreaM2,
    areaWithReserve,
    packsNeeded,
    underlaymentAreaM2,
    isPackAreaValid,
    isFormValid,
    setLaminatePreset,
    setLayingPattern,
    reset,
  }
})
