import { type Ref, computed, defineComponent, inject, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRoute, useRouter } from 'vue-router';

import { useVuelidate } from '@vuelidate/core';

import { useAlertService } from '@/shared/alert/alert.service';
import { useDateFormat, useValidation } from '@/shared/composables';
import { CookieConsent, type ICookieConsent } from '@/shared/model/cookie-consent.model';
import { CookieConsentAction } from '@/shared/model/enumerations/cookie-consent-action.model';

import CookieConsentService from './cookie-consent.service';

export default defineComponent({
  name: 'CookieConsentUpdate',
  setup() {
    const cookieConsentService = inject('cookieConsentService', () => new CookieConsentService());
    const alertService = inject('alertService', () => useAlertService(), true);

    const cookieConsent: Ref<ICookieConsent> = ref(new CookieConsent());
    const cookieConsentActionValues: Ref<string[]> = ref(Object.keys(CookieConsentAction));
    const isSaving = ref(false);
    const currentLanguage = inject('currentLanguage', () => computed(() => navigator.language ?? 'fr'), true);

    const route = useRoute();
    const router = useRouter();

    const previousState = () => router.go(-1);

    const retrieveCookieConsent = async cookieConsentId => {
      try {
        const res = await cookieConsentService().find(cookieConsentId);
        res.consentAt = new Date(res.consentAt);
        res.withdrawnAt = new Date(res.withdrawnAt);
        cookieConsent.value = res;
      } catch (error) {
        alertService.showHttpError(error.response);
      }
    };

    if (route.params?.cookieConsentId) {
      retrieveCookieConsent(route.params.cookieConsentId);
    }

    const { t: t$ } = useI18n();
    const validations = useValidation();
    const validationRules = {
      visitorKey: {
        required: validations.required(t$('entity.validation.required').toString()),
        maxLength: validations.maxLength(t$('entity.validation.maxlength', { max: 128 }).toString(), 128),
      },
      policyVersion: {
        required: validations.required(t$('entity.validation.required').toString()),
        maxLength: validations.maxLength(t$('entity.validation.maxlength', { max: 30 }).toString(), 30),
      },
      analytics: {
        required: validations.required(t$('entity.validation.required').toString()),
      },
      action: {
        required: validations.required(t$('entity.validation.required').toString()),
      },
      consentAt: {
        required: validations.required(t$('entity.validation.required').toString()),
      },
      withdrawnAt: {},
    };
    const v$ = useVuelidate(validationRules, cookieConsent as any);
    v$.value.$validate();

    return {
      cookieConsentService,
      alertService,
      cookieConsent,
      previousState,
      cookieConsentActionValues,
      isSaving,
      currentLanguage,
      v$,
      ...useDateFormat({ entityRef: cookieConsent }),
      t$,
    };
  },
  created(): void {},
  methods: {
    save(): void {
      this.isSaving = true;
      if (this.cookieConsent.id) {
        this.cookieConsentService()
          .update(this.cookieConsent)
          .then(param => {
            this.isSaving = false;
            this.previousState();
            this.alertService.showInfo(this.t$('blogDevalgasApp.cookieConsent.updated', { param: param.id }));
          })
          .catch(error => {
            this.isSaving = false;
            this.alertService.showHttpError(error.response);
          });
      } else {
        this.cookieConsentService()
          .create(this.cookieConsent)
          .then(param => {
            this.isSaving = false;
            this.previousState();
            this.alertService.showSuccess(this.t$('blogDevalgasApp.cookieConsent.created', { param: param.id }).toString());
          })
          .catch(error => {
            this.isSaving = false;
            this.alertService.showHttpError(error.response);
          });
      }
    },
  },
});
