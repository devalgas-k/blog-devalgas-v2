/**
 * Vertical metrics of Hedvig Letters Serif 400, read once from the font file shipped by
 * `@fontsource/hedvig-letters-serif` (hhea / OS/2 tables and glyph bounds, read with fontkit during CTR 1).
 * Nothing here is estimated.
 */
export const HEDVIG_METRICS = {
  unitsPerEm: 1000,
  hheaAscent: 1020,
  hheaDescent: -320,
  ascender: 800, // top of "d"
  capHeight: 700,
  xHeight: 520,
  baseline: 0,
  descender: -247, // bottom of "p"
} as const;

export type GuideName = 'ascender' | 'capHeight' | 'xHeight' | 'baseline' | 'descender';

export interface Guide {
  name: GuideName;
  value: number;
  /** distance from the top of a line box whose line-height is 1, in em */
  top: number;
}

/** Baseline position in a `line-height: 1` box: half-leading + ascent. */
export const baselineTop = (m = HEDVIG_METRICS): number => {
  const contentHeight = (m.hheaAscent - m.hheaDescent) / m.unitsPerEm;
  const halfLeading = (1 - contentHeight) / 2;
  return halfLeading + m.hheaAscent / m.unitsPerEm;
};

export const guides = (simplified = false, m = HEDVIG_METRICS): Guide[] => {
  const base = baselineTop(m);
  const all: Guide[] = (['ascender', 'capHeight', 'xHeight', 'baseline', 'descender'] as GuideName[]).map(name => ({
    name,
    value: m[name],
    top: Number((base - m[name] / m.unitsPerEm).toFixed(4)),
  }));
  return simplified ? all.filter(g => g.name === 'xHeight' || g.name === 'baseline') : all;
};

/** Advance width in font units from a rendered width in px. */
export const toUnits = (widthPx: number, fontSizePx: number, m = HEDVIG_METRICS): number =>
  fontSizePx > 0 ? Math.round((widthPx / fontSizePx) * m.unitsPerEm) : 0;
