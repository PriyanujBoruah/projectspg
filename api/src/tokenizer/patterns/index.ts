import {
  CanonicalCategory,
  Rule,
  EntityRule,
  CANONICAL_PACK_IDS,
  CANONICAL_PACK_ALIASES,
} from "./types";

import { GLOBAL_RULES } from "./global";
import { SOUTH_EAST_ASIA_RULES } from "./south_east_asia";
import { ASIA_NON_SEA_RULES } from "./asia_non_sea";
import { NORTH_AMERICA_RULES } from "./north_america";
import { SOUTH_AMERICA_RULES } from "./south_america";
import { EUROPEAN_UNION_RULES } from "./european_union";
import { EUROPE_NON_EU_RULES } from "./europe_non_eu";
import { AFRICA_RULES } from "./africa";
import { OCEANIA_RULES } from "./oceania";
import {
  SG_PDPA_RULES,
  SG_MAS_RULES,
  SG_HEALTHCARE_RULES,
} from "../../singapore";

// Re-export types and individual pack collections
export * from "./types";
export * from "./global";
export * from "./south_east_asia";
export * from "./asia_non_sea";
export * from "./north_america";
export * from "./south_america";
export * from "./european_union";
export * from "./europe_non_eu";
export * from "./africa";
export * from "./oceania";

/**
 * Master Enterprise Ruleset combining all Canonical Packs
 */
export const ENTERPRISE_RULESET: Rule[] = [
  ...GLOBAL_RULES,
  ...ASIA_NON_SEA_RULES,
  ...SOUTH_EAST_ASIA_RULES,
  ...NORTH_AMERICA_RULES,
  ...SOUTH_AMERICA_RULES,
  ...EUROPEAN_UNION_RULES,
  ...EUROPE_NON_EU_RULES,
  ...AFRICA_RULES,
  ...OCEANIA_RULES,
  ...SG_PDPA_RULES,
  ...SG_MAS_RULES,
  ...SG_HEALTHCARE_RULES,
];

/**
 * Pre-index rules into O(1) Category Registry for sub-millisecond lookups
 */
export const CATEGORY_REGISTRY = new Map<CanonicalCategory, Rule[]>();
for (const rule of ENTERPRISE_RULESET) {
  if (!CATEGORY_REGISTRY.has(rule.category)) {
    CATEGORY_REGISTRY.set(rule.category, []);
  }
  CATEGORY_REGISTRY.get(rule.category)!.push(rule);
}

const COMPLIANCE_PACKS = new Set<CanonicalCategory>([
  "global_privacy",
  "gdpr",
  "hipaa",
  "pci_dss",
  "soc2",
  "sg_pdpa",
  "sg_mas",
  "sg_healthcare",
  "corporate",
]);

/**
 * Resolves requested Compliance Pack IDs into active rules.
 * Selecting any Compliance Pack keeps all global & multi-country detectors active
 * so enterprises maintain worldwide compatibility while tagging compliance metadata.
 */
export function resolveActiveRules(categories?: string[]): {
  rules: Rule[];
  resolvedPacks: CanonicalCategory[];
  error?: string;
} {
  const requested = !categories || categories.length === 0 ? ["global_privacy"] : categories;

  const isAll = requested.some((r) => {
    const s = r.toLowerCase().trim();
    return s === "all" || s === "*";
  });

  if (isAll) {
    const allPacks = Array.from(CANONICAL_PACK_IDS) as CanonicalCategory[];
    return {
      rules: ENTERPRISE_RULESET,
      resolvedPacks: allPacks,
    };
  }

  const canonicalSet = new Set<CanonicalCategory>();
  canonicalSet.add("global"); // Global baseline is always enabled

  for (const raw of requested) {
    const slug = raw.toLowerCase().trim();
    if (slug === "singapore" || slug === "sg") {
      canonicalSet.add("sg_pdpa");
      canonicalSet.add("sg_mas");
      canonicalSet.add("sg_healthcare");
      continue;
    }
    const canonical = CANONICAL_PACK_ALIASES[slug];
    if (!canonical) {
      return {
        rules: [],
        resolvedPacks: [],
        error: `Invalid compliance pack ID '${raw}'. Accepted IDs: all, global_privacy, gdpr, hipaa, pci_dss, soc2, sg_pdpa, sg_mas, sg_healthcare, corporate, global.`,
      };
    }
    canonicalSet.add(canonical);
  }

  // If any compliance pack is selected, enable full worldwide country detection
  const hasCompliancePack = Array.from(canonicalSet).some((cat) => COMPLIANCE_PACKS.has(cat));
  if (hasCompliancePack) {
    return { rules: ENTERPRISE_RULESET, resolvedPacks: Array.from(canonicalSet) };
  }

  const activeRules: Rule[] = [];
  for (const cat of canonicalSet) {
    const packRules = CATEGORY_REGISTRY.get(cat);
    if (packRules) {
      activeRules.push(...packRules);
    }
  }

  return { rules: activeRules, resolvedPacks: Array.from(canonicalSet) };
}
