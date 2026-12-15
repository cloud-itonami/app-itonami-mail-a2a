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
    envelopeVersion: {
      displayName: 'EnvelopeVersion';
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
    mimeType: {
      displayName: 'MimeType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    payloadSizeBytes: {
      displayName: 'PayloadSizeBytes';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    securityFormat: {
      displayName: 'SecurityFormat';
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
   * Applies the specified security format (S/MIME, OpenPGP, or MLS) to seal the mail envelope.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly envelopeId: ActionParam.PrimitiveType<'string'>;

    readonly envelopeVersion: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly mimeType: ActionParam.PrimitiveType<'string'>;

    readonly payloadSizeBytes?: ActionParam.PrimitiveType<'integer'> | null;

    readonly securityFormat: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Applies the specified security format (S/MIME, OpenPGP, or MLS) to seal the mail envelope.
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
 * Applies the specified security format (S/MIME, OpenPGP, or MLS) to seal the mail envelope.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} envelopeId
 * @param {ActionParam.PrimitiveType<"string">} envelopeVersion
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} mimeType
 * @param {ActionParam.PrimitiveType<"integer">} [payloadSizeBytes]
 * @param {ActionParam.PrimitiveType<"string">} securityFormat
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface sealEnvelope extends ActionDefinition<sealEnvelope.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'sealEnvelope';
    description: 'Applies the specified security format (S/MIME, OpenPGP, or MLS) to seal the mail envelope.';
    displayName: 'Seal Envelope';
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
