import { computed, defineComponent } from 'vue';
import { useI18n } from 'vue-i18n';

/** Window of at most `size` page numbers around the current one (0-based pages). */
export const pageWindow = (page: number, totalPages: number, size = 5): number[] => {
  if (totalPages <= 0) return [];
  const count = Math.min(size, totalPages);
  const start = Math.min(Math.max(0, page - Math.floor(count / 2)), totalPages - count);
  return Array.from({ length: count }, (_, i) => start + i);
};

/** Blog pagination (CTD 1 F.4). Pages are 0-based like the API; labels are 1-based. */
export default defineComponent({
  name: 'PaginationExt',
  props: {
    page: { type: Number, required: true },
    totalPages: { type: Number, required: true },
  },
  emits: ['change'],
  setup(props) {
    const pages = computed(() => pageWindow(props.page, props.totalPages));
    return { t$: useI18n().t, pages };
  },
});
