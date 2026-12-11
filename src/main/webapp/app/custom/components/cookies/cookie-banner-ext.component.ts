import { defineComponent, nextTick, ref, watch } from 'vue';
import { useI18n } from 'vue-i18n';

import { storeToRefs } from 'pinia';

import DvButton from '@/custom/components/base/dv-button.vue';
import { useCookieConsentExtStore } from '@/custom/store/cookie-consent-ext-store';

/** Cookie banner (CTD 1 F.7): three equal choices, no dark pattern, no focus trap. */
export default defineComponent({
  name: 'CookieBannerExt',
  components: { DvButton },
  setup() {
    const store = useCookieConsentExtStore();
    const { needsDecision, preferencesOpen } = storeToRefs(store);
    const title = ref<HTMLElement | null>(null);

    watch(
      needsDecision,
      async visible => {
        if (!visible) return;
        await nextTick();
        title.value?.focus({ preventScroll: true });
      },
      { immediate: true },
    );

    return {
      t$: useI18n().t,
      title,
      needsDecision,
      preferencesOpen,
      acceptAll: () => store.acceptAll(),
      rejectAll: () => store.rejectAll(),
      customize: () => store.openPreferences(),
    };
  },
});
