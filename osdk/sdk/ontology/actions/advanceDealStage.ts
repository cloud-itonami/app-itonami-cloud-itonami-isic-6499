import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace advanceDealStage {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dealId: {
      displayName: 'DealId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    dealName: {
      displayName: 'DealName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    estimatedValuation: {
      displayName: 'EstimatedValuation';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    instrumentType: {
      displayName: 'InstrumentType';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    stage: {
      displayName: 'Stage';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetCompany: {
      displayName: 'TargetCompany';
      multiplicity: false;
      nullable: false;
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
   * Moves a deal to the next pipeline stage (sourcing → screening → diligence → ic-review → closed).
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dealId: ActionParam.PrimitiveType<'string'>;

    readonly dealName: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly estimatedValuation?: ActionParam.PrimitiveType<'double'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly instrumentType?: ActionParam.PrimitiveType<'string'> | null;

    readonly stage: ActionParam.PrimitiveType<'string'>;

    readonly targetCompany: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Moves a deal to the next pipeline stage (sourcing → screening → diligence → ic-review → closed).
     */
    applyAction<OP extends ApplyActionOptions>(
      args: advanceDealStage.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<advanceDealStage.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Moves a deal to the next pipeline stage (sourcing → screening → diligence → ic-review → closed).
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} dealId
 * @param {ActionParam.PrimitiveType<"string">} dealName
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"double">} [estimatedValuation]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [instrumentType]
 * @param {ActionParam.PrimitiveType<"string">} stage
 * @param {ActionParam.PrimitiveType<"string">} targetCompany
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface advanceDealStage extends ActionDefinition<advanceDealStage.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'advanceDealStage';
    description: 'Moves a deal to the next pipeline stage (sourcing → screening → diligence → ic-review → closed).';
    displayName: 'Advance Deal Stage';
    modifiedEntities: {
      DealPipeline: {
        created: true;
        modified: false;
      };
    };
    parameters: advanceDealStage.ParamsDefinition;
    rid: 'ri.action.advance-deal-stage';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'advance-deal-stage';

    signatures: advanceDealStage.Signatures;
  };
  apiName: 'advanceDealStage';
  type: 'action';
  unsanitizedApiName: 'advance-deal-stage';
  osdkMetadata: typeof $osdkMetadata;
}

export const advanceDealStage: advanceDealStage = {
  apiName: 'advanceDealStage',
  type: 'action',
  unsanitizedApiName: 'advance-deal-stage',
  osdkMetadata: $osdkMetadata,
};
