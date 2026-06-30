export type AreaMode = 'perimeter' | 'direct'
export type PlasterType = 'gypsum' | 'cement' | 'custom'

export interface PlasterTypeOption {
  label: string
  value: PlasterType
  consumptionKgPer10mm: number
}

export const PLASTER_TYPE_OPTIONS: PlasterTypeOption[] = [
  {
    label: 'Гіпсова (Rotband, MP-75) — 9 кг/м² / 10 мм',
    value: 'gypsum',
    consumptionKgPer10mm: 9,
  },
  {
    label: 'Цементна (Ceresit CT24) — 16,5 кг/м² / 10 мм',
    value: 'cement',
    consumptionKgPer10mm: 16.5,
  },
  {
    label: 'Свій розхід',
    value: 'custom',
    consumptionKgPer10mm: 0,
  },
]

export const BAG_WEIGHT_PRESETS: number[] = [25, 30]
export const RESERVE_OPTIONS: number[] = [5, 10, 15]

export const DEFAULT_THICKNESS_MM = 15
export const DEFAULT_PLASTER_TYPE: PlasterType = 'gypsum'
export const DEFAULT_BAG_WEIGHT_KG = 30
export const DEFAULT_RESERVE_PERCENT = 10
export const THICKNESS_MIN_MM = 5
export const THICKNESS_MAX_MM = 40
