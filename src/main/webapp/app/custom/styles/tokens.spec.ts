import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import { describe, expect, it } from 'vitest';

// Bootswatch Solar palette (CTD 1 v1.1, D.3).
const SOLAR = [
  '#002b36',
  '#073642',
  '#586e75',
  '#839496',
  '#93a1a1',
  '#eee8d5',
  '#fdf6e3',
  '#b58900',
  '#cb4b16',
  '#d33682',
  '#2aa198',
  '#268bd2',
];
const read = (name: string) => readFileSync(fileURLToPath(new URL(name, import.meta.url)), 'utf8');

describe('design tokens', () => {
  it('only use Solar colours', () => {
    const colours =
      read('./_tokens.scss')
        .toLowerCase()
        .match(/#[0-9a-f]{3,8}\b/g) ?? [];
    expect(colours.length).toBeGreaterThan(10);
    expect(colours.filter(c => !SOLAR.includes(c))).toEqual([]);
  });

  it('keep literal colours out of the other public stylesheets', () => {
    for (const file of ['_base.scss', '_components.scss', '_construction.scss', '_prose.scss', '_shell.scss', 'public.scss']) {
      const withoutComments = read(`./${file}`)
        .replace(/\/\*[\s\S]*?\*\//g, '')
        .replace(/\/\/.*$/gm, '');
      expect(withoutComments.match(/#[0-9a-f]{3,8}\b|rgba?\(/gi), file).toBeNull();
    }
  });

  it('start the entry stylesheet with the Hallmark stamp', () => {
    expect(read('./public.scss').startsWith('/* Hallmark · shape:')).toBe(true);
  });
});
