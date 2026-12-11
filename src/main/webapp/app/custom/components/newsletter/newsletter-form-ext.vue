<template>
  <section :class="['dv-newsletter', `dv-newsletter--${variant}`]" :aria-labelledby="`${id}-title`">
    <div :class="variant === 'band' ? 'dv-container dv-newsletter__inner' : 'dv-newsletter__inner'">
      <div class="dv-newsletter__text">
        <h2 :id="`${id}-title`" class="dv-newsletter__title">{{ t$('custom.newsletter.title') }}</h2>
        <p>{{ t$('custom.newsletter.lead') }}</p>
      </div>
      <dv-state-message
        v-if="status === 'success'"
        ref="result"
        kind="success"
        :title="t$('custom.newsletter.successTitle')"
        :message="t$('custom.newsletter.successText')"
      />
      <form v-else class="dv-newsletter__form" novalidate @submit.prevent="submit">
        <dv-state-message v-if="status === 'error'" ref="result" kind="error" :title="t$('custom.newsletter.error')" />
        <div class="dv-newsletter__line">
          <dv-field
            :id="`${id}-email`"
            v-model="email"
            type="email"
            autocomplete="email"
            required
            :label="t$('custom.newsletter.email')"
            :error="emailError"
          />
          <dv-button type="submit" variant="secondary" class="dv-newsletter__submit" :loading="status === 'submitting'">
            {{ status === 'submitting' ? t$('custom.newsletter.sending') : t$('custom.newsletter.submit') }}
          </dv-button>
        </div>
        <dv-checkbox :id="`${id}-consent`" v-model="consent" required :error="consentError">
          {{ t$('custom.newsletter.consent') }}
          <router-link :to="{ name: 'PrivacyExt' }">{{ t$('custom.home.contact.form.privacyLink') }}</router-link>
        </dv-checkbox>
      </form>
    </div>
  </section>
</template>

<script lang="ts" src="./newsletter-form-ext.component.ts"></script>

<style lang="scss">
.dv-public .dv-newsletter--band {
  margin-top: var(--space-section);
  padding-block: var(--space-8);
  border-block: var(--rule-hair) solid var(--color-rule);
  background: var(--color-paper-2);
}

.dv-public .dv-newsletter--inline {
  padding: var(--space-6);
  border: var(--rule-hair) solid var(--color-rule);
  border-radius: var(--radius-card);
  background: var(--color-paper-2);
}

.dv-public .dv-newsletter__inner {
  display: grid;
  gap: var(--space-6) var(--gutter);

  @media (min-width: 992px) {
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
    align-items: start;
  }
}

.dv-public .dv-newsletter--inline .dv-newsletter__inner {
  @media (min-width: 992px) {
    grid-template-columns: minmax(0, 1fr);
  }
}

.dv-public .dv-newsletter__text {
  display: grid;
  gap: var(--space-3);
  color: var(--color-ink-2);
}

.dv-public .dv-newsletter__title {
  font-size: var(--title-md);
}

.dv-public .dv-newsletter__form {
  display: grid;
  gap: var(--space-4);
}

.dv-public .dv-newsletter__line {
  display: grid;
  gap: var(--space-3);

  @media (min-width: 576px) {
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: start;
  }
}

.dv-public .dv-newsletter__submit {
  @media (min-width: 576px) {
    margin-top: calc(var(--text-sm) * 1.5 + var(--space-2));
  }
}
</style>
