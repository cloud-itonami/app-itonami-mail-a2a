<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-mail-a2a — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-mail-a2a-v1`
- **Display Name**: MailA2A Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `mailA2aToRepositoryAnchor` -> `gov.RepositoryAnchor`, `mailA2aToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `A2aTask` (PK: `taskId`) — An A2A v1.0 task lifecycle instance bound to a mail thread, tracking state transitions from submission through execution to completion.
- `AgentCard` (PK: `agentCardId`) — An A2A agent capability descriptor published as a JSON-LD document, advertising supported skills, authentication requirements, and endpoint bindings.
- `MailEnvelope` (PK: `envelopeId`) — An RFC 5322-compliant MIME envelope carrying the transport-neutral x402 v2 payment object and A2A protocol payload within a protected JSON body.
- `MailThread` (PK: `threadId`) — An RFC 5322 threading container that groups related mail envelopes into a conversation, mapping the A2A task lifecycle onto email thread semantics.
- `MlsGroup` (PK: `mlsGroupId`) — An RFC 9420 message/mls group providing asynchronous group communication with forward secrecy and post-compromise security for A2A agent collaboration.
- `X402PaymentObject` (PK: `paymentObjectId`) — A transport-neutral x402 v2 payment object carried within the protected JSON body of a mail envelope, enabling agent-to-agent micropayment settlement.
