import spamData from './spam.json';

const spamWords = spamData as readonly string[];

/**
 * Determines whether an input matches a spam word.
 * @param input User-provided text to inspect.
 * @param type Match type. Use `full` for an exact match or `part` for a substring match.
 * @returns `true` when no spam word matches, otherwise `false`.
 */
export function spamChecker(input: string, type: string): boolean {
  const fullMatch = type.toLowerCase().includes('full');

  return !spamWords.some((spamWord) => (
    fullMatch ? input === spamWord : input.includes(spamWord)
  ));
}
