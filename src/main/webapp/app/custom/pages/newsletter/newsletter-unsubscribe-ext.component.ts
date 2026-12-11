import { defineComponent, nextTick, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRoute } from 'vue-router';

import DvButton from '@/custom/components/base/dv-button.vue';
import DvStateMessage from '@/custom/components/base/dv-state-message.vue';
import { usePageMeta } from '@/custom/composables/use-page-meta';
import NewsletterExtService from '@/custom/services/newsletter-ext.service';

import { statusFromError, tokenFrom } from './newsletter-confirm-ext.component';

export type UnsubscribeStatus = 'idle' | 'submitting' | 'done' | 'invalid' | 'error';

/** Unsubscribe page (CTD 1 F.6): nothing happens before the visitor confirms. */
export default defineComponent({
  name: 'NewsletterUnsubscribeExt',
  components: { DvButton, DvStateMessage },
  setup() {
    const { t } = useI18n();
    const route = useRoute();
    const service = new NewsletterExtService();
    const token = tokenFrom(route.query.token);
    const status = ref<UnsubscribeStatus>(token ? 'idle' : 'invalid');
    const result = ref<{ focus: () => void } | null>(null);
    usePageMeta(() => ({ title: t('custom.newsletter.unsubscribe.title') }));

    const unsubscribe = async () => {
      if (!token) return;
      status.value = 'submitting';
      try {
        await service.unsubscribe(token);
        status.value = 'done';
      } catch (error) {
        status.value = statusFromError(error);
      }
      await nextTick();
      result.value?.focus();
    };

    return { t$: t, status, result, unsubscribe };
  },
});
