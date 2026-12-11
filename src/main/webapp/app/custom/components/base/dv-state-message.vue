<template>
  <div ref="root" :class="['dv-state', `dv-state--${kind}`]" :role="role" tabindex="-1">
    <font-awesome-icon v-if="icon" :icon="icon" class="dv-state__icon" aria-hidden="true" />
    <div class="dv-state__body">
      <p class="dv-state__title">{{ title }}</p>
      <p v-if="message" class="dv-state__message">{{ message }}</p>
      <div v-if="actionLabel || $slots.default" class="dv-state__actions">
        <slot></slot>
        <dv-button v-if="actionLabel" size="sm" @click="$emit('action')">{{ actionLabel }}</dv-button>
      </div>
    </div>
  </div>
</template>

<script lang="ts" src="./dv-state-message.component.ts"></script>

<style lang="scss">
.dv-public .dv-state {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: var(--space-4);
  padding: var(--space-5);
  border: var(--rule-hair) solid var(--color-rule);
  border-radius: var(--radius-card);
  background: var(--color-paper);

  &:focus-visible {
    outline: 2px solid var(--color-focus);
    outline-offset: 2px;
  }
}

.dv-public .dv-state--empty {
  grid-template-columns: minmax(0, 1fr);
  border-style: dashed;
}

.dv-public .dv-state--success {
  border-color: var(--color-success);
  background: var(--color-success-bg);
}

.dv-public .dv-state--info {
  border-color: var(--color-info);
  background: var(--color-info-bg);
}

.dv-public .dv-state--error {
  border-color: var(--color-danger);
  background: var(--color-danger-bg);
}

.dv-public .dv-state__icon {
  margin-top: 0.2em;
  font-size: var(--text-lg);
}

.dv-public .dv-state--success .dv-state__icon {
  color: var(--color-success);
}

.dv-public .dv-state--info .dv-state__icon {
  color: var(--color-info);
}

.dv-public .dv-state--error .dv-state__icon {
  color: var(--color-danger);
}

.dv-public .dv-state__title {
  color: var(--color-ink);
  font-weight: 600;
}

.dv-public .dv-state__message {
  margin-top: var(--space-1);
  color: var(--color-ink-2);
}

.dv-public .dv-state__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
  margin-top: var(--space-4);
}
</style>
