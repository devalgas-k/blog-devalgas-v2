import { flushPromises } from '@vue/test-utils';
import { afterEach, describe, expect, it } from 'vitest';

import { useCookieConsentExtStore } from '@/custom/store/cookie-consent-ext-store';
import { mountExt } from '@/custom/testing/mount-ext';

import CookieBannerExt from './cookie-banner-ext.vue';
import CookiePreferencesExt from './cookie-preferences-ext.vue';

afterEach(() => {
  document.body.innerHTML = '';
  localStorage.clear();
});

describe('CookieBannerExt', () => {
  it('offers three equal choices and focuses its title', async () => {
    const wrapper = await mountExt(CookieBannerExt, { stubActions: true });
    await flushPromises();
    const region = wrapper.get('section');
    expect(region.attributes('aria-label')).toBe('Cookies');
    const buttons = wrapper.findAll('button');
    expect(buttons.map(b => b.text())).toEqual(['Tout refuser', 'Personnaliser', 'Tout accepter']);
    expect(new Set(buttons.map(b => b.classes().join(' '))).size).toBe(1);
    expect(document.activeElement?.tagName).toBe('H2');
    const store = useCookieConsentExtStore();
    await buttons[0].trigger('click');
    await buttons[1].trigger('click');
    await buttons[2].trigger('click');
    expect(store.rejectAll).toHaveBeenCalled();
    expect(store.openPreferences).toHaveBeenCalled();
    expect(store.acceptAll).toHaveBeenCalled();
  });

  it('disappears once a choice is made', async () => {
    const wrapper = await mountExt(CookieBannerExt);
    await wrapper.findAll('button')[0].trigger('click');
    await flushPromises();
    expect(wrapper.find('section').exists()).toBe(false);
  });
});

describe('CookiePreferencesExt', () => {
  it('saves the analytics choice and closes', async () => {
    const wrapper = await mountExt(CookiePreferencesExt, {
      global: { stubs: { 'b-modal': { template: '<div class="modal-stub"><slot /></div>' } } },
    });
    const store = useCookieConsentExtStore();
    store.openPreferences();
    await flushPromises();
    const switches = wrapper.findAll('[role="switch"]');
    expect(switches[0].attributes('disabled')).toBeDefined();
    await switches[1].trigger('click');
    await wrapper
      .findAll('button')
      .find(b => b.text() === 'Enregistrer mes préférences')!
      .trigger('click');
    expect(store.analyticsAllowed).toBe(true);
    expect(store.preferencesOpen).toBe(false);
    expect(wrapper.findAll('button').some(b => b.text() === 'Retirer mon consentement')).toBe(true);
  });
});
