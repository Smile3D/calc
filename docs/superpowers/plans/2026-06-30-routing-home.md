# Routing & Home Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add vue-router with a home page grid of 5 calculator cards and a TileView with a back-navigation header bar.

**Architecture:** `vue-router 4` with `createWebHistory`, two routes (`/` → HomeView, `/tile` → TileView). A `CALCULATORS` constant in `src/types/calculator.ts` drives the home grid. `TileCalculator.vue` and all existing store/type files are untouched.

**Tech Stack:** Vue 3.5, TypeScript, vue-router 4, Vite, Vitest (existing)

## Global Constraints

- Composition API with `<script setup lang="ts">` in all new `.vue` files — no Options API
- No CSS frameworks — `<style scoped>` only inside components
- All identifiers in English, full descriptive names, no abbreviations
- `strict: true` TypeScript — no `any`
- `TileCalculator.vue`, `tileCalculator.ts`, `tile.ts` — must not be modified

---

### Task 1: Calculator registry types and constants

**Files:**
- Create: `src/types/calculator.ts`
- Create: `src/types/__tests__/calculator.test.ts`

**Interfaces:**
- Produces:
  - `CalculatorCard` — `{ id: string; name: string; description: string; emoji: string; route: string | null }`
  - `CALCULATORS: CalculatorCard[]` — 5 entries: tile (route `/tile`), paint/wallpaper/laminate/screed (route `null`)

- [ ] **Step 1: Create the test file**

Create `/Users/sergey/Code/all-calc/src/types/__tests__/calculator.test.ts`:

```typescript
import { describe, expect, it } from 'vitest'
import { CALCULATORS } from '../calculator'

describe('CALCULATORS', () => {
  it('contains exactly 5 calculators', () => {
    expect(CALCULATORS).toHaveLength(5)
  })

  it('has tile as the only active calculator with route /tile', () => {
    const tileCalculator = CALCULATORS.find((calculator) => calculator.id === 'tile')
    expect(tileCalculator?.route).toBe('/tile')
  })

  it('has exactly 4 coming-soon calculators', () => {
    const comingSoonCalculators = CALCULATORS.filter((calculator) => calculator.route === null)
    expect(comingSoonCalculators).toHaveLength(4)
  })

  it('all entries have id, name, description, and emoji', () => {
    for (const calculator of CALCULATORS) {
      expect(calculator.id).toBeTruthy()
      expect(calculator.name).toBeTruthy()
      expect(calculator.description).toBeTruthy()
      expect(calculator.emoji).toBeTruthy()
    }
  })
})
```

- [ ] **Step 2: Run tests — verify they fail**

```bash
npx vitest run
```

Expected: new tests fail with "Failed to resolve import `'../calculator'`". Existing 15 store tests still pass.

- [ ] **Step 3: Create `src/types/calculator.ts`**

```typescript
export interface CalculatorCard {
  id: string
  name: string
  description: string
  emoji: string
  route: string | null
}

export const CALCULATORS: CalculatorCard[] = [
  {
    id: 'tile',
    name: 'Плитка',
    description: 'Расчёт количества плитки',
    emoji: '🟦',
    route: '/tile',
  },
  {
    id: 'paint',
    name: 'Краска',
    description: 'Расчёт количества краски',
    emoji: '🎨',
    route: null,
  },
  {
    id: 'wallpaper',
    name: 'Обои',
    description: 'Расчёт количества обоев',
    emoji: '🖼️',
    route: null,
  },
  {
    id: 'laminate',
    name: 'Ламинат',
    description: 'Расчёт количества ламината',
    emoji: '🪵',
    route: null,
  },
  {
    id: 'screed',
    name: 'Стяжка',
    description: 'Расчёт объёма смеси',
    emoji: '🪣',
    route: null,
  },
]
```

- [ ] **Step 4: Run tests — verify all pass**

```bash
npx vitest run
```

Expected: 19 tests pass (15 existing store tests + 4 new), 0 fail.

- [ ] **Step 5: Commit**

```bash
git add src/types/calculator.ts src/types/__tests__/calculator.test.ts
git commit -m "feat: add calculator registry types and constants"
```

