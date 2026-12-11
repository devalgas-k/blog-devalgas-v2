import { computed, defineComponent, ref, watch } from 'vue';
import { useI18n } from 'vue-i18n';

import { storeToRefs } from 'pinia';

import DvButton from '@/custom/components/base/dv-button.vue';
import DvSwitch from '@/custom/components/base/dv-switch.vue';
import { useCookieConsentExtStore } from '@/custom/store/cookie-consent-ext-store';

/** Cookie preferences dialog (CTD 1 F.7), a bootstrap-vue-next modal styled with `.dv-modal`. */
export default defineComponent({
  name: 'CookiePreferencesExt',
  components: { DvButton, DvSwitch },
  setup() {
    const store = useCookieConsentExtStore();
    const { preferencesOpen, decision } = storeToRefs(store);
    const analytics = ref(false);

    watch(
      preferencesOpen,
      open => {
        if (open) analytics.value = decision.value?.analytics ?? false;
      },
      { immediate: true },
    );

    const open = computed({
      get: () => preferencesOpen.value,
      set: value => (value ? store.openPreferences() : store.closePreferences()),
    });

    const done = (action: () => void) => {
      action();
      store.closePreferences();
    };

    return {
      t$: useI18n().t,
      open,
      analytics,
      hasDecision: computed(() => decision.value !== null),
      save: () => done(() => store.save(analytics.value)),
      rejectAll: () => done(() => store.rejectAll()),
      withdraw: () => done(() => store.withdraw()),
    };
  },
});
