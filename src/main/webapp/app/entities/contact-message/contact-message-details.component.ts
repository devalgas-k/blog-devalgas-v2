import { type Ref, defineComponent, inject, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRoute, useRouter } from 'vue-router';

import { useAlertService } from '@/shared/alert/alert.service';
import { useDateFormat } from '@/shared/composables';
import useDataUtils from '@/shared/data/data-utils.service';
import { type IContactMessage } from '@/shared/model/contact-message.model';

import ContactMessageService from './contact-message.service';

export default defineComponent({
  name: 'ContactMessageDetails',
  setup() {
    const dateFormat = useDateFormat();
    const contactMessageService = inject('contactMessageService', () => new ContactMessageService());
    const alertService = inject('alertService', () => useAlertService(), true);

    const dataUtils = useDataUtils();

    const route = useRoute();
    const router = useRouter();

    const previousState = () => router.go(-1);
    const contactMessage: Ref<IContactMessage> = ref({});

    const retrieveContactMessage = async contactMessageId => {
      try {
        const res = await contactMessageService().find(contactMessageId);
        contactMessage.value = res;
      } catch (error) {
        alertService.showHttpError(error.response);
      }
    };

    if (route.params?.contactMessageId) {
      retrieveContactMessage(route.params.contactMessageId);
    }

    return {
      ...dateFormat,
      contactMessage,

      ...dataUtils,

      previousState,
      t$: useI18n().t,
    };
  },
});
