import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { DealPipeline } from './DealPipeline.js';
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

export namespace TermSheet {
  export type PropertyKeys =
    | 'antiDilutionProvision'
    | 'createdAt'
    | 'dealId'
    | 'egressPermitted'
    | 'executedAt'
    | 'executionMode'
    | 'governanceStatus'
    | 'governanceValuation'
    | 'liquidationPreference'
    | 'status'
    | 'termSheetId'
    | 'updatedAt'
    | 'validationDigest'
    | 'version';

  export interface Links {
    readonly deal: $SingleLinkAccessor<DealPipeline>;
    readonly portfolioCompanies: PortfolioCompany.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AntiDilutionProvision'
     */
    readonly antiDilutionProvision: $PropType['string'] | undefined;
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
     *   display name: 'ExecutedAt'
     */
    readonly executedAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'GovernanceValuation'
     */
    readonly governanceValuation: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LiquidationPreference'
     */
    readonly liquidationPreference: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TermSheetId'
     */
    readonly termSheetId: $PropType['string'];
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
    /**
     *   property status: active
     *
     *   display name: 'Version'
     */
    readonly version: $PropType['integer'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<TermSheet, TermSheet.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TermSheet.Props = keyof TermSheet.Props,
  > = $Osdk.Instance<TermSheet, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TermSheet.Props = keyof TermSheet.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TermSheet extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TermSheet';
  primaryKeyApiName: 'termSheetId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TermSheet.ObjectSet;
    props: TermSheet.Props;
    linksType: TermSheet.Links;
    strictProps: TermSheet.StrictProps;
    requiredProps: 'termSheetId';
    apiName: 'TermSheet';
    description: 'A versioned term-sheet document governing deal terms, subject to negotiation and e-signature execution.';
    displayName: 'Term Sheet';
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
      deal: $ObjectMetadata.Link<DealPipeline, false>;
      portfolioCompanies: $ObjectMetadata.Link<PortfolioCompany, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'termSheetId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AntiDilutionProvision'
       */
      antiDilutionProvision: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'ExecutedAt'
       */
      executedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'GovernanceValuation'
       */
      governanceValuation: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LiquidationPreference'
       */
      liquidationPreference: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TermSheetId'
       */
      termSheetId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'Version'
       */
      version: $PropertyDef<'integer', 'nullable', 'single'>;
    };
    rid: 'ri.TermSheet';
    status: 'ACTIVE';
    titleProperty: 'termSheetId';
    type: 'object';
    visibility: undefined;
  };
}

export const TermSheet = {
  type: 'object',
  apiName: 'TermSheet',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'termSheetId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TermSheet',
  },
} satisfies TermSheet & { internalDoNotUseMetadata: { rid: string } } as TermSheet;
