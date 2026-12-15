import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { TermSheet } from './TermSheet.js';
import type { ClawbackEvent } from './ClawbackEvent.js';
import type { DealPipeline } from './DealPipeline.js';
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

export namespace PortfolioCompany {
  export type PropertyKeys =
    | 'companyName'
    | 'createdAt'
    | 'currentValuation'
    | 'dealId'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'investedCapital'
    | 'kpiBurnRate'
    | 'kpiRevenue'
    | 'ownershipPercent'
    | 'portfolioCompanyId'
    | 'termSheetId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly clawbackEvents: ClawbackEvent.ObjectSet;
    readonly deal: $SingleLinkAccessor<DealPipeline>;
    readonly termSheet: $SingleLinkAccessor<TermSheet>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CompanyName'
     */
    readonly companyName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CurrentValuation'
     */
    readonly currentValuation: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DealId'
     */
    readonly dealId: $PropType['string'] | undefined;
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
     *   display name: 'InvestedCapital'
     */
    readonly investedCapital: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'KpiBurnRate'
     */
    readonly kpiBurnRate: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'KpiRevenue'
     */
    readonly kpiRevenue: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OwnershipPercent'
     */
    readonly ownershipPercent: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PortfolioCompanyId'
     */
    readonly portfolioCompanyId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'TermSheetId'
     */
    readonly termSheetId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<PortfolioCompany, PortfolioCompany.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PortfolioCompany.Props = keyof PortfolioCompany.Props,
  > = $Osdk.Instance<PortfolioCompany, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PortfolioCompany.Props = keyof PortfolioCompany.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PortfolioCompany extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PortfolioCompany';
  primaryKeyApiName: 'portfolioCompanyId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PortfolioCompany.ObjectSet;
    props: PortfolioCompany.Props;
    linksType: PortfolioCompany.Links;
    strictProps: PortfolioCompany.StrictProps;
    requiredProps: 'portfolioCompanyId';
    apiName: 'PortfolioCompany';
    description: "An invested company in the fund's portfolio, tracked with KPIs and performance metrics.";
    displayName: 'Portfolio Company';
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
      clawbackEvents: $ObjectMetadata.Link<ClawbackEvent, true>;
      deal: $ObjectMetadata.Link<DealPipeline, false>;
      termSheet: $ObjectMetadata.Link<TermSheet, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'portfolioCompanyId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CompanyName'
       */
      companyName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CurrentValuation'
       */
      currentValuation: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DealId'
       */
      dealId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'InvestedCapital'
       */
      investedCapital: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'KpiBurnRate'
       */
      kpiBurnRate: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'KpiRevenue'
       */
      kpiRevenue: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OwnershipPercent'
       */
      ownershipPercent: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PortfolioCompanyId'
       */
      portfolioCompanyId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TermSheetId'
       */
      termSheetId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.PortfolioCompany';
    status: 'ACTIVE';
    titleProperty: 'portfolioCompanyId';
    type: 'object';
    visibility: undefined;
  };
}

export const PortfolioCompany = {
  type: 'object',
  apiName: 'PortfolioCompany',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'portfolioCompanyId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PortfolioCompany',
  },
} satisfies PortfolioCompany & { internalDoNotUseMetadata: { rid: string } } as PortfolioCompany;
