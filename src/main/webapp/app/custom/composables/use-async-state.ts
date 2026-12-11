import { type Ref, onBeforeUnmount, ref, shallowRef } from 'vue';

export interface AsyncState<T> {
  data: Ref<T | null>;
  loading: Ref<boolean>;
  showSkeleton: Ref<boolean>;
  error: Ref<unknown>;
  reload: () => Promise<void>;
}

/** Loading state for a request; the skeleton only appears if the request takes more than `delay` ms. */
export function useAsyncState<T>(fn: () => Promise<T>, delay = 150): AsyncState<T> {
  const data = shallowRef<T | null>(null) as Ref<T | null>;
  const loading = ref(false);
  const showSkeleton = ref(false);
  const error = shallowRef<unknown>(null);
  let timer: ReturnType<typeof setTimeout> | undefined;
  let run = 0;

  const reload = async () => {
    const current = ++run;
    loading.value = true;
    error.value = null;
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (loading.value && current === run) showSkeleton.value = true;
    }, delay);
    try {
      const result = await fn();
      if (current === run) data.value = result;
    } catch (e) {
      if (current === run) error.value = e;
    } finally {
      if (current === run) {
        loading.value = false;
        showSkeleton.value = false;
        clearTimeout(timer);
      }
    }
  };

  onBeforeUnmount(() => clearTimeout(timer));

  return { data, loading, showSkeleton, error, reload };
}
