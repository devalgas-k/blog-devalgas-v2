import { type Ref, getCurrentInstance, onBeforeUnmount, ref } from 'vue';

const QUERY = '(prefers-reduced-motion: reduce)';

export const prefersReducedMotion = (): boolean =>
  typeof window !== 'undefined' && typeof window.matchMedia === 'function' && window.matchMedia(QUERY).matches;

/** Reactive `prefers-reduced-motion: reduce`. */
export function useReducedMotion(): Ref<boolean> {
  const reduced = ref(prefersReducedMotion());
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return reduced;
  const media = window.matchMedia(QUERY);
  const onChange = (event: MediaQueryListEvent) => {
    reduced.value = event.matches;
  };
  media.addEventListener?.('change', onChange);
  if (getCurrentInstance()) {
    onBeforeUnmount(() => media.removeEventListener?.('change', onChange));
  }
  return reduced;
}
