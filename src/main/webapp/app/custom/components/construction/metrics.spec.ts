import { describe, expect, it } from 'vitest';

import { HEDVIG_METRICS, baselineTop, guides, toUnits } from './metrics';

describe('Hedvig metrics', () => {
  it('places the baseline from the hhea ascent and descent', () => {
    // half-leading (1 - 1.34) / 2 = -0.17, plus the ascent 1.02
    expect(baselineTop()).toBeCloseTo(0.85, 5);
  });

  it('draws the five guides from top to bottom', () => {
    const lines = guides();
    expect(lines.map(l => l.name)).toEqual(['ascender', 'capHeight', 'xHeight', 'baseline', 'descender']);
    expect(lines.map(l => l.top)).toEqual([0.05, 0.15, 0.33, 0.85, 1.097]);
    expect(lines.find(l => l.name === 'xHeight')?.value).toBe(HEDVIG_METRICS.xHeight);
  });

  it('keeps only the baseline and the x-height when simplified', () => {
    expect(guides(true).map(l => l.name)).toEqual(['xHeight', 'baseline']);
  });

  it('converts a rendered width into font units', () => {
    expect(toUnits(78.7, 100)).toBe(787);
    expect(toUnits(10, 0)).toBe(0);
  });
});
