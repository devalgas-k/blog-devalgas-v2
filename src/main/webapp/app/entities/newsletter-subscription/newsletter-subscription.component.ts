import { type Ref, defineComponent, inject, onMounted, ref } from 'vue';
import { useI18n } from 'vue-i18n';

import { useAlertService } from '@/shared/alert/alert.service';
import { useDateFormat } from '@/shared/composables';
import { type INewsletterSubscription } from '@/shared/model/newsletter-subscription.model';

import NewsletterSubscriptionService from './newsletter-subscription.service';

export default defineComponent({
  name: 'NewsletterSubscription',
  setup() {
    const { t: t$ } = useI18n();
    const dateFormat = useDateFormat();
    const newsletterSubscriptionService = inject('newsletterSubscriptionService', () => new NewsletterSubscriptionService());
    const alertService = inject('alertService', () => useAlertService(), true);

    const newsletterSubscriptions: Ref<INewsletterSubscription[]> = ref([]);

    const isFetching = ref(false);

    const clear = () => {};

    const retrieveNewsletterSubscriptions = async () => {
      isFetching.value = true;
      try {
        const res = await newsletterSubscriptionService().retrieve();
        newsletterSubscriptions.value = res.data;
      } catch (err) {
        alertService.showHttpError(err.response);
      } finally {
        isFetching.value = false;
      }
    };

    const handleSyncList = () => {
      retrieveNewsletterSubscriptions();
    };

    onMounted(async () => {
      await retrieveNewsletterSubscriptions();
    });

    const removeId: Ref<number> = ref(null);
    const removeEntity = ref<any>(null);
    const prepareRemove = (instance: INewsletterSubscription) => {
      removeId.value = instance.id;
      removeEntity.value.show();
    };
    const closeDialog = () => {
      removeEntity.value.hide();
    };
    const removeNewsletterSubscription = async () => {
      try {
        await newsletterSubscriptionService().delete(removeId.value);
        const message = t$('blogDevalgasApp.newsletterSubscription.deleted', { param: removeId.value }).toString();
        alertService.showInfo(message, { variant: 'danger' });
        removeId.value = null;
        retrieveNewsletterSubscriptions();
        closeDialog();
      } catch (error) {
        alertService.showHttpError(error.response);
      }
    };

    return {
      newsletterSubscriptions,
      handleSyncList,
      isFetching,
      retrieveNewsletterSubscriptions,
      clear,
      ...dateFormat,
      removeId,
      removeEntity,
      prepareRemove,
      closeDialog,
      removeNewsletterSubscription,
      t$,
    };
  },
});
