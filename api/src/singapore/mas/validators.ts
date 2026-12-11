/**
 * Validates Singapore ACRA Unique Entity Number (UEN) formats:
 * - Business (ROB): 8 digits + 1 letter (e.g. 53123456A)
 * - Local Company (ROC): 9 digits + 1 letter (e.g. 201912345K)
 * - Other entities: [TSR] + 2 digits + 2 letters + 4 digits + 1 letter (e.g. T08LL1234A)
 */
export function validateSingaporeUEN(raw: string): boolean {
  const clean = raw.trim().toUpperCase();
  return /^(?:\d{8}[A-Z]|\d{9}[A-Z]|[TSR]\d{2}[A-Z]{2}\d{4}[A-Z])$/.test(clean);
}

/**
 * Validates bank account digit sequences (rejects trivial all-same-digit placeholders).
 */
export function validateBankAccountDigits(raw: string): boolean {
  const digits = raw.replace(/\D/g, "");
  if (digits.length < 7 || digits.length > 16) return false;
  return !/^(\d)\1+$/.test(digits);
}
