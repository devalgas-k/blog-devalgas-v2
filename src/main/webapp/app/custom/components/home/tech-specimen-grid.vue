<template>
  <div class="dv-stack">
    <section v-for="layer in layers" :key="layer.id" class="dv-stack__layer" :aria-labelledby="`skills-${layer.id}`" data-reveal-group>
      <h3 :id="`skills-${layer.id}`" class="dv-stack__title">{{ t$(`custom.home.skills.layers.${layer.id}`) }}</h3>
      <ul class="dv-stack__list">
        <li v-for="tech in layer.items" :key="tech.id" :class="['dv-stack__item', { 'is-primary': tech.primary }]">
          <img
            v-if="mediaUrl(tech.logoPath)"
            :src="mediaUrl(tech.logoPath)!"
            alt=""
            width="24"
            height="24"
            loading="lazy"
            decoding="async"
            @error="hideOnError"
          />
          <a v-if="tech.websiteUrl" :href="tech.websiteUrl" target="_blank" rel="noopener noreferrer" class="dv-stack__name">
            {{ tech.name }}<span class="dv-visually-hidden"> {{ t$('custom.common.externalLink') }}</span>
          </a>
          <span v-else class="dv-stack__name">{{ tech.name }}</span>
        </li>
      </ul>
    </section>
  </div>
</template>

<script lang="ts" src="./tech-specimen-grid.component.ts"></script>

<style lang="scss">
.dv-public .dv-stack {
  border-bottom: var(--rule-hair) solid color-mix(in oklab, var(--color-rule) 60%, transparent);
}

.dv-public .dv-stack__layer {
  display: grid;
  gap: var(--space-3) var(--gutter);
  padding-block: var(--space-5);
  border-top: var(--rule-hair) solid color-mix(in oklab, var(--color-rule) 60%, transparent);
  transition: border-color var(--dur-short) var(--ease-out);

  @media (min-width: 768px) {
    grid-template-columns: repeat(12, minmax(0, 1fr));
    align-items: baseline;
  }

  &:hover {
    border-top-color: var(--color-accent);
  }
}

.dv-public .dv-stack__title {
  color: var(--color-ink-2);
  font-family: var(--font-body);
  font-size: var(--text-sm);
  font-weight: 500;
  letter-spacing: 0;

  @media (min-width: 768px) {
    grid-column: 1 / span 3;
  }
}

.dv-public .dv-stack__list {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: var(--space-2) var(--space-5);
  list-style: none;

  @media (min-width: 768px) {
    grid-column: 4 / -1;
  }
}

.dv-public .dv-stack__item {
  display: inline-flex;
  align-items: baseline;
  gap: var(--space-2);

  img {
    flex: none;
    align-self: center;
    width: 1.5rem;
    height: 1.5rem;
    object-fit: contain;
  }
}

.dv-public .dv-stack__name {
  color: var(--color-ink-2);
  font-family: var(--font-display);
  font-size: var(--text-xl);
  line-height: 1.2;
  text-decoration: none;
}

.dv-public .dv-stack__item.is-primary .dv-stack__name {
  color: var(--color-ink);
  font-size: var(--title-md);
}

.dv-public a.dv-stack__name:hover {
  text-decoration: underline;
  text-decoration-color: var(--color-accent);
  text-decoration-thickness: 1px;
}

@media (prefers-reduced-motion: reduce) {
  .dv-public .dv-stack__layer {
    transition: none;
  }
}
</style>
