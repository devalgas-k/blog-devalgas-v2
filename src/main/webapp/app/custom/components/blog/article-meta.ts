import { useI18n } from 'vue-i18n';

import { formatDate } from '@/custom/composables/format';

/** Date and reading time labels shared by the article components. */
export function useArticleMeta() {
  const { t, locale } = useI18n();
  return {
    date: (value: string | null | undefined) => formatDate(value, locale.value),
    reading: (minutes: number | null | undefined) => (minutes ? t('custom.blog.readingTime', { count: minutes }) : ''),
  };
}
