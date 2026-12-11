import { defineComponent, onMounted, ref } from 'vue';
import { useI18n } from 'vue-i18n';

import DvButton from '@/custom/components/base/dv-button.vue';
import MetricGuidesExt from '@/custom/components/construction/metric-guides-ext.vue';

/** Hero of the home page (CTD 1 F.2.1). */
export default defineComponent({
  name: 'AboutSectionExt',
  components: { DvButton, MetricGuidesExt },
  setup() {
    const { t } = useI18n();
    const simplified = ref(false);

    onMounted(() => {
      simplified.value = !window.matchMedia?.('(min-width: 992px)').matches;
    });

    return { t$: t, simplified };
  },
});
