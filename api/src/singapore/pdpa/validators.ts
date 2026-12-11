export { validateSingaporeNRIC } from "../../tokenizer/validators/south_east_asia";

/**
 * Validates Singapore +65 or standalone 8-digit mobile/landline phone numbers (starting with 6, 8, or 9).
 */
export function validateSingaporePhone(raw: string): boolean {
  const digits = raw.replace(/\D/g, "");
  const local = digits.startsWith("65") && digits.length === 10 ? digits.slice(2) : digits;
  return /^[689]\d{7}$/.test(local);
}

/**
 * Validates Singapore 6-digit postal codes (sector codes 01 through 82).
 */
export function validateSingaporePostalCode(raw: string): boolean {
  const match = raw.match(/\b(\d{6})\b/);
  if (!match) return false;
  const sector = parseInt(match[1].slice(0, 2), 10);
  return sector >= 1 && sector <= 82;
}

/**
 * Validates Singapore LTA vehicle registration plates (1-4 digits, non-zero, valid prefix + suffix letter).
 */
export function validateSingaporeVehiclePlate(raw: string): boolean {
  const clean = raw.trim().toUpperCase().replace(/\s+/g, "");
  const match = clean.match(/^(?:S[A-Z]{1,2}|G[A-Z]{1,2}|F[A-Z]{1,2}|QX|SH)(\d{1,4})[A-Z]$/);
  if (!match) return false;
  return parseInt(match[1], 10) > 0;
}
