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
    generation: {
      displayName: 'Generation';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Updates the organism's lastPulseAt timestamp and sets isDormant to false, simulating a vital pulse.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly generation: ActionParam.PrimitiveType<'integer'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDormant: ActionParam.PrimitiveType<'boolean'>;

    readonly lastPulseAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly name: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the organism's lastPulseAt timestamp and sets isDormant to false, simulating a vital pulse.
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
 * Updates the organism's lastPulseAt timestamp and sets isDormant to false, simulating a vital pulse.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} generation
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isDormant
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastPulseAt]
 * @param {ActionParam.PrimitiveType<"string">} name
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface pulseOrganism extends ActionDefinition<pulseOrganism.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'pulseOrganism';
    description: "Updates the organism's lastPulseAt timestamp and sets isDormant to false, simulating a vital pulse.";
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
