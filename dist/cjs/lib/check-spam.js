"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.checkSpam = checkSpam;
const spam_checker_1 = require("./spam-checker");
const validation_1 = require("./validation");
/**
 * Checks a string against the spam-word list.
 * @param options Input text and optional match type.
 * @returns A promise that resolves with the spam-check result.
 * @throws An error when the input is missing or invalid.
 */
function checkSpam(options) {
    const input = options?.string;
    if (typeof input !== 'string' || options === undefined || (0, validation_1.validateVar)(input)) {
        return Promise.reject(new Error('No String Input'));
    }
    const matchType = typeof options.type === 'string' && options.type.trim().length > 0
        ? options.type
        : 'part';
    const spam = !(0, spam_checker_1.spamChecker)(input, matchType);
    return Promise.resolve({ spam });
}
