"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.spamChecker = spamChecker;
const spam_json_1 = __importDefault(require("./spam.json"));
const spamWords = spam_json_1.default;
/**
 * Determines whether an input matches a spam word.
 * @param input User-provided text to inspect.
 * @param type Match type. Use `full` for an exact match or `part` for a substring match.
 * @returns `true` when no spam word matches, otherwise `false`.
 */
function spamChecker(input, type) {
    const fullMatch = type.toLowerCase().includes('full');
    return !spamWords.some((spamWord) => (fullMatch ? input === spamWord : input.includes(spamWord)));
}
