import { computed, defineComponent, onMounted, ref, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRoute } from 'vue-router';

import DvSkeleton from '@/custom/components/base/dv-skeleton.vue';
import ExpertiseIndex from '@/custom/components/home/expertise-index.vue';
import { type ServiceMode } from '@/custom/components/home/service-switcher.component';
import ServiceSwitcher from '@/custom/components/home/service-switcher.vue';
import { useAsyncState } from '@/custom/composables/use-async-state';
import { type IPublicExpertise, type IPublicServiceOffering } from '@/custom/model/public.model';
import PublicContentExtService from '@/custom/services/public-content-ext.service';
import { asMessageList } from '@/custom/composables/message-list';

const MODES: ServiceMode[] = ['regie', 'forfait'];

export const modeFromHash = (hash: string): ServiceMode | null => {
  const value = hash.replace(/^#/, '') as ServiceMode;
  return MODES.includes(value) ? value : null;
};

/** Services: the two ways of working, the fixed-price offers and the fields of work (CTD 1 F.2.3). */
export default defineComponent({
  name: 'ServicesSectionExt',
  components: { DvSkeleton, ExpertiseIndex, ServiceSwitcher },
  setup() {
    const { t, tm, rt } = useI18n();
    const route = useRoute();
    const service = new PublicContentExtService();
    const state = useAsyncState(() => Promise.all([service.serviceOfferings(), service.expertises()]));
    const mode = ref<ServiceMode>(modeFromHash(route.hash) ?? 'regie');

    const fallbackOfferings = computed<IPublicServiceOffering[]>(() =>
      asMessageList<Record<string, unknown>>(tm('custom.home.services.forfait.fallback')).map((item, index) => ({
        id: -index - 1,
        title: rt(item.title as never),
        slug: `fallback-${index}`,
        type: 'FORFAIT',
        description: rt(item.description as never),
        priceFrom: typeof item.priceFrom === 'number' ? item.priceFrom : item.priceFrom ? Number(rt(item.priceFrom as never)) : null,
        currency: 'EUR',
        priceLabel: null,
      })),
    );
    const fallbackExpertises = computed<Pick<IPublicExpertise, 'title' | 'description'>[]>(() =>
      asMessageList<Record<string, unknown>>(tm('custom.home.services.domains.fallback')).map(item => ({
        title: rt(item.title as never),
        description: rt(item.description as never),
      })),
    );

    const offerings = computed(() => {
      const list = state.data.value?.[0] ?? [];
      return list.some(o => o.type === 'FORFAIT') ? list : [...list, ...fallbackOfferings.value];
    });
    const expertises = computed(() => (state.data.value?.[1]?.length ? state.data.value[1] : fallbackExpertises.value));

    const setMode = (value: ServiceMode) => {
      mode.value = value;
      window.history.replaceState(window.history.state, '', `#${value}`);
    };

    watch(
      () => route.hash,
      hash => {
        const value = modeFromHash(hash);
        if (value) {
          mode.value = value;
          document.getElementById('services')?.scrollIntoView({ block: 'start' });
        }
      },
    );

    onMounted(() => {
      void state.reload();
      if (modeFromHash(route.hash)) document.getElementById('services')?.scrollIntoView({ block: 'start' });
    });

    return { t$: t, mode, setMode, offerings, expertises, loading: state.showSkeleton };
  },
});
