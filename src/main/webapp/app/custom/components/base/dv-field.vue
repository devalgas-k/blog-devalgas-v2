<template>
  <div :class="['dv-field', { 'has-error': !!error }]">
    <label :for="id" class="dv-field__label">
      {{ label }}<span v-if="required" class="dv-field__required" aria-hidden="true"> *</span>
    </label>
    <div class="dv-field__control dv-crop">
      <textarea
        v-if="as === 'textarea'"
        :id="id"
        :value="modelValue"
        :required="required"
        :maxlength="maxlength"
        :aria-invalid="error ? 'true' : undefined"
        :aria-describedby="describedBy"
        :autocomplete="autocomplete"
        rows="6"
        @input="onInput"
        @blur="$emit('blur')"
      ></textarea>
      <select
        v-else-if="as === 'select'"
        :id="id"
        :value="modelValue"
        :required="required"
        :aria-invalid="error ? 'true' : undefined"
        :aria-describedby="describedBy"
        @change="onInput"
        @blur="$emit('blur')"
      >
        <option v-if="placeholder" value="" disabled>{{ placeholder }}</option>
        <option v-for="option in options" :key="option.value" :value="option.value">{{ option.label }}</option>
      </select>
      <input
        v-else
        :id="id"
        :type="type"
        :value="modelValue"
        :required="required"
        :maxlength="maxlength"
        :aria-invalid="error ? 'true' : undefined"
        :aria-describedby="describedBy"
        :autocomplete="autocomplete"
        @input="onInput"
        @blur="$emit('blur')"
      />
    </div>
    <div class="dv-field__meta">
      <p v-if="error" :id="`${id}-error`" class="dv-field__error">
        <font-awesome-icon :icon="errorIcon" aria-hidden="true" />
        <span>{{ error }}</span>
      </p>
      <p v-else-if="help" :id="`${id}-help`" class="dv-field__help">{{ help }}</p>
      <p v-if="counter && maxlength" class="dv-field__counter dv-num" aria-hidden="true">
        {{ t$('custom.validation.counter', { count: String(modelValue ?? '').length, max: maxlength }) }}
      </p>
    </div>
  </div>
</template>

<script lang="ts" src="./dv-field.component.ts"></script>

<style lang="scss">
.dv-public .dv-field {
  display: grid;
  gap: var(--space-2);
}

.dv-public .dv-field__label {
  color: var(--color-ink);
  font-size: var(--text-sm);
  font-weight: 500;
}

.dv-public .dv-field__required {
  color: var(--color-muted);
}

.dv-public .dv-field__control {
  --crop-l: 6px;
  --crop-o: 8px;

  &::before {
    opacity: 0;
    transition: opacity var(--dur-short) var(--ease-out);
  }

  &:focus-within::before {
    opacity: 1;
  }

  input,
  select,
  textarea {
    display: block;
    width: 100%;
    min-height: 3rem;
    padding: var(--space-3) var(--space-4);
    border: var(--rule-hair) solid var(--color-rule);
    border-radius: var(--radius-card);
    background: var(--color-paper);
    color: var(--color-ink);
    font-size: var(--text-md);
    transition: border-color var(--dur-short) var(--ease-out);
  }

  textarea {
    resize: vertical;
    line-height: 1.55;
  }

  select {
    appearance: none;
    background-image:
      linear-gradient(45deg, transparent 50%, var(--color-ink-2) 50%), linear-gradient(135deg, var(--color-ink-2) 50%, transparent 50%);
    background-position:
      calc(100% - 20px) 50%,
      calc(100% - 15px) 50%;
    background-size: 5px 5px;
    background-repeat: no-repeat;
    padding-right: var(--space-7);
  }

  input:hover,
  select:hover,
  textarea:hover {
    border-color: var(--color-ink-2);
  }

  input:focus-visible,
  select:focus-visible,
  textarea:focus-visible {
    border-color: var(--color-focus);
    outline: 1px solid var(--color-focus);
    outline-offset: 0;
  }
}

.dv-public .dv-field.has-error .dv-field__control :is(input, select, textarea) {
  border-color: var(--color-danger);
}

.dv-public .dv-field__meta {
  display: flex;
  justify-content: space-between;
  gap: var(--space-4);
  min-height: 1.25rem;
  font-size: var(--text-sm);
}

.dv-public .dv-field__help,
.dv-public .dv-field__counter {
  color: var(--color-muted);
}

.dv-public .dv-field__error {
  display: flex;
  align-items: baseline;
  gap: var(--space-2);
  color: var(--color-ink);

  svg {
    color: var(--color-danger);
  }
}
</style>
