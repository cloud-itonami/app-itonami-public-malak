import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objAdCampaign = defineObject({
  apiName: "AdCampaign",
  displayName: "Ad Campaign",
  pluralDisplayName: "Ad Campaigns",
  description: "A top-level advertising campaign that orchestrates creative delivery, audience targeting, and performance tracking across social platforms.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    campaignName: str(),
    budgetAllocation: dbl(),
    isActive: bool(),
    launchedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAdCreative = defineObject({
  apiName: "AdCreative",
  displayName: "Ad Creative",
  pluralDisplayName: "Ad Creatives",
  description: "An individual creative asset (image, video, or copy) associated with one or more ad campaigns.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    creativeTitle: str(),
    formatType: str(),
    isApproved: bool(),
    approvedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAudienceSegment = defineObject({
  apiName: "AudienceSegment",
  displayName: "Audience Segment",
  pluralDisplayName: "Audience Segments",
  description: "A defined audience cohort used for targeting within ad campaigns.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    segmentLabel: str(),
    estimatedReach: int(),
    targetingCriteria: str(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEngagementMetric = defineObject({
  apiName: "EngagementMetric",
  displayName: "Engagement Metric",
  pluralDisplayName: "Engagement Metrics",
  description: "A measured engagement data point (clicks, impressions, conversions) tied to a campaign and its creatives.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    metricType: str(),
    metricValue: dbl(),
    measuredAt: ts(),
    isAnomalous: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIntelligenceSignal = defineObject({
  apiName: "IntelligenceSignal",
  displayName: "Intelligence Signal",
  pluralDisplayName: "Intelligence Signals",
  description: "An actionable intelligence signal derived from engagement patterns, used to drive campaign optimization decisions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    signalType: str(),
    confidenceScore: dbl(),
    detectedAt: ts(),
    isApproved: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCampaignAnomaly = defineObject({
  apiName: "CampaignAnomaly",
  displayName: "Campaign Anomaly",
  pluralDisplayName: "Campaign Anomalys",
  description: "A flagged anomaly detected within campaign performance, requiring operator review and resolution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    anomalyDescription: str(),
    severityLevel: int(),
    flaggedAt: ts(),
    isResolved: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCampaignContainsCreative = defineLink({
  apiName: "campaignContainsCreative",
  one: {
    object: objAdCampaign,
    metadata: {
      apiName: "creativeAssets",
      displayName: "creativeAssets",
      pluralDisplayName: "creativeAssets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAdCreative,
    metadata: {
      apiName: "parentCampaign",
      displayName: "parentCampaign",
      pluralDisplayName: "parentCampaign",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCampaignTargetsSegment = defineLink({
  apiName: "campaignTargetsSegment",
  one: {
    object: objAdCampaign,
    metadata: {
      apiName: "targetedSegments",
      displayName: "targetedSegments",
      pluralDisplayName: "targetedSegments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAudienceSegment,
    metadata: {
      apiName: "targetingCampaign",
      displayName: "targetingCampaign",
      pluralDisplayName: "targetingCampaign",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCampaignGeneratesMetric = defineLink({
  apiName: "campaignGeneratesMetric",
  one: {
    object: objAdCampaign,
    metadata: {
      apiName: "engagementRecords",
      displayName: "engagementRecords",
      pluralDisplayName: "engagementRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEngagementMetric,
    metadata: {
      apiName: "sourceCampaign",
      displayName: "sourceCampaign",
      pluralDisplayName: "sourceCampaign",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMetricTriggersSignal = defineLink({
  apiName: "metricTriggersSignal",
  one: {
    object: objEngagementMetric,
    metadata: {
      apiName: "derivedSignals",
      displayName: "derivedSignals",
      pluralDisplayName: "derivedSignals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIntelligenceSignal,
    metadata: {
      apiName: "sourceMetric",
      displayName: "sourceMetric",
      pluralDisplayName: "sourceMetric",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSignalFlagsAnomaly = defineLink({
  apiName: "signalFlagsAnomaly",
  one: {
    object: objIntelligenceSignal,
    metadata: {
      apiName: "flaggedAnomalies",
      displayName: "flaggedAnomalies",
      pluralDisplayName: "flaggedAnomalies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCampaignAnomaly,
    metadata: {
      apiName: "originatingSignal",
      displayName: "originatingSignal",
      pluralDisplayName: "originatingSignal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "publicMalakAdIntelligenceToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "publicMalakAdIntelligenceGovernedRecords",
      displayName: "publicMalakAdIntelligenceGovernedRecords",
      pluralDisplayName: "publicMalakAdIntelligenceGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAdCampaign,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "publicMalakAdIntelligenceToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "publicMalakAdIntelligenceDomainItems",
      displayName: "publicMalakAdIntelligenceDomainItems",
      pluralDisplayName: "publicMalakAdIntelligenceDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAdCampaign,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionLaunchCampaign = defineCreateObjectAction({
  objectType: objAdCampaign,
  apiName: "launch-campaign",
  displayName: "Launch Campaign",
  description: "Initiates a new ad campaign by setting isActive to true and recording the launchedAt timestamp. Requires VALIDATE_AND_EXECUTE execution mode.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    campaignName: reqStr(),
    budgetAllocation: reqDbl(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPauseCampaign = defineCreateObjectAction({
  objectType: objAdCampaign,
  apiName: "pause-campaign",
  displayName: "Pause Campaign",
  description: "Suspends an active campaign by setting isActive to false, halting creative delivery and audience targeting.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    campaignName: reqStr(),
    budgetAllocation: reqDbl(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveIntelligenceSignal = defineCreateObjectAction({
  objectType: objIntelligenceSignal,
  apiName: "approve-intelligence-signal",
  displayName: "Approve Intelligence Signal",
  description: "Marks an intelligence signal as reviewed and approved (isApproved=true) for downstream campaign optimization actions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    signalType: reqStr(),
    confidenceScore: reqDbl(),
    detectedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagEngagementAnomaly = defineCreateObjectAction({
  objectType: objCampaignAnomaly,
  apiName: "flag-engagement-anomaly",
  displayName: "Flag Engagement Anomaly",
  description: "Creates a new anomaly record linked to a flagged engagement metric, recording the severity level and timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    anomalyDescription: reqStr(),
    severityLevel: reqInt(),
    flaggedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateAudienceTargeting = defineCreateObjectAction({
  objectType: objAudienceSegment,
  apiName: "update-audience-targeting",
  displayName: "Update Audience Targeting",
  description: "Modifies the targetingCriteria of an audience segment to reflect updated targeting parameters.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    segmentLabel: reqStr(),
    estimatedReach: reqInt(),
    targetingCriteria: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveAdCreative = defineCreateObjectAction({
  objectType: objAdCreative,
  apiName: "approve-ad-creative",
  displayName: "Approve Ad Creative",
  description: "Approves a creative asset for campaign delivery by setting isApproved to true and recording the approval timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    creativeTitle: reqStr(),
    formatType: reqStr(),
    isApproved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
