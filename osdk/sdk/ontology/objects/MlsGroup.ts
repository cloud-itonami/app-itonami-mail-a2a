import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MailThread } from './MailThread.js';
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

export namespace MlsGroup {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'groupEpoch'
    | 'hasForwardSecrecy'
    | 'hasPostCompromiseSecurity'
    | 'lastKeyRotationAt'
    | 'memberCount'
    | 'mlsGroupId'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly groups: MailThread.ObjectSet;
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
     *   display name: 'GroupEpoch'
     */
    readonly groupEpoch: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HasForwardSecrecy'
     */
    readonly hasForwardSecrecy: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HasPostCompromiseSecurity'
     */
    readonly hasPostCompromiseSecurity: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastKeyRotationAt'
     */
    readonly lastKeyRotationAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MemberCount'
     */
    readonly memberCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MlsGroupId'
     */
    readonly mlsGroupId: $PropType['string'];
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

  export interface ObjectSet extends $ObjectSet<MlsGroup, MlsGroup.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MlsGroup.Props = keyof MlsGroup.Props,
  > = $Osdk.Instance<MlsGroup, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MlsGroup.Props = keyof MlsGroup.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MlsGroup extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MlsGroup';
  primaryKeyApiName: 'mlsGroupId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MlsGroup.ObjectSet;
    props: MlsGroup.Props;
    linksType: MlsGroup.Links;
    strictProps: MlsGroup.StrictProps;
    requiredProps: 'mlsGroupId';
    apiName: 'MlsGroup';
    description: 'An RFC 9420 message/mls group providing asynchronous group communication with forward secrecy and post-compromise security for A2A agent collaboration.';
    displayName: 'MLS Group';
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
      groups: $ObjectMetadata.Link<MailThread, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'mlsGroupId';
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
       *   display name: 'GroupEpoch'
       */
      groupEpoch: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HasForwardSecrecy'
       */
      hasForwardSecrecy: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HasPostCompromiseSecurity'
       */
      hasPostCompromiseSecurity: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastKeyRotationAt'
       */
      lastKeyRotationAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MemberCount'
       */
      memberCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MlsGroupId'
       */
      mlsGroupId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    rid: 'ri.MlsGroup';
    status: 'ACTIVE';
    titleProperty: 'mlsGroupId';
    type: 'object';
    visibility: undefined;
  };
}

export const MlsGroup = {
  type: 'object',
  apiName: 'MlsGroup',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'mlsGroupId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MlsGroup',
  },
} satisfies MlsGroup & { internalDoNotUseMetadata: { rid: string } } as MlsGroup;
