import { computed, defineComponent, onMounted, ref } from 'vue';
import { useI18n } from 'vue-i18n';

import DvSkeleton from '@/custom/components/base/dv-skeleton.vue';
import TechSpecimenGrid from '@/custom/components/home/tech-specimen-grid.vue';
import { useAsyncState } from '@/custom/composables/use-async-state';
import { useReveal } from '@/custom/composables/use-reveal';
import { type IPublicTechnology } from '@/custom/model/public.model';
import PublicContentExtService from '@/custom/services/public-content-ext.service';
import { asMessageList } from '@/custom/composables/message-list';

/** Skills (CTD 1 F.2.2). Falls back to the i18n list while the back-office has no technology. */
export default defineComponent({
  name: 'SkillsSectionExt',
  components: { DvSkeleton, TechSpecimenGrid },
  setup() {
    const { t, tm, rt } = useI18n();
    const service = new PublicContentExtService();
    const state = useAsyncState(() => service.technologies());
    const body = ref<HTMLElement | null>(null);
    useReveal(body);

    const fallback = computed<IPublicTechnology[]>(() =>
      asMessageList<{ name: unknown; category: unknown }>(tm('custom.home.skills.fallback')).map((item, index) => ({
        id: -index - 1,
        name: rt(item.name as never),
        category: rt(item.category as never) as IPublicTechnology['category'],
      })),
    );
    const technologies = computed(() => (state.data.value?.length ? state.data.value : fallback.value));

    onMounted(() => state.reload());

    return { t$: t, technologies, body, loading: state.showSkeleton };
  },
});
