import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

import type {
  InterfaceDefinition as $InterfaceDefinition,
  InterfaceMetadata as $InterfaceMetadata,
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export type OsdkObjectLinks$DomainGovernedArtifact = {};

export namespace DomainGovernedArtifact {
  export type PropertyKeys = 'egressPermitted' | 'executionMode' | 'governanceStatus' | 'validationDigest';

  export interface Props {
    /**
     *   display name: 'Egress Permitted',
     *
     *   description: Green-Cross ADR-2608130100 egress posture (false by default).
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   display name: 'Execution Mode',
     *
     *   description: Palantir OSDK governed execution mode.
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   display name: 'Governance Status',
     *
     *   description: Fail-closed OSDK governance state.
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   display name: 'Validation Digest',
     *
     *   description: SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<DomainGovernedArtifact, DomainGovernedArtifact.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DomainGovernedArtifact.Props = keyof DomainGovernedArtifact.Props,
  > = $Osdk.Instance<DomainGovernedArtifact, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DomainGovernedArtifact.Props = keyof DomainGovernedArtifact.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DomainGovernedArtifact extends $InterfaceDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'interface';
  apiName: 'DomainGovernedArtifact';
  __DefinitionMetadata?: {
    objectSet: DomainGovernedArtifact.ObjectSet;
    props: DomainGovernedArtifact.Props;
    linksType: OsdkObjectLinks$DomainGovernedArtifact;
    strictProps: DomainGovernedArtifact.StrictProps;
    apiName: 'DomainGovernedArtifact';
    description: 'Common governed interface for cloud-itonami/app-itonami-mail-a2a under ADR-2608130100 and ADR-0093.';
    displayName: 'DomainGovernedArtifact';
    implementedBy: [];
    implements: [];
    links: {};
    properties: {
      /**
       *   display name: 'Egress Permitted',
       *
       *   description: Green-Cross ADR-2608130100 egress posture (false by default).
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   display name: 'Execution Mode',
       *
       *   description: Palantir OSDK governed execution mode.
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   display name: 'Governance Status',
       *
       *   description: Fail-closed OSDK governance state.
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   display name: 'Validation Digest',
       *
       *   description: SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.interface.DomainGovernedArtifact';
    type: 'interface';
  };
}

export const DomainGovernedArtifact = {
  type: 'interface',
  apiName: 'DomainGovernedArtifact',
  osdkMetadata: $osdkMetadata,
  internalDoNotUseMetadata: {
    rid: 'ri.interface.DomainGovernedArtifact',
  },
} satisfies DomainGovernedArtifact & { internalDoNotUseMetadata: { rid: string } } as DomainGovernedArtifact;
