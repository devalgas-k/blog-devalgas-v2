<template>
  <div class="dv-container dv-not-found">
    <metric-guides-ext text="404" as="p" simplified :measure="false" class="dv-not-found__number" />
    <h1>{{ t$('custom.notFound.title') }}</h1>
    <p class="dv-not-found__text">{{ t$('custom.notFound.text') }}</p>
    <div class="dv-not-found__actions">
      <dv-button variant="primary" :to="{ name: 'Home' }">{{ t$('custom.common.backHome') }}</dv-button>
      <dv-button :to="{ name: 'BlogExt' }">{{ t$('custom.common.toBlog') }}</dv-button>
    </div>
  </div>
</template>

<script lang="ts" src="./not-found-ext.component.ts"></script>

<style lang="scss">
.dv-public .dv-not-found {
  display: grid;
  gap: var(--space-5);
  justify-items: start;
  padding-block: var(--space-9) var(--space-8);

  h1 {
    font-size: var(--title-lg);
  }
}

.dv-public .dv-not-found__number {
  margin-bottom: var(--space-5);
}

.dv-public .dv-not-found__text {
  max-width: 48ch;
  font-size: var(--text-lg);
}

.dv-public .dv-not-found__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
}
</style>
