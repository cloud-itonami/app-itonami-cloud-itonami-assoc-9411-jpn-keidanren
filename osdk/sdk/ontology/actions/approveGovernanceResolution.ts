import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveGovernanceResolution {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bodyCode: {
      displayName: 'BodyCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    bodyName: {
      displayName: 'BodyName';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    jurisdictionScope: {
      displayName: 'JurisdictionScope';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    meetingFrequency: {
      displayName: 'MeetingFrequency';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Records a formal resolution or decision made by a governance body regarding norm approval or enforcement.
   */
  export interface Params {
    readonly bodyCode: ActionParam.PrimitiveType<'string'>;

    readonly bodyName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly jurisdictionScope: ActionParam.PrimitiveType<'string'>;

    readonly meetingFrequency?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a formal resolution or decision made by a governance body regarding norm approval or enforcement.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveGovernanceResolution.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveGovernanceResolution.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a formal resolution or decision made by a governance body regarding norm approval or enforcement.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} bodyCode
 * @param {ActionParam.PrimitiveType<"string">} bodyName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionScope
 * @param {ActionParam.PrimitiveType<"integer">} [meetingFrequency]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveGovernanceResolution extends ActionDefinition<approveGovernanceResolution.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveGovernanceResolution';
    description: 'Records a formal resolution or decision made by a governance body regarding norm approval or enforcement.';
    displayName: 'Approve Governance Resolution';
    modifiedEntities: {
      GovernanceBody: {
        created: true;
        modified: false;
      };
    };
    parameters: approveGovernanceResolution.ParamsDefinition;
    rid: 'ri.action.approve-governance-resolution';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-governance-resolution';

    signatures: approveGovernanceResolution.Signatures;
  };
  apiName: 'approveGovernanceResolution';
  type: 'action';
  unsanitizedApiName: 'approve-governance-resolution';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveGovernanceResolution: approveGovernanceResolution = {
  apiName: 'approveGovernanceResolution',
  type: 'action',
  unsanitizedApiName: 'approve-governance-resolution',
  osdkMetadata: $osdkMetadata,
};
