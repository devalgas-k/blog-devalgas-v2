import { type Ref, defineComponent, inject, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRoute, useRouter } from 'vue-router';

import { useAlertService } from '@/shared/alert/alert.service';
import { useDateFormat } from '@/shared/composables';
import { type ICookieConsent } from '@/shared/model/cookie-consent.model';

import CookieConsentService from './cookie-consent.service';

export default defineComponent({
  name: 'CookieConsentDetails',
  setup() {
    const dateFormat = useDateFormat();
    const cookieConsentService = inject('cookieConsentService', () => new CookieConsentService());
    const alertService = inject('alertService', () => useAlertService(), true);

    const route = useRoute();
    const router = useRouter();

    const previousState = () => router.go(-1);
    const cookieConsent: Ref<ICookieConsent> = ref({});

    const retrieveCookieConsent = async cookieConsentId => {
      try {
        const res = await cookieConsentService().find(cookieConsentId);
        cookieConsent.value = res;
      } catch (error) {
        alertService.showHttpError(error.response);
      }
    };

    if (route.params?.cookieConsentId) {
      retrieveCookieConsent(route.params.cookieConsentId);
    }

    return {
      ...dateFormat,
      cookieConsent,

      previousState,
      t$: useI18n().t,
    };
  },
});
