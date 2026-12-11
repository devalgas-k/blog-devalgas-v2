<template>
  <div class="dv-layout">
    <a class="dv-skip-link" href="#contenu">{{ t$('custom.nav.skip') }}</a>
    <site-header-ext @menu="menuOpen = $event" />
    <main id="contenu" ref="main" tabindex="-1" class="dv-main" :inert="menuOpen || undefined">
      <router-view v-slot="{ Component, route }">
        <transition name="dv-page" mode="out-in">
          <component :is="Component" :key="route.path" />
        </transition>
      </router-view>
    </main>
    <site-footer-ext :inert="menuOpen || undefined" />
    <cookie-banner-ext />
    <cookie-preferences-ext />
  </div>
</template>

<script lang="ts" src="./public-layout-ext.component.ts"></script>

<style lang="scss">
.dv-public .dv-layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  min-height: 100dvh;
}

.dv-public .dv-main {
  flex: 1 0 auto;
  padding-top: var(--header-height);
}
</style>
