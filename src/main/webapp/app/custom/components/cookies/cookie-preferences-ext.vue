<template>
  <b-modal v-model="open" modal-class="dv-modal" size="lg" :title="t$('custom.cookies.prefs.title')" :no-footer="true" lazy>
    <p class="dv-cookie-prefs__intro">{{ t$('custom.cookies.prefs.intro') }}</p>
    <div class="dv-set dv-cookie-prefs__set">
      <dv-switch
        id="dv-cookie-necessary"
        :model-value="true"
        locked
        :label="t$('custom.cookies.prefs.necessary')"
        :description="t$('custom.cookies.prefs.necessaryText')"
        :locked-label="t$('custom.cookies.prefs.alwaysOn')"
      />
      <dv-switch
        id="dv-cookie-analytics"
        v-model="analytics"
        :label="t$('custom.cookies.prefs.analytics')"
        :description="t$('custom.cookies.prefs.analyticsText')"
      />
    </div>
    <div class="dv-cookie-prefs__actions">
      <dv-button variant="primary" @click="save">{{ t$('custom.cookies.prefs.save') }}</dv-button>
      <dv-button @click="rejectAll">{{ t$('custom.cookies.prefs.rejectAll') }}</dv-button>
      <dv-button v-if="hasDecision" variant="link" @click="withdraw">{{ t$('custom.cookies.prefs.withdraw') }}</dv-button>
    </div>
  </b-modal>
</template>

<script lang="ts" src="./cookie-preferences-ext.component.ts"></script>

<style lang="scss">
.dv-public .dv-cookie-prefs__intro {
  color: var(--color-ink-2);
}

.dv-public .dv-cookie-prefs__set {
  margin-block: var(--space-5);
}

.dv-public .dv-cookie-prefs__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
  align-items: center;
}
</style>
