import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordAuditResult {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    auditDate: {
      displayName: 'AuditDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    auditId: {
      displayName: 'AuditId';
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    findingsCount: {
      displayName: 'FindingsCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    followUpRequired: {
      displayName: 'FollowUpRequired';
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
    result: {
      displayName: 'Result';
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
   * Logs the outcome of a compliance audit for a member organization against a specific obligation.
   */
  export interface Params {
    readonly auditDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly auditId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly findingsCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly followUpRequired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly result: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs the outcome of a compliance audit for a member organization against a specific obligation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordAuditResult.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordAuditResult.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Logs the outcome of a compliance audit for a member organization against a specific obligation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} auditDate
 * @param {ActionParam.PrimitiveType<"string">} auditId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} [findingsCount]
 * @param {ActionParam.PrimitiveType<"boolean">} [followUpRequired]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} result
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordAuditResult extends ActionDefinition<recordAuditResult.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordAuditResult';
    description: 'Logs the outcome of a compliance audit for a member organization against a specific obligation.';
    displayName: 'Record Audit Result';
    modifiedEntities: {
      AuditLedgerEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: recordAuditResult.ParamsDefinition;
    rid: 'ri.action.record-audit-result';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-audit-result';

    signatures: recordAuditResult.Signatures;
  };
  apiName: 'recordAuditResult';
  type: 'action';
  unsanitizedApiName: 'record-audit-result';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordAuditResult: recordAuditResult = {
  apiName: 'recordAuditResult',
  type: 'action',
  unsanitizedApiName: 'record-audit-result',
  osdkMetadata: $osdkMetadata,
};
