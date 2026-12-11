import { type Ref, defineComponent, inject } from 'vue';
import { useI18n } from 'vue-i18n';

export const PUBLIC_LANGUAGES = ['fr', 'en'] as const;

/** FR / EN switch (CTR 1, C.1). `<html lang>` is set by the generated TranslationService. */
export default defineComponent({
  name: 'LanguageSwitchExt',
  setup() {
    const { t, locale } = useI18n();
    const changeLanguage = inject<(lang: string) => Promise<void>>('changeLanguage', async () => {});
    const current = inject<Ref<string>>('currentLanguage', locale);
    return { t$: t, languages: PUBLIC_LANGUAGES, current, changeLanguage };
  },
});
