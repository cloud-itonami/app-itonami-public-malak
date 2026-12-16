export const REPO_FULL_NAME = "cloud-itonami/app-itonami-public-malak" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-public-malak-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.publicmalakadintelligence" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiPublicMalak" as const;
export const ONTOLOGY_DISPLAY_NAME = "Public Malak Ad Intelligence Ontology" as const;
export const ONTOLOGY_SUMMARY = "Domain ontology for the Public Malak social advertisement intelligence platform, governing ad campaigns, creative assets, audience segments, engagement metrics, and intelligence signals through a Pala" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "publicMalakAdIntelligenceToRepositoryAnchor",
    "fromObject": "AdCampaign",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "publicMalakAdIntelligenceToCanonicalParent",
    "fromObject": "AdCampaign",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/public-malak-ad-intelligence-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "AdCampaign": "entityId",
  "AdCreative": "entityId",
  "AudienceSegment": "entityId",
  "EngagementMetric": "entityId",
  "IntelligenceSignal": "entityId",
  "CampaignAnomaly": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "launch-campaign": {
    "objectType": "AdCampaign",
    "primaryKey": "entityId"
  },
  "pause-campaign": {
    "objectType": "AdCampaign",
    "primaryKey": "entityId"
  },
  "approve-intelligence-signal": {
    "objectType": "IntelligenceSignal",
    "primaryKey": "entityId"
  },
  "flag-engagement-anomaly": {
    "objectType": "CampaignAnomaly",
    "primaryKey": "entityId"
  },
  "update-audience-targeting": {
    "objectType": "AudienceSegment",
    "primaryKey": "entityId"
  },
  "approve-ad-creative": {
    "objectType": "AdCreative",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