---

### Task 2: vue-router setup

**Files:**
- Modify: `package.json` (add vue-router)
- Create: `src/router/index.ts`
- Create: `src/views/HomeView.vue` (stub)
- Create: `src/views/TileView.vue` (stub)
- Modify: `src/main.ts`
- Modify: `src/App.vue`

**Interfaces:**
- Consumes: `HomeView` and `TileView` (stubs created in this task)
- Produces:
  - `router` — default export from `src/router/index.ts`, routes `[{ path: '/', component: HomeView }, { path: '/tile', component: TileView }]`
  - `App.vue` renders `<RouterView />`
  - `main.ts` registers router via `app.use(router)`

- [ ] **Step 1: Install vue-router**

```bash
npm install vue-router@4
```

Expected: `vue-router` appears in `dependencies` in `package.json`.

- [ ] **Step 2: Create stub `src/views/HomeView.vue`**

```vue
<script setup lang="ts">
</script>

<template>
  <div>Home</div>
</template>
```

- [ ] **Step 3: Create stub `src/views/TileView.vue`**

```vue
<script setup lang="ts">
</script>

<template>
  <div>Tile</div>
</template>
```

- [ ] **Step 4: Create `src/router/index.ts`**

```typescript
import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import TileView from '@/views/TileView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: HomeView },
    { path: '/tile', component: TileView },
  ],
})

export default router
```

- [ ] **Step 5: Update `src/main.ts`**

Replace the full file:

```typescript
import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import router from './router'
import App from './App.vue'

createApp(App).use(createPinia()).use(router).mount('#app')
```

- [ ] **Step 6: Replace `src/App.vue`**

```vue
<script setup lang="ts">
</script>

<template>
  <RouterView />
</template>
```

- [ ] **Step 7: Run type-check**

```bash
npx vue-tsc --noEmit
```

Expected: no errors.

- [ ] **Step 8: Verify dev server and routes**

```bash
npm run dev
```

Open browser:
- `http://localhost:5173/` → shows "Home"
- `http://localhost:5173/tile` → shows "Tile"
- Browser back and forward button navigates between them

Stop with Ctrl+C.

- [ ] **Step 9: Run tests**

```bash
npx vitest run
```

Expected: 19/19 passing.

- [ ] **Step 10: Commit**

```bash
git add src/router/ src/views/ src/main.ts src/App.vue package.json package-lock.json
git commit -m "feat: add vue-router with stub views"
```

---

### Task 3: HomeView.vue — full implementation

**Files:**
- Modify: `src/views/HomeView.vue`

**Interfaces:**
- Consumes: `CALCULATORS: CalculatorCard[]` from `@/types/calculator`; `RouterLink` from `vue-router` (auto-imported by vue-router, available globally in templates)

Note on types: inside `v-if="calculator.route !== null"`, use `:to="calculator.route!"` (non-null assertion) because Vue template narrowing does not propagate `v-if` type guards into prop bindings.

- [ ] **Step 1: Replace `src/views/HomeView.vue` with the full implementation**

