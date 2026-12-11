import { type PropType, computed, defineComponent, ref } from 'vue';
import { useI18n } from 'vue-i18n';

import DvButton from '@/custom/components/base/dv-button.vue';
import { mediaUrl } from '@/custom/composables/media-url';
import { type IPublicProject } from '@/custom/model/public.model';

/** Opened project: cover, sanitized story, links (CTD 1 F.2.4). */
export default defineComponent({
  name: 'ProjectCase',
  components: { DvButton },
  props: {
    project: { type: Object as PropType<IPublicProject>, required: true },
  },
  setup(props) {
    const failed = ref(false);
    const cover = computed(() => (failed.value ? null : mediaUrl(props.project.coverPath)));
    return { t$: useI18n().t, cover, failed };
  },
});
