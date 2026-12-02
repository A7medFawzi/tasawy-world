const ARABIC_INDIC = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];

/** Replaces Western digits with Arabic-Indic digits: "18" → "١٨". */
export function toArabicDigits(value: number | string): string {
  return String(value).replace(/[0-9]/g, (d) => ARABIC_INDIC[Number(d)]!);
}

const LRI = '⁦'; // LEFT-TO-RIGHT ISOLATE
const PDI = '⁩'; // POP DIRECTIONAL ISOLATE

/**
 * Lesson number for Arabic UI: "2.1" → "⁦٢-١⁩".
 * Wrapped in an LTR isolate so it never flips to «١-٢» inside RTL text (decisions log).
 */
export function lessonNumber(number: string): string {
  return `${LRI}${toArabicDigits(number.replace('.', '-'))}${PDI}`;
}
