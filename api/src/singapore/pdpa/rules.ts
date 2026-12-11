import { Rule } from "../../tokenizer/patterns/types";
import {
  validateSingaporeNRIC,
  validateSingaporePhone,
  validateSingaporePostalCode,
  validateSingaporeVehiclePlate,
} from "./validators";

/**
 * Singapore PDPA (Personal Data Protection Act 2012) Compliance Ruleset
 * Covers direct identifiers and quasi-identifiers under Section 2(1) & PDPC GenAI Guidelines:
 * NRIC/FIN, Work Passes, CPF/IRAS IDs, SG Passports, +65 & 8-digit SG phones,
 * HDB/condo/street addresses, 6-digit postal codes, DOB, and LTA vehicle plates.
 */
export const SG_PDPA_RULES: Rule[] = [
  {
    id: "RULE_SG_PDPA_NRIC",
    type: "SG_PDPA_NRIC",
    category: "sg_pdpa",
    pattern: /\b[STFGM]\d{7}[A-Z]\b/gi,
    tokenPrefix: "NRIC",
    validator: (nric) => validateSingaporeNRIC(nric),
    priority: 10,
  },
  {
    id: "RULE_SG_PDPA_WORK_PASS",
    type: "SG_PDPA_WORK_PASS",
    category: "sg_pdpa",
    pattern: /\b(?:Employment\s*Pass|EP|S\s*Pass|Work\s*Permit|WP|Dependant'?s?\s*Pass|DP|LTVP)\s*(?:No|Number|ID|#)?\s*[:#-]?\s*([FGMS]\d{7}[A-Z]|[A-Z0-9]{7,12})\b/gi,
    tokenPrefix: "SG_WORK_PASS",
    priority: 11,
  },
  {
    id: "RULE_SG_PDPA_CPF_IRAS",
    type: "SG_PDPA_CPF_IRAS",
    category: "sg_pdpa",
    pattern: /\b(?:CPF|IRAS|Tax\s*Ref(?:erence)?)\s*(?:Account|Acct|No|Number|ID|#)?\s*[:#-]?\s*([STFGM]\d{7}[A-Z]|\d{8,12})\b/gi,
    tokenPrefix: "SG_GOV_ACCT",
    priority: 11,
  },
  {
    id: "RULE_SG_PDPA_PASSPORT",
    type: "SG_PDPA_PASSPORT",
    category: "sg_pdpa",
    pattern: /\b(?:SG\s*Passport|Passport\s*(?:No|Number|#)?)\s*[:#-]?\s*([EK]\d{7}[A-Z])\b/gi,
    tokenPrefix: "SG_PASSPORT",
    priority: 12,
  },
  {
    id: "RULE_SG_PDPA_ADDRESS",
    type: "SG_PDPA_ADDRESS",
    category: "sg_pdpa",
    pattern: /\b(?:Apt\s*)?(?:Blk|Block)\s*\d{1,4}[A-Z]?\s+[A-Za-z0-9\s.'-]{2,45}?(?:Street|St|Avenue|Ave|Road|Rd|Drive|Dr|Crescent|Cres|Walk|Way|Link|Close|Lane|Ln|Place|Pl|Green|Rise|Terrace|Park|View|Ring|Loop|Central|North|South|East|West)(?:\s+\d{1,2})?(?:\s+#\d{2,3}-\d{2,5})?\b|\b\d{1,4}[A-Z]?\s+(?:Jalan|Lorong|Bukit)\s+[A-Za-z0-9\s.'-]{2,35}?(?:\s+#\d{2,3}-\d{2,5})?\b|(?:^|\s)(#\d{2,3}-\d{2,5})\b/gi,
    tokenPrefix: "SG_ADDRESS",
    priority: 13,
  },
  {
    id: "RULE_SG_PDPA_PHONE",
    type: "SG_PDPA_PHONE",
    category: "sg_pdpa",
    pattern: /(?:\+65[\s-]?)([689]\d{3}[\s-]?\d{4})\b|(?:HP|Tel|Mobile|Phone)\s*[:#-]?\s*((?:\+?65[\s-]?)?[689]\d{3}[\s-]?\d{4})\b|(?<![\d-])([689]\d{3}[\s-]?\d{4})(?![\d-])/gi,
    tokenPrefix: "SG_PHONE",
    validator: (phone) => validateSingaporePhone(phone),
    priority: 14,
  },
  {
    id: "RULE_SG_PDPA_POSTAL",
    type: "SG_PDPA_POSTAL",
    category: "sg_pdpa",
    pattern: /\b(?:Singapore|S\(?|Postal(?:\s*Code)?)\s*[:#-]?\s*(\d{6})\)?\b/gi,
    tokenPrefix: "SG_POSTAL",
    validator: (postal) => validateSingaporePostalCode(postal),
    priority: 15,
  },
  {
    id: "RULE_SG_PDPA_DOB",
    type: "SG_PDPA_DOB",
    category: "sg_pdpa",
    pattern: /\b(?:DOB|D\.O\.B|Date\s+of\s+Birth|Birth\s*Date|Born\s*(?:on)?)\s*[:#-]?\s*(\d{1,2}[\/-]\d{1,2}[\/-]\d{2,4}|\d{4}[\/-]\d{1,2}[\/-]\d{1,2}|\d{1,2}\s+(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)[a-z]*\s+\d{2,4})\b/gi,
    tokenPrefix: "SG_DOB",
    priority: 16,
  },
  {
    id: "RULE_SG_PDPA_VEHICLE",
    type: "SG_PDPA_VEHICLE",
    category: "sg_pdpa",
    pattern: /\b(?:S[A-Z]{1,2}|G[A-Z]{1,2}|F[A-Z]{1,2}|QX|SH)\d{1,4}[A-Z]\b/g,
    tokenPrefix: "SG_VEHICLE",
    validator: (plate) => validateSingaporeVehiclePlate(plate),
    priority: 17,
  },
];
