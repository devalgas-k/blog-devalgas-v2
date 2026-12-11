import { type Ref, onBeforeUnmount, onMounted } from 'vue';

import { prefersReducedMotion } from './use-reduced-motion';

/**
 * Reveals the element once when it enters the viewport. Content stays visible without JavaScript
 * or with reduced motion: the hidden state is only set here, right before observing.
 */
export function useReveal(target: Ref<HTMLElement | null | undefined>, threshold = 0.15): void {
  let observer: IntersectionObserver | null = null;

  onMounted(() => {
    const el = target.value;
    if (!el || prefersReducedMotion() || typeof IntersectionObserver === 'undefined') return;
    el.dataset.reveal = 'out';
    observer = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).dataset.reveal = 'in';
            observer?.unobserve(entry.target);
          }
        }
      },
      { threshold },
    );
    observer.observe(el);
  });

  onBeforeUnmount(() => observer?.disconnect());
}
