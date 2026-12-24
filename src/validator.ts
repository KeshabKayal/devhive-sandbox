/**
 * Validates an email address string using a pragmatic regular expression,
 * trimming whitespace, and ensuring a maximum length of 254 characters.
 * 
 * @param input - The string to validate as an email address.
 * @returns boolean - True if valid, false otherwise.
 */
export function isValidEmail(input: unknown): boolean {
  if (typeof input !== 'string') {
    return false;
  }

  const trimmed = input.trim();

  if (trimmed.length === 0 || trimmed.length > 254) {
    return false;
  }

  // Pragmatic email regex covering standard formats while avoiding overly complex or invalid edge cases
  const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;

  return emailRegex.test(trimmed);
}
