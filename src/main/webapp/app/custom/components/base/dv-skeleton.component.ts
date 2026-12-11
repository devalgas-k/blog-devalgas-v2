import { computed, defineComponent } from 'vue';

/** Loading placeholder (CTR 1, C.2), hidden from assistive technologies. */
export default defineComponent({
  name: 'DvSkeleton',
  props: {
    lines: { type: Number, default: 0 },
    ratio: { type: String, default: undefined },
    width: { type: String, default: undefined },
  },
  setup(props) {
    const blockStyle = computed(() => ({
      aspectRatio: props.ratio ? props.ratio.replace(':', ' / ') : undefined,
      width: props.width,
    }));
    return { blockStyle };
  },
});
