<template>
  <div class="dv-switcher">
    <dv-tabs
      id-prefix="services"
      :tabs="tabs"
      :model-value="modelValue"
      :label="t$('custom.home.services.tabsLabel')"
      @update:model-value="$emit('update:modelValue', $event)"
    />

    <div
      id="services-panel-regie"
      class="dv-switcher__panel"
      role="tabpanel"
      aria-labelledby="services-tab-regie"
      tabindex="0"
      :hidden="modelValue !== 'regie'"
    >
      <h3 class="dv-switcher__title">{{ t$('custom.home.services.regie.title') }}</h3>
      <ul class="dv-switcher__list">
        <li v-for="item in regieItems" :key="item">{{ item }}</li>
      </ul>
      <dv-button :to="{ name: 'Home', hash: '#contact', query: { subject: 'REGIE' } }">{{
        t$('custom.home.services.regie.cta')
      }}</dv-button>
    </div>

    <div
      id="services-panel-forfait"
      class="dv-switcher__panel"
      role="tabpanel"
      aria-labelledby="services-tab-forfait"
      tabindex="0"
      :hidden="modelValue !== 'forfait'"
    >
      <div class="dv-switcher__intro">
        <h3 class="dv-switcher__title">{{ t$('custom.home.services.forfait.title') }}</h3>
        <p>{{ t$('custom.home.services.forfait.description') }}</p>
        <p class="dv-switcher__note">{{ t$('custom.home.services.forfait.zone') }} {{ t$('custom.home.services.forfait.quoteNote') }}</p>
      </div>
      <div class="dv-switcher__offers">
        <offer-specimen-card v-for="offering in forfaitOfferings" :key="offering.id" :offering="offering" />
      </div>
    </div>
  </div>
</template>

<script lang="ts" src="./service-switcher.component.ts"></script>

<style lang="scss">
.dv-public .dv-switcher {
  display: grid;
  gap: var(--space-7);
}

.dv-public .dv-switcher__panel {
  display: grid;
  gap: var(--space-6);
  animation: dv-fade-in var(--dur-short) var(--ease-out);

  &:focus-visible {
    outline: 2px solid var(--color-focus);
    outline-offset: 4px;
  }

  &[hidden] {
    display: none;
  }
}

.dv-public .dv-switcher__panel > .dv-button {
  justify-self: start;
}

.dv-public .dv-switcher__title {
  font-size: var(--title-md);
}

.dv-public .dv-switcher__list {
  display: grid;
  gap: var(--space-3);
  max-width: 60ch;
  list-style: none;

  li {
    position: relative;
    padding-left: var(--space-6);
    color: var(--color-ink-2);
    font-size: var(--text-lg);

    /* a short ruled dash, like a tick on a proof */
    &::before {
      content: '';
      position: absolute;
      left: 0;
      top: 0.8em;
      width: var(--space-4);
      height: 1px;
      background: var(--color-accent);
    }
  }
}

.dv-public .dv-switcher__intro {
  display: grid;
  gap: var(--space-3);
  max-width: 60ch;
  font-size: var(--text-lg);
}

.dv-public .dv-switcher__note {
  color: var(--color-ink-2);
  font-size: var(--text-md);
}

.dv-public .dv-switcher__offers {
  display: grid;
  gap: var(--space-7) var(--gutter);
  padding: var(--space-3);

  @media (min-width: 768px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@keyframes dv-fade-in {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .dv-public .dv-switcher__panel {
    animation: none;
  }
}
</style>
