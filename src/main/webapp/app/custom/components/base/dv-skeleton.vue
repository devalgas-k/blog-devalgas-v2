<template>
  <div class="dv-skeleton" aria-hidden="true">
    <div v-if="ratio" class="dv-skeleton__block" :style="blockStyle"></div>
    <div
      v-for="line in lines"
      :key="line"
      class="dv-skeleton__line"
      :style="line === lines && lines > 1 ? { width: '60%' } : { width }"
    ></div>
  </div>
</template>

<script lang="ts" src="./dv-skeleton.component.ts"></script>

<style lang="scss">
.dv-public .dv-skeleton {
  display: grid;
  gap: var(--space-3);
}

.dv-public .dv-skeleton__block,
.dv-public .dv-skeleton__line {
  background: var(--color-paper-3);
  border-radius: var(--radius-control);
  animation: dv-skeleton-pulse 1.4s var(--ease-in-out) infinite alternate;
}

.dv-public .dv-skeleton__line {
  height: 0.875rem;
}

@keyframes dv-skeleton-pulse {
  from {
    opacity: 0.55;
  }
  to {
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .dv-public .dv-skeleton__block,
  .dv-public .dv-skeleton__line {
    animation: none;
  }
}
</style>
