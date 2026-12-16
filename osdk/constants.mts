export const REPO_FULL_NAME = "cloud-itonami/app-itonami-organism" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-organism-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamiorganism" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiOrganism" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Organism Ontology" as const;
export const ONTOLOGY_SUMMARY = "A Palantir Foundry ontology modeling a living narrative organism with vital organs, social bonds, watchdog signals, and trajectory arcs governed by Kotoba S-form invariants." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "itonamiOrganismToRepositoryAnchor",
    "fromObject": "Organism",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "itonamiOrganismToCanonicalParent",
    "fromObject": "Organism",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 0 as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-organism-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "Organism": "entityId",
  "VitalOrgan": "entityId",
  "SocialBond": "entityId",
  "NarrativeArc": "entityId",
  "TrajectoryRecord": "entityId",
  "WatchdogSignal": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "pulse-organism": {
    "objectType": "Organism",
    "primaryKey": "entityId"
  },
  "inspect-organ": {
    "objectType": "VitalOrgan",
    "primaryKey": "entityId"
  },
  "sever-bond": {
    "objectType": "SocialBond",
    "primaryKey": "entityId"
  },
  "advance-arc": {
    "objectType": "NarrativeArc",
    "primaryKey": "entityId"
  },
  "reverse-trajectory": {
    "objectType": "TrajectoryRecord",
    "primaryKey": "entityId"
  },
  "acknowledge-signal": {
    "objectType": "WatchdogSignal",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
