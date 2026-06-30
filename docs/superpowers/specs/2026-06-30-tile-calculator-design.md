# Tile Calculator — Design Spec

**Date:** 2026-06-30  
**Project:** all-calc  
**Stack:** Vue 3 · TypeScript · Pinia · Vite · Composition API (`<script setup>`) · scoped CSS

---

## Overview

A single-page tile quantity calculator. User enters room dimensions, optional openings (doors/windows), tile size, laying pattern, and wastage reserve. The app outputs the total number of tiles needed (in pieces only — no box/pack calculation).

---

## Project Setup Changes

The existing scaffold is plain JavaScript. The following changes are required before adding feature files:

- Install packages: `pinia`, `typescript`, `vue-tsc`
- Replace `jsconfig.json` with `tsconfig.json` (using `@vue/tsconfig` base or inline config)
- Rename `src/main.js` → `src/main.ts`; register Pinia via `createPinia()`
- Update `index.html` title to "Калькулятор плитки"
- `vite.config.js` stays as-is (no conversion needed)

---

## File Structure

```
src/
  types/
    tile.ts               ← types, enums, constants
  stores/
    tileCalculator.ts     ← Pinia store: state + computed + actions
  components/
    TileCalculator.vue    ← single UI component
  main.ts                 ← app entry point (converted from main.js)
```

---

## Types & Constants (`src/types/tile.ts`)

### Enums / union types

```ts
type TileMode = 'floor' | 'walls'
type WallScope = 'all' | 'one'
type LayingPattern = 'straight' | 'diagonal'
type TilePreset = '20x30' | '30x30' | '40x40' | '30x60' | '60x60' | 'custom'
```

### Interfaces

```ts
interface Opening {
  id: string
  width: number   // metres
  height: number  // metres
}

interface TilePresetOption {
  label: string
  value: TilePreset
  widthCm: number
  lengthCm: number
}

interface ReserveOption {
  label: string
  value: number   // percentage integer, e.g. 10
}
```

### Constants

```ts
TILE_PRESETS: TilePresetOption[]  // 5 presets + 'custom' entry
STRAIGHT_RESERVE_OPTIONS: ReserveOption[]  // [5, 10, 15]
DIAGONAL_RESERVE_OPTIONS: ReserveOption[]  // [15, 20, 25]
DEFAULT_STRAIGHT_RESERVE = 10
DEFAULT_DIAGONAL_RESERVE = 20
```

---

## Store (`src/stores/tileCalculator.ts`)

### State

| Field | Type | Default |
|---|---|---|
| `mode` | `TileMode` | `'floor'` |
| `wallScope` | `WallScope` | `'all'` |
| `roomLength` | `number` | `0` |
| `roomWidth` | `number` | `0` |
| `roomHeight` | `number` | `0` |
| `openings` | `Opening[]` | `[]` |
| `tilePreset` | `TilePreset` | `'30x30'` |
| `tileWidth` | `number` | `30` |
| `tileLength` | `number` | `30` |
| `layingPattern` | `LayingPattern` | `'straight'` |
| `reservePercent` | `number` | `10` |

### Computed Getters

**`roomArea: number`**  
- `mode === 'floor'`: `roomLength * roomWidth`  
- `mode === 'walls'`, `wallScope === 'all'`: `(2 * (roomLength + roomWidth)) * roomHeight`  
- `mode === 'walls'`, `wallScope === 'one'`: `roomLength * roomHeight`

**`totalOpeningsArea: number`**  
Sum of `opening.width * opening.height` for all openings.  
Only meaningful (subtracted) when `mode === 'walls'`.

**`netArea: number`**  
- `mode === 'floor'`: `roomArea` (openings not deducted)  
- `mode === 'walls'`: `Math.max(0, roomArea - totalOpeningsArea)`

**`tileAreaM2: number`**  
`(tileWidth / 100) * (tileLength / 100)`

