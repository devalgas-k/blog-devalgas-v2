import { describe, expect, it } from 'vitest';

import { formatDate, formatPrice, formatYear, slugify } from './format';
import { hideOnError, mediaUrl } from './media-url';

describe('format helpers', () => {
  it('formats a date in the visitor language and ignores invalid values', () => {
    expect(formatDate('2026-12-11T10:00:00Z', 'fr')).toBe('11 décembre 2026');
    expect(formatDate('nope', 'fr')).toBe('');
    expect(formatDate(null, 'fr')).toBe('');
  });

  it('keeps the year of an ISO date', () => {
    expect(formatYear('2024-03-01')).toBe('2024');
    expect(formatYear(undefined)).toBe('');
  });

  it('formats a price without decimals and defaults to euros', () => {
    expect(formatPrice(1500, null, 'fr').replace(/\s/g, ' ')).toBe('1 500 €');
  });

  it('slugifies accented headings', () => {
    expect(slugify('  Éviter les régressions !  ')).toBe('eviter-les-regressions');
  });
});

describe('mediaUrl', () => {
  it('keeps https URLs, maps paths to content/media and refuses other schemes', () => {
    expect(mediaUrl('https://cdn.example.org/a.png')).toBe('https://cdn.example.org/a.png');
    expect(mediaUrl('/covers/a.png')).toBe('/content/media/covers/a.png');
    expect(mediaUrl('content/media/a.png')).toBe('/content/media/a.png');
    expect(mediaUrl('javascript:alert(1)')).toBeNull();
    expect(mediaUrl('   ')).toBeNull();
  });

  it('hides a broken image', () => {
    const img = document.createElement('img');
    hideOnError({ target: img } as unknown as Event);
    expect(img.hidden).toBe(true);
  });
});
