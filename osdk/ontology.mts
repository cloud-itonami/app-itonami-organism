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

export const objOrganism = defineObject({
  apiName: "Organism",
  displayName: "Organism",
  pluralDisplayName: "Organisms",
  description: "The central living entity that aggregates vital organs, social bonds, and narrative arcs into a coherent whole.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    name: str(),
    vitalityScore: dbl(),
    isDormant: bool(),
    lastPulseAt: ts(),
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

export const objVitalOrgan = defineObject({
  apiName: "VitalOrgan",
  displayName: "Vital Organ",
  pluralDisplayName: "Vital Organs",
  description: "A critical subsystem of the organism responsible for a specific function such as narration, socialization, or observatory monitoring.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    organType: str(),
    healthRatio: dbl(),
    isSevered: bool(),
    lastInspectedAt: ts(),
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

export const objSocialBond = defineObject({
  apiName: "SocialBond",
  displayName: "Social Bond",
  pluralDisplayName: "Social Bonds",
  description: "A relational link between organisms or between an organism and an external narrative entity, carrying trust and resonance metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    bondStrength: dbl(),
    resonanceFrequency: int(),
    isSevered: bool(),
    lastPulseAt: ts(),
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

export const objNarrativeArc = defineObject({
  apiName: "NarrativeArc",
  displayName: "Narrative Arc",
  pluralDisplayName: "Narrative Arcs",
  description: "A structured story progression segment that tracks the organism's narrative state through defined phases.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    arcPhase: str(),
    progressRatio: dbl(),
    isReversed: bool(),
    startedAt: ts(),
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

export const objTrajectoryRecord = defineObject({
  apiName: "TrajectoryRecord",
  displayName: "Trajectory Record",
  pluralDisplayName: "Trajectory Records",
  description: "An immutable record of movement or state change along the organism's narrative trajectory.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    trajectoryPoint: int(),
    deviationMagnitude: dbl(),
    isReversed: bool(),
    recordedAt: ts(),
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

export const objWatchdogSignal = defineObject({
  apiName: "WatchdogSignal",
  displayName: "Watchdog Signal",
  pluralDisplayName: "Watchdog Signals",
  description: "An alert signal emitted by the observatory organ when anomalous conditions are detected within the organism.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    severity: str(),
    signalCount: int(),
    isAcknowledged: bool(),
    emittedAt: ts(),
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

export const linkOrganismHasVitalOrgan = defineLink({
  apiName: "organismHasVitalOrgan",
  one: {
    object: objOrganism,
    metadata: {
      apiName: "vitalOrgans",
      displayName: "vitalOrgans",
      pluralDisplayName: "vitalOrgans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVitalOrgan,
    metadata: {
      apiName: "parentOrganism",
      displayName: "parentOrganism",
      pluralDisplayName: "parentOrganism",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOrganismMaintainsSocialBond = defineLink({
  apiName: "organismMaintainsSocialBond",
  one: {
    object: objOrganism,
    metadata: {
      apiName: "socialBonds",
      displayName: "socialBonds",
      pluralDisplayName: "socialBonds",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSocialBond,
    metadata: {
      apiName: "parentOrganism",
      displayName: "parentOrganism",
      pluralDisplayName: "parentOrganism",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOrganismCarriesNarrativeArc = defineLink({
  apiName: "organismCarriesNarrativeArc",
  one: {
    object: objOrganism,
    metadata: {
      apiName: "narrativeArcs",
      displayName: "narrativeArcs",
      pluralDisplayName: "narrativeArcs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNarrativeArc,
    metadata: {
      apiName: "parentOrganism",
      displayName: "parentOrganism",
      pluralDisplayName: "parentOrganism",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkNarrativeArcHasTrajectoryRecord = defineLink({
  apiName: "narrativeArcHasTrajectoryRecord",
  one: {
    object: objNarrativeArc,
    metadata: {
      apiName: "trajectoryRecords",
      displayName: "trajectoryRecords",
      pluralDisplayName: "trajectoryRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTrajectoryRecord,
    metadata: {
      apiName: "parentArc",
      displayName: "parentArc",
      pluralDisplayName: "parentArc",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWatchdogSignalTargetsOrgan = defineLink({
  apiName: "watchdogSignalTargetsOrgan",
  one: {
    object: objWatchdogSignal,
    metadata: {
      apiName: "targetOrgan",
      displayName: "targetOrgan",
      pluralDisplayName: "targetOrgan",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVitalOrgan,
    metadata: {
      apiName: "relatedSignals",
      displayName: "relatedSignals",
      pluralDisplayName: "relatedSignals",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "itonamiOrganismToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "itonamiOrganismGovernedRecords",
      displayName: "itonamiOrganismGovernedRecords",
      pluralDisplayName: "itonamiOrganismGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOrganism,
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
  apiName: "itonamiOrganismToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "itonamiOrganismDomainItems",
      displayName: "itonamiOrganismDomainItems",
      pluralDisplayName: "itonamiOrganismDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOrganism,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionPulseOrganism = defineCreateObjectAction({
  objectType: objOrganism,
  apiName: "pulse-organism",
  displayName: "Pulse Organism",
  description: "Triggers a vitality pulse across the organism, updating the lastPulseAt timestamp and recalculating the vitalityScore.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    name: reqStr(),
    vitalityScore: reqDbl(),
    isDormant: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInspectOrgan = defineCreateObjectAction({
  objectType: objVitalOrgan,
  apiName: "inspect-organ",
  displayName: "Inspect Organ",
  description: "Performs a diagnostic inspection of a vital organ, updating healthRatio and lastInspectedAt.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    organType: reqStr(),
    healthRatio: reqDbl(),
    isSevered: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSeverBond = defineCreateObjectAction({
  objectType: objSocialBond,
  apiName: "sever-bond",
  displayName: "Sever Bond",
  description: "Severs a social bond, setting isSevered to true and decrementing bondStrength.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    bondStrength: reqDbl(),
    resonanceFrequency: reqInt(),
    isSevered: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceArc = defineCreateObjectAction({
  objectType: objNarrativeArc,
  apiName: "advance-arc",
  displayName: "Advance Arc",
  description: "Advances the narrative arc to the next phase, incrementing progressRatio and updating arcPhase.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    arcPhase: reqStr(),
    progressRatio: reqDbl(),
    isReversed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReverseTrajectory = defineCreateObjectAction({
  objectType: objTrajectoryRecord,
  apiName: "reverse-trajectory",
  displayName: "Reverse Trajectory",
  description: "Marks a trajectory record as reversed, enabling rollback of narrative state.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    trajectoryPoint: reqInt(),
    deviationMagnitude: reqDbl(),
    isReversed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAcknowledgeSignal = defineCreateObjectAction({
  objectType: objWatchdogSignal,
  apiName: "acknowledge-signal",
  displayName: "Acknowledge Signal",
  description: "Acknowledges a watchdog signal, setting isAcknowledged to true to suppress further escalation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    severity: reqStr(),
    signalCount: reqInt(),
    isAcknowledged: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
