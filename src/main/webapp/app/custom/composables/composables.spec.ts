import { defineComponent, h, nextTick, ref } from 'vue';

import { mount } from '@vue/test-utils';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { useAsyncState } from './use-async-state';
import { usePageMeta } from './use-page-meta';
import { prefersReducedMotion, useReducedMotion } from './use-reduced-motion';
import { useReveal } from './use-reveal';
import { useScrollSpy } from './use-scroll-spy';
import { asMessageList } from './message-list';

const withSetup = <T>(setup: () => T) => {
  let result!: T;
  const wrapper = mount(
    defineComponent({
      setup() {
        result = setup();
        return () => h('div');
      },
    }),
  );
  return { result, wrapper };
};

const mockMatchMedia = (matches: boolean) => {
  const listeners: ((e: { matches: boolean }) => void)[] = [];
  window.matchMedia = vi.fn().mockReturnValue({
    matches,
    addEventListener: (_: string, l: (e: { matches: boolean }) => void) => listeners.push(l),
    removeEventListener: vi.fn(),
  }) as unknown as typeof window.matchMedia;
  return listeners;
};

describe('useReducedMotion', () => {
  it('follows the media query', async () => {
    const listeners = mockMatchMedia(false);
    const { result } = withSetup(() => useReducedMotion());
    expect(result.value).toBe(false);
    listeners.forEach(l => l({ matches: true }));
    expect(result.value).toBe(true);
    expect(prefersReducedMotion()).toBe(false);
  });
});

describe('useAsyncState', () => {
  afterEach(() => vi.useRealTimers());

  it('shows the skeleton only when loading takes longer than the delay', async () => {
    vi.useFakeTimers();
    let resolve!: (v: string) => void;
    const { result } = withSetup(() => useAsyncState(() => new Promise<string>(r => (resolve = r)), 150));
    const run = result.reload();
    expect(result.loading.value).toBe(true);
    vi.advanceTimersByTime(100);
    expect(result.showSkeleton.value).toBe(false);
    vi.advanceTimersByTime(60);
    expect(result.showSkeleton.value).toBe(true);
    resolve('done');
    await run;
    expect(result.data.value).toBe('done');
    expect(result.showSkeleton.value).toBe(false);
  });

  it('keeps the error', async () => {
    const { result } = withSetup(() => useAsyncState(() => Promise.reject(new Error('boom'))));
    await result.reload();
    expect((result.error.value as Error).message).toBe('boom');
    expect(result.loading.value).toBe(false);
  });
});

describe('usePageMeta', () => {
  it('sets the title and description and restores them', async () => {
    document.title = 'Before';
    const title = ref('Blog');
    const { wrapper } = withSetup(() => usePageMeta(() => ({ title: title.value, description: 'Notes' })));
    await nextTick();
    expect(document.title).toBe('Blog · Devalgas');
    expect(document.querySelector<HTMLMetaElement>('meta[name="description"]')?.content).toBe('Notes');
    wrapper.unmount();
    expect(document.title).toBe('Before');
  });
});

describe('IntersectionObserver based composables', () => {
  let callback: IntersectionObserverCallback;
  const observe = vi.fn();
  const unobserve = vi.fn();
  const disconnect = vi.fn();

  const install = () => {
    globalThis.IntersectionObserver = vi.fn().mockImplementation(function (this: unknown, cb: IntersectionObserverCallback) {
      callback = cb;
      return { observe, unobserve, disconnect };
    }) as unknown as typeof IntersectionObserver;
  };

  it('useReveal hides then reveals the element once', async () => {
    install();
    mockMatchMedia(false);
    const el = document.createElement('div');
    const target = ref<HTMLElement | null>(el);
    const { wrapper } = withSetup(() => useReveal(target));
    expect(el.dataset.reveal).toBe('out');
    callback([{ isIntersecting: true, target: el } as unknown as IntersectionObserverEntry], {} as IntersectionObserver);
    expect(el.dataset.reveal).toBe('in');
    expect(unobserve).toHaveBeenCalledWith(el);
    wrapper.unmount();
    expect(disconnect).toHaveBeenCalled();
  });

  it('useReveal leaves the content visible with reduced motion', () => {
    install();
    mockMatchMedia(true);
    const el = document.createElement('div');
    withSetup(() => useReveal(ref(el)));
    expect(el.dataset.reveal).toBeUndefined();
  });

  it('useScrollSpy reports the section in view', () => {
    install();
    const section = document.createElement('section');
    section.id = 'skills';
    document.body.appendChild(section);
    const { result } = withSetup(() => useScrollSpy(() => ['skills']));
    expect(observe).toHaveBeenCalledWith(section);
    callback([{ isIntersecting: true, target: section } as unknown as IntersectionObserverEntry], {} as IntersectionObserver);
    expect(result.value).toBe('skills');
    section.remove();
  });
});

describe('asMessageList', () => {
  it('keeps a list and turns anything else into an empty list', () => {
    expect(asMessageList(['a', 'b'])).toEqual(['a', 'b']);
    expect(asMessageList('custom.home.about.story')).toEqual([]);
    expect(asMessageList(undefined)).toEqual([]);
    expect(asMessageList({ a: 1 })).toEqual([]);
  });
});
