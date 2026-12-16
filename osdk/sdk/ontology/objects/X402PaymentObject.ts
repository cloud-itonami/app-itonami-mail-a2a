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

export namespace X402PaymentObject {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'createdAt'
    | 'egressPermitted'
    | 'envelopeId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isSettled'
    | 'ontologyVerificationState'
    | 'paymentAmount'
    | 'paymentCurrency'
    | 'paymentObjectId'
    | 'paymentStatus'
    | 'repositoryAnchorId'
    | 'settledAt'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly paymentObject: $SingleLinkAccessor<MailEnvelope>;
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
     *   display name: 'EnvelopeId'
     */
    readonly envelopeId: $PropType['string'] | undefined;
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
     *   display name: 'IsSettled'
     */
    readonly isSettled: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PaymentAmount'
     */
    readonly paymentAmount: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PaymentCurrency'
     */
    readonly paymentCurrency: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PaymentObjectId'
     */
    readonly paymentObjectId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PaymentStatus'
     */
    readonly paymentStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SettledAt'
     */
    readonly settledAt: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<X402PaymentObject, X402PaymentObject.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof X402PaymentObject.Props = keyof X402PaymentObject.Props,
  > = $Osdk.Instance<X402PaymentObject, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof X402PaymentObject.Props = keyof X402PaymentObject.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface X402PaymentObject extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'X402PaymentObject';
  primaryKeyApiName: 'paymentObjectId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: X402PaymentObject.ObjectSet;
    props: X402PaymentObject.Props;
    linksType: X402PaymentObject.Links;
    strictProps: X402PaymentObject.StrictProps;
    requiredProps: 'paymentObjectId';
    apiName: 'X402PaymentObject';
    description: 'A transport-neutral x402 v2 payment object carried within the protected JSON body of a mail envelope, enabling agent-to-agent micropayment settlement.';
    displayName: 'X402 Payment Object';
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
      paymentObject: $ObjectMetadata.Link<MailEnvelope, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'paymentObjectId';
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
       *   display name: 'EnvelopeId'
       */
      envelopeId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsSettled'
       */
      isSettled: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PaymentAmount'
       */
      paymentAmount: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PaymentCurrency'
       */
      paymentCurrency: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PaymentObjectId'
       */
      paymentObjectId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PaymentStatus'
       */
      paymentStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SettledAt'
       */
      settledAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.X402PaymentObject';
    status: 'ACTIVE';
    titleProperty: 'paymentObjectId';
    type: 'object';
    visibility: undefined;
  };
}

export const X402PaymentObject = {
  type: 'object',
  apiName: 'X402PaymentObject',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'paymentObjectId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.X402PaymentObject',
  },
} satisfies X402PaymentObject & { internalDoNotUseMetadata: { rid: string } } as X402PaymentObject;
