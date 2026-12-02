import { describe, expect, it } from 'vitest';
import { lessonNumber, toArabicDigits } from '@/lib/arabic';

describe('toArabicDigits', () => {
  it('converts Western digits to Arabic-Indic digits', () => {
    expect(toArabicDigits(18)).toBe('١٨');
    expect(toArabicDigits('4 من 18')).toBe('٤ من ١٨');
    expect(toArabicDigits(0)).toBe('٠');
  });
});

describe('lessonNumber', () => {
  it('uses a dash and wraps the number in an LTR isolate', () => {
    expect(lessonNumber('2.1')).toBe('⁦٢-١⁩');
  });
});
