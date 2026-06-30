export type AreaMode = 'perimeter' | 'direct'
export type PaintInputMode = 'preset' | 'custom'
export type PaintType = 'latex' | 'facade' | 'alkyd'
export type SurfaceType = 'smooth' | 'plastered' | 'porous'

export interface PaintTypeOption {
  label: string
  value: PaintType
  coverageM2PerLiter: number
}

export interface SurfaceOption {
  label: string
  value: SurfaceType
  coefficient: number
}

export interface PaintOpening {
  id: string
  width: number  // metres
  height: number // metres
}

export const PAINT_TYPE_OPTIONS: PaintTypeOption[] = [
  {
    label: 'Водоемульсійна/латексна',
    value: 'latex',
    coverageM2PerLiter: 8,
  },
  {
    label: 'Фасадна акрилова',
    value: 'facade',
    coverageM2PerLiter: 6.5,
  },
  {
    label: 'Алкідна/масляна',
    value: 'alkyd',
    coverageM2PerLiter: 10,
  },
]

export const SURFACE_OPTIONS: SurfaceOption[] = [
  { label: 'Гладка', value: 'smooth', coefficient: 1.0 },
  { label: 'Штукатурена', value: 'plastered', coefficient: 1.15 },
  { label: 'Пориста', value: 'porous', coefficient: 1.3 },
]

export const COATS_OPTIONS: number[] = [1, 2, 3]
export const RESERVE_OPTIONS: number[] = [10, 15]
export const CAN_VOLUME_PRESETS: number[] = [1, 2.5, 5, 10, 25]

export const DEFAULT_COATS = 2
export const DEFAULT_RESERVE_PERCENT = 10
export const DEFAULT_CAN_VOLUME_L = 5
