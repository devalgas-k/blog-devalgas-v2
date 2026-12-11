<template>
  <ol class="dv-expertise">
    <li v-for="(item, index) in expertises" :key="item.title" class="dv-expertise__item">
      <span class="dv-expertise__number dv-num" aria-hidden="true">{{ number(index) }}</span>
      <h4 class="dv-expertise__title">{{ item.title }}</h4>
      <p class="dv-expertise__description">{{ item.description }}</p>
    </li>
  </ol>
</template>

<script lang="ts" src="./expertise-index.component.ts"></script>

<style lang="scss">
.dv-public .dv-expertise {
  list-style: none;
  border-top: var(--rule-hair) solid var(--color-ink-2);
}

.dv-public .dv-expertise__item {
  display: grid;
  gap: var(--space-2) var(--gutter);
  padding-block: var(--space-5);
  border-bottom: var(--rule-hair) solid color-mix(in oklab, var(--color-rule) 70%, transparent);

  @media (min-width: 768px) {
    grid-template-columns: 4rem minmax(0, 5fr) minmax(0, 6fr);
    align-items: baseline;
  }
}

.dv-public .dv-expertise__number {
  color: var(--color-muted);
  font-size: var(--text-sm);
}

.dv-public .dv-expertise__title {
  font-size: var(--title-md);
  line-height: 1.1;
}

.dv-public .dv-expertise__description {
  color: var(--color-ink-2);
  max-width: 52ch;
}
</style>
