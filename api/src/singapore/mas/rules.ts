import { Rule } from "../../tokenizer/patterns/types";
import { validateSingaporeUEN, validateBankAccountDigits } from "./validators";

/**
 * Singapore MAS (Monetary Authority of Singapore — TRM / Notice 626) Compliance Ruleset
 * Covers ACRA UEN, SG SWIFT/BIC codes, DBS/OCBC/UOB/FAST/GIRO bank accounts, PayNow UEN, and MAS licenses.
 */
export const SG_MAS_RULES: Rule[] = [
  {
    id: "RULE_SG_MAS_UEN",
    type: "SG_MAS_UEN",
    category: "sg_mas",
    pattern: /\b(?:\d{9}[A-Z]|[TSR]\d{2}[A-Z]{2}\d{4}[A-Z]|\d{8}[A-Z])\b/g,
    tokenPrefix: "UEN",
    validator: (uen) => validateSingaporeUEN(uen),
    priority: 10,
  },
  {
    id: "RULE_SG_MAS_SWIFT",
    type: "SG_MAS_SWIFT",
    category: "sg_mas",
    pattern: /\b[A-Z]{4}SG[A-Z0-9]{2}(?:[A-Z0-9]{3})?\b/g,
    tokenPrefix: "SG_SWIFT",
    priority: 11,
  },
  {
    id: "RULE_SG_MAS_BANK_ACCT",
    type: "SG_MAS_BANK_ACCT",
    category: "sg_mas",
    pattern: /\b(?:DBS|OCBC|UOB|POSB|GIRO|FAST|Account\s*(?:No|Number|#)?|Acct\s*(?:No|#)?)\s*[:#-]?\s*(\d{3}[-\s]?\d{5,7}[-\s]?\d{1,2}|\d{9,14})\b/gi,
    tokenPrefix: "SG_BANK_ACCT",
    validator: (acct) => validateBankAccountDigits(acct),
    priority: 12,
  },
  {
    id: "RULE_SG_MAS_PAYNOW_UEN",
    type: "SG_MAS_PAYNOW_UEN",
    category: "sg_mas",
    pattern: /\bPayNow\s*(?:UEN|ID|Proxy)?\s*[:#-]?\s*([TSR]?\d{8,9}[A-Z](?:[A-Z0-9]{3})?)\b/gi,
    tokenPrefix: "PAYNOW_ID",
    priority: 13,
  },
  {
    id: "RULE_SG_MAS_LICENSE",
    type: "SG_MAS_LICENSE",
    category: "sg_mas",
    pattern: /\b(?:CMS\d{6}|MAS[-\s]?(?:LIC|FI)[-\s]?\d{4,8})\b/gi,
    tokenPrefix: "MAS_LICENSE",
    priority: 14,
  },
];
