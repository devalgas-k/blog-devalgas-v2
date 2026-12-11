<template>
  <div :class="['dv-check', { 'has-error': !!error }]">
    <input
      :id="id"
      type="checkbox"
      class="dv-check__input"
      :checked="modelValue"
      :required="required"
      :aria-invalid="error ? 'true' : undefined"
      :aria-describedby="error ? `${id}-error` : undefined"
      @change="$emit('update:modelValue', ($event.target as HTMLInputElement).checked)"
    />
    <label :for="id" class="dv-check__label"
      ><slot>{{ label }}</slot></label
    >
    <p v-if="error" :id="`${id}-error`" class="dv-check__error">{{ error }}</p>
  </div>
</template>

<script lang="ts" src="./dv-checkbox.component.ts"></script>

<style lang="scss">
.dv-public .dv-check {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: start;
  gap: var(--space-2) var(--space-3);
  font-size: var(--text-sm);
}

.dv-public .dv-check__input {
  appearance: none;
  width: 1.25rem;
  height: 1.25rem;
  margin: 0.15rem 0 0;
  border: var(--rule-hair) solid var(--color-ink-2);
  border-radius: var(--radius-control);
  background: var(--color-paper);
  cursor: pointer;
  display: grid;
  place-content: center;

  &::after {
    content: '';
    width: 0.65rem;
    height: 0.35rem;
    border-left: 2px solid var(--color-accent-ink);
    border-bottom: 2px solid var(--color-accent-ink);
    transform: rotate(-45deg) scale(0);
    transition: transform var(--dur-short) var(--ease-out);
  }

  &:checked {
    border-color: var(--color-accent);
    background: var(--color-accent);
  }

  &:checked::after {
    transform: rotate(-45deg) scale(1);
  }
}

.dv-public .dv-check__label {
  color: var(--color-ink-2);
  cursor: pointer;
  padding-block: 0.15rem;
}

.dv-public .dv-check__error {
  grid-column: 2;
  color: var(--color-ink);
  border-left: 2px solid var(--color-danger);
  padding-left: var(--space-2);
}

.dv-public .dv-check.has-error .dv-check__input {
  border-color: var(--color-danger);
}
</style>
