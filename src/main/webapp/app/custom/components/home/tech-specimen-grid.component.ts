import { type PropType, computed, defineComponent } from 'vue';
import { useI18n } from 'vue-i18n';

import { hideOnError, mediaUrl } from '@/custom/composables/media-url';
import { type IPublicTechnology } from '@/custom/model/public.model';

type Category = IPublicTechnology['category'];

/** The application cut from the interface to production; each layer gathers one or more categories. */
export const LAYERS: { id: string; categories: Category[] }[] = [
  { id: 'interface', categories: ['FRONTEND'] },
  { id: 'server', categories: ['BACKEND', 'AI'] },
  { id: 'data', categories: ['DATABASE'] },
  { id: 'delivery', categories: ['DEVOPS', 'CLOUD'] },
  { id: 'quality', categories: ['OBSERVABILITY', 'OTHER'] },
];

/** The first technologies of a layer, in back-office order, are set large. */
export const PRIMARY_COUNT = 3;

/** Skills as a cut through the stack (CTD 1 F.2.2, redesign validated on 11/12/2026). */
export default defineComponent({
  name: 'TechSpecimenGrid',
  props: {
    technologies: { type: Array as PropType<IPublicTechnology[]>, required: true },
  },
  setup(props) {
    const layers = computed(() =>
      LAYERS.map(layer => {
        const items = layer.categories.flatMap(category => props.technologies.filter(tech => tech.category === category));
        return { id: layer.id, items: items.map((tech, index) => ({ ...tech, primary: index < PRIMARY_COUNT })) };
      }).filter(layer => layer.items.length > 0),
    );
    return { t$: useI18n().t, layers, mediaUrl, hideOnError };
  },
});
