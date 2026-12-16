import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace sealEnvelope {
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
    envelopeId: {
      displayName: 'EnvelopeId';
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
    fromAddress: {
      displayName: 'FromAddress';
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
    isSealed: {
      displayName: 'IsSealed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    messageId: {
      displayName: 'MessageId';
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
    sealedAt: {
      displayName: 'SealedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    subject: {
      displayName: 'Subject';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    toAddress: {
      displayName: 'ToAddress';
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
   * Applies S/MIME 4.0 or OpenPGP/MIME cryptographic protection to a mail envelope, producing a sealed envelope with authenticated confidential one-to-one delivery semantics.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly envelopeId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fromAddress: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSealed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly messageId: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sealedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly subject: ActionParam.PrimitiveType<'string'>;

    readonly toAddress?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Applies S/MIME 4.0 or OpenPGP/MIME cryptographic protection to a mail envelope, producing a sealed envelope with authenticated confidential one-to-one delivery semantics.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: sealEnvelope.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<sealEnvelope.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Applies S/MIME 4.0 or OpenPGP/MIME cryptographic protection to a mail envelope, producing a sealed envelope with authenticated confidential one-to-one delivery semantics.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} envelopeId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} fromAddress
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSealed]
 * @param {ActionParam.PrimitiveType<"string">} messageId
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [sealedAt]
 * @param {ActionParam.PrimitiveType<"string">} subject
 * @param {ActionParam.PrimitiveType<"string">} [toAddress]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface sealEnvelope extends ActionDefinition<sealEnvelope.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'sealEnvelope';
    description: 'Applies S/MIME 4.0 or OpenPGP/MIME cryptographic protection to a mail envelope, producing a sealed envelope with authenticated confidential one-to-one delivery semantics.';
    displayName: 'Seal Mail Envelope';
    modifiedEntities: {
      MailEnvelope: {
        created: true;
        modified: false;
      };
    };
    parameters: sealEnvelope.ParamsDefinition;
    rid: 'ri.action.seal-envelope';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'seal-envelope';

    signatures: sealEnvelope.Signatures;
  };
  apiName: 'sealEnvelope';
  type: 'action';
  unsanitizedApiName: 'seal-envelope';
  osdkMetadata: typeof $osdkMetadata;
}

export const sealEnvelope: sealEnvelope = {
  apiName: 'sealEnvelope',
  type: 'action',
  unsanitizedApiName: 'seal-envelope',
  osdkMetadata: $osdkMetadata,
};
