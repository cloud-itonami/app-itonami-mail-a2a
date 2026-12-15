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
    envelopeId: {
      displayName: 'EnvelopeId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    epochNumber: {
      displayName: 'EpochNumber';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    groupActive: {
      displayName: 'GroupActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    groupId: {
      displayName: 'GroupId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastRotationAt: {
      displayName: 'LastRotationAt';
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
   * Triggers a key rotation within the MLS group, advancing the epoch and updating member keys.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly envelopeId?: ActionParam.PrimitiveType<'string'> | null;

    readonly epochNumber: ActionParam.PrimitiveType<'integer'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly groupActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly groupId: ActionParam.PrimitiveType<'string'>;

    readonly lastRotationAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly memberCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers a key rotation within the MLS group, advancing the epoch and updating member keys.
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
 * Triggers a key rotation within the MLS group, advancing the epoch and updating member keys.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [envelopeId]
 * @param {ActionParam.PrimitiveType<"integer">} epochNumber
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [groupActive]
 * @param {ActionParam.PrimitiveType<"string">} groupId
 * @param {ActionParam.PrimitiveType<"timestamp">} lastRotationAt
 * @param {ActionParam.PrimitiveType<"integer">} memberCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface rotateMlsKeys extends ActionDefinition<rotateMlsKeys.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'rotateMlsKeys';
    description: 'Triggers a key rotation within the MLS group, advancing the epoch and updating member keys.';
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
