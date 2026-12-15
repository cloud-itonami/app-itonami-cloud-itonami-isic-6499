import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueCapitalCall {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    callAmount: {
      displayName: 'CallAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    callDate: {
      displayName: 'CallDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    capitalCallId: {
      displayName: 'CapitalCallId';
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
    dueDate: {
      displayName: 'DueDate';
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
    fullyCollected: {
      displayName: 'FullyCollected';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    purpose: {
      displayName: 'Purpose';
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
   * Creates a new capital call record and notifies all limited partners of the drawdown.
   */
  export interface Params {
    readonly callAmount: ActionParam.PrimitiveType<'double'>;

    readonly callDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly capitalCallId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dueDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fullyCollected?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly purpose?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new capital call record and notifies all limited partners of the drawdown.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueCapitalCall.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueCapitalCall.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new capital call record and notifies all limited partners of the drawdown.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} callAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} callDate
 * @param {ActionParam.PrimitiveType<"string">} capitalCallId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} dueDate
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"boolean">} [fullyCollected]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [purpose]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface issueCapitalCall extends ActionDefinition<issueCapitalCall.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueCapitalCall';
    description: 'Creates a new capital call record and notifies all limited partners of the drawdown.';
    displayName: 'Issue Capital Call';
    modifiedEntities: {
      CapitalCall: {
        created: true;
        modified: false;
      };
    };
    parameters: issueCapitalCall.ParamsDefinition;
    rid: 'ri.action.issue-capital-call';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-capital-call';

    signatures: issueCapitalCall.Signatures;
  };
  apiName: 'issueCapitalCall';
  type: 'action';
  unsanitizedApiName: 'issue-capital-call';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueCapitalCall: issueCapitalCall = {
  apiName: 'issueCapitalCall',
  type: 'action',
  unsanitizedApiName: 'issue-capital-call',
  osdkMetadata: $osdkMetadata,
};
