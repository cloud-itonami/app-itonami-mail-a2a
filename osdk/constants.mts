export const REPO_FULL_NAME = "cloud-itonami/app-itonami-mail-a2a" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-mail-a2a-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.maila2a" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiMailA2a" as const;
export const ONTOLOGY_DISPLAY_NAME = "MailA2A Ontology" as const;
export const ONTOLOGY_SUMMARY = "Store-and-forward email binding for A2A v1.0 with x402 payment objects and MLS-protected groups, mapping the A2A task lifecycle onto RFC 5322 threads and MIME parts." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "mailA2aToRepositoryAnchor",
    "fromObject": "A2aTask",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "mailA2aToCanonicalParent",
    "fromObject": "A2aTask",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/mail-a2a-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "A2aTask": "taskId",
  "AgentCard": "agentCardId",
  "MailEnvelope": "envelopeId",
  "MailThread": "threadId",
  "MlsGroup": "mlsGroupId",
  "X402PaymentObject": "paymentObjectId"
} as const;
export const ACTION_BINDINGS = {
  "register-agent-card": {
    "objectType": "AgentCard",
    "primaryKey": "agentCardId"
  },
  "seal-envelope": {
    "objectType": "MailEnvelope",
    "primaryKey": "envelopeId"
  },
  "submit-task": {
    "objectType": "A2aTask",
    "primaryKey": "taskId"
  },
  "settle-payment": {
    "objectType": "X402PaymentObject",
    "primaryKey": "paymentObjectId"
  },
  "rotate-mls-keys": {
    "objectType": "MlsGroup",
    "primaryKey": "mlsGroupId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
