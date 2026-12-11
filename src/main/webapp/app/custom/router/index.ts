import { type Router, type RouteRecordRaw } from 'vue-router';

import { applyBrand } from '@/custom/brand';

const PublicLayoutExt = () => import('@/custom/layout/public-layout-ext.vue');
const HomeExt = () => import('@/custom/pages/home/home-ext.vue');
const BlogExt = () => import('@/custom/pages/blog/blog-ext.vue');
const ArticleExt = () => import('@/custom/pages/blog/article-ext.vue');
const NewsletterConfirmExt = () => import('@/custom/pages/newsletter/newsletter-confirm-ext.vue');
const NewsletterUnsubscribeExt = () => import('@/custom/pages/newsletter/newsletter-unsubscribe-ext.vue');
const LegalPageExt = () => import('@/custom/pages/legal/legal-page-ext.vue');
const NotFoundExt = () => import('@/custom/pages/not-found/not-found-ext.vue');

/** Public routes (CTR 1, D.1). `Home` and `NotFound` replace the generated routes of the same name. */
export const publicRoutes: RouteRecordRaw = {
  path: '/',
  name: 'PublicLayoutExt',
  component: PublicLayoutExt,
  children: [
    // strict gives the exact "/" a higher score than the generated parent routes also mounted on "/"
    { path: '', name: 'Home', component: HomeExt, strict: true },
    { path: 'blog', name: 'BlogExt', component: BlogExt },
    { path: 'blog/:slug', name: 'ArticleExt', component: ArticleExt, props: true },
    { path: 'newsletter/confirmation', name: 'NewsletterConfirmExt', component: NewsletterConfirmExt },
    { path: 'newsletter/desabonnement', name: 'NewsletterUnsubscribeExt', component: NewsletterUnsubscribeExt },
    { path: 'mentions-legales', name: 'LegalNoticeExt', component: LegalPageExt, props: { page: 'legal' } },
    { path: 'confidentialite', name: 'PrivacyExt', component: LegalPageExt, props: { page: 'privacy' } },
    { path: 'politique-cookies', name: 'CookiePolicyExt', component: LegalPageExt, props: { page: 'cookies' } },
    { path: 'not-found', name: 'NotFound', component: NotFoundExt, meta: { error404: true } },
  ],
};

export function registerCustomRoutes(router: Router): void {
  applyBrand();
  // Remove the generated routes first so their names can be reused by the public children.
  for (const name of ['Home', 'NotFound']) {
    if (router.hasRoute(name)) router.removeRoute(name);
  }
  router.addRoute(publicRoutes);
}