```vue
<script setup lang="ts">
import { CALCULATORS } from '@/types/calculator'
</script>

<template>
  <div class="home">
    <h1 class="home__title">Все калькуляторы</h1>

    <div class="grid">
      <template v-for="calculator in CALCULATORS" :key="calculator.id">
        <RouterLink
          v-if="calculator.route !== null"
          :to="calculator.route!"
          class="card card--active"
        >
          <span class="card__emoji">{{ calculator.emoji }}</span>
          <span class="card__name">{{ calculator.name }}</span>
          <span class="card__description">{{ calculator.description }}</span>
        </RouterLink>

        <div v-else class="card card--soon">
          <span class="card__badge">Скоро</span>
          <span class="card__emoji">{{ calculator.emoji }}</span>
          <span class="card__name">{{ calculator.name }}</span>
          <span class="card__description">{{ calculator.description }}</span>
        </div>
      </template>
    </div>
  </div>
</template>

<style scoped>
.home {
  max-width: 640px;
  margin: 2rem auto;
  padding: 0 1rem 4rem;
  font-family: system-ui, -apple-system, sans-serif;
}

.home__title {
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
  color: #1a1a1a;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 0.75rem;
}

.card {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
  padding: 1.25rem;
  background: #fff;
  border: 1px solid #e5e5e5;
  border-radius: 10px;
  text-decoration: none;
  color: inherit;
}

.card--active {
  transition: box-shadow 0.15s, border-color 0.15s;
}

.card--active:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  border-color: #ccc;
}

.card--soon {
  cursor: default;
}

.card__badge {
  position: absolute;
  top: 0.625rem;
  right: 0.625rem;
  font-size: 0.65rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: #aaa;
  background: #f5f5f5;
  border-radius: 4px;
  padding: 0.15rem 0.4rem;
}

.card__emoji {
  font-size: 2rem;
  line-height: 1;
  margin-bottom: 0.25rem;
}

.card--soon .card__emoji {
  filter: grayscale(1);
  opacity: 0.4;
}

.card__name {
  font-size: 0.9rem;
  font-weight: 600;
  color: #1a1a1a;
}

.card--soon .card__name {
  color: #bbb;
}

.card__description {
  font-size: 0.78rem;
  color: #888;
}

.card--soon .card__description {
  color: #ccc;
}
</style>
```

- [ ] **Step 2: Run dev server and verify manually**

```bash
npm run dev
```

Open `http://localhost:5173/` and check:
- "Все калькуляторы" heading
- Grid shows 5 cards: Плитка active, Краска/Обои/Ламинат/Стяжка muted with "Скоро" badge
- Плитка card has hover effect (shadow lift on mouse-over)
- Coming-soon cards have no hover effect and `cursor: default`
- Clicking Плитка navigates to `/tile` (stub "Tile" text)

Stop with Ctrl+C.

- [ ] **Step 3: Run type-check**

```bash
npx vue-tsc --noEmit
```

Expected: no errors.

- [ ] **Step 4: Commit**

```bash
git add src/views/HomeView.vue
git commit -m "feat: add HomeView with calculator grid"
```

---

### Task 4: TileView.vue — full implementation

**Files:**
- Modify: `src/views/TileView.vue`

**Interfaces:**
- Consumes: `TileCalculator` from `@/components/TileCalculator.vue`; `RouterLink` (globally available via vue-router)

- [ ] **Step 1: Replace `src/views/TileView.vue` with the full implementation**

```vue
<script setup lang="ts">
import TileCalculator from '@/components/TileCalculator.vue'
</script>

<template>
  <div class="tile-view">
    <header class="header">
      <RouterLink to="/" class="header__back">← Все калькуляторы</RouterLink>
      <span class="header__title">Плитка</span>
    </header>

    <TileCalculator />
  </div>
</template>

<style scoped>
.tile-view {
  min-height: 100vh;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 1.25rem;
  height: 48px;
  background: #fff;
  border-bottom: 1px solid #e5e5e5;
}

.header__back {
  font-size: 0.875rem;
  color: #666;
  text-decoration: none;
  transition: color 0.15s;
}

.header__back:hover {
  color: #1a1a1a;
}

.header__title {
  font-size: 0.875rem;
  font-weight: 600;
  color: #1a1a1a;
}
</style>
```

- [ ] **Step 2: Run dev server and verify manually**

```bash
npm run dev
```

Check the full flow:
- `http://localhost:5173/` → home grid
- Click Плитка card → navigates to `/tile`
- `/tile` shows header: "← Все калькуляторы" on left, "Плитка" on right
- Full tile calculator works as expected (enter dimensions, get tile count)
- Click "← Все калькуляторы" → returns to home
- Browser back/forward navigates between home and tile calculator

Stop with Ctrl+C.

- [ ] **Step 3: Run type-check**

```bash
npx vue-tsc --noEmit
```

Expected: no errors.

- [ ] **Step 4: Run all tests**

```bash
npx vitest run
```

Expected: 19/19 passing.

- [ ] **Step 5: Commit**

```bash
git add src/views/TileView.vue
git commit -m "feat: add TileView with back navigation header"
```
