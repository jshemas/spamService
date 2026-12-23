"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateVar = validateVar;
/**
 * Checks whether an input value is missing or empty.
 * @param input Value to validate.
 * @returns `true` when the value is missing or empty, otherwise `false`.
 */
function validateVar(input) {
    return typeof input !== 'string' || input.trim().length === 0;
}
