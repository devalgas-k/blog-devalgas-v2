import { defineComponent } from 'vue';

/** Checkbox with its label (slot allowed, for a link) and an error. */
export default defineComponent({
  name: 'DvCheckbox',
  props: {
    id: { type: String, required: true },
    modelValue: { type: Boolean, default: false },
    label: { type: String, default: undefined },
    error: { type: String, default: undefined },
    required: { type: Boolean, default: false },
  },
  emits: ['update:modelValue'],
});
