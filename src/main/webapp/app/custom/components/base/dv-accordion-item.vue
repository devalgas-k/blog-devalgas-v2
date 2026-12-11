<template>
  <div :id="id" :class="['dv-accordion', { 'is-open': open }]">
    <component :is="headingTag" class="dv-accordion__heading">
      <button
        :id="buttonId"
        type="button"
        class="dv-accordion__button"
        :aria-expanded="open ? 'true' : 'false'"
        :aria-controls="panelId"
        @click="$emit('toggle')"
      >
        <span class="dv-accordion__header"><slot name="header"></slot></span>
        <span class="dv-accordion__sign" aria-hidden="true"></span>
      </button>
    </component>
    <div :id="panelId" class="dv-accordion__panel" role="region" :aria-labelledby="buttonId" :inert="!open || undefined">
      <div class="dv-accordion__inner">
        <div class="dv-accordion__content"><slot></slot></div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" src="./dv-accordion-item.component.ts"></script>

<style lang="scss">
.dv-public .dv-accordion__heading {
  font: inherit;
  letter-spacing: normal;
}

.dv-public .dv-accordion__button {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: var(--space-5);
  width: 100%;
  padding: var(--space-5) 0;
  border: 0;
  background: transparent;
  color: inherit;
  text-align: left;
  cursor: pointer;

  &:hover .dv-accordion__sign {
    border-color: var(--color-ink);
  }

  &:focus-visible {
    outline: 2px solid var(--color-focus);
    outline-offset: 2px;
  }
}

/* plus that turns into minus: two rules, the vertical one collapses with scaleY */
.dv-public .dv-accordion__sign {
  position: relative;
  width: 2.75rem;
  height: 2.75rem;
  border: var(--rule-hair) solid var(--color-rule);
  border-radius: var(--radius-control);
  transition: border-color var(--dur-short) var(--ease-out);

  &::before,
  &::after {
    content: '';
    position: absolute;
    inset: 50% auto auto 50%;
    width: 0.875rem;
    height: 1px;
    margin: 0 0 0 -0.4375rem;
    background: var(--color-ink);
  }

  &::after {
    transform: rotate(90deg);
    transition: transform var(--dur-medium) var(--ease-in-out);
  }
}

.dv-public .dv-accordion.is-open .dv-accordion__sign::after {
  transform: rotate(90deg) scaleX(0);
}

.dv-public .dv-accordion__panel {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows var(--dur-medium) var(--ease-in-out);
}

.dv-public .dv-accordion.is-open .dv-accordion__panel {
  grid-template-rows: 1fr;
}

.dv-public .dv-accordion__inner {
  min-height: 0;
  overflow: hidden;
}

.dv-public .dv-accordion__content {
  padding-bottom: var(--space-6);
  opacity: 0;
  transition: opacity var(--dur-medium) var(--ease-out);
}

.dv-public .dv-accordion.is-open .dv-accordion__content {
  opacity: 1;
}
</style>
