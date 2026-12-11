import { type Ref, defineComponent, inject, onMounted, ref } from 'vue';
import { useI18n } from 'vue-i18n';

import { useAlertService } from '@/shared/alert/alert.service';
import useDataUtils from '@/shared/data/data-utils.service';
import { type IExpertise } from '@/shared/model/expertise.model';

import ExpertiseService from './expertise.service';

export default defineComponent({
  name: 'Expertise',
  setup() {
    const { t: t$ } = useI18n();
    const dataUtils = useDataUtils();
    const expertiseService = inject('expertiseService', () => new ExpertiseService());
    const alertService = inject('alertService', () => useAlertService(), true);

    const expertises: Ref<IExpertise[]> = ref([]);

    const isFetching = ref(false);

    const clear = () => {};

    const retrieveExpertises = async () => {
      isFetching.value = true;
      try {
        const res = await expertiseService().retrieve();
        expertises.value = res.data;
      } catch (err) {
        alertService.showHttpError(err.response);
      } finally {
        isFetching.value = false;
      }
    };

    const handleSyncList = () => {
      retrieveExpertises();
    };

    onMounted(async () => {
      await retrieveExpertises();
    });

    const removeId: Ref<number> = ref(null);
    const removeEntity = ref<any>(null);
    const prepareRemove = (instance: IExpertise) => {
      removeId.value = instance.id;
      removeEntity.value.show();
    };
    const closeDialog = () => {
      removeEntity.value.hide();
    };
    const removeExpertise = async () => {
      try {
        await expertiseService().delete(removeId.value);
        const message = t$('blogDevalgasApp.expertise.deleted', { param: removeId.value }).toString();
        alertService.showInfo(message, { variant: 'danger' });
        removeId.value = null;
        retrieveExpertises();
        closeDialog();
      } catch (error) {
        alertService.showHttpError(error.response);
      }
    };

    return {
      expertises,
      handleSyncList,
      isFetching,
      retrieveExpertises,
      clear,
      removeId,
      removeEntity,
      prepareRemove,
      closeDialog,
      removeExpertise,
      t$,
      ...dataUtils,
    };
  },
});
