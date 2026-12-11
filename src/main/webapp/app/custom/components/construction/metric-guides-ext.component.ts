import { type PropType, computed, defineComponent, onBeforeUnmount, onMounted, ref } from 'vue';
import { useI18n } from 'vue-i18n';

import { useReducedMotion } from '@/custom/composables/use-reduced-motion';

import { guides, toUnits } from './metrics';

interface Measure {
  char: string;
  units: number;
  x: number;
  width: number;
}

/** Real Hedvig Letters Serif metrics drawn around a heading (CTD 1 D.2, CTR 1 C.3). */
export default defineComponent({
  name: 'MetricGuidesExt',
  props: {
    text: { type: String, required: true },
    as: { type: String as PropType<'h1' | 'p'>, default: 'h1' },
    simplified: { type: Boolean, default: false },
    measure: { type: Boolean, default: true },
  },
  setup(props) {
    const { t } = useI18n();
    const reduced = useReducedMotion();
    const root = ref<HTMLElement | null>(null);
    const textEl = ref<HTMLElement | null>(null);
    const drawn = ref(false);
    const current = ref<Measure | null>(null);
    const fine = ref(false);
    let frame = 0;
    let rects: { char: string; left: number; right: number }[] = [];

    const lines = computed(() => guides(props.simplified));
    const label = (name: string) => t(`custom.metrics.${name}`);

    const collectRects = () => {
      const node = textEl.value?.firstChild;
      if (!node || node.nodeType !== Node.TEXT_NODE || !root.value) return;
      const origin = root.value.getBoundingClientRect().left;
      const range = document.createRange();
      rects = [];
      for (let i = 0; i < (node.textContent ?? '').length; i++) {
        range.setStart(node, i);
        range.setEnd(node, i + 1);
        const r = range.getBoundingClientRect();
        rects.push({ char: node.textContent![i], left: r.left - origin, right: r.right - origin });
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!props.measure || !fine.value || event.pointerType === 'touch') return;
      cancelAnimationFrame(frame);
      const clientX = event.clientX;
      frame = requestAnimationFrame(() => {
        if (!root.value || !textEl.value) return;
        if (rects.length === 0) collectRects();
        const x = clientX - root.value.getBoundingClientRect().left;
        const hit = rects.find(r => x >= r.left && x <= r.right && r.char.trim());
        if (!hit) return;
        const fontSize = parseFloat(getComputedStyle(textEl.value).fontSize);
        current.value = { char: hit.char, units: toUnits(hit.right - hit.left, fontSize), x: hit.left, width: hit.right - hit.left };
      });
    };

    const onPointerLeave = () => {
      cancelAnimationFrame(frame);
      current.value = null;
    };

    const reset = () => {
      rects = [];
    };

    onMounted(() => {
      fine.value = typeof window.matchMedia === 'function' && window.matchMedia('(pointer: fine)').matches;
      window.addEventListener('resize', reset, { passive: true });
      document.fonts?.ready.then(reset);
      // draw on the next frame so the transition runs; immediately with reduced motion
      if (reduced.value) drawn.value = true;
      else requestAnimationFrame(() => requestAnimationFrame(() => (drawn.value = true)));
    });

    onBeforeUnmount(() => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', reset);
    });

    return { root, textEl, lines, label, drawn, current, onPointerMove, onPointerLeave };
  },
});
