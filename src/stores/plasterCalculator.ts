import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import {
  PLASTER_TYPE_OPTIONS,
  DEFAULT_THICKNESS_MM,
  DEFAULT_PLASTER_TYPE,
  DEFAULT_BAG_WEIGHT_KG,
  DEFAULT_RESERVE_PERCENT,
  THICKNESS_MIN_MM,
  THICKNESS_MAX_MM,
  type AreaMode,
  type PlasterType,
} from '@/types/plaster'

export const usePlasterCalculatorStore = defineStore('plasterCalculator', () => {
  // Area
  const areaMode = ref<AreaMode>('perimeter')
  const perimeterM = ref(0)
  const heightM = ref(0)
  const directAreaM2 = ref(0)

  // Thickness
  const thicknessMm = ref(DEFAULT_THICKNESS_MM)

  // Plaster type
  const plasterType = ref<PlasterType>(DEFAULT_PLASTER_TYPE)
  const customConsumptionKgPer10mm = ref(0)

  // Bag weight
  const isCustomBagWeight = ref(false)
  const selectedBagWeightKg = ref(DEFAULT_BAG_WEIGHT_KG)
  const customBagWeightKg = ref(DEFAULT_BAG_WEIGHT_KG)

  // Reserve
  const reservePercent = ref(DEFAULT_RESERVE_PERCENT)

  // --- Computed ---

  const areaM2 = computed((): number => {
    if (areaMode.value === 'direct') return directAreaM2.value
    return perimeterM.value * heightM.value
  })

  const consumptionKgPer10mm = computed((): number => {
    if (plasterType.value === 'custom') return customConsumptionKgPer10mm.value
    const found = PLASTER_TYPE_OPTIONS.find((option) => option.value === plasterType.value)
    return found?.consumptionKgPer10mm ?? 0
  })

  const bagWeightKg = computed((): number =>
    isCustomBagWeight.value ? customBagWeightKg.value : selectedBagWeightKg.value,
  )

  const totalKgNoReserve = computed((): number => {
    if (areaM2.value <= 0 || thicknessMm.value <= 0 || consumptionKgPer10mm.value <= 0) return 0
    return areaM2.value * (thicknessMm.value / 10) * consumptionKgPer10mm.value
  })

  const totalKgWithReserve = computed((): number =>
    totalKgNoReserve.value * (1 + reservePercent.value / 100),
  )

  const bagsNeeded = computed((): number => {
    if (bagWeightKg.value <= 0 || totalKgWithReserve.value <= 0) return 0
    return Math.ceil(totalKgWithReserve.value / bagWeightKg.value)
  })

  const isThicknessOutOfRange = computed((): boolean =>
    thicknessMm.value > 0 &&
    (thicknessMm.value < THICKNESS_MIN_MM || thicknessMm.value > THICKNESS_MAX_MM),
  )

  const isFormValid = computed((): boolean => {
    const hasValidArea =
      areaMode.value === 'direct'
        ? directAreaM2.value > 0
        : perimeterM.value > 0 && heightM.value > 0

    const hasValidConsumption =
      plasterType.value === 'custom' ? customConsumptionKgPer10mm.value > 0 : true

    return (
      hasValidArea &&
      hasValidConsumption &&
      thicknessMm.value > 0 &&
      consumptionKgPer10mm.value > 0 &&
      bagWeightKg.value > 0
    )
  })

  // --- Actions ---

  function selectBagWeight(weightKg: number): void {
    isCustomBagWeight.value = false
    selectedBagWeightKg.value = weightKg
  }

  function enableCustomBagWeight(): void {
    isCustomBagWeight.value = true
  }

  function reset(): void {
    areaMode.value = 'perimeter'
    perimeterM.value = 0
    heightM.value = 0
    directAreaM2.value = 0
    thicknessMm.value = DEFAULT_THICKNESS_MM
    plasterType.value = DEFAULT_PLASTER_TYPE
    customConsumptionKgPer10mm.value = 0
    isCustomBagWeight.value = false
    selectedBagWeightKg.value = DEFAULT_BAG_WEIGHT_KG
    customBagWeightKg.value = DEFAULT_BAG_WEIGHT_KG
    reservePercent.value = DEFAULT_RESERVE_PERCENT
  }

  return {
    areaMode,
    perimeterM,
    heightM,
    directAreaM2,
    thicknessMm,
    plasterType,
    customConsumptionKgPer10mm,
    isCustomBagWeight,
    selectedBagWeightKg,
    customBagWeightKg,
    reservePercent,
    areaM2,
    consumptionKgPer10mm,
    bagWeightKg,
    totalKgNoReserve,
    totalKgWithReserve,
    bagsNeeded,
    isThicknessOutOfRange,
    isFormValid,
    selectBagWeight,
    enableCustomBagWeight,
    reset,
  }
})
