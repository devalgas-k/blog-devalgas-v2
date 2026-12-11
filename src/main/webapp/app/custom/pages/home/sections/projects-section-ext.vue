<template>
  <section id="projects" class="dv-section" aria-labelledby="projects-title">
    <div class="dv-container">
      <header class="dv-section-head">
        <h2 id="projects-title">{{ t$('custom.home.projects.title') }}</h2>
        <p>{{ t$('custom.home.projects.lead') }}</p>
      </header>
      <dv-skeleton v-if="loading" :lines="6" />
      <dv-state-message
        v-else-if="error"
        kind="error"
        :title="t$('custom.common.errorTitle')"
        :message="t$('custom.common.error')"
        :action-label="t$('custom.common.retry')"
        @action="reload"
      />
      <project-index v-else-if="projects.length" :projects="projects" />
      <dv-state-message v-else-if="loaded" kind="empty" :title="t$('custom.home.projects.empty')" />
    </div>
  </section>
</template>

<script lang="ts" src="./projects-section-ext.component.ts"></script>
