<template>
  <div class="dv-search" role="search">
    <label for="blog-search" class="dv-search__label">{{ t$('custom.blog.searchLabel') }}</label>
    <div class="dv-search__control">
      <font-awesome-icon :icon="searchIcon" class="dv-search__icon" aria-hidden="true" />
      <input id="blog-search" ref="input" type="search" :value="value" autocomplete="off" enterkeyhint="search" @input="onInput" />
      <button v-if="value" type="button" class="dv-search__clear" :aria-label="t$('custom.blog.clearSearch')" @click="clear">
        <font-awesome-icon :icon="clearIcon" aria-hidden="true" />
      </button>
    </div>
  </div>
</template>

<script lang="ts" src="./search-field.component.ts"></script>

<style lang="scss">
.dv-public .dv-search {
  display: grid;
  gap: var(--space-2);
  max-width: 32rem;
}

.dv-public .dv-search__label {
  color: var(--color-ink);
  font-size: var(--text-sm);
  font-weight: 500;
}

.dv-public .dv-search__control {
  position: relative;
  display: flex;
  align-items: center;

  input {
    width: 100%;
    min-height: 3rem;
    padding: 0 3rem 0 2.75rem;
    border: var(--rule-hair) solid var(--color-rule);
    border-radius: var(--radius-control);
    background: var(--color-paper-2);
    color: var(--color-ink);
    appearance: none;
    transition: border-color var(--dur-short) var(--ease-out);

    &:hover {
      border-color: var(--color-ink-2);
    }

    &:focus-visible {
      outline: 2px solid var(--color-focus);
      outline-offset: 2px;
    }

    &::-webkit-search-cancel-button {
      display: none;
    }
  }
}

.dv-public .dv-search__icon {
  position: absolute;
  left: var(--space-4);
  color: var(--color-ink-2);
  pointer-events: none;
}

.dv-public .dv-search__clear {
  position: absolute;
  right: 0.125rem;
  display: grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  border: 0;
  background: transparent;
  color: var(--color-ink-2);
  cursor: pointer;

  &:hover {
    color: var(--color-ink);
  }

  &:focus-visible {
    outline: 2px solid var(--color-focus);
    outline-offset: -2px;
  }
}
</style>
