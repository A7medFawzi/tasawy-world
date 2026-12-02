import { describe, expect, it } from 'vitest';
import { fitScale } from '@/components/Stage/Stage';

describe('fitScale', () => {
  it('fits the 1280×720 stage inside the box and keeps 16:9', () => {
    expect(fitScale(1280, 720)).toBe(1);
    expect(fitScale(1920, 1080)).toBe(1.5);
    expect(fitScale(390, 844)).toBeCloseTo(390 / 1280); // phone portrait: letterboxed top and bottom
    expect(fitScale(2000, 720)).toBe(1); // wide screen: letterboxed left and right
  });

  it('returns 0 for an empty box', () => {
    expect(fitScale(0, 720)).toBe(0);
  });
});
