import { spamChecker } from './spam-checker';
import { validateVar } from './validation';
import type {
  SpamOptions,
  SpamResult,
} from './types';

/**
 * Checks a string against the spam-word list.
 * @param options Input text and optional match type.
 * @returns A promise that resolves with the spam-check result.
 * @throws An error when the input is missing or invalid.
 */
export function checkSpam(options: SpamOptions | undefined): Promise<SpamResult> {
  const input = options?.string;

  if (typeof input !== 'string' || options === undefined || validateVar(input)) {
    return Promise.reject(new Error('No String Input'));
  }

  const matchType = typeof options.type === 'string' && options.type.trim().length > 0
    ? options.type
    : 'part';
  const spam = !spamChecker(input, matchType);

  return Promise.resolve({ spam });
}
