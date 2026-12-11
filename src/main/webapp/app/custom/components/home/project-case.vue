<template>
  <div class="dv-case">
    <figure class="dv-case__cover">
      <img
        v-if="cover"
        :src="cover"
        :alt="project.title"
        width="1600"
        height="1000"
        loading="lazy"
        decoding="async"
        @error="failed = true"
      />
      <div v-else class="dv-case__placeholder dv-proof" aria-hidden="true">
        <span class="dv-case__placeholder-title">{{ project.title }}</span>
      </div>
    </figure>
    <div class="dv-case__body">
      <!-- eslint-disable-next-line vue/no-v-html -- sanitized server side by HtmlSanitizerExt -->
      <div v-if="project.contentHtml" class="dv-prose dv-case__content" v-html="project.contentHtml"></div>
      <p v-else class="dv-case__summary">{{ project.summary }}</p>
      <div v-if="project.demoUrl || project.sourceCodeUrl" class="dv-case__links">
        <dv-button v-if="project.demoUrl" size="sm" :href="project.demoUrl">{{ t$('custom.home.projects.demo') }}</dv-button>
        <dv-button v-if="project.sourceCodeUrl" size="sm" :href="project.sourceCodeUrl">{{ t$('custom.home.projects.source') }}</dv-button>
      </div>
    </div>
  </div>
</template>

<script lang="ts" src="./project-case.component.ts"></script>

<style lang="scss">
.dv-public .dv-case {
  display: grid;
  gap: var(--space-6) var(--gutter);

  @media (min-width: 768px) {
    grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
    align-items: start;
  }
}

.dv-public .dv-case__cover {
  margin: 0;

  img,
  .dv-case__placeholder {
    width: 100%;
    aspect-ratio: 16 / 10;
    object-fit: cover;
    border: var(--rule-hair) solid var(--color-rule);
    border-radius: var(--radius-card);
  }
}

.dv-public .dv-case__placeholder {
  display: grid;
  place-items: center;
  padding: var(--space-6);
}

.dv-public .dv-case__placeholder-title {
  color: var(--color-ink-2);
  font-family: var(--font-display);
  font-size: var(--title-md);
  text-align: center;
}

.dv-public .dv-case__body {
  display: grid;
  gap: var(--space-5);
}

.dv-public .dv-case__summary {
  color: var(--color-ink-2);
}

.dv-public .dv-case__links {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
}
</style>
