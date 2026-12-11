import { type PropType, computed, defineComponent } from 'vue';
import { useI18n } from 'vue-i18n';
import { RouterLink, type RouteLocationRaw } from 'vue-router';

import { faArrowUpRightFromSquare } from '@fortawesome/free-solid-svg-icons/faArrowUpRightFromSquare';

export type DvButtonVariant = 'primary' | 'secondary' | 'link' | 'icon';

/** The only button of the public site (CTD 1 G.8): renders a router link, a link or a button. */
export default defineComponent({
  name: 'DvButton',
  props: {
    variant: { type: String as PropType<DvButtonVariant>, default: 'secondary' },
    size: { type: String as PropType<'md' | 'sm'>, default: 'md' },
    to: { type: [String, Object] as PropType<RouteLocationRaw>, default: undefined },
    href: { type: String, default: undefined },
    type: { type: String as PropType<'button' | 'submit' | 'reset'>, default: 'button' },
    loading: { type: Boolean, default: false },
    disabled: { type: Boolean, default: false },
    ariaLabel: { type: String, default: undefined },
  },
  emits: ['click'],
  setup(props, { emit }) {
    const external = computed(() => !!props.href && /^https?:\/\//.test(props.href));
    const tag = computed(() => (props.to ? RouterLink : props.href ? 'a' : 'button'));
    const isDisabled = computed(() => props.disabled || props.loading);

    const linkAttrs = computed(() => {
      if (props.to) return { to: props.to };
      if (props.href) {
        return external.value ? { href: props.href, target: '_blank', rel: 'noopener noreferrer' } : { href: props.href };
      }
      return { type: props.type, disabled: isDisabled.value };
    });

    const onClick = (event: MouseEvent) => {
      if (isDisabled.value) {
        event.preventDefault();
        return;
      }
      emit('click', event);
    };

    return { tag, linkAttrs, external, isDisabled, onClick, externalIcon: faArrowUpRightFromSquare, t$: useI18n().t };
  },
});
