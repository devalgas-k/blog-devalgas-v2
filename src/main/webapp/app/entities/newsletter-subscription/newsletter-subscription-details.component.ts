import { type Ref, defineComponent, inject, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRoute, useRouter } from 'vue-router';

import { useAlertService } from '@/shared/alert/alert.service';
import { useDateFormat } from '@/shared/composables';
import { type INewsletterSubscription } from '@/shared/model/newsletter-subscription.model';

import NewsletterSubscriptionService from './newsletter-subscription.service';

export default defineComponent({
  name: 'NewsletterSubscriptionDetails',
  setup() {
    const dateFormat = useDateFormat();
    const newsletterSubscriptionService = inject('newsletterSubscriptionService', () => new NewsletterSubscriptionService());
    const alertService = inject('alertService', () => useAlertService(), true);

    const route = useRoute();
    const router = useRouter();

    const previousState = () => router.go(-1);
    const newsletterSubscription: Ref<INewsletterSubscription> = ref({});

    const retrieveNewsletterSubscription = async newsletterSubscriptionId => {
      try {
        const res = await newsletterSubscriptionService().find(newsletterSubscriptionId);
        newsletterSubscription.value = res;
      } catch (error) {
        alertService.showHttpError(error.response);
      }
    };

    if (route.params?.newsletterSubscriptionId) {
      retrieveNewsletterSubscription(route.params.newsletterSubscriptionId);
    }

    return {
      ...dateFormat,
      newsletterSubscription,

      previousState,
      t$: useI18n().t,
    };
  },
});
