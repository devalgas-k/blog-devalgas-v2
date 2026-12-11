<template>
  <div class="dv-lang" role="group" :aria-label="t$('custom.nav.language')">
    <button
      v-for="lang in languages"
      :key="lang"
      type="button"
      :lang="lang"
      :class="['dv-lang__button', { 'is-active': current === lang }]"
      :aria-pressed="current === lang ? 'true' : 'false'"
      :aria-label="t$(`custom.nav.languages.${lang}`)"
      @click="changeLanguage(lang)"
    >
      {{ lang.toUpperCase() }}
    </button>
  </div>
</template>

<script lang="ts" src="./language-switch-ext.component.ts"></script>

<style lang="scss">
.dv-public .dv-lang {
  display: inline-flex;
}

.dv-public .dv-lang__button {
  min-width: 2.75rem;
  min-height: 2.75rem;
  padding: 0 var(--space-2);
  border: 0;
  background: transparent;
  color: var(--color-ink-2);
  font-size: var(--text-sm);
  font-weight: 500;
  cursor: pointer;
  text-decoration: none;

  &:hover {
    color: var(--color-ink);
  }

  &.is-active {
    color: var(--color-ink);
    text-decoration: underline;
    text-decoration-color: var(--color-accent);
    text-decoration-thickness: 2px;
    text-underline-offset: 0.35em;
  }

  &:focus-visible {
    outline: 2px solid var(--color-focus);
    outline-offset: -2px;
  }
}
</style>
