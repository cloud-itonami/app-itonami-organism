import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace reverseTrajectory {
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
    isReversed: {
      displayName: 'IsReversed';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    pathLabel: {
      displayName: 'PathLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    progressRatio: {
      displayName: 'ProgressRatio';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    recordedAt: {
      displayName: 'RecordedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Toggles isReversed to its opposite value and recalculates progressRatio accordingly.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isReversed: ActionParam.PrimitiveType<'boolean'>;

    readonly pathLabel: ActionParam.PrimitiveType<'string'>;

    readonly progressRatio: ActionParam.PrimitiveType<'double'>;

    readonly recordedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Toggles isReversed to its opposite value and recalculates progressRatio accordingly.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: reverseTrajectory.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<reverseTrajectory.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Toggles isReversed to its opposite value and recalculates progressRatio accordingly.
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
 * @param {ActionParam.PrimitiveType<"boolean">} isReversed
 * @param {ActionParam.PrimitiveType<"string">} pathLabel
 * @param {ActionParam.PrimitiveType<"double">} progressRatio
 * @param {ActionParam.PrimitiveType<"timestamp">} [recordedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface reverseTrajectory extends ActionDefinition<reverseTrajectory.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'reverseTrajectory';
    description: 'Toggles isReversed to its opposite value and recalculates progressRatio accordingly.';
    displayName: 'Reverse Trajectory';
    modifiedEntities: {
      TrajectoryRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: reverseTrajectory.ParamsDefinition;
    rid: 'ri.action.reverse-trajectory';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'reverse-trajectory';

    signatures: reverseTrajectory.Signatures;
  };
  apiName: 'reverseTrajectory';
  type: 'action';
  unsanitizedApiName: 'reverse-trajectory';
  osdkMetadata: typeof $osdkMetadata;
}

export const reverseTrajectory: reverseTrajectory = {
  apiName: 'reverseTrajectory',
  type: 'action',
  unsanitizedApiName: 'reverse-trajectory',
  osdkMetadata: $osdkMetadata,
};
