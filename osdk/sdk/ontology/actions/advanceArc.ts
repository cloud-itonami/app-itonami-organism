import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace advanceArc {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    arcTitle: {
      displayName: 'ArcTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    chapterCount: {
      displayName: 'ChapterCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    isClimactic: {
      displayName: 'IsClimactic';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastChapterAt: {
      displayName: 'LastChapterAt';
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
   * Increments chapterCount by one and updates lastChapterAt; sets isClimactic to true when chapterCount reaches 12.
   */
  export interface Params {
    readonly arcTitle: ActionParam.PrimitiveType<'string'>;

    readonly chapterCount: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isClimactic: ActionParam.PrimitiveType<'boolean'>;

    readonly lastChapterAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Increments chapterCount by one and updates lastChapterAt; sets isClimactic to true when chapterCount reaches 12.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: advanceArc.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<advanceArc.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Increments chapterCount by one and updates lastChapterAt; sets isClimactic to true when chapterCount reaches 12.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} arcTitle
 * @param {ActionParam.PrimitiveType<"integer">} chapterCount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isClimactic
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastChapterAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface advanceArc extends ActionDefinition<advanceArc.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'advanceArc';
    description: 'Increments chapterCount by one and updates lastChapterAt; sets isClimactic to true when chapterCount reaches 12.';
    displayName: 'Advance Arc';
    modifiedEntities: {
      NarrativeArc: {
        created: true;
        modified: false;
      };
    };
    parameters: advanceArc.ParamsDefinition;
    rid: 'ri.action.advance-arc';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'advance-arc';

    signatures: advanceArc.Signatures;
  };
  apiName: 'advanceArc';
  type: 'action';
  unsanitizedApiName: 'advance-arc';
  osdkMetadata: typeof $osdkMetadata;
}

export const advanceArc: advanceArc = {
  apiName: 'advanceArc',
  type: 'action',
  unsanitizedApiName: 'advance-arc',
  osdkMetadata: $osdkMetadata,
};
