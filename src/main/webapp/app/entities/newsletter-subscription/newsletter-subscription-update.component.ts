import { type Ref, computed, defineComponent, inject, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRoute, useRouter } from 'vue-router';

import { useVuelidate } from '@vuelidate/core';

import { useAlertService } from '@/shared/alert/alert.service';
import { useDateFormat, useValidation } from '@/shared/composables';
import { NewsletterStatus } from '@/shared/model/enumerations/newsletter-status.model';
import { type INewsletterSubscription, NewsletterSubscription } from '@/shared/model/newsletter-subscription.model';

import NewsletterSubscriptionService from './newsletter-subscription.service';

export default defineComponent({
  name: 'NewsletterSubscriptionUpdate',
  setup() {
    const newsletterSubscriptionService = inject('newsletterSubscriptionService', () => new NewsletterSubscriptionService());
    const alertService = inject('alertService', () => useAlertService(), true);

    const newsletterSubscription: Ref<INewsletterSubscription> = ref(new NewsletterSubscription());
    const newsletterStatusValues: Ref<string[]> = ref(Object.keys(NewsletterStatus));
    const isSaving = ref(false);
    const currentLanguage = inject('currentLanguage', () => computed(() => navigator.language ?? 'fr'), true);

    const route = useRoute();
    const router = useRouter();

    const previousState = () => router.go(-1);

    const retrieveNewsletterSubscription = async newsletterSubscriptionId => {
      try {
        const res = await newsletterSubscriptionService().find(newsletterSubscriptionId);
        res.consentAt = new Date(res.consentAt);
        res.createdAt = new Date(res.createdAt);
        res.confirmedAt = new Date(res.confirmedAt);
        res.unsubscribedAt = new Date(res.unsubscribedAt);
        newsletterSubscription.value = res;
      } catch (error) {
        alertService.showHttpError(error.response);
      }
    };

    if (route.params?.newsletterSubscriptionId) {
      retrieveNewsletterSubscription(route.params.newsletterSubscriptionId);
    }

    const { t: t$ } = useI18n();
    const validations = useValidation();
    const validationRules = {
      email: {
        required: validations.required(t$('entity.validation.required').toString()),
        maxLength: validations.maxLength(t$('entity.validation.maxlength', { max: 254 }).toString(), 254),
      },
      consent: {
        required: validations.required(t$('entity.validation.required').toString()),
      },
      consentAt: {
        required: validations.required(t$('entity.validation.required').toString()),
      },
      status: {
        required: validations.required(t$('entity.validation.required').toString()),
      },
      confirmationToken: {
        required: validations.required(t$('entity.validation.required').toString()),
      },
      unsubscribeToken: {
        required: validations.required(t$('entity.validation.required').toString()),
      },
      createdAt: {
        required: validations.required(t$('entity.validation.required').toString()),
      },
      confirmedAt: {},
      unsubscribedAt: {},
    };
    const v$ = useVuelidate(validationRules, newsletterSubscription as any);
    v$.value.$validate();

    return {
      newsletterSubscriptionService,
      alertService,
      newsletterSubscription,
      previousState,
      newsletterStatusValues,
      isSaving,
      currentLanguage,
      v$,
      ...useDateFormat({ entityRef: newsletterSubscription }),
      t$,
    };
  },
  created(): void {},
  methods: {
    save(): void {
      this.isSaving = true;
      if (this.newsletterSubscription.id) {
        this.newsletterSubscriptionService()
          .update(this.newsletterSubscription)
          .then(param => {
            this.isSaving = false;
            this.previousState();
            this.alertService.showInfo(this.t$('blogDevalgasApp.newsletterSubscription.updated', { param: param.id }));
          })
          .catch(error => {
            this.isSaving = false;
            this.alertService.showHttpError(error.response);
          });
      } else {
        this.newsletterSubscriptionService()
          .create(this.newsletterSubscription)
          .then(param => {
            this.isSaving = false;
            this.previousState();
            this.alertService.showSuccess(this.t$('blogDevalgasApp.newsletterSubscription.created', { param: param.id }).toString());
          })
          .catch(error => {
            this.isSaving = false;
            this.alertService.showHttpError(error.response);
          });
      }
    },
  },
});
