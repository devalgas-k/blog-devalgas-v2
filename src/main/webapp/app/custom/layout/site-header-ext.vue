<template>
  <header :class="['dv-header', { 'is-scrolled': scrolled || menuOpen, 'is-open': menuOpen }]" @keydown="onPanelKeydown">
    <div class="dv-header__bar dv-container">
      <router-link :to="{ name: 'Home' }" class="dv-header__brand" :aria-label="t$('custom.nav.brand')">
        <img
          src="/content/images/logo-app-32.png"
          srcset="/content/images/logo-app-32.png 1x, /content/images/logo-app-64.png 2x"
          width="32"
          height="32"
          alt=""
        />
        <span class="dv-header__wordmark">Devalgas</span>
      </router-link>

      <nav class="dv-header__nav" :aria-label="t$('custom.nav.primary')">
        <ul>
          <li v-for="link in links" :key="link.id">
            <router-link
              :to="link.to"
              :class="['dv-header__link', { 'is-active': isActive(link.id) }]"
              :aria-current="isActive(link.id) ? 'location' : undefined"
            >
              {{ link.label }}
            </router-link>
          </li>
          <li>
            <router-link
              :to="{ name: 'BlogExt' }"
              :class="['dv-header__link', { 'is-active': onBlog }]"
              :aria-current="onBlog ? 'page' : undefined"
            >
              {{ t$('custom.nav.blog') }}
            </router-link>
          </li>
        </ul>
      </nav>

      <div class="dv-header__tools">
        <language-switch-ext class="dv-header__lang" />
        <dv-button v-if="!authenticated" size="sm" variant="link" class="dv-header__cta dv-header__login" @click="login">{{
          t$('custom.nav.login')
        }}</dv-button>
        <dv-button size="sm" class="dv-header__cta" :to="{ name: 'Home', hash: '#contact' }">{{ t$('custom.nav.contact') }}</dv-button>
        <button
          ref="menuButton"
          type="button"
          class="dv-header__menu-button"
          :aria-expanded="menuOpen ? 'true' : 'false'"
          aria-controls="dv-menu"
          @click="setMenu(!menuOpen)"
        >
          <span class="dv-header__menu-icon" aria-hidden="true"></span>
          <span>{{ menuOpen ? t$('custom.nav.close') : t$('custom.nav.menu') }}</span>
        </button>
      </div>
    </div>
    <span class="dv-header__rule" aria-hidden="true"></span>

    <div id="dv-menu" ref="panel" class="dv-header__panel" :hidden="!menuOpen">
      <nav :aria-label="t$('custom.nav.primary')">
        <ul class="dv-header__panel-list">
          <li v-for="link in links" :key="link.id">
            <router-link :to="link.to" class="dv-header__panel-link" @click="setMenu(false, false)">{{ link.label }}</router-link>
          </li>
          <li>
            <router-link :to="{ name: 'BlogExt' }" class="dv-header__panel-link" @click="setMenu(false, false)">{{
              t$('custom.nav.blog')
            }}</router-link>
          </li>
        </ul>
      </nav>
      <div class="dv-header__panel-tools">
        <dv-button variant="primary" :to="{ name: 'Home', hash: '#contact' }" @click="setMenu(false, false)">{{
          t$('custom.nav.contact')
        }}</dv-button>
        <dv-button v-if="!authenticated" class="dv-header__login" @click="login">{{ t$('custom.nav.login') }}</dv-button>
        <language-switch-ext />
      </div>
    </div>
  </header>
</template>

<script lang="ts" src="./site-header-ext.component.ts"></script>

<style lang="scss">
.dv-public .dv-header {
  position: fixed;
  inset: 0 0 auto;
  z-index: 50;
  color: var(--color-ink);

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: color-mix(in oklab, var(--color-paper) 92%, transparent);
    backdrop-filter: blur(8px);
    opacity: 0;
    transition: opacity var(--dur-short) var(--ease-out);
  }

  &.is-scrolled::before {
    opacity: 1;
  }
}

.dv-public .dv-header__bar {
  position: relative;
  display: flex;
  align-items: center;
  gap: var(--space-6);
  height: var(--header-height);
}

