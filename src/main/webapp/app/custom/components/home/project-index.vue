<template>
  <div class="dv-projects dv-set">
    <dv-accordion-item
      v-for="project in projects"
      :id="`${prefix}${project.slug}`"
      :key="project.id"
      :open="openSlug === project.slug"
      :heading-level="3"
      @toggle="toggle(project.slug)"
    >
      <template #header>
        <span class="dv-projects__row">
          <span class="dv-projects__title">{{ project.title }}</span>
          <span class="dv-projects__summary">{{ project.summary }}</span>
          <span class="dv-projects__meta">
            <span>{{ t$(`blogDevalgasApp.ProjectStatus.${project.status}`) }}</span>
            <span v-if="years(project)" class="dv-num">{{ years(project) }}</span>
          </span>
        </span>
      </template>
      <project-case :project="project" />
      <div v-if="project.technologies.length" class="dv-projects__tech">
        <h4 class="dv-visually-hidden">{{ t$('custom.home.projects.technologies') }}</h4>
        <ul class="dv-chip-list">
          <li v-for="tech in project.technologies" :key="tech.id">
            <dv-chip>{{ tech.name }}</dv-chip>
          </li>
        </ul>
      </div>
    </dv-accordion-item>
  </div>
</template>

<script lang="ts" src="./project-index.component.ts"></script>

<style lang="scss">
.dv-public .dv-projects__row {
  display: grid;
  gap: var(--space-2) var(--gutter);
  text-align: left;

  @media (min-width: 992px) {
    grid-template-columns: minmax(0, 5fr) minmax(0, 5fr) minmax(0, 2fr);
    align-items: baseline;
  }
}

.dv-public .dv-projects__title {
  color: var(--color-ink);
  font-family: var(--font-display);
  font-size: var(--title-md);
  letter-spacing: var(--tracking-display);
  line-height: 1.05;
}

.dv-public .dv-projects__summary {
  color: var(--color-ink-2);
  font-size: var(--text-md);
}

.dv-public .dv-projects__meta {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
  color: var(--color-ink-2);
  font-size: var(--text-sm);

  @media (min-width: 992px) {
    justify-content: flex-end;
  }
}

.dv-public .dv-projects__tech {
  margin-top: var(--space-5);
}
</style>
