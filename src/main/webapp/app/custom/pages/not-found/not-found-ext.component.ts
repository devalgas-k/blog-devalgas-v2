import { defineComponent } from 'vue';
import { useI18n } from 'vue-i18n';

import DvButton from '@/custom/components/base/dv-button.vue';
import MetricGuidesExt from '@/custom/components/construction/metric-guides-ext.vue';
import { usePageMeta } from '@/custom/composables/use-page-meta';

/** 404 page (CTD 1 F.9). */
export default defineComponent({
  name: 'NotFoundExt',
  components: { DvButton, MetricGuidesExt },
  setup() {
    const { t } = useI18n();
    usePageMeta(() => ({ title: t('custom.notFound.title') }));
    return { t$: t };
  },
});
