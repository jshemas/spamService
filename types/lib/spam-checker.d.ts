/**
 * Determines whether an input matches a spam word.
 * @param input User-provided text to inspect.
 * @param type Match type. Use `full` for an exact match or `part` for a substring match.
 * @returns `true` when no spam word matches, otherwise `false`.
 */
export declare function spamChecker(input: string, type: string): boolean;
