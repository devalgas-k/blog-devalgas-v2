import { type PropType, computed, defineComponent, ref } from 'vue';

import { faCircleCheck } from '@fortawesome/free-solid-svg-icons/faCircleCheck';
import { faCircleExclamation } from '@fortawesome/free-solid-svg-icons/faCircleExclamation';
import { faCircleInfo } from '@fortawesome/free-solid-svg-icons/faCircleInfo';

import DvButton from './dv-button.vue';

export type DvStateKind = 'empty' | 'error' | 'success' | 'info';

/** Empty, error, success and info states (CTR 1, C.2). */
export default defineComponent({
  name: 'DvStateMessage',
  components: { DvButton },
  props: {
    kind: { type: String as PropType<DvStateKind>, default: 'info' },
    title: { type: String, required: true },
    message: { type: String, default: undefined },
    actionLabel: { type: String, default: undefined },
  },
  emits: ['action'],
  setup(props, { expose }) {
    const root = ref<HTMLElement | null>(null);
    const role = computed(() => (props.kind === 'error' ? 'alert' : props.kind === 'empty' ? undefined : 'status'));
    const icon = computed(() => ({ error: faCircleExclamation, success: faCircleCheck, info: faCircleInfo, empty: null })[props.kind]);
    const focus = () => root.value?.focus();
    expose({ focus });
    return { root, role, icon, focus };
  },
});
