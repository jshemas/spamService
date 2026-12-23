import type { SpamOptions, SpamResult } from './lib/types';
import { checkSpam as runCheckSpam } from './lib/check-spam';
/**
 * Checks a string against the spam-word list.
 * @param options Input text and optional match type.
 * @returns A promise that resolves with the spam-check result.
 */
declare function spamCheck(options?: SpamOptions): Promise<SpamResult>;
declare const _default: typeof spamCheck & {
    checkSpam: typeof runCheckSpam;
};
export = _default;
