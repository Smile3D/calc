<script setup lang="ts">
import { useWallpaperCalculatorStore } from '@/stores/wallpaperCalculator'
import { WALLPAPER_ROLL_PRESETS, TRIM_ALLOWANCE_OPTIONS, type WallpaperPreset } from '@/types/wallpaper'

const store = useWallpaperCalculatorStore()

function handlePresetChange(event: Event): void {
  store.setWallpaperPreset((event.target as HTMLSelectElement).value as WallpaperPreset)
}
</script>

<template>
  <div class="calculator">
    <h1 class="calculator__title">Калькулятор шпалер</h1>

    <!-- Room size -->
    <section class="card">
      <h2 class="card__heading">Розмір приміщення</h2>

      <div class="toggle-group">
        <button
          type="button"
          class="toggle-btn"
          :class="{ 'toggle-btn--active': store.perimeterMode === 'dimensions' }"
          @click="store.perimeterMode = 'dimensions'"
        >
          Довжина і ширина
        </button>
        <button
          type="button"
          class="toggle-btn"
          :class="{ 'toggle-btn--active': store.perimeterMode === 'manual' }"
          @click="store.perimeterMode = 'manual'"
        >
          Периметр вручну
        </button>
      </div>

      <div v-if="store.perimeterMode === 'dimensions'" class="fields-row">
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
        <label class="field">
          <span class="field__label">Ширина (м)</span>
          <input
            v-model.number="store.roomWidth"
            type="number"
            min="0.01"
            step="0.01"
            class="field__input"
          />
        </label>
      </div>

      <div v-else class="fields-row">
        <label class="field">
          <span class="field__label">Периметр (м)</span>
          <input
            v-model.number="store.manualPerimeter"
            type="number"
            min="0.01"
            step="0.01"
            class="field__input"
          />
        </label>
      </div>

      <p
        v-if="store.perimeterMode === 'dimensions' && store.roomLength > 0 && store.roomWidth > 0"
        class="hint"
      >
        Периметр: {{ store.perimeterM.toFixed(2) }} м
      </p>

      <div class="fields-row fields-row--spaced">
        <label class="field">
          <span class="field__label">Висота стелі (м)</span>
          <input
            v-model.number="store.ceilingHeight"
            type="number"
            min="0.01"
            step="0.01"
            class="field__input"
          />
        </label>
      </div>
    </section>

    <!-- Roll size -->
    <section class="card">
      <h2 class="card__heading">Рулон шпалер</h2>

      <label class="field">
        <span class="field__label">Формат</span>
        <select :value="store.wallpaperPreset" class="field__select" @change="handlePresetChange">
          <option
            v-for="preset in WALLPAPER_ROLL_PRESETS"
            :key="preset.value"
            :value="preset.value"
          >
            {{ preset.label }}
          </option>
        </select>
      </label>

      <div v-if="store.wallpaperPreset === 'custom'" class="fields-row fields-row--spaced">
        <label class="field">
          <span class="field__label">Ширина (м)</span>
          <input
            v-model.number="store.rollWidthM"
            type="number"
            min="0.01"
            step="0.01"
            class="field__input"
          />
        </label>
        <label class="field">
          <span class="field__label">Довжина (м)</span>
          <input
            v-model.number="store.rollLengthM"
            type="number"
            min="0.01"
            step="0.01"
            class="field__input"
          />
        </label>
      </div>
    </section>

    <!-- Pattern match -->
    <section class="card">
      <h2 class="card__heading">Стикування малюнка</h2>

      <div class="toggle-group">
        <button
          type="button"
          class="toggle-btn"
          :class="{ 'toggle-btn--active': store.patternMatch === 'free' }"
          @click="store.setPatternMatch('free')"
        >
          Вільне
        </button>
        <button
          type="button"
          class="toggle-btn"
          :class="{ 'toggle-btn--active': store.patternMatch === 'straight' }"
          @click="store.setPatternMatch('straight')"
        >
          Пряме
        </button>
        <button
          type="button"
          class="toggle-btn"
          :class="{ 'toggle-btn--active': store.patternMatch === 'offset' }"
          @click="store.setPatternMatch('offset')"
        >
          Зміщене
        </button>
      </div>

      <div v-if="store.patternMatch !== 'free'" class="fields-row">
        <label class="field">
          <span class="field__label">Рапорт (см)</span>
          <input
            v-model.number="store.patternRapportCm"
            type="number"
            min="0"
            step="1"
            class="field__input"
          />
        </label>
      </div>

      <p
        v-if="store.patternMatch === 'offset' && store.patternRapportCm > 0"
        class="hint"
      >
        Зміщення: {{ (store.patternRapportCm / 2).toFixed(1) }} см
      </p>
    </section>

    <!-- Trim allowance -->
    <section class="card">
      <h2 class="card__heading">Запас на підрізання</h2>

      <div class="btn-group">
        <button
          v-for="option in TRIM_ALLOWANCE_OPTIONS"
          :key="option"
          type="button"
          class="btn-preset"
          :class="{ 'btn-preset--active': store.trimAllowanceCm === option }"
          @click="store.trimAllowanceCm = option"
        >
          {{ option }} см
        </button>
      </div>
    </section>

    <!-- Openings -->
    <section class="card">
      <h2 class="card__heading">Прорізи (вікна, двері)</h2>

      <label class="toggle-label">
        <input v-model="store.isOpeningsEnabled" type="checkbox" class="toggle-checkbox" />
        <span>Враховувати прорізи</span>
      </label>

      <p v-if="!store.isOpeningsEnabled" class="hint">
        Без урахування прорізів — стандартна практика, створює додатковий запас.
      </p>

      <template v-if="store.isOpeningsEnabled">
        <div v-if="store.isPerimeterZero" class="warning">
          Сумарна ширина прорізів перевищує периметр — робочий периметр прийнятий рівним 0.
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
      </template>
    </section>

    <!-- Result -->
    <section v-if="store.isFormValid" class="card card--result">
      <h2 class="card__heading">Результат</h2>

      <dl class="result-list">
        <div class="result-row">
          <dt>Периметр приміщення</dt>
          <dd>{{ store.perimeterM.toFixed(2) }} м</dd>
        </div>
        <div v-if="store.isOpeningsEnabled" class="result-row result-row--secondary">
          <dt>Вирахування прорізів</dt>
          <dd>−{{ store.totalOpeningsWidthM.toFixed(2) }} м</dd>
        </div>
        <div v-if="store.isOpeningsEnabled" class="result-row">
          <dt>Робочий периметр</dt>
          <dd>{{ store.effectivePerimeterM.toFixed(2) }} м</dd>
        </div>
        <div class="result-row result-row--secondary">
          <dt>Довжина однієї смуги</dt>
          <dd>{{ store.stripLengthM.toFixed(2) }} м</dd>
        </div>
        <div
          v-if="store.patternMatch === 'offset' && store.patternRapportCm > 0"
          class="result-row result-row--secondary"
        >
          <dt>Зміщення малюнка</dt>
          <dd>{{ (store.patternRapportCm / 2).toFixed(1) }} см</dd>
        </div>
        <div class="result-row result-row--secondary">
          <dt>Смуг із рулону</dt>
          <dd>{{ store.stripsPerRoll }} шт.</dd>
        </div>
        <div class="result-row result-row--secondary">
          <dt>Всього потрібно смуг</dt>
          <dd>{{ store.totalStripsNeeded }} шт.</dd>
        </div>
      </dl>

      <div class="result-total">
        <span class="result-total__label">Разом рулонів</span>
        <span class="result-total__value">{{ store.rollsNeeded }} шт.</span>
      </div>

      <button type="button" class="btn-reset" @click="store.reset()">Скинути</button>
    </section>

    <!-- Strip length error (shown outside result when form is otherwise valid) -->
    <div v-if="store.isStripLengthExceedsRoll && store.ceilingHeight > 0" class="warning warning--standalone">
      Довжина однієї смуги перевищує довжину рулону — збільшіть довжину рулону або зменшіть рапорт.
    </div>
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

/* Checkbox toggle */
.toggle-label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
  font-size: 0.875rem;
  color: #555;
  margin-bottom: 0.625rem;
}

.toggle-checkbox {
  width: 1rem;
  height: 1rem;
  accent-color: var(--color-accent);
  cursor: pointer;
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
  transition: border-color 0.15s, color 0.15s;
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
  transition: background 0.12s, border-color 0.12s, color 0.12s;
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

.warning--standalone {
  margin-top: 0.75rem;
  margin-bottom: 0;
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
  transition: border-color 0.15s, color 0.15s;
}

.btn-reset:hover {
  border-color: #aaa;
  color: #666;
}
</style>
