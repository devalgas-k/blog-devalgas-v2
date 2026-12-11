<template>
  <component
    :is="tag"
    v-bind="linkAttrs"
    :class="['dv-button', `dv-button--${variant}`, `dv-button--${size}`, { 'is-loading': loading }]"
    :aria-busy="loading ? 'true' : undefined"
    :aria-label="ariaLabel"
    :aria-disabled="isDisabled && tag !== 'button' ? 'true' : undefined"
    @click="onClick"
  >
    <span v-if="loading" class="dv-button__spinner" aria-hidden="true"></span>
    <span class="dv-button__label"><slot></slot></span>
    <template v-if="external">
      <font-awesome-icon :icon="externalIcon" class="dv-button__icon" aria-hidden="true" />
      <span class="dv-visually-hidden">{{ t$('custom.common.externalLink') }}</span>
    </template>
  </component>
</template>

<script lang="ts" src="./dv-button.component.ts"></script>

<style lang="scss">
.dv-public .dv-button {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  min-height: 3rem;
  padding: 0 var(--space-5);
  border: var(--rule-hair) solid var(--color-ink-2);
  border-radius: var(--radius-control);
  background: transparent;
  color: var(--color-ink);
  font-family: var(--font-body);
  font-size: var(--text-md);
  font-weight: 500;
  line-height: 1.2;
  text-align: center;
  text-decoration: none;
  cursor: pointer;
  transition:
    background-color var(--dur-short) var(--ease-out),
    border-color var(--dur-short) var(--ease-out),
    color var(--dur-short) var(--ease-out),
    transform 80ms var(--ease-out);

  /* the second, inset rule of a printed control */
  &::after {
    content: '';
    position: absolute;
    inset: 2px;
    border: var(--rule-hair) solid color-mix(in oklab, var(--color-ink-2) 35%, transparent);
    border-radius: 1px;
    pointer-events: none;
  }

  &:hover {
    border-color: var(--color-ink);
    color: var(--color-ink);
    background: color-mix(in oklab, var(--color-ink) 6%, transparent);
  }

  &:active {
    transform: translateY(1px);
  }

  &:focus-visible {
    outline: 2px solid var(--color-focus);
    outline-offset: 3px;
  }

  &[disabled],
  &[aria-disabled='true'] {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
  }

  &.is-loading {
    cursor: progress;
  }
}

.dv-public .dv-button--primary {
  border-color: var(--color-accent);
  background: var(--color-accent);
  color: var(--color-accent-ink);

  &::after {
    border-color: color-mix(in oklab, var(--color-accent-ink) 30%, transparent);
  }

  &:hover {
    border-color: var(--color-ink);
    background: color-mix(in oklab, var(--color-accent) 88%, var(--color-ink));
    color: var(--color-accent-ink);
  }
}

.dv-public .dv-button--link {
  min-height: 2.75rem;
  padding: 0;
  border: 0;
  color: var(--color-link);
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 0.2em;

  &::after {
    display: none;
  }

  &:hover {
    background: none;
    color: var(--color-ink);
    text-decoration-color: var(--color-accent);
  }
}

.dv-public .dv-button--icon {
  min-width: 2.75rem;
  min-height: 2.75rem;
  padding: 0;

  &::after {
    display: none;
  }
}

.dv-public .dv-button--sm {
  min-height: 2.5rem;
  padding: 0 var(--space-4);
  font-size: var(--text-sm);
}

.dv-public .dv-button__icon {
  width: 0.8em;
  height: 0.8em;
}

.dv-public .dv-button__spinner {
  width: 1em;
  height: 1em;
  border: 2px solid currentColor;
  border-right-color: transparent;
  border-radius: 50%;
  animation: dv-spin 800ms linear infinite;
}

@keyframes dv-spin {
  to {
    transform: rotate(360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .dv-public .dv-button__spinner {
    animation: none;
    border-right-color: currentColor;
    opacity: 0.6;
  }
}
</style>
