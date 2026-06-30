# Routing & Home Page — Design Spec

**Date:** 2026-06-30
**Project:** all-calc
**Stack:** Vue 3 · TypeScript · vue-router 4 · scoped CSS

---

## Overview

Add `vue-router` and a home page that shows a grid of calculator cards. Clicking an active card navigates to that calculator. Coming-soon cards are visible but inert. The tile calculator becomes one route rather than the entire app.

---

## New Packages

- `vue-router@4`

---

## File Changes

```
src/
  router/
    index.ts              ← new: route definitions
  views/
    HomeView.vue          ← new: home page with calculator grid
    TileView.vue          ← new: header bar + <TileCalculator />
  types/
    calculator.ts         ← new: CalculatorCard interface + CALCULATORS constant
  App.vue                 ← modified: replaced with <RouterView />
  main.ts                 ← modified: register router
  components/
    TileCalculator.vue    ← untouched
  stores/
    tileCalculator.ts     ← untouched
  types/
    tile.ts               ← untouched
```

---

## Types (`src/types/calculator.ts`)

```ts
interface CalculatorCard {
  id: string
  name: string
  description: string
  emoji: string
  route: string | null   // null = coming soon
}
```

### `CALCULATORS` constant

| id | name | description | emoji | route |
|---|---|---|---|---|
| `tile` | Плитка | Расчёт количества плитки | 🟦 | `/tile` |
| `paint` | Краска | Расчёт количества краски | 🎨 | `null` |
| `wallpaper` | Обои | Расчёт количества обоев | 🖼️ | `null` |
| `laminate` | Ламинат | Расчёт количества ламината | 🪵 | `null` |
| `screed` | Стяжка | Расчёт объёма смеси | 🪣 | `null` |

---

## Router (`src/router/index.ts`)

```
/        → HomeView
/tile    → TileView
```

`createWebHistory()` — no hash mode. Router registered in `main.ts` via `app.use(router)`.

---

## `App.vue`

Replaced entirely with:

```vue
<script setup lang="ts"></script>
<template>
  <RouterView />
</template>
```

---

## `HomeView.vue`

### Structure

- Page heading `<h1>` — "Все калькуляторы"
- CSS grid of `CALCULATORS.length` cards

### Active card (route !== null)

- Rendered as `<RouterLink :to="card.route">` wrapping the entire card (semantic, keyboard-accessible)
- Emoji, name, description
- Hover: subtle `box-shadow` lift

### Coming-soon card (route === null)

- Rendered as `<div>` (not a link — not interactive)
- Same visual layout, muted palette (gray emoji/text)
- "Скоро" badge in top-right corner
- `cursor: default`, no hover effect

### Grid layout

- 3 columns on desktop (≥ 600px)
- 2 columns on tablet (≥ 400px)
- 1 column on mobile (< 400px)
- Implemented with `grid-template-columns: repeat(auto-fit, minmax(160px, 1fr))`

---

## `TileView.vue`

### Header bar (full-width, 48px tall)

- Left: `<RouterLink to="/">← Все калькуляторы</RouterLink>`
- Right: static text "Плитка"
- Subtle bottom border (`1px solid #e5e5e5`)

### Body

- `<TileCalculator />` directly below the header, preserving its own `max-width: 560px` centering

---

## Styling

- All styles in `<style scoped>` per component — no global CSS additions
- Monochrome palette consistent with the existing calculator (grays + `#1a1a1a` accent)
- No CSS framework

---

## Constraints

- Composition API with `<script setup lang="ts">` in all new `.vue` files
- No abbreviations in identifiers
- `strict: true` TypeScript — no `any`
- `TileCalculator.vue` and all existing store/types files are not modified