**`tilesWithoutReserve: number`**  
`netArea / tileAreaM2` (or `0` if `tileAreaM2 === 0`)

**`tilesTotal: number`**  
`Math.ceil(tilesWithoutReserve * (1 + reservePercent / 100))`

**`isOpeningsExceedingArea: boolean`**  
`mode === 'walls' && totalOpeningsArea > roomArea && roomArea > 0`

**`isFormValid: boolean`**  
- `mode === 'floor'`: `roomLength > 0 && roomWidth > 0 && tileWidth > 0 && tileLength > 0`  
- `mode === 'walls'`, `wallScope === 'all'`: above + `roomHeight > 0`  
- `mode === 'walls'`, `wallScope === 'one'`: `roomLength > 0 && roomHeight > 0 && tileWidth > 0 && tileLength > 0`

### Actions

**`addOpening()`** — push `{ id: crypto.randomUUID(), width: 0, height: 0 }`

**`removeOpening(id: string)`** — filter openings by id

**`setLayingPattern(pattern: LayingPattern)`** — set `layingPattern`; reset `reservePercent` to `DEFAULT_STRAIGHT_RESERVE` or `DEFAULT_DIAGONAL_RESERVE`

**`setTilePreset(preset: TilePreset)`** — set `tilePreset`; if not `'custom'`, also update `tileWidth` and `tileLength` from preset data

**`reset()`** — restore all state fields to their defaults listed above

---

## Component (`src/components/TileCalculator.vue`)

### Sections (top to bottom)

1. **Размер помещения**  
   - Toggle: "Пол / Стены"  
   - Floor: fields `roomLength` + `roomWidth`  
   - Walls: fields `roomLength` + `roomWidth` (hidden when wallScope = 'one') + `roomHeight`; sub-toggle "Все стены / Одна стена"

2. **Проёмы (двери, окна)**  
   Always visible. Shows a note "не учитываются при расчёте пола" when mode = 'floor'.  
   Dynamic list: each row has width input + height input + delete button.  
   "Добавить проём" button at bottom.  
   Warning block (amber) if `isOpeningsExceedingArea`.

3. **Размер плитки**  
   `<select>` with 6 options (5 presets + "Свой размер").  
   Custom fields (ширина + длина in cm) visible only when preset = 'custom'.

4. **Схема укладки**  
   Toggle button: "Прямая / Диагональная".

5. **Запас на подрезку**  
   Button group of presets. Set changes based on `layingPattern`.

6. **Результат** (shown only when `isFormValid`)  
   - Площадь помещения (до вычета)
   - Вычтенная площадь проёмов (shown only in walls mode, greyed if 0)
   - Чистая площадь
   - Площадь одной плитки
   - Плиток без запаса
   - **Итого плиток** — large, prominent
   - Reset button

### Data binding

Component imports and uses the store directly. All inputs bind via `v-model` to store state. Computed display values come from store getters. No props, no emits.

---

## Calculation Formula Reference

```
roomArea         = f(mode, wallScope, roomLength, roomWidth, roomHeight)
totalOpeningsArea = Σ (opening.width × opening.height)
netArea          = mode=floor ? roomArea : max(0, roomArea − totalOpeningsArea)
tileAreaM2       = (tileWidth/100) × (tileLength/100)
tilesRaw         = netArea / tileAreaM2
tilesTotal       = ceil(tilesRaw × (1 + reservePercent/100))
```

---

## Validation Rules

| Rule | Behaviour |
|---|---|
| All dimension inputs must be > 0 | Result section hidden until `isFormValid` |
| Openings area > room area (walls mode) | Amber warning shown; netArea clamped to 0 |
| Tile dimensions must be > 0 | Covered by `isFormValid` |

---

## Styling

- Single `<style scoped>` in `TileCalculator.vue`
- No CSS framework
- Monochrome base (grays) with one accent colour for the total result
- Section card layout with subtle borders
- Responsive-friendly but desktop-first (single column)
