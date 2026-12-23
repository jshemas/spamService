import type {
  SpamOptions,
  SpamResult,
} from './lib/types';
import { checkSpam as runCheckSpam } from './lib/check-spam';

/**
 * Checks a string against the spam-word list.
 * @param options Input text and optional match type.
 * @returns A promise that resolves with the spam-check result.
 */
function spamCheck(options?: SpamOptions): Promise<SpamResult> {
  return runCheckSpam(options);
}

export = Object.assign(spamCheck, {
  checkSpam: runCheckSpam,
});
