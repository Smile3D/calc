import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import {
  PAINT_TYPE_OPTIONS,
  SURFACE_OPTIONS,
  DEFAULT_COATS,
  DEFAULT_RESERVE_PERCENT,
  DEFAULT_CAN_VOLUME_L,
  type AreaMode,
  type PaintInputMode,
  type PaintType,
  type SurfaceType,
  type PaintOpening,
} from '@/types/paint'

export const usePaintCalculatorStore = defineStore('paintCalculator', () => {
  // Area
  const areaMode = ref<AreaMode>('perimeter')
  const perimeterM = ref(0)
  const ceilingHeightM = ref(0)
  const directAreaM2 = ref(0)

  // Openings
  const isOpeningsEnabled = ref(false)
  const openings = ref<PaintOpening[]>([])

  // Paint type
  const paintInputMode = ref<PaintInputMode>('preset')
  const selectedPaintType = ref<PaintType>('latex')
  const customLitersPerM2PerCoat = ref(0)

  // Surface
  const surfaceType = ref<SurfaceType>('smooth')

  // Coats & reserve
  const coats = ref(DEFAULT_COATS)
  const reservePercent = ref(DEFAULT_RESERVE_PERCENT)

  // Can volume
  const isCustomCanVolume = ref(false)
  const selectedCanVolumeL = ref(DEFAULT_CAN_VOLUME_L)
  const customCanVolumeL = ref(DEFAULT_CAN_VOLUME_L)

  // --- Computed ---

  const grossAreaM2 = computed((): number => {
    if (areaMode.value === 'direct') return directAreaM2.value
    return perimeterM.value * ceilingHeightM.value
  })

  const totalOpeningsAreaM2 = computed((): number =>
    openings.value.reduce((sum, opening) => sum + opening.width * opening.height, 0),
  )

  const netAreaM2 = computed((): number => {
    const deduction = isOpeningsEnabled.value ? totalOpeningsAreaM2.value : 0
    return Math.max(0, grossAreaM2.value - deduction)
  })

  const litersPerM2PerCoat = computed((): number => {
    if (paintInputMode.value === 'custom') return customLitersPerM2PerCoat.value
    const found = PAINT_TYPE_OPTIONS.find((option) => option.value === selectedPaintType.value)
    if (!found || found.coverageM2PerLiter <= 0) return 0
    return 1 / found.coverageM2PerLiter
  })

  const surfaceCoefficient = computed((): number => {
    const found = SURFACE_OPTIONS.find((option) => option.value === surfaceType.value)
    return found?.coefficient ?? 1
  })

  const litersPerCoat = computed((): number =>
    netAreaM2.value * litersPerM2PerCoat.value * surfaceCoefficient.value,
  )

  const totalLitersNoReserve = computed((): number => litersPerCoat.value * coats.value)

  const totalLitersWithReserve = computed((): number =>
    totalLitersNoReserve.value * (1 + reservePercent.value / 100),
  )

  const canVolumeL = computed((): number =>
    isCustomCanVolume.value ? customCanVolumeL.value : selectedCanVolumeL.value,
  )

  const cansNeeded = computed((): number => {
    if (canVolumeL.value <= 0 || totalLitersWithReserve.value <= 0) return 0
    return Math.ceil(totalLitersWithReserve.value / canVolumeL.value)
  })

  const isNetAreaZero = computed((): boolean =>
    grossAreaM2.value > 0 && netAreaM2.value === 0 && isOpeningsEnabled.value,
  )

  const isFormValid = computed((): boolean => {
    const hasValidArea =
      areaMode.value === 'direct'
        ? directAreaM2.value > 0
        : perimeterM.value > 0 && ceilingHeightM.value > 0

    const hasValidPaint =
      paintInputMode.value === 'custom' ? customLitersPerM2PerCoat.value > 0 : true

    return hasValidArea && hasValidPaint && netAreaM2.value > 0 && canVolumeL.value > 0
  })

  // --- Actions ---

  function addOpening(): void {
    openings.value.push({ id: crypto.randomUUID(), width: 0, height: 0 })
  }

  function removeOpening(id: string): void {
    openings.value = openings.value.filter((opening) => opening.id !== id)
  }

  function selectCanVolume(volumeL: number): void {
    isCustomCanVolume.value = false
    selectedCanVolumeL.value = volumeL
  }

  function enableCustomCanVolume(): void {
    isCustomCanVolume.value = true
  }

  function setPaintInputMode(mode: PaintInputMode): void {
    paintInputMode.value = mode
  }

  function reset(): void {
    areaMode.value = 'perimeter'
    perimeterM.value = 0
    ceilingHeightM.value = 0
    directAreaM2.value = 0
    isOpeningsEnabled.value = false
    openings.value = []
    paintInputMode.value = 'preset'
    selectedPaintType.value = 'latex'
    customLitersPerM2PerCoat.value = 0
    surfaceType.value = 'smooth'
    coats.value = DEFAULT_COATS
    reservePercent.value = DEFAULT_RESERVE_PERCENT
    isCustomCanVolume.value = false
    selectedCanVolumeL.value = DEFAULT_CAN_VOLUME_L
    customCanVolumeL.value = DEFAULT_CAN_VOLUME_L
  }

  return {
    areaMode,
    perimeterM,
    ceilingHeightM,
    directAreaM2,
    isOpeningsEnabled,
    openings,
    paintInputMode,
    selectedPaintType,
    customLitersPerM2PerCoat,
    surfaceType,
    coats,
    reservePercent,
    isCustomCanVolume,
    selectedCanVolumeL,
    customCanVolumeL,
    grossAreaM2,
    totalOpeningsAreaM2,
    netAreaM2,
    litersPerM2PerCoat,
    surfaceCoefficient,
    litersPerCoat,
    totalLitersNoReserve,
    totalLitersWithReserve,
    canVolumeL,
    cansNeeded,
    isNetAreaZero,
    isFormValid,
    addOpening,
    removeOpening,
    selectCanVolume,
    enableCustomCanVolume,
    setPaintInputMode,
    reset,
  }
})
