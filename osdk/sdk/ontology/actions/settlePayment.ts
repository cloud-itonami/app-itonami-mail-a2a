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
    paymentId: {
      displayName: 'PaymentId';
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
    settledAt: {
      displayName: 'SettledAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    taskId: {
      displayName: 'TaskId';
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
   * Marks an x402 payment object as settled and records the settlement timestamp.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly paymentAmount: ActionParam.PrimitiveType<'double'>;

    readonly paymentCurrency: ActionParam.PrimitiveType<'string'>;

    readonly paymentId: ActionParam.PrimitiveType<'string'>;

    readonly paymentStatus: ActionParam.PrimitiveType<'string'>;

    readonly settledAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly taskId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks an x402 payment object as settled and records the settlement timestamp.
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
 * Marks an x402 payment object as settled and records the settlement timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} paymentAmount
 * @param {ActionParam.PrimitiveType<"string">} paymentCurrency
 * @param {ActionParam.PrimitiveType<"string">} paymentId
 * @param {ActionParam.PrimitiveType<"string">} paymentStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [settledAt]
 * @param {ActionParam.PrimitiveType<"string">} [taskId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface settlePayment extends ActionDefinition<settlePayment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'settlePayment';
    description: 'Marks an x402 payment object as settled and records the settlement timestamp.';
    displayName: 'Settle Payment';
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
