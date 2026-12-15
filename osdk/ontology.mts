import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-mail-a2a under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMailThread = defineObject({
  apiName: "MailThread",
  displayName: "Mail Thread",
  pluralDisplayName: "Mail Threads",
  description: "An RFC 5322 message thread that serves as the transport carrier for A2A task lifecycle state transitions.",
  primaryKeyPropertyApiName: "threadId",
  titlePropertyApiName: "threadId",
  implementsInterfaces: interfaceMapping,
  properties: {
    threadId: str(),
    subjectLine: str(),
    messageId: str(),
    threadState: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objA2aTask = defineObject({
  apiName: "A2aTask",
  displayName: "A2A Task",
  pluralDisplayName: "A2A Tasks",
  description: "An A2A v1.0 task entity whose lifecycle is bound to mail thread state transitions.",
  primaryKeyPropertyApiName: "taskId",
  titlePropertyApiName: "taskId",
  implementsInterfaces: interfaceMapping,
  properties: {
    taskId: str(),
    taskState: str(),
    agentCardUri: str(),
    inputPayload: str(),
    outputPayload: str(),
    threadId: str(),
    envelopeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objX402PaymentObject = defineObject({
  apiName: "X402PaymentObject",
  displayName: "X402 Payment Object",
  pluralDisplayName: "X402 Payment Objects",
  description: "A transport-neutral x402 v2 payment object carried within the protected JSON body of a mail envelope.",
  primaryKeyPropertyApiName: "paymentId",
  titlePropertyApiName: "paymentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    paymentId: str(),
    paymentAmount: dbl(),
    paymentCurrency: str(),
    paymentStatus: str(),
    settledAt: ts(),
    taskId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMlsGroup = defineObject({
  apiName: "MlsGroup",
  displayName: "MLS Group",
  pluralDisplayName: "MLS Groups",
  description: "An RFC 9420 message/mls group providing asynchronous group communication with forward secrecy and post-compromise security.",
  primaryKeyPropertyApiName: "groupId",
  titlePropertyApiName: "groupId",
  implementsInterfaces: interfaceMapping,
  properties: {
    groupId: str(),
    epochNumber: int(),
    memberCount: int(),
    lastRotationAt: ts(),
    groupActive: bool(),
    envelopeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMailEnvelope = defineObject({
  apiName: "MailEnvelope",
  displayName: "Mail Envelope",
  pluralDisplayName: "Mail Envelopes",
  description: "A MIME envelope conforming to envelope-v1.schema.json that carries the A2A task payload and optional x402 payment objects.",
  primaryKeyPropertyApiName: "envelopeId",
  titlePropertyApiName: "envelopeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    envelopeId: str(),
    envelopeVersion: str(),
    mimeType: str(),
    securityFormat: str(),
    payloadSizeBytes: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAgentCard = defineObject({
  apiName: "AgentCard",
  displayName: "Agent Card",
  pluralDisplayName: "Agent Cards",
  description: "An agent card document describing a remote agent's capabilities, endpoints, and supported bindings.",
  primaryKeyPropertyApiName: "cardId",
  titlePropertyApiName: "cardId",
  implementsInterfaces: interfaceMapping,
  properties: {
    cardId: str(),
    agentName: str(),
    supportedBindings: str(),
    endpointUri: str(),
    cardActive: bool(),
    taskId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkThreadCarriesTask = defineLink({
  apiName: "threadCarriesTask",
  one: {
    object: objMailThread,
    metadata: {
      apiName: "carriedTasks",
      displayName: "carriedTasks",
      pluralDisplayName: "carriedTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objA2aTask,
    metadata: {
      apiName: "carryingThread",
      displayName: "carryingThread",
      pluralDisplayName: "carryingThread",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "threadId",
});

export const linkTaskRequiresPayment = defineLink({
  apiName: "taskRequiresPayment",
  one: {
    object: objA2aTask,
    metadata: {
      apiName: "requiredPayments",
      displayName: "requiredPayments",
      pluralDisplayName: "requiredPayments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objX402PaymentObject,
    metadata: {
      apiName: "requiredByTask",
      displayName: "requiredByTask",
      pluralDisplayName: "requiredByTask",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "taskId",
});

export const linkEnvelopeDeliversTask = defineLink({
  apiName: "envelopeDeliversTask",
  one: {
    object: objMailEnvelope,
    metadata: {
      apiName: "deliveredTasks",
      displayName: "deliveredTasks",
      pluralDisplayName: "deliveredTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objA2aTask,
    metadata: {
      apiName: "deliveringEnvelope",
      displayName: "deliveringEnvelope",
      pluralDisplayName: "deliveringEnvelope",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "envelopeId",
});

export const linkEnvelopeSecuresGroup = defineLink({
  apiName: "envelopeSecuresGroup",
  one: {
    object: objMailEnvelope,
    metadata: {
      apiName: "securesGroups",
      displayName: "securesGroups",
      pluralDisplayName: "securesGroups",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMlsGroup,
    metadata: {
      apiName: "securedByEnvelope",
      displayName: "securedByEnvelope",
      pluralDisplayName: "securedByEnvelope",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "envelopeId",
});

export const linkTaskTargetsAgent = defineLink({
  apiName: "taskTargetsAgent",
  one: {
    object: objA2aTask,
    metadata: {
      apiName: "targetedAgents",
      displayName: "targetedAgents",
      pluralDisplayName: "targetedAgents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAgentCard,
    metadata: {
      apiName: "targetingTask",
      displayName: "targetingTask",
      pluralDisplayName: "targetingTask",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "taskId",
});

export const actionSubmitTask = defineCreateObjectAction({
  objectType: objA2aTask,
  apiName: "submit-task",
  displayName: "Submit Task",
  description: "Creates a new A2A task and initiates the mail thread binding for task submission.",
  status: "active",
  parameterConfiguration: {
    taskId: reqStr(),
    taskState: reqStr(),
    agentCardUri: reqStr(),
    inputPayload: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSettlePayment = defineCreateObjectAction({
  objectType: objX402PaymentObject,
  apiName: "settle-payment",
  displayName: "Settle Payment",
  description: "Marks an x402 payment object as settled and records the settlement timestamp.",
  status: "active",
  parameterConfiguration: {
    paymentId: reqStr(),
    paymentAmount: reqDbl(),
    paymentCurrency: reqStr(),
    paymentStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRotateMlsKeys = defineCreateObjectAction({
  objectType: objMlsGroup,
  apiName: "rotate-mls-keys",
  displayName: "Rotate MLS Keys",
  description: "Triggers a key rotation within the MLS group, advancing the epoch and updating member keys.",
  status: "active",
  parameterConfiguration: {
    groupId: reqStr(),
    epochNumber: reqInt(),
    memberCount: reqInt(),
    lastRotationAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealEnvelope = defineCreateObjectAction({
  objectType: objMailEnvelope,
  apiName: "seal-envelope",
  displayName: "Seal Envelope",
  description: "Applies the specified security format (S/MIME, OpenPGP, or MLS) to seal the mail envelope.",
  status: "active",
  parameterConfiguration: {
    envelopeId: reqStr(),
    envelopeVersion: reqStr(),
    mimeType: reqStr(),
    securityFormat: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterAgentCard = defineCreateObjectAction({
  objectType: objAgentCard,
  apiName: "register-agent-card",
  displayName: "Register Agent Card",
  description: "Registers or updates an agent card document in the ontology for agent discovery.",
  status: "active",
  parameterConfiguration: {
    cardId: reqStr(),
    agentName: reqStr(),
    supportedBindings: reqStr(),
    endpointUri: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
