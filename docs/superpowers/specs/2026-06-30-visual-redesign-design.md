# Visual Redesign — Design Spec

**Date:** 2026-06-30
**Project:** all-calc
**Stack:** Vue 3 · TypeScript · scoped CSS

---

## Overview

Redesign the app's visual style to be more modern and polished. A single teal accent color replaces the all-black active states. Cards gain hover lift animations. Inputs get teal focus rings. The result total becomes teal. All other structure and logic is untouched.

---

## Accent Color Palette

| Token | Value | Usage |
|---|---|---|
| `--color-accent` | `#0D9488` | Active buttons, focused inputs, card hover border, result total |
| `--color-accent-hover` | `#0F766E` | Hover state on accent elements |
| `--color-accent-shadow` | `rgba(13, 148, 136, 0.12)` | Card hover glow |

CSS custom properties defined in `src/assets/base.css` on `:root`.

---

## Files Changed

```
src/
  assets/
    base.css              ← add CSS custom properties for accent tokens
  views/
    HomeView.vue          ← card hover lift + teal border + badge polish
    TileView.vue          ← back-link hover → teal
  components/
    TileCalculator.vue    ← active buttons teal, input focus teal, result teal
```

---

## `src/assets/base.css`

Add to `:root`:

```css
:root {
  --color-accent: #0D9488;
  --color-accent-hover: #0F766E;
  --color-accent-shadow: rgba(13, 148, 136, 0.12);
}
```

No other global changes.

---

## `HomeView.vue` changes

### Active card hover

```css
.card--active {
  transition: transform 0.18s ease, box-shadow 0.18s ease, border-color 0.18s ease;
}

.card--active:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 24px var(--color-accent-shadow);
  border-color: var(--color-accent);
}
```

### "Скоро" badge — pill shape

```css
.card__badge {
  border-radius: 100px;  /* was 4px */
  padding: 0.2rem 0.5rem;
}
```

---

## `TileView.vue` changes

### Back link hover color → teal

```css
.header__back:hover {
  color: var(--color-accent);  /* was #1a1a1a */
}
```

---

## `TileCalculator.vue` changes

### Active toggle buttons → teal

```css
.toggle-btn--active {
  background: var(--color-accent);  /* was #1a1a1a */
  color: #fff;
}
```

### Input / select focus → teal border

```css
.field__input:focus,
.field__select:focus {
  border-color: var(--color-accent);  /* was #1a1a1a */
}
```

### "Добавить проём" button — teal on hover

```css
.btn-outline:hover {
  border-color: var(--color-accent);
  color: var(--color-accent);  /* was just border-color: #999 */
}
```

### Active preset buttons → teal

```css
.btn-preset--active {
  background: var(--color-accent);   /* was #1a1a1a */
  border-color: var(--color-accent); /* was #1a1a1a */
  color: #fff;
}
```

### Result total → teal

```css
.result-total__value {
  color: var(--color-accent);  /* was #1a1a1a */
}
```

### Result card border → teal

```css
.card--result {
  border-color: var(--color-accent);  /* was #1a1a1a */
}
```

---

## Animation Timing

All existing transitions already use `0.12s–0.15s`. No changes to timing — only color values and the new card hover transform are added.

---

## Constraints

- Only CSS changes — no TypeScript logic, no template restructuring, no new dependencies
- All styles remain in `<style scoped>` per component
- No CSS framework
- `src/stores/tileCalculator.ts` and `src/types/` untouched
- Tests unaffected (CSS-only change)
