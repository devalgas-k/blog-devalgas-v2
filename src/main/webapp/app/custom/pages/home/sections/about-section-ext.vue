<template>
  <section id="about" class="dv-about" aria-labelledby="about-title">
    <div class="dv-container dv-about__grid">
      <div class="dv-about__hero">
        <p class="dv-about__greeting">{{ t$('custom.home.about.welcome') }}</p>
        <metric-guides-ext id="about-title" :text="t$('custom.home.about.name')" :simplified="simplified" />
        <p class="dv-about__intro">{{ t$('custom.home.about.intro') }}</p>
        <div class="dv-about__actions">
          <dv-button variant="primary" :to="{ name: 'Home', hash: '#contact' }">{{ t$('custom.home.about.ctaPrimary') }}</dv-button>
          <dv-button :to="{ name: 'Home', hash: '#projects' }">{{ t$('custom.home.about.ctaSecondary') }}</dv-button>
        </div>
      </div>

      <div class="dv-about__aside">
        <figure class="dv-about__portrait dv-crop dv-crop--lg">
          <picture>
            <source
              type="image/avif"
              srcset="/content/images/devalgas-portrait-480.avif 480w, /content/images/devalgas-portrait-960.avif 960w"
              sizes="(min-width: 992px) 40vw, 90vw"
            />
            <source
              type="image/webp"
              srcset="/content/images/devalgas-portrait-480.webp 480w, /content/images/devalgas-portrait-960.webp 960w"
              sizes="(min-width: 992px) 40vw, 90vw"
            />
            <img
              src="/content/images/devalgas-portrait-960.webp"
              width="960"
              height="960"
              fetchpriority="high"
              decoding="async"
              :alt="t$('custom.home.about.portraitAlt')"
            />
          </picture>
          <figcaption class="dv-ratio" aria-hidden="true">{{ t$('custom.home.about.portraitRatio') }}</figcaption>
        </figure>
      </div>
    </div>
  </section>
</template>

<script lang="ts" src="./about-section-ext.component.ts"></script>

<style lang="scss">
.dv-public .dv-about {
  padding-block: var(--space-8) var(--space-section-end);
  overflow-x: clip;
}

.dv-public .dv-about__grid {
  display: grid;
  gap: var(--space-8) var(--gutter);

  @media (min-width: 992px) {
    grid-template-columns: repeat(12, minmax(0, 1fr));
    grid-template-areas: 'hero hero hero hero hero hero hero aside aside aside aside aside';
    align-items: start;
  }
}

.dv-public .dv-about__hero {
  @media (min-width: 992px) {
    grid-area: hero;
  }
  display: grid;
  gap: var(--space-5);
  align-content: start;
  padding-top: var(--space-5);
  min-width: 0;
}

.dv-public .dv-about__greeting {
  color: var(--color-ink-2);
  font-family: var(--font-body);
  font-size: var(--title-sm);
  font-weight: 500;
}

.dv-public .dv-about__intro {
  max-width: 34ch;
  color: var(--color-ink);
  font-size: var(--text-xl);
  line-height: 1.4;
}

.dv-public .dv-about__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
  margin-top: var(--space-3);
}

.dv-public .dv-about__aside {
  min-width: 0;

  // Full column width on small screens (CTD 1 F.2.1); the crop marks (18px) fit in the page margin.
  @media (min-width: 992px) {
    grid-area: aside;
    padding: var(--space-5);
  }
}

.dv-public .dv-about__portrait {
  margin: 0;

  img {
    width: 100%;
    aspect-ratio: 1;
    object-fit: cover;
    border-radius: var(--radius-card);
  }

  figcaption {
    margin-top: var(--space-3);
    text-align: right;
  }
}
</style>
