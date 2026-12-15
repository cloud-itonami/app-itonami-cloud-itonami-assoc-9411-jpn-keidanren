import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagComplianceBreach {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    industrySector: {
      displayName: 'IndustrySector';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isCompliant: {
      displayName: 'IsCompliant';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    joinDate: {
      displayName: 'JoinDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    memberCode: {
      displayName: 'MemberCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    membershipType: {
      displayName: 'MembershipType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    organizationName: {
      displayName: 'OrganizationName';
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
   * Marks a member organization as non-compliant and triggers a follow-up audit requirement.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly industrySector?: ActionParam.PrimitiveType<'string'> | null;

    readonly isCompliant?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly joinDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly memberCode: ActionParam.PrimitiveType<'string'>;

    readonly membershipType: ActionParam.PrimitiveType<'string'>;

    readonly organizationName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a member organization as non-compliant and triggers a follow-up audit requirement.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagComplianceBreach.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagComplianceBreach.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a member organization as non-compliant and triggers a follow-up audit requirement.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [industrySector]
 * @param {ActionParam.PrimitiveType<"boolean">} [isCompliant]
 * @param {ActionParam.PrimitiveType<"timestamp">} [joinDate]
 * @param {ActionParam.PrimitiveType<"string">} memberCode
 * @param {ActionParam.PrimitiveType<"string">} membershipType
 * @param {ActionParam.PrimitiveType<"string">} organizationName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagComplianceBreach extends ActionDefinition<flagComplianceBreach.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagComplianceBreach';
    description: 'Marks a member organization as non-compliant and triggers a follow-up audit requirement.';
    displayName: 'Flag Compliance Breach';
    modifiedEntities: {
      MemberOrganization: {
        created: true;
        modified: false;
      };
    };
    parameters: flagComplianceBreach.ParamsDefinition;
    rid: 'ri.action.flag-compliance-breach';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-compliance-breach';

    signatures: flagComplianceBreach.Signatures;
  };
  apiName: 'flagComplianceBreach';
  type: 'action';
  unsanitizedApiName: 'flag-compliance-breach';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagComplianceBreach: flagComplianceBreach = {
  apiName: 'flagComplianceBreach',
  type: 'action',
  unsanitizedApiName: 'flag-compliance-breach',
  osdkMetadata: $osdkMetadata,
};
