export const REPO_FULL_NAME = "cloud-itonami/app-itonami-public-malak" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-public-malak-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.socialadvertisementintelligence" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiPublicMalak" as const;
export const ONTOLOGY_DISPLAY_NAME = "Public Malak Social Ad Intelligence" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking social advertisement campaigns, ad creatives, audience segments, and engagement metrics within the Public Malak appview platform." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/social-advertisement-intelligence-osdk/1" as const;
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
  "IntelligenceSignal": "entityId"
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
  "update-audience-targeting": {
    "objectType": "AudienceSegment",
    "primaryKey": "entityId"
  },
  "flag-engagement-anomaly": {
    "objectType": "EngagementMetric",
    "primaryKey": "entityId"
  },
  "approve-intelligence-signal": {
    "objectType": "IntelligenceSignal",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
