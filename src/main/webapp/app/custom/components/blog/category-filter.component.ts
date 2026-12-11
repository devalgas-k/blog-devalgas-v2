import { type PropType, defineComponent } from 'vue';
import { useI18n } from 'vue-i18n';

import { type IPublicCategory } from '@/custom/model/public.model';

/** Category chips (CTD 1 F.4). Emits the selected slug, `null` for all. */
export default defineComponent({
  name: 'CategoryFilter',
  props: {
    categories: { type: Array as PropType<IPublicCategory[]>, required: true },
    modelValue: { type: String as PropType<string | null>, default: null },
  },
  emits: ['update:modelValue'],
  setup() {
    return { t$: useI18n().t };
  },
});
