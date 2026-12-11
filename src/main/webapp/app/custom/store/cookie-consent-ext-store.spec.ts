import { createPinia, setActivePinia } from 'pinia';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import CookieConsentExtService from '@/custom/services/cookie-consent-ext.service';

import { CONSENT_STORAGE_KEY, POLICY_VERSION, VISITOR_STORAGE_KEY, useCookieConsentExtStore } from './cookie-consent-ext-store';

const record = vi.spyOn(CookieConsentExtService.prototype, 'record').mockResolvedValue();

describe('cookie consent store', () => {
  beforeEach(() => {
    localStorage.clear();
    record.mockClear();
    setActivePinia(createPinia());
  });

  it('asks for a decision on the first visit', () => {
    expect(useCookieConsentExtStore().needsDecision).toBe(true);
  });

  it('stores an acceptance, records it and tells the page', () => {
    const listener = vi.fn();
    window.addEventListener('dv:consent', listener);
    const store = useCookieConsentExtStore();
    store.acceptAll();
    expect(store.needsDecision).toBe(false);
    expect(store.analyticsAllowed).toBe(true);
    expect(JSON.parse(localStorage.getItem(CONSENT_STORAGE_KEY)!).policyVersion).toBe(POLICY_VERSION);
    expect(record).toHaveBeenCalledWith(
      expect.objectContaining({ action: 'ACCEPT_ALL', analytics: true, visitorKey: localStorage.getItem(VISITOR_STORAGE_KEY) }),
    );
    expect((listener.mock.calls[0][0] as CustomEvent).detail).toEqual({ analytics: true, action: 'ACCEPT_ALL' });
    window.removeEventListener('dv:consent', listener);
  });

  it('keeps the same visitor key between decisions', () => {
    const store = useCookieConsentExtStore();
    store.rejectAll();
    store.save(true);
    const keys = record.mock.calls.map(c => c[0].visitorKey);
    expect(new Set(keys).size).toBe(1);
  });

  it('asks again after a withdrawal, a new policy or 13 months', () => {
    const store = useCookieConsentExtStore();
    store.save(false);
    store.withdraw();
    expect(store.needsDecision).toBe(true);
    expect(localStorage.getItem(CONSENT_STORAGE_KEY)).toBeNull();

    localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify({ analytics: true, policyVersion: 'old', at: new Date().toISOString() }));
    setActivePinia(createPinia());
    expect(useCookieConsentExtStore().needsDecision).toBe(true);

    const old = new Date(Date.now() - 1000 * 60 * 60 * 24 * 400).toISOString();
    localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify({ analytics: true, policyVersion: POLICY_VERSION, at: old }));
    setActivePinia(createPinia());
    expect(useCookieConsentExtStore().needsDecision).toBe(true);
  });

  it('opens and closes the preferences', () => {
    const store = useCookieConsentExtStore();
    store.openPreferences();
    expect(store.preferencesOpen).toBe(true);
    store.closePreferences();
    expect(store.preferencesOpen).toBe(false);
  });
});
