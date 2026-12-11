import { computed, defineComponent, onMounted } from 'vue';
import { useI18n } from 'vue-i18n';

import DvSkeleton from '@/custom/components/base/dv-skeleton.vue';
import DvStateMessage from '@/custom/components/base/dv-state-message.vue';
import ProjectIndex from '@/custom/components/home/project-index.vue';
import { useAsyncState } from '@/custom/composables/use-async-state';
import PublicContentExtService from '@/custom/services/public-content-ext.service';

/** Projects (CTD 1 F.2.4). No invented project: an empty list shows an honest empty state. */
export default defineComponent({
  name: 'ProjectsSectionExt',
  components: { DvSkeleton, DvStateMessage, ProjectIndex },
  setup() {
    const service = new PublicContentExtService();
    const state = useAsyncState(() => service.projects());
    onMounted(() => state.reload());
    return {
      t$: useI18n().t,
      projects: computed(() => state.data.value ?? []),
      loaded: computed(() => state.data.value !== null),
      loading: state.showSkeleton,
      error: state.error,
      reload: state.reload,
    };
  },
});
