<script setup lang="ts">
import { usePaintCalculatorStore } from '@/stores/paintCalculator'
import {
  PAINT_TYPE_OPTIONS,
  SURFACE_OPTIONS,
  COATS_OPTIONS,
  RESERVE_OPTIONS,
  CAN_VOLUME_PRESETS,
} from '@/types/paint'

const store = usePaintCalculatorStore()
</script>

<template>
  <div class="calculator">
    <h1 class="calculator__title">Калькулятор фарби</h1>

    <!-- Area -->
    <section class="card">
      <h2 class="card__heading">Площа під фарбування</h2>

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
          <span class="field__label">Висота стелі (м)</span>
          <input
            v-model.number="store.ceilingHeightM"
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
        v-if="store.areaMode === 'perimeter' && store.perimeterM > 0 && store.ceilingHeightM > 0"
        class="hint"
      >
        Площа: {{ store.grossAreaM2.toFixed(2) }} м²
      </p>
    </section>

    <!-- Openings -->
    <section class="card">
      <h2 class="card__heading">Прорізи (вікна, двері)</h2>

      <label class="toggle-label">
        <input v-model="store.isOpeningsEnabled" type="checkbox" class="toggle-checkbox" />
        <span>Вирахувати вікна і двері</span>
      </label>

      <p v-if="!store.isOpeningsEnabled" class="hint">
        Без вирахування прорізів — створює додатковий запас.
      </p>

      <template v-if="store.isOpeningsEnabled">
        <div v-if="store.isNetAreaZero" class="warning">
          Сумарна площа прорізів перевищує площу — робоча площа прийнята рівною 0.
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
      </template>
    </section>

    <!-- Paint type -->
    <section class="card">
      <h2 class="card__heading">Тип фарби</h2>

      <div class="toggle-group">
        <button
          type="button"
          class="toggle-btn"
          :class="{ 'toggle-btn--active': store.paintInputMode === 'preset' }"
          @click="store.setPaintInputMode('preset')"
        >
          Вибрати тип
        </button>
        <button
          type="button"
          class="toggle-btn"
          :class="{ 'toggle-btn--active': store.paintInputMode === 'custom' }"
          @click="store.setPaintInputMode('custom')"
        >
          Свій розхід
        </button>
      </div>

      <div v-if="store.paintInputMode === 'preset'" class="btn-group">
        <button
          v-for="option in PAINT_TYPE_OPTIONS"
          :key="option.value"
          type="button"
          class="btn-preset btn-preset--wide"
          :class="{ 'btn-preset--active': store.selectedPaintType === option.value }"
          @click="store.selectedPaintType = option.value"
        >
          {{ option.label }}
          <span class="btn-preset__hint">{{ option.coverageM2PerLiter }} м²/л</span>
        </button>
      </div>

      <div v-else class="fields-row">
        <label class="field">
          <span class="field__label">Розхід (л/м² за шар)</span>
          <input
            v-model.number="store.customLitersPerM2PerCoat"
            type="number"
            min="0.001"
            step="0.001"
            class="field__input"
          />
        </label>
      </div>
    </section>

    <!-- Surface -->
    <section class="card">
      <h2 class="card__heading">Тип поверхні</h2>

      <div class="btn-group">
        <button
          v-for="option in SURFACE_OPTIONS"
          :key="option.value"
          type="button"
          class="btn-preset btn-preset--wide"
          :class="{ 'btn-preset--active': store.surfaceType === option.value }"
          @click="store.surfaceType = option.value"
        >
          {{ option.label }}
          <span class="btn-preset__hint">×{{ option.coefficient }}</span>
        </button>
      </div>
    </section>

    <!-- Coats -->
    <section class="card">
      <h2 class="card__heading">Кількість шарів</h2>

      <div class="btn-group">
        <button
          v-for="option in COATS_OPTIONS"
          :key="option"
          type="button"
          class="btn-preset"
          :class="{ 'btn-preset--active': store.coats === option }"
          @click="store.coats = option"
        >
          {{ option }}
        </button>
      </div>
    </section>

    <!-- Reserve -->
    <section class="card">
      <h2 class="card__heading">Запас на втрати</h2>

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

    <!-- Can volume -->
    <section class="card">
      <h2 class="card__heading">Об'єм тари</h2>

      <div class="btn-group">
        <button
          v-for="volume in CAN_VOLUME_PRESETS"
          :key="volume"
          type="button"
          class="btn-preset"
          :class="{ 'btn-preset--active': !store.isCustomCanVolume && store.selectedCanVolumeL === volume }"
          @click="store.selectCanVolume(volume)"
        >
          {{ volume }} л
        </button>
        <button
          type="button"
          class="btn-preset"
          :class="{ 'btn-preset--active': store.isCustomCanVolume }"
          @click="store.enableCustomCanVolume()"
        >
          Свій
        </button>
      </div>

      <div v-if="store.isCustomCanVolume" class="fields-row fields-row--spaced">
        <label class="field">
          <span class="field__label">Об'єм банки (л)</span>
          <input
            v-model.number="store.customCanVolumeL"
            type="number"
            min="0.1"
            step="0.1"
            class="field__input"
          />
        </label>
      </div>
    </section>

    <!-- Result -->
    <section v-if="store.isFormValid" class="card card--result">
      <h2 class="card__heading">Результат</h2>

      <dl class="result-list">
        <div class="result-row">
          <dt>Чиста площа</dt>
          <dd>{{ store.netAreaM2.toFixed(2) }} м²</dd>
        </div>
        <div v-if="store.isOpeningsEnabled && store.totalOpeningsAreaM2 > 0" class="result-row result-row--secondary">
          <dt>Вирахувано прорізів</dt>
          <dd>−{{ store.totalOpeningsAreaM2.toFixed(2) }} м²</dd>
        </div>
        <div class="result-row result-row--secondary">
          <dt>Розхід на один шар</dt>
          <dd>{{ store.litersPerCoat.toFixed(2) }} л</dd>
        </div>
        <div class="result-row result-row--secondary">
          <dt>Разом без запасу</dt>
          <dd>{{ store.totalLitersNoReserve.toFixed(2) }} л</dd>
        </div>
        <div class="result-row">
          <dt>Разом із запасом {{ store.reservePercent }}%</dt>
          <dd>{{ store.totalLitersWithReserve.toFixed(2) }} л</dd>
        </div>
      </dl>

      <div class="result-total">
        <span class="result-total__label">
          Разом банок × {{ store.canVolumeL }} л
        </span>
        <span class="result-total__value">{{ store.cansNeeded }} шт.</span>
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

.field__input {
  padding: 0.5rem 0.625rem;
  border: 1px solid #e0e0e0;
  border-radius: 6px;
  font-size: 0.95rem;
  background: #fafafa;
  width: 100%;
  color: #1a1a1a;
  transition: border-color 0.15s;
}

.field__input:focus {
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

.btn-preset--wide {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.125rem;
  flex: 1;
  min-width: 140px;
  padding: 0.5rem 0.875rem;
}

.btn-preset--active {
  background: var(--color-accent);
  border-color: var(--color-accent);
  color: #fff;
}

.btn-preset__hint {
  font-size: 0.7rem;
  opacity: 0.75;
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
  transition: border-color 0.15s, color 0.15s;
}

.btn-reset:hover {
  border-color: #aaa;
  color: #666;
}
</style>
