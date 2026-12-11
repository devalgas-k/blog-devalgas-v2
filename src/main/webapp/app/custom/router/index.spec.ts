import { createMemoryHistory, createRouter } from 'vue-router';

import { describe, expect, it } from 'vitest';

import { LOGO_URL, THEME_COLOR, applyBrand } from '../brand';

import { registerCustomRoutes } from './index';

const C = { template: '<div />' };

const generatedRouter = () =>
  createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/', name: 'Home', component: C },
      { path: '/not-found', name: 'NotFound', component: C },
      { path: '/', name: 'Entities', component: C, children: [{ path: 'article', name: 'Article', component: C }] },
    ],
  });

describe('registerCustomRoutes', () => {
  it('replaces the generated home and 404 and wins on "/" over the generated parents', () => {
    const router = generatedRouter();
    registerCustomRoutes(router);
    expect(router.resolve('/').matched.map(r => r.name)).toEqual(['PublicLayoutExt', 'Home']);
    expect(router.resolve('/not-found').matched.map(r => r.name)).toEqual(['PublicLayoutExt', 'NotFound']);
    expect(router.resolve('/blog/hello').params).toEqual({ slug: 'hello' });
    expect(router.resolve('/article').name).toBe('Article');
    expect(router.resolve('/confidentialite').matched[1].props.default).toEqual({ page: 'privacy' });
  });
});

describe('applyBrand', () => {
  it('sets the logo as favicon and touch icon, and the Solar theme colour', () => {
    applyBrand();
    applyBrand();
    expect(document.head.querySelectorAll('link[rel="icon"]')).toHaveLength(1);
    expect(document.head.querySelector('link[rel="icon"]')?.getAttribute('href')).toBe(LOGO_URL);
    expect(document.head.querySelector('link[rel="apple-touch-icon"]')?.getAttribute('href')).toBe(LOGO_URL);
    expect(document.head.querySelector<HTMLMetaElement>('meta[name="theme-color"]')?.content).toBe(THEME_COLOR);
  });
});
