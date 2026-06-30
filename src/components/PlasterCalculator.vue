<script setup lang="ts">
import { usePlasterCalculatorStore } from '@/stores/plasterCalculator'
import { PLASTER_TYPE_OPTIONS, BAG_WEIGHT_PRESETS, RESERVE_OPTIONS, type PlasterType } from '@/types/plaster'

const store = usePlasterCalculatorStore()

function handlePlasterTypeChange(event: Event): void {
  store.plasterType = (event.target as HTMLSelectElement).value as PlasterType
}
</script>

<template>
  <div class="calculator">
    <h1 class="calculator__title">Калькулятор штукатурки</h1>

    <!-- Area -->
    <section class="card">
      <h2 class="card__heading">Площа під штукатурку</h2>

      <div class="toggle-group">
        <button
          type="button"
          class="toggle-btn"
          :class="{ 'toggle-btn--active': store.areaMode === 'perimeter' }"
          @click="store.areaMode = 'perimeter'"
        >
          Периметр і висота
        </button>
        <button
          type="button"
          class="toggle-btn"
          :class="{ 'toggle-btn--active': store.areaMode === 'direct' }"
          @click="store.areaMode = 'direct'"
        >
          Площа напряму
        </button>
      </div>

      <div v-if="store.areaMode === 'perimeter'" class="fields-row">
        <label class="field">
          <span class="field__label">Периметр (м)</span>
          <input
            v-model.number="store.perimeterM"
            type="number"
            min="0.01"
            step="0.01"
            class="field__input"
          />
        </label>
        <label class="field">
          <span class="field__label">Висота (м)</span>
          <input
            v-model.number="store.heightM"
            type="number"
            min="0.01"
            step="0.01"
            class="field__input"
          />
        </label>
      </div>

      <div v-else class="fields-row">
        <label class="field">
          <span class="field__label">Площа (м²)</span>
          <input
            v-model.number="store.directAreaM2"
            type="number"
            min="0.01"
            step="0.01"
            class="field__input"
          />
        </label>
      </div>

      <p
        v-if="store.areaMode === 'perimeter' && store.perimeterM > 0 && store.heightM > 0"
        class="hint"
      >
        Площа: {{ store.areaM2.toFixed(2) }} м²
      </p>
    </section>

    <!-- Thickness -->
    <section class="card">
      <h2 class="card__heading">Товщина шару</h2>

      <div class="fields-row">
        <label class="field">
          <span class="field__label">Товщина (мм)</span>
          <input
            v-model.number="store.thicknessMm"
            type="number"
            min="1"
            step="1"
            class="field__input"
          />
        </label>
      </div>

      <div v-if="store.isThicknessOutOfRange" class="warning">
        Нестандартна товщина — перевірте значення (норма 5–40 мм).
      </div>

      <p class="hint">
        Оптимальний шар для новобудови ~13 мм, для старого фонду з нерівностями ~20–25 мм.
      </p>
    </section>

    <!-- Plaster type -->
    <section class="card">
      <h2 class="card__heading">Тип штукатурки</h2>

      <label class="field">
        <span class="field__label">Суміш</span>
        <select
          :value="store.plasterType"
          class="field__select"
          @change="handlePlasterTypeChange"
        >
          <option
            v-for="option in PLASTER_TYPE_OPTIONS"
            :key="option.value"
            :value="option.value"
          >
            {{ option.label }}
          </option>
        </select>
      </label>

      <div v-if="store.plasterType === 'custom'" class="fields-row fields-row--spaced">
        <label class="field">
          <span class="field__label">Розхід (кг/м² на 10 мм)</span>
          <input
            v-model.number="store.customConsumptionKgPer10mm"
            type="number"
            min="0.1"
            step="0.1"
            class="field__input"
          />
        </label>
      </div>
    </section>

    <!-- Bag weight -->
    <section class="card">
      <h2 class="card__heading">Вага мішка</h2>

      <div class="btn-group">
        <button
          v-for="weight in BAG_WEIGHT_PRESETS"
          :key="weight"
          type="button"
          class="btn-preset"
          :class="{ 'btn-preset--active': !store.isCustomBagWeight && store.selectedBagWeightKg === weight }"
          @click="store.selectBagWeight(weight)"
        >
          {{ weight }} кг
        </button>
        <button
          type="button"
          class="btn-preset"
          :class="{ 'btn-preset--active': store.isCustomBagWeight }"
          @click="store.enableCustomBagWeight()"
        >
          Своя
        </button>
      </div>

      <div v-if="store.isCustomBagWeight" class="fields-row fields-row--spaced">
        <label class="field">
          <span class="field__label">Вага мішка (кг)</span>
          <input
            v-model.number="store.customBagWeightKg"
            type="number"
            min="0.1"
            step="0.1"
            class="field__input"
          />
        </label>
      </div>
    </section>

    <!-- Reserve -->
    <section class="card">
      <h2 class="card__heading">Запас</h2>

      <div class="btn-group">
        <button
          v-for="option in RESERVE_OPTIONS"
          :key="option"
          type="button"
          class="btn-preset"
          :class="{ 'btn-preset--active': store.reservePercent === option }"
          @click="store.reservePercent = option"
        >
          {{ option }}%
        </button>
      </div>
    </section>

    <!-- Result -->
    <section v-if="store.isFormValid" class="card card--result">
      <h2 class="card__heading">Результат</h2>

      <dl class="result-list">
        <div class="result-row">
          <dt>Площа під штукатурку</dt>
          <dd>{{ store.areaM2.toFixed(2) }} м²</dd>
        </div>
        <div class="result-row result-row--secondary">
          <dt>Витрата без запасу</dt>
          <dd>{{ store.totalKgNoReserve.toFixed(1) }} кг</dd>
        </div>
        <div class="result-row">
          <dt>Витрата із запасом {{ store.reservePercent }}%</dt>
          <dd>{{ store.totalKgWithReserve.toFixed(1) }} кг</dd>
        </div>
        <div v-if="store.totalKgWithReserve >= 1000" class="result-row result-row--secondary">
          <dt>Загальна вага</dt>
          <dd>{{ (store.totalKgWithReserve / 1000).toFixed(2) }} т</dd>
        </div>
      </dl>

      <div class="result-total">
        <span class="result-total__label">
          Разом мішків × {{ store.bagWeightKg }} кг
        </span>
        <span class="result-total__value">{{ store.bagsNeeded }} шт.</span>
      </div>

      <button type="button" class="btn-reset" @click="store.reset()">Скинути</button>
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
  margin-top: 0.5rem;
}

.warning {
  padding: 0.625rem 0.875rem;
  background: #fffbeb;
  border: 1px solid #f0b429;
  border-radius: 6px;
  font-size: 0.85rem;
  color: #7a4f00;
  margin-top: 0.5rem;
  margin-bottom: 0.25rem;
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
