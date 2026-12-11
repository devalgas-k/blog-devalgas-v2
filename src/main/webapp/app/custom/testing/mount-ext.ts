import { type Component } from 'vue';
import { createI18n } from 'vue-i18n';
import { type Router, createMemoryHistory, createRouter } from 'vue-router';

import { createTestingPinia } from '@pinia/testing';
import { type MountingOptions, config, mount } from '@vue/test-utils';

import fr from '../../../i18n/fr/custom.json';

const Empty = { template: '<div />' };

/** Router with the public route names, for components that render router links. */
export const createTestRouter = (): Router =>
  createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/', name: 'Home', component: Empty },
      { path: '/blog', name: 'BlogExt', component: Empty },
      { path: '/blog/:slug', name: 'ArticleExt', component: Empty },
      { path: '/mentions-legales', name: 'LegalNoticeExt', component: Empty },
      { path: '/confidentialite', name: 'PrivacyExt', component: Empty },
      { path: '/politique-cookies', name: 'CookiePolicyExt', component: Empty },
      { path: '/not-found', name: 'NotFound', component: Empty },
      { path: '/article', name: 'Article', component: Empty },
    ],
  });

const messages = () => ({
  fr: {
    ...fr,
    blogDevalgasApp: {
      ContactSubject: { REGIE: 'Mission en régie', SITE_VITRINE: 'Site vitrine', APPLICATION_WEB: 'Application web' },
      TechnologyCategory: { BACKEND: 'Backend', FRONTEND: 'Frontend', DATABASE: 'Base de données' },
      ProjectStatus: { COMPLETED: 'Terminé', IN_PROGRESS: 'En cours' },
    },
  },
});

export const createTestI18n = () =>
  createI18n({ legacy: false, locale: 'fr', missingWarn: false, fallbackWarn: false, messages: messages() });

type I18nPlugin = ReturnType<typeof createTestI18n>;

/** Reuses the i18n plugin installed by the generated test setup (a second install only adds warnings). */
const sharedI18n = (): I18nPlugin | null => {
  const plugin = (config.global.plugins as unknown[]).find(p => typeof p === 'object' && p !== null && 'global' in p) as
    I18nPlugin | undefined;
  if (!plugin) return null;
  plugin.global.setLocaleMessage('fr', messages().fr as never);
  (plugin.global.locale as unknown as { value: string }).value = 'fr';
  return plugin;
};

/** Mounts a public component with the French custom messages, a memory router, a testing Pinia and stubbed icons. */
export async function mountExt<T extends Component>(
  component: T,
  options: MountingOptions<any> & { router?: Router; stubActions?: boolean } = {},
) {
  const router = options.router ?? createTestRouter();
  if (router.currentRoute.value.matched.length === 0) {
    await router.push('/');
    await router.isReady();
  }
  const { stubActions = false, ...rest } = options;
  return mount(component as any, {
    attachTo: document.body,
    ...rest,
    global: {
      plugins: [...(sharedI18n() ? [] : [createTestI18n()]), router, createTestingPinia({ stubActions }), ...(rest.global?.plugins ?? [])],
      stubs: { 'font-awesome-icon': true, ...(rest.global?.stubs ?? {}) },
      provide: rest.global?.provide,
    },
  });
}
