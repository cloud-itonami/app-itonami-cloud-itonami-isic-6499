import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace settleClawbackRepayment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    clawbackAmount: {
      displayName: 'ClawbackAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    clawbackEventId: {
      displayName: 'ClawbackEventId';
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
    onChainSettlement: {
      displayName: 'OnChainSettlement';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    portfolioCompanyId: {
      displayName: 'PortfolioCompanyId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repaidAmount: {
      displayName: 'RepaidAmount';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    repaymentStatus: {
      displayName: 'RepaymentStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    triggerDate: {
      displayName: 'TriggerDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Records a partial or full repayment against an outstanding GP clawback obligation.
   */
  export interface Params {
    readonly clawbackAmount: ActionParam.PrimitiveType<'double'>;

    readonly clawbackEventId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly onChainSettlement?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly portfolioCompanyId?: ActionParam.PrimitiveType<'string'> | null;

    readonly repaidAmount?: ActionParam.PrimitiveType<'double'> | null;

    readonly repaymentStatus: ActionParam.PrimitiveType<'string'>;

    readonly triggerDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a partial or full repayment against an outstanding GP clawback obligation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: settleClawbackRepayment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<settleClawbackRepayment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a partial or full repayment against an outstanding GP clawback obligation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} clawbackAmount
 * @param {ActionParam.PrimitiveType<"string">} clawbackEventId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [onChainSettlement]
 * @param {ActionParam.PrimitiveType<"string">} [portfolioCompanyId]
 * @param {ActionParam.PrimitiveType<"double">} [repaidAmount]
 * @param {ActionParam.PrimitiveType<"string">} repaymentStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} triggerDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface settleClawbackRepayment extends ActionDefinition<settleClawbackRepayment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'settleClawbackRepayment';
    description: 'Records a partial or full repayment against an outstanding GP clawback obligation.';
    displayName: 'Settle Clawback Repayment';
    modifiedEntities: {
      ClawbackEvent: {
        created: true;
        modified: false;
      };
    };
    parameters: settleClawbackRepayment.ParamsDefinition;
    rid: 'ri.action.settle-clawback-repayment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'settle-clawback-repayment';

    signatures: settleClawbackRepayment.Signatures;
  };
  apiName: 'settleClawbackRepayment';
  type: 'action';
  unsanitizedApiName: 'settle-clawback-repayment';
  osdkMetadata: typeof $osdkMetadata;
}

export const settleClawbackRepayment: settleClawbackRepayment = {
  apiName: 'settleClawbackRepayment',
  type: 'action',
  unsanitizedApiName: 'settle-clawback-repayment',
  osdkMetadata: $osdkMetadata,
};
