import { computed, ref } from 'vue';

import { defineStore } from 'pinia';

import { type ICookieConsentRequest } from '@/custom/model/public.model';
import CookieConsentExtService from '@/custom/services/cookie-consent-ext.service';

export const POLICY_VERSION = '2026-12';
export const CONSENT_STORAGE_KEY = 'dv-cookie-consent';
export const VISITOR_STORAGE_KEY = 'dv-visitor-key';
const MAX_AGE_MS = 1000 * 60 * 60 * 24 * 395; // about 13 months (CNIL)

export interface ConsentDecision {
  analytics: boolean;
  policyVersion: string;
  at: string;
}

const readDecision = (): ConsentDecision | null => {
  try {
    const raw = localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const value = JSON.parse(raw) as ConsentDecision;
    if (value.policyVersion !== POLICY_VERSION) return null;
    if (Date.now() - new Date(value.at).getTime() > MAX_AGE_MS) return null;
    return value;
  } catch {
    return null;
  }
};

const visitorKey = (): string => {
  let key = localStorage.getItem(VISITOR_STORAGE_KEY);
  if (!key) {
    key = globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    localStorage.setItem(VISITOR_STORAGE_KEY, key);
  }
  return key;
};

/** Cookie consent shared by the banner, the preferences dialog and the footer (CTD 1 F.7). */
export const useCookieConsentExtStore = defineStore('dvCookieConsent', () => {
  const service = new CookieConsentExtService();
  const decision = ref<ConsentDecision | null>(readDecision());
  const preferencesOpen = ref(false);

  const needsDecision = computed(() => decision.value === null);
  const analyticsAllowed = computed(() => decision.value?.analytics === true);

  const apply = (analytics: boolean, action: ICookieConsentRequest['action']) => {
    const value: ConsentDecision = { analytics, policyVersion: POLICY_VERSION, at: new Date().toISOString() };
    if (action === 'WITHDRAW') {
      localStorage.removeItem(CONSENT_STORAGE_KEY);
      decision.value = null;
    } else {
      localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(value));
      decision.value = value;
    }
    window.dispatchEvent(new CustomEvent('dv:consent', { detail: { analytics: action !== 'WITHDRAW' && analytics, action } }));
    void service.record({ visitorKey: visitorKey(), policyVersion: POLICY_VERSION, analytics, action });
  };

  return {
    decision,
    preferencesOpen,
    needsDecision,
    analyticsAllowed,
    acceptAll: () => apply(true, 'ACCEPT_ALL'),
    rejectAll: () => apply(false, 'REJECT_OPTIONAL'),
    save: (analytics: boolean) => apply(analytics, 'CUSTOMIZE'),
    withdraw: () => apply(false, 'WITHDRAW'),
    openPreferences: () => {
      preferencesOpen.value = true;
    },
    closePreferences: () => {
      preferencesOpen.value = false;
    },
  };
});
