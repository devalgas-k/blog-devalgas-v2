import { defineComponent } from 'vue';
import { useI18n } from 'vue-i18n';

import { storeToRefs } from 'pinia';

import DvButton from '@/custom/components/base/dv-button.vue';
import { useCookieConsentExtStore } from '@/custom/store/cookie-consent-ext-store';
import { useStore } from '@/store';

import { HOME_SECTIONS } from './site-header-ext.component';
import { useLoginRequest } from '@/custom/composables/login-request';

/** Mast footer (CTD 1 F.3, CTR 1 C.1). */
export default defineComponent({
  name: 'SiteFooterExt',
  components: { DvButton },
  setup() {
    const { t } = useI18n();
    const cookieStore = useCookieConsentExtStore();
    const { requestLogin: showLogin } = useLoginRequest();
    const { authenticated } = storeToRefs(useStore());
    const sections = HOME_SECTIONS.map(id => ({ id, to: { name: 'Home', hash: `#${id}` } }));
    const year = new Date().getFullYear();
    return { t$: t, sections, year, authenticated, showLogin, openPreferences: () => cookieStore.openPreferences() };
  },
});
