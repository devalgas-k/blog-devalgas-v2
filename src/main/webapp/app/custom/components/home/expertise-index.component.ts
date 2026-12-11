import { type PropType, defineComponent } from 'vue';

import { type IPublicExpertise } from '@/custom/model/public.model';

/** Ruled, numbered list of the fields of work (CTD 1 F.2.3). */
export default defineComponent({
  name: 'ExpertiseIndex',
  props: {
    expertises: { type: Array as PropType<Pick<IPublicExpertise, 'title' | 'description'>[]>, required: true },
  },
  setup() {
    const number = (index: number) => String(index + 1).padStart(2, '0');
    return { number };
  },
});
