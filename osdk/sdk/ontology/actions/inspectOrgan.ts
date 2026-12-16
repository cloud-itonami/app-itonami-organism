import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace inspectOrgan {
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
    healthRatio: {
      displayName: 'HealthRatio';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    isSevered: {
      displayName: 'IsSevered';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastInspectedAt: {
      displayName: 'LastInspectedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    organType: {
      displayName: 'OrganType';
      multiplicity: false;
      nullable: false;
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
  };

  /**
   * Performs a diagnostic inspection of a vital organ, updating healthRatio and lastInspectedAt.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly healthRatio: ActionParam.PrimitiveType<'double'>;

    readonly isSevered: ActionParam.PrimitiveType<'boolean'>;

    readonly lastInspectedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly organType: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Performs a diagnostic inspection of a vital organ, updating healthRatio and lastInspectedAt.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: inspectOrgan.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<inspectOrgan.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Performs a diagnostic inspection of a vital organ, updating healthRatio and lastInspectedAt.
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
 * @param {ActionParam.PrimitiveType<"double">} healthRatio
 * @param {ActionParam.PrimitiveType<"boolean">} isSevered
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastInspectedAt]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} organType
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface inspectOrgan extends ActionDefinition<inspectOrgan.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'inspectOrgan';
    description: 'Performs a diagnostic inspection of a vital organ, updating healthRatio and lastInspectedAt.';
    displayName: 'Inspect Organ';
    modifiedEntities: {
      VitalOrgan: {
        created: true;
        modified: false;
      };
    };
    parameters: inspectOrgan.ParamsDefinition;
    rid: 'ri.action.inspect-organ';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'inspect-organ';

    signatures: inspectOrgan.Signatures;
  };
  apiName: 'inspectOrgan';
  type: 'action';
  unsanitizedApiName: 'inspect-organ';
  osdkMetadata: typeof $osdkMetadata;
}

export const inspectOrgan: inspectOrgan = {
  apiName: 'inspectOrgan',
  type: 'action',
  unsanitizedApiName: 'inspect-organ',
  osdkMetadata: $osdkMetadata,
};
