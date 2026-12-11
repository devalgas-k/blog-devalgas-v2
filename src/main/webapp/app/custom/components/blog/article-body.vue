<template>
  <div :class="['dv-article-body', { 'has-toc': toc && entries.length > 1 }]">
    <div class="dv-article-body__progress" role="presentation">
      <span ref="progressBar" class="dv-article-body__bar"></span>
    </div>
    <!-- eslint-disable-next-line vue/no-v-html -- sanitized server side by HtmlSanitizerExt -->
    <div ref="content" class="dv-prose dv-article-body__content" v-html="html"></div>
    <nav v-if="toc && entries.length > 1" class="dv-article-body__toc" :aria-label="t$('custom.blog.toc')">
      <p class="dv-article-body__toc-title">{{ t$('custom.blog.toc') }}</p>
      <ol>
        <li v-for="entry in entries" :key="entry.id">
          <a
            :href="`#${entry.id}`"
            :class="{ 'is-active': active === entry.id }"
            :aria-current="active === entry.id ? 'location' : undefined"
            >{{ entry.label }}</a
          >
        </li>
      </ol>
    </nav>
    <p class="dv-visually-hidden" aria-live="polite">{{ announcement }}</p>
  </div>
</template>

<script lang="ts" src="./article-body.component.ts"></script>

<style lang="scss">
.dv-public .dv-article-body {
  display: grid;
  gap: var(--space-8);

  &.has-toc {
    @media (min-width: 1200px) {
      grid-template-columns: minmax(0, var(--measure)) minmax(12rem, 16rem);
      justify-content: space-between;
    }
  }
}

.dv-public .dv-article-body__progress {
  position: fixed;
  inset: var(--header-height) 0 auto;
  z-index: 49;
  height: 2px;
  pointer-events: none;
}

.dv-public .dv-article-body__bar {
  display: block;
  height: 100%;
  background: var(--color-accent);
  transform: scaleX(0);
  transform-origin: left;
}

.dv-public .dv-article-body__content {
  min-width: 0;
  max-width: var(--measure);
}

.dv-public .dv-article-body__toc {
  display: none;

  @media (min-width: 1200px) {
    display: block;
    position: sticky;
    top: calc(var(--header-height) + var(--space-6));
    align-self: start;
  }

  ol {
    display: grid;
    gap: var(--space-1);
    list-style: none;
    border-left: var(--rule-hair) solid var(--color-rule);
  }

  a {
    display: block;
    margin-left: -1px;
    padding: var(--space-2) var(--space-4);
    border-left: 2px solid transparent;
    color: var(--color-ink-2);
    font-size: var(--text-sm);
    text-decoration: none;
    transition:
      color var(--dur-short) var(--ease-out),
      border-color var(--dur-short) var(--ease-out);

    &:hover,
    &.is-active {
      color: var(--color-ink);
    }

    &.is-active {
      border-left-color: var(--color-accent);
    }
  }
}

.dv-public .dv-article-body__toc-title {
  margin-bottom: var(--space-3);
  color: var(--color-ink);
  font-size: var(--text-sm);
  font-weight: 600;
}

.dv-public .dv-code {
  position: relative;
}

.dv-public .dv-code__copy {
  position: absolute;
  top: var(--space-2);
  right: var(--space-2);
  min-height: 2rem;
  padding: 0 var(--space-3);
  border: var(--rule-hair) solid var(--color-rule);
  border-radius: var(--radius-control);
  background: var(--color-paper-2);
  color: var(--color-ink-2);
  font-family: var(--font-body);
  font-size: var(--text-xs);
  cursor: pointer;
  transition:
    color var(--dur-short) var(--ease-out),
    border-color var(--dur-short) var(--ease-out);

  &:hover,
  &.is-copied {
    border-color: var(--color-ink-2);
    color: var(--color-ink);
  }

  &:focus-visible {
    outline: 2px solid var(--color-focus);
    outline-offset: 2px;
  }
}
</style>
