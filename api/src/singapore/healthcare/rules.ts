import { Rule } from "../../tokenizer/patterns/types";
import { validateSingaporeNRIC, validateMcrNumber, validateSnbNumber } from "./validators";

/**
 * Singapore Healthcare Sector (MOH / HCSA / NEHR) Compliance Ruleset
 * Covers Patient NRIC/FIN, Hospital MRNs, Doctor MCR / Nurse SNB IDs, CHAS/MediSave IDs, and Ward/Bed info.
 */
export const SG_HEALTHCARE_RULES: Rule[] = [
  {
    id: "RULE_SG_HC_NRIC",
    type: "SG_HC_NRIC",
    category: "sg_healthcare",
    pattern: /\b[STFGM]\d{7}[A-Z]\b/gi,
    tokenPrefix: "NRIC",
    validator: (nric) => validateSingaporeNRIC(nric),
    priority: 10,
  },
  {
    id: "RULE_SG_HC_MRN",
    type: "SG_HC_MRN",
    category: "sg_healthcare",
    pattern: /\b(?:MRN|HRN|Patient\s*ID|Case\s*No)\s*[:#-]?\s*([A-Z]{0,3}\d{6,10}[A-Z]?)\b/gi,
    tokenPrefix: "SG_MRN",
    priority: 11,
  },
  {
    id: "RULE_SG_HC_MCR",
    type: "SG_HC_MCR",
    category: "sg_healthcare",
    pattern: /\bM\d{5}[A-Z]\b/g,
    tokenPrefix: "SG_MCR",
    validator: (mcr) => validateMcrNumber(mcr),
    priority: 12,
  },
  {
    id: "RULE_SG_HC_SNB",
    type: "SG_HC_SNB",
    category: "sg_healthcare",
    pattern: /\bSNB\d{6}[A-Z]\b/gi,
    tokenPrefix: "SG_SNB",
    validator: (snb) => validateSnbNumber(snb),
    priority: 12,
  },
  {
    id: "RULE_SG_HC_CHAS",
    type: "SG_HC_CHAS",
    category: "sg_healthcare",
    pattern: /\b(?:CHAS|MediSave|MediShield|Pioneer|Merdeka)\s*(?:Card|ID|No|#)?\s*[:#-]?\s*([A-Z0-9]{6,14})\b/gi,
    tokenPrefix: "SG_HEALTH_CARD",
    priority: 13,
  },
  {
    id: "RULE_SG_HC_WARD",
    type: "SG_HC_WARD",
    category: "sg_healthcare",
    pattern: /\bWard\s*\d{1,3}[A-Z]?(?:,?\s*Bed\s*\d{1,3})?\b/gi,
    tokenPrefix: "SG_WARD",
    priority: 15,
  },
];
