export const REPO_FULL_NAME = "cloud-itonami/app-itonami-mail-a2a" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-mail-a2a-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.maila2a" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiMailA2a" as const;
export const ONTOLOGY_DISPLAY_NAME = "MailA2A Ontology" as const;
export const ONTOLOGY_SUMMARY = "Store-and-forward email binding for A2A v1.0 that maps task lifecycle onto RFC 5322 threads with x402 payment objects and MLS-protected groups." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/mail-a2a-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MailThread": "threadId",
  "A2aTask": "taskId",
  "X402PaymentObject": "paymentId",
  "MlsGroup": "groupId",
  "MailEnvelope": "envelopeId",
  "AgentCard": "cardId"
} as const;
export const ACTION_BINDINGS = {
  "submit-task": {
    "objectType": "A2aTask",
    "primaryKey": "taskId"
  },
  "settle-payment": {
    "objectType": "X402PaymentObject",
    "primaryKey": "paymentId"
  },
  "rotate-mls-keys": {
    "objectType": "MlsGroup",
    "primaryKey": "groupId"
  },
  "seal-envelope": {
    "objectType": "MailEnvelope",
    "primaryKey": "envelopeId"
  },
  "register-agent-card": {
    "objectType": "AgentCard",
    "primaryKey": "cardId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
