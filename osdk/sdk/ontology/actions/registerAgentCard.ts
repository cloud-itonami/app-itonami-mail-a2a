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
    agentCardId: {
      displayName: 'AgentCardId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    agentName: {
      displayName: 'AgentName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    agentVersion: {
      displayName: 'AgentVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    authenticationSchemes: {
      displayName: 'AuthenticationSchemes';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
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
    isActive: {
      displayName: 'IsActive';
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
    registeredAt: {
      displayName: 'RegisteredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    supportedSkills: {
      displayName: 'SupportedSkills';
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
   * Publishes a new A2A agent capability descriptor as a JSON-LD document, advertising supported skills, authentication requirements, and endpoint bindings for task delegation.
   */
  export interface Params {
    readonly agentCardId: ActionParam.PrimitiveType<'string'>;

    readonly agentName: ActionParam.PrimitiveType<'string'>;

    readonly agentVersion: ActionParam.PrimitiveType<'string'>;

    readonly authenticationSchemes?: ActionParam.PrimitiveType<'string'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly registeredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly supportedSkills: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Publishes a new A2A agent capability descriptor as a JSON-LD document, advertising supported skills, authentication requirements, and endpoint bindings for task delegation.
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
 * Publishes a new A2A agent capability descriptor as a JSON-LD document, advertising supported skills, authentication requirements, and endpoint bindings for task delegation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} agentCardId
 * @param {ActionParam.PrimitiveType<"string">} agentName
 * @param {ActionParam.PrimitiveType<"string">} agentVersion
 * @param {ActionParam.PrimitiveType<"string">} [authenticationSchemes]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"timestamp">} [registeredAt]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} supportedSkills
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerAgentCard extends ActionDefinition<registerAgentCard.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerAgentCard';
    description: 'Publishes a new A2A agent capability descriptor as a JSON-LD document, advertising supported skills, authentication requirements, and endpoint bindings for task delegation.';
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
