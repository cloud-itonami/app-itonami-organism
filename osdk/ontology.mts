import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-organism under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objOrganism = defineObject({
  apiName: "Organism",
  displayName: "Organism",
  pluralDisplayName: "Organisms",
  description: "The root living entity that encompasses all organs, social bonds, and narrative arcs.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    name: str(),
    generation: int(),
    isDormant: bool(),
    lastPulseAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVitalOrgan = defineObject({
  apiName: "VitalOrgan",
  displayName: "Vital Organ",
  pluralDisplayName: "Vital Organs",
  description: "A critical organ or subsystem within the organism that sustains life functions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    organType: str(),
    vitalityScore: dbl(),
    isFailing: bool(),
    lastInspectionAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialBond = defineObject({
  apiName: "SocialBond",
  displayName: "Social Bond",
  pluralDisplayName: "Social Bonds",
  description: "A relational connection between organisms or organs that governs interaction patterns.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    bondType: str(),
    strength: dbl(),
    isSevered: bool(),
    formedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNarrativeArc = defineObject({
  apiName: "NarrativeArc",
  displayName: "Narrative Arc",
  pluralDisplayName: "Narrative Arcs",
  description: "A story trajectory that tracks the evolution of an organism or its organs over time.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    arcTitle: str(),
    chapterCount: int(),
    isClimactic: bool(),
    lastChapterAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWatchdogSignal = defineObject({
  apiName: "WatchdogSignal",
  displayName: "Watchdog Signal",
  pluralDisplayName: "Watchdog Signals",
  description: "An alert or monitoring signal emitted when an organ or organism deviates from expected parameters.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    severity: str(),
    signalValue: dbl(),
    isAcknowledged: bool(),
    emittedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTrajectoryRecord = defineObject({
  apiName: "TrajectoryRecord",
  displayName: "Trajectory Record",
  pluralDisplayName: "Trajectory Records",
  description: "A recorded data point tracking the movement or progression of an organism or organ along a defined path.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pathLabel: str(),
    progressRatio: dbl(),
    isReversed: bool(),
    recordedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOrganismHasOrgan = defineLink({
  apiName: "organismHasOrgan",
  one: {
    object: objOrganism,
    metadata: {
      apiName: "organRecords",
      displayName: "organRecords",
      pluralDisplayName: "organRecords",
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

export const linkOrganismHasBond = defineLink({
  apiName: "organismHasBond",
  one: {
    object: objOrganism,
    metadata: {
      apiName: "bondRecords",
      displayName: "bondRecords",
      pluralDisplayName: "bondRecords",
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

export const linkOrganismHasArc = defineLink({
  apiName: "organismHasArc",
  one: {
    object: objOrganism,
    metadata: {
      apiName: "arcRecords",
      displayName: "arcRecords",
      pluralDisplayName: "arcRecords",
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

export const linkOrganEmitsSignal = defineLink({
  apiName: "organEmitsSignal",
  one: {
    object: objVitalOrgan,
    metadata: {
      apiName: "signalRecords",
      displayName: "signalRecords",
      pluralDisplayName: "signalRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWatchdogSignal,
    metadata: {
      apiName: "parentOrgan",
      displayName: "parentOrgan",
      pluralDisplayName: "parentOrgan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkArcTracksTrajectory = defineLink({
  apiName: "arcTracksTrajectory",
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

export const actionPulseOrganism = defineCreateObjectAction({
  objectType: objOrganism,
  apiName: "pulse-organism",
  displayName: "Pulse Organism",
  description: "Updates the organism's lastPulseAt timestamp and sets isDormant to false, simulating a vital pulse.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    name: reqStr(),
    generation: reqInt(),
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
  description: "Refreshes the vitalityScore and lastInspectionAt for the targeted organ, resetting isFailing if score exceeds 0.7.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    organType: reqStr(),
    vitalityScore: reqDbl(),
    isFailing: reqBool(),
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
  description: "Sets isSevered to true and zeroes out the bond strength for the targeted social bond.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    bondType: reqStr(),
    strength: reqDbl(),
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
  description: "Increments chapterCount by one and updates lastChapterAt; sets isClimactic to true when chapterCount reaches 12.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    arcTitle: reqStr(),
    chapterCount: reqInt(),
    isClimactic: reqBool(),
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
  description: "Sets isAcknowledged to true on the targeted watchdog signal to clear the alert.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    severity: reqStr(),
    signalValue: reqDbl(),
    isAcknowledged: reqBool(),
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
  description: "Toggles isReversed to its opposite value and recalculates progressRatio accordingly.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pathLabel: reqStr(),
    progressRatio: reqDbl(),
    isReversed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
