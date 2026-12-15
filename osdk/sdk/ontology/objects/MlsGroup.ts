import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MailEnvelope } from './MailEnvelope.js';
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
    | 'createdAt'
    | 'egressPermitted'
    | 'envelopeId'
    | 'epochNumber'
    | 'executionMode'
    | 'governanceStatus'
    | 'groupActive'
    | 'groupId'
    | 'lastRotationAt'
    | 'memberCount'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly securedByEnvelope: $SingleLinkAccessor<MailEnvelope>;
  }

  export interface Props {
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
     *   display name: 'EnvelopeId'
     */
    readonly envelopeId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EpochNumber'
     */
    readonly epochNumber: $PropType['integer'] | undefined;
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
     *   display name: 'GroupActive'
     */
    readonly groupActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GroupId'
     */
    readonly groupId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'LastRotationAt'
     */
    readonly lastRotationAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MemberCount'
     */
    readonly memberCount: $PropType['integer'] | undefined;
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
  primaryKeyApiName: 'groupId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MlsGroup.ObjectSet;
    props: MlsGroup.Props;
    linksType: MlsGroup.Links;
    strictProps: MlsGroup.StrictProps;
    requiredProps: 'groupId';
    apiName: 'MlsGroup';
    description: 'An RFC 9420 message/mls group providing asynchronous group communication with forward secrecy and post-compromise security.';
    displayName: 'MLS Group';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      securedByEnvelope: $ObjectMetadata.Link<MailEnvelope, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'groupId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'EnvelopeId'
       */
      envelopeId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EpochNumber'
       */
      epochNumber: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'GroupActive'
       */
      groupActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GroupId'
       */
      groupId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastRotationAt'
       */
      lastRotationAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MemberCount'
       */
      memberCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
    titleProperty: 'groupId';
    type: 'object';
    visibility: undefined;
  };
}

export const MlsGroup = {
  type: 'object',
  apiName: 'MlsGroup',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'groupId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MlsGroup',
  },
} satisfies MlsGroup & { internalDoNotUseMetadata: { rid: string } } as MlsGroup;
