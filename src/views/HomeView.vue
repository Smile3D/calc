<script setup lang="ts">
import { CALCULATORS } from '@/types/calculator'
</script>

<template>
  <div class="home">
    <h1 class="home__title">Всі калькулятори</h1>

    <div class="grid">
      <template v-for="calculator in CALCULATORS" :key="calculator.id">
        <RouterLink
          v-if="calculator.status === 'available'"
          :to="calculator.route!"
          class="card card--active"
        >
          <span class="card__emoji">{{ calculator.emoji }}</span>
          <span class="card__name">{{ calculator.name }}</span>
          <span class="card__description">{{ calculator.description }}</span>
        </RouterLink>

        <div v-else class="card card--soon">
          <span class="card__badge">Незабаром</span>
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
  transition: transform 0.18s ease, box-shadow 0.18s ease, border-color 0.18s ease;
}

.card--active:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 24px var(--color-accent-shadow);
  border-color: var(--color-accent);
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
  border-radius: 100px;
  padding: 0.2rem 0.5rem;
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
