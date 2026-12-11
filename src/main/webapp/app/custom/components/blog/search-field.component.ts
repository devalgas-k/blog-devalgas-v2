import { defineComponent, onBeforeUnmount, ref, watch } from 'vue';
import { useI18n } from 'vue-i18n';

import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons/faMagnifyingGlass';
import { faXmark } from '@fortawesome/free-solid-svg-icons/faXmark';

export const SEARCH_DEBOUNCE_MS = 250;

/** Search box with a 250 ms debounce (CTD 1 F.4). */
export default defineComponent({
  name: 'SearchField',
  props: {
    modelValue: { type: String, default: '' },
  },
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    const value = ref(props.modelValue);
    const input = ref<HTMLInputElement | null>(null);
    let timer: ReturnType<typeof setTimeout> | undefined;

    watch(
      () => props.modelValue,
      next => {
        if (next !== value.value) value.value = next;
      },
    );

    const onInput = (event: Event) => {
      value.value = (event.target as HTMLInputElement).value;
      clearTimeout(timer);
      timer = setTimeout(() => emit('update:modelValue', value.value.trim()), SEARCH_DEBOUNCE_MS);
    };

    const clear = () => {
      clearTimeout(timer);
      value.value = '';
      emit('update:modelValue', '');
      input.value?.focus();
    };

    onBeforeUnmount(() => clearTimeout(timer));

    return { t$: useI18n().t, value, input, onInput, clear, searchIcon: faMagnifyingGlass, clearIcon: faXmark };
  },
});
