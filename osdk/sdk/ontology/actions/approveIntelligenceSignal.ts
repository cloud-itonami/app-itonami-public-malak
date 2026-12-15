import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveIntelligenceSignal {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    confidenceScore: {
      displayName: 'ConfidenceScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    generatedAt: {
      displayName: 'GeneratedAt';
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
    requiresReview: {
      displayName: 'RequiresReview';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    signalPayload: {
      displayName: 'SignalPayload';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    signalType: {
      displayName: 'SignalType';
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
   * Approves a pending intelligence signal for automated application to campaign optimization.
   */
  export interface Params {
    readonly confidenceScore: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly generatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly requiresReview?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly signalPayload: ActionParam.PrimitiveType<'string'>;

    readonly signalType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Approves a pending intelligence signal for automated application to campaign optimization.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveIntelligenceSignal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveIntelligenceSignal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Approves a pending intelligence signal for automated application to campaign optimization.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} confidenceScore
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [generatedAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresReview]
 * @param {ActionParam.PrimitiveType<"string">} signalPayload
 * @param {ActionParam.PrimitiveType<"string">} signalType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveIntelligenceSignal extends ActionDefinition<approveIntelligenceSignal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveIntelligenceSignal';
    description: 'Approves a pending intelligence signal for automated application to campaign optimization.';
    displayName: 'Approve Intelligence Signal';
    modifiedEntities: {
      IntelligenceSignal: {
        created: true;
        modified: false;
      };
    };
    parameters: approveIntelligenceSignal.ParamsDefinition;
    rid: 'ri.action.approve-intelligence-signal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-intelligence-signal';

    signatures: approveIntelligenceSignal.Signatures;
  };
  apiName: 'approveIntelligenceSignal';
  type: 'action';
  unsanitizedApiName: 'approve-intelligence-signal';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveIntelligenceSignal: approveIntelligenceSignal = {
  apiName: 'approveIntelligenceSignal',
  type: 'action',
  unsanitizedApiName: 'approve-intelligence-signal',
  osdkMetadata: $osdkMetadata,
};
