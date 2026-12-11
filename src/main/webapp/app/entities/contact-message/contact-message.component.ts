import { type Ref, defineComponent, inject, onMounted, ref } from 'vue';
import { useI18n } from 'vue-i18n';

import { useAlertService } from '@/shared/alert/alert.service';
import { useDateFormat } from '@/shared/composables';
import useDataUtils from '@/shared/data/data-utils.service';
import { type IContactMessage } from '@/shared/model/contact-message.model';

import ContactMessageService from './contact-message.service';

export default defineComponent({
  name: 'ContactMessage',
  setup() {
    const { t: t$ } = useI18n();
    const dateFormat = useDateFormat();
    const dataUtils = useDataUtils();
    const contactMessageService = inject('contactMessageService', () => new ContactMessageService());
    const alertService = inject('alertService', () => useAlertService(), true);

    const contactMessages: Ref<IContactMessage[]> = ref([]);

    const isFetching = ref(false);

    const clear = () => {};

    const retrieveContactMessages = async () => {
      isFetching.value = true;
      try {
        const res = await contactMessageService().retrieve();
        contactMessages.value = res.data;
      } catch (err) {
        alertService.showHttpError(err.response);
      } finally {
        isFetching.value = false;
      }
    };

    const handleSyncList = () => {
      retrieveContactMessages();
    };

    onMounted(async () => {
      await retrieveContactMessages();
    });

    const removeId: Ref<number> = ref(null);
    const removeEntity = ref<any>(null);
    const prepareRemove = (instance: IContactMessage) => {
      removeId.value = instance.id;
      removeEntity.value.show();
    };
    const closeDialog = () => {
      removeEntity.value.hide();
    };
    const removeContactMessage = async () => {
      try {
        await contactMessageService().delete(removeId.value);
        const message = t$('blogDevalgasApp.contactMessage.deleted', { param: removeId.value }).toString();
        alertService.showInfo(message, { variant: 'danger' });
        removeId.value = null;
        retrieveContactMessages();
        closeDialog();
      } catch (error) {
        alertService.showHttpError(error.response);
      }
    };

    return {
      contactMessages,
      handleSyncList,
      isFetching,
      retrieveContactMessages,
      clear,
      ...dateFormat,
      removeId,
      removeEntity,
      prepareRemove,
      closeDialog,
      removeContactMessage,
      t$,
      ...dataUtils,
    };
  },
});
