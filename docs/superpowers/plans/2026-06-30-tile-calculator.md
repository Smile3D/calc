# Tile Calculator Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a Vue 3 + TypeScript + Pinia single-page tile quantity calculator (штуки only, no box/pack rounding).

**Architecture:** Single Pinia store holds all state and exposes computed getters for room area, net area, and tile count. One `TileCalculator.vue` component consumes the store directly via `<script setup>`. Types and constants live in `src/types/tile.ts` with no logic.

**Tech Stack:** Vue 3.5, TypeScript, Pinia, Vite, Vitest, jsdom

## Global Constraints

- Composition API with `<script setup>` in all `.vue` files — no Options API
- No CSS frameworks — `<style scoped>` only inside the component
- Calculate in pieces (штуки) only — no box/pack output
- All identifiers in English, full descriptive names (no abbreviations)
- `strict: true` TypeScript throughout — no `any`

---

### Task 1: TypeScript + Pinia + Vitest project setup

**Files:**
- Create: `tsconfig.json`
- Create: `src/env.d.ts`
- Create: `src/main.ts`
- Delete: `jsconfig.json`, `src/main.js`
- Modify: `index.html`, `vite.config.js`, `package.json`

**Interfaces:**
- Produces: working TypeScript + Pinia + Vitest project that `npm run dev` and `npx vitest run` both succeed on

- [ ] **Step 1: Initialize git repository**

```bash
git init
git add .
git commit -m "chore: initial Vue 3 scaffold"
```

- [ ] **Step 2: Install dependencies**

```bash
npm install pinia
npm install -D typescript vue-tsc vitest jsdom
```

Expected: `package.json` now lists `pinia` in `dependencies` and the four new packages in `devDependencies`.

- [ ] **Step 3: Create `tsconfig.json`**

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "preserve",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["src/**/*.ts", "src/**/*.d.ts", "src/**/*.tsx", "src/**/*.vue"]
}
```

- [ ] **Step 4: Delete `jsconfig.json`**

```bash
rm jsconfig.json
```

- [ ] **Step 5: Create `src/env.d.ts`**

```typescript
/// <reference types="vite/client" />
```

- [ ] **Step 6: Create `src/main.ts`**

```typescript
import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'

createApp(App).use(createPinia()).mount('#app')
```

- [ ] **Step 7: Delete `src/main.js`**

```bash
rm src/main.js
```

- [ ] **Step 8: Update `index.html`**

Replace the full file:

```html
<!DOCTYPE html>
<html lang="ru">
  <head>
    <meta charset="UTF-8">
    <link rel="icon" href="/favicon.ico">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Калькулятор плитки</title>
  </head>
  <body>
    <div id="app"></div>
    <script type="module" src="/src/main.ts"></script>
  </body>
</html>
```

- [ ] **Step 9: Update `vite.config.js` to add Vitest config**

Replace the full file:

```js
import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

