/**
 * Checks whether an input value is missing or empty.
 * @param input Value to validate.
 * @returns `true` when the value is missing or empty, otherwise `false`.
 */
export function validateVar(input: unknown): boolean {
  return typeof input !== 'string' || input.trim().length === 0;
}
