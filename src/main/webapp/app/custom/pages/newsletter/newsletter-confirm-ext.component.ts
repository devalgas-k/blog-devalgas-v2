import { defineComponent, onMounted, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRoute } from 'vue-router';

import axios from 'axios';

import DvButton from '@/custom/components/base/dv-button.vue';
import DvStateMessage from '@/custom/components/base/dv-state-message.vue';
import { usePageMeta } from '@/custom/composables/use-page-meta';
import NewsletterExtService from '@/custom/services/newsletter-ext.service';

export type ConfirmStatus = 'loading' | 'success' | 'invalid' | 'error';

export const tokenFrom = (value: unknown): string | null => (typeof value === 'string' && value.trim() ? value.trim() : null);

export const statusFromError = (error: unknown): 'invalid' | 'error' =>
  axios.isAxiosError(error) && error.response && [400, 404].includes(error.response.status) ? 'invalid' : 'error';

/** Double opt-in confirmation (CTD 1 F.6). */
export default defineComponent({
  name: 'NewsletterConfirmExt',
  components: { DvButton, DvStateMessage },
  setup() {
    const { t } = useI18n();
    const route = useRoute();
    const service = new NewsletterExtService();
    const status = ref<ConfirmStatus>('loading');
    usePageMeta(() => ({ title: t('custom.newsletter.confirm.title') }));

    const run = async () => {
      const token = tokenFrom(route.query.token);
      if (!token) {
        status.value = 'invalid';
        return;
      }
      status.value = 'loading';
      try {
        await service.confirm(token);
        status.value = 'success';
      } catch (error) {
        status.value = statusFromError(error);
      }
    };

    onMounted(run);
    return { t$: t, status, run };
  },
});