export default defineConfig({
  plugins: [
    vue(),
    vueDevTools(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
  },
})
```

- [ ] **Step 10: Add `test` and `type-check` scripts to `package.json`**

Update the `scripts` section:

```json
"scripts": {
  "dev": "vite",
  "build": "vite build",
  "preview": "vite preview",
  "type-check": "vue-tsc --noEmit",
  "test": "vitest"
}
```

- [ ] **Step 11: Verify the dev server starts**

```bash
npm run dev
```

Expected: server starts, browser shows default Vue scaffold with no console errors. Stop with Ctrl+C.

- [ ] **Step 12: Commit**

```bash
git add .
git commit -m "chore: add TypeScript, Pinia, Vitest"
```

---

### Task 2: Types and constants

**Files:**
- Create: `src/types/tile.ts`

**Interfaces:**
- Produces: `TileMode`, `WallScope`, `LayingPattern`, `TilePreset`, `Opening`, `TilePresetOption`, `ReserveOption`, `TILE_PRESETS`, `STRAIGHT_RESERVE_OPTIONS`, `DIAGONAL_RESERVE_OPTIONS`, `DEFAULT_STRAIGHT_RESERVE` (= 10), `DEFAULT_DIAGONAL_RESERVE` (= 20)

- [ ] **Step 1: Create `src/types/tile.ts`**

```typescript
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
```

- [ ] **Step 2: Verify TypeScript accepts the file**

```bash
npx vue-tsc --noEmit
```

Expected: no errors in `src/types/tile.ts`. (Errors in the existing scaffold `HelloWorld.vue` etc. are acceptable — they will be cleaned in Task 4.)

- [ ] **Step 3: Commit**

```bash
git add src/types/tile.ts
git commit -m "feat: add tile types and constants"
```

---

### Task 3: Pinia store with tests

**Files:**
- Create: `src/stores/__tests__/tileCalculator.test.ts`
- Create: `src/stores/tileCalculator.ts`

**Interfaces:**
- Consumes: all exports from `src/types/tile.ts`
- Produces: `useTileCalculatorStore()` — returns the following

  State refs (writable from outside): `mode`, `wallScope`, `roomLength`, `roomWidth`, `roomHeight`, `openings`, `tilePreset`, `tileWidth`, `tileLength`, `layingPattern`, `reservePercent`

  Computed (read-only): `roomArea`, `totalOpeningsArea`, `netArea`, `tileAreaM2`, `tilesWithoutReserve`, `tilesTotal`, `isOpeningsExceedingArea`, `isFormValid`

  Actions: `addOpening(): void`, `removeOpening(openingId: string): void`, `setLayingPattern(pattern: LayingPattern): void`, `setTilePreset(preset: TilePreset): void`, `reset(): void`

- [ ] **Step 1: Create the test file `src/stores/__tests__/tileCalculator.test.ts`**

```typescript
import { beforeEach, describe, expect, it } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useTileCalculatorStore } from '../tileCalculator'

