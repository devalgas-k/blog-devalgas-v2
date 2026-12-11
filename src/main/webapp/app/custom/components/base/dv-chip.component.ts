import { type PropType, defineComponent } from 'vue';
import { type RouteLocationRaw } from 'vue-router';

/** Tag or filter label (CTR 1, C.2). Styles live in `_components.scss` (`.dv-chip`). */
export default defineComponent({
  name: 'DvChip',
  props: {
    to: { type: [String, Object] as PropType<RouteLocationRaw>, default: undefined },
    active: { type: Boolean, default: false },
  },
});
