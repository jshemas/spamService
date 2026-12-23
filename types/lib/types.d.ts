/**
 * Options used to check an input for spam.
 */
export interface SpamOptions {
    string: string;
    type?: string;
}
/**
 * Successful spam-check result.
 */
export interface SpamResult {
    spam: boolean;
}
