import { flushPromises } from '@vue/test-utils';
import { AxiosError, type AxiosResponse } from 'axios';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { type IPublicArticle } from '@/custom/model/public.model';
import NewsletterExtService from '@/custom/services/newsletter-ext.service';
import PublicContentExtService from '@/custom/services/public-content-ext.service';
import { useCookieConsentExtStore } from '@/custom/store/cookie-consent-ext-store';
import { createTestRouter, mountExt } from '@/custom/testing/mount-ext';

import ArticleExt from './blog/article-ext.vue';
import { readBlogQuery, toLocationQuery } from './blog/blog-ext.component';
import BlogExt from './blog/blog-ext.vue';
import LegalPageExt from './legal/legal-page-ext.vue';
import { statusFromError, tokenFrom } from './newsletter/newsletter-confirm-ext.component';
import NewsletterConfirmExt from './newsletter/newsletter-confirm-ext.vue';
import NewsletterUnsubscribeExt from './newsletter/newsletter-unsubscribe-ext.vue';
import NotFoundExt from './not-found/not-found-ext.vue';

const httpError = (status: number) => new AxiosError(String(status), String(status), undefined, undefined, { status } as AxiosResponse);
const articles = vi.spyOn(PublicContentExtService.prototype, 'articles');
const categories = vi.spyOn(PublicContentExtService.prototype, 'categories');
const article = vi.spyOn(PublicContentExtService.prototype, 'article');
const confirm = vi.spyOn(NewsletterExtService.prototype, 'confirm');
const unsubscribe = vi.spyOn(NewsletterExtService.prototype, 'unsubscribe');

const page = (titles: string[], extra = {}) => ({
  content: titles.map((title, i) => ({ id: i + 1, title, slug: `a${i}`, excerpt: 'e', tags: [] })),
  page: 0,
  size: 10,
  totalElements: titles.length,
  totalPages: 1,
  ...extra,
});

beforeEach(() => {
  for (const spy of [articles, categories, article, confirm, unsubscribe]) spy.mockReset();
  categories.mockResolvedValue([{ id: 1, name: 'Java', slug: 'java' }]);
});

afterEach(() => {
  document.body.innerHTML = '';
});

describe('blog query', () => {
  it('reads a 1-based page from the URL and writes it back', () => {
    expect(readBlogQuery({ page: '3', q: ' spring ', category: 'java' })).toEqual({ q: 'spring', category: 'java', page: 2 });
    expect(readBlogQuery({ page: 'x' })).toEqual({ q: '', category: null, page: 0 });
    expect(toLocationQuery({ q: '', category: null, page: 0 })).toEqual({});
    expect(toLocationQuery({ q: 'vue', category: 'front', page: 1 })).toEqual({ q: 'vue', category: 'front', page: '2' });
  });
});

describe('BlogExt', () => {
  it('sets the latest article apart on the first page', async () => {
    articles.mockResolvedValue(page(['Premier', 'Deuxième']));
    const router = createTestRouter();
    await router.push('/blog');
    const wrapper = await mountExt(BlogExt, { router, global: { stubs: { NewsletterFormExt: true } } });
    await flushPromises();
    expect(articles).toHaveBeenCalledWith({ q: '', category: null, page: 0, size: 10 });
    expect(wrapper.get('.dv-feature').text()).toContain('Premier');
    expect(wrapper.get('.dv-article-index').text()).toContain('Deuxième');
    expect(document.title).toBe('Blog · Devalgas');
  });

  it('offers to clear a search without result', async () => {
    articles.mockResolvedValue(page([]));
    const router = createTestRouter();
    await router.push('/blog?q=cobol');
    const wrapper = await mountExt(BlogExt, { router, global: { stubs: { NewsletterFormExt: true } } });
    await flushPromises();
    expect(wrapper.find('.dv-feature').exists()).toBe(false);
    expect(wrapper.text()).toContain('Aucun article ne correspond à votre recherche.');
    await wrapper
      .findAll('button')
      .find(b => b.text() === 'Effacer la recherche')!
      .trigger('click');
    await flushPromises();
    expect(router.currentRoute.value.query).toEqual({});
  });

  it('shows an error with a retry', async () => {
    articles.mockRejectedValueOnce(new Error('down')).mockResolvedValue(page(['A']));
    const wrapper = await mountExt(BlogExt, { global: { stubs: { NewsletterFormExt: true } } });
    await flushPromises();
    expect(wrapper.get('[role="alert"]').text()).toContain('Un problème est survenu');
    await wrapper.get('[role="alert"] button').trigger('click');
    await flushPromises();
    expect(wrapper.find('[role="alert"]').exists()).toBe(false);
  });
});

