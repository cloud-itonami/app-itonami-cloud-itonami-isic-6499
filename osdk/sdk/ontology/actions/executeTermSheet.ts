import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace executeTermSheet {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    antiDilutionProvision: {
      displayName: 'AntiDilutionProvision';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    executedAt: {
      displayName: 'ExecutedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    governanceValuation: {
      displayName: 'GovernanceValuation';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    liquidationPreference: {
      displayName: 'LiquidationPreference';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    termSheetId: {
      displayName: 'TermSheetId';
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
    version: {
      displayName: 'Version';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * Marks a term sheet as executed via e-signature and locks the version.
   */
  export interface Params {
    readonly antiDilutionProvision?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dealId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governanceValuation: ActionParam.PrimitiveType<'double'>;

    readonly liquidationPreference?: ActionParam.PrimitiveType<'double'> | null;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly termSheetId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly version: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a term sheet as executed via e-signature and locks the version.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: executeTermSheet.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<executeTermSheet.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a term sheet as executed via e-signature and locks the version.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [antiDilutionProvision]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [dealId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [executedAt]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} governanceValuation
 * @param {ActionParam.PrimitiveType<"double">} [liquidationPreference]
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"string">} termSheetId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} version
 */
export interface executeTermSheet extends ActionDefinition<executeTermSheet.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executeTermSheet';
    description: 'Marks a term sheet as executed via e-signature and locks the version.';
    displayName: 'Execute Term Sheet';
    modifiedEntities: {
      TermSheet: {
        created: true;
        modified: false;
      };
    };
    parameters: executeTermSheet.ParamsDefinition;
    rid: 'ri.action.execute-term-sheet';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'execute-term-sheet';

    signatures: executeTermSheet.Signatures;
  };
  apiName: 'executeTermSheet';
  type: 'action';
  unsanitizedApiName: 'execute-term-sheet';
  osdkMetadata: typeof $osdkMetadata;
}

export const executeTermSheet: executeTermSheet = {
  apiName: 'executeTermSheet',
  type: 'action',
  unsanitizedApiName: 'execute-term-sheet',
  osdkMetadata: $osdkMetadata,
};
