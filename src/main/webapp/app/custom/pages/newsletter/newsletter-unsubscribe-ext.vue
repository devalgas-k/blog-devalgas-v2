<template>
  <div class="dv-container dv-narrow">
    <header class="dv-page-header">
      <h1>{{ t$('custom.newsletter.unsubscribe.title') }}</h1>
    </header>
    <div v-if="status === 'idle' || status === 'submitting'" class="dv-sheet dv-narrow__sheet">
      <p>{{ t$('custom.newsletter.unsubscribe.text') }}</p>
      <dv-button :loading="status === 'submitting'" @click="unsubscribe">
        {{ status === 'submitting' ? t$('custom.newsletter.unsubscribe.sending') : t$('custom.newsletter.unsubscribe.button') }}
      </dv-button>
    </div>
    <dv-state-message
      v-else-if="status === 'done'"
      ref="result"
      kind="success"
      :title="t$('custom.newsletter.unsubscribe.doneTitle')"
      :message="t$('custom.newsletter.unsubscribe.doneText')"
    />
    <dv-state-message
      v-else-if="status === 'invalid'"
      ref="result"
      kind="error"
      :title="t$('custom.newsletter.unsubscribe.invalidTitle')"
      :message="t$('custom.newsletter.unsubscribe.invalidText')"
    />
    <dv-state-message
      v-else
      ref="result"
      kind="error"
      :title="t$('custom.common.errorTitle')"
      :message="t$('custom.newsletter.error')"
      :action-label="t$('custom.common.retry')"
      @action="unsubscribe"
    />
    <p class="dv-narrow__home">
      <router-link :to="{ name: 'Home' }">{{ t$('custom.common.backHome') }}</router-link>
    </p>
  </div>
</template>

<script lang="ts" src="./newsletter-unsubscribe-ext.component.ts"></script>
