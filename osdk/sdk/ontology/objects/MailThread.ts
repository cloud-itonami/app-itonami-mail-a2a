import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { A2aTask } from './A2aTask.js';
import type { MlsGroup } from './MlsGroup.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace MailThread {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'createdAt'
    | 'egressPermitted'
    | 'envelopeCount'
    | 'executionMode'
    | 'governanceStatus'
    | 'isArchived'
    | 'lastActivityAt'
    | 'mlsGroupId'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'taskId'
    | 'threadDepth'
    | 'threadId'
    | 'threadSubject'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly securedThread: $SingleLinkAccessor<MlsGroup>;
    readonly thread: $SingleLinkAccessor<A2aTask>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EnvelopeCount'
     */
    readonly envelopeCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsArchived'
     */
    readonly isArchived: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastActivityAt'
     */
    readonly lastActivityAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MlsGroupId'
     */
    readonly mlsGroupId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TaskId'
     */
    readonly taskId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ThreadDepth'
     */
    readonly threadDepth: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ThreadId'
     */
    readonly threadId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ThreadSubject'
     */
    readonly threadSubject: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<MailThread, MailThread.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MailThread.Props = keyof MailThread.Props,
  > = $Osdk.Instance<MailThread, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MailThread.Props = keyof MailThread.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MailThread extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MailThread';
  primaryKeyApiName: 'threadId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MailThread.ObjectSet;
    props: MailThread.Props;
    linksType: MailThread.Links;
    strictProps: MailThread.StrictProps;
    requiredProps: 'threadId';
    apiName: 'MailThread';
    description: 'An RFC 5322 threading container that groups related mail envelopes into a conversation, mapping the A2A task lifecycle onto email thread semantics.';
    displayName: 'Mail Thread';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      securedThread: $ObjectMetadata.Link<MlsGroup, false>;
      thread: $ObjectMetadata.Link<A2aTask, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'threadId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EnvelopeCount'
       */
      envelopeCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsArchived'
       */
      isArchived: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastActivityAt'
       */
      lastActivityAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MlsGroupId'
       */
      mlsGroupId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TaskId'
       */
      taskId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ThreadDepth'
       */
      threadDepth: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ThreadId'
       */
      threadId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ThreadSubject'
       */
      threadSubject: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.MailThread';
    status: 'ACTIVE';
    titleProperty: 'threadId';
    type: 'object';
    visibility: undefined;
  };
}

export const MailThread = {
  type: 'object',
  apiName: 'MailThread',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'threadId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MailThread',
  },
} satisfies MailThread & { internalDoNotUseMetadata: { rid: string } } as MailThread;
