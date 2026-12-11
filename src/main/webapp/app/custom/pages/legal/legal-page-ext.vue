<template>
  <div class="dv-container dv-legal">
    <header class="dv-page-header">
      <h1>{{ title }}</h1>
      <p class="dv-legal__updated">{{ t$('custom.legal.updated') }}</p>
    </header>
    <dv-state-message kind="info" :title="t$('custom.legal.todo')" class="dv-legal__todo" />
    <div class="dv-legal__sections dv-set">
      <section v-for="(section, index) in sections" :key="index" class="dv-legal__section" :aria-labelledby="`legal-${index}`">
        <h2 :id="`legal-${index}`">{{ section.title }}</h2>
        <p>{{ section.text }}</p>
      </section>
    </div>
    <dv-button v-if="page === 'cookies'" class="dv-legal__cookies" @click="openPreferences">{{
      t$('custom.legal.manageCookies')
    }}</dv-button>
  </div>
</template>

<script lang="ts" src="./legal-page-ext.component.ts"></script>

<style lang="scss">
.dv-public .dv-legal {
  max-width: min(100% - 2 * var(--page-margin), 52rem);
}

.dv-public .dv-legal__updated {
  color: var(--color-ink-2);
  font-size: var(--text-sm);
}

.dv-public .dv-legal__todo {
  margin-bottom: var(--space-7);
}

.dv-public .dv-legal__section {
  display: grid;
  gap: var(--space-3);
  padding-block: var(--space-6);

  h2 {
    font-size: var(--title-sm);
  }

  p {
    max-width: var(--measure);
  }
}

.dv-public .dv-legal__cookies {
  margin-top: var(--space-7);
}
</style>
