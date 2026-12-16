import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objA2aTask = defineObject({
  apiName: "A2aTask",
  displayName: "A2A Task",
  pluralDisplayName: "A2A Tasks",
  description: "An A2A v1.0 task lifecycle instance bound to a mail thread, tracking state transitions from submission through execution to completion.",
  primaryKeyPropertyApiName: "taskId",
  titlePropertyApiName: "taskId",
  implementsInterfaces: interfaceMapping,
  properties: {
    taskId: str(),
    taskState: str(),
    submittedAt: ts(),
    completedAt: ts(),
    retryCount: int(),
    envelopeId: str(),
    agentCardId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAgentCard = defineObject({
  apiName: "AgentCard",
  displayName: "Agent Card",
  pluralDisplayName: "Agent Cards",
  description: "An A2A agent capability descriptor published as a JSON-LD document, advertising supported skills, authentication requirements, and endpoint bindings.",
  primaryKeyPropertyApiName: "agentCardId",
  titlePropertyApiName: "agentCardId",
  implementsInterfaces: interfaceMapping,
  properties: {
    agentCardId: str(),
    agentName: str(),
    agentVersion: str(),
    supportedSkills: str(),
    authenticationSchemes: str(),
    registeredAt: ts(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMailEnvelope = defineObject({
  apiName: "MailEnvelope",
  displayName: "Mail Envelope",
  pluralDisplayName: "Mail Envelopes",
  description: "An RFC 5322-compliant MIME envelope carrying the transport-neutral x402 v2 payment object and A2A protocol payload within a protected JSON body.",
  primaryKeyPropertyApiName: "envelopeId",
  titlePropertyApiName: "envelopeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    envelopeId: str(),
    messageId: str(),
    subject: str(),
    fromAddress: str(),
    toAddress: str(),
    sealedAt: ts(),
    isSealed: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMailThread = defineObject({
  apiName: "MailThread",
  displayName: "Mail Thread",
  pluralDisplayName: "Mail Threads",
  description: "An RFC 5322 threading container that groups related mail envelopes into a conversation, mapping the A2A task lifecycle onto email thread semantics.",
  primaryKeyPropertyApiName: "threadId",
  titlePropertyApiName: "threadId",
  implementsInterfaces: interfaceMapping,
  properties: {
    threadId: str(),
    threadSubject: str(),
    envelopeCount: int(),
    lastActivityAt: ts(),
    isArchived: bool(),
    threadDepth: int(),
    taskId: str(),
    mlsGroupId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMlsGroup = defineObject({
  apiName: "MlsGroup",
  displayName: "MLS Group",
  pluralDisplayName: "MLS Groups",
  description: "An RFC 9420 message/mls group providing asynchronous group communication with forward secrecy and post-compromise security for A2A agent collaboration.",
  primaryKeyPropertyApiName: "mlsGroupId",
  titlePropertyApiName: "mlsGroupId",
  implementsInterfaces: interfaceMapping,
  properties: {
    mlsGroupId: str(),
    groupEpoch: int(),
    memberCount: int(),
    lastKeyRotationAt: ts(),
    hasForwardSecrecy: bool(),
    hasPostCompromiseSecurity: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objX402PaymentObject = defineObject({
  apiName: "X402PaymentObject",
  displayName: "X402 Payment Object",
  pluralDisplayName: "X402 Payment Objects",
  description: "A transport-neutral x402 v2 payment object carried within the protected JSON body of a mail envelope, enabling agent-to-agent micropayment settlement.",
  primaryKeyPropertyApiName: "paymentObjectId",
  titlePropertyApiName: "paymentObjectId",
  implementsInterfaces: interfaceMapping,
  properties: {
    paymentObjectId: str(),
    paymentAmount: dbl(),
    paymentCurrency: str(),
    paymentStatus: str(),
    settledAt: ts(),
    isSettled: bool(),
    envelopeId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkTaskBelongsToThread = defineLink({
  apiName: "taskBelongsToThread",
  one: {
    object: objA2aTask,
    metadata: {
      apiName: "tasks",
      displayName: "tasks",
      pluralDisplayName: "tasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMailThread,
    metadata: {
      apiName: "thread",
      displayName: "thread",
      pluralDisplayName: "thread",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "taskId",
});

export const linkEnvelopeCarriesTask = defineLink({
  apiName: "envelopeCarriesTask",
  one: {
    object: objMailEnvelope,
    metadata: {
      apiName: "envelopes",
      displayName: "envelopes",
      pluralDisplayName: "envelopes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objA2aTask,
    metadata: {
      apiName: "task",
      displayName: "task",
      pluralDisplayName: "task",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "envelopeId",
});

export const linkAgentCardIssuedTask = defineLink({
  apiName: "agentCardIssuedTask",
  one: {
    object: objAgentCard,
    metadata: {
      apiName: "issuedTasks",
      displayName: "issuedTasks",
      pluralDisplayName: "issuedTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objA2aTask,
    metadata: {
      apiName: "issuingAgent",
      displayName: "issuingAgent",
      pluralDisplayName: "issuingAgent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "agentCardId",
});

export const linkEnvelopeContainsPayment = defineLink({
  apiName: "envelopeContainsPayment",
  one: {
    object: objMailEnvelope,
    metadata: {
      apiName: "envelopesViaEnvelopeContainsPayment",
      displayName: "envelopesViaEnvelopeContainsPayment",
      pluralDisplayName: "envelopesViaEnvelopeContainsPayment",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objX402PaymentObject,
    metadata: {
      apiName: "paymentObject",
      displayName: "paymentObject",
      pluralDisplayName: "paymentObject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "envelopeId",
});

export const linkMlsGroupSecuresThread = defineLink({
  apiName: "mlsGroupSecuresThread",
  one: {
    object: objMlsGroup,
    metadata: {
      apiName: "groups",
      displayName: "groups",
      pluralDisplayName: "groups",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMailThread,
    metadata: {
      apiName: "securedThread",
      displayName: "securedThread",
      pluralDisplayName: "securedThread",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "mlsGroupId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "mailA2aToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "mailA2aGovernedRecords",
      displayName: "mailA2aGovernedRecords",
      pluralDisplayName: "mailA2aGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objA2aTask,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "mailA2aToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "mailA2aDomainItems",
      displayName: "mailA2aDomainItems",
      pluralDisplayName: "mailA2aDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objA2aTask,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterAgentCard = defineCreateObjectAction({
  objectType: objAgentCard,
  apiName: "register-agent-card",
  displayName: "Register Agent Card",
  description: "Publishes a new A2A agent capability descriptor as a JSON-LD document, advertising supported skills, authentication requirements, and endpoint bindings for task delegation.",
  status: "active",
  parameterConfiguration: {
    agentCardId: reqStr(),
    agentName: reqStr(),
    agentVersion: reqStr(),
    supportedSkills: reqStr(),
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
  displayName: "Seal Mail Envelope",
  description: "Applies S/MIME 4.0 or OpenPGP/MIME cryptographic protection to a mail envelope, producing a sealed envelope with authenticated confidential one-to-one delivery semantics.",
  status: "active",
  parameterConfiguration: {
    envelopeId: reqStr(),
    messageId: reqStr(),
    subject: reqStr(),
    fromAddress: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitTask = defineCreateObjectAction({
  objectType: objA2aTask,
  apiName: "submit-task",
  displayName: "Submit A2A Task",
  description: "Creates a new A2A task instance and binds it to a mail thread, initiating the task lifecycle from the submitted state with execution mode and egress posture validation.",
  status: "active",
  parameterConfiguration: {
    taskId: reqStr(),
    taskState: reqStr(),
    submittedAt: reqTs(),
    completedAt: reqTs(),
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
  displayName: "Settle X402 Payment",
  description: "Processes the settlement of an x402 v2 payment object, transitioning its status from pending to settled or failed based on payment verification.",
  status: "active",
  parameterConfiguration: {
    paymentObjectId: reqStr(),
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
  description: "Initiates a key rotation event for an MLS group, advancing the epoch to maintain forward secrecy and post-compromise security guarantees.",
  status: "active",
  parameterConfiguration: {
    mlsGroupId: reqStr(),
    groupEpoch: reqInt(),
    memberCount: reqInt(),
    lastKeyRotationAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
