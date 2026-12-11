import { type Ref, defineComponent, inject, onMounted, ref } from 'vue';
import { useI18n } from 'vue-i18n';

import { useAlertService } from '@/shared/alert/alert.service';
import { useDateFormat } from '@/shared/composables';
import { type ICookieConsent } from '@/shared/model/cookie-consent.model';

import CookieConsentService from './cookie-consent.service';

export default defineComponent({
  name: 'CookieConsent',
  setup() {
    const { t: t$ } = useI18n();
    const dateFormat = useDateFormat();
    const cookieConsentService = inject('cookieConsentService', () => new CookieConsentService());
    const alertService = inject('alertService', () => useAlertService(), true);

    const cookieConsents: Ref<ICookieConsent[]> = ref([]);

    const isFetching = ref(false);

    const clear = () => {};

    const retrieveCookieConsents = async () => {
      isFetching.value = true;
      try {
        const res = await cookieConsentService().retrieve();
        cookieConsents.value = res.data;
      } catch (err) {
        alertService.showHttpError(err.response);
      } finally {
        isFetching.value = false;
      }
    };

    const handleSyncList = () => {
      retrieveCookieConsents();
    };

    onMounted(async () => {
      await retrieveCookieConsents();
    });

    const removeId: Ref<number> = ref(null);
    const removeEntity = ref<any>(null);
    const prepareRemove = (instance: ICookieConsent) => {
      removeId.value = instance.id;
      removeEntity.value.show();
    };
    const closeDialog = () => {
      removeEntity.value.hide();
    };
    const removeCookieConsent = async () => {
      try {
        await cookieConsentService().delete(removeId.value);
        const message = t$('blogDevalgasApp.cookieConsent.deleted', { param: removeId.value }).toString();
        alertService.showInfo(message, { variant: 'danger' });
        removeId.value = null;
        retrieveCookieConsents();
        closeDialog();
      } catch (error) {
        alertService.showHttpError(error.response);
      }
    };

    return {
      cookieConsents,
      handleSyncList,
      isFetching,
      retrieveCookieConsents,
      clear,
      ...dateFormat,
      removeId,
      removeEntity,
      prepareRemove,
      closeDialog,
      removeCookieConsent,
      t$,
    };
  },
});
