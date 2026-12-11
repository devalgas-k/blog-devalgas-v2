<template>
  <transition name="dv-banner" appear>
    <section v-if="needsDecision && !preferencesOpen" class="dv-cookie-banner" :aria-label="t$('custom.cookies.banner.title')">
      <div class="dv-cookie-banner__inner dv-container">
        <div class="dv-cookie-banner__text">
          <h2 ref="title" class="dv-cookie-banner__title" tabindex="-1">{{ t$('custom.cookies.banner.title') }}</h2>
          <p>
            {{ t$('custom.cookies.banner.text') }}
            <router-link :to="{ name: 'CookiePolicyExt' }">{{ t$('custom.footer.cookiePolicy') }}</router-link>
          </p>
        </div>
        <div class="dv-cookie-banner__actions">
          <dv-button size="sm" @click="rejectAll">{{ t$('custom.cookies.banner.reject') }}</dv-button>
          <dv-button size="sm" @click="customize">{{ t$('custom.cookies.banner.customize') }}</dv-button>
          <dv-button size="sm" @click="acceptAll">{{ t$('custom.cookies.banner.accept') }}</dv-button>
        </div>
      </div>
    </section>
  </transition>
</template>

<script lang="ts" src="./cookie-banner-ext.component.ts"></script>

<style lang="scss">
.dv-public .dv-cookie-banner {
  position: fixed;
  inset: auto 0 0;
  z-index: 40;
  max-height: 40vh;
  overflow-y: auto;
  padding-block: var(--space-5);
  border-top: var(--rule-hair) solid var(--color-ink-2);
  background: var(--color-paper-2);
}

.dv-public .dv-cookie-banner__inner {
  display: grid;
  gap: var(--space-5);
  align-items: center;

  @media (min-width: 992px) {
    grid-template-columns: minmax(0, 1fr) auto;
    gap: var(--space-7);
  }
}

.dv-public .dv-cookie-banner__text {
  display: grid;
  gap: var(--space-2);
  max-width: 72ch;
  color: var(--color-ink-2);
  font-size: var(--text-sm);
}

.dv-public .dv-cookie-banner__title {
  font-size: var(--title-sm);

  &:focus {
    outline: none;
  }
}

.dv-public .dv-cookie-banner__actions {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--space-3);

  @media (max-width: 575.98px) {
    grid-template-columns: minmax(0, 1fr);
  }
}

.dv-public .dv-banner-enter-active,
.dv-public .dv-banner-leave-active {
  transition:
    opacity var(--dur-medium) var(--ease-out),
    transform var(--dur-medium) var(--ease-out);
}

.dv-public .dv-banner-enter-from,
.dv-public .dv-banner-leave-to {
  opacity: 0;
  transform: translateY(16px);
}

@media (prefers-reduced-motion: reduce) {
  .dv-public .dv-banner-enter-active,
  .dv-public .dv-banner-leave-active {
    transition: none;
  }
}
</style>
