import { computed, defineComponent, onMounted, ref, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRouter } from 'vue-router';

import axios from 'axios';

import DvButton from '@/custom/components/base/dv-button.vue';
import DvChip from '@/custom/components/base/dv-chip.vue';
import DvSkeleton from '@/custom/components/base/dv-skeleton.vue';
import DvStateMessage from '@/custom/components/base/dv-state-message.vue';
import ArticleBody from '@/custom/components/blog/article-body.vue';
import { useArticleMeta } from '@/custom/components/blog/article-meta';
import NewsletterFormExt from '@/custom/components/newsletter/newsletter-form-ext.vue';
import { useAsyncState } from '@/custom/composables/use-async-state';
import { mediaUrl } from '@/custom/composables/media-url';
import { usePageMeta } from '@/custom/composables/use-page-meta';
import PublicContentExtService from '@/custom/services/public-content-ext.service';

/** Article page (CTD 1 F.5). An unknown slug goes to the 404 page. */
export default defineComponent({
  name: 'ArticleExt',
  components: { ArticleBody, DvButton, DvChip, DvSkeleton, DvStateMessage, NewsletterFormExt },
  props: {
    slug: { type: String, required: true },
  },
  setup(props) {
    const { t } = useI18n();
    const router = useRouter();
    const service = new PublicContentExtService();
    const state = useAsyncState(() => service.article(props.slug));
    const article = computed(() => state.data.value);
    const coverFailed = ref(false);

    usePageMeta(() => ({
      title: article.value ? (article.value.seoTitle ?? article.value.title) : null,
      description: article.value ? (article.value.seoDescription ?? article.value.excerpt) : null,
    }));

    watch(state.error, error => {
      if (axios.isAxiosError(error) && error.response?.status === 404) void router.replace({ name: 'NotFound' });
    });
    watch(
      () => props.slug,
      () => state.reload(),
    );
    onMounted(() => state.reload());

    const showUpdated = computed(
      () => !!article.value?.updatedAt && article.value.updatedAt.slice(0, 10) !== article.value.publishedAt?.slice(0, 10),
    );

    return {
      t$: t,
      ...useArticleMeta(),
      article,
      coverFailed,
      cover: computed(() => (coverFailed.value ? null : mediaUrl(article.value?.coverPath))),
      showUpdated,
      loading: state.showSkeleton,
      error: computed(() =>
        axios.isAxiosError(state.error.value) && state.error.value.response?.status === 404 ? null : state.error.value,
      ),
      reload: state.reload,
    };
  },
});
