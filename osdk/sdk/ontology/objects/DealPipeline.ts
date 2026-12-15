import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { TermSheet } from './TermSheet.js';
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

export namespace DealPipeline {
  export type PropertyKeys =
    | 'createdAt'
    | 'dealId'
    | 'dealName'
    | 'egressPermitted'
    | 'estimatedValuation'
    | 'executionMode'
    | 'governanceStatus'
    | 'instrumentType'
    | 'stage'
    | 'targetCompany'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly portfolioCompanies: PortfolioCompany.ObjectSet;
    readonly termSheets: TermSheet.ObjectSet;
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
     *   display name: 'DealId'
     */
    readonly dealId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'DealName'
     */
    readonly dealName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EstimatedValuation'
     */
    readonly estimatedValuation: $PropType['double'] | undefined;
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
     *   display name: 'InstrumentType'
     */
    readonly instrumentType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Stage'
     */
    readonly stage: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetCompany'
     */
    readonly targetCompany: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<DealPipeline, DealPipeline.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DealPipeline.Props = keyof DealPipeline.Props,
  > = $Osdk.Instance<DealPipeline, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DealPipeline.Props = keyof DealPipeline.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DealPipeline extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DealPipeline';
  primaryKeyApiName: 'dealId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DealPipeline.ObjectSet;
    props: DealPipeline.Props;
    linksType: DealPipeline.Links;
    strictProps: DealPipeline.StrictProps;
    requiredProps: 'dealId';
    apiName: 'DealPipeline';
    description: 'A prospective investment opportunity tracked through sourcing, screening, and due-diligence stages.';
    displayName: 'Deal Pipeline';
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
      portfolioCompanies: $ObjectMetadata.Link<PortfolioCompany, true>;
      termSheets: $ObjectMetadata.Link<TermSheet, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'dealId';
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
       *   display name: 'DealId'
       */
      dealId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DealName'
       */
      dealName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EstimatedValuation'
       */
      estimatedValuation: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'InstrumentType'
       */
      instrumentType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Stage'
       */
      stage: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetCompany'
       */
      targetCompany: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.DealPipeline';
    status: 'ACTIVE';
    titleProperty: 'dealId';
    type: 'object';
    visibility: undefined;
  };
}

export const DealPipeline = {
  type: 'object',
  apiName: 'DealPipeline',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'dealId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DealPipeline',
  },
} satisfies DealPipeline & { internalDoNotUseMetadata: { rid: string } } as DealPipeline;