describe('useTileCalculatorStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  describe('roomArea', () => {
    it('computes floor area as length × width', () => {
      const store = useTileCalculatorStore()
      store.roomLength = 3
      store.roomWidth = 4
      expect(store.roomArea).toBe(12)
    })

    it('computes all-walls area as (2 × (length + width)) × height', () => {
      const store = useTileCalculatorStore()
      store.mode = 'walls'
      store.wallScope = 'all'
      store.roomLength = 3
      store.roomWidth = 4
      store.roomHeight = 2.5
      expect(store.roomArea).toBe(35)
    })

    it('computes one-wall area as length × height', () => {
      const store = useTileCalculatorStore()
      store.mode = 'walls'
      store.wallScope = 'one'
      store.roomLength = 3
      store.roomHeight = 2.5
      expect(store.roomArea).toBe(7.5)
    })
  })

  describe('netArea', () => {
    it('does not subtract openings in floor mode', () => {
      const store = useTileCalculatorStore()
      store.roomLength = 4
      store.roomWidth = 3
      store.openings = [{ id: '1', width: 1, height: 2 }]
      expect(store.netArea).toBe(12)
    })

    it('subtracts openings in walls mode', () => {
      const store = useTileCalculatorStore()
      store.mode = 'walls'
      store.wallScope = 'one'
      store.roomLength = 5
      store.roomHeight = 3
      store.openings = [{ id: '1', width: 1, height: 2 }]
      expect(store.netArea).toBe(13)
    })

    it('clamps netArea to 0 when openings exceed room area', () => {
      const store = useTileCalculatorStore()
      store.mode = 'walls'
      store.wallScope = 'one'
      store.roomLength = 2
      store.roomHeight = 2
      store.openings = [{ id: '1', width: 3, height: 3 }]
      expect(store.netArea).toBe(0)
    })
  })

  describe('tilesTotal', () => {
    it('calculates exact tile count with reserve', () => {
      const store = useTileCalculatorStore()
      store.roomLength = 3
      store.roomWidth = 3
      store.tileWidth = 30
      store.tileLength = 30
      store.reservePercent = 10
      // netArea=9, tileAreaM2=0.09, tilesRaw=100, +10%=110
      expect(store.tilesTotal).toBe(110)
    })

    it('rounds up to nearest whole tile', () => {
      const store = useTileCalculatorStore()
      store.roomLength = 1
      store.roomWidth = 1
      store.tileWidth = 33
      store.tileLength = 33
      store.reservePercent = 5
      // netArea=1, tileAreaM2=0.1089, tilesRaw≈9.18, +5%≈9.64 → ceil=10
      expect(store.tilesTotal).toBe(10)
    })
  })

  describe('setLayingPattern', () => {
    it('resets reservePercent to 20 when switching to diagonal', () => {
      const store = useTileCalculatorStore()
      store.reservePercent = 5
      store.setLayingPattern('diagonal')
      expect(store.layingPattern).toBe('diagonal')
      expect(store.reservePercent).toBe(20)
    })

    it('resets reservePercent to 10 when switching to straight', () => {
      const store = useTileCalculatorStore()
      store.reservePercent = 25
      store.setLayingPattern('straight')
      expect(store.layingPattern).toBe('straight')
      expect(store.reservePercent).toBe(10)
    })
  })

  describe('isOpeningsExceedingArea', () => {
    it('returns true when openings exceed room area in walls mode', () => {
      const store = useTileCalculatorStore()
      store.mode = 'walls'
      store.wallScope = 'one'
      store.roomLength = 2
      store.roomHeight = 2
      store.openings = [{ id: '1', width: 3, height: 3 }]
      expect(store.isOpeningsExceedingArea).toBe(true)
    })

    it('returns false in floor mode regardless of openings size', () => {
      const store = useTileCalculatorStore()
      store.roomLength = 1
      store.roomWidth = 1
      store.openings = [{ id: '1', width: 5, height: 5 }]
      expect(store.isOpeningsExceedingArea).toBe(false)
    })
  })

  describe('addOpening / removeOpening', () => {
    it('adds an opening with a unique id', () => {
      const store = useTileCalculatorStore()
      store.addOpening()
      expect(store.openings).toHaveLength(1)
      expect(store.openings[0].id).toBeTruthy()
    })

    it('removes an opening by id', () => {
      const store = useTileCalculatorStore()
      store.addOpening()
      const openingId = store.openings[0].id
      store.removeOpening(openingId)
      expect(store.openings).toHaveLength(0)
    })
  })

  describe('reset', () => {
    it('restores all state to defaults', () => {
      const store = useTileCalculatorStore()
      store.roomLength = 10
      store.mode = 'walls'
      store.layingPattern = 'diagonal'
      store.reservePercent = 25
      store.addOpening()

      store.reset()

      expect(store.roomLength).toBe(0)
      expect(store.mode).toBe('floor')
      expect(store.layingPattern).toBe('straight')
      expect(store.reservePercent).toBe(10)
      expect(store.openings).toHaveLength(0)
    })
  })
})
```

- [ ] **Step 2: Run tests — verify they fail with "module not found"**

```bash
npx vitest run
```

Expected: all tests fail because `../tileCalculator` does not exist yet.

- [ ] **Step 3: Create `src/stores/tileCalculator.ts`**

```typescript
import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import {
  type LayingPattern,
  type Opening,
  type TileMode,
  type TilePreset,
  type WallScope,
  DEFAULT_DIAGONAL_RESERVE,
  DEFAULT_STRAIGHT_RESERVE,
  TILE_PRESETS,
} from '@/types/tile'

