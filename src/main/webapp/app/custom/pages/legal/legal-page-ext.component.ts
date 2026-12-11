import { type PropType, computed, defineComponent } from 'vue';
import { useI18n } from 'vue-i18n';

import DvButton from '@/custom/components/base/dv-button.vue';
import DvStateMessage from '@/custom/components/base/dv-state-message.vue';
import { usePageMeta } from '@/custom/composables/use-page-meta';
import { useCookieConsentExtStore } from '@/custom/store/cookie-consent-ext-store';
import { asMessageList } from '@/custom/composables/message-list';

export type LegalPage = 'legal' | 'privacy' | 'cookies';

interface LegalSection {
  title: string;
  text: string;
}

/** Legal notice, privacy and cookie policy (CTD 1 F.8). Texts come from i18n, rendered as text only. */
export default defineComponent({
  name: 'LegalPageExt',
  components: { DvButton, DvStateMessage },
  props: {
    page: { type: String as PropType<LegalPage>, required: true },
  },
  setup(props) {
    const { t, tm, rt } = useI18n();
    const cookieStore = useCookieConsentExtStore();
    const title = computed(() => t(`custom.legal.${props.page}.title`));
    const sections = computed<LegalSection[]>(() =>
      asMessageList<Record<string, unknown>>(tm(`custom.legal.${props.page}.sections`)).map(section => ({
        title: rt(section.title as never),
        text: rt(section.text as never),
      })),
    );
    usePageMeta(() => ({ title: title.value }));
    return { t$: t, title, sections, openPreferences: () => cookieStore.openPreferences() };
  },
});
