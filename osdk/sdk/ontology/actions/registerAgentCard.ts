import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerAgentCard {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    agentName: {
      displayName: 'AgentName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    cardActive: {
      displayName: 'CardActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    cardId: {
      displayName: 'CardId';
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
    endpointUri: {
      displayName: 'EndpointUri';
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
    supportedBindings: {
      displayName: 'SupportedBindings';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Registers or updates an agent card document in the ontology for agent discovery.
   */
  export interface Params {
    readonly agentName: ActionParam.PrimitiveType<'string'>;

    readonly cardActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly cardId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly endpointUri: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly supportedBindings: ActionParam.PrimitiveType<'string'>;

    readonly taskId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers or updates an agent card document in the ontology for agent discovery.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerAgentCard.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerAgentCard.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers or updates an agent card document in the ontology for agent discovery.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} agentName
 * @param {ActionParam.PrimitiveType<"boolean">} [cardActive]
 * @param {ActionParam.PrimitiveType<"string">} cardId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} endpointUri
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} supportedBindings
 * @param {ActionParam.PrimitiveType<"string">} [taskId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerAgentCard extends ActionDefinition<registerAgentCard.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerAgentCard';
    description: 'Registers or updates an agent card document in the ontology for agent discovery.';
    displayName: 'Register Agent Card';
    modifiedEntities: {
      AgentCard: {
        created: true;
        modified: false;
      };
    };
    parameters: registerAgentCard.ParamsDefinition;
    rid: 'ri.action.register-agent-card';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-agent-card';

    signatures: registerAgentCard.Signatures;
  };
  apiName: 'registerAgentCard';
  type: 'action';
  unsanitizedApiName: 'register-agent-card';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerAgentCard: registerAgentCard = {
  apiName: 'registerAgentCard',
  type: 'action',
  unsanitizedApiName: 'register-agent-card',
  osdkMetadata: $osdkMetadata,
};