export const useTileCalculatorStore = defineStore('tileCalculator', () => {
  const mode = ref<TileMode>('floor')
  const wallScope = ref<WallScope>('all')
  const roomLength = ref<number>(0)
  const roomWidth = ref<number>(0)
  const roomHeight = ref<number>(0)
  const openings = ref<Opening[]>([])
  const tilePreset = ref<TilePreset>('30x30')
  const tileWidth = ref<number>(30)
  const tileLength = ref<number>(30)
  const layingPattern = ref<LayingPattern>('straight')
  const reservePercent = ref<number>(DEFAULT_STRAIGHT_RESERVE)

  const roomArea = computed<number>(() => {
    if (mode.value === 'floor') {
      return roomLength.value * roomWidth.value
    }
    if (wallScope.value === 'all') {
      return (2 * (roomLength.value + roomWidth.value)) * roomHeight.value
    }
    return roomLength.value * roomHeight.value
  })

  const totalOpeningsArea = computed<number>(() =>
    openings.value.reduce((sum, opening) => sum + opening.width * opening.height, 0),
  )

  const netArea = computed<number>(() => {
    if (mode.value === 'floor') return roomArea.value
    return Math.max(0, roomArea.value - totalOpeningsArea.value)
  })

  const tileAreaM2 = computed<number>(
    () => (tileWidth.value / 100) * (tileLength.value / 100),
  )

  const tilesWithoutReserve = computed<number>(() => {
    if (tileAreaM2.value === 0) return 0
    return netArea.value / tileAreaM2.value
  })

  const tilesTotal = computed<number>(() =>
    Math.ceil(tilesWithoutReserve.value * (1 + reservePercent.value / 100)),
  )

  const isOpeningsExceedingArea = computed<boolean>(
    () =>
      mode.value === 'walls' &&
      roomArea.value > 0 &&
      totalOpeningsArea.value > roomArea.value,
  )

  const isFormValid = computed<boolean>(() => {
    if (tileWidth.value <= 0 || tileLength.value <= 0) return false
    if (mode.value === 'floor') {
      return roomLength.value > 0 && roomWidth.value > 0
    }
    if (wallScope.value === 'one') {
      return roomLength.value > 0 && roomHeight.value > 0
    }
    return roomLength.value > 0 && roomWidth.value > 0 && roomHeight.value > 0
  })

  function addOpening(): void {
    openings.value.push({ id: crypto.randomUUID(), width: 0, height: 0 })
  }

  function removeOpening(openingId: string): void {
    openings.value = openings.value.filter((opening) => opening.id !== openingId)
  }

  function setLayingPattern(pattern: LayingPattern): void {
    layingPattern.value = pattern
    reservePercent.value =
      pattern === 'diagonal' ? DEFAULT_DIAGONAL_RESERVE : DEFAULT_STRAIGHT_RESERVE
  }

  function setTilePreset(preset: TilePreset): void {
    tilePreset.value = preset
    if (preset !== 'custom') {
      const found = TILE_PRESETS.find((option) => option.value === preset)
      if (found) {
        tileWidth.value = found.widthCm
        tileLength.value = found.lengthCm
      }
    }
  }

  function reset(): void {
    mode.value = 'floor'
    wallScope.value = 'all'
    roomLength.value = 0
    roomWidth.value = 0
    roomHeight.value = 0
    openings.value = []
    tilePreset.value = '30x30'
    tileWidth.value = 30
    tileLength.value = 30
    layingPattern.value = 'straight'
    reservePercent.value = DEFAULT_STRAIGHT_RESERVE
  }

  return {
    mode,
    wallScope,
    roomLength,
    roomWidth,
    roomHeight,
    openings,
    tilePreset,
    tileWidth,
    tileLength,
    layingPattern,
    reservePercent,
    roomArea,
    totalOpeningsArea,
    netArea,
    tileAreaM2,
    tilesWithoutReserve,
    tilesTotal,
    isOpeningsExceedingArea,
    isFormValid,
    addOpening,
    removeOpening,
    setLayingPattern,
    setTilePreset,
    reset,
  }
})
```

- [ ] **Step 4: Run tests — verify all pass**

```bash
npx vitest run
```

Expected: 13 tests pass, 0 fail.

- [ ] **Step 5: Commit**

```bash
git add src/stores/
git commit -m "feat: add tile calculator store with tests"
```

---

### Task 4: Clean up default scaffold

**Files:**
- Modify: `src/App.vue`
- Modify: `src/assets/base.css`
- Modify: `src/assets/main.css`
- Delete: `src/components/HelloWorld.vue`, `src/components/TheWelcome.vue`, `src/components/WelcomeItem.vue`, `src/components/icons/`

**Interfaces:**
- Consumes: stub `TileCalculator.vue` (created here as placeholder)
- Produces: clean app shell that type-checks cleanly and renders "Калькулятор плитки"

- [ ] **Step 1: Create a stub `src/components/TileCalculator.vue`**

```vue
<script setup lang="ts">
</script>

