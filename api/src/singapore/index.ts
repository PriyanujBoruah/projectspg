import { SG_PDPA_RULES } from "./pdpa/rules";
import { SG_MAS_RULES } from "./mas/rules";
import { SG_HEALTHCARE_RULES } from "./healthcare/rules";

export { SG_PDPA_RULES } from "./pdpa/rules";
export { SG_MAS_RULES } from "./mas/rules";
export { SG_HEALTHCARE_RULES } from "./healthcare/rules";

export const SINGAPORE_RULES = [
  ...SG_PDPA_RULES,
  ...SG_MAS_RULES,
  ...SG_HEALTHCARE_RULES,
];
