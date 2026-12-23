"use strict";
const check_spam_1 = require("./lib/check-spam");
/**
 * Checks a string against the spam-word list.
 * @param options Input text and optional match type.
 * @returns A promise that resolves with the spam-check result.
 */
function spamCheck(options) {
    return (0, check_spam_1.checkSpam)(options);
}
module.exports = Object.assign(spamCheck, {
    checkSpam: check_spam_1.checkSpam,
});
