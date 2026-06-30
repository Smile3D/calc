export type PerimeterMode = 'manual' | 'dimensions'
export type PatternMatch = 'free' | 'straight' | 'offset'
export type WallpaperPreset = '0.53x10.05' | '1.06x10.05' | '1.06x25' | 'custom'

export interface WallpaperRollPreset {
  label: string
  value: WallpaperPreset
  widthM: number
  lengthM: number
}

export interface WallpaperOpening {
  id: string
  width: number // metres
}

export const WALLPAPER_ROLL_PRESETS: WallpaperRollPreset[] = [
  {
    label: '0,53 × 10,05 м (стандартні/полуметрові)',
    value: '0.53x10.05',
    widthM: 0.53,
    lengthM: 10.05,
  },
  {
    label: '1,06 × 10,05 м (метрові/флізелінові)',
    value: '1.06x10.05',
    widthM: 1.06,
    lengthM: 10.05,
  },
  {
    label: '1,06 × 25 м (флізелінові подовжені)',
    value: '1.06x25',
    widthM: 1.06,
    lengthM: 25,
  },
  {
    label: 'Свій розмір',
    value: 'custom',
    widthM: 0.53,
    lengthM: 10.05,
  },
]

export const TRIM_ALLOWANCE_OPTIONS: number[] = [5, 10, 15]
export const DEFAULT_TRIM_ALLOWANCE_CM = 10
