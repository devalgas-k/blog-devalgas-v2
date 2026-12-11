<template>
  <article class="dv-offer dv-crop dv-crop--interactive" :aria-labelledby="`offer-${offering.slug}`">
    <h4 :id="`offer-${offering.slug}`" class="dv-offer__title">{{ offering.title }}</h4>
    <p class="dv-offer__price">
      <template v-if="price">
        <span class="dv-offer__from">{{ t$('custom.home.services.forfait.from') }}</span>
        <span class="dv-offer__amount dv-num">{{ price }}</span>
      </template>
      <span v-else class="dv-offer__amount">{{ priceLabel }}</span>
    </p>
    <p class="dv-offer__description">{{ offering.description }}</p>
    <dv-button class="dv-offer__cta" :to="contact">{{ t$('custom.home.services.forfait.cta') }}</dv-button>
  </article>
</template>

<script lang="ts" src="./offer-specimen-card.component.ts"></script>

<style lang="scss">
.dv-public .dv-offer {
  display: grid;
  grid-template-rows: auto auto 1fr auto;
  gap: var(--space-4);
  padding: var(--space-6);
  border: var(--rule-hair) solid var(--color-rule);
  border-radius: var(--radius-card);
  background: var(--color-paper-2);
}

.dv-public .dv-offer__title {
  font-size: var(--title-sm);
}

.dv-public .dv-offer__price {
  display: grid;
  gap: var(--space-1);
  padding-block: var(--space-4);
  border-block: var(--rule-hair) solid var(--color-rule);
}

.dv-public .dv-offer__from {
  color: var(--color-ink-2);
  font-size: var(--text-sm);
}

.dv-public .dv-offer__amount {
  color: var(--color-accent);
  font-family: var(--font-display);
  font-size: var(--title-lg);
  line-height: 1;
}

.dv-public .dv-offer__description {
  color: var(--color-ink-2);
}

.dv-public .dv-offer__cta {
  justify-self: start;
}
</style>
