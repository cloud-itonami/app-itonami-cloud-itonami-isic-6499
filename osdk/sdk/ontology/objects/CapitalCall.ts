import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { LimitedPartner } from './LimitedPartner.js';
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

export namespace CapitalCall {
  export type PropertyKeys =
    | 'callAmount'
    | 'callDate'
    | 'capitalCallId'
    | 'createdAt'
    | 'dueDate'
    | 'egressPermitted'
    | 'executionMode'
    | 'fullyCollected'
    | 'governanceStatus'
    | 'purpose'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly limitedPartners: LimitedPartner.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CallAmount'
     */
    readonly callAmount: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CallDate'
     */
    readonly callDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CapitalCallId'
     */
    readonly capitalCallId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DueDate'
     */
    readonly dueDate: $PropType['timestamp'] | undefined;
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
     *   display name: 'FullyCollected'
     */
    readonly fullyCollected: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Purpose'
     */
    readonly purpose: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<CapitalCall, CapitalCall.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CapitalCall.Props = keyof CapitalCall.Props,
  > = $Osdk.Instance<CapitalCall, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CapitalCall.Props = keyof CapitalCall.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CapitalCall extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CapitalCall';
  primaryKeyApiName: 'capitalCallId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CapitalCall.ObjectSet;
    props: CapitalCall.Props;
    linksType: CapitalCall.Links;
    strictProps: CapitalCall.StrictProps;
    requiredProps: 'capitalCallId';
    apiName: 'CapitalCall';
    description: 'A drawdown notice requesting committed capital from limited partners for a specific deployment.';
    displayName: 'Capital Call';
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
      limitedPartners: $ObjectMetadata.Link<LimitedPartner, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'capitalCallId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CallAmount'
       */
      callAmount: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CallDate'
       */
      callDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CapitalCallId'
       */
      capitalCallId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DueDate'
       */
      dueDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'FullyCollected'
       */
      fullyCollected: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Purpose'
       */
      purpose: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.CapitalCall';
    status: 'ACTIVE';
    titleProperty: 'capitalCallId';
    type: 'object';
    visibility: undefined;
  };
}

export const CapitalCall = {
  type: 'object',
  apiName: 'CapitalCall',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'capitalCallId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CapitalCall',
  },
} satisfies CapitalCall & { internalDoNotUseMetadata: { rid: string } } as CapitalCall;
