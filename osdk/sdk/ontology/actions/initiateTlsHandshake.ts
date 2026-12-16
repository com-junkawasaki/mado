import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateTlsHandshake {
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
    establishedAt: {
      displayName: 'EstablishedAt';
      multiplicity: false;
      nullable: true;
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
    handshakeId: {
      displayName: 'HandshakeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    initiatorNodeId: {
      displayName: 'InitiatorNodeId';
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
    responderNodeId: {
      displayName: 'ResponderNodeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    tlsVersion: {
      displayName: 'TlsVersion';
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
   * Begins a TLS 1.3 handshake between two nodes for encrypted communication.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly establishedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly handshakeId: ActionParam.PrimitiveType<'string'>;

    readonly initiatorNodeId: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly nodeId?: ActionParam.PrimitiveType<'string'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly responderNodeId: ActionParam.PrimitiveType<'string'>;

    readonly tlsVersion: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Begins a TLS 1.3 handshake between two nodes for encrypted communication.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateTlsHandshake.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateTlsHandshake.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Begins a TLS 1.3 handshake between two nodes for encrypted communication.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [establishedAt]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} handshakeId
 * @param {ActionParam.PrimitiveType<"string">} initiatorNodeId
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"string">} [nodeId]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} responderNodeId
 * @param {ActionParam.PrimitiveType<"string">} tlsVersion
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateTlsHandshake extends ActionDefinition<initiateTlsHandshake.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateTlsHandshake';
    description: 'Begins a TLS 1.3 handshake between two nodes for encrypted communication.';
    displayName: 'Initiate TLS Handshake';
    modifiedEntities: {
      SecurityHandshake: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateTlsHandshake.ParamsDefinition;
    rid: 'ri.action.initiate-tls-handshake';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-tls-handshake';

    signatures: initiateTlsHandshake.Signatures;
  };
  apiName: 'initiateTlsHandshake';
  type: 'action';
  unsanitizedApiName: 'initiate-tls-handshake';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateTlsHandshake: initiateTlsHandshake = {
  apiName: 'initiateTlsHandshake',
  type: 'action',
  unsanitizedApiName: 'initiate-tls-handshake',
  osdkMetadata: $osdkMetadata,
};