<template>
  <div>Калькулятор плитки</div>
</template>
```

- [ ] **Step 2: Replace `src/App.vue`**

```vue
<script setup lang="ts">
import TileCalculator from '@/components/TileCalculator.vue'
</script>

<template>
  <TileCalculator />
</template>
```

- [ ] **Step 3: Replace `src/assets/base.css`**

```css
*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  background: #f5f5f5;
  color: #1a1a1a;
  font-family: system-ui, -apple-system, sans-serif;
  line-height: 1.5;
}
```

- [ ] **Step 4: Clear `src/assets/main.css`**

Replace the entire file with an empty string (all component styles will live in `TileCalculator.vue`'s scoped block).

- [ ] **Step 5: Delete unused scaffold components**

```bash
rm -rf src/components/HelloWorld.vue \
        src/components/TheWelcome.vue \
        src/components/WelcomeItem.vue \
        src/components/icons/
```

- [ ] **Step 6: Verify type-check passes**

```bash
npx vue-tsc --noEmit
```

Expected: exits with no errors.

- [ ] **Step 7: Verify dev server renders the stub**

```bash
npm run dev
```

Expected: browser shows "Калькулятор плитки" text, no console errors. Stop with Ctrl+C.

- [ ] **Step 8: Commit**

```bash
git add -A
git commit -m "chore: replace scaffold with clean app shell"
```

---

### Task 5: TileCalculator.vue — full component

**Files:**
- Modify: `src/components/TileCalculator.vue`

**Interfaces:**
- Consumes: `useTileCalculatorStore` (all state refs, computed, and actions), `TILE_PRESETS`, `STRAIGHT_RESERVE_OPTIONS`, `DIAGONAL_RESERVE_OPTIONS` from `@/types/tile`

- [ ] **Step 1: Replace `src/components/TileCalculator.vue` with the full implementation**

```vue
<script setup lang="ts">
import { useTileCalculatorStore } from '@/stores/tileCalculator'
import {
  DIAGONAL_RESERVE_OPTIONS,
  STRAIGHT_RESERVE_OPTIONS,
  TILE_PRESETS,
  type TilePreset,
} from '@/types/tile'

const store = useTileCalculatorStore()

function handleTilePresetChange(event: Event): void {
  store.setTilePreset((event.target as HTMLSelectElement).value as TilePreset)
}
</script>