describe('ArticleExt', () => {
  const full: IPublicArticle = {
    id: 1,
    title: 'Tester',
    slug: 'tester',
    excerpt: 'Chapeau',
    contentHtml: '<p>Corps</p>',
    publishedAt: '2026-12-01T08:00:00Z',
    updatedAt: '2026-12-05T08:00:00Z',
    readingTime: 4,
    tags: [],
    seoTitle: 'Tester un contrôleur',
    previous: { title: 'Avant', slug: 'avant' },
    next: null,
  };

  it('renders the article and its meta', async () => {
    article.mockResolvedValue(full);
    const wrapper = await mountExt(ArticleExt, { props: { slug: 'tester' }, global: { stubs: { NewsletterFormExt: true } } });
    await flushPromises();
    expect(wrapper.get('h1').text()).toBe('Tester');
    expect(wrapper.text()).toContain('Mis à jour le');
    expect(wrapper.get('a[rel="prev"]').attributes('href')).toBe('/blog/avant');
    expect(document.title).toBe('Tester un contrôleur · Devalgas');
  });

  it('goes to the 404 page for an unknown slug', async () => {
    article.mockRejectedValue(httpError(404));
    const router = createTestRouter();
    await router.push('/blog/nope');
    await mountExt(ArticleExt, { router, props: { slug: 'nope' }, global: { stubs: { NewsletterFormExt: true } } });
    await flushPromises();
    expect(router.currentRoute.value.name).toBe('NotFound');
  });
});

describe('newsletter pages', () => {
  it('reads the token and maps errors', () => {
    expect(tokenFrom(' abc ')).toBe('abc');
    expect(tokenFrom(['a'])).toBeNull();
    expect(statusFromError(httpError(404))).toBe('invalid');
    expect(statusFromError(httpError(400))).toBe('invalid');
    expect(statusFromError(new Error('offline'))).toBe('error');
  });

  it('confirms a subscription from the link', async () => {
    confirm.mockResolvedValue();
    const router = createTestRouter();
    await router.push('/?token=t1');
    const wrapper = await mountExt(NewsletterConfirmExt, { router });
    await flushPromises();
    expect(confirm).toHaveBeenCalledWith('t1');
    expect(wrapper.text()).toContain('Inscription confirmée');
  });

  it('says when the confirmation link is missing', async () => {
    const wrapper = await mountExt(NewsletterConfirmExt);
    await flushPromises();
    expect(confirm).not.toHaveBeenCalled();
    expect(wrapper.text()).toContain('Lien invalide ou expiré');
  });

  it('unsubscribes only after the click', async () => {
    unsubscribe.mockResolvedValue();
    const router = createTestRouter();
    await router.push('/?token=t2');
    const wrapper = await mountExt(NewsletterUnsubscribeExt, { router });
    expect(unsubscribe).not.toHaveBeenCalled();
    await wrapper.get('button').trigger('click');
    await flushPromises();
    expect(unsubscribe).toHaveBeenCalledWith('t2');
    expect(wrapper.text()).toContain('Vous êtes désabonné');
  });
});

describe('legal pages and 404', () => {
  it('renders the sections as text and offers the cookie settings on the cookie policy', async () => {
    const wrapper = await mountExt(LegalPageExt, { props: { page: 'cookies' } });
    expect(wrapper.get('h1').text()).toBe('Politique de cookies');
    expect(wrapper.findAll('section h2').length).toBeGreaterThan(0);
    expect(wrapper.text()).toContain('À compléter par Devalgas.');
    await wrapper
      .findAll('button')
      .find(b => b.text() === 'Gérer mes cookies')!
      .trigger('click');
    expect(useCookieConsentExtStore().preferencesOpen).toBe(true);
  });

  it('shows the 404 page with a way back', async () => {
    const wrapper = await mountExt(NotFoundExt);
    expect(wrapper.get('h1').text()).toBe('Page introuvable');
    expect(wrapper.findAll('a').map(a => a.attributes('href'))).toEqual(['/', '/blog']);
  });
});
