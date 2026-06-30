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
  color: var(--color-accent);
}

.header__title {
  font-size: 0.875rem;
  font-weight: 600;
  color: #1a1a1a;
}
</style>
