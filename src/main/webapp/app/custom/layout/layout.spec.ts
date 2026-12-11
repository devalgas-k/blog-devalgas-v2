import { nextTick, ref } from 'vue';

import { flushPromises } from '@vue/test-utils';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { useLoginModal } from '@/account/login-modal';
import { useLoginRequest } from '@/custom/composables/login-request';
import { useCookieConsentExtStore } from '@/custom/store/cookie-consent-ext-store';
import { createTestRouter, mountExt } from '@/custom/testing/mount-ext';

import LanguageSwitchExt from './language-switch-ext.vue';
import { useAccountStore } from '@/shared/config/store/account-store';

import { ADMIN_CLASS, PUBLIC_CLASSES } from './public-layout-ext.component';
import PublicLayoutExt from './public-layout-ext.vue';
import SiteFooterExt from './site-footer-ext.vue';
import SiteHeaderExt from './site-header-ext.vue';

afterEach(() => {
  document.body.innerHTML = '';
  document.documentElement.className = '';
});

describe('SiteHeaderExt', () => {
  it('links the sections of the home page and the blog', async () => {
    const wrapper = await mountExt(SiteHeaderExt);
    const nav = wrapper.get('.dv-header__nav');
    expect(nav.attributes('aria-label')).toBe('Navigation principale');
    expect(nav.findAll('a').map(a => a.attributes('href'))).toEqual(['/#about', '/#skills', '/#services', '/#projects', '/blog']);
    expect(wrapper.get('.dv-header__brand').attributes('aria-label')).toBe('Devalgas, accueil');
    expect(wrapper.get('.dv-header__brand img').attributes('alt')).toBe('');
  });

  it('offers the sign-in next to the contact button to a visitor only', async () => {
    const wrapper = await mountExt(SiteHeaderExt);
    const login = wrapper.get('.dv-header__tools .dv-header__login');
    expect(login.text()).toBe('Se connecter');
    await login.trigger('click');
    expect(useLoginModal().loginModalOpen).toBe(true);

    useAccountStore().userIdentity = { login: 'admin' } as any;
    await nextTick();
    expect(wrapper.find('.dv-header__login').exists()).toBe(false);
  });

  it('opens the mobile menu, traps the focus and closes with Escape', async () => {
    const wrapper = await mountExt(SiteHeaderExt);
    const button = wrapper.get('.dv-header__menu-button');
    await button.trigger('click');
    await flushPromises();
    expect(button.attributes('aria-expanded')).toBe('true');
    expect(wrapper.get('#dv-menu').attributes('hidden')).toBeUndefined();
    expect(document.documentElement.classList.contains('dv-menu-open')).toBe(true);
    expect(wrapper.emitted('menu')![0]).toEqual([true]);
    expect((document.activeElement as HTMLElement).textContent?.trim()).toBe('À propos');

    const links = wrapper.get('#dv-menu').findAll('a, button');
    (links[links.length - 1].element as HTMLElement).focus();
    await wrapper.get('header').trigger('keydown', { key: 'Tab' });
    expect(document.activeElement).toBe(button.element);

    await wrapper.get('header').trigger('keydown', { key: 'Escape' });
    await flushPromises();
    expect(button.attributes('aria-expanded')).toBe('false');
    expect(document.activeElement).toBe(button.element);
    expect(document.documentElement.classList.contains('dv-menu-open')).toBe(false);
  });

  it('marks the blog as the current page on an article', async () => {
    const router = createTestRouter();
    await router.push('/blog/x');
    const wrapper = await mountExt(SiteHeaderExt, { router });
    expect(wrapper.get('.dv-header__nav a[href="/blog"]').attributes('aria-current')).toBe('page');
  });
});

describe('LanguageSwitchExt', () => {
  it('calls the generated changeLanguage', async () => {
    const changeLanguage = vi.fn();
    const wrapper = await mountExt(LanguageSwitchExt, { global: { provide: { changeLanguage, currentLanguage: ref('fr') } } });
    const [fr, en] = wrapper.findAll('button');
    expect(fr.attributes('aria-pressed')).toBe('true');
    expect(en.attributes('lang')).toBe('en');
    await en.trigger('click');
    expect(changeLanguage).toHaveBeenCalledWith('en');
  });
});

describe('SiteFooterExt', () => {
  it('opens the cookie preferences and the login dialog', async () => {
    const wrapper = await mountExt(SiteFooterExt);
    const cookies = useCookieConsentExtStore();
    await wrapper
      .findAll('button')
      .find(b => b.text() === 'Gestion des cookies')!
      .trigger('click');
    expect(cookies.preferencesOpen).toBe(true);
    await wrapper
      .findAll('button')
      .find(b => b.text() === 'Espace d’administration')!
      .trigger('click');
    expect(useLoginModal().loginModalOpen).toBe(true);
    expect(wrapper.text()).toContain(`© ${new Date().getFullYear()} Devalgas`);
  });
});

describe('PublicLayoutExt', () => {
  it('switches the page to the public shell while mounted', async () => {
    const wrapper = await mountExt(PublicLayoutExt, {
      global: { stubs: { SiteHeaderExt: true, SiteFooterExt: true, CookieBannerExt: true, CookiePreferencesExt: true } },
    });
    expect(PUBLIC_CLASSES.every(c => document.documentElement.classList.contains(c))).toBe(true);
    expect(wrapper.get('.dv-skip-link').attributes('href')).toBe('#contenu');
    expect(wrapper.get('main').attributes('tabindex')).toBe('-1');
    expect(document.getElementById('dv-font-preload')?.getAttribute('as')).toBe('font');
    wrapper.unmount();
    expect(document.documentElement.classList.contains('dv-public')).toBe(false);
  });

  it('keeps the generated navbar for a signed-in user', async () => {
    const wrapper = await mountExt(PublicLayoutExt, {
      global: { stubs: { SiteHeaderExt: true, SiteFooterExt: true, CookieBannerExt: true, CookiePreferencesExt: true } },
    });
    expect(document.documentElement.classList.contains(ADMIN_CLASS)).toBe(false);
    useAccountStore().userIdentity = { login: 'admin', authorities: ['ROLE_ADMIN'] } as any;
    await nextTick();
    expect(document.documentElement.classList.contains(ADMIN_CLASS)).toBe(true);
    wrapper.unmount();
    expect(document.documentElement.classList.contains(ADMIN_CLASS)).toBe(false);
  });

  it('keeps the generated sign-in closed unless the visitor asked for it', async () => {
    const wrapper = await mountExt(PublicLayoutExt, {
      global: { stubs: { SiteHeaderExt: true, SiteFooterExt: true, CookieBannerExt: true, CookiePreferencesExt: true } },
    });
    const modal = useLoginModal();
    // What the generated 401 handler does when a stale token is rejected.
    modal.showLogin();
    expect(modal.loginModalOpen).toBe(false);

    useLoginRequest().requestLogin();
    expect(modal.loginModalOpen).toBe(true);
    modal.hideLogin();
    modal.showLogin();
    expect(modal.loginModalOpen).toBe(false);
    wrapper.unmount();
  });

  it('focuses the main region after a navigation', async () => {
    const router = createTestRouter();
    const wrapper = await mountExt(PublicLayoutExt, {
      router,
      global: { stubs: { SiteHeaderExt: true, SiteFooterExt: true, CookieBannerExt: true, CookiePreferencesExt: true } },
    });
    window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
    await router.push('/blog');
    await flushPromises();
    expect(document.activeElement).toBe(wrapper.get('main').element);
  });
});