<template>
  <div class="calculator">
    <h1 class="calculator__title">Калькулятор плитки</h1>

    <!-- Room size -->
    <section class="card">
      <h2 class="card__heading">Размер помещения</h2>

      <div class="toggle-group">
        <button
          type="button"
          class="toggle-btn"
          :class="{ 'toggle-btn--active': store.mode === 'floor' }"
          @click="store.mode = 'floor'"
        >
          Пол
        </button>
        <button
          type="button"
          class="toggle-btn"
          :class="{ 'toggle-btn--active': store.mode === 'walls' }"
          @click="store.mode = 'walls'"
        >
          Стены
        </button>
      </div>

      <div class="fields-row">
        <label class="field">
          <span class="field__label">Длина (м)</span>
          <input
            v-model.number="store.roomLength"
            type="number"
            min="0.01"
            step="0.01"
            class="field__input"
          />
        </label>

        <label v-if="store.mode === 'floor' || store.wallScope === 'all'" class="field">
          <span class="field__label">Ширина (м)</span>
          <input
            v-model.number="store.roomWidth"
            type="number"
            min="0.01"
            step="0.01"
            class="field__input"
          />
        </label>

        <label v-if="store.mode === 'walls'" class="field">
          <span class="field__label">Высота (м)</span>
          <input
            v-model.number="store.roomHeight"
            type="number"
            min="0.01"
            step="0.01"
            class="field__input"
          />
        </label>
      </div>

      <div v-if="store.mode === 'walls'" class="toggle-group toggle-group--spaced">
        <button
          type="button"
          class="toggle-btn"
          :class="{ 'toggle-btn--active': store.wallScope === 'all' }"
          @click="store.wallScope = 'all'"
        >
          Все стены
        </button>
        <button
          type="button"
          class="toggle-btn"
          :class="{ 'toggle-btn--active': store.wallScope === 'one' }"
          @click="store.wallScope = 'one'"
        >
          Одна стена
        </button>
      </div>
    </section>

    <!-- Openings -->
    <section class="card">
      <h2 class="card__heading">Проёмы (двери, окна)</h2>

      <p v-if="store.mode === 'floor'" class="hint">
        В режиме «Пол» проёмы не вычитаются из площади.
      </p>

      <div v-if="store.isOpeningsExceedingArea" class="warning">
        Суммарная площадь проёмов превышает площадь помещения — чистая площадь принята равной 0.
      </div>

      <div
        v-for="opening in store.openings"
        :key="opening.id"
        class="opening-row"
      >
        <label class="field">
          <span class="field__label">Ширина (м)</span>
          <input
            v-model.number="opening.width"
            type="number"
            min="0.01"
            step="0.01"
            class="field__input"
          />
        </label>
        <label class="field">
          <span class="field__label">Высота (м)</span>
          <input
            v-model.number="opening.height"
            type="number"
            min="0.01"
            step="0.01"
            class="field__input"
          />
        </label>
        <button
          type="button"
          class="btn-remove"
          aria-label="Удалить проём"
          @click="store.removeOpening(opening.id)"
        >
          ✕
        </button>
      </div>

      <button type="button" class="btn-outline" @click="store.addOpening()">
        + Добавить проём
      </button>
    </section>

    <!-- Tile size -->
    <section class="card">
      <h2 class="card__heading">Размер плитки</h2>

      <label class="field">
        <span class="field__label">Формат</span>
        <select
          :value="store.tilePreset"
          class="field__select"
          @change="handleTilePresetChange"
        >
          <option
            v-for="preset in TILE_PRESETS"
            :key="preset.value"
            :value="preset.value"
          >
            {{ preset.label }}
          </option>
        </select>
      </label>

      <div v-if="store.tilePreset === 'custom'" class="fields-row fields-row--spaced">
        <label class="field">
          <span class="field__label">Ширина (см)</span>
          <input
            v-model.number="store.tileWidth"
            type="number"
            min="1"
            step="1"
            class="field__input"
          />
        </label>
        <label class="field">
          <span class="field__label">Длина (см)</span>
          <input
            v-model.number="store.tileLength"
            type="number"
            min="1"
            step="1"
            class="field__input"
          />
        </label>
      </div>
    </section>

    <!-- Laying pattern -->
    <section class="card">
      <h2 class="card__heading">Схема укладки</h2>

      <div class="toggle-group">
        <button
          type="button"
          class="toggle-btn"
          :class="{ 'toggle-btn--active': store.layingPattern === 'straight' }"
          @click="store.setLayingPattern('straight')"
        >
          Прямая
        </button>
        <button
          type="button"
          class="toggle-btn"
          :class="{ 'toggle-btn--active': store.layingPattern === 'diagonal' }"
          @click="store.setLayingPattern('diagonal')"
        >
          Диагональная
        </button>
      </div>
    </section>

    <!-- Reserve -->
    <section class="card">
      <h2 class="card__heading">Запас на подрезку</h2>

      <div class="btn-group">
        <button
          v-for="option in store.layingPattern === 'straight'
            ? STRAIGHT_RESERVE_OPTIONS
            : DIAGONAL_RESERVE_OPTIONS"
          :key="option.value"
          type="button"
          class="btn-preset"
          :class="{ 'btn-preset--active': store.reservePercent === option.value }"
          @click="store.reservePercent = option.value"
        >
          {{ option.label }}
        </button>
      </div>
    </section>

    <!-- Result -->
    <section v-if="store.isFormValid" class="card card--result">
      <h2 class="card__heading">Результат</h2>

      <dl class="result-list">
        <div class="result-row">
          <dt>Площадь помещения</dt>
          <dd>{{ store.roomArea.toFixed(2) }} м²</dd>
        </div>
        <div v-if="store.mode === 'walls'" class="result-row result-row--secondary">
          <dt>Площадь проёмов</dt>
          <dd>{{ store.totalOpeningsArea.toFixed(2) }} м²</dd>
        </div>
        <div class="result-row">
          <dt>Чистая площадь</dt>
          <dd>{{ store.netArea.toFixed(2) }} м²</dd>
        </div>
        <div class="result-row result-row--secondary">
          <dt>Площадь одной плитки</dt>
          <dd>{{ store.tileAreaM2.toFixed(4) }} м²</dd>
        </div>
        <div class="result-row result-row--secondary">
          <dt>Плиток без запаса</dt>
          <dd>{{ Math.ceil(store.tilesWithoutReserve) }} шт.</dd>
        </div>
      </dl>

      <div class="result-total">
        <span class="result-total__label">
          Итого с запасом {{ store.reservePercent }}%
        </span>
        <span class="result-total__value">{{ store.tilesTotal }} шт.</span>
      </div>

      <button type="button" class="btn-reset" @click="store.reset()">
        Сбросить
      </button>
    </section>
  </div>
