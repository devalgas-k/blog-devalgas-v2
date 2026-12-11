<template>
  <div class="dv-tabs" role="tablist" :aria-label="label">
    <button
      v-for="(tab, index) in tabs"
      :id="tabId(tab.id)"
      :key="tab.id"
      ref="tabRefs"
      type="button"
      role="tab"
      :class="['dv-tabs__tab', { 'is-active': tab.id === modelValue }]"
      :aria-selected="tab.id === modelValue ? 'true' : 'false'"
      :aria-controls="panelId(tab.id)"
      :tabindex="tab.id === modelValue ? 0 : -1"
      @click="select(index)"
      @keydown="onKeydown($event, index)"
    >
      {{ tab.label }}
    </button>
  </div>
</template>

<script lang="ts" src="./dv-tabs.component.ts"></script>

<style lang="scss">
.dv-public .dv-tabs {
  display: inline-grid;
  grid-auto-flow: column;
  grid-auto-columns: minmax(0, 1fr);
  border: var(--rule-hair) solid var(--color-rule);
  border-radius: var(--radius-control);

  @media (max-width: 575.98px) {
    display: grid;
    width: 100%;
  }
}

.dv-public .dv-tabs__tab {
  position: relative;
  min-height: 3rem;
  padding: 0 var(--space-6);
  border: 0;
  background: transparent;
  color: var(--color-ink-2);
  font-weight: 500;
  cursor: pointer;
  transition: color var(--dur-short) var(--ease-out);

  & + & {
    border-left: var(--rule-hair) solid var(--color-rule);
  }

  &::after {
    content: '';
    position: absolute;
    inset: auto 0 0;
    height: 2px;
    background: var(--color-accent);
    transform: scaleX(0);
    transform-origin: left;
    transition: transform var(--dur-medium) var(--ease-out);
  }

  &:hover {
    color: var(--color-ink);
  }

  &.is-active {
    color: var(--color-ink);
    background: var(--color-paper-2);

    &::after {
      transform: scaleX(1);
    }
  }

  &:focus-visible {
    outline: 2px solid var(--color-focus);
    outline-offset: -2px;
  }
}
</style>
