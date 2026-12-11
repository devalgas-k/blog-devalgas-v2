import { readFileSync, readdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

import { describe, expect, it } from 'vitest';
import { config } from '@vue/test-utils';
import { nextTick } from 'vue';

import en from '../../i18n/en/custom.json';
import fr from '../../i18n/fr/custom.json';

import { HOME_SECTIONS } from './layout/site-header-ext.component';
import SiteHeaderExt from './layout/site-header-ext.vue';
import AboutSectionExt from './pages/home/sections/about-section-ext.vue';
import { mountExt } from './testing/mount-ext';

// Every custom key used by the public site must exist in both languages, or the visitor sees the raw key.

const root = dirname(fileURLToPath(import.meta.url));
const sources = (readdirSync(root, { recursive: true }) as string[]).filter(
  file => /\.(vue|ts)$/.test(file) && !file.endsWith('.spec.ts') && !file.startsWith('testing'),
);
const literalKeys = [
  ...new Set(
    sources.flatMap(file =>
      [...readFileSync(`${root}/${file}`, 'utf8').matchAll(/['"`](custom\.[A-Za-z0-9_.]+)['"`]/g)].map(match => match[1]),
    ),
  ),
];

const lookup = (messages: object, key: string): unknown =>
  key
    .split('.')
    .reduce<unknown>((node, part) => (node && typeof node === 'object' ? (node as Record<string, unknown>)[part] : undefined), messages);

describe('custom translation keys', () => {
  it('finds the keys used by the public site', () => {
    expect(literalKeys.length).toBeGreaterThan(100);
  });

  it.each([
    ['fr', fr],
    ['en', en],
  ])('resolves every literal key in %s', (_, messages) => {
    expect(literalKeys.filter(key => lookup(messages, key) === undefined)).toEqual([]);
  });

  it.each([
    ['fr', fr],
    ['en', en],
  ])('resolves the navigation and language keys built at runtime in %s', (_, messages) => {
    const keys = [...HOME_SECTIONS, 'contact', 'blog']
      .map(id => `custom.nav.${id}`)
      .concat(['fr', 'en'].map(l => `custom.nav.languages.${l}`));
    expect(keys.filter(key => typeof lookup(messages, key) !== 'string')).toEqual([]);
  });
});

describe('translation bundle loaded by the application', () => {
  it.each(['fr', 'en'])('includes the custom messages in the %s bundle and renders no raw key', async lang => {
    // The same module that TranslationService imports at runtime (generated `i18n/<lang>/<lang>.js`).
    const bundle = (await import(`../../i18n/${lang}/${lang}.js`)).default;
    expect(lookup(bundle, 'custom.nav.about')).toEqual(expect.any(String));
    expect(lookup(bundle, 'custom.home.about.welcome')).toEqual(expect.any(String));

    const header = await mountExt(SiteHeaderExt);
    const about = await mountExt(AboutSectionExt);
    // Render with exactly what the application loads, instead of the test messages.
    const shared = (config.global.plugins as unknown[]).find(p => typeof p === 'object' && p !== null && 'global' in p) as {
      global: { setLocaleMessage: (locale: string, messages: object) => void; locale: { value: string } };
    };
    shared.global.setLocaleMessage(lang, bundle);
    shared.global.locale.value = lang;
    await nextTick();
    expect(header.text() + about.text()).not.toMatch(/custom\.[a-zA-Z]+\.[a-zA-Z]/);
  });
});
