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
    isFailing: {
      displayName: 'IsFailing';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastInspectionAt: {
      displayName: 'LastInspectionAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    organType: {
      displayName: 'OrganType';
      multiplicity: false;
      nullable: false;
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
   * Refreshes the vitalityScore and lastInspectionAt for the targeted organ, resetting isFailing if score exceeds 0.7.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFailing: ActionParam.PrimitiveType<'boolean'>;

    readonly lastInspectionAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly organType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vitalityScore: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Refreshes the vitalityScore and lastInspectionAt for the targeted organ, resetting isFailing if score exceeds 0.7.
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
 * Refreshes the vitalityScore and lastInspectionAt for the targeted organ, resetting isFailing if score exceeds 0.7.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isFailing
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastInspectionAt]
 * @param {ActionParam.PrimitiveType<"string">} organType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} vitalityScore
 */
export interface inspectOrgan extends ActionDefinition<inspectOrgan.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'inspectOrgan';
    description: 'Refreshes the vitalityScore and lastInspectionAt for the targeted organ, resetting isFailing if score exceeds 0.7.';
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
