import { type PropType, defineComponent } from 'vue';

import { type IPublicArticleSummary } from '@/custom/model/public.model';

import ArticleRow from './article-row.vue';

/** Ruled list of articles (CTD 1 F.4). */
export default defineComponent({
  name: 'ArticleIndex',
  components: { ArticleRow },
  props: {
    articles: { type: Array as PropType<IPublicArticleSummary[]>, required: true },
  },
});
