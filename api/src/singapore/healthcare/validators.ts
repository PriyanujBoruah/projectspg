export { validateSingaporeNRIC } from "../../tokenizer/validators/south_east_asia";

/**
 * Validates Singapore Medical Council (SMC) Registration Number (MCR): M + 5 digits + 1 letter.
 */
export function validateMcrNumber(raw: string): boolean {
  return /^M\d{5}[A-Z]$/i.test(raw.trim());
}

/**
 * Validates Singapore Nursing Board (SNB) Registration Number: SNB + 6 digits + 1 letter.
 */
export function validateSnbNumber(raw: string): boolean {
  return /^SNB\d{6}[A-Z]$/i.test(raw.trim());
}
