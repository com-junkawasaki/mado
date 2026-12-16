import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace startKvmSession {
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
    hostNodeId: {
      displayName: 'HostNodeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    inputLatencyP99Ms: {
      displayName: 'InputLatencyP99Ms';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    nodeId: {
      displayName: 'NodeId';
      multiplicity: false;
      nullable: true;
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
    sessionId: {
      displayName: 'SessionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    startedAt: {
      displayName: 'StartedAt';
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
    videoLatencyP99Ms: {
      displayName: 'VideoLatencyP99Ms';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Initiates a new KVM sharing session between the host node and a remote endpoint.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hostNodeId: ActionParam.PrimitiveType<'string'>;

    readonly inputLatencyP99Ms: ActionParam.PrimitiveType<'double'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly nodeId?: ActionParam.PrimitiveType<'string'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sessionId: ActionParam.PrimitiveType<'string'>;

    readonly startedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly videoLatencyP99Ms: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a new KVM sharing session between the host node and a remote endpoint.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: startKvmSession.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<startKvmSession.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a new KVM sharing session between the host node and a remote endpoint.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} hostNodeId
 * @param {ActionParam.PrimitiveType<"double">} inputLatencyP99Ms
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} [nodeId]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} sessionId
 * @param {ActionParam.PrimitiveType<"timestamp">} [startedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} videoLatencyP99Ms
 */
export interface startKvmSession extends ActionDefinition<startKvmSession.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'startKvmSession';
    description: 'Initiates a new KVM sharing session between the host node and a remote endpoint.';
    displayName: 'Start KVM Session';
    modifiedEntities: {
      KvmSession: {
        created: true;
        modified: false;
      };
    };
    parameters: startKvmSession.ParamsDefinition;
    rid: 'ri.action.start-kvm-session';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'start-kvm-session';

    signatures: startKvmSession.Signatures;
  };
  apiName: 'startKvmSession';
  type: 'action';
  unsanitizedApiName: 'start-kvm-session';
  osdkMetadata: typeof $osdkMetadata;
}

export const startKvmSession: startKvmSession = {
  apiName: 'startKvmSession',
  type: 'action',
  unsanitizedApiName: 'start-kvm-session',
  osdkMetadata: $osdkMetadata,
};
