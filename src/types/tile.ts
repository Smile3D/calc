export type TileMode = 'floor' | 'walls'
export type WallScope = 'all' | 'one'
export type LayingPattern = 'straight' | 'diagonal'
export type TilePreset = '20x30' | '30x30' | '40x40' | '30x60' | '60x60' | 'custom'

export interface Opening {
  id: string
  width: number
  height: number
}

export interface TilePresetOption {
  label: string
  value: TilePreset
  widthCm: number
  lengthCm: number
}

export interface ReserveOption {
  label: string
  value: number
}

export const TILE_PRESETS: TilePresetOption[] = [
  { label: '20×30 (настенная)', value: '20x30', widthCm: 20, lengthCm: 30 },
  { label: '30×30 (напольная)', value: '30x30', widthCm: 30, lengthCm: 30 },
  { label: '40×40 (напольная)', value: '40x40', widthCm: 40, lengthCm: 40 },
  { label: '30×60 (керамогранит)', value: '30x60', widthCm: 30, lengthCm: 60 },
  { label: '60×60 (керамогранит)', value: '60x60', widthCm: 60, lengthCm: 60 },
  { label: 'Свой размер', value: 'custom', widthCm: 0, lengthCm: 0 },
]

export const STRAIGHT_RESERVE_OPTIONS: ReserveOption[] = [
  { label: '5%', value: 5 },
  { label: '10%', value: 10 },
  { label: '15%', value: 15 },
]

export const DIAGONAL_RESERVE_OPTIONS: ReserveOption[] = [
  { label: '15%', value: 15 },
  { label: '20%', value: 20 },
  { label: '25%', value: 25 },
]

export const DEFAULT_STRAIGHT_RESERVE = 10
export const DEFAULT_DIAGONAL_RESERVE = 20
