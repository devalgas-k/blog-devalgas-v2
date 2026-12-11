import { type PropType, defineComponent, nextTick, ref } from 'vue';

export interface DvTab {
  id: string;
  label: string;
}

/** ARIA tabs with automatic activation (CTR 1, C.2). The parent renders the panels with `panelId(tab.id)`. */
export default defineComponent({
  name: 'DvTabs',
  props: {
    tabs: { type: Array as PropType<DvTab[]>, required: true },
    modelValue: { type: String, required: true },
    label: { type: String, required: true },
    idPrefix: { type: String, default: 'dv-tabs' },
  },
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    const tabRefs = ref<HTMLElement[]>([]);
    const tabId = (id: string) => `${props.idPrefix}-tab-${id}`;
    const panelId = (id: string) => `${props.idPrefix}-panel-${id}`;

    const select = async (index: number) => {
      const count = props.tabs.length;
      const next = props.tabs[(index + count) % count];
      emit('update:modelValue', next.id);
      await nextTick();
      tabRefs.value[(index + count) % count]?.focus();
    };

    const onKeydown = (event: KeyboardEvent, index: number) => {
      const actions: Record<string, number> = {
        ArrowRight: index + 1,
        ArrowLeft: index - 1,
        Home: 0,
        End: props.tabs.length - 1,
      };
      if (!(event.key in actions)) return;
      event.preventDefault();
      select(actions[event.key]);
    };

    return { tabRefs, tabId, panelId, onKeydown, select };
  },
});
