import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace rotateMlsKeys {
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
    groupEpoch: {
      displayName: 'GroupEpoch';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    hasForwardSecrecy: {
      displayName: 'HasForwardSecrecy';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    hasPostCompromiseSecurity: {
      displayName: 'HasPostCompromiseSecurity';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastKeyRotationAt: {
      displayName: 'LastKeyRotationAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    memberCount: {
      displayName: 'MemberCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    mlsGroupId: {
      displayName: 'MlsGroupId';
      multiplicity: false;
      nullable: false;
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
   * Initiates a key rotation event for an MLS group, advancing the epoch to maintain forward secrecy and post-compromise security guarantees.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly groupEpoch: ActionParam.PrimitiveType<'integer'>;

    readonly hasForwardSecrecy?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly hasPostCompromiseSecurity?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastKeyRotationAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly memberCount: ActionParam.PrimitiveType<'integer'>;

    readonly mlsGroupId: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a key rotation event for an MLS group, advancing the epoch to maintain forward secrecy and post-compromise security guarantees.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: rotateMlsKeys.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<rotateMlsKeys.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a key rotation event for an MLS group, advancing the epoch to maintain forward secrecy and post-compromise security guarantees.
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
 * @param {ActionParam.PrimitiveType<"integer">} groupEpoch
 * @param {ActionParam.PrimitiveType<"boolean">} [hasForwardSecrecy]
 * @param {ActionParam.PrimitiveType<"boolean">} [hasPostCompromiseSecurity]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastKeyRotationAt
 * @param {ActionParam.PrimitiveType<"integer">} memberCount
 * @param {ActionParam.PrimitiveType<"string">} mlsGroupId
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface rotateMlsKeys extends ActionDefinition<rotateMlsKeys.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'rotateMlsKeys';
    description: 'Initiates a key rotation event for an MLS group, advancing the epoch to maintain forward secrecy and post-compromise security guarantees.';
    displayName: 'Rotate MLS Keys';
    modifiedEntities: {
      MlsGroup: {
        created: true;
        modified: false;
      };
    };
    parameters: rotateMlsKeys.ParamsDefinition;
    rid: 'ri.action.rotate-mls-keys';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'rotate-mls-keys';

    signatures: rotateMlsKeys.Signatures;
  };
  apiName: 'rotateMlsKeys';
  type: 'action';
  unsanitizedApiName: 'rotate-mls-keys';
  osdkMetadata: typeof $osdkMetadata;
}

export const rotateMlsKeys: rotateMlsKeys = {
  apiName: 'rotateMlsKeys',
  type: 'action',
  unsanitizedApiName: 'rotate-mls-keys',
  osdkMetadata: $osdkMetadata,
};
