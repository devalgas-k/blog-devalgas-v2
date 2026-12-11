<template>
  <div class="dv-container dv-narrow">
    <header class="dv-page-header">
      <h1>{{ t$('custom.newsletter.confirm.title') }}</h1>
    </header>
    <dv-state-message v-if="status === 'loading'" kind="info" :title="t$('custom.newsletter.confirm.loading')" />
    <dv-state-message
      v-else-if="status === 'success'"
      kind="success"
      :title="t$('custom.newsletter.confirm.successTitle')"
      :message="t$('custom.newsletter.confirm.successText')"
    >
      <dv-button size="sm" :to="{ name: 'BlogExt' }">{{ t$('custom.common.toBlog') }}</dv-button>
    </dv-state-message>
    <dv-state-message
      v-else-if="status === 'invalid'"
      kind="error"
      :title="t$('custom.newsletter.confirm.invalidTitle')"
      :message="t$('custom.newsletter.confirm.invalidText')"
    >
      <dv-button size="sm" :to="{ name: 'BlogExt' }">{{ t$('custom.common.toBlog') }}</dv-button>
    </dv-state-message>
    <dv-state-message
      v-else
      kind="error"
      :title="t$('custom.common.errorTitle')"
      :message="t$('custom.newsletter.error')"
      :action-label="t$('custom.common.retry')"
      @action="run"
    />
    <p class="dv-narrow__home">
      <router-link :to="{ name: 'Home' }">{{ t$('custom.common.backHome') }}</router-link>
    </p>
  </div>
</template>

<script lang="ts" src="./newsletter-confirm-ext.component.ts"></script>
