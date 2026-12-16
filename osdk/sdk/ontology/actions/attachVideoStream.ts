import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace attachVideoStream {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    codec: {
      displayName: 'Codec';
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    frameRateFps: {
      displayName: 'FrameRateFps';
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
    isEncrypted: {
      displayName: 'IsEncrypted';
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
    resolutionHeight: {
      displayName: 'ResolutionHeight';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    resolutionWidth: {
      displayName: 'ResolutionWidth';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    streamId: {
      displayName: 'StreamId';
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
   * Creates and attaches a low-latency video capture pipeline to a node endpoint.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly codec: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly frameRateFps: ActionParam.PrimitiveType<'integer'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEncrypted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly nodeId?: ActionParam.PrimitiveType<'string'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly resolutionHeight?: ActionParam.PrimitiveType<'integer'> | null;

    readonly resolutionWidth: ActionParam.PrimitiveType<'integer'>;

    readonly streamId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates and attaches a low-latency video capture pipeline to a node endpoint.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: attachVideoStream.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<attachVideoStream.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates and attaches a low-latency video capture pipeline to a node endpoint.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} codec
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} frameRateFps
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isEncrypted]
 * @param {ActionParam.PrimitiveType<"string">} [nodeId]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"integer">} [resolutionHeight]
 * @param {ActionParam.PrimitiveType<"integer">} resolutionWidth
 * @param {ActionParam.PrimitiveType<"string">} streamId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface attachVideoStream extends ActionDefinition<attachVideoStream.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'attachVideoStream';
    description: 'Creates and attaches a low-latency video capture pipeline to a node endpoint.';
    displayName: 'Attach Video Stream';
    modifiedEntities: {
      VideoStream: {
        created: true;
        modified: false;
      };
    };
    parameters: attachVideoStream.ParamsDefinition;
    rid: 'ri.action.attach-video-stream';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'attach-video-stream';

    signatures: attachVideoStream.Signatures;
  };
  apiName: 'attachVideoStream';
  type: 'action';
  unsanitizedApiName: 'attach-video-stream';
  osdkMetadata: typeof $osdkMetadata;
}

export const attachVideoStream: attachVideoStream = {
  apiName: 'attachVideoStream',
  type: 'action',
  unsanitizedApiName: 'attach-video-stream',
  osdkMetadata: $osdkMetadata,
};
