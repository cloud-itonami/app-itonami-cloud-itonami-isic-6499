import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordKpiUpdate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    companyName: {
      displayName: 'CompanyName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentValuation: {
      displayName: 'CurrentValuation';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    dealId: {
      displayName: 'DealId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    investedCapital: {
      displayName: 'InvestedCapital';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    kpiBurnRate: {
      displayName: 'KpiBurnRate';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    kpiRevenue: {
      displayName: 'KpiRevenue';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    ownershipPercent: {
      displayName: 'OwnershipPercent';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    portfolioCompanyId: {
      displayName: 'PortfolioCompanyId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    termSheetId: {
      displayName: 'TermSheetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Updates a portfolio company's KPI metrics (revenue, burn rate, valuation) with a new report date.
   */
  export interface Params {
    readonly companyName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentValuation?: ActionParam.PrimitiveType<'double'> | null;

    readonly dealId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly investedCapital: ActionParam.PrimitiveType<'double'>;

    readonly kpiBurnRate?: ActionParam.PrimitiveType<'double'> | null;

    readonly kpiRevenue?: ActionParam.PrimitiveType<'double'> | null;

    readonly ownershipPercent: ActionParam.PrimitiveType<'double'>;

    readonly portfolioCompanyId: ActionParam.PrimitiveType<'string'>;

    readonly termSheetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates a portfolio company's KPI metrics (revenue, burn rate, valuation) with a new report date.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordKpiUpdate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordKpiUpdate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates a portfolio company's KPI metrics (revenue, burn rate, valuation) with a new report date.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} companyName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} [currentValuation]
 * @param {ActionParam.PrimitiveType<"string">} [dealId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} investedCapital
 * @param {ActionParam.PrimitiveType<"double">} [kpiBurnRate]
 * @param {ActionParam.PrimitiveType<"double">} [kpiRevenue]
 * @param {ActionParam.PrimitiveType<"double">} ownershipPercent
 * @param {ActionParam.PrimitiveType<"string">} portfolioCompanyId
 * @param {ActionParam.PrimitiveType<"string">} [termSheetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordKpiUpdate extends ActionDefinition<recordKpiUpdate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordKpiUpdate';
    description: "Updates a portfolio company's KPI metrics (revenue, burn rate, valuation) with a new report date.";
    displayName: 'Record KPI Update';
    modifiedEntities: {
      PortfolioCompany: {
        created: true;
        modified: false;
      };
    };
    parameters: recordKpiUpdate.ParamsDefinition;
    rid: 'ri.action.record-kpi-update';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-kpi-update';

    signatures: recordKpiUpdate.Signatures;
  };
  apiName: 'recordKpiUpdate';
  type: 'action';
  unsanitizedApiName: 'record-kpi-update';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordKpiUpdate: recordKpiUpdate = {
  apiName: 'recordKpiUpdate',
  type: 'action',
  unsanitizedApiName: 'record-kpi-update',
  osdkMetadata: $osdkMetadata,
};
