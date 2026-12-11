import { type PropType, computed, defineComponent, ref } from 'vue';

import { mediaUrl } from '@/custom/composables/media-url';
import { type IPublicArticleSummary } from '@/custom/model/public.model';

import { useArticleMeta } from './article-meta';

/** Latest article set large on the first page of the blog (CTD 1 F.4). */
export default defineComponent({
  name: 'ArticleFeature',
  props: {
    article: { type: Object as PropType<IPublicArticleSummary>, required: true },
  },
  setup(props) {
    const failed = ref(false);
    return { ...useArticleMeta(), failed, cover: computed(() => (failed.value ? null : mediaUrl(props.article.coverPath))) };
  },
});
