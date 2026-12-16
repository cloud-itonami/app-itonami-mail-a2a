import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace settlePayment {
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
      nullable: true;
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
    isSettled: {
      displayName: 'IsSettled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    paymentAmount: {
      displayName: 'PaymentAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    paymentCurrency: {
      displayName: 'PaymentCurrency';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    paymentObjectId: {
      displayName: 'PaymentObjectId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    paymentStatus: {
      displayName: 'PaymentStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    settledAt: {
      displayName: 'SettledAt';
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
   * Processes the settlement of an x402 v2 payment object, transitioning its status from pending to settled or failed based on payment verification.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly envelopeId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSettled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly paymentAmount: ActionParam.PrimitiveType<'double'>;

    readonly paymentCurrency: ActionParam.PrimitiveType<'string'>;

    readonly paymentObjectId: ActionParam.PrimitiveType<'string'>;

    readonly paymentStatus: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly settledAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Processes the settlement of an x402 v2 payment object, transitioning its status from pending to settled or failed based on payment verification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: settlePayment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<settlePayment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Processes the settlement of an x402 v2 payment object, transitioning its status from pending to settled or failed based on payment verification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [envelopeId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSettled]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"double">} paymentAmount
 * @param {ActionParam.PrimitiveType<"string">} paymentCurrency
 * @param {ActionParam.PrimitiveType<"string">} paymentObjectId
 * @param {ActionParam.PrimitiveType<"string">} paymentStatus
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [settledAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface settlePayment extends ActionDefinition<settlePayment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'settlePayment';
    description: 'Processes the settlement of an x402 v2 payment object, transitioning its status from pending to settled or failed based on payment verification.';
    displayName: 'Settle X402 Payment';
    modifiedEntities: {
      X402PaymentObject: {
        created: true;
        modified: false;
      };
    };
    parameters: settlePayment.ParamsDefinition;
    rid: 'ri.action.settle-payment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'settle-payment';

    signatures: settlePayment.Signatures;
  };
  apiName: 'settlePayment';
  type: 'action';
  unsanitizedApiName: 'settle-payment';
  osdkMetadata: typeof $osdkMetadata;
}

export const settlePayment: settlePayment = {
  apiName: 'settlePayment',
  type: 'action',
  unsanitizedApiName: 'settle-payment',
  osdkMetadata: $osdkMetadata,
};