.dv-public .dv-header__rule {
  position: absolute;
  inset: auto 0 0;
  height: 1px;
  background: var(--color-rule);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform var(--dur-medium) var(--ease-out);
}

.dv-public .dv-header.is-scrolled .dv-header__rule {
  transform: scaleX(1);
}

.dv-public .dv-header__brand {
  display: inline-flex;
  align-items: center;
  gap: var(--space-3);
  min-height: 2.75rem;
  color: var(--color-ink);
  text-decoration: none;

  img {
    width: 2rem;
    height: 2rem;
  }
}

.dv-public .dv-header__wordmark {
  font-family: var(--font-display);
  font-size: var(--text-xl);
  letter-spacing: -0.01em;
  line-height: 1;
}

.dv-public .dv-header__nav {
  margin-inline: auto;

  ul {
    display: flex;
    gap: var(--space-1);
    list-style: none;
  }

  @media (max-width: 991.98px) {
    display: none;
  }
}

.dv-public .dv-header__link {
  position: relative;
  display: inline-flex;
  align-items: center;
  min-height: 2.75rem;
  padding: 0 var(--space-3);
  color: var(--color-ink-2);
  font-size: var(--text-sm);
  font-weight: 500;
  text-decoration: none;
  transition: color var(--dur-short) var(--ease-out);

  &::after {
    content: '';
    position: absolute;
    inset: auto var(--space-3) 0.5rem;
    height: 1px;
    background: var(--color-accent);
    transform: scaleX(0);
    transform-origin: left;
    transition: transform var(--dur-medium) var(--ease-out);
  }

  &:hover,
  &.is-active {
    color: var(--color-ink);
  }

  &.is-active::after {
    transform: scaleX(1);
  }
}

.dv-public .dv-header__tools {
  display: flex;
  align-items: center;
  gap: var(--space-4);
  margin-left: auto;

  @media (min-width: 992px) {
    margin-left: 0;
  }
}

.dv-public .dv-header__lang,
.dv-public .dv-header__cta {
  @media (max-width: 991.98px) {
    display: none;
  }
}

.dv-public .dv-header__menu-button {
  display: inline-flex;
  align-items: center;
  gap: var(--space-3);
  min-height: 2.75rem;
  padding: 0 var(--space-3);
  border: var(--rule-hair) solid var(--color-rule);
  border-radius: var(--radius-control);
  background: transparent;
  color: var(--color-ink);
  font-size: var(--text-sm);
  font-weight: 500;
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid var(--color-focus);
    outline-offset: 2px;
  }

  @media (min-width: 992px) {
    display: none;
  }
}

.dv-public .dv-header__menu-icon {
  position: relative;
  width: 1rem;
  height: 1px;
  background: currentColor;
  transition: transform var(--dur-short) var(--ease-out);

  &::before {
    content: '';
    position: absolute;
    inset: -5px 0 auto;
    height: 1px;
    background: currentColor;
    transition: transform var(--dur-short) var(--ease-out);
  }
}

.dv-public .dv-header.is-open .dv-header__menu-icon {
  transform: rotate(45deg);

  &::before {
    transform: translateY(5px) rotate(-90deg);
  }
}

.dv-public .dv-header__panel {
  position: fixed;
  inset: var(--header-height) 0 0;
  display: grid;
  align-content: space-between;
  gap: var(--space-7);
  padding: var(--space-6) var(--page-margin) var(--space-7);
  overflow-y: auto;
  background: var(--color-paper);

  &[hidden] {
    display: none;
  }

  @media (min-width: 992px) {
    display: none;
  }
}

.dv-public .dv-header__panel-list {
  list-style: none;
  border-top: var(--rule-hair) solid var(--color-rule);
}

.dv-public .dv-header__panel-link {
  display: block;
  padding-block: var(--space-4);
  border-bottom: var(--rule-hair) solid var(--color-rule);
  color: var(--color-ink);
  font-family: var(--font-display);
  font-size: var(--title-md);
  line-height: 1.1;
  text-decoration: none;
}

.dv-public .dv-header__panel-tools {
  display: grid;
  gap: var(--space-5);
  justify-items: start;
}
</style>
