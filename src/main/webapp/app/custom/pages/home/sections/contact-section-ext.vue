<template>
  <section id="contact" class="dv-section dv-contact" aria-labelledby="contact-title">
    <div class="dv-container dv-contact__grid">
      <div class="dv-contact__intro">
        <h2 id="contact-title">{{ t$('custom.home.contact.title') }}</h2>
        <p class="dv-contact__lead">{{ t$('custom.home.contact.lead') }}</p>
        <dl class="dv-contact__details">
          <div v-if="email">
            <dt>{{ t$('custom.home.contact.emailLabel') }}</dt>
            <dd>
              <a :href="`mailto:${email}`">{{ email }}</a>
            </dd>
          </div>
          <div>
            <dt>{{ t$('custom.home.contact.locationLabel') }}</dt>
            <dd>{{ t$('custom.home.contact.location') }}</dd>
          </div>
          <div>
            <dt>{{ t$('custom.home.contact.quoteLabel') }}</dt>
            <dd>{{ t$('custom.home.contact.quote') }}</dd>
          </div>
        </dl>
      </div>
      <div class="dv-contact__form dv-sheet dv-crop">
        <contact-form-ext :initial-subject="subject" />
      </div>
    </div>
  </section>
</template>

<script lang="ts" src="./contact-section-ext.component.ts"></script>

<style lang="scss">
.dv-public .dv-contact__grid {
  display: grid;
  gap: var(--space-8) var(--gutter);

  @media (min-width: 992px) {
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
    align-items: start;
  }
}

.dv-public .dv-contact__intro {
  display: grid;
  gap: var(--space-5);

  h2 {
    font-size: var(--title-xl);
  }
}

.dv-public .dv-contact__lead {
  max-width: 40ch;
  font-size: var(--text-lg);
}

.dv-public .dv-contact__details {
  display: grid;
  margin: var(--space-4) 0 0;
  border-top: var(--rule-hair) solid var(--color-ink-2);

  > div {
    display: grid;
    gap: var(--space-1);
    padding-block: var(--space-4);
    border-bottom: var(--rule-hair) solid color-mix(in oklab, var(--color-rule) 70%, transparent);
  }

  dt {
    color: var(--color-ink-2);
    font-size: var(--text-sm);
    font-weight: 500;
  }

  dd {
    margin: 0;
    color: var(--color-ink);
  }
}

.dv-public .dv-contact__form {
  padding: var(--space-6);

  @media (min-width: 768px) {
    padding: var(--space-7);
  }
}
</style>
