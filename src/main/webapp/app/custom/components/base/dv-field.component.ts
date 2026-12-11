import { type PropType, computed, defineComponent } from 'vue';
import { useI18n } from 'vue-i18n';

import { faCircleExclamation } from '@fortawesome/free-solid-svg-icons/faCircleExclamation';

export interface DvFieldOption {
  value: string;
  label: string;
}

/** Labelled text field, textarea or select with help, error and counter (CTD 1 G.9). */
export default defineComponent({
  name: 'DvField',
  props: {
    id: { type: String, required: true },
    modelValue: { type: String, default: '' },
    label: { type: String, required: true },
    as: { type: String as PropType<'input' | 'textarea' | 'select'>, default: 'input' },
    type: { type: String, default: 'text' },
    help: { type: String, default: undefined },
    error: { type: String, default: undefined },
    required: { type: Boolean, default: false },
    autocomplete: { type: String, default: undefined },
    maxlength: { type: Number, default: undefined },
    counter: { type: Boolean, default: false },
    placeholder: { type: String, default: undefined },
    options: { type: Array as PropType<DvFieldOption[]>, default: () => [] },
  },
  emits: ['update:modelValue', 'blur'],
  setup(props, { emit }) {
    const describedBy = computed(() => {
      if (props.error) return `${props.id}-error`;
      if (props.help) return `${props.id}-help`;
      return undefined;
    });
    const onInput = (event: Event) => emit('update:modelValue', (event.target as HTMLInputElement).value);
    return { describedBy, onInput, errorIcon: faCircleExclamation, t$: useI18n().t };
  },
});
