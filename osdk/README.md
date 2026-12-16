<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-public-malak — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-public-malak-v1`
- **Display Name**: Public Malak Ad Intelligence Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `publicMalakAdIntelligenceToRepositoryAnchor` -> `gov.RepositoryAnchor`, `publicMalakAdIntelligenceToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `AdCampaign` (PK: `entityId`) — A top-level advertising campaign that orchestrates creative delivery, audience targeting, and performance tracking across social platforms.
- `AdCreative` (PK: `entityId`) — An individual creative asset (image, video, or copy) associated with one or more ad campaigns.
- `AudienceSegment` (PK: `entityId`) — A defined audience cohort used for targeting within ad campaigns.
- `EngagementMetric` (PK: `entityId`) — A measured engagement data point (clicks, impressions, conversions) tied to a campaign and its creatives.
- `IntelligenceSignal` (PK: `entityId`) — An actionable intelligence signal derived from engagement patterns, used to drive campaign optimization decisions.
- `CampaignAnomaly` (PK: `entityId`) — A flagged anomaly detected within campaign performance, requiring operator review and resolution.
