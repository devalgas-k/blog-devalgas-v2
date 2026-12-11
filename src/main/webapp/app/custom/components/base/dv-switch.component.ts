import { defineComponent } from 'vue';

/** Accessible on/off switch (`role="switch"`); `locked` keeps it on and disabled. */
export default defineComponent({
  name: 'DvSwitch',
  props: {
    id: { type: String, required: true },
    modelValue: { type: Boolean, default: false },
    label: { type: String, required: true },
    description: { type: String, default: undefined },
    locked: { type: Boolean, default: false },
    lockedLabel: { type: String, default: undefined },
  },
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    const toggle = () => {
      if (!props.locked) emit('update:modelValue', !props.modelValue);
    };
    return { toggle };
  },
});
