import { computed, defineComponent, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRoute } from 'vue-router';

import { storeToRefs } from 'pinia';

import DvButton from '@/custom/components/base/dv-button.vue';
import { useLoginRequest } from '@/custom/composables/login-request';
import { useScrollSpy } from '@/custom/composables/use-scroll-spy';
import { useStore } from '@/store';

import LanguageSwitchExt from './language-switch-ext.vue';

export const HOME_SECTIONS = ['about', 'skills', 'services', 'projects'] as const;
const SPY_IDS = [...HOME_SECTIONS, 'contact'];
const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/** Slab navigation of the public site (CTD 1 F.1, CTR 1 C.1). */
export default defineComponent({
  name: 'SiteHeaderExt',
  components: { DvButton, LanguageSwitchExt },
  emits: ['menu'],
  setup(_, { emit }) {
    const { t } = useI18n();
    const route = useRoute();
    const menuOpen = ref(false);
    const scrolled = ref(false);
    const menuButton = ref<{ $el: HTMLElement } | HTMLElement | null>(null);
    const panel = ref<HTMLElement | null>(null);
    const activeSection = useScrollSpy(() => SPY_IDS);
    const { authenticated } = storeToRefs(useStore());
    const { requestLogin } = useLoginRequest();

    const onHome = computed(() => route.name === 'Home');
    const onBlog = computed(() => route.name === 'BlogExt' || route.name === 'ArticleExt');
    const links = computed(() => HOME_SECTIONS.map(id => ({ id, label: t(`custom.nav.${id}`), to: { name: 'Home', hash: `#${id}` } })));
    const isActive = (id: string) => onHome.value && activeSection.value === id;

    const buttonEl = () => {
      const value = menuButton.value as { $el?: HTMLElement } | HTMLElement | null;
      return (value && '$el' in value ? value.$el : value) as HTMLElement | null;
    };

    const setMenu = async (open: boolean, restoreFocus = true) => {
      if (menuOpen.value === open) return;
      menuOpen.value = open;
      document.documentElement.classList.toggle('dv-menu-open', open);
      emit('menu', open);
      await nextTick();
      if (open) panel.value?.querySelector<HTMLElement>(FOCUSABLE)?.focus();
      else if (restoreFocus) buttonEl()?.focus();
    };

    const onPanelKeydown = (event: KeyboardEvent) => {
      if (!menuOpen.value) return;
      if (event.key === 'Escape') {
        event.preventDefault();
        setMenu(false);
        return;
      }
      if (event.key !== 'Tab' || !panel.value) return;
      const items = [buttonEl(), ...panel.value.querySelectorAll<HTMLElement>(FOCUSABLE)].filter(Boolean) as HTMLElement[];
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const onScroll = () => {
      scrolled.value = window.scrollY > 8;
    };

    watch(
      () => route.fullPath,
      () => setMenu(false, false),
    );

    onMounted(() => {
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
    });
    onBeforeUnmount(() => {
      window.removeEventListener('scroll', onScroll);
      document.documentElement.classList.remove('dv-menu-open');
    });

    const login = () => {
      if (menuOpen.value) setMenu(false, false);
      requestLogin();
    };

    return { t$: t, menuOpen, scrolled, menuButton, panel, links, isActive, onBlog, setMenu, onPanelKeydown, authenticated, login };
  },
});
