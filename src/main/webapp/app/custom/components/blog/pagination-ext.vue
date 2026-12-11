<template>
  <nav v-if="totalPages > 1" class="dv-pagination" :aria-label="t$('custom.blog.pagination')">
    <button type="button" class="dv-pagination__step" :disabled="page <= 0" @click="$emit('change', page - 1)">
      {{ t$('custom.blog.previousPage') }}
    </button>
    <ul class="dv-pagination__pages">
      <li v-for="p in pages" :key="p">
        <button
          type="button"
          :class="['dv-pagination__page dv-num', { 'is-current': p === page }]"
          :aria-current="p === page ? 'page' : undefined"
          :aria-label="t$('custom.blog.page', { page: p + 1 })"
          @click="$emit('change', p)"
        >
          {{ p + 1 }}
        </button>
      </li>
    </ul>
    <button type="button" class="dv-pagination__step" :disabled="page >= totalPages - 1" @click="$emit('change', page + 1)">
      {{ t$('custom.blog.nextPage') }}
    </button>
  </nav>
</template>

<script lang="ts" src="./pagination-ext.component.ts"></script>

<style lang="scss">
.dv-public .dv-pagination {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: var(--space-4);
  padding-top: var(--space-6);
  border-top: var(--rule-hair) solid var(--color-ink-2);
}

.dv-public .dv-pagination__pages {
  display: flex;
  gap: var(--space-1);
  list-style: none;
}

.dv-public .dv-pagination__page,
.dv-public .dv-pagination__step {
  min-width: 2.75rem;
  min-height: 2.75rem;
  padding: 0 var(--space-3);
  border: var(--rule-hair) solid transparent;
  border-radius: var(--radius-control);
  background: transparent;
  color: var(--color-ink-2);
  cursor: pointer;
  transition:
    border-color var(--dur-short) var(--ease-out),
    color var(--dur-short) var(--ease-out);

  &:hover:not([disabled]) {
    border-color: var(--color-rule);
    color: var(--color-ink);
  }

  &[disabled] {
    opacity: 0.45;
    cursor: not-allowed;
  }

  &:focus-visible {
    outline: 2px solid var(--color-focus);
    outline-offset: 2px;
  }
}

.dv-public .dv-pagination__page.is-current {
  border-color: var(--color-accent);
  color: var(--color-ink);
}
</style>
