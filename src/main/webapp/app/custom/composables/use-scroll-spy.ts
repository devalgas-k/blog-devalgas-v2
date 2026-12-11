import { type Ref, onBeforeUnmount, onMounted, ref } from 'vue';

/** Id of the section currently in the middle of the viewport. */
export function useScrollSpy(ids: () => string[]): Ref<string | null> {
  const active = ref<string | null>(null);
  let observer: IntersectionObserver | null = null;

  const observe = () => {
    observer?.disconnect();
    if (typeof IntersectionObserver === 'undefined') return;
    observer = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) active.value = entry.target.id;
        }
      },
      { rootMargin: '-40% 0px -55% 0px' },
    );
    for (const id of ids()) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
  };

  onMounted(() => {
    // sections of lazily loaded pages may arrive a little later
    observe();
    setTimeout(observe, 600);
  });
  onBeforeUnmount(() => observer?.disconnect());

  return active;
}