</template>

<style scoped>
.calculator {
  max-width: 560px;
  margin: 2rem auto;
  padding: 0 1rem 4rem;
}

.calculator__title {
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
}

/* Card */
.card {
  background: #fff;
  border: 1px solid #e5e5e5;
  border-radius: 10px;
  padding: 1.25rem;
  margin-bottom: 0.75rem;
}

.card--result {
  border-color: #1a1a1a;
}

.card__heading {
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #999;
  margin-bottom: 1rem;
}

/* Fields */
.fields-row {
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.fields-row--spaced {
  margin-top: 0.75rem;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  flex: 1;
  min-width: 110px;
}

.field__label {
  font-size: 0.78rem;
  color: #888;
}

.field__input,
.field__select {
  padding: 0.5rem 0.625rem;
  border: 1px solid #e0e0e0;
  border-radius: 6px;
  font-size: 0.95rem;
  background: #fafafa;
  width: 100%;
  color: #1a1a1a;
  transition: border-color 0.15s;
}

.field__input:focus,
.field__select:focus {
  outline: none;
  border-color: #1a1a1a;
  background: #fff;
}

/* Toggle group */
.toggle-group {
  display: inline-flex;
  border: 1px solid #e0e0e0;
  border-radius: 7px;
  overflow: hidden;
  margin-bottom: 0.875rem;
}

.toggle-group--spaced {
  margin-top: 0.625rem;
  margin-bottom: 0;
}

.toggle-btn {
  padding: 0.4rem 1.1rem;
  background: #fafafa;
  border: none;
  cursor: pointer;
  font-size: 0.875rem;
  color: #555;
  transition: background 0.12s, color 0.12s;
}

.toggle-btn + .toggle-btn {
  border-left: 1px solid #e0e0e0;
}

.toggle-btn--active {
  background: #1a1a1a;
  color: #fff;
}

/* Openings */
.opening-row {
  display: flex;
  gap: 0.5rem;
  align-items: flex-end;
  margin-bottom: 0.5rem;
}

.btn-remove {
  flex-shrink: 0;
  width: 2rem;
  height: 2.125rem;
  padding: 0;
  background: none;
  border: 1px solid #e0e0e0;
  border-radius: 6px;
  cursor: pointer;
  color: #bbb;
  font-size: 0.7rem;
  transition: color 0.12s, border-color 0.12s;
}

.btn-remove:hover {
  color: #cc2200;
  border-color: #cc2200;
}

.btn-outline {
  margin-top: 0.25rem;
  padding: 0.4rem 0.875rem;
  background: none;
  border: 1px solid #e0e0e0;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.875rem;
  color: #666;
  transition: border-color 0.15s;
}

.btn-outline:hover {
  border-color: #999;
}

/* Preset buttons */
.btn-group {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.btn-preset {
  padding: 0.4rem 1rem;
  background: #fafafa;
  border: 1px solid #e0e0e0;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.875rem;
  color: #555;
  transition: all 0.12s;
}

.btn-preset--active {
  background: #1a1a1a;
  border-color: #1a1a1a;
  color: #fff;
}

/* Hint and warning */
.hint {
  font-size: 0.8rem;
  color: #aaa;
  margin-bottom: 0.75rem;
}

.warning {
  padding: 0.625rem 0.875rem;
  background: #fffbeb;
  border: 1px solid #f0b429;
  border-radius: 6px;
  font-size: 0.85rem;
  color: #7a4f00;
  margin-bottom: 0.75rem;
}

/* Result */
.result-list {
  margin-bottom: 0.5rem;
}

.result-row {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  padding: 0.4rem 0;
  border-bottom: 1px solid #f0f0f0;
  font-size: 0.9rem;
  gap: 1rem;
}

.result-row--secondary dt,
.result-row--secondary dd {
  color: #aaa;
}

.result-row dt {
  font-weight: 400;
}

.result-row dd {
  font-weight: 500;
  margin: 0;
  white-space: nowrap;
}

.result-total {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  padding: 1rem 0 0.25rem;
}

.result-total__label {
  font-size: 0.9rem;
  color: #666;
}

.result-total__value {
  font-size: 2.25rem;
  font-weight: 700;
  color: #1a1a1a;
  line-height: 1;
}

.btn-reset {
  margin-top: 1rem;
  padding: 0.4rem 0.875rem;
  background: none;
  border: 1px solid #e0e0e0;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.8rem;
  color: #bbb;
  transition: all 0.15s;
}

.btn-reset:hover {
  border-color: #aaa;
  color: #666;
}
</style>
```

- [ ] **Step 2: Run the dev server and verify manually**

```bash
npm run dev
```

Open the browser and check each scenario:

- **Floor mode (default):** длина + ширина fields visible, hint about openings not being deducted shows in openings section, reserve presets show 5/10/15% with 10% active, result appears after entering valid dimensions
- **Walls → Все стены:** высота field appears, all-walls sub-toggle visible, `(2×(Д+Ш))×В` drives the area
- **Walls → Одна стена:** ширина field disappears, `Д×В` drives the area
- **Diagonal layout:** reserve presets switch to 15/20/25%, 20% auto-selected
- **Switching back to Straight:** reserve presets switch back to 5/10/15%, 10% auto-selected
- **Openings in walls mode:** add two openings, verify they reduce чистая площадь; fill openings large enough to exceed room area — warning appears and чистая площадь = 0.00
- **Custom tile size:** select "Свой размер" from dropdown, two custom input fields appear
- **Reset button:** clears all fields and hides result section

Stop with Ctrl+C.

- [ ] **Step 3: Run type-check**

```bash
npx vue-tsc --noEmit
```

Expected: exits with no errors.

- [ ] **Step 4: Run all tests**

```bash
npx vitest run
```

Expected: all 13 tests pass.

- [ ] **Step 5: Commit**

```bash
git add src/components/TileCalculator.vue
git commit -m "feat: add TileCalculator UI component"
```
