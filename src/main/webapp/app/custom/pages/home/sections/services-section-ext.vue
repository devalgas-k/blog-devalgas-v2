<template>
  <section id="services" class="dv-section" aria-labelledby="services-title">
    <div class="dv-container">
      <header class="dv-section-head">
        <h2 id="services-title">{{ t$('custom.home.services.title') }}</h2>
        <p>{{ t$('custom.home.services.lead') }}</p>
      </header>

      <dv-skeleton v-if="loading" :lines="5" />
      <service-switcher v-else :offerings="offerings" :model-value="mode" @update:model-value="setMode" />

      <div class="dv-services__domains">
        <div class="dv-services__domains-head">
          <h3>{{ t$('custom.home.services.domains.title') }}</h3>
          <p>{{ t$('custom.home.services.domains.intro') }}</p>
        </div>
        <expertise-index :expertises="expertises" />
      </div>
    </div>
  </section>
</template>

<script lang="ts" src="./services-section-ext.component.ts"></script>

<style lang="scss">
.dv-public .dv-services__domains {
  display: grid;
  gap: var(--space-6);
  margin-top: var(--space-9);
}

.dv-public .dv-services__domains-head {
  display: grid;
  gap: var(--space-3);
  max-width: 52ch;

  h3 {
    font-size: var(--title-md);
  }

  p {
    color: var(--color-ink-2);
  }
}
</style>
