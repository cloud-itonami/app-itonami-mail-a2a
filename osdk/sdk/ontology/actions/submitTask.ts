import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitTask {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    agentCardUri: {
      displayName: 'AgentCardUri';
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
    inputPayload: {
      displayName: 'InputPayload';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    outputPayload: {
      displayName: 'OutputPayload';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    taskId: {
      displayName: 'TaskId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    taskState: {
      displayName: 'TaskState';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    threadId: {
      displayName: 'ThreadId';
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
   * Creates a new A2A task and initiates the mail thread binding for task submission.
   */
  export interface Params {
    readonly agentCardUri: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly envelopeId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly inputPayload: ActionParam.PrimitiveType<'string'>;

    readonly outputPayload?: ActionParam.PrimitiveType<'string'> | null;

    readonly taskId: ActionParam.PrimitiveType<'string'>;

    readonly taskState: ActionParam.PrimitiveType<'string'>;

    readonly threadId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new A2A task and initiates the mail thread binding for task submission.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitTask.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitTask.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new A2A task and initiates the mail thread binding for task submission.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} agentCardUri
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [envelopeId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} inputPayload
 * @param {ActionParam.PrimitiveType<"string">} [outputPayload]
 * @param {ActionParam.PrimitiveType<"string">} taskId
 * @param {ActionParam.PrimitiveType<"string">} taskState
 * @param {ActionParam.PrimitiveType<"string">} [threadId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitTask extends ActionDefinition<submitTask.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitTask';
    description: 'Creates a new A2A task and initiates the mail thread binding for task submission.';
    displayName: 'Submit Task';
    modifiedEntities: {
      A2aTask: {
        created: true;
        modified: false;
      };
    };
    parameters: submitTask.ParamsDefinition;
    rid: 'ri.action.submit-task';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-task';

    signatures: submitTask.Signatures;
  };
  apiName: 'submitTask';
  type: 'action';
  unsanitizedApiName: 'submit-task';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitTask: submitTask = {
  apiName: 'submitTask',
  type: 'action',
  unsanitizedApiName: 'submit-task',
  osdkMetadata: $osdkMetadata,
};
