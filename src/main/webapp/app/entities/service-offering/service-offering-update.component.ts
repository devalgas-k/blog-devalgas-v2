import { type Ref, computed, defineComponent, inject, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRoute, useRouter } from 'vue-router';

import { useVuelidate } from '@vuelidate/core';

import { useAlertService } from '@/shared/alert/alert.service';
import { useValidation } from '@/shared/composables';
import useDataUtils from '@/shared/data/data-utils.service';
import { ServiceType } from '@/shared/model/enumerations/service-type.model';
import { type IServiceOffering, ServiceOffering } from '@/shared/model/service-offering.model';

import ServiceOfferingService from './service-offering.service';

export default defineComponent({
  name: 'ServiceOfferingUpdate',
  setup() {
    const serviceOfferingService = inject('serviceOfferingService', () => new ServiceOfferingService());
    const alertService = inject('alertService', () => useAlertService(), true);

    const serviceOffering: Ref<IServiceOffering> = ref(new ServiceOffering());
    const serviceTypeValues: Ref<string[]> = ref(Object.keys(ServiceType));
    const isSaving = ref(false);
    const currentLanguage = inject('currentLanguage', () => computed(() => navigator.language ?? 'fr'), true);

    const route = useRoute();
    const router = useRouter();

    const previousState = () => router.go(-1);

    const retrieveServiceOffering = async serviceOfferingId => {
      try {
        const res = await serviceOfferingService().find(serviceOfferingId);
        serviceOffering.value = res;
      } catch (error) {
        alertService.showHttpError(error.response);
      }
    };

    if (route.params?.serviceOfferingId) {
      retrieveServiceOffering(route.params.serviceOfferingId);
    }

    const dataUtils = useDataUtils();

    const { t: t$ } = useI18n();
    const validations = useValidation();
    const validationRules = {
      title: {
        required: validations.required(t$('entity.validation.required').toString()),
        maxLength: validations.maxLength(t$('entity.validation.maxlength', { max: 150 }).toString(), 150),
      },
      slug: {
        required: validations.required(t$('entity.validation.required').toString()),
        maxLength: validations.maxLength(t$('entity.validation.maxlength', { max: 180 }).toString(), 180),
      },
      type: {
        required: validations.required(t$('entity.validation.required').toString()),
      },
      description: {
        required: validations.required(t$('entity.validation.required').toString()),
      },
      priceFrom: {
        min: validations.minValue(t$('entity.validation.min', { min: 0 }).toString(), 0),
      },
      currency: {},
      priceLabel: {
        maxLength: validations.maxLength(t$('entity.validation.maxlength', { max: 150 }).toString(), 150),
      },
      displayOrder: {
        integer: validations.integer(t$('entity.validation.number').toString()),
        min: validations.minValue(t$('entity.validation.min', { min: 0 }).toString(), 0),
      },
      active: {
        required: validations.required(t$('entity.validation.required').toString()),
      },
    };
    const v$ = useVuelidate(validationRules, serviceOffering as any);
    v$.value.$validate();

    return {
      serviceOfferingService,
      alertService,
      serviceOffering,
      previousState,
      serviceTypeValues,
      isSaving,
      currentLanguage,
      ...dataUtils,
      v$,
      t$,
    };
  },
  created(): void {},
  methods: {
    save(): void {
      this.isSaving = true;
      if (this.serviceOffering.id) {
        this.serviceOfferingService()
          .update(this.serviceOffering)
          .then(param => {
            this.isSaving = false;
            this.previousState();
            this.alertService.showInfo(this.t$('blogDevalgasApp.serviceOffering.updated', { param: param.id }));
          })
          .catch(error => {
            this.isSaving = false;
            this.alertService.showHttpError(error.response);
          });
      } else {
        this.serviceOfferingService()
          .create(this.serviceOffering)
          .then(param => {
            this.isSaving = false;
            this.previousState();
            this.alertService.showSuccess(this.t$('blogDevalgasApp.serviceOffering.created', { param: param.id }).toString());
          })
          .catch(error => {
            this.isSaving = false;
            this.alertService.showHttpError(error.response);
          });
      }
    },
  },
});
