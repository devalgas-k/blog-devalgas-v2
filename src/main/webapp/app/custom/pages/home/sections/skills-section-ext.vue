<template>
  <section id="skills" class="dv-section" aria-labelledby="skills-title">
    <div class="dv-container">
      <header class="dv-section-head">
        <h2 id="skills-title">{{ t$('custom.home.skills.title') }}</h2>
        <p>{{ t$('custom.home.skills.lead') }}</p>
      </header>
      <div v-if="loading" class="dv-stack">
        <dv-skeleton v-for="n in 5" :key="n" :lines="1" class="dv-stack__layer" />
      </div>
      <div v-else ref="body">
        <tech-specimen-grid :technologies="technologies" />
      </div>
    </div>
  </section>
</template>

<script lang="ts" src="./skills-section-ext.component.ts"></script>
