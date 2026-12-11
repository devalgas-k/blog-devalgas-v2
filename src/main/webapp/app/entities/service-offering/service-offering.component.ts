import { type Ref, defineComponent, inject, onMounted, ref } from 'vue';
import { useI18n } from 'vue-i18n';

import { useAlertService } from '@/shared/alert/alert.service';
import useDataUtils from '@/shared/data/data-utils.service';
import { type IServiceOffering } from '@/shared/model/service-offering.model';

import ServiceOfferingService from './service-offering.service';

export default defineComponent({
  name: 'ServiceOffering',
  setup() {
    const { t: t$ } = useI18n();
    const dataUtils = useDataUtils();
    const serviceOfferingService = inject('serviceOfferingService', () => new ServiceOfferingService());
    const alertService = inject('alertService', () => useAlertService(), true);

    const serviceOfferings: Ref<IServiceOffering[]> = ref([]);

    const isFetching = ref(false);

    const clear = () => {};

    const retrieveServiceOfferings = async () => {
      isFetching.value = true;
      try {
        const res = await serviceOfferingService().retrieve();
        serviceOfferings.value = res.data;
      } catch (err) {
        alertService.showHttpError(err.response);
      } finally {
        isFetching.value = false;
      }
    };

    const handleSyncList = () => {
      retrieveServiceOfferings();
    };

    onMounted(async () => {
      await retrieveServiceOfferings();
    });

    const removeId: Ref<number> = ref(null);
    const removeEntity = ref<any>(null);
    const prepareRemove = (instance: IServiceOffering) => {
      removeId.value = instance.id;
      removeEntity.value.show();
    };
    const closeDialog = () => {
      removeEntity.value.hide();
    };
    const removeServiceOffering = async () => {
      try {
        await serviceOfferingService().delete(removeId.value);
        const message = t$('blogDevalgasApp.serviceOffering.deleted', { param: removeId.value }).toString();
        alertService.showInfo(message, { variant: 'danger' });
        removeId.value = null;
        retrieveServiceOfferings();
        closeDialog();
      } catch (error) {
        alertService.showHttpError(error.response);
      }
    };

    return {
      serviceOfferings,
      handleSyncList,
      isFetching,
      retrieveServiceOfferings,
      clear,
      removeId,
      removeEntity,
      prepareRemove,
      closeDialog,
      removeServiceOffering,
      t$,
      ...dataUtils,
    };
  },
});
