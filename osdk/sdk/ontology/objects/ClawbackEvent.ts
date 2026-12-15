import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PortfolioCompany } from './PortfolioCompany.js';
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

export namespace ClawbackEvent {
  export type PropertyKeys =
    | 'clawbackAmount'
    | 'clawbackEventId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'onChainSettlement'
    | 'portfolioCompanyId'
    | 'repaidAmount'
    | 'repaymentStatus'
    | 'triggerDate'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly portfolioCompany: $SingleLinkAccessor<PortfolioCompany>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ClawbackAmount'
     */
    readonly clawbackAmount: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ClawbackEventId'
     */
    readonly clawbackEventId: $PropType['string'];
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
     *   display name: 'OnChainSettlement'
     */
    readonly onChainSettlement: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PortfolioCompanyId'
     */
    readonly portfolioCompanyId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepaidAmount'
     */
    readonly repaidAmount: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepaymentStatus'
     */
    readonly repaymentStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TriggerDate'
     */
    readonly triggerDate: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ClawbackEvent, ClawbackEvent.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ClawbackEvent.Props = keyof ClawbackEvent.Props,
  > = $Osdk.Instance<ClawbackEvent, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ClawbackEvent.Props = keyof ClawbackEvent.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ClawbackEvent extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ClawbackEvent';
  primaryKeyApiName: 'clawbackEventId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ClawbackEvent.ObjectSet;
    props: ClawbackEvent.Props;
    linksType: ClawbackEvent.Links;
    strictProps: ClawbackEvent.StrictProps;
    requiredProps: 'clawbackEventId';
    apiName: 'ClawbackEvent';
    description: 'A reconciliation event tracking GP clawback obligations and repayment status after fund distributions.';
    displayName: 'GP Clawback Event';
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
      portfolioCompany: $ObjectMetadata.Link<PortfolioCompany, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'clawbackEventId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ClawbackAmount'
       */
      clawbackAmount: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ClawbackEventId'
       */
      clawbackEventId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'OnChainSettlement'
       */
      onChainSettlement: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PortfolioCompanyId'
       */
      portfolioCompanyId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepaidAmount'
       */
      repaidAmount: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepaymentStatus'
       */
      repaymentStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TriggerDate'
       */
      triggerDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.ClawbackEvent';
    status: 'ACTIVE';
    titleProperty: 'clawbackEventId';
    type: 'object';
    visibility: undefined;
  };
}

export const ClawbackEvent = {
  type: 'object',
  apiName: 'ClawbackEvent',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'clawbackEventId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ClawbackEvent',
  },
} satisfies ClawbackEvent & { internalDoNotUseMetadata: { rid: string } } as ClawbackEvent;
