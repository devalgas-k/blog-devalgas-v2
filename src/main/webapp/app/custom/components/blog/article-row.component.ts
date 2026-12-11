import { type PropType, computed, defineComponent } from 'vue';

import DvChip from '@/custom/components/base/dv-chip.vue';
import { hideOnError, mediaUrl } from '@/custom/composables/media-url';
import { type IPublicArticleSummary } from '@/custom/model/public.model';

import { useArticleMeta } from './article-meta';

/** One line of the blog index (CTD 1 F.4). */
export default defineComponent({
  name: 'ArticleRow',
  components: { DvChip },
  props: {
    article: { type: Object as PropType<IPublicArticleSummary>, required: true },
  },
  setup(props) {
    return { ...useArticleMeta(), hideOnError, cover: computed(() => mediaUrl(props.article.coverPath)) };
  },
});
