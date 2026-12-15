import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagEngagementAnomaly {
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
    eventTimestamp: {
      displayName: 'EventTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    metricType: {
      displayName: 'MetricType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    metricValue: {
      displayName: 'MetricValue';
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
   * Marks an engagement metric record as requiring fraud verification review by an operator.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly eventTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly metricType: ActionParam.PrimitiveType<'string'>;

    readonly metricValue: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks an engagement metric record as requiring fraud verification review by an operator.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagEngagementAnomaly.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagEngagementAnomaly.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks an engagement metric record as requiring fraud verification review by an operator.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"timestamp">} eventTimestamp
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"string">} metricType
 * @param {ActionParam.PrimitiveType<"double">} metricValue
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagEngagementAnomaly extends ActionDefinition<flagEngagementAnomaly.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagEngagementAnomaly';
    description: 'Marks an engagement metric record as requiring fraud verification review by an operator.';
    displayName: 'Flag Engagement Anomaly';
    modifiedEntities: {
      EngagementMetric: {
        created: true;
        modified: false;
      };
    };
    parameters: flagEngagementAnomaly.ParamsDefinition;
    rid: 'ri.action.flag-engagement-anomaly';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-engagement-anomaly';

    signatures: flagEngagementAnomaly.Signatures;
  };
  apiName: 'flagEngagementAnomaly';
  type: 'action';
  unsanitizedApiName: 'flag-engagement-anomaly';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagEngagementAnomaly: flagEngagementAnomaly = {
  apiName: 'flagEngagementAnomaly',
  type: 'action',
  unsanitizedApiName: 'flag-engagement-anomaly',
  osdkMetadata: $osdkMetadata,
};
