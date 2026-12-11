import { defineComponent, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRouter } from 'vue-router';

import hedvigLatinUrl from '@fontsource/hedvig-letters-serif/files/hedvig-letters-serif-latin-400-normal.woff2?url';

import CookieBannerExt from '@/custom/components/cookies/cookie-banner-ext.vue';
import CookiePreferencesExt from '@/custom/components/cookies/cookie-preferences-ext.vue';
import '@/custom/styles/public.scss';
import { guardAutomaticLogin } from '@/custom/composables/login-request';
import { useAccountStore } from '@/shared/config/store/account-store';

import SiteFooterExt from './site-footer-ext.vue';
import SiteHeaderExt from './site-header-ext.vue';

export const PUBLIC_CLASSES = ['dv-public', 'dv-js'];
/** Set on <html> while a signed-in user browses the public site: the generated navbar stays visible. */
export const ADMIN_CLASS = 'dv-admin';
const PRELOAD_ID = 'dv-font-preload';

const preloadDisplayFont = () => {
  if (document.getElementById(PRELOAD_ID)) return;
  const link = document.createElement('link');
  link.id = PRELOAD_ID;
  link.rel = 'preload';
  link.as = 'font';
  link.type = 'font/woff2';
  link.crossOrigin = 'anonymous';
  link.href = hedvigLatinUrl;
  document.head.appendChild(link);
};

/** Waits for an element that a lazily loaded page may not have rendered yet. */
const findElement = async (id: string, attempts = 10): Promise<HTMLElement | null> => {
  for (let i = 0; i < attempts; i++) {
    const el = document.getElementById(id);
    if (el) return el;
    await new Promise(resolve => setTimeout(resolve, 50));
  }
  return null;
};

/** Shell of every public route (CTR 1, C.1). The generated shell stays mounted but hidden by `_shell.scss`. */
export default defineComponent({
  name: 'PublicLayoutExt',
  components: { SiteHeaderExt, SiteFooterExt, CookieBannerExt, CookiePreferencesExt },
  setup() {
    const router = useRouter();
    const main = ref<HTMLElement | null>(null);
    const menuOpen = ref(false);

    // Set before the first render so the generated header never flashes.
    document.documentElement.classList.add(...PUBLIC_CLASSES);

    const stopLoginGuard = guardAutomaticLogin();
    const accountStore = useAccountStore();
    const stopAdminWatch = watch(
      () => accountStore.authenticated,
      authenticated => document.documentElement.classList.toggle(ADMIN_CLASS, authenticated),
      { immediate: true },
    );

    const removeAfterEach = router.afterEach(async (to, from, failure) => {
      if (failure || from.matched.length === 0) return;
      await nextTick();
      if (to.hash) {
        const target = await findElement(decodeURIComponent(to.hash.slice(1)));
        if (target) {
          target.scrollIntoView({ block: 'start' });
          if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
          target.focus({ preventScroll: true });
          return;
        }
      }
      if (to.path !== from.path) {
        window.scrollTo({ top: 0 });
        main.value?.focus({ preventScroll: true });
      }
    });

    onMounted(async () => {
      preloadDisplayFont();
      const hash = router.currentRoute.value.hash;
      if (!hash) return;
      const id = decodeURIComponent(hash.slice(1));
      const target = await findElement(id);
      target?.scrollIntoView({ block: 'start' });
      // Sections above the anchor grow when their data and fonts arrive: aim again once, unless the visitor moved.
      let moved = false;
      const stop = () => (moved = true);
      const events = ['wheel', 'touchmove', 'keydown', 'pointerdown'];
      events.forEach(e => window.addEventListener(e, stop, { once: true, passive: true }));
      await document.fonts?.ready;
      await new Promise(resolve => setTimeout(resolve, 600));
      events.forEach(e => window.removeEventListener(e, stop));
      if (!moved) document.getElementById(id)?.scrollIntoView({ block: 'start' });
    });

    onBeforeUnmount(() => {
      removeAfterEach();
      stopAdminWatch();
      stopLoginGuard();
      document.documentElement.classList.remove(...PUBLIC_CLASSES, ADMIN_CLASS);
    });

    return { main, menuOpen, t$: useI18n().t };
  },
});
