import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace severBond {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bondType: {
      displayName: 'BondType';
      multiplicity: false;
      nullable: false;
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
    formedAt: {
      displayName: 'FormedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isSevered: {
      displayName: 'IsSevered';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    strength: {
      displayName: 'Strength';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Sets isSevered to true and zeroes out the bond strength for the targeted social bond.
   */
  export interface Params {
    readonly bondType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly formedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSevered: ActionParam.PrimitiveType<'boolean'>;

    readonly strength: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets isSevered to true and zeroes out the bond strength for the targeted social bond.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: severBond.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<severBond.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sets isSevered to true and zeroes out the bond strength for the targeted social bond.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} bondType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [formedAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isSevered
 * @param {ActionParam.PrimitiveType<"double">} strength
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface severBond extends ActionDefinition<severBond.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'severBond';
    description: 'Sets isSevered to true and zeroes out the bond strength for the targeted social bond.';
    displayName: 'Sever Bond';
    modifiedEntities: {
      SocialBond: {
        created: true;
        modified: false;
      };
    };
    parameters: severBond.ParamsDefinition;
    rid: 'ri.action.sever-bond';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'sever-bond';

    signatures: severBond.Signatures;
  };
  apiName: 'severBond';
  type: 'action';
  unsanitizedApiName: 'sever-bond';
  osdkMetadata: typeof $osdkMetadata;
}

export const severBond: severBond = {
  apiName: 'severBond',
  type: 'action',
  unsanitizedApiName: 'sever-bond',
  osdkMetadata: $osdkMetadata,
};
