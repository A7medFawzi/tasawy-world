import { Fragment } from 'react';

/** A run of maths symbols, with the numbers between them: «+», «3×3», «2 + 3 = 5». */
const SYMBOL_RUN = /((?:[0-9٠-٩]+\s*)?[+=×÷−<>]+(?:\s*[0-9٠-٩]+(?:\s*[+=×÷−<>]+)?)*)/g;

/**
 * Keeps symbols in their left-to-right order inside Arabic text: in «علامة +!» the «!» must not
 * jump over the «+». The text itself is unchanged; Arabic punctuation stays outside the <bdi>.
 */
export function ltr(text: string | null | undefined) {
  if (!text) return text;
  const parts = text.split(SYMBOL_RUN);
  if (parts.length === 1) return text;
  return parts.map((part, i) => (i % 2 ? <bdi key={i} dir="ltr">{part}</bdi> : <Fragment key={i}>{part}</Fragment>));
}
