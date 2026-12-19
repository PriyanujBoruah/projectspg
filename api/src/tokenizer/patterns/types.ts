export type CanonicalCategory =
  | "global"
  | "south_east_asia"
  | "asia_non_sea"
  | "north_america"
  | "south_america"
  | "european_union"
  | "europe_non_eu"
  | "africa"
  | "oceania"
  | "corporate"
  | "global_privacy"
  | "gdpr"
  | "hipaa"
  | "pci_dss"
  | "soc2"
  | "sg_pdpa"
  | "sg_mas"
  | "sg_healthcare";

export interface EntityRule {
  id: string;
  type: string;
  category: CanonicalCategory;
  pattern: RegExp;
  tokenPrefix: string;
  validator?: (match: string) => boolean;
  priority?: number;
}

export type Rule = EntityRule;

export const CANONICAL_PACK_IDS = [
  "south_east_asia",
  "asia_non_sea",
  "north_america",
  "south_america",
  "european_union",
  "europe_non_eu",
  "africa",
  "oceania",
  "corporate",
  "global_privacy",
  "gdpr",
  "hipaa",
  "pci_dss",
  "soc2",
  "sg_pdpa",
  "sg_mas",
  "sg_healthcare",
  "global",
] as const;

export const CANONICAL_PACK_ALIASES: Record<string, CanonicalCategory> = {
  global: "global",
  south_east_asia: "south_east_asia",
  "south-east-asia": "south_east_asia",
  "south east asia": "south_east_asia",
  asia_non_sea: "asia_non_sea",
  "asia-non-sea": "asia_non_sea",
  "asia non-sea": "asia_non_sea",
  "asia non sea": "asia_non_sea",
  north_america: "north_america",
  "north-america": "north_america",
  "north america": "north_america",
  south_america: "south_america",
  "south-america": "south_america",
  "south america": "south_america",
  european_union: "european_union",
  "european-union": "european_union",
  "european union": "european_union",
  europe_non_eu: "europe_non_eu",
  "europe-non-eu": "europe_non_eu",
  "europe non-eu": "europe_non_eu",
  "europe non eu": "europe_non_eu",
  africa: "africa",
  oceania: "oceania",
  corporate: "corporate",
  global_privacy: "global_privacy",
  "global-privacy": "global_privacy",
  global_data_privacy: "global_privacy",
  "global-data-privacy": "global_privacy",
  "global data privacy": "global_privacy",
  privacy: "global_privacy",
  gdpr: "gdpr",
  "eu-gdpr": "gdpr",
  "eu_gdpr": "gdpr",
  hipaa: "hipaa",
  "us-hipaa": "hipaa",
  "us_hipaa": "hipaa",
  pci_dss: "pci_dss",
  "pci-dss": "pci_dss",
  pci: "pci_dss",
  soc2: "soc2",
  "soc-2": "soc2",
  sg_pdpa: "sg_pdpa",
  "sg-pdpa": "sg_pdpa",
  pdpa: "sg_pdpa",
  sg_mas: "sg_mas",
  "sg-mas": "sg_mas",
  mas: "sg_mas",
  sg_finance: "sg_mas",
  "sg-finance": "sg_mas",
  sg_healthcare: "sg_healthcare",
  "sg-healthcare": "sg_healthcare",
  sg_moh: "sg_healthcare",
  "sg-moh": "sg_healthcare",
};
