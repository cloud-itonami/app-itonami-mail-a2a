import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { A2aTask } from './A2aTask.js';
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
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'paymentAmount'
    | 'paymentCurrency'
    | 'paymentId'
    | 'paymentStatus'
    | 'settledAt'
    | 'taskId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly requiredByTask: $SingleLinkAccessor<A2aTask>;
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
     *   display name: 'PaymentId'
     */
    readonly paymentId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PaymentStatus'
     */
    readonly paymentStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SettledAt'
     */
    readonly settledAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TaskId'
     */
    readonly taskId: $PropType['string'] | undefined;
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
  primaryKeyApiName: 'paymentId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: X402PaymentObject.ObjectSet;
    props: X402PaymentObject.Props;
    linksType: X402PaymentObject.Links;
    strictProps: X402PaymentObject.StrictProps;
    requiredProps: 'paymentId';
    apiName: 'X402PaymentObject';
    description: 'A transport-neutral x402 v2 payment object carried within the protected JSON body of a mail envelope.';
    displayName: 'X402 Payment Object';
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
      requiredByTask: $ObjectMetadata.Link<A2aTask, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'paymentId';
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
       *   display name: 'PaymentId'
       */
      paymentId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PaymentStatus'
       */
      paymentStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SettledAt'
       */
      settledAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TaskId'
       */
      taskId: $PropertyDef<'string', 'nullable', 'single'>;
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
    titleProperty: 'paymentId';
    type: 'object';
    visibility: undefined;
  };
}

export const X402PaymentObject = {
  type: 'object',
  apiName: 'X402PaymentObject',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'paymentId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.X402PaymentObject',
  },
} satisfies X402PaymentObject & { internalDoNotUseMetadata: { rid: string } } as X402PaymentObject;
