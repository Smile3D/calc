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
      <h2 class="card__heading">Розмір приміщення</h2>

      <div class="toggle-group">
        <button
          type="button"
          class="toggle-btn"
          :class="{ 'toggle-btn--active': store.mode === 'floor' }"
          @click="store.mode = 'floor'"
        >
          Підлога
        </button>
        <button
          type="button"
          class="toggle-btn"
          :class="{ 'toggle-btn--active': store.mode === 'walls' }"
          @click="store.mode = 'walls'"
        >
          Стіни
        </button>
      </div>

      <div class="fields-row">
        <label class="field">
          <span class="field__label">Довжина (м)</span>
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
          <span class="field__label">Висота (м)</span>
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
          Всі стіни
        </button>
        <button
          type="button"
          class="toggle-btn"
          :class="{ 'toggle-btn--active': store.wallScope === 'one' }"
          @click="store.wallScope = 'one'"
        >
          Одна стіна
        </button>
      </div>
    </section>

    <!-- Openings -->
    <section class="card">
      <h2 class="card__heading">Прорізи (двері, вікна)</h2>

      <p v-if="store.mode === 'floor'" class="hint">
        У режимі «Підлога» прорізи не вираховуються з площі.
      </p>

      <div v-if="store.isOpeningsExceedingArea" class="warning">
        Сумарна площа прорізів перевищує площу приміщення — чиста площа прийнята рівною 0.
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
          <span class="field__label">Висота (м)</span>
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
          aria-label="Видалити проріз"
          @click="store.removeOpening(opening.id)"
        >
          ✕
        </button>
      </div>

      <button type="button" class="btn-outline" @click="store.addOpening()">
        + Додати проріз
      </button>
    </section>

    <!-- Tile size -->
    <section class="card">
      <h2 class="card__heading">Розмір плитки</h2>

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
          <span class="field__label">Довжина (см)</span>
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
      <h2 class="card__heading">Схема укладання</h2>

      <div class="toggle-group">
        <button
          type="button"
          class="toggle-btn"
          :class="{ 'toggle-btn--active': store.layingPattern === 'straight' }"
          @click="store.setLayingPattern('straight')"
        >
          Пряма
        </button>
        <button
          type="button"
          class="toggle-btn"
          :class="{ 'toggle-btn--active': store.layingPattern === 'diagonal' }"
          @click="store.setLayingPattern('diagonal')"
        >
          Діагональна
        </button>
      </div>
    </section>

    <!-- Reserve -->
    <section class="card">
      <h2 class="card__heading">Запас на підрізання</h2>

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
          <dt>Площа приміщення</dt>
          <dd>{{ store.roomArea.toFixed(2) }} м²</dd>
        </div>
        <div v-if="store.mode === 'walls'" class="result-row result-row--secondary">
          <dt>Площа прорізів</dt>
          <dd>{{ store.totalOpeningsArea.toFixed(2) }} м²</dd>
        </div>
        <div class="result-row">
          <dt>Чиста площа</dt>
          <dd>{{ store.netArea.toFixed(2) }} м²</dd>
        </div>
        <div class="result-row result-row--secondary">
          <dt>Площа однієї плитки</dt>
          <dd>{{ store.tileAreaM2.toFixed(4) }} м²</dd>
        </div>
        <div class="result-row result-row--secondary">
          <dt>Плиток без запасу</dt>
          <dd>{{ Math.ceil(store.tilesWithoutReserve) }} шт.</dd>
        </div>
      </dl>

      <div class="result-total">
        <span class="result-total__label">
          Разом із запасом {{ store.reservePercent }}%
        </span>
        <span class="result-total__value">{{ store.tilesTotal }} шт.</span>
      </div>

      <button type="button" class="btn-reset" @click="store.reset()">
        Скинути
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
  border-color: var(--color-accent);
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
  border-color: var(--color-accent);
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
  background: var(--color-accent);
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
  border-color: var(--color-accent);
  color: var(--color-accent);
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
  background: var(--color-accent);
  border-color: var(--color-accent);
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
  color: var(--color-accent);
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
