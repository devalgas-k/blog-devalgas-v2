import { type PropType, computed, defineComponent } from 'vue';

/** Disclosure item of an index (CTR 1, C.2): heading button + region opened with grid-template-rows. */
export default defineComponent({
  name: 'DvAccordionItem',
  props: {
    id: { type: String, required: true },
    open: { type: Boolean, default: false },
    headingLevel: { type: Number as PropType<2 | 3 | 4>, default: 3 },
  },
  emits: ['toggle'],
  setup(props) {
    const headingTag = computed(() => `h${props.headingLevel}`);
    return { headingTag, buttonId: computed(() => `${props.id}-button`), panelId: computed(() => `${props.id}-panel`) };
  },
});
