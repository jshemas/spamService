import type { SpamOptions, SpamResult } from './types';
/**
 * Checks a string against the spam-word list.
 * @param options Input text and optional match type.
 * @returns A promise that resolves with the spam-check result.
 * @throws An error when the input is missing or invalid.
 */
export declare function checkSpam(options: SpamOptions | undefined): Promise<SpamResult>;
