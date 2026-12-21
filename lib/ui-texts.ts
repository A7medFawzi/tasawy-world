import texts from '@/content/ui/texts.json';

/**
 * UI texts outside the lessons (offline play, install card, account pointer). They come from the scripts
 * doc's «نصوص الشاشة» table through `npm run import-lessons` (content/ui/texts.json): never typed here.
 */
export function uiText(board: string, where: string, index = 0): string {
  const value = (texts as Record<string, Record<string, string[]>>)[board]?.[where]?.[index];
  if (value === undefined) throw new Error(`Missing UI text ${board} / ${where} / ${index}: add it to «نصوص الشاشة» in the scripts doc`);
  return value;
}
