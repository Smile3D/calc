import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import {
  WALLPAPER_ROLL_PRESETS,
  DEFAULT_TRIM_ALLOWANCE_CM,
  type PerimeterMode,
  type PatternMatch,
  type WallpaperPreset,
  type WallpaperOpening,
} from '@/types/wallpaper'

export const useWallpaperCalculatorStore = defineStore('wallpaperCalculator', () => {
  const perimeterMode = ref<PerimeterMode>('dimensions')
  const manualPerimeter = ref(0)
  const roomLength = ref(0)
  const roomWidth = ref(0)
  const ceilingHeight = ref(0)
  const wallpaperPreset = ref<WallpaperPreset>('0.53x10.05')
  const rollWidthM = ref(0.53)
  const rollLengthM = ref(10.05)
  const patternMatch = ref<PatternMatch>('free')
  const patternRapportCm = ref(0)
  const trimAllowanceCm = ref(DEFAULT_TRIM_ALLOWANCE_CM)
  const isOpeningsEnabled = ref(false)
  const openings = ref<WallpaperOpening[]>([])

  const perimeterM = computed((): number => {
    if (perimeterMode.value === 'manual') return manualPerimeter.value
    return 2 * (roomLength.value + roomWidth.value)
  })

  const totalOpeningsWidthM = computed((): number =>
    openings.value.reduce((sum, opening) => sum + opening.width, 0),
  )

  const effectivePerimeterM = computed((): number => {
    if (!isOpeningsEnabled.value) return perimeterM.value
    return Math.max(0, perimeterM.value - totalOpeningsWidthM.value)
  })

  const stripLengthM = computed((): number =>
    ceilingHeight.value + patternRapportCm.value / 100 + trimAllowanceCm.value / 100,
  )

  const stripsPerRoll = computed((): number => {
    if (stripLengthM.value <= 0) return 0
    return Math.floor(rollLengthM.value / stripLengthM.value)
  })

  const totalStripsNeeded = computed((): number => {
    if (rollWidthM.value <= 0) return 0
    return Math.ceil(effectivePerimeterM.value / rollWidthM.value)
  })

  const rollsNeeded = computed((): number => {
    if (stripsPerRoll.value <= 0) return 0
    return Math.ceil(totalStripsNeeded.value / stripsPerRoll.value)
  })

  const isStripLengthExceedsRoll = computed((): boolean =>
    ceilingHeight.value > 0 && stripsPerRoll.value === 0,
  )

  const isPerimeterZero = computed((): boolean =>
    isOpeningsEnabled.value &&
    perimeterM.value > 0 &&
    totalOpeningsWidthM.value >= perimeterM.value,
  )

  const isFormValid = computed((): boolean => {
    const hasValidPerimeter =
      perimeterMode.value === 'manual'
        ? manualPerimeter.value > 0
        : roomLength.value > 0 && roomWidth.value > 0

    return (
      hasValidPerimeter &&
      ceilingHeight.value > 0 &&
      rollWidthM.value > 0 &&
      rollLengthM.value > 0 &&
      stripsPerRoll.value > 0 &&
      effectivePerimeterM.value > 0
    )
  })

  function addOpening(): void {
    openings.value.push({ id: crypto.randomUUID(), width: 0 })
  }

  function removeOpening(id: string): void {
    openings.value = openings.value.filter((opening) => opening.id !== id)
  }

  function setWallpaperPreset(preset: WallpaperPreset): void {
    wallpaperPreset.value = preset
    if (preset !== 'custom') {
      const found = WALLPAPER_ROLL_PRESETS.find((presetOption) => presetOption.value === preset)
      if (found) {
        rollWidthM.value = found.widthM
        rollLengthM.value = found.lengthM
      }
    }
  }

  function setPatternMatch(pattern: PatternMatch): void {
    patternMatch.value = pattern
    if (pattern === 'free') {
      patternRapportCm.value = 0
    }
  }

  function reset(): void {
    perimeterMode.value = 'dimensions'
    manualPerimeter.value = 0
    roomLength.value = 0
    roomWidth.value = 0
    ceilingHeight.value = 0
    wallpaperPreset.value = '0.53x10.05'
    rollWidthM.value = 0.53
    rollLengthM.value = 10.05
    patternMatch.value = 'free'
    patternRapportCm.value = 0
    trimAllowanceCm.value = DEFAULT_TRIM_ALLOWANCE_CM
    isOpeningsEnabled.value = false
    openings.value = []
  }

  return {
    perimeterMode,
    manualPerimeter,
    roomLength,
    roomWidth,
    ceilingHeight,
    wallpaperPreset,
    rollWidthM,
    rollLengthM,
    patternMatch,
    patternRapportCm,
    trimAllowanceCm,
    isOpeningsEnabled,
    openings,
    perimeterM,
    totalOpeningsWidthM,
    effectivePerimeterM,
    stripLengthM,
    stripsPerRoll,
    totalStripsNeeded,
    rollsNeeded,
    isStripLengthExceedsRoll,
    isPerimeterZero,
    isFormValid,
    addOpening,
    removeOpening,
    setWallpaperPreset,
    setPatternMatch,
    reset,
  }
})
