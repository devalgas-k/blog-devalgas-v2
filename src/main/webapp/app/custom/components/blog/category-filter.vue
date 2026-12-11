<template>
  <nav class="dv-category-filter" :aria-label="t$('custom.blog.categories')">
    <ul class="dv-chip-list">
      <li>
        <button
          type="button"
          :class="['dv-chip', { 'dv-chip--active': !modelValue }]"
          :aria-current="!modelValue ? 'true' : undefined"
          @click="$emit('update:modelValue', null)"
        >
          {{ t$('custom.blog.all') }}
        </button>
      </li>
      <li v-for="category in categories" :key="category.id">
        <button
          type="button"
          :class="['dv-chip', { 'dv-chip--active': modelValue === category.slug }]"
          :aria-current="modelValue === category.slug ? 'true' : undefined"
          @click="$emit('update:modelValue', category.slug)"
        >
          {{ category.name }}
        </button>
      </li>
    </ul>
  </nav>
</template>

<script lang="ts" src="./category-filter.component.ts"></script>

<style lang="scss">
.dv-public .dv-category-filter .dv-chip {
  min-height: 2.75rem;
  background: transparent;
  cursor: pointer;

  &:hover {
    border-color: var(--color-ink-2);
    color: var(--color-ink);
  }

  &:focus-visible {
    outline: 2px solid var(--color-focus);
    outline-offset: 2px;
  }
}
</style>
