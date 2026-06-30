export type RoomAreaMode = 'dimensions' | 'direct'
export type PackAreaMode = 'direct' | 'calculate'
export type LayingPattern = 'straight' | 'diagonal' | 'herringbone'
export type LaminatePreset = '1380x193' | '1285x192' | 'custom'

export interface LaminatePresetOption {
  label: string
  value: LaminatePreset
  lengthMm: number
  widthMm: number
}

export interface LayingPatternOption {
  label: string
  value: LayingPattern
  defaultReservePercent: number
}

export const LAMINATE_PRESETS: LaminatePresetOption[] = [
  {
    label: '1380 × 193 мм (стандарт)',
    value: '1380x193',
    lengthMm: 1380,
    widthMm: 193,
  },
  {
    label: '1285 × 192 мм',
    value: '1285x192',
    lengthMm: 1285,
    widthMm: 192,
  },
  {
    label: 'Свій розмір',
    value: 'custom',
    lengthMm: 1380,
    widthMm: 193,
  },
]

export const LAYING_PATTERN_OPTIONS: LayingPatternOption[] = [
  { label: 'Пряма', value: 'straight', defaultReservePercent: 7 },
  { label: 'Діагональна', value: 'diagonal', defaultReservePercent: 15 },
  { label: 'Ялинка', value: 'herringbone', defaultReservePercent: 20 },
]

export const DEFAULT_LAYING_PATTERN: LayingPattern = 'straight'
export const DEFAULT_LAYING_RESERVE_PERCENT = 7
export const DEFAULT_UNDERLAYMENT_RESERVE_PERCENT = 5
