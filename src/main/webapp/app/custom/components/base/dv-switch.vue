<template>
  <div class="dv-switch">
    <div class="dv-switch__text">
      <span :id="`${id}-label`" class="dv-switch__label">{{ label }}</span>
      <p v-if="description" :id="`${id}-description`" class="dv-switch__description">{{ description }}</p>
    </div>
    <span v-if="locked" class="dv-switch__locked">{{ lockedLabel }}</span>
    <button
      :id="id"
      type="button"
      role="switch"
      class="dv-switch__control"
      :aria-checked="modelValue ? 'true' : 'false'"
      :aria-labelledby="`${id}-label`"
      :aria-describedby="description ? `${id}-description` : undefined"
      :disabled="locked"
      @click="toggle"
    >
      <span class="dv-switch__thumb" aria-hidden="true"></span>
    </button>
  </div>
</template>

<script lang="ts" src="./dv-switch.component.ts"></script>

<style lang="scss">
.dv-public .dv-switch {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto auto;
  align-items: center;
  gap: var(--space-4);
  padding-block: var(--space-4);
}

.dv-public .dv-switch__label {
  color: var(--color-ink);
  font-weight: 500;
}

.dv-public .dv-switch__description {
  margin-top: var(--space-1);
  color: var(--color-ink-2);
  font-size: var(--text-sm);
}

.dv-public .dv-switch__locked {
  color: var(--color-ink-2);
  font-size: var(--text-sm);
}

.dv-public .dv-switch__control {
  position: relative;
  width: 3rem;
  height: 1.75rem;
  padding: 0;
  border: var(--rule-hair) solid var(--color-ink-2);
  border-radius: 1rem;
  background: var(--color-paper);
  cursor: pointer;

  &[aria-checked='true'] {
    border-color: var(--color-accent);
    background: var(--color-accent);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
}

.dv-public .dv-switch__thumb {
  position: absolute;
  top: 3px;
  left: 3px;
  width: 1.25rem;
  height: 1.25rem;
  border-radius: 50%;
  background: var(--color-ink-2);
  transition: transform var(--dur-short) var(--ease-out);
}

.dv-public .dv-switch__control[aria-checked='true'] .dv-switch__thumb {
  background: var(--color-accent-ink);
  transform: translateX(1.2rem);
}
</style>
