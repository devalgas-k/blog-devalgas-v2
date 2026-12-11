import { type Ref, defineComponent, inject, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRoute, useRouter } from 'vue-router';

import { useAlertService } from '@/shared/alert/alert.service';
import useDataUtils from '@/shared/data/data-utils.service';
import { type IServiceOffering } from '@/shared/model/service-offering.model';

import ServiceOfferingService from './service-offering.service';

export default defineComponent({
  name: 'ServiceOfferingDetails',
  setup() {
    const serviceOfferingService = inject('serviceOfferingService', () => new ServiceOfferingService());
    const alertService = inject('alertService', () => useAlertService(), true);

    const dataUtils = useDataUtils();

    const route = useRoute();
    const router = useRouter();

    const previousState = () => router.go(-1);
    const serviceOffering: Ref<IServiceOffering> = ref({});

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

    return {
      serviceOffering,

      ...dataUtils,

      previousState,
      t$: useI18n().t,
    };
  },
});
