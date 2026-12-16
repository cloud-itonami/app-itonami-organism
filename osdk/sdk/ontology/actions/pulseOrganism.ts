import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace pulseOrganism {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isDormant: {
      displayName: 'IsDormant';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastPulseAt: {
      displayName: 'LastPulseAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    name: {
      displayName: 'Name';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    vitalityScore: {
      displayName: 'VitalityScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Triggers a vitality pulse across the organism, updating the lastPulseAt timestamp and recalculating the vitalityScore.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDormant: ActionParam.PrimitiveType<'boolean'>;

    readonly lastPulseAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly name: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vitalityScore: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers a vitality pulse across the organism, updating the lastPulseAt timestamp and recalculating the vitalityScore.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: pulseOrganism.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<pulseOrganism.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers a vitality pulse across the organism, updating the lastPulseAt timestamp and recalculating the vitalityScore.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isDormant
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastPulseAt]
 * @param {ActionParam.PrimitiveType<"string">} name
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} vitalityScore
 */
export interface pulseOrganism extends ActionDefinition<pulseOrganism.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'pulseOrganism';
    description: 'Triggers a vitality pulse across the organism, updating the lastPulseAt timestamp and recalculating the vitalityScore.';
    displayName: 'Pulse Organism';
    modifiedEntities: {
      Organism: {
        created: true;
        modified: false;
      };
    };
    parameters: pulseOrganism.ParamsDefinition;
    rid: 'ri.action.pulse-organism';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'pulse-organism';

    signatures: pulseOrganism.Signatures;
  };
  apiName: 'pulseOrganism';
  type: 'action';
  unsanitizedApiName: 'pulse-organism';
  osdkMetadata: typeof $osdkMetadata;
}

export const pulseOrganism: pulseOrganism = {
  apiName: 'pulseOrganism',
  type: 'action',
  unsanitizedApiName: 'pulse-organism',
  osdkMetadata: $osdkMetadata,
};
