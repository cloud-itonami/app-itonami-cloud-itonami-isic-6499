import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CapitalCall } from './CapitalCall.js';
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

export namespace LimitedPartner {
  export type PropertyKeys =
    | 'accreditedStatus'
    | 'capitalCallId'
    | 'commitmentAmount'
    | 'createdAt'
    | 'drawnAmount'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'joinedAt'
    | 'lpId'
    | 'lpName'
    | 'settlementMethod'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly capitalCall: $SingleLinkAccessor<CapitalCall>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AccreditedStatus'
     */
    readonly accreditedStatus: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CapitalCallId'
     */
    readonly capitalCallId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CommitmentAmount'
     */
    readonly commitmentAmount: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DrawnAmount'
     */
    readonly drawnAmount: $PropType['double'] | undefined;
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
     *   display name: 'JoinedAt'
     */
    readonly joinedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LpId'
     */
    readonly lpId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'LpName'
     */
    readonly lpName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SettlementMethod'
     */
    readonly settlementMethod: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<LimitedPartner, LimitedPartner.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LimitedPartner.Props = keyof LimitedPartner.Props,
  > = $Osdk.Instance<LimitedPartner, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LimitedPartner.Props = keyof LimitedPartner.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface LimitedPartner extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'LimitedPartner';
  primaryKeyApiName: 'lpId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: LimitedPartner.ObjectSet;
    props: LimitedPartner.Props;
    linksType: LimitedPartner.Links;
    strictProps: LimitedPartner.StrictProps;
    requiredProps: 'lpId';
    apiName: 'LimitedPartner';
    description: 'An institutional or accredited investor who commits capital to the fund and receives distributions.';
    displayName: 'Limited Partner';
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
      capitalCall: $ObjectMetadata.Link<CapitalCall, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'lpId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AccreditedStatus'
       */
      accreditedStatus: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CapitalCallId'
       */
      capitalCallId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CommitmentAmount'
       */
      commitmentAmount: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DrawnAmount'
       */
      drawnAmount: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'JoinedAt'
       */
      joinedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LpId'
       */
      lpId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LpName'
       */
      lpName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SettlementMethod'
       */
      settlementMethod: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.LimitedPartner';
    status: 'ACTIVE';
    titleProperty: 'lpId';
    type: 'object';
    visibility: undefined;
  };
}

export const LimitedPartner = {
  type: 'object',
  apiName: 'LimitedPartner',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'lpId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.LimitedPartner',
  },
} satisfies LimitedPartner & { internalDoNotUseMetadata: { rid: string } } as LimitedPartner;
