import { computed, defineComponent, onMounted, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import { type LocationQuery, useRoute, useRouter } from 'vue-router';

import DvSkeleton from '@/custom/components/base/dv-skeleton.vue';
import DvStateMessage from '@/custom/components/base/dv-state-message.vue';
import ArticleFeature from '@/custom/components/blog/article-feature.vue';
import ArticleIndex from '@/custom/components/blog/article-index.vue';
import CategoryFilter from '@/custom/components/blog/category-filter.vue';
import PaginationExt from '@/custom/components/blog/pagination-ext.vue';
import SearchField from '@/custom/components/blog/search-field.vue';
import NewsletterFormExt from '@/custom/components/newsletter/newsletter-form-ext.vue';
import { useAsyncState } from '@/custom/composables/use-async-state';
import { usePageMeta } from '@/custom/composables/use-page-meta';
import { type IPublicCategory } from '@/custom/model/public.model';
import PublicContentExtService from '@/custom/services/public-content-ext.service';

export const BLOG_PAGE_SIZE = 10;

export interface BlogQuery {
  q: string;
  category: string | null;
  page: number;
}

const single = (value: LocationQuery[string]): string => (Array.isArray(value) ? (value[0] ?? '') : (value ?? '')) as string;

/** Reads the blog state from the URL (`page` is 1-based in the URL, 0-based for the API). */
export const readBlogQuery = (query: LocationQuery): BlogQuery => {
  const page = Number.parseInt(single(query.page), 10);
  return { q: single(query.q).trim(), category: single(query.category) || null, page: Number.isFinite(page) && page > 1 ? page - 1 : 0 };
};

export const toLocationQuery = ({ q, category, page }: BlogQuery): Record<string, string> => {
  const query: Record<string, string> = {};
  if (q) query.q = q;
  if (category) query.category = category;
  if (page > 0) query.page = String(page + 1);
  return query;
};

/** Blog index (CTD 1 F.4). The state lives in the URL. */
export default defineComponent({
  name: 'BlogExt',
  components: { ArticleFeature, ArticleIndex, CategoryFilter, DvSkeleton, DvStateMessage, NewsletterFormExt, PaginationExt, SearchField },
  setup() {
    const { t } = useI18n();
    const route = useRoute();
    const router = useRouter();
    const service = new PublicContentExtService();
    const query = computed(() => readBlogQuery(route.query));
    const articles = useAsyncState(() => service.articles({ ...query.value, size: BLOG_PAGE_SIZE }));
    const categories = useAsyncState<IPublicCategory[]>(() => service.categories());

    usePageMeta(() => ({ title: t('custom.blog.title'), description: t('custom.blog.lead') }));

    const filtered = computed(() => !!query.value.q || !!query.value.category);
    const pageData = computed(() => articles.data.value);
    const showFeature = computed(() => !filtered.value && query.value.page === 0 && (pageData.value?.content.length ?? 0) > 0);
    const feature = computed(() => (showFeature.value ? pageData.value!.content[0] : null));
    const list = computed(() => (showFeature.value ? pageData.value!.content.slice(1) : (pageData.value?.content ?? [])));

    const update = (patch: Partial<BlogQuery>) => {
      const next = { ...query.value, page: 0, ...patch };
      void router.replace({ name: 'BlogExt', query: toLocationQuery(next) });
    };

    const changePage = (page: number) => {
      update({ page });
      document.getElementById('blog-list')?.scrollIntoView({ block: 'start' });
    };

    watch(
      () => route.query,
      () => {
        if (route.name === 'BlogExt') void articles.reload();
      },
    );

    onMounted(() => {
      void articles.reload();
      void categories.reload();
    });

    return {
      t$: t,
      query,
      filtered,
      feature,
      list,
      pageData,
      loading: articles.showSkeleton,
      error: articles.error,
      reload: articles.reload,
      categories: computed(() => categories.data.value ?? []),
      setSearch: (q: string) => update({ q }),
      setCategory: (category: string | null) => update({ category }),
      clearFilters: () => update({ q: '', category: null }),
      changePage,
    };
  },
});
