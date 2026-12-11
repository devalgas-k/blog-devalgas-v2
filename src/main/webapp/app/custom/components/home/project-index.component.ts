import { type PropType, defineComponent, onMounted, ref, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRoute } from 'vue-router';

import DvAccordionItem from '@/custom/components/base/dv-accordion-item.vue';
import DvChip from '@/custom/components/base/dv-chip.vue';
import { formatYear } from '@/custom/composables/format';
import { type IPublicProject } from '@/custom/model/public.model';

import ProjectCase from './project-case.vue';

export const PROJECT_ANCHOR_PREFIX = 'projet-';

/** Accordion index of the projects, one open at a time (CTD 1 F.2.4). */
export default defineComponent({
  name: 'ProjectIndex',
  components: { DvAccordionItem, DvChip, ProjectCase },
  props: {
    projects: { type: Array as PropType<IPublicProject[]>, required: true },
  },
  setup(props) {
    const route = useRoute();
    const openSlug = ref<string | null>(null);

    const openFromHash = (hash: string) => {
      if (!hash.startsWith(`#${PROJECT_ANCHOR_PREFIX}`)) return;
      const slug = hash.slice(PROJECT_ANCHOR_PREFIX.length + 1);
      if (props.projects.some(p => p.slug === slug)) openSlug.value = slug;
    };

    const toggle = (slug: string) => {
      openSlug.value = openSlug.value === slug ? null : slug;
    };

    const years = (project: IPublicProject) => {
      const start = formatYear(project.startDate);
      const end = formatYear(project.endDate);
      if (start && end && start !== end) return `${start}–${end}`;
      return start || end;
    };

    watch(() => route.hash, openFromHash);
    onMounted(() => openFromHash(route.hash));

    return { t$: useI18n().t, openSlug, toggle, years, prefix: PROJECT_ANCHOR_PREFIX };
  },
});
