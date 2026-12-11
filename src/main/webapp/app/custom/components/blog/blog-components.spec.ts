import { nextTick } from 'vue';

import { flushPromises } from '@vue/test-utils';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { type IPublicArticleSummary } from '@/custom/model/public.model';
import { mountExt } from '@/custom/testing/mount-ext';

import { buildToc } from './article-body.component';
import ArticleBody from './article-body.vue';
import ArticleFeature from './article-feature.vue';
import ArticleIndex from './article-index.vue';
import CategoryFilter from './category-filter.vue';
import { pageWindow } from './pagination-ext.component';
import PaginationExt from './pagination-ext.vue';
import { SEARCH_DEBOUNCE_MS } from './search-field.component';
import SearchField from './search-field.vue';

const summary = (patch: Partial<IPublicArticleSummary> = {}): IPublicArticleSummary => ({
  id: 1,
  title: 'Tester un contrôleur Spring',
  slug: 'tester-controleur',
  excerpt: 'MockMvc et Testcontainers.',
  coverPath: null,
  publishedAt: '2026-12-01T08:00:00Z',
  readingTime: 6,
  category: { id: 1, name: 'Java', slug: 'java' },
  tags: [{ id: 1, name: 'spring', slug: 'spring' }],
  ...patch,
});

afterEach(() => {
  document.body.innerHTML = '';
  vi.useRealTimers();
});

describe('article lists', () => {
  it('renders the feature with a link over the whole sheet and a proof placeholder', async () => {
    const wrapper = await mountExt(ArticleFeature, { props: { article: summary() } });
    expect(wrapper.get('a').attributes('href')).toBe('/blog/tester-controleur');
    expect(wrapper.get('time').attributes('datetime')).toBe('2026-12-01T08:00:00Z');
    expect(wrapper.text()).toContain('6 min de lecture');
    expect(wrapper.find('.dv-feature__placeholder').exists()).toBe(true);
  });

  it('lists the articles with their category and tags', async () => {
    const wrapper = await mountExt(ArticleIndex, { props: { articles: [summary(), summary({ id: 2, slug: 'b', title: 'B', tags: [] })] } });
    expect(wrapper.findAll('li.dv-row, .dv-article-index > li')).toHaveLength(2);
    expect(wrapper.text()).toContain('#spring');
  });
});

describe('CategoryFilter', () => {
  it('marks the current category and emits the choice', async () => {
    const wrapper = await mountExt(CategoryFilter, { props: { categories: [{ id: 1, name: 'Java', slug: 'java' }], modelValue: 'java' } });
    const [all, java] = wrapper.findAll('button');
    expect(java.attributes('aria-current')).toBe('true');
    expect(all.attributes('aria-current')).toBeUndefined();
    await all.trigger('click');
    expect(wrapper.emitted('update:modelValue')![0]).toEqual([null]);
  });
});

describe('SearchField', () => {
  it('debounces the query and clears it', async () => {
    vi.useFakeTimers();
    const wrapper = await mountExt(SearchField, { props: { modelValue: '' } });
    await wrapper.get('input').setValue(' spring ');
    expect(wrapper.emitted('update:modelValue')).toBeUndefined();
    vi.advanceTimersByTime(SEARCH_DEBOUNCE_MS);
    expect(wrapper.emitted('update:modelValue')![0]).toEqual(['spring']);
    await wrapper.get('.dv-search__clear').trigger('click');
    expect(wrapper.emitted('update:modelValue')![1]).toEqual(['']);
  });
});

describe('PaginationExt', () => {
  it('computes a window of five pages', () => {
    expect(pageWindow(0, 3)).toEqual([0, 1, 2]);
    expect(pageWindow(5, 20)).toEqual([3, 4, 5, 6, 7]);
    expect(pageWindow(19, 20)).toEqual([15, 16, 17, 18, 19]);
    expect(pageWindow(0, 0)).toEqual([]);
  });

  it('hides itself for one page and marks the current page', async () => {
    expect((await mountExt(PaginationExt, { props: { page: 0, totalPages: 1 } })).find('nav').exists()).toBe(false);
    const wrapper = await mountExt(PaginationExt, { props: { page: 1, totalPages: 3 } });
    expect(wrapper.get('[aria-current="page"]').text()).toBe('2');
    await wrapper.findAll('.dv-pagination__step')[1].trigger('click');
    expect(wrapper.emitted('change')![0]).toEqual([2]);
  });
});

describe('ArticleBody', () => {
  it('gives the h2 unique ids for the table of contents', () => {
    const root = document.createElement('div');
    root.innerHTML = '<h2>Mise en place</h2><h2>Mise en place</h2><h2 id="fin">Fin</h2>';
    expect(buildToc(root)).toEqual([
      { id: 'mise-en-place', label: 'Mise en place' },
      { id: 'mise-en-place-2', label: 'Mise en place' },
      { id: 'fin', label: 'Fin' },
    ]);
  });

  it('adds a copy button to code blocks and announces the copy', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
    const wrapper = await mountExt(ArticleBody, { props: { html: '<h2>Un</h2><p>a</p><h2>Deux</h2><pre><code>mvn verify</code></pre>' } });
    await flushPromises();
    expect(wrapper.findAll('.dv-article-body__toc a').map(a => a.attributes('href'))).toEqual(['#un', '#deux']);
    const copy = wrapper.get('.dv-code__copy');
    expect(copy.text()).toBe('Copier');
    await copy.trigger('click');
    await flushPromises();
    await nextTick();
    expect(writeText).toHaveBeenCalledWith('mvn verify');
    expect(copy.text()).toBe('Copié');
    expect(wrapper.get('[aria-live]').text()).toBe('Copié');
  });
});
